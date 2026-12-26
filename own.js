// CaseKraft and your own Claude. The public site has no AI of its own. These links open the visitor's Claude with everything written
// already: a whole interview, a quiz, a doubt, a second look at a scorecard, a coach's note. Nothing is sent until they press send there.
// On a computer Claude opens in a small window next to this page, on a phone in a new tab. What is too long for a link is copied, and they
// paste it. Interviews and quizzes come back: Claude ends them with a link to this site that has the marks in it, and opening it saves the
// scorecard. Inside Claude none of this shows, because there the page asks Claude itself. app.js calls this once with its helpers.
window.CK_OWN = api => {
'use strict';
const { $, esc, LS, Store, SKILLS, TOPIC, IN_CLAUDE, copyText, newId, dayKey, fmt1, openDlg, closeDlg } = api;
const on = !IN_CLAUDE, CHAT = 'https://claude.ai/new', BY = 'Your own Claude';

/* ---- links */
const plain = t => t.replace(/[‘’]/g, "'").replace(/[“”]/g, '"');   // a curly quote takes nine characters in a link
const size = t => encodeURIComponent(plain(t)).length;
const phone = () => matchMedia('(pointer: coarse)').matches, ROOM = 7000, room = () => phone() ? 2000 : ROOM;   // on phones, only short links are known to arrive whole
const url = t => t ? `${CHAT}?q=${encodeURIComponent(plain(t))}` : CHAT;
const fit = p => [p.full, p.short].find(t => t && size(t) <= room()) || '';
// Each kind of link and what it asks: { full, short }. short is for when the full text doesn't fit into a link. id: the result comes back.
const asks = {};
const aim = a => { const p = asks[a.dataset.own](a), t = fit(p); a.href = url(t); return { p, ready: !!t }; };

// Copies in the click itself. A slower way comes too late: Claude's window has the focus by then, and the browser says no.
function copyNow(t, by) {
  const a = document.createElement('textarea'), was = document.activeElement; let ok = false;
  a.value = t; a.readOnly = true; a.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;font-size:16px';
  (by?.parentElement || document.body).append(a); a.select(); a.setSelectionRange(0, t.length);
  try { ok = document.execCommand('copy'); } catch { /* the browser said no */ }
  a.remove(); was?.focus?.({ preventScroll: true });
  return ok;
}

/* ---- the window */
// A small window at the right edge of the screen, so this page stays in view. Phones have no such windows, and a browser may block them. Then
// the link does what links do: it opens a tab.
const small = () => !phone() && screen.availWidth >= 900, where = () => small() ? 'in a small window next to this page' : 'in a new tab';
function pop(href) {
  if (!small()) return false;
  const w = Math.min(600, Math.max(460, Math.round(screen.availWidth * .36))), x = (screen.availLeft || 0) + screen.availWidth - w; let win = null;
  try { win = window.open('', '_blank', `popup,width=${w},height=${screen.availHeight - 80},left=${x},top=${screen.availTop || 0}`); } catch { /* blocked */ }
  if (!win) return false;
  try { win.opener = null; } catch { /* it stays */ }   // the other page gets no hold on this one
  win.location.href = href; return true;
}
// What to do now, after a press on one of the links.
const told = (ready, copied, p, win) => [`Claude has opened in a ${win ? 'small window' : 'new tab'}.`,
  ready ? `Press send there to start.${copied ? ` If the box is empty, for example because you had to sign in, paste: ${p.what || 'the prompt'} is also copied.` : ''}` : `Paste there and press send: ${p.what || 'the prompt'} is copied.`,
  p.id && `When it’s over, press the link that Claude gives you, and your ${p.quiz ? 'result' : 'scorecard'} is saved here.`, p.id && win && 'If you can’t see Claude’s window any more, it’s behind this one.'].filter(Boolean).join(' ');
const plainPress = e => !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey;
function go(a, e) {
  const { p, ready } = aim(a), copied = copyNow(p.full, a), say = a.closest('.ownp')?.querySelector('[data-own-say]'), win = plainPress(e) && pop(a.href); if (win) e.preventDefault();
  if (say && (ready || copied)) say.textContent = told(ready, copied, p, win);
  if (!ready && !copied) copyText(p.full);
  remember(p);
}
const link = (kind, text, cls = 'btn small dark', more = '') => `<a class="${cls}" href="${CHAT}" target="_blank" rel="noopener" data-act="own" data-own="${kind}"${more}>${esc(text)}</a>`;
// Opening the link another way (the middle button, the menu of the right button, a long press) finds the right address too.
if (on) {
  const its = f => e => { const a = e.target.closest?.('a[data-own]'); if (a) f(a, e); };
  for (const ev of ['pointerdown', 'focusin']) document.addEventListener(ev, its(aim), true);
  document.addEventListener('auxclick', its((a, e) => { if (e.button === 1) remember(aim(a).p); }), true); document.addEventListener('contextmenu', its(a => remember(aim(a).p)), true);
}

/* ---- the set-up page */
function box(quiz) {
  const el = $('#own-box'); el.classList.toggle('hide', !on); if (!on) return;
  const k = (quiz ? 'q' : 'i') + (small() ? 'w' : 't'); if (el.dataset.k === k) return; el.dataset.k = k;
  el.innerHTML = `<div class="ownp"><h2 tabindex="-1">${quiz ? 'This quiz runs in your own Claude' : 'Or do it with your own Claude'}</h2>
  <p>${quiz ? `It opens ${where()}. Claude asks you six questions, one at a time, and after each it tells you what was right and what you missed. At the end you get a link: press it, and your result is saved here and counts in your progress.`
    : `Claude plays the interviewer ${where()}. It can follow any idea you bring up, and what you chose above goes with it. At the end you get a link: press it, and your scorecard is saved here and counts in your progress.`}</p>
  <div class="row">${link('interview', quiz ? 'Open the quiz in Claude' : 'Open this interview in Claude', quiz ? 'btn primary' : 'btn dark')}<button class="btn ghost" type="button" data-act="own-copy" data-own="interview">Copy the prompt</button></div>
  <p class="muted" data-own-say role="status">Everything is written already, so you only press send. You need a Claude account. A free one works, within its message limit.</p>
  <p class="muted">Finished, but the link doesn’t work? <button class="link" type="button" data-act="own-paste">Paste your result</button></p></div>`;
}
function show() { const h = $('#own-box h2'); if (!h?.offsetParent) return false; $('#own-box').scrollIntoView({ block: 'start' }); h.focus({ preventScroll: true }); return true; }

/* ---- the way back: the address that Claude fills in */
// Its id says the type and the level, and ends in eight signs that are different each time. The site remembers the ids it has given out. A result
// it is waiting for is saved at once. Any other is shown first, so that nobody can slip a score into your progress with a link. All of it stands
// after the #, which browsers keep to themselves, so the marks never reach a server.
const SITE = /^http/.test(location.protocol) ? location.origin + location.pathname.replace(/index\.html$/, '') : $('meta[property="og:url"]')?.content || '';
const AWAY = 'ck.away', KEYS = 'id|marks|overall|right|title|well|fix|missed', newSeed = () => newId().slice(-8); let seed = newSeed(), mine = '';
function ticket(topic, level, keys) {
  const id = [...(level ? [topic, level.toLowerCase()] : ['quiz', topic]), seed].join('-');
  return { id, url: `${SITE}#result?id=${id}${keys.map(k => `&${k}=_`).join('')}` };
}
const sent = () => LS.get(AWAY, []), keyOf = id => 'own' + id.slice(-8), given = id => sent().find(x => keyOf(x.id) === keyOf(id)), gone = r => LS.get('cpd.deleted', []).includes(r.key);
function remember(p) {
  if (!p.id) return; LS.set(AWAY, [...sent().filter(x => x.id !== p.id), { id: p.id, at: Date.now() }].slice(-20)); mine = keyOf(p.id);
  if (p.id.endsWith(seed)) seed = newSeed();
}
function about(id) {
  id = id.toLowerCase(); const m = /^(quiz-)?([a-z-]+?)(?:-(easy|moderate|challenging))?-([a-z\d]{8})$/.exec(id.length > 8 && given(id)?.id || id); if (!m || !TOPIC[m[2]]) return null;
  return { id: m[0], topic: m[2], level: m[3] ? m[3][0].toUpperCase() + m[3].slice(1) : '', quiz: !!m[1] };
}
// Claude writes the address by hand, so a stray sign in one part must not spoil the rest.
function words(v) {
  v = String(v || '').replace(/\+/g, ' ').replace(/%(?![\da-f]{2})/gi, '%25'); try { v = decodeURIComponent(v); } catch { /* as it came */ }
  if (!/\s/.test(v.trim())) v = v.replace(/_/g, ' ');
  return v.replace(/[\x00-\x1f\x7f]+/g, ' ').replace(/\s+/g, ' ').trim();
}
const points = (v, n) => words(v).split(/\s*[;|•]\s*/).map(t => t.replace(/^(?:[-–*]|\d[.)])\s+/, '').slice(0, 240)).filter(t => /\p{L}{2}/u.test(t)).slice(0, n).map(t => t[0].toUpperCase() + t.slice(1));
const number = (v, max) => { const n = parseFloat(words(v).replace(',', '.').replace('½', '.5')); return n >= 0 && n <= max ? n : max === 10 && n > 10 && n <= 100 ? n / 10 : null; };
function marksOf(v) {
  const t = words(v); let a = t.split(/\s*[,;|]\s*/); if (a.length < 7) a = /^\d{7}$/.test(t) ? [...t] : t.split(/[\s.-]+/);
  a = a.length === 7 ? a.map(x => { const n = parseFloat(x); return n >= 1 && n <= 5 ? Math.round(n) : null; }) : []; return a.some(x => x) ? a : null;
}
const mean = a => { const v = a.filter(x => x != null); return v.reduce((s, x) => s + x, 0) / v.length; };
const hash = t => { let h = 5381; for (const c of t) h = (Math.imul(h, 33) ^ c.codePointAt(0)) >>> 0; return h.toString(36).padStart(8, '0').slice(-8); };
// Reads a result from the address of this page, or from a text that has such an address in it. Null if there are no marks in it. Someone may paste
// the whole conversation, which starts with the empty address of the prompt, so the last one that is filled in counts.
const RESULT = '(?:#|%23)result(?:\\?|%3f)', SPLIT = new RegExp(`&(?=(?:${KEYS})=)`, 'i');
function read(text, pasted) {
  const t = String(text || '').slice(-40000);
  for (const m of [...t.matchAll(new RegExp(RESULT, 'gi'))].reverse()) { const r = readAt(t, m.index, m.index + m[0].length, pasted); if (r) return r; }
  return null;
}
function readAt(t, from, at, pasted) {
  let q = t.slice(at);
  if (pasted) {
    q = q.split(/[\n\r"`<>]/)[0]; if (/\(\s*[^\s()]*$/.test(t.slice(0, from))) q = q.replace(/\)[^)]*$/, '');   // [words](address): it ends at the last bracket
    const one = q.split(/\s/)[0]; if (/(?:marks|overall|right)=/i.test(one) && !/\s.*&(?:amp;)?(?:title|well|fix|missed)=/i.test(q)) q = one;
    q = q.replace(/[\s*_.,;)\]]+$/, '');
  }
  if (!q.includes('=') && /%3d/i.test(q)) try { q = decodeURIComponent(q); } catch { /* as it came */ }
  const got = {}; for (const x of q.replace(/&amp;/gi, '&').replace(/&(?:utm_\w+|ref|source)=.*$/i, '').split(SPLIT)) { const i = x.indexOf('='); if (i > 0) got[x.slice(0, i).toLowerCase()] ??= x.slice(i + 1); }
  const who = about(words(got.id).replace(/ /g, '-')) || { id: '', topic: 'mixed', level: '', quiz: !got.marks && !got.overall }, marks = marksOf(got.marks), right = who.quiz ? number(got.right, 6) : null;
  const overall = who.quiz ? null : number(got.overall, 10) ?? (marks ? mean(marks) * 2 : null); if ((who.quiz ? right : overall) == null) return null;
  return { ...who, key: who.id ? keyOf(who.id) : 'own' + hash(q), marks, overall, right, title: words(got.title).replace(/^[\s_-]+$/, '').slice(0, 90), well: points(got.well, 4), fix: points(got.fix, 4), missed: points(got.missed, 5) };
}
// No such address in the text: take the marks from Claude's words. A skill counts only where it starts a line, as in a list or a table, and what
// comes last counts, because Claude may have corrected a mark. “(1 to 5)” and “out of 10” are scales, not marks.
function readCard(text) {
  const t = String(text || '').slice(-40000).replace(/\(\s*(?:1\s*(?:-|–|to)\s*(?:5|10)|(?:out of|\/)\s*(?:5|6|10))\s*\)/gi, ''), last = (re, no) => [...t.matchAll(re)].filter(m => !no?.test(t.slice(Math.max(0, m.index - 14), m.index))).pop()?.[1];
  const near = name => { const m = last(new RegExp(`^[^\\p{L}\\n]*${name}[^\\d\\n]{0,40}([1-5])(?:[.,]\\d)?(?![\\d%])`, 'gimu')); return m ? Number(m) : null; };
  const open = sent().filter(x => !x.back && Date.now() - x.at < 2592e5).pop(), who = open && about(open.id), blank = { id: '', topic: 'mixed', level: '', quiz: false, title: '', well: [], fix: [], missed: [], marks: null, overall: null, right: null };
  const key = who ? keyOf(who.id) : 'own' + hash(t), n10 = v => v == null ? null : number(v, 10);
  if (who?.quiz) { const right = number(last(/(?<![\d.,])(\d(?:[.,]\d|½)?)\s*(?:\/|out of|of)\s*(?:6|six)\b/gi, /(?:question|q|no\.|number)\W*$/i) ?? '', 6); return right == null ? null : { ...blank, ...who, key, right }; }
  const marks = ['clarif', 'structur', 'anal', '(?:mental )?(?:math|quant)', 'insight', 'synthes', 'communicat'].map(near), n = marks.filter(x => x).length, all = n10(last(/overall(?:(?!out of)[^\d\n]){0,40}(10|\d(?:[.,]\d+)?)(?!\d)/gi));
  return n >= 5 || (n >= 3 && all != null) ? { ...blank, ...who, key, marks, overall: all ?? mean(marks) * 2 } : null;
}

/* ---- the way back: into your progress */
const caseWord = r => r.topic === 'mixed' ? 'Interview' : r.topic === 'guesstimate' ? 'Guesstimate' : api.topicWord(r.topic).replace(/^./, c => c.toUpperCase()) + ' case';
const titleOf = r => r.quiz ? 'Spoken quiz: ' + (r.topic === 'mixed' ? 'all topics' : TOPIC[r.topic].name) : r.title || caseWord(r) + ' in Claude';
const VERDICT = { case: [[8, 'Strong pass'], [6.5, 'Pass'], [5, 'Borderline'], [0, 'Needs work']], quiz: [[8.5, 'Strong'], [7, 'Solid'], [5, 'Patchy'], [0, 'Needs work']] };
// What Claude wrote, without the link and without the lines of a table, which would be hard to read here.
const cleanText = t => String(t || '').split(/\r?\n/).filter(l => !new RegExp(RESULT, 'i').test(l) && !/^[\s|:-]*-[\s|:-]*$/.test(l)).map(l => /^\s*\|.*\|\s*$/.test(l) ? '- ' + l.trim().slice(1, -1).split('|').map(c => c.trim()).filter(Boolean).join(' · ') : l).join('\n').trim().slice(0, 6000);
async function save(r, text) {
  await Store.ready;
  const out = r.id ? given(r.id) : null, now = Date.now(), from = out && now - out.at < 54e5 ? out.at : 0, said = cleanText(text), old = Store.sessions.find(s => s.id === r.key), ten = r.quiz ? r.right / 6 * 10 : r.overall;
  const rec = {
    kind: 'session', v: 1, id: r.key, date: dayKey(from || now), startedAt: from || now, endedAt: now, durationSec: from ? Math.round((now - from) / 1000) : 0,   // after an hour and a half the time says nothing any more
    mode: r.quiz ? 'drill' : 'case', topic: r.topic, caseId: '', caseTitle: titleOf(r), caseSrc: BY, difficulty: r.level, firm: '', hints: 0, brief: null, scratch: '', transcript: [],
    ...api.scorePart(r.quiz ? 'drill' : 'case', { scores: r.marks && Object.fromEntries(SKILLS.map((k, i) => [k.id, r.marks[i]])), overall: ten, correct: r.right, total: 6, verdict: VERDICT[r.quiz ? 'quiz' : 'case'].find(([v]) => ten >= v)[1],
      summary: r.quiz ? 'Your own Claude ran this quiz. The questions and your answers are in your chats there.' : 'Your own Claude ran this interview and marked it. The conversation and the model solution are in your chats there.', strengths: r.well, improvements: r.fix, missed: r.missed }, []),
    ...(said.length > 150 ? { said } : {})
  };
  if (!old) { LS.set('cpd.deleted', LS.get('cpd.deleted', []).filter(id => id !== r.key)); await api.saveSession(rec); }
  else {   // the same interview again: Claude changed a mark, or the whole text came after the link
    const kept = { date: old.date, startedAt: old.startedAt, endedAt: old.endedAt, durationSec: old.durationSec, ...(rec.said || old.said ? { said: rec.said || old.said } : {}), ...(!r.title && !r.quiz ? { caseTitle: old.caseTitle } : {}) };
    for (const k of ['strengths', 'improvements', 'missed']) if (!rec[k].length) kept[k] = old[k]; if (!r.marks) kept.scores = old.scores;
    const next = { ...rec, ...kept }; if (JSON.stringify(next) !== JSON.stringify(old)) api.updateSession(next);
  }
  if (r.id) LS.set(AWAY, out ? sent().map(x => x.id === out.id ? { ...x, back: 1 } : x) : [...sent(), { id: r.id, at: now, back: 1 }].slice(-20));
  landed = r.key;
}
let landed = '', held = null;
const waited = r => !!r.id && !!given(r.id) && !gone(r);
const goTo = h => { closeDlg(); if (location.hash === h) api.route(); else location.hash = h; };
// This page was opened with a result in its address. The address is swapped at once, so that going back or reloading doesn't add it again.
async function land() {
  const r = read(location.hash); await Store.ready; const swap = h => { history.replaceState(history.state, '', h); api.route(); };
  if (r && waited(r)) { await save(r); swap('#score-' + r.key); return; }
  swap('#progress'); if (r) check(r); else openPaste('That link didn’t arrive whole, so paste the message it came from.');
}
function check(r, text, found) {
  held = { r, text }; const why = found ? 'These marks come from the text you pasted. Check that they’re right.' : gone(r) ? 'You deleted this one earlier.' : 'It isn’t from an interview that you opened in this browser, so add it only if it’s yours.';
  const list = r.marks ? `<ul class="got">${SKILLS.map((k, i) => `<li>${esc(k.name)} <b>${r.marks[i] ?? '–'}</b></li>`).join('')}</ul>` : '';
  const kind = [!r.quiz && r.title && r.topic !== 'mixed' && api.topicWord(r.topic), r.level.toLowerCase()].filter(Boolean).join(', ');
  openDlg(`<h2>Add this result?</h2><p><b>${esc(titleOf(r))}</b>${kind ? ` (${esc(kind)})` : ''}: ${r.quiz ? `${r.right} of 6 right` : `${fmt1(r.overall)} out of 10`}.</p>${list}<p>${why}</p><div class="row"><button class="btn primary" type="button" data-act="own-yes">Add it to my progress</button><button class="btn ghost" type="button" data-act="close-dlg">Leave it out</button></div>`);
}
function openPaste(why) {
  openDlg(`<h2>Paste your result</h2><p>${why ? esc(why) + ' ' : ''}In Claude, press the copy button under the message with your scorecard. Then paste it here.</p><textarea id="own-text" rows="7" aria-label="The message with your scorecard"></textarea><p id="own-msg" class="no" role="status" style="min-height:1.6em;margin:8px 0 0"></p><div class="row"><button class="btn primary" type="button" data-act="own-add">Add it</button><button class="btn ghost" type="button" data-act="close-dlg">Cancel</button></div>`);
  const a = $('#own-text'); a.focus(); a.addEventListener('paste', e => { const h = e.clipboardData?.getData('text/html') || ''; setTimeout(() => take(a.value, h)); });
}
// Takes a pasted message. If only its words were copied, the address is still in the formatted copy that comes with them.
function take(text, html) {
  const r = read(text, true) || (html && read(html, true)) || null, c = r || readCard(text);
  if (!c) { const m = $('#own-msg'); if (m) m.textContent = text.trim() ? 'There are no marks in this text. Copy the whole message with your scorecard, then paste it again.' : 'Paste the message first.'; return false; }
  if (r && waited(r)) save(r, text).then(() => goTo('#score-' + r.key)); else check(c, text, !r);
  return true;
}
// For the scorecard page: right after it was saved, where it is.
const note = id => id !== landed ? '' : `<p class="landed" role="status"><span class="ok">✓</span> ${api.signedIn() ? 'Saved with your account. It counts in your progress.' : `Saved in this browser. It counts in your progress.${api.canSignIn() ? ' <a href="#account">Sign in</a> to have it on all your devices.' : ''}`}</p>`;
const saidHtml = s => s.said ? `<section class="said"><h2>What Claude wrote</h2><div class="dm">${api.fmt(s.said)}</div></section>` : '';
// The link was opened in another tab while this one still shows the set-up page.
function news() {
  const s = mine && Store.sessions.find(x => x.id === mine), say = s && $('#own-box [data-own-say]'); if (!say) return;
  mine = ''; say.innerHTML = `Your ${s.mode === 'drill' ? 'result' : 'scorecard'} is in: ${api.scoreOf(s)} out of 10. <a href="#score-${esc(s.id)}">Open it</a>`;
}

/* ---- doubts */
// The notes of a long page don't fit into a link. This keeps the first line and the lines that share the most words with the question, in their order.
function trim(notes, q, left) {
  if (size(notes) <= left) return notes;
  const words = t => t.toLowerCase().match(/[a-z\d%]{4,}/g) || [], ask = new Set(words(q)), out = new Set([0]);
  const lines = notes.split('\n').flatMap(l => l.length > 320 ? l.match(/.{1,320}(?:\s|$)|.{1,320}/g) : [l]).map(l => l.trim()).filter(Boolean);
  const best = lines.map((l, i) => [i, words(l).filter(w => ask.has(w)).length / Math.sqrt(l.length + 60)]).slice(1).sort((a, b) => b[1] - a[1] || a[0] - b[0]);
  let used = size(lines[0]) + 12; if (used > left) return '';
  for (const [i] of best) { const n = size(lines[i]) + 12; if (used + n > left) continue; used += n; out.add(i); }
  return [...out].sort((a, b) => a - b).map((i, k, a) => (k && a[k - 1] !== i - 1 ? '… ' : '') + lines[i]).join('\n');
}
function doubt(ask, pc) {
  const text = notes => `I’m an MBA student preparing for consulting case interviews. Please answer my doubt in simple words, in under 150 words, with a small example if it helps. I may ask more after that.\n\nMY DOUBT\n${ask}${notes ? `\n\nNOTES FROM THE PAGE I’M READING (${pc.title})\n${notes}` : ''}`;
  return { full: text(pc.text), short: text(pc.text ? trim(pc.text, ask, room() - size(text('')) - size(pc.title) - 90) : ''), what: 'your question' };
}
// Opens Claude with a doubt. Gives back what to tell the student, and the address in case it didn't open.
function askDoubt(ask, pc) {
  const p = doubt(ask, pc), t = fit(p), a = document.createElement('a'), copied = copyNow(p.full, $('#ask-form')), win = pop(url(t));
  a.href = url(t); if (!win) { a.target = '_blank'; a.rel = 'noopener'; document.body.append(a); a.click(); a.remove(); }
  if (!t && !copied) copyText(p.full);
  return { url: a.href, text: `${told(!!t, copied, p, win).replace(' to start', '')} Ask your follow-ups there too.` };
}

const acts = {
  own(a, e) { go(a, e); },
  'own-again'(a, e) { if (plainPress(e) && pop(a.href)) e.preventDefault(); },
  'own-copy'(b) { const p = asks[b.dataset.own](b); copyText(p.full, b); remember(p); },
  'own-paste'() { openPaste(); },
  'own-add'() { take($('#own-text').value); },
  'own-yes'() { const h = held; held = null; if (h) save(h.r, h.text).then(() => goTo('#score-' + h.r.key)); }
};
return { on, BY, asks, link, box, show, where, doubt, askDoubt, fit, size, ROOM, ticket, read, readCard, land, take, openPaste, note, saidHtml, news, acts };
};
