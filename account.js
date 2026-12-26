// Accounts on the public site: sign in with Google, or with an email and a password. Firebase looks after both, and each person's progress
// sits in a corner of its database that only they can open (firestore.rules). The settings are in config.js. Without them, or without an
// account, everything still works and progress stays in this browser.
//
// The browser always has a full copy, so the site is quick and works offline. A change goes into an outbox first (ck.out) and leaves it once
// the account has it. When the site opens, it asks the account only for what has changed since last time (ck.since).
// One session, one chat or one coach's note is one document. All ticks share one document and are written one by one, so two devices never
// undo each other's.
window.CK_ACCOUNT = api => {
'use strict';
const { $, esc, LS, S, ME, IN_CLAUDE, plural, openDlg, closeDlg, confirmDlg } = api;
const CONF = IN_CLAUDE ? null : window.CK_CONFIG?.firebase, on = !!(CONF?.apiKey && CONF.projectId), me = on ? ME : null;
const SDK = window.CK_CONFIG?.sdk || 'https://www.gstatic.com/firebasejs/13.5.1/';
const A = { state: me ? 'load' : '', form: 'in', name: '', msg: '', ok: 0, busy: '', ask: null, at: 0 };
const code = c => Object.assign(new Error(c), { code: c });

/* ------------------------------------------------------------------ Firebase, loaded only when someone signs in or has an account */
let sdk = null, fb = null;
function load() {
  return sdk ||= Promise.all(['app', 'auth', 'firestore-lite'].map(f => import(`${SDK}firebase-${f}.js`))).then(async ([a, b, c]) => {
    const app = a.initializeApp({ ...CONF }), auth = b.getAuth(app); b.useDeviceLanguage(auth); await auth.authStateReady();
    return fb = { b, c, auth, db: c.getFirestore(app) };
  }).catch(e => { sdk = null; throw e; });
}
const soon = p => { let t; return Promise.race([p, new Promise((_, no) => { t = setTimeout(() => no(code('unavailable')), 3e4); })]).finally(() => clearTimeout(t)); };
async function inside() { const f = await soon(load()); if (f.auth.currentUser?.uid !== me.id) throw code('ck/signed-out'); return f; }
const items = f => f.c.collection(f.db, 'users', me.id, 'items');

/* ------------------------------------------------------------------ the outbox */
let tick = 0, sending = null, more = false, syncing = false, retry = 0, wait = 15e3;
const stamp = () => Date.now() * 100 + (tick = (tick + 1) % 100);
const waiting = () => Object.keys(LS.get('ck.out', {})).length;
function queue(id, keep) { const out = LS.get('ck.out', {}); out[id] = keep ? stamp() : -stamp(); LS.set('ck.out', out); return flush(); }
const ref = id => ({ set: () => queue(id, true), delete: () => queue(id, false) });
function put(ids) { const out = LS.get('ck.out', {}); for (const id of ids) out[id] = stamp(); LS.set('ck.out', out); flush().catch(() => { /* the outbox keeps them */ }); }
function flush() {
  if (sending) { more = true; return sending; }   // a change made in the meantime goes with the next round
  return sending = (async () => {
    try { do { more = false; await send(); } while (more); if (A.at) { wait = 15e3; say('ok'); } }
    catch (e) { fail(); throw e; }
    finally { sending = null; }
  })();
}
function fail() {
  const out = !!fb && fb.auth.currentUser?.uid !== me.id; say(out ? 'out' : 'wait'); clearTimeout(retry);   // out: signed out from somewhere else, for example by a new password
  if (!out) { retry = setTimeout(sync, wait); wait = Math.min(wait * 2, 6e5); }
}
// One record is one document, and a document can hold a megabyte. If a conversation is too long for that, its scorecard still goes.
function asText(id) {
  const x = api.itemOf(id); if (!x) return null; const d = JSON.stringify(x);
  return new Blob([d]).size < 9.5e5 ? d : JSON.stringify({ ...x, transcript: [], answerNotes: [], msgs: [], scratch: '' });
}
const kindOf = id => id.startsWith('chat-') ? 'chat' : id.startsWith('note-') ? 'note' : 'session';
async function send() {
  const out = LS.get('ck.out', {}), ids = Object.keys(out); if (!ids.length) return;
  const f = await inside(), c = f.c;
  for (let i = 0; i < ids.length;) {
    const w = c.writeBatch(f.db), part = [], ticks = {}; let size = 0, n = 0;
    while (i < ids.length && n < 60 && size < 2e6) {
      const id = ids[i++]; part.push(id);
      if (id.startsWith('t/')) { const [, k, x] = id.split('/'); (ticks[k] ||= {})[x] = api.tickOf(k, x); continue; }
      const d = out[id] > 0 ? asText(id) : ''; if (d == null) continue;   // it isn't in this browser any more, so there is nothing to say about it
      w.set(c.doc(items(f), id), { k: d ? kindOf(id) : 'gone', at: c.serverTimestamp(), d }); n++; size += d.length;
    }
    if (Object.keys(ticks).length) { w.set(c.doc(items(f), 'ticks'), { k: 'ticks', at: c.serverTimestamp(), ...ticks }, { merge: true }); n++; }
    if (n) await soon(w.commit());
    const now = LS.get('ck.out', {}); for (const id of part) if (now[id] === out[id]) delete now[id];   // changed again since: it stays for the next round
    LS.set('ck.out', now);
  }
  count();
}
// How many sessions this browser should have. If some are missing (a full or cleaned browser), everything is fetched again.
function count(s) { const was = s || LS.get('ck.since', null); if (was) LS.set('ck.since', { ...was, n: api.sessions().length }); }

/* ------------------------------------------------------------------ what changed in the account */
async function pull() {
  const f = await inside(), c = f.c, was = LS.get('ck.since', null), since = was && api.sessions().length >= was.n ? was : null, got = []; let last = null;
  for (;;) {
    const s = await soon(c.getDocs(c.query(items(f), ...(since ? [c.where('at', '>', new c.Timestamp(Math.max(0, since.s - 20), 0))] : []), c.orderBy('at'), ...(last ? [c.startAfter(last)] : []), c.limit(200))));
    for (const d of s.docs) { const x = d.data(); try { got.push({ id: d.id, k: x.k, v: x.k === 'ticks' ? x : x.d ? JSON.parse(x.d) : null }); } catch { /* unreadable: leave it */ } }
    last = s.docs[s.docs.length - 1] || last; if (s.docs.length < 200) break;
  }
  if (got.length) api.takeItems(got, LS.get('ck.out', {}));
  A.at = Date.now(); count({ s: Math.max(last?.data().at?.seconds || 0, since?.s || 0) });
}
async function sync() {
  if (!me || syncing) return; syncing = true; if (A.state !== 'ok') say('load');
  try { await pull(); } catch { fail(); syncing = false; return; }
  await flush().catch(() => { /* said by flush */ }); syncing = false;
}
function start() {
  header(); if (!me) return;
  setTimeout(sync, 250);   // the page comes first, the account can follow a moment later
  addEventListener('online', () => sync());
  document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - A.at > 3e5) sync(); });
}
// Signed in or out in another tab: this one has to follow, or it would go on saving in the wrong place.
if (on) addEventListener('storage', e => { if (e.key !== 'ck.me') return; let id = ''; try { id = JSON.parse(e.newValue)?.id || ''; } catch { /* nobody */ } if (id !== (me?.id || '')) location.reload(); });

/* ------------------------------------------------------------------ what the site says about it */
function say(state) {
  if (A.state === state) return; A.state = state; api.pillState();
  if (S.view === 'account') page(true); else if ($('#prog .loading')) api.onDataChanged();
}
const pill = () => ({ load: ['', 'Getting your progress…'], ok: ['ok', 'Progress saved to your account'], wait: ['warn', 'Not saved to your account yet'], out: ['warn', 'Sign in again to save your progress'] }[A.state]);
const first = () => A.state === 'load' && !LS.get('ck.since', null) && !api.sessions().length;   // just signed in here, and nothing has arrived yet
const short = () => { const n = (me.name || me.mail.split('@')[0]).trim().split(/\s+/)[0]; return n.length > 14 ? n.slice(0, 13) + '…' : n; };
function header() {
  const a = $('#me-link'); if (!on) return; a.classList.remove('hide');
  a.lastElementChild.textContent = me ? short() : 'Sign in'; if (me) a.setAttribute('aria-label', 'Your account, ' + short());
}
// On the Progress page, for people without an account.
const nudge = () => on && !me ? '<p class="cap">This is saved in this browser only. <a href="#account">Sign in</a> to have it on all your devices.</p>' : '';
const TROUBLE = {
  'invalid-credential': 'That email and password don’t match. Check both, or create an account if you’re new. If you used Google last time, choose Google.', 'email-already-in-use': 'There’s already an account with this email, so sign in instead. If you used Google last time, choose Google.',
  'weak-password': 'Choose a password with at least 8 characters.', 'invalid-email': 'That doesn’t look like an email address.', 'too-many-requests': 'Too many tries. Wait a few minutes, or reset your password.',
  'popup-blocked': 'Your browser blocked the Google window. Allow pop-ups for this site, then try again.', 'popup-closed-by-user': 'The Google window was closed before you were signed in.', 'network-request-failed': 'There’s no connection. Check your internet, then try again.',
  'unauthorized-domain': 'Google sign-in isn’t switched on for this address yet. Use your email and a password.', 'operation-not-allowed': 'This way of signing in isn’t switched on yet. Try the other one.', 'user-disabled': 'This account has been switched off.', 'user-mismatch': 'That’s a different account. Choose the one you’re signed in with here.'
};
for (const [a, b] of [['wrong-password', 'invalid-credential'], ['user-not-found', 'invalid-credential'], ['missing-email', 'invalid-email'], ['password-does-not-meet-requirements', 'weak-password'], ['cancelled-popup-request', 'popup-closed-by-user'], ['user-cancelled', 'popup-closed-by-user'], ['admin-restricted-operation', 'operation-not-allowed']]) TROUBLE[a] = TROUBLE[b];
function trouble(e) {
  const c = String(e?.code || '').replace(/^auth\//, ''); if (TROUBLE[c]) return TROUBLE[c];
  if (/api-key|configuration-not-found/.test(c)) return 'Sign-in isn’t set up properly on this site yet. What you do here is still saved in this browser.';
  if (!c || c === 'unavailable') return navigator.onLine === false ? TROUBLE['network-request-failed'] : 'The sign-in service didn’t load. Check your connection, and any blocker in your browser, then try again.';
  return 'That didn’t work. Try again in a moment.';
}
// Google refuses to sign people in inside the browser of another app, such as LinkedIn's.
const UA = navigator.userAgent, boxed = /LinkedInApp|FBA[NV]|FB_IAB|Instagram|Line\/|MicroMessenger|Snapchat|Twitter|; wv\)/i.test(UA) || (/iPhone|iPad/.test(UA) && !/Safari\//.test(UA));

/* ------------------------------------------------------------------ the page */
const KEEPS = `<aside class="keeps"><h2>What your account keeps</h2><ul><li>Your email address, and your name if you give one or use Google.</li><li>Your practice: points, scorecards, your answers as text, your doubts, and what you’ve ticked off. Sound is never recorded.</li></ul>
<p>It’s stored with Google Firebase. Other visitors can’t see it. The person who runs this site could, but nobody can see your password. You can delete the account and everything in it whenever you like.</p></aside>`;
const G = '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.7 1.2 9.2 3.6l6.9-6.9C35.9 2.4 30.5 0 24 0 14.6 0 6.5 5.4 2.6 13.2l8 6.2C12.4 13.7 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M47 24.6c0-1.6-.1-3.1-.4-4.6H24v9h12.9c-.6 3-2.2 5.5-4.7 7.2l7.7 6c4.5-4.2 7.1-10.3 7.1-17.6z"/><path fill="#FBBC05" d="M10.5 28.6c-.5-1.5-.8-3-.8-4.6s.3-3.1.8-4.6l-8-6.2C.9 16.5 0 20.1 0 24s.9 7.5 2.6 10.8l7.9-6.2z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.7-6c-2.2 1.5-4.9 2.3-8.2 2.3-6.3 0-11.6-4.2-13.5-9.9l-8 6.2C6.5 42.6 14.6 48 24 48z"/></svg>';
const field = (id, label, type, auto, rest = '') => `<label class="fld" for="${id}">${label}<input id="${id}" type="${type}" autocomplete="${auto}" ${rest}></label>`;
const msgHtml = () => `<p class="acmsg ${A.ok ? 'ok' : 'no'}" id="acct-msg" role="alert">${esc(A.msg)}</p>`;
function formHtml() {
  const make = A.form === 'new', busy = A.busy ? ' disabled' : '';
  return `<h1>${make ? 'Create your account' : 'Sign in'}</h1><p class="lead">Your points, scorecards and finished lessons then follow you to any phone or computer. You don’t need an account to practise.</p>
  <div class="signin"><form id="acct-form" novalidate>
    ${boxed ? '<p class="tellme">You’re in the browser of another app, and Google doesn’t let people sign in there. Open this page in Chrome or Safari, or use your email.</p>' : `<button class="btn gbtn" type="button" data-act="acct-google"${busy}>${G}Continue with Google</button><p class="orline"><span>or use your email</span></p>`}
    <div class="seg" role="group" aria-label="New here or not"><button type="button" data-act="acct-form" data-k="in" aria-pressed="${!make}">I have an account</button><button type="button" data-act="acct-form" data-k="new" aria-pressed="${make}">I’m new</button></div>
    ${make ? field('acct-name', 'Your first name, if you like', 'text', 'given-name', 'maxlength="40"') : ''}
    ${field('acct-mail', 'Email', 'email', make ? 'email' : 'username', 'required inputmode="email" autocapitalize="off" spellcheck="false"')}
    ${field('acct-pass', make ? 'Password, at least 8 characters' : 'Password', 'password', make ? 'new-password' : 'current-password', 'required')}
    <label class="showp"><input type="checkbox" id="acct-show">Show the password</label>
    ${msgHtml()}<div class="row"><button class="btn primary" type="submit"${busy}>${A.busy || (make ? 'Create my account' : 'Sign in')}</button>${make ? '' : '<button class="link" type="button" data-act="acct-forgot">Forgot your password?</button>'}</div>
  </form>${KEEPS}</div>`;
}
const found = n => [n.sessions && plural(n.sessions, 'session'), n.lessons && plural(n.lessons, 'finished lesson'), n.open && plural(n.open, 'unfinished case'), n.chats && plural(n.chats, 'doubt chat'), n.ticks && 'some ticks'].filter(Boolean).join(', ').replace(/, ([^,]*)$/, ' and $1');
const askHtml = () => `<h1>Add what you’ve done here?</h1><p class="lead">You’re signed in as ${esc(A.ask.who.name || A.ask.who.mail)}. This browser has ${found(A.ask.n)} from before you signed in.</p>
  <div class="row"><button class="btn primary" type="button" data-act="acct-take">Add it to my account</button><button class="btn" type="button" data-act="acct-leave">Leave it out</button></div>
  <p class="muted after">Leave it out if it belongs to someone else who uses this browser. It then stays here, and it’s back when you sign out.</p>`;
function homeHtml() {
  const n = waiting(), line = api.standing();
  const state = {
    ok: '<span>Everything is saved to your account. Sign in on another phone or computer to see it there. A case you haven’t finished stays on the device you started it on.</span>',
    load: '<span>Getting your progress…</span>',
    wait: `<span>${n ? `${plural(n, 'change')} ${n === 1 ? 'hasn’t' : 'haven’t'} reached your account yet. ${n === 1 ? 'It’s' : 'They’re'} safe in this browser, and the site keeps trying.` : 'The site can’t reach your account right now. It keeps trying, and what you do is safe in this browser.'}</span><button class="btn small" type="button" data-act="acct-sync">Try now</button>`,
    out: '<span>You’ve been signed out. Your progress is safe in this browser. Sign in again to save it to your account.</span><button class="btn small primary" type="button" data-act="acct-back">Sign in again</button>'
  }[A.state];
  return `<h1>Your account</h1><p class="lead">You’re signed in as ${me.name ? `<b>${esc(me.name)}</b>, ${esc(me.mail)}` : `<b>${esc(me.mail)}</b>`}.</p><div class="banner" role="status">${state}</div>
  <p>${line ? `${esc(line)} <a href="#progress">See your progress</a>` : 'You have no sessions yet. <a href="#practice">Choose a case</a>'}</p>${msgHtml()}
  <div class="row acts"><button class="btn" type="button" data-act="acct-out">Sign out</button>${me.via === 'password' ? '<button class="btn ghost" type="button" data-act="acct-forgot">Change my password</button>' : ''}<button class="btn ghost" type="button" data-act="acct-del">Delete my account</button></div>${KEEPS}`;
}
function page(quiet) {
  const box = $('#acct');
  if (!on) { box.innerHTML = `<h1>${IN_CLAUDE ? 'You’re already signed in' : 'There are no accounts here yet'}</h1><p class="lead">${IN_CLAUDE ? 'This page belongs to your Claude account, and your progress is saved to it.' : 'Everything works without one. Your progress is saved in this browser.'}</p><a class="btn primary" href="#progress">See your progress</a>`; return; }
  const at = quiet && box.contains(document.activeElement) ? document.activeElement : null, was = at && (at.id ? '#' + at.id : at.dataset.act && `[data-act="${at.dataset.act}"]` + (at.dataset.k ? `[data-k="${at.dataset.k}"]` : ''));
  const typed = ['acct-name', 'acct-mail', 'acct-pass'].map(id => [id, $('#' + id)?.value]);
  if (!quiet) { A.msg = ''; A.ok = 0; }
  box.innerHTML = me ? homeHtml() : A.ask ? askHtml() : formHtml();
  for (const [id, v] of typed) if (v && $('#' + id)) $('#' + id).value = v;
  if (was) box.querySelector(was)?.focus({ preventScroll: true });
  // The Google window may only open straight after a press, so its code has to be here before that.
  if (!quiet && !me && !A.ask) load().then(f => { if (f.auth.currentUser && !A.ask && !A.busy) entered(f.auth.currentUser); }, () => { /* said when they press the button */ });
}
function tell(msg, ok) { A.msg = msg; A.ok = ok ? 1 : 0; A.busy = ''; page(true); }

/* ------------------------------------------------------------------ in and out */
const ADDR = /^\S+@\S+\.\S+$/;
function entered(u) {
  const who = { id: u.uid, name: (u.displayName || A.name || '').trim().slice(0, 40), mail: u.email || '', via: u.providerData?.some(p => p.providerId === 'google.com') ? 'google' : 'password' }, n = api.strays();
  A.busy = ''; A.msg = ''; if (!found(n)) { enter(who); return; }
  A.ask = { who, n }; page(true); if (S.view !== 'account') return;
  const h = $('#acct h1'); h.tabIndex = -1; h.focus({ preventScroll: true }); scrollTo(0, 0);
}
function enter(who, take) {
  LS.set('ck.me', who); let kept = false; try { kept = !!localStorage.getItem('ck.me'); } catch { /* blocked */ }
  const moved = kept && (!take || api.adopt(who.id, stamp));
  if (!moved) { LS.del('ck.me'); A.ask = null; tell(kept ? 'This browser is out of room, so nothing was moved. What you did here is still here.' : 'This browser doesn’t let websites remember anything, so you can’t stay signed in. Try a normal window instead of a private one, or another browser.'); return; }
  history.replaceState(null, '', '#progress'); location.reload();
}
async function withGoogle() {
  try { const f = await load(); entered((await f.b.signInWithPopup(f.auth, new f.b.GoogleAuthProvider())).user); } catch (e) { tell(trouble(e)); }
}
async function withMail() {
  const make = A.form === 'new', mail = $('#acct-mail').value.trim(), pass = $('#acct-pass').value; A.name = $('#acct-name')?.value.trim() || '';
  const wrong = !ADDR.test(mail) ? [TROUBLE['invalid-email'], '#acct-mail'] : !pass ? ['Enter your password.', '#acct-pass'] : make && pass.length < 8 ? [TROUBLE['weak-password'], '#acct-pass'] : null;
  if (wrong) { tell(wrong[0]); $(wrong[1]).focus(); return; }
  A.msg = ''; A.busy = make ? 'Creating it…' : 'Signing in…'; page(true);
  try {
    const f = await load(), { user } = await (make ? f.b.createUserWithEmailAndPassword : f.b.signInWithEmailAndPassword)(f.auth, mail, pass);
    if (make && A.name) await f.b.updateProfile(user, { displayName: A.name }).catch(() => { /* the name is only for the header */ });
    entered(user);
  } catch (e) { tell(trouble(e)); }
}
async function forgot() {
  const mail = me?.mail || $('#acct-mail').value.trim(); if (!ADDR.test(mail)) { tell('Write your email first, then choose this again.'); $('#acct-mail').focus(); return; }
  try { const f = await load(); await f.b.sendPasswordResetEmail(f.auth, mail); tell(me ? `A link to change your password is on its way to ${mail}. Look in your spam folder too.` : `If there’s an account for ${mail}, a link to set a new password is on its way. Look in your spam folder too.`, true); } catch (e) { tell(trouble(e)); }
}
function gone() { api.forget(me.id); LS.del('ck.me'); history.replaceState(null, '', '#home'); location.reload(); }
async function leave() {
  try { await flush(); } catch { /* asked below */ } const n = waiting();
  if (n && !(await confirmDlg(`${plural(n, 'change')} ${n === 1 ? 'hasn’t' : 'haven’t'} reached your account yet. If you sign out now, you lose ${n === 1 ? 'it' : 'them'}.`, 'Sign out anyway', 'Stay signed in'))) return;
  try { const f = await soon(load()); await f.b.signOut(f.auth); } catch { tell('You need a connection to sign out. Try again when you’re online.'); return; }
  gone();
}
// Two things ask again who you are: deleting the account, and coming back after you were signed out somewhere else.
function askAgain(todo, title, text, yes, no) {
  openDlg(`<h2>${title}</h2><p>${text}</p><form data-do="${todo}">${me.via === 'password' ? field('acct-again', 'Your password', 'password', 'current-password') : '<p>Google will ask you to confirm that it’s you.</p>'}<p class="acmsg no" id="acct-again-msg" role="alert"></p><div class="row"><button class="btn primary" type="submit">${yes}</button><button class="btn ghost" type="button" data-act="close-dlg">${no}</button></div></form>`);
  load().catch(() => { /* said when they press the button */ });
}
function prove(f, u) {
  if (me.via !== 'password') { const g = new f.b.GoogleAuthProvider(); return u ? f.b.reauthenticateWithPopup(u, g) : f.b.signInWithPopup(f.auth, g); }
  const pass = $('#acct-again').value; return u ? f.b.reauthenticateWithCredential(u, f.b.EmailAuthProvider.credential(me.mail, pass)) : f.b.signInWithEmailAndPassword(f.auth, me.mail, pass);
}
const DO = {
  async erase(f) {
    const u = f.auth.currentUser; if (u?.uid !== me.id) throw code('ck/signed-out'); await prove(f, u);
    clearTimeout(retry); LS.set('ck.out', {});
    for (;;) { const s = await f.c.getDocs(f.c.query(items(f), f.c.limit(200))); if (!s.docs.length) break; const w = f.c.writeBatch(f.db); s.docs.forEach(d => w.delete(d.ref)); await w.commit(); }
    await f.b.deleteUser(u); closeDlg(); gone();
  },
  async back(f) {
    const { user } = await prove(f, null); if (user.uid !== me.id) { await f.b.signOut(f.auth); throw code('auth/user-mismatch'); }
    closeDlg(); sync();
  }
};
async function proved(form) {
  const b = form.querySelector('[type=submit]'), was = b.textContent, note = m => { if (b.isConnected) { $('#acct-again-msg').textContent = m; b.disabled = false; b.textContent = was; } };
  if (me.via === 'password' && !$('#acct-again').value) { note('Enter your password.'); return; }
  b.disabled = true; b.textContent = 'One moment…'; $('#acct-again-msg').textContent = '';
  try { await DO[form.dataset.do](await load()); }
  catch (e) { note(/invalid-credential|wrong-password/.test(e?.code) ? 'That’s not your password.' : e?.code === 'ck/signed-out' ? 'You’ve been signed out. Sign in again first.' : trouble(e)); }
}
document.addEventListener('submit', e => {
  if (e.target.id === 'acct-form') { e.preventDefault(); if (!A.busy) withMail(); }
  else if (DO[e.target.dataset.do]) { e.preventDefault(); proved(e.target); }
});
document.addEventListener('change', e => { if (e.target.id === 'acct-show') $('#acct-pass').type = e.target.checked ? 'text' : 'password'; });
const acts = {
  'acct-google'() { withGoogle(); },
  'acct-form'(t) { A.form = t.dataset.k; A.msg = ''; page(true); },
  'acct-forgot'() { forgot(); },
  'acct-take'() { enter(A.ask.who, true); },
  'acct-leave'() { enter(A.ask.who); },
  'acct-sync'() { sync(); },
  'acct-out'() { leave(); },
  'acct-back'() { askAgain('back', 'Sign in again', `As ${esc(me.mail)}.`, 'Sign in', 'Not now'); },
  'acct-del'() { askAgain('erase', 'Delete your account?', 'This deletes the account and everything in it: every scorecard, conversation, doubt chat and tick. Nobody can bring them back.', 'Delete everything', 'Keep my account'); }
};
return { on, me, ref, put, start, pill, page, first, nudge, acts };
};
