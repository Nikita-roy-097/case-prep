// CaseKraft: lessons, live interviews, scorecards, recaps and progress.
// views.js draws the home page, the written cases, the drills and the casebooks. chat.js is the doubt chat.
// Every live case is new: gen.js writes it, or Claude does, on patterns from the schools' casebooks. No casebook text is included.
// sim.js is the interviewer that works without AI, and voice.js lets the interviewer speak and you answer out loud.
(() => {
'use strict';
const FAIR = window.CK_FAIR;   // fair.js: the checks that keep the interviewer and the scorecard fair
const GEN = window.CK_GEN;     // gen.js: writes a new case each time, on patterns from the schools' casebooks
const SIM = window.CK_SIM;     // sim.js: the built-in interviewer, which needs no AI

/* ------------------------------ helpers ------------------------------ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = n => String(n).padStart(2, '0');
const dayKey = (t = Date.now()) => { const d = new Date(t); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
const dayLabel = k => {
  if (k === dayKey()) return 'Today';
  if (k === dayKey(Date.now() - 864e5)) return 'Yesterday';
  const [y, m, d] = k.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' });
};
const mmss = sec => pad(Math.floor(sec / 60)) + ':' + pad(Math.floor(sec % 60));
const durLabel = sec => sec < 60 ? 'under a minute' : Math.round(sec / 60) + ' min';
const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const avg = a => { const v = a.filter(x => typeof x === 'number' && isFinite(x)); return v.length ? v.reduce((s, x) => s + x, 0) / v.length : null; };
const fmt1 = v => v == null ? '–' : (Math.round(v * 10) / 10).toFixed(1);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
// Browser storage, with a copy in memory for browsers that block it or run out of room.
// Whoever is signed in (account.js) has a drawer of their own: the names of their things end in @ and the account's id. Settings that belong to
// the device, such as the voice, are shared.
const IN_CLAUDE = !!window.claude?.use;
const MINE = ['cpd.sessions', 'cpd.learned', 'cpd.notes', 'cpd.deleted', 'cpd.run', 'cpd.lesson', 'ck.plan', 'ck.done', 'ck.quiz', 'ck.play', 'ck.chats', 'ck.chatgone', 'ck.out', 'ck.since'];
const ME = (() => { if (IN_CLAUDE || !window.CK_CONFIG?.firebase) return null; try { const m = JSON.parse(localStorage.getItem('ck.me')); return typeof m?.id === 'string' ? { name: '', mail: '', ...m } : null; } catch { return null; } })();
const keyOf = k => ME && MINE.includes(k) ? k + '@' + ME.id : k;
const MEM = {}; let shut = false;
const LS = {
  get(name, d) { const k = keyOf(name); let v = null; try { v = localStorage.getItem(k); } catch { /* blocked */ } try { return v ? JSON.parse(v) : k in MEM ? JSON.parse(MEM[k]) : d; } catch { return d; } },
  set(name, v) { const k = keyOf(name); if (shut && k !== name) return; MEM[k] = JSON.stringify(v); try { localStorage.setItem(k, MEM[k]); delete MEM[k]; } catch { try { localStorage.removeItem(k); } catch { /* blocked */ } } },
  del(name) { const k = keyOf(name); delete MEM[k]; try { localStorage.removeItem(k); } catch { /* blocked */ } }
};
// The same shuffle every time for the same seed, so answers don’t jump around: [[item, original position], …].
function shuffled(list, seed) {
  let h = 2166136261; for (const c of String(seed)) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  const rnd = () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; };
  const a = list.map((x, i) => [x, i]);
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const stripHtml = h => String(h).replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ').replace(/<br\s*\/?>|<\/(p|li|tr|h3|div)>/gi, '\n').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/[ \t]+/g, ' ').replace(/\n\s+/g, '\n').trim();

const TOPICS = [
  { id: 'profitability', name: 'Profitability', note: 'Profits fell, or costs are too high', lesson: 'profitability' },
  { id: 'market-entry', name: 'Market entry', note: 'A new country, city or segment', lesson: 'market-entry' },
  { id: 'pricing', name: 'Pricing', note: 'What to charge, and why', lesson: 'pricing' },
  { id: 'growth', name: 'Growth', note: 'Sell more, or something new', lesson: 'growth' },
  { id: 'ma', name: 'M&A and PE', note: 'Should we buy it? At what price?', lesson: 'ma' },
  { id: 'npl', name: 'Product launch', note: 'Bring something new to market', lesson: 'npl' },
  { id: 'unconventional', name: 'Unconventional', note: 'Operations, public policy, odd problems', lesson: 'unconventional' },
  { id: 'guesstimate', name: 'Guesstimates', note: 'Estimate a number from scratch', lesson: 'g-method' },
  { id: 'fundamentals', name: 'Fundamentals', note: 'A spoken quiz on method, finance and maths', lesson: 'flow', drillOnly: true },
  { id: 'mixed', name: 'Surprise me', note: 'Any type of case', lesson: 'how-to-use' }
];
const TOPIC = Object.fromEntries(TOPICS.map(t => [t.id, t]));
const CASE_TOPICS = TOPICS.filter(t => !t.drillOnly && t.id !== 'mixed').map(t => t.id);
const SKILLS = [
  { id: 'clarifying', name: 'Clarifying', lesson: 'clarify' },
  { id: 'structuring', name: 'Structuring', lesson: 'mece' },
  { id: 'analysis', name: 'Analysis', lesson: 'analysis' },
  { id: 'math', name: 'Maths', lesson: 'm-mental' },
  { id: 'insight', name: 'Insight', lesson: 'synthesis' },
  { id: 'synthesis', name: 'Synthesis', lesson: 'synthesis' },
  { id: 'communication', name: 'Communication', lesson: 'dos' }
];
// How a case type reads in the middle of a sentence.
const WORD = { profitability: 'profitability', 'market-entry': 'market entry', pricing: 'pricing', growth: 'growth', ma: 'M&A', npl: 'product launch', unconventional: 'unconventional', guesstimate: 'guesstimate' };
const topicWord = id => WORD[id] || 'mixed';
const aCase = id => id === 'guesstimate' ? 'a guesstimate' : (/^[uM]/.test(topicWord(id)) ? 'an ' : 'a ') + topicWord(id) + ' case';

/* ------------------------------ state ------------------------------ */
const S = {
  view: 'home', lesson: null, vs: { id: '', who: 'last', kind: 'all', all: 0 }, recap: null, notesJob: null, score: null, selfFor: null, scoring: {},
  practice: { topic: 'profitability', mode: 'case', difficulty: '', industry: '', school: '', style: '', speed: 'default' },
  run: null, busy: false, ctl: null, clockTimer: null
};
const AI = { fn: null, state: 'unknown' };
AI.ready = new Promise(r => { AI.readyResolve = r; });
const DICT = { d: null, listening: false, base: '', box: null, of: '', t0: 0, t1: 0, sec: 0, said: '' };
const Store = { db: null, uid: null, col: null, prefsDoc: null, notesCol: null, sync: 'off', pushed: false, sessions: [], learned: new Set(), notes: {}, loaded: false, readyResolve: null };
Store.ready = new Promise(r => { Store.readyResolve = r; });
// The visitor's own Claude, for the site outside Claude (own.js).
const Own = window.CK_OWN({
  $, esc, LS, Store, SKILLS, TOPIC, IN_CLAUDE, copyText, newId, dayKey, fmt1, topicWord, openDlg, closeDlg, scorePart, saveSession, updateSession, route,
  scoreOf: s => scoreOf(s), fmt: t => Chat.fmt(t), signedIn: () => !!Account.me, canSignIn: () => Account.on
});

/* ------------------------------ lessons index ------------------------------ */
const MODS = window.LEARN || [];
const LESSONS = [];
for (const m of MODS) for (const l of m.lessons) LESSONS.push({ ...l, mod: m });
const LESSON = Object.fromEntries(LESSONS.map(l => [l.id, l]));
const lessonText = LESSONS.map(l => (l.title + ' ' + stripHtml(l.html)).toLowerCase());
const MOCKS = window.MOCKS || [];
const MOCK = Object.fromEntries(MOCKS.map(m => [m.id, m]));
const LEVELS = ['Easy', 'Moderate', 'Challenging'], casesOf = topic => MOCKS.filter(m => m.topic === topic);
// The one to play next: a case you have begun, or else the first that you haven’t completed.
const nextUp = ms => { const part = LS.get('ck.play', {}); return ms.find(m => part[m.id]?.turns?.length) || ms.find(m => !completed(m.id)) || ms[0]; };
const onePerLevel = ms => LEVELS.map(d => nextUp(ms.filter(m => m.difficulty === d))).filter(Boolean);
// After a case: another one of the same type, at the same level, or a level up if it went well.
function nextCase(m, overall) {
  const to = Math.min(2, LEVELS.indexOf(m.difficulty) + (overall >= 7.5 ? 1 : 0)), far = x => Math.abs(LEVELS.indexOf(x.difficulty) - to);
  return casesOf(m.topic).filter(x => x.id !== m.id && !completed(x.id)).sort((a, b) => far(a) - far(b))[0] || null;
}
// A lesson shows the cases written for it (lesson field); otherwise one of each level from its topic.
function lessonMocks(l) {
  const own = MOCKS.filter(m => m.lesson === l.id);
  return own.length ? own : onePerLevel(casesOf(l.topic).filter(m => !m.lesson));
}

/* ------------------------------ store ------------------------------ */
// Local-first. Progress always lives in this browser (localStorage), so it works for every visitor.
// When the viewer may also write to this page's database (the owner, or an Editor), each change is
// mirrored to their private data/users/<id> space and merged back on load, so it follows them across
// devices. People outside the owner's organization can't write there; for them it stays local.
function setPill(kind, text) {
  const p = $('#store-pill'); p.className = 'pill' + (kind ? ' is-' + kind : ''); p.lastElementChild.textContent = text; p.title = text;
}
function pillState() {
  if (Account.me) setPill(...Account.pill());
  else if (Store.sync === 'ok') setPill('ok', 'Progress saved to your Claude account');
  else if (Store.sync === 'failed') setPill('warn', 'Progress saved in this browser only');
  else setPill('', 'Progress saved in this browser');
}
async function initStore() {
  Store.sessions = LS.get('cpd.sessions', []);
  Store.learned = new Set(LS.get('cpd.learned', []));
  Store.notes = LS.get('cpd.notes', {});
  Store.loaded = true; Store.readyResolve();
  // Signed in on the public site: the same calls that save to the Claude account put things in the account's outbox (account.js).
  if (Account.me) { Store.db = Account; Store.col = { doc: Account.ref }; Store.notesCol = { doc: day => Account.ref('note-' + day) }; }
  pillState(); onDataChanged(); Account.start();
  if (!IN_CLAUDE) return;
  let db = null, user = null;
  try { [db, user] = await Promise.all([claude.use('db'), claude.use('user')]); } catch { /* treat as absent */ }
  let uid = null;
  try { uid = db && user ? await user.id() : null; } catch { uid = null; }
  if (!db || !uid) return;
  Store.db = db; Store.uid = uid; Store.sync = 'unknown';
  Store.col = db.collection('data/users/' + uid);
  Store.prefsDoc = db.doc('data/users/' + uid + '/prefs');
  Store.notesCol = Store.prefsDoc.collection('notes');
  Store.col.onSnapshot(snap => {
    const remote = [], chats = []; let prefs = null;
    for (const d of snap.docs) {
      const x = d.data(); if (!x) continue;
      if (x.kind === 'session') remote.push(x); else if (x.kind === 'prefs') prefs = x; else if (x.kind === 'chat') chats.push(x);
    }
    mergeRemote(remote, prefs); Chat.merge(chats);
    if (snap.docs.length && Store.sync === 'unknown') { Store.sync = 'ok'; pillState(); }
    if (!snap.metadata?.fromCache && !Store.pushed) {
      Store.pushed = true;
      const here = new Map(Store.sessions.map(s => [s.id, s]));
      pushMissing(new Set(remote.filter(r => !(r.unscored && here.get(r.id) && !here.get(r.id).unscored)).map(r => r.id)), prefs);
    }
  }, () => { /* the browser copy still works */ });
  Store.notesCol.onSnapshot(snap => {
    const n = { ...Store.notes }; let changed = false;
    for (const d of snap.docs) { const x = d.data(); if (x && x.text && n[d.id] !== x.text) { n[d.id] = x.text; changed = true; } }
    if (changed) { Store.notes = n; LS.set('cpd.notes', n); if (S.view === 'progress') renderProgress(); }
  }, () => { /* notes are optional */ });
}
function mergeRemote(remote, prefs) {
  const byId = new Map(Store.sessions.map(s => [s.id, s]));
  const gone = new Set(LS.get('cpd.deleted', []));
  let changed = false;
  for (const r of remote) {
    const mine = byId.get(r.id);
    if (gone.has(r.id) || (mine && !(mine.unscored && !r.unscored && !S.scoring[r.id]?.busy))) continue;
    byId.set(r.id, r); changed = true;
  }
  if (changed) { Store.sessions = [...byId.values()].sort((a, b) => a.startedAt - b.startedAt); LS.set('cpd.sessions', Store.sessions); }
  if (prefs) {
    const s = new Set([...Store.learned, ...(Array.isArray(prefs.learned) ? prefs.learned : [])]);
    if (s.size !== Store.learned.size) { Store.learned = s; LS.set('cpd.learned', [...s]); changed = true; }
    // Ticks from the plan, the drills and the quick checks: keep what either side has.
    for (const k of ['plan', 'done', 'quiz']) {
      const far = prefs[k] && typeof prefs[k] === 'object' ? prefs[k] : {}, near = LS.get('ck.' + k, {});
      if (Object.keys(far).some(x => !(x in near))) { LS.set('ck.' + k, { ...far, ...near }); changed = true; }
    }
  }
  if (changed) onDataChanged();
}
// One remote write; on failure the browser copy stands and the pill says so.
async function remoteWrite(fn) {
  if (!Store.db) return false;
  try { await fn(); if (Store.sync !== 'ok') { Store.sync = 'ok'; pillState(); } return true; }
  catch { if (Store.sync !== 'failed') { Store.sync = 'failed'; pillState(); } return false; }
}
// Ticks and small choices, kept in one document next to the sessions.
const prefsNow = () => ({ kind: 'prefs', learned: [...Store.learned], plan: LS.get('ck.plan', {}), done: LS.get('ck.done', {}), quiz: LS.get('ck.quiz', {}) });
function savePrefs(ticks) {
  if (Account.me) Account.put(ticks.map(t => 't/' + t));
  else learnedWrite = learnedWrite.then(() => remoteWrite(() => Store.prefsDoc.set(prefsNow())));
}
const allTicks = () => [...[...Store.learned].map(id => 'learned/' + id), ...['plan', 'done', 'quiz'].flatMap(k => Object.keys(LS.get('ck.' + k, {})).map(id => k + '/' + id))];
function keep(k, id, v) { const all = LS.get('ck.' + k, {}); if (v == null) delete all[id]; else all[id] = v; LS.set('ck.' + k, all); savePrefs([k + '/' + id]); }
async function pushMissing(remoteIds, prefs) {
  if (Account.me) { Account.put(Store.sessions.filter(s => !remoteIds.has(s.id)).map(s => s.id)); return; }
  for (const s of Store.sessions) {
    if (remoteIds.has(s.id)) continue;
    if (!(await remoteWrite(() => Store.col.doc(s.id).set(s)))) return;
  }
  const p = prefsNow(), size = x => Object.keys(x || {}).length;
  if (p.learned.length > (prefs?.learned?.length || 0) || ['plan', 'done', 'quiz'].some(k => size(p[k]) > size(prefs?.[k]))) savePrefs();
}
async function saveSession(rec) {
  await Store.ready;
  if (!Store.sessions.some(s => s.id === rec.id)) Store.sessions = [...Store.sessions, rec];
  LS.set('cpd.sessions', Store.sessions);
  remoteWrite(() => Store.col.doc(rec.id).set(rec));
  return { ok: true };
}
async function deleteSession(id) {
  Store.sessions = Store.sessions.filter(s => s.id !== id);
  LS.set('cpd.sessions', Store.sessions);
  LS.set('cpd.deleted', [...LS.get('cpd.deleted', []), id].slice(-500));
  onDataChanged();
  remoteWrite(() => Store.col.doc(id).delete());
}
let learnedWrite = Promise.resolve();
function setLearned(id, on) {
  const s = new Set(Store.learned); on ? s.add(id) : s.delete(id); Store.learned = s;
  LS.set('cpd.learned', [...s]); savePrefs(['learned/' + id]);
  onDataChanged();
}
async function saveNote(day, text) {
  Store.notes = { ...Store.notes, [day]: text };
  LS.set('cpd.notes', Store.notes);
  remoteWrite(() => Store.notesCol.doc(day).set({ text, at: Date.now() }));
}
/* ---- the account on the public site: what account.js needs to know, and what it brings */
const itemOf = id => id.startsWith('chat-') ? Chat.one(id.slice(5)) : id.startsWith('note-') ? (Store.notes[id.slice(5)] ? { text: Store.notes[id.slice(5)] } : null) : Store.sessions.find(s => s.id === id);
const tickOf = (k, id) => k === 'learned' ? (Store.learned.has(id) ? 1 : null) : LS.get('ck.' + k, {})[id] ?? null;
// What has changed in the account since last time. A change of your own that is still waiting to be saved (it is in the outbox) stays as it is.
function takeItems(got, out) {
  const all = new Map(Store.sessions.map(s => [s.id, s])), notes = { ...Store.notes };
  for (const { id, k, v } of got) {
    if (out[id]) continue;
    if (k === 'ticks') {
      const learned = new Set(Store.learned), mine = (g, x) => out[`t/${g}/${x}`];
      for (const [x, t] of Object.entries(v.learned || {})) if (!mine('learned', x)) { if (t) learned.add(x); else learned.delete(x); }
      Store.learned = learned; LS.set('cpd.learned', [...learned]);
      for (const g of ['plan', 'done', 'quiz']) { const here = LS.get('ck.' + g, {}); for (const [x, t] of Object.entries(v[g] || {})) if (!mine(g, x)) { if (t == null) delete here[x]; else here[x] = t; } LS.set('ck.' + g, here); }
    } else if (id.startsWith('chat-')) Chat.take(id.slice(5), k === 'chat' && Array.isArray(v?.msgs) ? v : null);
    else if (id.startsWith('note-')) { if (k === 'note' && typeof v?.text === 'string') notes[id.slice(5)] = v.text; else delete notes[id.slice(5)]; }
    else if (k === 'gone') all.delete(id);
    else if (k === 'session' && v?.id === id && Number.isFinite(v.startedAt)) all.set(id, v);
  }
  Store.sessions = [...all.values()].sort((a, b) => a.startedAt - b.startedAt); LS.set('cpd.sessions', Store.sessions);
  Store.notes = notes; LS.set('cpd.notes', notes);
  onDataChanged();
}
// What someone did in this browser before they signed in.
const strays = () => ({ sessions: Store.sessions.length, lessons: Store.learned.size, chats: LS.get('ck.chats', []).length, open: (LS.get('cpd.run', null)?.run ? 1 : 0) + Object.keys(LS.get('ck.play', {})).length, ticks: allTicks().length - Store.learned.size });
// It moves into the account's drawer, and waits there to be sent. If there is no room for it, nothing changes.
function adopt(uid, stamp) {
  const out = {}, moved = [], at = '@' + uid, move = (a, b) => { const v = localStorage.getItem(a); if (v == null) return; localStorage.removeItem(a); try { localStorage.setItem(b, v); } catch (e) { localStorage.setItem(a, v); throw e; } };
  for (const id of [...Store.sessions.map(s => s.id), ...LS.get('ck.chats', []).map(c => 'chat-' + c.id), ...Object.keys(Store.notes).map(d => 'note-' + d), ...allTicks().map(t => 't/' + t)]) out[id] = stamp();
  try {
    localStorage.setItem('ck.out' + at, JSON.stringify(out)); localStorage.removeItem('ck.since' + at);
    for (const k of MINE) if (k !== 'ck.out' && k !== 'ck.since') { move(k, k + at); moved.push(k); }   // one after another, so nothing is ever there twice
    return true;
  } catch {
    localStorage.removeItem('ck.out' + at); for (const k of moved) move(k + at, k);
    return false;
  }
}
// Signing out empties the account's drawer in this browser.
function forget(uid) { shut = true; for (const k of MINE) { delete MEM[k + '@' + uid]; try { localStorage.removeItem(k + '@' + uid); } catch { /* blocked */ } } }
// Something was saved in another tab: this one goes on from there, so neither overwrites the other.
addEventListener('storage', e => {
  if (e.newValue == null) return;
  if (e.key === keyOf('cpd.sessions')) Store.sessions = LS.get('cpd.sessions', []);
  else if (e.key === keyOf('cpd.learned')) Store.learned = new Set(LS.get('cpd.learned', []));
  else if (e.key === keyOf('cpd.notes')) Store.notes = LS.get('cpd.notes', {});
  else if (e.key === keyOf('ck.chats')) { Chat.reload(); return; }
  else if (!['ck.plan', 'ck.done', 'ck.quiz'].some(k => e.key === keyOf(k))) return;
  onDataChanged();
});
function onDataChanged() {
  const v = S.view;
  if (v === 'progress') renderProgress();
  if (v === 'practice') { if (S.run) renderOver(); else { renderReco(); renderResume(); Own.news(); } }
  if (v === 'overview') renderOverview();
  if (v === 'learn') { renderLearnNav(); renderLessonMeta(); }
  if (v === 'recap') renderRecap();
  if (v === 'score') renderScore();
  Views.dataChanged(v);
}

/* ------------------------------ AI + dictation ------------------------------ */
async function initAI() {
  if (!window.claude?.use) { AI.state = 'off'; renderAIBanner(); AI.readyResolve(); return; }
  try { AI.fn = await claude.use('sample'); } catch { AI.fn = null; }
  AI.state = AI.fn ? 'ready' : 'off';
  renderAIBanner();
  AI.readyResolve();
}
const AI_OFF = new Set(['not_granted', 'sampling_disabled', 'not_declared', 'capability_disabled', 'capability_removed']);
function aiErrorText(e) {
  const c = e?.code;
  if (AI_OFF.has(c)) return IN_CLAUDE ? 'Claude isn’t available here right now. If this page is yours, sign in to Claude and allow it when it asks.'
    : 'This page has no Claude of its own. This only works in the Claude version, where you did the interview.';
  if (c === 'rate_limited') return e?.reason === 'usage_limit' ? 'You’ve reached your Claude usage limit for now. Try again later.' : 'Too many requests at once. Wait a moment, then try again.';
  if (c === 'session_expired') return 'Your Claude session has expired. Sign in again, then try once more.';
  if (c === 'refused') return 'Claude didn’t answer that one. Try putting it another way.';
  if (c === 'prompt_too_large') return 'This conversation has become too long. Finish here and start a new one.';
  return 'Claude didn’t answer. Check your connection and try again.';
}
// One microphone for every answer box. DICT.box is the box you are speaking into.
// In Claude it is Claude's dictation. Everywhere else it is the browser's own speech recognition. Both look the same from here (voice.js).
const MIC_ERR = {
  not_granted: IN_CLAUDE ? 'The microphone isn’t allowed here. Allow it when Claude asks, or type your answer.' : 'Your browser didn’t let CaseKraft use the microphone. Allow it for this site (the icon next to the address), then try again. You can always type.',
  no_mic: 'I couldn’t find a microphone. Connect one, or type your answer.',
  offline: 'This browser can’t reach a speech service, so it can’t hear you. That’s common in browsers that are built into another app. To talk, open CaseKraft in Chrome, Edge or Safari. You can always type.',
  unavailable: 'This browser couldn’t start listening. Chrome, Edge and Safari can. You can always type your answer.'
};
const MIC_NOTE = 'Your browser turns your voice into text with its own speech service, and that is usually online: Google’s in Chrome, Microsoft’s in Edge, Apple’s in Safari. CaseKraft only gets the text. It keeps no recording.';
const VO = { mouth: null, known: false, state: '', n: 0, fails: 0, set: { talk: 1, on: 1, voice: '', rate: 1, auto: 0, ...LS.get('ck.voice', {}) } };
const keepVoice = () => LS.set('ck.voice', { ...VO.set, on: VO.fails > 1 ? 1 : VO.set.on });   // a voice that failed gets another chance next time
async function initVoice() {
  const V = window.CK_VOICE, shown = () => { renderHow(); voiceState(VO.state); Views.voiceReady(); };
  if (!IN_CLAUDE) { earIs(V.browserEar()); mouthIs(V.browserMouth()); VO.known = true; shown(); return; }
  // Claude can take a while to say whether it has a voice for you, so each half appears as soon as it is there.
  // Where Claude has none, the browser's own voice reads the lines, and its speech recognition listens if this page may use the microphone.
  const mic = () => { try { return !!document.featurePolicy?.allowsFeature('microphone'); } catch { return false; } };
  shown();
  await Promise.all([
    V.claudeMouth(claude).then(m => { mouthIs(m || V.browserMouth()); shown(); }),
    claude.use('dictation').catch(() => null).then(d => { earIs(d || (mic() ? V.browserEar() : null)); shown(); })
  ]);
  VO.known = true; shown();
}
function mouthIs(m) {
  VO.mouth = m; document.body.classList.toggle('can-hear', !!m); if (!m) return;
  m.onVoices = renderHow;
  // Phones let a page speak only after it made a sound during a tap: this one is silent.
  document.addEventListener('click', () => VO.mouth?.unlock(), { once: true, capture: true });
}
function earIs(d) {
  DICT.d = d;
  if (d) {
    document.body.classList.add('can-speak');
    const write = t => { if (DICT.box?.isConnected) { DICT.box.value = t.charAt(0).toUpperCase() + t.slice(1); DICT.box.scrollTop = DICT.box.scrollHeight; } };
    const clock = () => { DICT.t1 = Date.now(); DICT.t0 ||= DICT.t1 - 700; };
    d.onPartial(({ text }) => { if (DICT.listening && text) { clock(); write((DICT.base ? DICT.base + ' ' : '') + text); } });
    d.onFinal(({ text }) => { if (!text) return; clock(); DICT.said += ' ' + text; DICT.base = (DICT.base ? DICT.base + ' ' : '') + text; write(DICT.base); });
    d.onState(({ state, reason }) => {
      DICT.listening = state === 'listening';
      if (!DICT.listening && DICT.t0) { DICT.sec += (DICT.t1 - DICT.t0) / 1000; DICT.t0 = 0; }
      for (const m of $$('.mic')) { const on = DICT.listening && $(m.dataset.for) === DICT.box; m.classList.toggle('on', on); m.setAttribute('aria-pressed', String(on)); m.textContent = on ? 'Stop' : 'Speak'; }
      if (DICT.box?.id === 'answer') { if (DICT.listening) voiceState('listening'); else if (VO.state === 'listening') voiceState('yours'); }
      if (DICT.box?.id === 'cue-a') Views.mic(DICT.listening);
      if (!DICT.listening && MIC_ERR[reason]) micFailed(reason);
    });
  }
}
// Straight from the click: browsers open the microphone only then.
function listen(box) {
  if (DICT.of !== box.id) Object.assign(DICT, { of: box.id, sec: 0, said: '' });
  Object.assign(DICT, { box, base: box.value.trim(), t0: 0 });
  return DICT.d.start().then(() => true, err => { micFailed(err?.code); return false; });
}
function speak(btn) {
  if (!DICT.d) return;
  if (DICT.listening) { DICT.d.stop().catch(() => {}); return; }
  const box = $(btn.dataset.for); if (micTold(() => listen(box))) listen(box);
}
// Your browser's speech service is usually online, so CaseKraft says so once before you talk for the first time.
function micTold(then) {
  if (DICT.d.kind !== 'browser' || LS.get('ck.mic', 0)) return true;
  openDlg(`<h2>Before you talk</h2><p>${esc(MIC_NOTE)}</p><div class="row"><button class="btn primary" type="button" id="mic-ok">All right, listen to me</button><button class="btn ghost" type="button" data-act="close-dlg">I’ll type</button></div>`);
  $('#mic-ok').onclick = () => { LS.set('ck.mic', 1); closeDlg(); then(); };
  return false;
}
function micFailed(code) {
  const t = code === 'offline' && navigator.onLine === false ? 'You’re offline, and your browser needs a connection to turn speech into text. Type your answer for now.' : MIC_ERR[code] || MIC_ERR.unavailable;
  if (code === 'not_granted' && IN_CLAUDE) document.body.classList.remove('can-speak');
  if (talking() && S.view === 'practice') voiceState('yours', t);
  else if (!Views.micFailed(t)) openDlg(`<h2>I can’t hear you</h2><p>${esc(t)}</p><div class="row"><button class="btn primary" type="button" data-act="close-dlg">OK</button></div>`);
}
// Stop listening and wait for the last words, then let go of the box so that nothing is typed into it later.
async function stopSpeaking() {
  if (DICT.listening) { try { await DICT.d.stop(); } catch { /* it had already stopped */ } }
  DICT.box = null; DICT.base = '';
}
// How long you spoke, and how many words and fillers there were: for the scorecard. The sound itself is never kept.
function countSpoken(run) {
  const said = DICT.said.trim(), sec = DICT.sec; Object.assign(DICT, { sec: 0, said: '' });
  if (!said || sec < 1) return;
  const s = run.spoke ||= { n: 0, sec: 0, words: 0, fill: 0, long: 0 }, words = said.split(/\s+/).length;
  s.n++; s.sec = Math.round((s.sec + sec) * 10) / 10; s.words += words; s.fill += (said.match(SIM.FILL) || []).length; s.long = Math.max(s.long, Math.round(sec));
}

/* ------------------------------ talking in the interview room ------------------------------ */
// The interviewer's lines are read out loud and you answer by talking. The text always stays on the screen, and you can type at any time.
const talking = () => !!S.run?.talk && S.run.status === 'live' && !!(VO.mouth || DICT.d);
const touch = () => matchMedia('(pointer: coarse)').matches;
// The line over the answer box, the same in both rooms. full says what you can do with the words that are already there. On a phone it has to fit in one line.
function stateLine(st, ear, full) {
  const phone = matchMedia('(max-width: 640px)').matches, press = touch() ? 'Tap' : 'Press';
  return { speaking: !ear ? 'The interviewer is speaking' : phone ? `Speaking. ${press} Talk to cut in.` : `The interviewer is speaking. ${press} Talk to cut in.`, opening: phone ? 'Opening the microphone' : 'Opening the microphone. Your browser may ask you first.',
    listening: phone ? `Listening. ${press} Done at the end.` : `I’m listening. ${press} Done when you’ve finished.`, thinking: 'The interviewer is thinking' }[st]
    || (!ear ? 'Your turn' : full ? (phone ? `${full[0].toUpperCase() + full.slice(1)}, or go on talking.` : `Read it over and ${full}, or go on talking.`) : touch() ? 'Your turn. Tap Talk and answer.' : phone ? 'Your turn. Press Talk.' : 'Your turn. Press Talk, or the space bar.');
}
const muteHtml = () => (VO.set.on ? 'Mute' : 'Unmute') + '<span class="wide"> the voice</span>', SAID_HERE = 'What you say appears here';
// What the room shows: the interviewer is speaking, it's your turn, it is listening, or it is thinking.
function voiceState(s, msg) {
  VO.state = s || 'yours'; const run = S.run; if (run?.status !== 'live' || run.mode === 'buddy') return;
  const on = talking(), ear = !!DICT.d, st = VO.state, full = !!$('#answer').value.trim(), show = (id, ok) => $(id).classList.toggle('hide', !ok), typed = on && !ear;
  $('#composer').classList.toggle('talks', on); $('#composer').dataset.v = st;
  $('#chat').setAttribute('aria-live', on && VO.mouth && VO.set.on ? 'off' : 'polite');   // or a screen reader would talk over the interviewer
  show('#talk-bar', on); show('#talk', on && ear); show('#talk-edit', on && st === 'listening'); show('#talk-on', !on && !!(VO.mouth || ear));
  show('#send', !on || (st !== 'listening' && (full || typed))); show('#say-again', !!VO.mouth); show('#voice-on', !!VO.mouth); show('#talk-off', ear);
  $('#talk-on').textContent = ear ? 'Talk instead' : 'Read it to me';
  $('#answer').placeholder = on && ear ? SAID_HERE : 'Answer as you would out loud. Enter sends, Shift+Enter starts a new line.';
  if (!on) { $('#talk-state').textContent = st === 'thinking' ? 'The interviewer is thinking' : 'Your turn'; return; }
  const b = $('#talk'); b.disabled = st === 'thinking' || st === 'opening'; b.classList.toggle('on', st === 'listening');
  b.lastElementChild.textContent = st === 'listening' ? 'Done' : full ? 'Go on talking' : 'Talk';
  $('#voice-on').innerHTML = muteHtml();
  $('#say-again').disabled = st === 'thinking' || st === 'listening';
  $('#talk-state').textContent = msg || stateLine(st, ear, full && 'send it');
}
function hush() { VO.n++; VO.mouth?.stop(); }
// Nothing that needs the keyboard has the focus. A heading gets it when a page opens, so that screen readers start there.
const idle = () => { const a = document.activeElement; return !a || a === document.body || a.tabIndex < 0 || !a.offsetParent; };
// Reads a line of the interviewer out loud, then it's your turn.
async function sayLine(m, again) {
  if (!talking()) return;
  const my = ++VO.n; if (!m || !VO.mouth || !(VO.set.on || again)) { yourTurn(); return; }
  voiceState('speaking'); let how = '', code = '';
  try { how = await VO.mouth.speak(lineOf(m), VO.set); VO.fails = 0; } catch (e) { code = e?.code || 'unavailable'; }
  if (my !== VO.n || !talking()) return;   // you cut in, or the interview is over
  yourTurn(voiceFailed(code));
  if (how === 'done' && VO.set.auto && DICT.d?.kind === 'browser' && !document.hidden && !$('#answer').value.trim()) setTimeout(() => { if (my === VO.n && VO.state === 'yours' && !S.busy) talk(); }, 250);
}
// A line that couldn't be read out: what to tell you, and whether to go on trying.
function voiceFailed(code) {
  if (code === 'not_granted') mouthIs(null); else if (code && code !== 'no_gesture' && ++VO.fails > 1) VO.set.on = 0;
  return code === 'no_gesture' ? 'Press Repeat to hear it.' : code === 'not_granted' ? 'The voice isn’t allowed on this page, so you’ll read the interviewer’s lines.' : code ? 'The voice isn’t working right now, so please read this one.' : '';
}
const lineOf = m => m.t + (m.ex && !/\bhere\b/i.test(m.t) ? '\nThe numbers are on your screen.' : '');
function yourTurn(msg) {
  voiceState('yours', msg);
  if (S.view === 'practice' && !$('#talk').classList.contains('hide') && (idle() || document.activeElement.closest('#composer .acts, #talk-bar, #run-hint'))) $('#talk').focus({ preventScroll: true });
}
// The big button: press it to talk, press it again when you're done.
async function talk() {
  if (S.busy || !talking() || !DICT.d || VO.state === 'opening') return;
  if (DICT.listening) { if (!(await sendAnswer()) && talking()) voiceState('yours', 'I didn’t catch anything. Press Talk and say it again.'); return; }
  hush(); if (!micTold(talk)) { voiceState('yours'); return; }
  const go = listen($('#answer'));
  if (!DICT.listening) voiceState('opening');
  await go;
}
function talkMode(on) {
  VO.set.talk = on; keepVoice(); if (!S.run) return;
  S.run.talk = on; hush(); stopSpeaking(); voiceState('yours'); $(on && DICT.d ? '#talk' : '#answer').focus({ preventScroll: true }); persistRun();
}
// The setup page: talk or type, and which voice.
const IOS = /iP(?:hone|ad|od)/.test(navigator.userAgent) || (/Mac/.test(navigator.platform || '') && navigator.maxTouchPoints > 1);
function renderHow() {
  const box = $('#how-set'), m = VO.mouth, ear = DICT.d, on = !!VO.set.talk && !!(m || ear), show = (q, ok) => { for (const x of $$(q, box)) x.classList.toggle('hide', !ok); };
  box.classList.toggle('hide', S.practice.mode === 'drill' && AI.state === 'off');
  $('#talk-seg').classList.toggle('hide', !m && !ear);
  for (const b of $$('#talk-seg button')) b.setAttribute('aria-pressed', String((b.dataset.talk === '1') === on));
  $('#talk-seg [data-talk="1"]').textContent = ear ? 'Talk' : 'Listen and type'; $('#talk-seg [data-talk="0"]').textContent = ear ? 'Type' : 'Read and type';
  show('.vo', on && !!m); show('.au', on && ear?.kind === 'browser' && !IOS);
  if (m) {
    const list = m.list(), key = list.map(v => v.id).join('|'), sel = $('#f-voice');
    if (sel.dataset.now !== key) { sel.dataset.now = key; sel.innerHTML = (m.kind === 'browser' ? '<option value="">The best one here</option>' : '') + list.map(v => `<option value="${esc(v.id)}">${esc(v.name)}</option>`).join(''); }
    sel.value = VO.set.voice; if (sel.selectedIndex < 0) sel.selectedIndex = 0;
    $('#f-rate').value = String(VO.set.rate);
  }
  $('#f-auto').checked = !!VO.set.auto;
  $('#how-note').textContent = !m && !ear && !VO.known ? 'One moment, checking if you can talk here.' : !m && !ear ? (IN_CLAUDE ? 'You read and type here. To talk instead, open this page in Chrome, Edge or the Claude desktop app.' : 'This browser can’t speak or listen, so you read and type. To talk, open this page in Chrome, Edge or Safari.')
    : !on ? 'You read and type. You can switch to talking at any time.'
    : !ear ? 'The interviewer reads its lines out loud, and you type. To answer out loud as well, open this page in Chrome, Edge or Safari.'
    : (m ? 'The interviewer speaks, and you answer out loud, as in a real interview. ' : 'You answer out loud, and the interviewer’s lines appear as text. ') + 'You can switch to typing at any time.' + (ear.kind === 'browser' ? ' ' + MIC_NOTE : '');
}
let hearing = false;
async function hearVoice() {
  const b = $('#hear'); if (hearing) { hush(); return; }
  hearing = true; b.textContent = 'Stop'; const my = ++VO.n;
  try { await VO.mouth.speak('Hello. I’ll be your interviewer today. Profit fell by 12% this year, to ₹31 crore. Where would you start?', VO.set); }
  catch (e) { if (my === VO.n) $('#how-note').textContent = e?.code === 'not_granted' ? 'The voice isn’t allowed on this page, so you’ll read the interviewer’s lines.' : 'The voice didn’t start. Try another one, or check that your sound is on.'; }
  hearing = false; b.textContent = 'Hear it';
}

// “Hear it” next to a strong answer: the second voice reads it. Press it again to stop.
const HEAR = '<button class="btn small hearb" type="button" data-act="hear-this"><svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Hear it</span></button>';
const secondVoice = () => ({ ...VO.set, ...VO.mouth.other(VO.set.voice) });
let heardBtn = null;
async function hearThis(b) {
  const again = heardBtn === b, name = (x, t) => { if (x) x.lastElementChild.textContent = t; };
  Views.quiet(); if (talking() && VO.state === 'speaking') voiceState('yours'); if (DICT.listening) await stopSpeaking();
  hush(); name(heardBtn, 'Hear it'); heardBtn = null; if (again || !VO.mouth) return;
  heardBtn = b; name(b, 'Stop'); let bad = false;
  try { await VO.mouth.speak(b.parentElement.querySelector('.say1').textContent, secondVoice()); } catch { bad = true; }
  if (heardBtn === b) { heardBtn = null; name(b, bad ? 'No sound here' : 'Hear it'); }
}

/* ------------------------------ router ------------------------------ */
// Addresses: #home #learn #lesson-<id> #practice #practice-<type of case> #interview #play-<id> #mock-<id> #maths #structures #exhibits #guesstimates
// (and one address for each drill) #casebooks #school-<name> #find-a-case #progress #score-<id> #recap-<id> #account
const VIEWS = ['home', 'overview', 'learn', 'hub', 'practice', 'play', 'drill', 'books', 'finder', 'progress', 'mock', 'score', 'recap', 'account'];
const ROUTES = { '': 'home', home: 'home', learn: 'overview', practice: 'hub', interview: 'practice', casebooks: 'books', 'find-a-case': 'finder', progress: 'progress', account: 'account' };
const TAB = { overview: 'learn', learn: 'learn', hub: 'practice', practice: 'practice', play: 'practice', drill: 'practice', mock: 'practice', books: 'casebooks', finder: 'casebooks', progress: 'progress', score: 'progress', recap: 'progress' };
const TITLES = { overview: 'Lessons', hub: 'Practice', practice: 'Live interview', books: 'Casebooks', finder: 'Case finder', progress: 'Your progress', score: 'Scorecard', recap: 'Recap', account: 'Your account' };
let booted = false;
// The drill that goes with a lesson, and how it is announced there.
const DRILL_FOR = { flow: 'structures', mece: 'structures', 'm-charts': 'exhibits', 'm-mental': 'maths', 'm-growth': 'maths', 'm-drills': 'maths', pnl: 'maths', invest: 'maths', metrics: 'maths', 'g-method': 'guesstimates', 'g-approach': 'guesstimates', 'g-patterns': 'guesstimates', 'g-checks': 'guesstimates', 'g-data': 'guesstimates' };
const DRILL_ROW = { structures: ['Pick the best structure', 'Eight short rounds, each with the reasons'], exhibits: ['Read a chart', 'Eight charts: say what matters, then do the sum'], maths: ['Maths sprint', 'Ten questions against the clock'], guesstimates: ['Guesstimates', '15 to work out yourself, then compare with ours'] };
function route() {
  // A result that comes back from the visitor's own Claude. The page says that it's loading, and own.js saves the result and moves on to its scorecard.
  if (Own.on && /^#result(?:\?|%3f)/i.test(location.hash)) { showView('progress'); Own.land(); return; }
  let h = ''; try { h = decodeURIComponent(location.hash.slice(1)); } catch { /* a broken link opens the home page */ }
  const i = h.indexOf('-'), kind = i > 0 ? h.slice(0, i) : '', id = i > 0 ? h.slice(i + 1) : '';
  if (kind === 'lesson' && LESSON[id]) return showView('learn', id);
  if ((kind === 'mock' || kind === 'play') && MOCK[id]) return showView(kind, id);
  if (kind === 'practice' && CASE_TOPICS.includes(id)) return showView('hub', id);
  // Sessions may still be loading: these two pages draw themselves again once they arrive (onDataChanged).
  if ((kind === 'score' || kind === 'recap') && id) return showView(kind, id);
  if (kind === 'school') return showView('books', id);
  if (Views.isDrill(h)) return showView('drill', h);
  if (h === 'own-claude') return showView('practice', 'own');
  showView(ROUTES[h] || 'home');
}
function showView(v, id) {
  if (S.view === 'practice' && v !== 'practice') { hush(); if (DICT.box?.id === 'answer') stopSpeaking(); if (S.run?.status === 'live') VO.state = 'yours'; }
  if (S.view === 'play' && v !== 'play') Views.leavePlay();
  if (S.view === 'progress' && v !== 'progress') S.vs.id = '';   // next time, the latest match is at the top again
  // A finished interview stays on its page until you set up another one or go back to Practice.
  if (v === 'hub' && S.run?.status === 'ended') S.run = null;
  const last = S.view === 'play' || S.view === 'mock' ? S.lastCase : '';
  S.view = v;
  for (const x of VIEWS) $('#v-' + x).classList.toggle('hide', x !== v);
  for (const a of $$('.tabs a, #me-link')) { if (a.dataset.v === (TAB[v] || v)) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }
  document.body.classList.toggle('running', v === 'play'); setHH();
  let title = TITLES[v] || '';
  if (v === 'home') Views.home();
  if (v === 'overview') renderOverview();
  if (v === 'learn') { openLesson(id); title = LESSON[id].title; }
  if (v === 'hub') Views.hub(id, last);
  if (v === 'practice') { if (id === 'own' && S.run?.status === 'ended') S.run = null; if (S.run?.status === 'live' && !S.run.msgs.some(m => m.r === 'c')) S.run.startedAt = heldAt = Date.now(); renderPractice(); }
  if (v === 'play') { Views.play(id); title = MOCK[id].title; }
  if (v === 'drill') title = Views.drill(id);
  if (v === 'books') Views.books();
  if (v === 'finder') Views.finder();
  if (v === 'progress') renderProgress();
  if (v === 'mock') { openMock(id); title = MOCK[id].title; }
  if (v === 'score') { S.score = id; S.selfFor = null; renderScore(); }
  if (v === 'recap') { S.recap = id; S.noText = ''; renderRecap(); }
  if (v === 'account') { Account.page(); if (Account.on && !Account.me) title = 'Sign in'; }
  document.title = (title ? title + ' · ' : '') + 'CaseKraft';
  Chat.pageChanged();
  if (!booted) return;
  window.scrollTo(0, 0);
  if (v === 'books' && id) { const s = document.getElementById('school-' + id); if (s) { s.scrollIntoView({ block: 'start' }); return; } }
  if (v === 'hub' && id) { Views.showCases(last); return; }
  if (v === 'practice' && (S.run?.status === 'live' || (id === 'own' && Own.show()))) return;
  const h1 = $$('#v-' + v + ' h1').find(x => x.offsetParent);
  if (h1) { h1.tabIndex = -1; h1.focus({ preventScroll: true }); }
}

/* ------------------------------ LEARN ------------------------------ */
let learnFilter = '';
function renderLearnNav() {
  const q = learnFilter.trim().toLowerCase();
  const nav = $('#lesson-nav'); if (!nav) return;
  const hit = l => !q || lessonText[LESSONS.findIndex(x => x.id === l.id)].includes(q);
  let html = '';
  for (const m of MODS) {
    const ls = m.lessons.filter(hit); if (!ls.length) continue;
    html += `<div class="mod"><h4>${esc(m.title)}</h4>` + ls.map(l => `<a href="#lesson-${esc(l.id)}" aria-current="${l.id === S.lesson}">${tickHtml(Store.learned.has(l.id))}<span>${esc(l.title)}</span></a>`).join('') + `</div>`;
  }
  nav.innerHTML = html || '<p class="muted">No lesson mentions that.</p>';
  $('#lesson-select').innerHTML = MODS.map(m => [m, m.lessons.filter(hit)]).filter(x => x[1].length).map(([m, ls]) => `<optgroup label="${esc(m.title)}">` + ls.map(l => `<option value="${esc(l.id)}" ${l.id === S.lesson ? 'selected' : ''}>${Store.learned.has(l.id) ? '✓ ' : ''}${esc(l.title)}</option>`).join('') + '</optgroup>').join('') || '<option>No lesson mentions that</option>';
}
// The contents page: every module with its lessons, and where you stopped.
function renderOverview() {
  const el = $('#overview'); if (!el) return;
  const done = LESSONS.filter(l => Store.learned.has(l.id)).length;
  const last = LESSON[LS.get('cpd.lesson', '')];
  const next = last && !Store.learned.has(last.id) ? last : LESSONS.find(l => !Store.learned.has(l.id));
  const min = LESSONS.reduce((a, l) => a + (l.min || 4), 0);
  el.innerHTML = `<h1>Lessons</h1><p class="lead" style="max-width:40em">${LESSONS.length} short lessons, about ${Math.round(min / 60)} hours in all. You don’t need every one: the <a href="#lesson-plan">14-day plan</a> picks the ones that matter most.</p>
  <div class="row" style="margin:0 0 8px"><div class="meter" style="flex:1 1 220px;max-width:420px" role="img" aria-label="${done} of ${LESSONS.length} lessons done"><i style="width:${done / LESSONS.length * 100}%"></i></div><span class="muted">${done} of ${LESSONS.length} done</span>${next ? `<a class="btn primary" href="#lesson-${esc(next.id)}">${done || last ? 'Go on with' : 'Start with'} “${esc(next.title)}”</a>` : ''}</div>
  <div class="mods">${MODS.map(m => `<section class="modx"><h2>${esc(m.title)}</h2><p class="muted" style="margin:0">${esc(m.blurb)}</p><ol>${m.lessons.map(l => `<li><a href="#lesson-${esc(l.id)}">${tickHtml(Store.learned.has(l.id))}<span>${esc(l.title)}</span><span class="m">${l.min || 4} min</span></a></li>`).join('')}</ol></section>`).join('')}</div>`;
}
function openLesson(id) {
  const l = LESSON[id]; if (!l) return;
  S.lesson = id; LS.set('cpd.lesson', id);
  const i = LESSONS.findIndex(x => x.id === id), prev = LESSONS[i - 1], next = LESSONS[i + 1];
  const el = $('#lesson');
  el.innerHTML = `<div class="crumb"><a href="#learn">Lessons</a> · ${esc(l.mod.title)}</div><h1>${esc(l.title)}</h1><div class="lmeta" id="lmeta"></div><div class="lbody">${l.html}</div>
  <nav class="lnav" aria-label="More lessons">${prev ? `<a class="btn ghost" href="#lesson-${esc(prev.id)}">← ${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a class="btn dark" href="#lesson-${esc(next.id)}">${esc(next.title)} →</a>` : ''}</nav>`;
  for (const t of $$('.lbody table.t', el)) { if (t.closest('.two')) continue; const w = document.createElement('div'); w.className = 'tbl'; w.tabIndex = 0; w.setAttribute('role', 'region'); w.setAttribute('aria-label', 'Table'); t.replaceWith(w); w.append(t); }
  let box = $('.cases', el);
  if (!box) { box = document.createElement('div'); box.className = 'cases'; box.dataset.extra = '1'; $('.lbody', el).append(box); }
  const quiz = document.createElement('section'); quiz.id = 'quiz'; box.before(quiz);
  renderLessonMeta(); renderCaseChips(); renderMockLib(); renderQuiz(); renderLearnNav();
  for (const p of $$('.planbox', el)) Views.plan(p);
}
function renderLessonMeta() {
  const l = LESSON[S.lesson]; const m = $('#lmeta'); if (!l || !m) return;
  const done = Store.learned.has(l.id);
  m.innerHTML = `<span class="muted">About ${l.min || 4} min</span><button class="btn small ${done ? 'dark' : 'ghost'}" type="button" data-act="toggle-learned" aria-pressed="${done}">${done ? 'Done ✓' : 'Mark as done'}</button>`;
}
// Two questions at the end of a lesson. Both right marks the lesson as done.
function renderQuiz(focusQ) {
  const box = $('#quiz'), qs = (window.QUIZ || {})[S.lesson]; if (!box) return;
  if (!qs) { box.remove(); return; }
  const got = LS.get('ck.quiz', {})[S.lesson] || {};
  const n = Object.keys(got).length, right = Object.values(got).filter(k => k === 0).length;
  box.className = 'quiz';
  box.innerHTML = '<h2>Quick check</h2>' + qs.map(([q, opts, why], i) => {
    const pick = got[i], seen = pick != null;
    return `<div class="qz"><p id="qz-${i}" tabindex="-1">${esc(q)}</p><div class="opts" role="group" aria-labelledby="qz-${i}">` + shuffled(opts, S.lesson + i).map(([t, k]) => `<button type="button" class="opt${seen && k === 0 ? ' right' : seen && k === pick ? ' wrong' : ''}" data-act="quiz" data-q="${i}" data-k="${k}"${seen ? ' disabled' : ''}>${esc(t)}${seen && k === 0 ? `<span class="v">${pick === 0 ? 'Right' : 'This one is right'}</span>` : seen && k === pick ? '<span class="v">You chose this</span>' : ''}</button>`).join('') + `</div>${seen ? `<p class="why">${esc(why)}</p>` : ''}</div>`;
  }).join('') + (n === qs.length ? `<div class="row"><b>${right === n ? 'Both right. This lesson is marked as done.' : right + ' of ' + n + ' right.'}</b><button class="btn small ghost" type="button" data-act="quiz-again">Try again</button></div>` : '');
  if (focusQ != null) $('#qz-' + focusQ)?.focus({ preventScroll: true });
}
function answerQuiz(q, k) {
  const id = S.lesson, got = { ...(LS.get('ck.quiz', {})[id] || {}), [q]: k };
  keep('quiz', id, got);
  if (Object.keys(got).length === window.QUIZ[id].length && Object.values(got).every(x => x === 0) && !Store.learned.has(id)) setLearned(id, true);
  renderQuiz(q);
}
function renderCaseChips() {
  const l = LESSON[S.lesson], box = $('#lesson .cases'); if (!l || !box) return;
  const topic = TOPIC[l.topic] && !TOPIC[l.topic].drillOnly && l.topic !== 'mixed' ? l.topic : null;
  const rows = [], d = DRILL_FOR[l.id];
  if (d) rows.push(rowLink('#' + d, DRILL_ROW[d][0], DRILL_ROW[d][1], 'Start'));
  if (!box.dataset.extra) {
    for (const m of lessonMocks(l)) rows.push(mockChip(m));
    if (topic) {
      rows.push(allCases(topic));
      const what = topic === 'guesstimate' ? 'guesstimate' : topicWord(topic) + ' case';
      rows.push(`<button class="casechip" type="button" data-act="practise-topic" data-topic="${esc(topic)}"><span><b>A new ${esc(what)}, live</b><span class="m">${noClaude() ? 'The interviewer writes a new case, checks your sums and scores you at the end' : 'Claude writes it, plays the interviewer and scores you at the end'}</span></span><span class="go">Set up</span></button>`);
      const n = (window.CASES || []).filter(c => c[1] === topic).length;
      if (n) rows.push(`<button class="casechip" type="button" data-act="find-type" data-type="${esc(topic)}"><span><b>${n} more in the casebooks</b><span class="m">Find one by level, sector or firm</span></span><span class="go">Find one</span></button>`);
    }
  }
  box.innerHTML = rows.length ? '<h2 class="chipsh">Practise this</h2>' + rows.join('') : '';
}
function mockChip(m) {
  return `<div class="casechip"><span><b>${esc(m.title)}</b><span class="m">${esc([m.difficulty, m.style, m.minutes + ' min'].filter(Boolean).join(' · '))}${completed(m.id) ? ` <span class="cmp">${esc(completedText(m.id))}</span>` : ''}</span></span><span><a class="go" href="#play-${esc(m.id)}" aria-label="Play: ${esc(m.title)}">Play</a><a class="go" href="#mock-${esc(m.id)}" aria-label="Read: ${esc(m.title)}">Read</a></span></div>`;
}
const allCases = topic => rowLink('#practice-' + topic, `All ${casesOf(topic).length} ${topicWord(topic)}${topic === 'guesstimate' ? 's' : ' cases'} to play`, `${plural(casesOf(topic).filter(m => completed(m.id)).length, 'case').replace(/^0 cases/, 'None')} completed so far`, 'See all');
const rowLink = (href, title, sub, go) => `<a class="casechip" href="${esc(href)}"><span><b>${esc(title)}</b><span class="m">${esc(sub)}</span></span><span class="go">${esc(go)}</span></a>`;
const tickHtml = on => `<span class="tick ${on ? 'on' : ''}" aria-hidden="true">${on ? '✓' : ''}</span>${on ? '<span class="sr">Done: </span>' : ''}`;
const bestPlay = id => Store.sessions.filter(s => s.mode === 'play' && s.caseId === id && s.overall != null).sort((a, b) => b.overall - a.overall)[0] || null;
// A case is completed once you have played it to the end. You can also tick it off yourself, or take the tick away.
const completed = id => { const t = LS.get('ck.done', {})['m-' + id]; return t != null ? !!t : !!bestPlay(id); };
const setCompleted = (id, on) => keep('done', 'm-' + id, on === !!bestPlay(id) ? null : on ? 1 : 0);
const completedText = id => { const b = bestPlay(id); return b ? `Completed ${dayLabel(b.date).replace(/^(Today|Yesterday)$/, x => x.toLowerCase())}, ${fmt1(b.overall)} out of 10` : 'Completed'; };
function renderMockLib() {
  for (const box of $$('#lesson .mocklib')) box.innerHTML = CASE_TOPICS.map(t => `<h3>${esc(TOPIC[t].name)}</h3>` + onePerLevel(casesOf(t)).map(mockChip).join('') + allCases(t)).join('');
}

/* ------------------------------ MOCK CASES ------------------------------ */
// What is said in a case comes in a file of its own (cues.js). Until it is here, the page says so, and then opens the case.
function caseHere(id, box) {
  const m = MOCK[id], at = location.hash, here = () => location.hash === at && box.contains($('.waitc', box)); S.lastCase = id;
  if (m.flow) return true;
  const show = html => { box.innerHTML = `<div class="waitc"><div class="crumb"><a href="#practice-${m.topic}">← ${esc(TOPIC[m.topic].name)}</a></div><h1>${esc(m.title)}</h1>${html}</div>`; };
  show('<p class="loading" role="status">Opening the case…</p>');
  window.CK_TEXT(m.topic).then(() => { if (here()) route(); }, () => { if (here()) show('<p role="alert">This case didn’t load. Check your connection, then try again.</p><div class="row"><button class="btn primary" type="button" data-act="case-again">Try again</button></div>'); });
  return false;
}
// After the page itself, the texts of all the cases, one file at a time. Then each one opens at once, also without a connection.
async function fetchCases() {
  if (navigator.connection?.saveData) return;
  if (document.readyState !== 'complete') await new Promise(r => addEventListener('load', r, { once: true }));
  await new Promise(r => setTimeout(r, 1500));
  for (const t of CASE_TOPICS) { try { await window.CK_TEXT(t); } catch { return; } }   // no connection: a case asks again when you open it
}
function exhibitHtml(x) {
  return `<div class="exhibit"><div class="xt">${esc(x.title)}</div><div class="tbl"><table class="t"><tr>${x.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr>${x.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table></div>${x.note ? `<p class="xn">${esc(x.note)}</p>` : ''}</div>`;
}
function openMock(id) {
  const m = MOCK[id]; if (!caseHere(id, $('#mock'))) return;
  const ms = casesOf(m.topic), next = ms[(ms.indexOf(m) + 1) % ms.length], guess = m.topic === 'guesstimate';
  const lines = m.flow.map(([who, text, ex]) => {
    if (who === 'n') return `<div class="mnote"><b>Coach’s note</b>${esc(text)}</div>`;
    const msg = `<div class="msg ${who === 'i' ? 'i' : 'c'}"><span class="who">${who === 'i' ? 'Interviewer' : 'Candidate'}</span><span class="say1">${esc(text)}</span>${who === 'c' ? HEAR : ''}</div>`;
    return msg + (ex && m.exhibits?.[ex] ? exhibitHtml(m.exhibits[ex]) : '');
  }).join('');
  const meta = [TOPIC[m.topic]?.name, m.difficulty, m.style, m.industry, m.minutes ? 'about ' + m.minutes + ' min' : ''].filter(Boolean).join(' · ');
  $('#mock').innerHTML = `<div class="crumb"><a href="#practice-${esc(m.topic)}">← ${esc(TOPIC[m.topic].name)}</a></div><h1>${esc(m.title)}</h1><p class="muted">${esc(meta)}</p>
  <div class="banner" id="mock-done">${mockDone(m.id)}</div>
  <div class="mprompt"><b>${guess ? 'The question' : 'The case'}</b>${esc(m.prompt)}</div>
  <div class="tx" role="group" aria-label="Interview transcript">${lines}</div>
  <h2>What to take from it</h2><ul class="takeaways">${m.takeaways.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
  <div class="row" style="margin-top:24px"><a class="btn primary" href="#play-${esc(m.id)}">Play this case</a><button class="btn ghost" type="button" data-act="gen" data-topic="${esc(m.topic)}" data-diff="${esc(m.difficulty)}">A similar one, live</button><a class="btn ghost" href="#mock-${esc(next.id)}">Next case →</a></div>
  <p class="credit">Written for CaseKraft. The company is made up.</p>`;
}

// Above a case that you read: have you completed it, and what to do next.
function mockDone(id) {
  const on = completed(id), b = bestPlay(id);
  return `<span>${on ? `<span class="cmp">${esc(completedText(id))}</span>` : 'You learn more if you answer first and read afterwards.'}</span><span class="row">${on && b ? `<a class="btn small primary" href="#score-${esc(b.id)}">See my scorecard</a>` : on ? '' : `<a class="btn small primary" href="#play-${esc(id)}">Play this case</a>`}<button class="btn small ghost" type="button" data-act="case-done" data-id="${esc(id)}">${on ? 'Mark as not completed' : 'Mark as completed'}</button></span>`;
}

function setBankLine() {
  $('#bank-line').textContent = `A new case every time, of a kind that comes up in the casebooks of ${BOOK_SCHOOLS.size} top business schools. Ask your questions, build a structure and work through the numbers, out loud or by typing. When it’s over, you can open a scorecard on seven skills and a recap of every answer.`;
}

/* ------------------------------ CASE WRITER ------------------------------ */
// Every live interview gets a new case. gen.js knows the kinds of case that keep coming back in the schools' casebooks.
// The built-in writer picks one, makes up a company and its numbers, and works out every figure. In Claude, Claude writes a case of that kind,
// and the page redoes its sums before you see it. Either way you get a brief: prompt, facts, exhibits, maths and model solution.
const patOf = b => GEN.P.find(p => p.id === (b?.pat || String(b?.gen || '').split('.')[0]));   // the kind of case behind a brief
const BOOK_SCHOOLS = new Set(GEN.P.flatMap(p => p.from.map(f => f[0])));   // the schools whose books those kinds come from
const REGION_OF = Object.fromEntries((window.SCHOOLS || []).map(s => [s.n, s.r]));
const SETTING = { in: 'India, in ₹, lakh and crore', na: 'the United States or Canada, in dollars', eu: 'Europe, in pounds or euros', ap: 'Asia-Pacific or Australia, in local dollars' };
const lately = () => LS.get('ck.cases', []);   // what was written here before, so that the next case is a different one
const wrote = id => LS.set('ck.cases', [...lately(), id].slice(-40));
// Without Claude, or if you ask for it, the built-in interviewer (sim.js) runs the case.
const noClaude = () => AI.state === 'off' || S.practice.speed === 'sim';
const booksOf = pat => [...new Set((pat?.from || []).map(f => f[0]))];
const andList = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
const INDUSTRIES = ['FMCG and consumer goods', 'Retail', 'E-commerce', 'Banking and fintech', 'Insurance', 'Telecom', 'Automobiles and EVs', 'Pharma and healthcare', 'Hospitals and diagnostics', 'Energy and utilities', 'Airlines and travel', 'Hotels and hospitality', 'Technology and SaaS', 'Manufacturing and industrials', 'Steel, cement and metals', 'Media and entertainment', 'Education', 'Restaurants and food delivery', 'Logistics', 'Real estate', 'Agriculture and food processing', 'Public sector and government', 'Sports'];
const CLIENT_TYPES = ['an Indian family-owned business', 'a listed Indian company', 'a global company with a big India business', 'a fast-growing Indian startup', 'a public sector undertaking', 'a private-equity-owned company', 'a company outside India'];
const DIFF_NOTE = {
  Easy: 'one clear root cause or main question, simple maths, one exhibit',
  Moderate: 'two or three branches to explore, one or two exhibits with real maths, one non-obvious insight',
  Challenging: 'several exhibits, multi-step maths, a twist or second-order insight, and a real trade-off in the recommendation'
};
const pick = a => a[Math.floor(Math.random() * a.length)];
const recentWritten = [];
function genOptions(over = {}, own = false) {
  const p = S.practice, school = over.school ?? p.school ?? '', industry = over.industry || p.industry, fits = q => GEN.fits(q).length > 0, area = REGION_OF[school];
  let topic = over.topic || (over.like && GEN.P.find(x => x.id === over.like)?.topic) || p.topic;
  if (topic === 'mixed' || !TOPIC[topic] || TOPIC[topic].drillOnly) {
    const some = q => CASE_TOPICS.filter(t => fits({ topic: t, ...q }));
    topic = pick([own && some({ school, industry }), some({ school }), CASE_TOPICS].find(l => l && l.length));
  }
  // The closest match first: your school, your industry (which binds the built-in writer only), and the school's part of the world.
  const tries = [own && { school, industry, area }, own && { school, industry }, { school, area }, { school }, own && { industry }, {}].filter(Boolean);
  const like = over.like && GEN.P.find(x => x.id === over.like), seed = () => Math.floor(Math.random() * 1e9);
  const gen = like ? [like.id, Math.floor(Math.random() * like.skins.length), seed()].join('.') : tries.map(q => GEN.choose({ topic, ...q }, lately())).find(Boolean);
  const kind = topic === 'guesstimate' ? 'guess' : 'case';
  return {
    topic, kind, gen, pat: patOf({ gen }), place: SETTING[area] || '',
    difficulty: over.difficulty || p.difficulty || pick(['Easy', 'Moderate', 'Moderate', 'Challenging']), industry,
    style: kind === 'guess' ? 'candidate' : (over.style || p.style || (Math.random() < 0.3 ? 'interviewer' : 'candidate')),
    client: pick(CLIENT_TYPES)
  };
}
function briefPrompt(o) {
  const guess = o.kind === 'guess';
  const avoid = [...Store.sessions.map(s => s.caseTitle), ...recentWritten].filter(Boolean).slice(-12);
  const nEx = o.difficulty === 'Easy' ? 'one exhibit' : o.difficulty === 'Moderate' ? 'one or two exhibits' : 'two or three exhibits';
  // Cases must survive a sharp candidate: a cause has to be something that changed, and every insight needs numbers behind it.
  const logic = guess ? '' : `
LOGIC RULES (the case must hold up when a sharp candidate tests it)
- Only something that changed can explain a change. If the case is about a change over time (profits fell, growth stalled, share slipped), each root cause must show up in the exhibits as numbers that moved between the periods. Anything that was the same in both periods (the same discount, price, margin or cost per unit) cannot be a cause: use it only to rule a branch out.
- Keep levels and changes apart. A factor can explain why one product or segment earns less than another (a level) without explaining why results moved this year (a change). A shift in mix needs its own cause in the data, such as a rival's price cut, a new channel, a stock-out or a change in customers.
- If the cause lies outside the client, show that change as well. For example, if the client's own discount stayed flat while a rival discounted harder, an exhibit must give the rival's discount in both periods.
- In a decision case (enter, price, buy, launch, grow), every insight must rest on specific numbers in the exhibits or the background.
- Decide "answer_logic" first, then write exhibits that prove it. For each insight, cite the exact numbers behind it; if an insight has none, fix the data or drop the insight.
- Work out "maths" from the exhibits, step by step, and check each result before you write it down. If a change can be split in more than one right way (a lower price with a bigger volume is the usual case), give each way with its figures and say that both are right.
`;
  return `You write original practice ${guess ? 'guesstimates' : 'cases'} for MBA students preparing for consulting interviews at firms like McKinsey, BCG and Bain. Write ONE new ${guess ? 'guesstimate' : 'case'} for a live mock interview.

THE BRIEF
- Type: ${TOPIC[o.topic].name}
- Difficulty: ${o.difficulty} (${DIFF_NOTE[o.difficulty] || DIFF_NOTE.Moderate})
- Industry: ${o.industry || 'your choice, one that suits this kind of case'}
- Client: ${o.place ? '' : o.client + ' '}(invent a fictional company)
${guess ? '' : `- Interview style: ${o.style === 'interviewer' ? 'interviewer-led: after the clarifications the interviewer asks for a structure, then moves the candidate through specific questions' : 'candidate-led: the candidate drives and the interviewer steers only when needed'}\n`}- Setting: ${o.place || 'India unless the client is outside India; ₹, lakh and crore are fine'}.
${avoid.length ? `- Make it clearly different from these earlier ones: ${avoid.join('; ')}\n` : ''}
THE KIND OF CASE
This kind keeps coming back in the casebooks of ${andList(booksOf(o.pat))}. ${o.pat.shape}
Write a NEW case on that logic, with your own company, place, story and numbers. Don't retell a case that has been published, don't mention casebooks or schools, and don't let the title or the prompt give the twist away. If the logic doesn't suit the industry, change the story, not the logic.

Make it realistic and internally consistent. Every number in the exhibits must agree with the maths and the insights, and the numbers should be round enough to work out by hand. ${guess ? 'This is a guesstimate, so leave "exhibits" empty, put a worked estimate with stated assumptions in "maths", the sanity checks in "insights", and the final estimate with a sensible range in "recommendation".' : 'The prompt must not give away the root cause or the answer.'}
${logic}
Return ONLY a JSON object with exactly these keys:
{"title": "short neutral title that gives nothing away, e.g. Falling profits at a regional dairy", "industry": "...", "client": "one line on the client", "prompt": "what the interviewer reads out first, 2-3 sentences", "objective": "the client's real objective and how success is measured", "background": ["4-6 facts to share only when asked: business model, products, customers, competitors"], "clarifications": [{"q": "a likely clarifying question", "a": "its answer"}], "structure": "a strong, tailored issue tree in 4-8 short lines", ${guess ? '' : '"answer_logic": "2-4 sentences: the true answer and what the data has to show to prove it: which numbers change between the periods and why, and which stay flat to rule other branches out (in a decision case, the numbers that decide it)", '}"exhibits": [{"title": "Exhibit 1: ...", "share_when": "when the candidate asks about ...", "content": "a small plain-text table or list with specific numbers"}], "maths": "the key calculations with worked answers", "sums": [{"calc": "(120 - 85) * 40000", "result": 1400000}], "insights": [{"finding": "${guess ? 'a sanity check' : 'a finding a strong candidate reaches'}", "evidence": "${guess ? 'the numbers behind it' : 'the exact numbers that prove it, including what changed'}"}], "recommendation": "what a strong final answer says, with risks and next steps"}
Give 5-7 clarifications${guess ? ' and' : ', ' + nEx + ' and'} 2-4 insights. In "sums", repeat every calculation of "maths" as plain arithmetic, one entry per result: only digits, + - * / and brackets, whole numbers instead of lakh, crore or million, and percentages as decimals (0.15). The page redoes them, so they must be exact. Plain text only inside the strings: no markdown.`;
}
// A small calculator for the sums in a case: numbers, + - * / and brackets. Anything else gives NaN.
function calc(t) {
  const T = String(t ?? '').replace(/[,\s₹$£€]/g, '').replace(/×/g, '*').replace(/÷/g, '/').replace(/[−–]/g, '-').match(/\d+(?:\.\d+)?%?|./g) || []; let i = 0;
  const one = () => {
    if (T[i] === '-') { i++; return -one(); }
    if (T[i] === '(') { i++; const v = add(); return T[i++] === ')' ? v : NaN; }
    const x = T[i++] || ''; return /^\d/.test(x) ? parseFloat(x) / (x.endsWith('%') ? 100 : 1) : NaN;
  };
  const mul = () => { let v = one(); while (T[i] === '*' || T[i] === '/') v = T[i++] === '*' ? v * one() : v / one(); return v; };
  const add = () => { let v = mul(); while (T[i] === '+' || T[i] === '-') v = T[i++] === '+' ? v + mul() : v - mul(); return v; };
  const v = add(); return i === T.length ? v : NaN;
}
// The sums of a case that don't come out. A rounded result is fine.
const wrongSums = b => sarr(b?.sums, 24).map(x => ({ calc: sstr(x?.calc, 200), said: calc(x?.result), is: calc(x?.calc) })).filter(x => Number.isFinite(x.is) && Number.isFinite(x.said) && Math.abs(x.is - x.said) > Math.max(.015 * Math.abs(x.is), .006));
const repairPrompt = (o, b, bad) => `${briefPrompt(o)}

YOUR FIRST VERSION
<<<
${JSON.stringify(b).slice(0, 16000)}
>>>
These sums in it are wrong:
${bad.map(x => `- ${x.calc} is ${Math.round(x.is * 1e4) / 1e4}, not ${x.said}`).join('\n')}
Fix the case so that every number agrees: the exhibits, "maths", "sums", the insights and the recommendation. Return the whole JSON object again, with the same keys.`;
const sstr = (v, n) => String(v ?? '').trim().slice(0, n);
const sarr = (v, n) => Array.isArray(v) ? v.slice(0, n) : [];
// An insight comes as {finding, evidence}; older briefs (and a stray reply) may give a plain string.
const insightStr = x => {
  if (typeof x === 'string') return sstr(x, 320);
  const f = sstr(x?.finding ?? x?.insight, 320), e = sstr(x?.evidence, 320);
  if (!f) return '';
  return e ? f + (/[.!?]$/.test(f) ? '' : '.') + ' Evidence: ' + e : f;
};
function normBrief(b, o) {
  b = b && typeof b === 'object' ? b : {};
  return {
    v: 2, topic: o.topic, kind: o.kind, difficulty: o.difficulty, style: o.style,
    title: sstr(b.title, 90) || 'A fresh ' + (o.kind === 'guess' ? 'guesstimate' : 'case'),
    industry: sstr(b.industry, 60) || o.industry, client: sstr(b.client, 240),
    prompt: sstr(b.prompt, 800), objective: sstr(b.objective, 400),
    background: sarr(b.background, 8).map(x => sstr(x, 320)).filter(Boolean),
    clarifications: sarr(b.clarifications, 8).map(x => ({ q: sstr(x?.q, 240), a: sstr(x?.a, 480) })).filter(x => x.q && x.a),
    structure: sstr(b.structure, 1600), answerLogic: o.kind === 'guess' ? '' : sstr(b.answer_logic, 900),
    exhibits: sarr(b.exhibits, 4).map(x => ({ title: sstr(x?.title, 140), when: sstr(x?.share_when ?? x?.when, 240), content: sstr(x?.content, 1800) })).filter(x => x.content),
    maths: sstr(b.maths, 2600), insights: sarr(b.insights, 5).map(insightStr).filter(Boolean),
    recommendation: sstr(b.recommendation, 1000), ...(o.pat ? { pat: o.pat.id } : {})
  };
}
function briefText(b) {
  if (!b) return '';
  const guess = b.kind === 'guess';
  const L = [`CASE: ${b.title}${b.difficulty ? ' · ' + b.difficulty : ''}${b.industry ? ' · ' + b.industry : ''}`];
  if (b.client) L.push('CLIENT: ' + b.client);
  L.push((guess ? 'QUESTION' : 'PROMPT') + ' TO READ OUT: ' + b.prompt);
  if (b.objective) L.push('OBJECTIVE: ' + b.objective);
  if (b.background?.length) L.push('BACKGROUND (share only what is asked):\n' + b.background.map(x => '- ' + x).join('\n'));
  if (b.clarifications?.length) L.push('LIKELY CLARIFYING QUESTIONS:\n' + b.clarifications.map(x => `- Q: ${x.q}\n  A: ${x.a}`).join('\n'));
  if (b.structure) L.push('A STRONG STRUCTURE:\n' + b.structure);
  (b.exhibits || []).forEach((x, i) => L.push(`${x.title || 'Exhibit ' + (i + 1)}${x.when ? ' (share ' + x.when.replace(/^share\s+/i, '') + ')' : ''}:\n${x.content}`));
  if (b.maths) L.push((guess ? 'WORKED ESTIMATE (one way to do it)' : 'MATHS AND ANSWERS (one route; other right routes count just as much)') + ':\n' + b.maths);
  if (b.answerLogic) L.push('THE LOGIC OF THE ANSWER (what the data proves):\n' + b.answerLogic);
  if (b.insights?.length) L.push((guess ? 'SANITY CHECKS' : 'KEY INSIGHTS') + ':\n' + b.insights.map(x => '- ' + x).join('\n'));
  if (b.recommendation) L.push((guess ? 'FINAL ESTIMATE' : 'STRONG RECOMMENDATION') + ':\n' + b.recommendation);
  return L.join('\n\n');
}

/* ------------------------------ PRACTICE: setup ------------------------------ */
function renderPractice() {
  const r = S.run, room = !!r && r.mode !== 'buddy' && (r.status === 'live' || r.status === 'ended');
  $('#practice-setup').classList.toggle('hide', !!r);
  $('#practice-run').classList.toggle('hide', !room);
  $('#practice-result').classList.toggle('hide', !r || room);
  document.body.classList.toggle('running', room && S.view === 'practice'); setHH();
  if (r) return;
  renderTopics(); renderModeSeg(); renderResume(); renderAIBanner(); renderReco();
}
function renderTopics() {
  $('#topic-grid').innerHTML = TOPICS.map(t => `<button type="button" data-act="topic" data-topic="${t.id}" aria-pressed="${S.practice.topic === t.id}"><b>${esc(t.name)}</b><span>${esc(t.note)}</span></button>`).join('');
}
function renderModeSeg() {
  const p = S.practice, drillOnly = TOPIC[p.topic]?.drillOnly;
  if (drillOnly) p.mode = 'drill';
  $$('#mode-seg button').forEach(b => { b.setAttribute('aria-pressed', String(b.dataset.mode === p.mode)); b.disabled = !!drillOnly && b.dataset.mode === 'case'; });
  const g = p.topic === 'guesstimate', drill = p.mode === 'drill', off = AI.state === 'off', own = noClaude(), away = drill && Own.on;   // away: the quiz needs Claude, so here it runs in your own
  $('#mode-seg [data-mode=case]').textContent = g ? 'Guesstimate interview' : 'Case interview';
  $('#start-random').textContent = drill ? 'Start the quiz' : g ? 'Start a new guesstimate' : 'Start a new case';
  $('#start-random').classList.toggle('hide', away); $('#start-buddy').classList.toggle('hide', drill);
  for (const id of ['#f-diff', '#f-ind', '#f-school']) $(id).closest('label').classList.toggle('hide', drill);
  $('#f-style').closest('label').classList.toggle('hide', drill || g);
  $('#f-speed').closest('label').classList.toggle('hide', off);
  $('#gen-note').textContent = away ? '' : drill ? 'Six spoken-style questions on this topic, one at a time, with a short verdict after each answer. If you think it marked you wrongly, press “I think I’m right” and it checks again.'
    : (own ? 'The company, its story and the numbers are made up when you press start, so no two interviews are the same. The interviewer is built into this page and works without AI: it answers from the facts of the case, redoes your sums and listens for the points that matter. '
      : 'Leave a choice on “Any” for a surprise. Claude writes the case, its data and a model solution before you start, and the page redoes the sums in it. ') + 'If the interviewer questions a sum and you’re still sure of it, press “I think I’m right”.';
  renderPickers(); renderHow(); Own.box(drill);
}
// Which schools and industries you can choose depends on the kind of case, and on each other. The built-in writer only offers what it can write.
function renderPickers() {
  const p = S.practice, own = noClaude(), fit = q => GEN.fits({ topic: p.topic, ...q }).length > 0;
  const fill = (id, html, v) => { const el = $(id); if (el.dataset.now !== html) { el.dataset.now = html; el.innerHTML = html; } el.value = v; };
  const schools = (window.SCHOOLS || []).filter(x => BOOK_SCHOOLS.has(x.n) && fit({ school: x.n, ...(own ? { industry: p.industry } : {}) }));
  if (p.school && !schools.some(x => x.n === p.school)) p.school = '';
  const inds = own ? INDUSTRIES.filter(x => fit({ industry: x, school: p.school })) : INDUSTRIES;
  if (p.industry && !inds.includes(p.industry)) p.industry = '';
  fill('#f-school', '<option value="">Any school</option>' + (window.REGIONS || []).map(([k, n]) => [n, schools.filter(x => x.r === k)]).filter(x => x[1].length).map(([n, l]) => `<optgroup label="${esc(n)}">${l.map(x => `<option>${esc(x.n)}</option>`).join('')}</optgroup>`).join(''), p.school || '');
  fill('#f-ind', '<option value="">Any industry</option>' + inds.map(x => `<option>${esc(x)}</option>`).join(''), p.industry || '');
}
function renderAIBanner() {
  const b = $('#ai-banner'), show = AI.state === 'off' && IN_CLAUDE;
  b.classList.toggle('hide', !show);
  if (show) b.innerHTML = '<span>Claude isn’t available here right now, so the built-in interviewer runs your case. If this page is yours, sign in to Claude and allow it when it asks.</span>';
  if (S.view === 'practice' && !S.run) { renderModeSeg(); renderReco(); }
  if (S.view === 'progress') renderProgress();   // the coach's note button needs Claude
  if (S.view === 'score') renderScore();         // and so does scoring it again
  Views.aiChanged(); Chat.aiChanged();
}
function renderResume() {
  const saved = LS.get('cpd.run', null), b = $('#resume-banner');
  const open = Store.sessions.filter(s => s.unscored && !S.scoring[s.id]?.busy && Date.now() - s.endedAt < 3 * 864e5).pop();
  if (saved && saved.run && saved.run.status === 'live' && Date.now() - saved.at < 12 * 3600e3 && !S.run) {
    b.classList.remove('hide');
    b.innerHTML = `<span>You have an unfinished interview: <b>${esc(saved.run.title)}</b>, ${plural(saved.run.msgs.filter(m => m.r === 'c').length, 'answer')} so far.</span><span class="row"><button class="btn small primary" type="button" data-act="resume">Go on with it</button><button class="btn small ghost" type="button" data-act="discard-saved">Discard it</button></span>`;
  } else if (open) {
    b.classList.remove('hide');
    b.innerHTML = `<span>Your last interview, <b>${esc(open.caseTitle)}</b>, has no scorecard yet.</span><a class="btn small primary" href="#score-${esc(open.id)}">See my scorecard</a>`;
  } else b.classList.add('hide');
}
function renderReco() {
  const box = $('#reco'); if (!box) return;
  const r = recommendation();
  if (!r) { box.classList.add('hide'); return; }
  box.classList.remove('hide');
  box.innerHTML = `<span>${esc(r.text)}</span><button class="btn small dark" type="button" data-act="reco" data-topic="${esc(r.topic)}" data-mode="${esc(r.mode)}" data-diff="${esc(r.diff || '')}">${esc(r.cta)}</button>`;
}

/* ------------------------------ PRACTICE: interview ------------------------------ */
function persistRun() {
  if (!S.run) return;
  if (S.run.status === 'live' && S.run.mode !== 'buddy') LS.set('cpd.run', { at: runNow(), run: S.run });
}
function clearSavedRun() { LS.del('cpd.run'); }
async function confirmDlg(msg, yes = 'Yes', no = 'Cancel') {
  return new Promise(res => {
    openDlg(`<h2>${esc(msg)}</h2><div class="row" style="margin-top:16px"><button class="btn primary" type="button" id="dlg-yes">${esc(yes)}</button><button class="btn ghost" type="button" id="dlg-no">${esc(no)}</button></div>`);
    $('#dlg-yes').onclick = () => { closeDlg(); res(true); };
    $('#dlg-no').onclick = () => { closeDlg(); res(false); };
  });
}
async function leaveRunOk() {
  if (S.run && S.run.status === 'live' && S.run.msgs.some(m => m.r === 'c')) return confirmDlg('You have an interview open. Drop it and start a new one?', 'Drop it', 'Keep it');
  return true;
}
async function aiReady() {
  if (AI.state === 'unknown') await AI.ready;
  if (AI.state !== 'off') return true;
  openDlg(IN_CLAUDE
    ? `<h2>This needs Claude</h2><p>Claude isn’t available here right now. If this page is yours, sign in to Claude and allow it when it asks.</p><p>Live interviews, written cases and drills work without it.</p><div class="row"><a class="btn primary" href="#interview" data-act="close-dlg">Set up an interview</a><button class="btn ghost" type="button" data-act="close-dlg">Close</button></div>`
    : `<h2>This one needs Claude</h2><p>The interviewer built into this page can only run the cases it wrote itself. Start a new one, or use your own Claude. It opens with everything written already.</p><div class="row"><a class="btn primary" href="#interview" data-act="close-dlg">Set up an interview</a><a class="btn" href="#own-claude" data-act="close-dlg">Use my own Claude</a><button class="btn ghost" type="button" data-act="close-dlg">Close</button></div>`);
  return false;
}
const goRoom = () => { if (location.hash !== '#interview') location.hash = '#interview'; else renderPractice(); };
// For the site without Claude: one prompt that makes the visitor's own Claude, or any AI chat, run the whole interview, ending included. It ends
// with a link that brings the result back here (own.js). short is the same in fewer words, for a link on a phone.
function portablePrompt() {
  const p = S.practice, drill = p.mode === 'drill';
  if (drill) {
    const back = Own.ticket(p.topic, '', ['right', 'well', 'fix']);
    return { id: back.id, quiz: 1, full: `You are a sharp but friendly case-interview coach. Quiz me on: ${TOPIC[p.topic]?.name || 'all case types'}. I am an MBA student preparing for consulting interviews.
Ask exactly 6 questions, one at a time, and wait for my answer each time. Mix definitions, clarifying questions, mini-structures, quick maths, a small data table and a short recommendation. After each answer, say whether it was right, partly right or wrong, and the key point I missed, in one or two sentences. Before you call a sum wrong, redo it my way: another right route and sensible rounding both count. If I tell you that you marked me wrongly, redo it from scratch, and if I was right, say so and correct the mark. After question 6, write "End of quiz" and ask if I want my result. Only when I say yes, give me a score out of 6, what went well, and what to revise.
Right under the result, give me a link that saves it on CaseKraft, the site I practise on. Make it a normal link called "Save my result on CaseKraft", not in a code block. Copy this address exactly, and put the result in place of each _:
${back.url}
right: my score out of 6. well and fix: two or three short points each, with ; between them. Write + for every space, and use only letters, digits and + ; , . in there.` };
  }
  // The kinds that come up in the casebooks go in as a list, so that reading the prompt doesn't give your case away.
  const o = genOptions(), guess = o.kind === 'guess', all = GEN.P.filter(x => x.topic === o.topic && (!p.school || booksOf(x).includes(p.school)));
  const back = Own.ticket(o.topic, o.difficulty, ['marks', 'overall', 'title', 'well', 'fix', 'missed']), brief = Own.ticket(o.topic, o.difficulty, ['marks', 'overall', 'title', 'well', 'fix']);
  const short = `Be a consulting interviewer and run a live mock ${guess ? 'guesstimate' : 'case'} interview with me, an MBA student.
${TOPIC[o.topic].name}, ${String(o.difficulty).toLowerCase()}${o.industry ? ', ' + o.industry : ''}. Setting: ${o.place || 'India, in Rs, lakh and crore'}.
Make up the client, the data and the answer first, and keep them to yourself. All numbers must fit together.
- Start with the prompt: two or three sentences, nothing else.
- Answer only what I ask, under 80 words, one question at a time. When I ask for data, show a small table. Hints only if I ask.
- Before you question a sum, redo it my way. Another right route counts. If I push back and I'm right, say so and move on.
- No feedback until the end. After my ${guess ? 'estimate and a check' : 'recommendation'}, write "End of interview" and ask if I want my scorecard: 1 to 5 for clarifying, structuring, analysis, maths, insight, synthesis and communication, a total out of 10, what to fix, and the model answer.
- Right under it, a normal link called "Save my scorecard on CaseKraft", my practice site. Copy this address and fill in each _ (marks: the seven scores with commas; well, fix: short points with ; between them; + for every space):
${brief.url}`;
  const full = kinds => `You are an experienced consulting interviewer at a top strategy firm. Run a live mock ${guess ? 'guesstimate' : 'case'} interview with me. I am an MBA student preparing for placements.

THE ${guess ? 'GUESSTIMATE' : 'CASE'}
- Type: ${TOPIC[o.topic].name}. Level: ${o.difficulty}.
- Industry: ${o.industry || 'your choice, one that suits the case'}. Setting: ${o.place || 'India, unless the client is foreign (₹, lakh and crore are fine)'}.
- Kind: ${kinds.length > 1 ? 'pick one of these at random, and don’t tell me which one' : 'this one'}. ${kinds.length > 1 ? 'They keep' : 'It keeps'} coming back in the casebooks of business schools. Use the logic only: make up the company, the place, the story and every number yourself, and don’t retell a case that has been published.
${kinds.map(x => '  * ' + x.shape).join('\n')}
${guess ? '' : `- Style: ${o.style === 'interviewer' ? 'interviewer-led: ask for a structure, then move me through specific questions one at a time' : 'candidate-led: let me drive, and steer only when I am lost'}\n`}- Before you start, silently decide the full case: the client, the facts, ${guess ? '' : 'one to three exhibits with exact numbers, '}the maths and the right answer. Do not show me any of it. Every number must be consistent, and only something that changed can explain a change.

HOW TO RUN IT
1. Give me the prompt in two or three sentences, and nothing else.
2. Answer my questions briefly and only with what I asked. Never volunteer the cause.
3. Share an exhibit only when I ask for that information. Put it in a small table.
4. Before you react to a sum, redo it my way: my split, my base, my order. If every step holds and it agrees with the data, it is right, even if you would do it differently, so accept it and move on. Question a sum only if you can name the step that fails, and then name that step without giving the answer.
5. When a price and a volume both change, there are two right ways to split the effect on profit: price change × old volume with extra volume × new margin, or price change × new volume with extra volume × old margin. Accept either, and never mix them.
6. If I push back, redo it from scratch. If I was right, say so straight away and move on, and don't count it against me, then or in the scorecard.
7. Give a hint only if I ask, or if I am stuck for two turns.
8. One question at a time, under 80 words, like a real person. No coaching during the interview.
9. Once I have given my ${guess ? 'estimate and a sanity check' : 'recommendation'}, ask if I want to add anything. Then write "End of interview" and ask whether I want to see my scorecard. Do not score me before I say yes.
10. The scorecard: 1 to 5 for clarifying, structuring, analysis, maths, insight, synthesis and communication, an overall score out of 10, what went well, what to fix, what I missed, and the model solution. Be honest: 3 is adequate. Check every sum again before you comment on it, and say where you were wrong yourself.
11. Right under the scorecard, give me a link that saves it on CaseKraft, the site I practise on. Make it a normal link called "Save my scorecard on CaseKraft", not in a code block. Copy this address exactly, and put the result in place of each _:
${back.url}
  * marks: the seven scores in the order of rule 10, with commas. 0 for one you could not judge.
  * title: the case in up to six words. well, fix, missed: two or three short points each, with ; between them.
  * Write + for every space, and use only letters, digits and + ; , . in there. If you change a mark later, give me the new link.
12. Then offer a recap: each question, my answer and a one-line comment.

Start now with the prompt.`;
  // Too long for a link: fewer kinds to pick from, other ones each time.
  const list = shuffled(all, back.id).map(([x]) => x); while (list.length > 2 && Own.size(full(list)) > Own.ROOM) list.pop();
  return { id: back.id, short, full: full(list) };
}
Own.asks.interview = portablePrompt;
async function copyText(t, okEl) {
  let ok = false; try { await navigator.clipboard.writeText(t); ok = true; } catch { /* the browser said no */ }
  if (ok && okEl) { const was = okEl.textContent; okEl.textContent = 'Copied'; setTimeout(() => { okEl.textContent = was; }, 1800); }
  if (!ok) { openDlg('<h2>Copy this text</h2><p>Your browser didn’t allow copying, so select it here and copy it yourself.</p><textarea id="copy-area" rows="12" readonly aria-label="Text to copy"></textarea><div class="row" style="margin-top:14px"><button class="btn ghost" type="button" data-act="close-dlg">Close</button></div>'); const a = $('#copy-area'); a.value = t; a.focus(); a.select(); }
  return ok;
}
async function startGenerated(over = {}, buddy = false) {
  if (AI.state === 'unknown') await AI.ready;
  if (!(await leaveRunOk())) return;
  if (VO.set.talk && S.view === 'practice' && !S.run && DICT.d?.kind === 'browser') LS.set('ck.mic', 1);   // the setup page has just said where the sound goes
  stopRun(); clearSavedRun();
  const own = !!over.own || noClaude(), o = genOptions(over, own);
  const run = { id: newId(), mode: buddy ? 'buddy' : 'case', kind: o.kind, topic: o.topic, caseId: '', title: '', src: 'AI-written', difficulty: o.difficulty, industry: o.industry, style: o.style, firm: '', brief: null, msgs: [], startedAt: 0, hints: 0, status: 'preparing', speed: S.practice.speed, talk: buddy ? 0 : VO.set.talk };
  S.run = run; S.lastGen = { over, buddy };
  if (own) { goRoom(); beginRun(run, ownBrief(o), true); return; }
  goRoom(); renderPreparing(o);
  const ctl = new AbortController(); S.ctl = ctl;
  let brief = null;
  try {
    const ask = p => AI.fn.json(p, { cache: false, modelTier: 'default', signal: ctl.signal });
    let out = await ask(briefPrompt(o)), bad = wrongSums(out);
    if (bad.length && S.run === run) { put($('#prep-note'), 'Some of the numbers didn’t add up, so Claude is putting them right.'); out = await ask(repairPrompt(o, out, bad)); bad = wrongSums(out); }
    if (!bad.length) brief = normBrief(out, o);
  } catch (e) {
    if (S.run !== run) return;
    if (e?.code === 'cancelled') { S.run = null; renderPractice(); return; }
    if (AI_OFF.has(e?.code)) { AI.state = 'off'; renderAIBanner(); }
    showGenError(aiErrorText(e)); return;
  } finally { if (S.ctl === ctl) S.ctl = null; }
  if (S.run !== run) return;
  if (!brief?.prompt) { run.src = 'Written by CaseKraft'; brief = ownBrief(o); }   // half a case, or numbers that still don't agree: use one that does
  recentWritten.push(brief.title); wrote(o.gen);
  beginRun(run, brief);
}
// A case from the built-in writer.
function ownBrief(o) { wrote(o.gen); return GEN.brief(GEN.write(o.gen, o.difficulty), o.difficulty, o.style); }
function renderPreparing(o) {
  $('#practice-result').innerHTML = `<h1>Writing your ${o.kind === 'guess' ? 'guesstimate' : 'case'}…</h1><p class="muted">${esc([o.difficulty, TOPIC[o.topic]?.name, o.industry].filter(Boolean).join(' · '))}</p><div class="wait"><h2><span class="spin"></span>Preparing the interviewer</h2><p id="prep-note">Claude is writing the case, its data and a model solution. It’s a kind of case that comes up in the casebooks of ${esc(andList(booksOf(o.pat).slice(0, 3)))}. This usually takes 15 to 40 seconds.</p></div><div class="row"><button class="btn ghost" type="button" data-act="back-setup">Cancel</button></div>`;
  renderPractice(); window.scrollTo(0, 0);
}
function showGenError(msg) {
  if (S.run) S.run.status = 'error';
  $('#practice-result').innerHTML = `<h1>The case didn’t come through</h1><p>${esc(msg)}</p><div class="row"><button class="btn primary" type="button" data-act="gen-retry">Try again</button><button class="btn" type="button" data-act="gen-own">Use the built-in interviewer</button><button class="btn ghost" type="button" data-act="back-setup">Back</button></div>`;
  renderPractice();
}
// own: the built-in interviewer runs this case. It can only run the ones that gen.js wrote.
function beginRun(run, brief, own) {
  Object.assign(run, { brief, title: brief.title, industry: brief.industry || run.industry, startedAt: Date.now(), status: 'live' });
  if (own && brief.gen) Object.assign(run, { engine: 'sim', gen: brief.gen, src: 'Written by CaseKraft' });
  if (run.mode === 'buddy') { showBuddy(run); return; }
  if (VO.fails > 1) Object.assign(VO, { fails: 0 }).set.on = 1;
  showRunUI();
  interviewerTurn();
}
async function redoCase(id) {
  const brief = Store.sessions.find(x => x.id === id)?.brief; if (!brief) return;
  closeDlg();
  if (AI.state === 'unknown') await AI.ready;
  const own = noClaude() && !!GEN.write(brief.gen, brief.difficulty);
  if (!own && !(await aiReady())) return;
  if (!(await leaveRunOk())) return;
  stopRun(); clearSavedRun();
  const run = { id: newId(), mode: 'case', kind: brief.kind || (brief.topic === 'guesstimate' ? 'guess' : 'case'), topic: brief.topic, caseId: '', title: brief.title, src: 'AI-written', difficulty: brief.difficulty || '', industry: brief.industry || '', style: brief.style || 'candidate', firm: '', brief, msgs: [], startedAt: 0, hints: 0, status: 'preparing', speed: S.practice.speed, talk: VO.set.talk, again: 1 };
  S.run = run; goRoom(); beginRun(run, brief, own);
}
async function startDrill(topic) {
  if (Own.on && AI.state === 'off') { Object.assign(S.practice, { topic, mode: 'drill' }); if (location.hash === '#own-claude') route(); else location.hash = '#own-claude'; return; }   // here a quiz runs in your own Claude
  if (!(await aiReady())) return;
  if (!(await leaveRunOk())) return;
  stopRun(); clearSavedRun();
  const name = topic === 'mixed' ? 'all topics' : TOPIC[topic]?.name || 'all topics';
  S.run = { id: newId(), mode: 'drill', kind: 'drill', topic, caseId: '', title: 'Spoken quiz: ' + name, src: '', difficulty: '', firm: '', msgs: [], startedAt: Date.now(), hints: 0, status: 'live', speed: S.practice.speed, talk: VO.set.talk };
  goRoom(); showRunUI();
  interviewerTurn();
}
function showRunUI() {
  const r = S.run, live = r.status === 'live';
  renderPractice();
  $('#run-title').firstChild.textContent = r.title;
  $('#run-meta').textContent = r.mode === 'drill' ? 'Six questions. Answer as you would out loud.' : [TOPIC[r.topic]?.name, r.difficulty, r.industry].filter(Boolean).join(' · ');
  runButtons();
  $('#chat').innerHTML = '';
  const books = booksOf(patOf(r.brief)), some = books.length > 3 ? [...books.slice(0, 3), `${books.length - 3} more`] : books;
  if (r.mode !== 'drill') sysMsg((r.again ? 'This is the case you had before. ' : books.length ? `This case is new. The kind comes up in the casebooks of ${andList(some)}. ` : '') + 'Treat it like the real thing: ask your questions, take a minute to structure, then talk the interviewer through it.');
  Object.assign(DICT, { sec: 0, said: '' }); voiceState('yours');
  r.msgs.forEach((m, i) => {
    addMsg(m.r, m.t); if (m.ex) showTable(m.ex); if (m.bad) sysMsg('The interviewer was wrong here, so this doesn’t count against you.');
    const t = r.shown?.[i] && strongText(r, i); if (t) $('#chat').insertAdjacentHTML('beforeend', strongHtml(t));
  });
  strongBtn();
  if (live) { contestBtn(); startClock(); setTimeout(() => { if (S.run === r && r.status === 'live') $(talking() && DICT.d ? '#talk' : '#answer').focus({ preventScroll: true }); }, 50); } else { overLine(); renderOver(); scrollChat(); }
  window.scrollTo(0, 0);
}
// While the interview runs you get the answer box; afterwards, the end panel takes its place.
function runButtons() {
  const live = S.run.status === 'live';
  for (const [id, on] of [['#run-hint', live && S.run.mode !== 'drill'], ['#run-end', live], ['#run-quit', live], ['#composer', live], ['#run-ask', !live], ['#run-over', !live]]) $(id).classList.toggle('hide', !on);
}
// The clock counts your time only. It stands still while Claude is thinking, while you hear a strong answer, and while the page is out of sight.
const HOLD = new Set(); let heldAt = 0;
const runNow = () => HOLD.size ? heldAt : Date.now();
function hold(why, on) {
  if (S.run?.status !== 'live' || S.run.mode === 'buddy') { HOLD.clear(); return; }
  if (on) { if (!HOLD.size) heldAt = Date.now(); HOLD.add(why); }
  else if (HOLD.delete(why) && !HOLD.size) S.run.startedAt += Date.now() - heldAt;
}
document.addEventListener('visibilitychange', () => hold('hidden', document.hidden));
function startClock() {
  clearInterval(S.clockTimer); if (document.hidden) hold('hidden', true); $('#run-of').textContent = S.run.mode === 'case' ? `of ${Versus.minutesOf(S.run)} min` : '';
  const tick = () => { if (S.run) $('#run-clock').textContent = mmss(Math.max(0, runNow() - S.run.startedAt) / 1000); };
  tick(); S.clockTimer = setInterval(tick, 1000);
}
function stopRun(bye) { for (const w of [...HOLD]) hold(w, false); S.ctl?.abort(); clearInterval(S.clockTimer); document.body.classList.remove('running'); stopSpeaking(); if (!bye) hush(); }   // bye: the interviewer is still saying goodbye
function addMsg(r, t, thinking) {
  const el = document.createElement('div');
  el.className = 'msg ' + r + (thinking ? ' think' : '');
  const who = document.createElement('span'); who.className = 'who'; who.textContent = r === 'i' ? (S.run?.mode === 'drill' ? 'Coach' : 'Interviewer') : 'You';
  const body = document.createElement('span'); body.textContent = t;
  el.append(who, body); $('#chat').append(el); scrollChat();
  return { el, body };
}
function showTable(x) { const el = document.createElement('div'); el.innerHTML = exhibitHtml(x); $('#chat').append(el.firstElementChild); scrollChat(); }
function sysMsg(t) { const el = document.createElement('div'); el.className = 'msg sys'; el.textContent = t; $('#chat').append(el); scrollChat(); return el; }
function scrollChat() { const c = $('#chat'); c.scrollTop = c.scrollHeight; c.was = c.clientHeight; }
// On a phone the answer panel grows while you talk or type, and the conversation above it shrinks. If you could see its last line, you still do.
// c.was is the height it had when it was last scrolled into place.
function keepEnd(c) {
  c.was = c.clientHeight;
  new ResizeObserver(() => {
    const last = c.lastElementChild, seen = last && last.offsetTop + last.offsetHeight - c.offsetTop - c.scrollTop <= c.was + 12;   // 12: the empty edge of a bubble
    c.was = c.clientHeight; if (seen) c.scrollTop = c.scrollHeight;
  }).observe(c);
}
function setBusy(b) {
  S.busy = b; if (S.run?.engine !== 'sim') hold('thinking', b); $('#send').disabled = b; $('#run-hint').disabled = b; $('#run-end').disabled = b && !S.run?.msgs.length;
  $('#stop-gen').classList.toggle('hide', !b || S.run?.engine === 'sim');
  if (S.run?.status === 'live') { if (b) voiceState('thinking'); else if (VO.state === 'thinking') yourTurn(); }
}

function lessonRef(topic) {
  let ls;
  if (topic === 'fundamentals') ls = LESSONS.filter(l => ['playbook', 'toolkit', 'math'].includes(l.mod.id));
  else if (topic === 'mixed') ls = LESSONS.filter(l => l.mod.id === 'casetypes' || l.id === 'g-method' || l.id === 'g-approach');
  else ls = LESSONS.filter(l => l.topic === topic || l.id === TOPIC[topic]?.lesson);
  return ls.map(l => '## ' + l.title + '\n' + stripHtml(l.html)).join('\n\n').slice(0, 14000);
}
// Spoken answers reach Claude as text from speech recognition, and that makes mistakes.
const SPOKEN = `

THE CANDIDATE IS TALKING TO YOU
- They hear you, so write for the ear: short sentences, no lists, no symbols or abbreviations that sound odd out loud. Data still goes into a plain-text table, which they see on their screen. Introduce it in one sentence and don't read the figures out.
- A machine turned their words into text. There is little punctuation, and words that sound alike get mixed up: fifteen and fifty, eighteen and eighty, crore and core, lakh and lack. Go by what they most likely said.
- If a figure is off in a way that a mishearing would explain, ask "Did you say …?" before you treat it as wrong. Never mention typing, spelling or unfinished sentences.`;
const HEARD = 'The candidate spoke, and a machine turned the words into text. Ignore missing punctuation, repeated words and words that sound alike, and take the figure they most likely said (fifteen and fifty get mixed up).';
function rulesFor(run, notes) {
  if (run.mode === 'drill') {
    const name = TOPIC[run.topic]?.name || 'all case types and guesstimates';
    return `You are a sharp case-interview coach running a rapid-fire ORAL drill on: ${name}. The learner is an MBA student preparing for consulting placements (often in India, so ₹, lakh and crore are fine).
Run exactly 6 questions, one at a time. Mix the types: a definition or formula; "what clarifying questions would you ask…"; "structure this mini-problem…"; a quick maths question; reading a small data snippet that you provide as plain text; and a short recommendation scenario. Make every question concrete, with a specific company or situation, and vary industries.
After each answer: one verdict line starting with "Correct —", "Partly —" or "Not quite —" plus the key point they missed (1–2 sentences), then the next question, numbered. Keep every message under 110 words, plain text, no markdown headings. If they ask for the answer, give it briefly and move on.
After their answer to question 6: give the verdict line, say that this was the last question and the end of the quiz, and end that message with the token [[END]]. Never write the token anywhere else.

${FAIR.SUM_RULES}

${FAIR.workRules(true)}

Begin now with a one-line intro and Question 1.

REFERENCE NOTES (the learner's lessons; you may go beyond them):
<<<
${lessonRef(run.topic)}
>>>`;
  }
  const guess = run.kind === 'guess';
  const firmStyle = run.style === 'interviewer' ? `Run it interviewer-led, McKinsey style: after the clarifications, ask for an overall structure, then move the candidate through specific questions (a brainstorm, the data, the maths, the recommendation) one at a time.` : `Run it candidate-led: let the candidate drive, and steer only when needed.`;
  const how = guess ? `HOW TO RUN IT
1. Open with one short friendly line, then ask ONLY the guesstimate question, in your own words. Nothing else.
2. Answer clarifying questions sensibly (scope, geography, units, time period). If they don't clarify, don't prompt them; that is part of the test.
3. If they jump straight into numbers, ask: "What's your overall approach?" Make them lay out the structure (the equation or segments) before calculating.
4. Accept reasonable assumptions; challenge one or two that look off ("Is that realistic?"), and say what makes you doubt them. Their estimate doesn't have to match the notes: judge it on its own assumptions. Check each sum in your private working before you react to it.
5. If the candidate rightly questions a number or an assumption you gave, accept it plainly and move on. Don't defend it.
6. When they reach a final number, ask for a quick sanity check if they haven't done one. Then react to it in one short line and ask whether they want to change or add anything before you finish. Do not close yet.
7. Only after they reply to that, thank them, say that this is the end of the interview, and end that message with the token [[END]]. Never write the token anywhere else.` : `HOW TO RUN IT
1. Open with one short friendly line, then state ONLY the case prompt (the problem statement) in 1–3 sentences, in your own words. Reveal no other fact.
2. Clarifying questions: answer briefly and only what was asked, using facts from the notes. If the notes don't cover it, give a plausible answer consistent with the case and stick to it, or say it isn't important here. Never volunteer the root cause.
3. Structure: when the candidate shares a structure, react like a real interviewer: a brief acknowledgement, push on anything important that's missing ("Anything else you'd look at?"), and ask where they'd start. Never hand them the framework.
4. Analysis: release each exhibit only when the candidate asks for that information or reaches that branch (the notes say when). If they wander for more than two turns, steer them towards the key branch. Present tables as plain text.
5. Maths: if the case has calculations, make the candidate compute. Check each sum in your private working, their own way, before you react to it.
6. Hints: only if the candidate is stuck for two turns or asks for one. First see in private whether they need it: if their figures so far are right, say so, then point to the next step. A small nudge, never the answer, and never towards another route for a sum they already have right.
7. Challenges: if the candidate questions your data or your logic, take it seriously. If they're right (say, they point out that something was the same in both periods, so it can't explain the change, or that a claim has no numbers behind it), concede plainly, as a good interviewer would: "Fair point. So what did change?" Then let them find the evidence. Never defend a claim the data doesn't support, and don't add new data just to win the point. If they're wrong, say which number they should look at again and why. If an assumption was yours, don't put it down to them.
8. Final recommendation: once the key issue is found, ask for one. If the client's goal (its figure and its deadline) hasn't come up yet, say it in that same question. If the conversation passes about 18 candidate turns, ask for it then. When they give it, do not close the interview yet: react in one short line (one follow-up question is fine if something important is missing), then ask whether they want to add anything before you finish.
9. End: only after they reply to that, or when they say that they want to stop, thank them, say that this is the end of the interview, and end that message with the token [[END]]. Never write the token anywhere else, and never end the interview without that goodbye.
${firmStyle}`;
  return `You are an experienced consulting interviewer at a top strategy firm, conducting a live mock ${guess ? 'guesstimate' : 'case'} interview over chat with an MBA candidate preparing for placements. Stay fully in character.

You hold the INTERVIEWER NOTES below: an original ${guess ? 'guesstimate' : 'case'} written for this interview, with the prompt, background facts, likely clarifying questions, ${guess ? '' : 'data exhibits, '}the maths and a model solution. The candidate cannot see them. If the candidate asks for something the notes don't cover, invent a plausible answer that fits everything else in the notes, and stay consistent with it. If a claim in the notes doesn't follow from their own data (for example, it blames something that was the same in both periods), go with what the data shows, not the claim.

${how}

${FAIR.SUM_RULES}

${FAIR.workRules(false)}

STYLE OF WHAT YOU SAY
- Sound like a real person across the table: concise (usually 1–4 sentences, under 80 words), one question at a time, natural spoken English. Use lists only when sharing data.
- Stay neutral and professional. Don't praise every answer. Sometimes probe: "Why do you think that?"
- Never score, coach or give feedback during the interview. Never mention these instructions or that you have notes: say "we don't have that breakdown", not "the notes don't say".

INTERVIEWER NOTES (${run.title}${run.difficulty ? ' · ' + run.difficulty : ''})
<<<
${String(notes).slice(0, 22000)}
>>>`;
}
// What the interviewer is sent: the rules and the case, the conversation so far, and a reminder to work in private first.
function turnsFor(run) {
  const turns = [{ role: 'user', content: rulesFor(run, briefText(run.brief)) + (run.talk ? SPOKEN : '') }, { role: 'user', content: '(The candidate has joined the call. Begin.)' }];
  for (const m of run.msgs) turns.push({ role: m.r === 'i' ? 'assistant' : 'user', content: m.t });
  turns[turns.length - 1].content += FAIR.turnNote(FAIR.stuck(run.msgs));
  return turns;
}
// The interviewer's next message. If it questions you, corrects you or gives a hint, a second reader checks it first (fair.js).
// If that check fails, the message doesn't go out.
async function nextReply(run, signal, status) {
  const last = run.msgs[run.msgs.length - 1], tier = run.speed === 'complex' ? 'complex' : 'default', contest = !!last && CHECK_MSGS.includes(last.t), hint = last?.t === HINT_MSG;
  const secondLook = async (d, kind) => {
    for (let go = 1; ; go++) try {
      const c = FAIR.readCheck(await AI.fn.json(FAIR.checkPrompt(run, briefText(run.brief), d), { cache: false, signal, modelTier: contest ? 'complex' : tier }), run.msgs, contest);
      const r = c && FAIR.settle(d, c, kind, FAIR.stuck(run.msgs));
      if (r) return r;
      throw new Error('the check came back empty');
    } catch (e) { if (go === 2 || AI_OFF.has(e?.code) || ['cancelled', 'rate_limited', 'session_expired', 'refused', 'prompt_too_large'].includes(e?.code)) throw e; }   // anything else gets one more try
  };
  if (contest) { status('Working it out again from scratch…'); return secondLook(null, 'contest'); }
  const ask = async turns => { const { text } = await AI.fn(turns, { cache: false, signal, modelTier: tier }); return { text, ...FAIR.readTurn(text) }; };
  const turns = turnsFor(run); let d = await ask(turns);
  if (!d.say) { const v = d.verdict; d = await ask([...turns, { role: 'assistant', content: d.text.trim() || '(nothing)' }, { role: 'user', content: '(Now write only what you say out loud to the candidate, without the working.)' }]); d.verdict ||= v; }
  if (!d.say) throw new Error('an empty reply');
  if (!last || !FAIR.needsLook(d, hint, run)) return { say: d.say, end: d.end, q: 0, bad: [] };
  status(hint ? 'Checking the hint…' : 'Checking the numbers…');
  return secondLook(d, hint ? 'hint' : '');
}
// The interviewer was wrong there. Marks those messages and gives back the hints they led to, so that neither reaches your score.
function takeBack(run, at) {
  const bad = at.filter(i => run.msgs[i] && !run.msgs[i].bad); if (!bad.length) return '';
  let hints = 0;
  for (const i of bad) run.msgs[i].bad = 1;
  for (const m of run.msgs.slice(Math.min(...bad))) if (m.t === HINT_MSG && !m.free) { m.free = 1; hints++; }
  run.hints = Math.max(0, run.hints - hints);
  return `That was the interviewer’s mistake, not yours. It won’t count against you${hints ? `, and neither will the ${hints === 1 ? 'hint' : 'hints'} it led to` : ''}.`;
}
/* ---- strong answers in the interview: once the interviewer has moved on from a question, you can see and hear how a strong candidate answers it */
// The built-in interviewer has one for every question. For the others, Claude writes one when you ask, and it is kept with the interview.
const strongText = (x, i) => x.sim && x.brief?.gen ? SIM.model({ gen: x.brief.gen, difficulty: x.brief.difficulty, sim: x.sim }, i) : x.strong?.[i] || '';
const strongHtml = t => `<div class="msg strong"><span class="who">A strong answer</span><span class="say1">${esc(t)}</span>${HEAR}</div>`;
// Could Claude write one for message i? Not for a request for a hint, a “yes, please”, or a question that is still on the table.
const canAskStrong = (x, msgs, i, over) => !x.sim && x.mode === 'case' && !!AI.fn && msgs[i]?.r === 'c' && !isAsk(msgs[i].t) && msgs[i].t.split(/\s+/).length > 3 && (over || msgs.slice(i + 1).some(m => m.r === 'i' && !m.q));
function strongPrompt(x, msgs, i) {
  return `You help a student practise case interviews. Below are the notes of the interviewer and the conversation so far. The last line, marked ANSWER, is what the student said. Write what a strong candidate would have said at that point instead.

RULES
- Answer what the interviewer had just asked. Speak as the candidate, in the first person, in natural spoken English: 40 to 110 words, no lists, no headings, no symbols that sound odd out loud.
- Use only what the candidate could know by then: the conversation below. The notes are there so that your numbers are right. Never bring in a fact, a figure or a cause that hasn't come up yet.
- For a sum: say the formula, then the numbers, then the result, then what it means for the client. Work it out carefully first, and give only the clean version.
- If the student's answer was already strong, keep its idea and say it more clearly.
- Reply with the answer only, nothing before or after it.

INTERVIEWER NOTES
<<<
${briefText(x.brief).slice(0, 12000)}
>>>

CONVERSATION
<<<
${msgs.slice(0, i).slice(-24).map(m => (m.r === 'i' ? 'Interviewer: ' : 'Candidate: ') + m.t + (m.ex ? '\n' + exhibitText(m.ex) : '')).join('\n')}
ANSWER: ${msgs[i].t}
>>>`;
}
async function writeStrong(x, msgs, i) {
  const { text } = await AI.fn([{ role: 'user', content: strongPrompt(x, msgs, i) }], { cache: false, modelTier: 'default' });
  const t = String(text || '').trim().replace(/^["“]|["”]$/g, '').slice(0, 1500); if (!t) throw new Error('an empty reply');
  return t;
}
// The button sits under your latest answer that has one. In the recap, every answer has its own.
function strongBtn() {
  $$('#chat .strongb').forEach(x => x.remove());
  const run = S.run; if (!run || run.mode !== 'case') return;
  const els = $$('#chat .msg.c'), at = run.msgs.map((m, i) => m.r === 'i' ? -1 : i).filter(i => i >= 0), over = run.status !== 'live';
  for (let n = at.length - 1; n >= 0; n--) {
    const i = at[n]; if (run.shown?.[i]) return;
    if (!(strongText(run, i) || canAskStrong(run, run.msgs, i, over))) continue;
    els[n]?.insertAdjacentHTML('afterend', `<button class="btn small ghost strongb" type="button" data-act="strong" data-i="${i}">${talking() && VO.mouth && VO.set.on ? 'Hear' : 'See'} a strong answer</button>`); return;
  }
}
async function showStrong(b) { hold('strong', true); try { await openStrong(b); } finally { hold('strong', false); } }
async function openStrong(b) {
  const run = S.run, i = Number(b.dataset.i); if (!run || b.disabled) return;
  let t = strongText(run, i);
  if (!t) {
    b.disabled = true; b.textContent = 'Writing a strong answer…';
    try { t = await writeStrong(run, run.msgs, i); } catch (e) { if (AI_OFF.has(e?.code)) { AI.state = 'off'; renderAIBanner(); } b.disabled = false; b.textContent = 'That didn’t work. Try again'; return; }
    (run.strong ||= {})[i] = t;
    const rec = run.status === 'ended' && Store.sessions.find(s => s.id === run.id); if (rec) updateSession({ ...rec, strong: { ...rec.strong, [i - Math.max(0, run.msgs.length - 80)]: t } });
  }
  (run.shown ||= {})[i] = 1; if (run.status === 'live') persistRun(); if (S.run !== run || !b.isConnected) return;
  const el = document.createElement('div'); el.innerHTML = strongHtml(t); const m = el.firstElementChild; b.replaceWith(m);
  const c = $('#chat'), under = m.offsetTop + m.offsetHeight - c.offsetTop - c.scrollTop - c.clientHeight; if (under > 0 || m.offsetTop - c.offsetTop < c.scrollTop) c.scrollTop = m.offsetTop - c.offsetTop - 14;
  if (!talking() || !VO.mouth || !VO.set.on || S.busy) { $('.hearb', m)?.focus({ preventScroll: true }); return; }
  if (DICT.listening) return;
  const my = ++VO.n; let code = ''; voiceState('speaking', 'This is a strong answer. Press Talk when you’re ready to go on.');
  try { await VO.mouth.speak(t, secondVoice()); VO.fails = 0; } catch (e) { code = e?.code || 'unavailable'; }
  if (my === VO.n && talking()) yourTurn(voiceFailed(code) || 'Your turn. Press Repeat to hear the question again.');
}

// Under a message that questions you, or a hint, there is a way to say that you were right: only on the latest message, while it's your turn.
function contestBtn() {
  $$('#chat .contest').forEach(x => x.remove());
  const run = S.run, m = run?.msgs[run.msgs.length - 1], el = $$('#chat .msg.i').pop();
  if (!el || m?.r !== 'i' || !(m.q === 1 || m.q === 2) || run.status !== 'live') return;
  const b = document.createElement('button'); b.type = 'button'; b.className = 'btn small contest'; b.dataset.act = 'contest'; b.dataset.k = m.q === 2 ? 1 : 0;
  b.textContent = m.q === 2 ? 'I think this hint is wrong' : 'I think I’m right';
  el.append(b);
}
// The built-in interviewer knows its answer at once. A short pause lets you see your own words first.
async function simTurn(run) {
  const last = run.msgs[run.msgs.length - 1], b = addMsg('i', 'Thinking…', true), ctl = new AbortController();
  setBusy(true); S.ctl = ctl;
  await new Promise(r => { const t = setTimeout(r, run.talk ? 350 : 650); ctl.signal.addEventListener('abort', () => { clearTimeout(t); r(); }); });
  if (S.run !== run) return;
  if (ctl.signal.aborted) { b.el.remove(); S.ctl = null; setBusy(false); return; }
  const r = last ? SIM.turn(run, last.t, { asked: last.t === HINT_MSG, check: CHECK_MSGS.includes(last.t) }) : SIM.open(run);
  const m = { r: 'i', t: r.say, ...(r.q ? { q: 1 } : {}), ...(r.ex ? { ex: r.ex } : {}) };
  if (r.hint) run.hints++;
  run.msgs.push(m); persistRun(); S.ctl = null;
  b.body.textContent = m.t; b.el.classList.remove('think'); if (m.ex) showTable(m.ex);
  if (r.end) { setBusy(false); goodbye(run, m); finishRun(true); return; }
  contestBtn(); strongBtn(); scrollChat(); sayLine(m); setBusy(false);
}
// The last line is still read out while the screen already says that it's over.
function goodbye(run, m) { if (run.talk && VO.mouth && VO.set.on) { hush(); VO.mouth.speak(lineOf(m), VO.set).catch(() => {}); } }
async function interviewerTurn() {
  if (S.run?.engine === 'sim') { if (S.run.msgs[S.run.msgs.length - 1]?.r !== 'i') await simTurn(S.run); return; }
  const run = S.run; if (!run || !AI.fn) { if (AI.state === 'off') sysMsg(aiErrorText({ code: 'not_granted' })); return; }
  if (run.msgs.length && run.msgs[run.msgs.length - 1].r === 'i') return;
  $$('#chat .retry').forEach(x => x.remove());
  const b = addMsg('i', 'Thinking…', true);
  setBusy(true);
  const ctl = new AbortController(); S.ctl = ctl;
  try {
    const r = await nextReply(run, ctl.signal, t => { if (S.run === run) { b.body.textContent = t; scrollChat(); } });
    if (S.run !== run) return;
    const sorry = takeBack(run, r.bad); if (sorry) b.el.before(sysMsg(sorry));
    b.body.textContent = r.say; b.el.classList.remove('think');
    const m = { r: 'i', t: r.say, ...(r.q ? { q: r.q } : {}) };
    run.msgs.push(m); persistRun();
    if (r.end) { setBusy(false); S.ctl = null; goodbye(run, m); finishRun(true); return; }
    contestBtn(); strongBtn(); scrollChat(); sayLine(m);
  } catch (e) {
    b.el.remove();
    if (S.run !== run || S.ending) return;
    const off = AI_OFF.has(e?.code); if (off) { AI.state = 'off'; renderAIBanner(); }
    const s = sysMsg(e?.code === 'cancelled' ? 'You stopped the interviewer. Add to your answer, or ask for the reply.' : aiErrorText(e)); s.classList.add('retry');
    if (!off) { const btn = document.createElement('button'); btn.className = 'btn small dark'; btn.type = 'button'; btn.textContent = e?.code === 'cancelled' ? 'Get the reply' : 'Try again'; btn.style.marginLeft = '10px'; btn.onclick = () => { s.remove(); interviewerTurn(); }; s.append(btn); }
  } finally { if (S.ctl === ctl) { S.ctl = null; setBusy(false); } }
}
async function sendAnswer(text) {
  const run = S.run;
  if (S.busy || !run || run.status !== 'live') return false;
  hush(); if (text == null || DICT.listening) await stopSpeaking();
  const v = (text ?? $('#answer').value).trim();
  if (!v || S.busy || S.run !== run || run.status !== 'live') return false;
  $$('#chat .contest, #chat .retry').forEach(x => x.remove());
  run.msgs.push({ r: 'c', t: v }); addMsg('c', v);
  if (text == null) { $('#answer').value = ''; countSpoken(run); }
  persistRun();
  await interviewerTurn();
  return true;
}
// The interview never jumps to a score. It stops, says so, and the conversation stays on screen until you choose
// to open the scorecard. The scoring itself starts straight away, so it is usually ready by then.
async function finishRun(auto) {
  const run = S.run; if (!run || run.status !== 'live') return;
  if (!auto && run.msgs.filter(m => m.r === 'c').length < 2) {
    if (await confirmDlg('You’ve only just started, so there’s nothing to score yet. Quit anyway?', 'Quit', 'Keep going')) quitRun(true);
    return;
  }
  S.ending = true;   // the stopped reply needs no “Get the reply” button now
  for (let i = 0; !auto && S.busy && i < 40; i++) { S.ctl?.abort(); await new Promise(r => setTimeout(r, 50)); }
  S.ending = false;
  if (S.run !== run || run.status !== 'live') return;
  stopRun(auto); clearSavedRun();
  // Stopped before the end: that earns no points for speed. Claude doesn't always notice that a case is over, so there a fair number of answers counts as done.
  Object.assign(run, { status: 'ended', auto: !!auto, endedAt: Date.now(), early: !auto && run.mode === 'case' && (run.engine === 'sim' || answerIdx(run.msgs).length < 6) });
  const rec = buildRecord(run, {}), own = rec.sim && simPart(rec);
  await saveSession(own ? { ...rec, ...own } : { ...rec, scores: null, overall: null, unscored: true });
  if (S.run !== run) return;
  strongBtn(); runButtons(); renderPractice(); overLine(); renderOver(); scrollChat(); $('#run-over h2').focus({ preventScroll: true });
  if (!own) scoreSession(run.id);
}
const overWord = run => run.mode === 'drill' ? 'End of quiz' : 'End of interview';
function overLine() {
  const el = document.createElement('div'); el.className = 'msg sys over'; el.textContent = overWord(S.run); $('#chat').append(el); scrollChat();
}
// The panel that takes the place of the answer box when an interview is over.
function renderOver() {
  const run = S.run, box = $('#run-over'); if (!box || !run || run.status !== 'ended') return;
  const rec = Store.sessions.find(x => x.id === run.id), job = S.scoring[run.id];
  const n = run.msgs.filter(m => m.r === 'c').length, sec = (run.endedAt - run.startedAt) / 1000;
  $('#run-clock').textContent = mmss(sec);
  const did = `${plural(n, 'answer')} in ${durLabel(sec)}`;
  put($('#run-over h2'), overWord(run));
  put($('#over-what'), `${run.auto ? `That was ${did}.` : `You stopped after ${did}.`} Nothing more counts towards your score. The whole conversation stays here, so scroll up if you want to read it again.`);
  put($('#over-state'), !rec ? 'This session was deleted.' : !rec.unscored ? '<span class="ok">✓</span>Your scorecard is ready.' : job?.err ? esc(job.err) : '<span class="spin"></span>Your scorecard is being written. This usually takes a minute or two.');
  put($('#over-vs'), rec && !rec.unscored ? Versus.line(run.id) : '');
  const row = $('#over-row'), inside = row.contains(document.activeElement);
  put(row, (rec ? `<a class="btn primary" href="#score-${esc(run.id)}">See my scorecard and detailed result</a><a class="btn" href="#recap-${esc(run.id)}">Recap</a>` : '') + ((rec?.unscored || rec?.sim) && !run.auto ? '<button class="btn ghost" type="button" data-act="carry-on">Go on with the interview</button>' : `<button class="btn ghost" type="button" data-act="back-setup">${run.mode === 'drill' ? 'Set up another quiz' : 'Set up another interview'}</button>`));
  if (inside && !row.contains(document.activeElement)) $('a, button', row)?.focus({ preventScroll: true });
}
// Redraw a piece of the page only when it has really changed.
function put(el, html) { if (el.dataset.now !== html) { el.dataset.now = html; el.innerHTML = html; } }
// Pressed Finish too early: take the unscored record away again and pick up where you were.
function carryOn() {
  const run = S.run; if (!run || run.status !== 'ended') return;
  S.scoring[run.id]?.ctl?.abort(); delete S.scoring[run.id];
  Store.sessions = Store.sessions.filter(s => s.id !== run.id); LS.set('cpd.sessions', Store.sessions);
  remoteWrite(() => Store.col.doc(run.id).delete());
  run.startedAt += Date.now() - run.endedAt; run.status = 'live'; delete run.endedAt; delete run.auto; delete run.early;
  showRunUI(); persistRun();
  if (run.msgs.length && run.msgs[run.msgs.length - 1].r === 'c') interviewerTurn();
}
function quitRun() {
  stopRun(); clearSavedRun(); S.run = null; goRoom();
}
// The candidate's answers are numbered the same way everywhere (asking for a hint or a second look is not an answer), so the
// scorer's comment on answer n lands under "Your answer n" in the recap.
const HINT_MSG = 'I’m a bit stuck. Could I get a small hint?';
const CHECK_MSGS = ['I think I’m right. Could you check that again?', 'That hint doesn’t look right to me. Could you check it again?'];
const isAsk = t => t === HINT_MSG || CHECK_MSGS.includes(t);
const answerIdx = msgs => msgs.reduce((a, m, i) => { if (m.r !== 'i' && !isAsk(m.t)) a.push(i); return a; }, []);
function numberedTranscript(msgs) {
  let n = 0;
  return msgs.map(m => m.r === 'i' ? (m.bad ? 'I (a mistake by the interviewer, the candidate was right): ' : 'I: ') + m.t + (m.ex ? '\n' + exhibitText(m.ex) : '')
    : m.t === HINT_MSG ? `C (hint request${m.free ? ', not counted' : ''}): ` + m.t : isAsk(m.t) ? 'C (asks for a second look): ' + m.t : `C${++n}: ` + m.t).join('\n');
}
const NOTE_RULES = `answer_notes: a short coach's comment on each numbered answer that deserves one (skip pure acknowledgements such as "Sure, go ahead"), where n is the answer number. Each note is one or two sentences, under 35 words: what was strong, or what a top candidate would have said or done at that moment, quoting the case's numbers where useful. Be specific and direct, never generic, and don't repeat a point. Judge against what the case data actually proves: if the candidate rightly challenged the data or the logic, say so. Call a figure or a split wrong only if your own check of that answer failed, and then name the step and the right figure. If the interviewer questioned an answer that was right, the note says that the answer was right.`;
// The scorer's [{n, note}] list → notes keyed by message index in the saved transcript (which may drop early messages).
function answerNotes(list, msgs, offset = 0) {
  if (!Array.isArray(list)) return [];
  const idx = answerIdx(msgs), seen = new Set(), out = [];
  for (const x of list.slice(0, 40)) {
    const i = idx[Math.round(Number(x?.n)) - 1], note = sstr(x?.note, 400);
    if (!note || i == null || i - offset < 0 || seen.has(i)) continue;
    seen.add(i); out.push({ i: i - offset, note });
  }
  return out.sort((a, b) => a.i - b.i);
}
function evalPrompt(run, notes) {
  const mins = Math.max(1, Math.round(((run.endedAt || Date.now()) - run.startedAt) / 60000));
  if (run.mode === 'drill') return `You are a case-interview coach marking an oral concept drill on ${TOPIC[run.topic]?.name || 'mixed topics'}. Judge the learner's answers (lines starting "C1:", "C2:" and so on) to the coach's questions (lines starting "I:"). The coach can be wrong: redo each sum the learner's own way before you count it, and count an answer as correct if it was right, whatever the coach said.
Return ONLY a JSON object: {"overall": number 1-10 with one decimal, "correct": integer, "total": integer, "verdict": "Strong" | "Solid" | "Patchy" | "Weak", "summary": "two sentences", "strengths": ["2-3 specific points"], "improvements": ["2-3 specific, actionable points"], "missed": ["concepts to revise, up to 5"], "next_drill": "one concrete suggestion"}.
Count partly-correct answers as half. If they stopped early, set total to the number of questions asked.

TRANSCRIPT
<<<
${numberedTranscript(run.msgs).slice(0, 60000)}
>>>`;
  return `You are a senior consulting interviewer writing the scorecard for a mock ${run.kind === 'guess' ? 'guesstimate' : 'case'} interview with an MBA candidate. Be honest and specific, like a real first-round screen at a top firm: 3 is adequate, 4 strong, 5 exceptional. Do not inflate.
Judge only the CANDIDATE (lines starting "C1:", "C2:" and so on, numbered by answer).${run.talk ? ' ' + HEARD : ''} Use the case notes (they include the model solution) to see what the key insights, data and recommendation were.

${FAIR.SUM_RULES}

${FAIR.FAIR_RULES}

CHECK FIRST, THEN JUDGE
Fill in "checks" before anything else: one entry for each answer with a calculation, with the sum redone the candidate's own way. The interviewer can be wrong, so don't take its word, or its tone, for whether an answer was right. If it questioned, corrected or steered away from an answer that was right, put that in "interviewer_slips": n is the number of the answer that was right, and "what" says in one or two sentences what the interviewer got wrong and why the answer was right.

Return ONLY a JSON object with exactly these keys, in this order:
{"checks": [{"n": 1, "sum": "their sum redone their way", "right": true | false}], "interviewer_slips": [{"n": 1, "what": "…"}], "answer_notes": [{"n": 1, "note": "…"}], "scores": {"clarifying": n, "structuring": n, "analysis": n, "math": n or null, "insight": n or null, "synthesis": n, "communication": n}, "overall": n, "verdict": "Strong pass" | "Pass" | "Borderline" | "Needs work", "summary": "two sentences", "strengths": ["…"], "improvements": ["…"], "missed": ["…"], "model_approach": "…", "next_drill": "…"}
Rules: scores are integers 1-5 (1 absent or wrong, 2 weak, 3 adequate, 4 strong, 5 exceptional). Use null for math only if there was no quantitative part, and null for insight only in a pure guesstimate with no business discussion. overall is 1-10 with one decimal, consistent with the scores. strengths: 2-3 specific points that reference what they actually did. improvements: 2-3 specific, actionable fixes. missed: up to 4 key facts, branches or insights from the notes that the candidate never reached (an empty array if none). model_approach: 3-5 sentences on how the model solution in the notes cracks it. next_drill: one concrete practice suggestion. Check every figure and formula in these texts against the data before you write it. If the candidate stopped early, score only what you saw and say so in the summary. Judge against what the case data actually proves: if the candidate rightly challenged the data or the logic (for example, they noticed that something was the same in both periods, so it can't explain the change), credit it under analysis and insight, and never list a claim the data doesn't support as missed or repeat it in model_approach. They used ${run.hints} hint(s) that count and took about ${mins} minutes.
${NOTE_RULES}

CASE NOTES (${run.title})
<<<
${String(notes).slice(0, 20000)}
>>>

TRANSCRIPT (I = interviewer; C1, C2 … = the candidate's numbered answers)
<<<
${numberedTranscript(run.msgs).slice(0, 60000)}
>>>`;
}
// The same for the visitor's own Claude, in a chat: no JSON, and they can go on asking.
function secondPrompt(s) {
  return `You are a senior consulting interviewer. Give me a second opinion on my mock ${s.brief?.kind === 'guess' ? 'guesstimate' : 'case'} interview. I’m an MBA student preparing for placements. Be honest and specific, like a real first-round screen: 3 is adequate, 4 strong, 5 exceptional. In the text below I am the candidate.${s.spoke ? ' I spoke my answers, so read past the grammar and the odd misheard word.' : ''}

${FAIR.SUM_RULES}

${FAIR.FAIR_RULES}

First redo every sum of mine, my own way, and tell me in a line each whether it was right. If the interviewer questioned an answer that was right, say so.
Then give me:
- a score from 1 to 5 for clarifying, structuring, analysis, maths, insight, synthesis and communication, and an overall score out of 10
- two or three things I did well, with my own words
- two or three things to fix, and what I missed
- my weakest answer, rewritten the way a strong candidate would say it.
After that I may ask you about single answers.

THE CASE: ${s.caseTitle}. The interviewer’s notes, which I didn’t see during the interview:
<<<
${String(briefText(s.brief)).slice(0, 20000)}
>>>

THE INTERVIEW (I = interviewer; C1, C2 … = my numbered answers)
<<<
${numberedTranscript(s.transcript || []).slice(0, 60000)}
>>>`;
}
Own.asks.score = a => { const s = Store.sessions.find(x => x.id === a.dataset.id); return { full: s ? secondPrompt(s) : '', what: 'the whole interview' }; };
const secondHtml = s => !Own.on || s.mode !== 'case' || s.unscored || !s.brief || !s.transcript?.some(m => m.r === 'c') ? ''
  : `<div class="ownp second"><h2>A second opinion</h2><p>Your own Claude can mark this interview too. It gets the whole conversation and the case notes, and redoes every sum first.</p>${Own.link('score', 'Ask my Claude to mark it', 'btn small dark', ` data-id="${esc(s.id)}"`)}<p class="muted" data-own-say role="status"></p></div>`;
// For a session saved before answers had comments: ask for the comments alone.
function notesPrompt(s) {
  return `You are a senior consulting interviewer going back over a finished mock ${s.brief?.kind === 'guess' ? 'guesstimate' : 'case'} interview with an MBA candidate, answer by answer, so they can learn from the replay. Use the case notes (they include the model solution).

${FAIR.SUM_RULES}

${FAIR.FAIR_RULES}

Return ONLY a JSON object: {"answer_notes": [{"n": 1, "note": "…"}]}
${NOTE_RULES}

CASE NOTES (${s.caseTitle})
<<<
${String(briefText(s.brief)).slice(0, 20000)}
>>>

TRANSCRIPT (I = interviewer; C1, C2 … = the candidate's numbered answers)
<<<
${numberedTranscript(s.transcript || []).slice(0, 60000)}
>>>`;
}
const num = (v, lo, hi) => { const n = Number(v); return Number.isFinite(n) ? clamp(Math.round(n * 10) / 10, lo, hi) : null; };
const strs = (a, n) => Array.isArray(a) ? a.map(x => String(x ?? '').trim()).filter(Boolean).slice(0, n) : [];
// Scores a finished interview from its saved copy, so it works after a reload too. S.scoring holds the state per session.
// With again, a session that already has a score gets a new one; the old one stays until the new one is there.
async function scoreSession(id, again) {
  const s = Store.sessions.find(x => x.id === id); if (!s || (!s.unscored && !again) || S.scoring[id]?.busy) return;
  if (s.sim) { const own = simPart(s); if (own) { const { unscored, ...rest } = s; updateSession({ ...rest, ...own }); onDataChanged(); return; } }
  const ctl = new AbortController(), job = { busy: true, ctl };
  S.scoring[id] = job; onDataChanged();
  const fail = err => { if (S.scoring[id] !== job) return; S.scoring[id] = { err }; onDataChanged(); };
  if (AI.state === 'unknown') await AI.ready;
  if (!AI.fn) return fail(aiErrorText({ code: 'not_granted' }));
  const run = { mode: s.mode, kind: s.brief?.kind || 'case', topic: s.topic, title: s.caseTitle, hints: s.hints, startedAt: s.startedAt, endedAt: s.endedAt, msgs: s.transcript || [], talk: s.spoke?.n || 0 };
  const notes = briefText(s.brief); let out;
  try {
    out = await AI.fn.json(evalPrompt(run, notes), { cache: false, modelTier: 'default', signal: ctl.signal });
    out = await proofread(run, notes, out, ctl.signal);
  } catch (e) {
    if (e?.code === 'cancelled') { if (S.scoring[id] === job) delete S.scoring[id]; return; }
    if (AI_OFF.has(e?.code)) { AI.state = 'off'; renderAIBanner(); }
    return fail(aiErrorText(e));
  }
  if (S.scoring[id] !== job) return;
  const cur = Store.sessions.find(x => x.id === id); if (!cur) return;
  const next = applyScore(cur, out);
  if (next.overall == null) return fail('The scorecard came back incomplete. Try again.');
  delete S.scoring[id]; updateSession(next); onDataChanged();
}
// A scorecard can be wrong too, so it is read a second time before you see it. If that fails, the first version stands.
async function proofread(run, notes, out, signal) {
  if (run.mode === 'drill' || !out || typeof out !== 'object' || !out.scores) return out;
  try { return FAIR.patchScore(out, await AI.fn.json(FAIR.proofPrompt(run, notes, out, numberedTranscript(run.msgs)), { cache: false, modelTier: 'default', signal }), SKILLS.map(k => k.id)); }
  catch (e) { if (e?.code === 'cancelled') throw e; return out; }
}
// What the scorer returned, cleaned up. Used for a new record and for one that was saved before it was scored.
function scorePart(mode, out, msgs, offset = 0) {
  out = out && typeof out === 'object' ? out : {};
  const drill = mode === 'drill', scores = {};
  if (!drill) for (const k of SKILLS) { const v = out.scores?.[k.id]; scores[k.id] = v == null ? null : num(Math.round(Number(v)), 1, 5); }
  let overall = out.overall == null ? null : num(out.overall, 0, 10);
  if (overall == null && !drill) { const a = avg(Object.values(scores)); overall = a == null ? null : Math.round(a * 20) / 10; }
  return {
    scores: drill ? null : scores, overall,
    verdict: String(out.verdict || '').slice(0, 30), summary: String(out.summary || '').slice(0, 600),
    strengths: strs(out.strengths, 4), improvements: strs(out.improvements, 4), missed: strs(out.missed, 5),
    modelApproach: String(out.model_approach || '').slice(0, 1500), nextDrill: String(out.next_drill || '').slice(0, 400),
    drill: drill ? { correct: num(out.correct ?? 0, 0, 20), total: num(out.total ?? 6, 0, 20) } : null,
    answerNotes: drill ? [] : answerNotes(out.answer_notes, msgs, offset),
    slips: drill ? [] : answerNotes(sarr(out.interviewer_slips, 12).map(x => ({ n: x?.n, note: x?.what })), msgs, offset)
  };
}
// The scorecard of the built-in interviewer: it follows the rules in sim.js, so it is there at once.
function simPart(s) {
  try {
    const out = SIM.score({ gen: s.brief.gen, difficulty: s.brief.difficulty, sim: s.sim, hints: s.hints, spoke: s.spoke }, s.transcript);
    return out && { ...scorePart('case', { ...out, answer_notes: null }, []), answerNotes: out.notes };
  } catch { return null; }
}
function applyScore(s, out) { const { unscored, ...rest } = s; return { ...rest, ...scorePart(s.mode, out, s.transcript || []) }; }
function buildRecord(run, out) {
  const keepN = run.engine === 'sim' ? 200 : 80, from = Math.max(0, run.msgs.length - keepN), end = run.endedAt || Date.now();
  const msgs = run.msgs.slice(from).map(m => ({ r: m.r, t: String(m.t).slice(0, 2500), ...(m.ex ? { ex: m.ex } : {}), ...(m.bad ? { bad: 1 } : {}), ...(m.free ? { free: 1 } : {}) }));
  // The built-in interviewer remembers which message answered which question: keep that in step if early messages are cut.
  const sim = run.engine === 'sim' && run.sim ? JSON.parse(JSON.stringify(run.sim, (k, v) => ['at', 'treeAt', 'askAt'].includes(k) && Array.isArray(v) ? v.map(i => i - from).filter(i => i >= 0) : v)) : null;
  const strong = Object.fromEntries(Object.entries(run.engine === 'sim' ? {} : run.strong || {}).filter(([i]) => i >= from).map(([i, t]) => [i - from, t]));
  return {
    kind: 'session', v: 1, id: run.id, date: dayKey(run.startedAt), startedAt: run.startedAt, endedAt: end, durationSec: Math.round((end - run.startedAt) / 1000),
    mode: run.mode, topic: run.topic, caseId: run.caseId || '', caseTitle: run.title, caseSrc: run.src || '', difficulty: run.difficulty || '', firm: run.firm || '', hints: run.hints || 0, ...(run.early ? { early: 1 } : {}),
    brief: run.brief || null, scratch: String(run.scratch || '').slice(0, 4000), transcript: msgs, ...(sim ? { sim } : {}), ...(Object.keys(strong).length ? { strong } : {}), ...(run.spoke ? { spoke: run.spoke } : {}), ...scorePart(run.mode, out, run.msgs, from)
  };
}
function skillBaseline(beforeTs, excludeId) {
  const prev = Store.sessions.filter(s => s.scores && s.startedAt < beforeTs && s.id !== excludeId).slice(-10);
  const out = {}; for (const k of SKILLS) out[k.id] = avg(prev.map(s => s.scores[k.id])); return out;
}
function stripsHtml(scores, base, what = 'This session') {
  return SKILLS.map(k => {
    const v = scores?.[k.id], b = base?.[k.id];
    return `<div class="strip"><span>${esc(k.name)}</span><span class="bar">${v != null ? `<i style="width:${v * 20}%"></i>` : ''}${b != null ? `<u style="left:calc(${b * 20}% - 1px)" title="Your earlier average ${fmt1(b)}"></u>` : ''}</span><b>${v == null ? 'n/a' : fmt1(v)}</b></div>`;
  }).join('') + `<div class="legend"><span><i></i>${esc(what)}, out of 5</span>${SKILLS.some(k => base?.[k.id] != null) ? '<span><u></u>Your earlier average</span>' : ''}</div>`;
}
// A sprint counts right answers, so it gets a whole number; a case gets one decimal.
const scoreOf = s => s.overall == null ? '–' : s.drill && Number.isInteger(s.overall) ? String(s.overall) : fmt1(s.overall);
// Where the interviewer slipped, so that you don't learn from its mistakes.
function slipsHtml(rec) {
  const tx = rec.transcript || [], nth = new Map(answerIdx(tx).map((i, k) => [i, k + 1]));
  const list = (rec.slips || []).filter(x => nth.has(x.i)).map(x => `<li><b>Answer ${nth.get(x.i)}.</b> ${esc(x.note)}</li>`);
  if (!list.length && tx.some(m => m.bad)) list.push('<li>It questioned something you had right, and took it back.</li>');
  return list.length ? `<div class="slips"><h3>Where the interviewer was wrong</h3><ul>${list.join('')}</ul><p>None of this counts against you.</p></div>` : '';
}
function resultBody(rec, base) {
  const bad = /border|needs|weak|patchy|worth/i.test(rec.verdict || ''), drill = rec.mode === 'drill';
  const big = `<div class="big"><div class="n">${scoreOf(rec)}<small> out of 10</small></div>${rec.verdict ? `<div class="v">${esc(rec.verdict)}</div>` : ''}<div class="s">${esc(rec.summary || '')}</div></div>`;
  const right = drill
    ? `<div class="strips"><div class="card"><h3>Answered well</h3><div class="k">${rec.drill?.correct ?? '–'} of ${rec.drill?.total ?? 6}</div><p>Drills count towards your topic scores, not your skill scores.</p></div></div>`
    : `<div class="strips">${stripsHtml(rec.scores, base)}</div>`;
  const li = a => a && a.length ? '<ul>' + a.map(x => `<li>${esc(x)}</li>`).join('') + '</ul>' : '<p class="muted">Nothing noted.</p>';
  return `<div class="readout">${big}${right}</div>${slipsHtml(rec)}
  <div class="fbgrid fb"${bad ? ' data-low="1"' : ''}>
    <div><h3>What went well</h3>${li(rec.strengths)}</div>
    <div><h3>What to fix next time</h3>${li(rec.improvements)}</div>
    <div><h3>${drill ? 'What to revise' : rec.mode === 'play' ? 'What to take from this case' : 'What you missed'}</h3>${li(rec.missed)}</div>
    <div>${rec.modelApproach ? `<h3>How the model solution cracks it</h3><p>${esc(rec.modelApproach)}</p>` : ''}${rec.nextDrill ? `<h3>What to do next</h3><p>${esc(rec.nextDrill)}</p>` : ''}</div>
  </div>`;
}
// What the built-in interviewer listened for, question by question. If it missed something you said, tick it: the score follows your ticks.
function heardHtml(s) {
  if (!s.sim || !s.brief?.gen) return '';
  let list = []; try { list = SIM.heard({ gen: s.brief.gen, difficulty: s.brief.difficulty, sim: s.sim }); } catch { /* an old or broken record */ }
  if (!list.length) return '';
  return `<section class="heard"><h2>What the interviewer listened for</h2>
  <p>This score follows fixed rules. The ticks show what the interviewer heard. If you said something that it missed, tick it, and the score changes.</p>
  <div class="hgrid">${list.map(g => `<div><h3>${esc(g.ask)}</h3><ul>${g.items.map(x => `<li><button type="button" class="box" data-act="heard" data-k="${esc(x.id)}" data-id="${esc(s.id)}" aria-pressed="${!!x.ok}" aria-label="${esc(x.label)}"></button><span>${esc(x.label)}${x.free ? ' <small>You questioned this one, so it isn’t counted.</small>' : ''}</span></li>`).join('')}</ul></div>`).join('')}</div>
  <details class="tv"><summary>How the score is worked out</summary><ul class="rules">
    <li><b>Clarifying:</b> it starts at ${s.brief.kind === 'guess' ? 3 : 2} and goes up by one for each thing you asked about.</li>
    <li><b>Structuring:</b> how many of the areas that matter you named, and whether you needed a push.</li>
    <li><b>Analysis and insight:</b> how many of the points above you made on each question.</li>
    <li><b>Maths:</b> 5 if a sum was right straight away, 4 on the second go, 3 with a hint, and 1 to 2 if the interviewer had to show you.</li>
    <li><b>Synthesis:</b> how much of a strong closing yours had, with the answer first.</li>
    <li><b>Communication:</b> a clear order, a closing of a sensible length${s.spoke?.n ? ', your pace and your filler words' : ''}.</li>
    <li>Each hint costs a tenth of a point. A sum that you contested isn’t counted.</li>
    <li>If you finish early, the bars cover what you did, and the total counts the questions you didn’t reach as not answered.</li></ul></details></section>`;
}
// How you spoke, from the time and the words alone.
function spokeHtml(s) {
  const k = s.spoke; if (!k?.n || !(k.sec > 5)) return '';
  const pace = Math.round(k.words / k.sec * 60), every = k.fill ? Math.round(k.words / k.fill) : 0;
  const cell = (b, t, n) => `<div><b>${b}</b><span>${t}</span><small>${n}</small></div>`;
  return `<section class="spoke"><h2>How you spoke</h2><div class="cards3">
    ${cell(pace, 'words a minute', pace > 175 ? 'Fast. Slow down when you say a number.' : pace < 105 ? 'Slow, or with long pauses. Say your structure first, then you won’t have to search for words.' : 'Easy to follow. Between 105 and 175 is a good pace.')}
    ${cell(k.fill, 'filler words, at least', k.fill ? `One in every ${every} words. ${every < 25 ? 'Try a short silence instead of “like” or “basically”.' : 'That’s fine.'}` : 'None that your browser wrote down.')}
    ${cell(durLabel2(k.long), 'your longest answer', k.long > 120 ? 'Long. Stop after your main point and let the interviewer react.' : 'A good length. Few answers need more than two minutes.')}
  </div></section>`;
}
const durLabel2 = sec => sec < 60 ? `${Math.round(sec)} s` : `${Math.floor(sec / 60)} min ${Math.round(sec % 60)} s`;
// The kind of case it was, and where the schools' books have cases like it. Only after the interview: the name gives the twist away.
const slugOf = t => t.normalize('NFD').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
function kindHtml(s) {
  const k = s.mode === 'drill' || s.mode === 'play' ? null : patOf(s.brief); if (!k) return '';
  return `<section class="kind"><h2>What kind of case this was</h2><p><b>${esc(k.name)}.</b> ${esc(k.shape)}</p>
  <h3>Cases like it in the casebooks</h3><ul>${k.from.map(([n, y, t]) => `<li><a href="#school-${slugOf(n)}">${esc(n)}, ${esc(y)}</a><span>${esc(t)}</span></li>`).join('')}</ul>
  <p class="muted">Those cases belong to the clubs that wrote them. Yours follows the same logic, but the company, the story and the numbers were made up for you.</p>
  <button class="btn" type="button" data-act="more-kind" data-k="${esc(k.id)}" data-diff="${esc(s.difficulty)}">Another case of this kind</button></section>`;
}
const whenLabel = s => dayLabel(s.date) + ', ' + new Date(s.startedAt).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
const modeWord = s => (s.mode === 'drill' ? 'drill' : s.mode === 'buddy' ? 'with a friend' : s.mode === 'play' ? 'played case' : 'live interview') + (s.caseSrc === Own.BY ? ' in your own Claude' : '');
const metaOf = s => [TOPIC[s.topic]?.name, modeWord(s), s.difficulty, whenLabel(s), s.durationSec ? durLabel(s.durationSec) : '', s.hints ? plural(s.hints, 'hint') : ''].filter(Boolean).join(' · ');
const slidersHtml = () => `<div class="sliders" id="self-sliders">${SKILLS.map(k => `<label><span>${esc(k.name)}</span><input type="range" min="1" max="5" step="1" value="3" data-k="${k.id}" aria-label="${esc(k.name)}, 1 to 5"><b>3</b></label>`).join('')}</div>
  <label class="f" style="max-width:620px;margin-bottom:16px">Notes for next time<textarea id="self-notes" rows="3"></textarea></label>`;
// The scorecard page of one session: waiting, not scored, scoring yourself, or the full result. Every state has a Recap button.
function renderScore() {
  const box = $('#score'); if (!box) return;
  const crumb = '<div class="crumb"><a href="#progress">← Your progress</a></div>';
  if (!Store.loaded) { box.innerHTML = crumb + '<p class="loading">Loading your session…</p>'; return; }
  const s = Store.sessions.find(x => x.id === S.score);
  if (!s) { box.innerHTML = crumb + '<h1>Session not found</h1><p>It may have been deleted, or saved in another browser.</p><a class="btn primary" href="#progress">See your progress</a>'; return; }
  if (S.selfFor === s.id && $('#self-sliders')) return;   // don’t wipe a half-filled form
  const job = S.scoring[s.id];
  const recap = s.transcript?.length ? `<a class="btn ${s.unscored ? '' : 'primary'}" href="#recap-${esc(s.id)}">Recap: every question and your answer</a>` : '';
  let body;
  if (S.selfFor === s.id) body = `<h2>Score it yourself</h2><p>1 means it wasn’t there, 3 is good enough, 5 is excellent.</p>${slidersHtml()}<div class="row"><button class="btn primary" type="button" data-act="save-self">Save my scores</button><button class="btn ghost" type="button" data-act="self-cancel">Cancel</button></div>`;
  else if (s.unscored && job?.busy) body = `<div class="wait" role="status"><h2><span class="spin"></span>Writing your scorecard</h2><p>Claude is redoing your sums and comparing your answers with the model solution, then reads the scorecard once more. This usually takes a minute or two, and the result appears here by itself.</p></div><div class="row">${recap}</div>`;
  else if (s.unscored) body = `<div class="wait"><h2>No scorecard yet</h2><p>${job?.err ? esc(job.err) : 'This interview was saved before it was scored. Nothing is lost.'}</p></div><div class="row"><button class="btn primary" type="button" data-act="score-now" data-id="${esc(s.id)}">Score it now</button><button class="btn" type="button" data-act="self-score" data-id="${esc(s.id)}">Score it myself</button>${recap}</div>`;
  else body = resultBody(s, skillBaseline(s.startedAt, s.id)) + `<div class="row" style="margin-top:26px">${recap}${s.brief ? `<button class="btn" type="button" data-act="show-brief" data-id="${esc(s.id)}">See the model solution</button><button class="btn ghost" type="button" data-act="redo" data-id="${esc(s.id)}">Try this case again</button>` : ''}${againBtn(s)}</div>${rescoreHtml(s, job)}${Own.saidHtml(s)}${heardHtml(s)}${spokeHtml(s)}${secondHtml(s)}${kindHtml(s)}`;
  box.innerHTML = `${crumb}<h1>${esc(s.caseTitle)}</h1><p class="muted">${esc(metaOf(s))}</p>${Own.note(s.id)}${Versus.line(s.id)}${body}<p class="credit"><button class="link" type="button" data-act="del-session" data-id="${esc(s.id)}">Delete this session</button></p>`;
}
// A live interview can be scored again if a mark looks unfair. The old score stays until the new one is ready.
const rescoreHtml = (s, job) => s.mode !== 'case' || s.sim || !s.brief || !s.transcript?.length || AI.state !== 'ready' ? ''
  : job?.busy ? '<p class="rescore" role="status"><span class="spin"></span>Scoring it again. Every sum is redone first, so this takes a minute or two.</p>'
  : `<p class="rescore">${job?.err ? `<span class="no">${esc(job.err)}</span>` : 'Does a mark look unfair? Have it scored again, with every sum redone from scratch.'} <button class="link" type="button" data-act="score-again" data-id="${esc(s.id)}">${job?.err ? 'Try again' : 'Score it again'}</button></p>`;
const nextBtn = s => { const m = MOCK[s.caseId], x = m && nextCase(m, s.overall); return `${x ? `<a class="btn" href="#play-${esc(x.id)}">Next: ${esc(x.title)}</a>` : ''}<a class="btn ghost" href="#practice${m ? '-' + m.topic : ''}">${m ? `All ${topicWord(m.topic)}${m.topic === 'guesstimate' ? 's' : ' cases'}` : 'Another case'}</a>`; };
const againBtn = s => s.mode === 'play' ? `<a class="btn ghost" href="#play-${esc(s.caseId)}" data-act="play-again" data-id="${esc(s.caseId)}">Play it again</a>${nextBtn(s)}`
  : s.caseId === 'maths' ? '<a class="btn ghost" href="#maths">Another sprint</a>'
  : s.mode === 'drill' ? `<button class="btn ghost" type="button" data-act="drill-again" data-topic="${esc(s.topic)}">Another quiz</button>` : Own.on && s.caseSrc === Own.BY ? '<a class="btn ghost" href="#own-claude">Another interview</a>' : '<button class="btn ghost" type="button" data-act="back-setup">Another interview</button>';

/* ------------------------------ buddy / self-score ------------------------------ */
function showBuddy(run) {
  const b = run.brief;
  $('#practice-result').innerHTML = `<div class="crumb"><button class="link" type="button" data-act="back-setup">← Set up another</button></div><h1>${esc(b.title)}</h1><p class="lead">Your friend plays the interviewer with the notes below. Keep the notes away from whoever is solving, start talking, then score yourselves honestly.</p>
  <div class="mprompt"><b>Read this out</b>${esc(b.prompt)}</div>
  <div class="row"><span class="clock" id="buddy-clock" role="timer" aria-label="Time so far">00:00</span><details><summary class="btn small dark">Interviewer’s notes</summary><pre id="buddy-notes" class="rpad" style="margin-top:12px;font-family:var(--b);font-size:16px"></pre></details></div>
  <h2 style="margin-top:34px">Score the interview</h2><p>1 means it wasn’t there, 3 is good enough, 5 is excellent.</p>${slidersHtml()}
  <div class="row"><button class="btn primary" type="button" data-act="save-self">Save the scores</button><button class="btn ghost" type="button" data-act="back-setup">Cancel</button></div>`;
  $('#buddy-notes').textContent = briefText(b);
  clearInterval(S.clockTimer);
  S.clockTimer = setInterval(() => { const c = $('#buddy-clock'); if (c && S.run) c.textContent = mmss((Date.now() - S.run.startedAt) / 1000); }, 1000);
  renderPractice(); window.scrollTo(0, 0);
}
async function saveSelf() {
  const scores = {}; for (const i of $$('#self-sliders input')) scores[i.dataset.k] = Number(i.value);
  const note = ($('#self-notes')?.value || '').trim();
  const got = { scores, overall: avg(Object.values(scores)) * 2, verdict: 'Self-scored', summary: note ? 'Your note: ' + note : 'These are the scores you gave yourself.', improvements: note ? [note] : [] };
  if (S.selfFor) {
    const s = Store.sessions.find(x => x.id === S.selfFor); S.selfFor = null;
    if (s) { S.scoring[s.id]?.ctl?.abort(); delete S.scoring[s.id]; updateSession(applyScore({ ...s, mode: s.mode === 'drill' ? 'case' : s.mode }, got)); }
    $('#score').innerHTML = ''; onDataChanged(); return;
  }
  const run = S.run; if (!run) return;
  run.endedAt = Date.now(); clearInterval(S.clockTimer);
  const rec = buildRecord(run, got); S.run = null;
  await saveSession(rec); location.hash = '#score-' + rec.id;
}

/* ------------------------------ PROGRESS ------------------------------ */
function weightedSkills(sessions) {
  const sc = sessions.filter(s => s.scores).slice(-15).reverse(); const out = {};
  for (const k of SKILLS) {
    let num = 0, den = 0, n = 0;
    sc.forEach((s, i) => { const v = s.scores[k.id]; if (typeof v === 'number') { const w = Math.pow(0.85, i); num += v * w; den += w; n++; } });
    out[k.id] = n ? { v: num / den, n } : null;
  }
  return out;
}
function topicStats(sessions) {
  const out = {};
  for (const t of TOPICS.filter(t => t.id !== 'mixed')) {
    const ss = sessions.filter(s => s.topic === t.id && s.overall != null);
    out[t.id] = { n: ss.length, avg: avg(ss.slice(-5).map(s => s.overall)), last: ss.length ? ss[ss.length - 1].date : null };
  }
  return out;
}
function dayInsight(key) {
  const ss = Store.sessions.filter(s => s.date === key);
  const first = ss.length ? Math.min(...ss.map(s => s.startedAt)) : Date.now();
  const scored = ss.filter(s => s.scores);
  const today = {}; for (const k of SKILLS) today[k.id] = avg(scored.map(s => s.scores[k.id]));
  const base = skillBaseline(first);
  const deltas = SKILLS.map(k => ({ k, v: today[k.id], b: base[k.id], d: today[k.id] != null && base[k.id] != null ? today[k.id] - base[k.id] : null }));
  const have = deltas.filter(x => x.v != null);
  const improved = have.filter(x => x.d != null && x.d >= 0.3).sort((a, b) => b.d - a.d);
  const dropped = have.filter(x => x.d != null && x.d <= -0.3).sort((a, b) => a.d - b.d);
  const byScore = [...have].sort((a, b) => b.v - a.v || (b.d ?? 0) - (a.d ?? 0));
  const strength = byScore[0] || null, weakness = byScore.length > 1 ? byScore[byScore.length - 1] : null;
  const tiedTop = strength ? byScore.filter(x => x.v === strength.v).slice(0, 3) : [];
  const tiedLow = weakness ? byScore.filter(x => x.v === weakness.v && x !== strength).slice(-3) : [];
  const focus = dropped[0] || weakness;
  const latest = [...ss].sort((a, b) => b.startedAt - a.startedAt)[0];
  const nextStep = latest ? ((latest.improvements || [])[0] || latest.nextDrill || '') : '';
  return {
    ss, scored, today, base, improved, dropped, strength, weakness, focus, tiedTop, tiedLow, nextStep,
    avgOverall: avg(ss.map(s => s.overall)), minutes: Math.round(ss.reduce((a, s) => a + (s.durationSec || 0), 0) / 60),
    topics: [...new Set(ss.map(s => TOPIC[s.topic]?.name).filter(Boolean))]
  };
}
function recommendation() {
  if (!Store.loaded || !Store.sessions.length) return { text: 'First time? Start with an easy profitability case. It’s the type you’ll meet most often.', topic: 'profitability', mode: 'case', diff: 'Easy', cta: 'Start an easy case' };
  const ts = topicStats(Store.sessions);
  const untried = CASE_TOPICS.filter(t => !ts[t].n);
  const tried = CASE_TOPICS.filter(t => ts[t].n).sort((a, b) => ts[a].avg - ts[b].avg);
  const ws = weightedSkills(Store.sessions);
  const weakSkill = SKILLS.filter(k => ws[k.id]).sort((a, b) => ws[a.id].v - ws[b.id].v)[0];
  if (tried.length && ts[tried[0]].avg != null && ts[tried[0]].avg < 6) {
    const t = TOPIC[tried[0]];
    return { text: `${t.name} is your weakest topic, at ${fmt1(ts[t.id].avg)} out of 10 lately${weakSkill ? `, and ${weakSkill.name.toLowerCase()} is your weakest skill` : ''}.`, topic: t.id, mode: 'case', cta: 'Practise it' };
  }
  if (untried.length) { const t = TOPIC[untried[0]]; return { text: `You haven’t tried ${aCase(t.id)} yet.`, topic: t.id, mode: 'case', cta: 'Try one' }; }
  if (weakSkill) return { text: `Your weakest skill lately is ${weakSkill.name.toLowerCase()}, at ${fmt1(ws[weakSkill.id].v)} out of 5. Do a mixed case and concentrate on that.`, topic: 'mixed', mode: 'case', cta: 'Start a mixed case' };
  return null;
}
// The matches against yourself (versus.js) come first, then your strong and weak spots and your topics.
function renderProgress() {
  const box = $('#prog'); if (!box) return;
  if (!Store.loaded || Account.first()) { box.innerHTML = '<h1>You versus you</h1><p class="loading">Getting your progress…</p>'; return; }
  const some = Store.sessions.length > 0;
  const data = `<h2 style="margin-top:44px">Your data</h2><p style="max-width:44em">Moving to another copy of CaseKraft, or coming from the earlier case prep page? Copy your data there and paste it here.</p><div class="row"><button class="btn ghost" type="button" data-act="open-paste">Paste my data</button>${some ? '<button class="btn ghost" type="button" data-act="copy-data">Copy all my data</button>' : ''}</div>`;
  if (!some) {
    box.innerHTML = `<h1>You versus you</h1>${Account.nudge()}<div class="empty"><h2>No matches yet</h2><p>Play a case, do a live interview or finish a maths sprint. Each one earns points: for good answers above all, and for a harder case and a quicker finish. From the second one on, you play against your last.</p><div class="row"><a class="btn primary" href="#practice">Choose a case</a><a class="btn ghost" href="#maths">Do a maths sprint</a></div></div>${data}`;
    return;
  }
  const key = Store.sessions.reduce((a, s) => s.date > a ? s.date : a, ''), day = key === dayKey() ? 'today' : key === dayKey(Date.now() - 864e5) ? 'yesterday' : 'that day', note = Store.notes[key];
  const ws = weightedSkills(Store.sessions), ts = topicStats(Store.sessions);
  const bySkill = SKILLS.filter(k => ws[k.id]).sort((a, b) => ws[b.id].v - ws[a.id].v), best = bySkill[0], worst = bySkill.length > 1 ? bySkill[bySkill.length - 1] : null;
  const tried = TOPICS.filter(t => t.id !== 'mixed' && ts[t.id].n).sort((a, b) => ts[b.id].avg - ts[a.id].avg), topT = tried[0], lowT = tried.length > 1 ? tried[tried.length - 1] : null;
  const card = (h, k, p, red) => `<div class="card${red ? ' red' : ''}"><h3>${h}</h3><div class="k">${k}</div><p>${p}</p></div>`;
  box.innerHTML = `${Versus.page()}
  ${note || AI.state === 'ready' || Own.on ? `<h2 style="margin-top:44px">Coach’s note</h2>${note ? `<div class="coach"><b>For ${esc(dayLabel(key).replace(/^(Today|Yesterday)$/, x => x.toLowerCase()))}</b>\n${esc(note)}</div>` : ''}${AI.state === 'ready' ? `<button class="btn small ${note ? 'ghost' : 'dark'}" type="button" data-act="coach" data-day="${esc(key)}">${note ? 'Rewrite the coach’s note' : 'Write a coach’s note for ' + day}</button>` : Own.on ? `<div class="ownp"><p style="max-width:44em">Your own Claude can read your latest results, say what got better, and tell you what to work on next.</p>${Own.link('coach', 'Ask my Claude for a coach’s note', 'btn small dark', ` data-day="${esc(key)}"`)}<p class="muted" data-own-say role="status"></p></div>` : ''}` : ''}
  <h2 style="margin-top:44px">Your strong and weak spots</h2><p class="cap">From your recent sessions. The latest count most.</p>
  <div class="cards">
    ${card('Strongest skill', best ? esc(best.name) : '–', best ? fmt1(ws[best.id].v) + ' out of 5' : 'Needs scored interviews')}
    ${card('Weakest skill', worst ? esc(worst.name) : '–', worst ? `${fmt1(ws[worst.id].v)} out of 5. <a href="#lesson-${esc(worst.lesson)}">Go over it</a>` : 'Needs scored interviews', 1)}
    ${card('Strongest topic', topT ? esc(topT.name) : '–', topT ? `${fmt1(ts[topT.id].avg)} out of 10` : 'Finish a few sessions first')}
    ${card('Weakest topic', lowT ? esc(lowT.name) : '–', lowT ? `${fmt1(ts[lowT.id].avg)} out of 10. <a href="#lesson-${esc(lowT.lesson)}">Go over it</a>` : 'Try a second topic to compare', 1)}
  </div>
  <h2 style="margin-top:36px">By topic</h2>
  <div class="scroll" tabindex="0" role="region" aria-label="Scores by topic"><table class="log"><tr><th>Topic</th><th>Sessions</th><th>Recent average</th><th>Last practised</th><th><span class="sr">Action</span></th></tr>${TOPICS.filter(t => t.id !== 'mixed').map(t => `<tr><td>${esc(t.name)}</td><td class="num">${ts[t.id].n}</td><td class="num">${ts[t.id].n ? fmt1(ts[t.id].avg) : '–'}</td><td>${ts[t.id].last ? esc(dayLabel(ts[t.id].last)) : '<span class="muted">Not yet</span>'}</td><td><button class="btn small ghost" type="button" data-act="practise-topic" data-topic="${t.id}" aria-label="Practise ${esc(t.name)}">Practise</button></td></tr>`).join('')}</table></div>
  ${data}`;
  Versus.drawn();
}
function coachPrompt(day) {
  const di = dayInsight(day);
  const ws = weightedSkills(Store.sessions.filter(s => s.date <= day));
  const lines = di.ss.map(s => `- ${TOPIC[s.topic]?.name} ${s.mode}: "${s.caseTitle}" scored ${fmt1(s.overall)}/10 (${s.verdict}). Skills: ${s.scores ? SKILLS.map(k => k.name + ' ' + (s.scores[k.id] ?? 'n/a')).join(', ') : 'drill'}. Fix: ${(s.improvements || []).join(' | ')}. Missed: ${(s.missed || []).join(' | ')}`).join('\n');
  return `You are a case-interview coach for an MBA student preparing for consulting placements. Write a short coaching note (at most 120 words, plain text, no headings, second person) for ${day === dayKey() ? 'today' : 'this day'}: what improved compared with earlier days, the single most important thing to fix next, and a concrete plan for the next practice session (which case type or drill, and what to focus on).

THIS DAY'S SESSIONS
${lines}

SKILL AVERAGES BEFORE THIS DAY (out of 5): ${SKILLS.map(k => k.name + ' ' + fmt1(di.base[k.id])).join(', ')}
RECENT WEIGHTED SKILL AVERAGES: ${SKILLS.map(k => k.name + ' ' + fmt1(ws[k.id]?.v)).join(', ')}`;
}
Own.asks.coach = a => ({ full: coachPrompt(a.dataset.day), what: 'the list of your results' });
async function writeCoachNote(day, btn) {
  if (!AI.fn) return;
  const prompt = coachPrompt(day);
  btn.disabled = true; btn.textContent = 'Writing…';
  try {
    const { text } = await AI.fn(prompt, { cache: false, modelTier: 'default' });
    await saveNote(day, text.trim());
  } catch (e) {
    btn.textContent = aiErrorText(e); return;
  }
  renderProgress();
}
function showBrief(id) {
  const b = Store.sessions.find(x => x.id === id)?.brief; if (!b) return;
  openDlg(`<div class="row" style="justify-content:space-between;flex-wrap:nowrap;align-items:flex-start"><h2 style="margin:0">${esc(b.title)}</h2><button class="btn small ghost" type="button" data-act="close-dlg">Close</button></div><p class="muted" style="margin:8px 0 0">The interviewer’s notes and the model solution, written for this interview.</p><pre id="case-text" tabindex="0"></pre>`);
  $('#case-text').textContent = briefText(b);
}

/* ------------------------------ RECAP ------------------------------ */
// A finished session replayed in order: the case, every question with your answer to it (and the coach's comment on it),
// any notes you made in an older version, then the feedback.
function renderRecap() {
  const box = $('#recap'); if (!box) return;
  const back = '<div class="crumb"><a href="#progress">← Your progress</a></div>';
  if (!Store.loaded) { box.innerHTML = back + '<p class="loading">Loading your session…</p>'; return; }
  const s = Store.sessions.find(x => x.id === S.recap);
  if (!s) { box.innerHTML = back + '<h1>Session not found</h1><p>It may have been deleted, or saved in another browser.</p><a class="btn primary" href="#progress">See your progress</a>'; return; }
  const drill = s.mode === 'drill', play = s.mode === 'play', tx = s.transcript || [], b = s.brief, mock = play ? MOCK[s.caseId] : null;
  const noteAt = new Map((s.answerNotes || []).map(x => [x.i, x])), slipAt = new Map((s.slips || []).map(x => [x.i, x]));
  // The tables of a written case come with its text.
  let table = x => mock?.exhibits?.[x] ? exhibitHtml(mock.exhibits[x]) : '';
  if (mock && !mock.flow && tx.some(m => m.x)) {
    table = x => x ? `<p class="muted small">${S.noText === s.id ? 'The table that belongs here didn’t load. Open this recap again to see it.' : 'Loading the table…'}</p>` : '';
    if (S.noText !== s.id) window.CK_TEXT(mock.topic).catch(() => { S.noText = s.id; }).then(() => { if (S.view === 'recap' && S.recap === s.id) renderRecap(); });
  }
  let n = 0;
  const lines = tx.map((m, i) => {
    if (m.r === 'i') return `<div class="msg i"><span class="who">${drill ? 'Question' : 'Interviewer'}</span><span>${esc(m.t)}</span></div>${table(m.x) || (m.ex ? exhibitHtml(m.ex) : '')}${m.bad ? '<div class="mnote inote"><b>The interviewer was wrong here</b>You had it right, so this doesn’t count against you.</div>' : ''}`;
    const ask = isAsk(m.t), note = noteAt.get(i), slip = slipAt.get(i);
    return `<div class="msg c${ask ? ' ask' : ''}"><span class="who">${m.t === HINT_MSG ? 'You asked for a hint' + (m.free ? ', which doesn’t count' : '') : ask ? 'You asked for a second look' : 'Your answer ' + (++n) + (m.ok === 1 ? ', number right' : m.ok === 0 ? ', number off' : '')}</span><span>${esc(m.t)}</span></div>${slip ? `<div class="mnote rnote"><b>The interviewer got this one wrong</b>${esc(slip.note)}</div>` : ''}${noteHtml(s, note, i)}`;
  }).join('');
  // Interviews scored before comments existed, or scored by hand, can get them now.
  const job = S.notesJob?.id === s.id ? S.notesJob : null, scoring = S.scoring[s.id]?.busy;
  const bar = s.unscored ? `<div class="banner" role="status"><span>${scoring ? 'Your scorecard is being written. The coach’s comments will appear under your answers when it’s ready.' : 'This interview has no scorecard yet, so there are no coach’s comments.'}</span><a class="btn small primary" href="#score-${esc(s.id)}">See my scorecard</a></div>`
    : !drill && b && n && !noteAt.size ? `<div class="banner" id="notes-bar">${job?.busy ? '<span>Writing a comment on each of your answers. This usually takes 10 to 40 seconds.</span>' : `<span>${job?.err ? esc(job.err) : 'Get a short coach’s comment under each answer.'}</span><button class="btn small primary" type="button" data-act="add-notes" data-id="${esc(s.id)}">${job?.err ? 'Try again' : 'Add comments'}</button>`}</div>` : '';
  box.innerHTML = `${back}<h1>Recap: ${esc(s.caseTitle)}</h1><p class="muted">${esc(metaOf(s))}</p>
  ${s.unscored ? '' : `<div class="rmeta"><span class="rscore">${scoreOf(s)}<small> out of 10</small></span>${s.verdict ? `<b>${esc(s.verdict)}</b>` : ''}</div>${s.summary ? `<p class="rsum">${esc(s.summary)}</p>` : ''}`}
  ${b?.prompt && !play ? `<div class="mprompt"><b>${b.kind === 'guess' ? 'The question' : 'The case'}</b>${esc(b.prompt)}</div>` : ''}
  <h2 style="margin-top:26px">${drill ? 'Question by question' : 'The interview'}</h2>${bar}
  ${tx.length ? `<div class="tx" role="group" aria-label="Transcript">${lines}</div>` : '<p class="muted">No transcript was saved for this session.</p>'}
  ${s.scratch ? `<h2>Your notes</h2><div class="rpad">${esc(s.scratch)}</div>` : ''}
  <div class="row"><a class="btn primary" href="#score-${esc(s.id)}">${s.unscored ? 'See my scorecard' : 'Scorecard and detailed result'}</a>${b ? `<button class="btn" type="button" data-act="show-brief" data-id="${esc(s.id)}">See the model solution</button><button class="btn ghost" type="button" data-act="redo" data-id="${esc(s.id)}">Try this case again</button>` : ''}${againBtn(s)}</div>`;
}
// Under each of your answers: the coach's comment, and how a strong candidate answers, to read and to hear.
function noteHtml(s, note, i) {
  const block = (t, more = '') => `<div class="mnote rnote strong"><b>A strong answer</b><span class="say1">${esc(t)}</span>${HEAR}${more}</div>`;
  if (s.mode === 'play') { if (!note) return ''; const [t, ...coach] = note.note.split('\n\nCoach: '); return block(t, coach.map(x => `<span class="coach">Coach: ${esc(x)}</span>`).join('')); }
  // The built-in scorecard ends its comment with the strong answer. That gets its own box, and a sum already has its working in the comment.
  const own = strongText(s, i), said = note ? note.note.replace(/\s*A strong answer: “[\s\S]*”$/, '') : '', sum = own && said.includes(own);
  return (said ? `<div class="mnote rnote"><b>${esc(s.noteLabel || 'Coach’s comment')}</b>${esc(said)}</div>` : '')
    + (own && !sum ? block(own) : !own && canAskStrong(s, s.transcript || [], i, true) && s.brief ? `<button class="btn small ghost strongb" type="button" data-act="strong-recap" data-id="${esc(s.id)}" data-i="${i}">See a strong answer</button>` : '');
}
async function recapStrong(b) {
  const id = b.dataset.id, i = Number(b.dataset.i), s = Store.sessions.find(x => x.id === id); if (!s || b.disabled) return;
  b.disabled = true; b.textContent = 'Writing a strong answer…'; let t;
  try { t = await writeStrong(s, s.transcript, i); } catch (e) { if (AI_OFF.has(e?.code)) { AI.state = 'off'; renderAIBanner(); } b.disabled = false; b.textContent = 'That didn’t work. Try again'; return; }
  const cur = Store.sessions.find(x => x.id === id); if (cur) updateSession({ ...cur, strong: { ...cur.strong, [i]: t } });
  if (b.isConnected) { const el = document.createElement('div'); el.innerHTML = `<div class="mnote rnote strong"><b>A strong answer</b><span class="say1">${esc(t)}</span>${HEAR}</div>`; const m = el.firstElementChild; b.replaceWith(m); $('.hearb', m)?.focus({ preventScroll: true }); }
}
async function addNotes(id) {
  const s = Store.sessions.find(x => x.id === id); if (!s || S.notesJob?.busy) return;
  if (!(await aiReady())) return;
  S.notesJob = { id, busy: true }; if (S.view === 'recap') renderRecap();
  let out;
  try { out = await AI.fn.json(notesPrompt(s), { cache: false, modelTier: 'default' }); }
  catch (e) {
    if (AI_OFF.has(e?.code)) { AI.state = 'off'; renderAIBanner(); }
    S.notesJob = { id, err: aiErrorText(e) }; if (S.view === 'recap') renderRecap(); return;
  }
  const notes = answerNotes(out?.answer_notes, s.transcript || [], 0);
  const cur = Store.sessions.find(x => x.id === id);
  S.notesJob = notes.length ? null : { id, err: 'No comments came back this time.' };
  if (notes.length && cur) updateSession({ ...cur, answerNotes: notes });
  if (S.view === 'recap') renderRecap();
}
// Replace a saved session (here: to add comments), in this browser and in the account copy.
function updateSession(rec) {
  Store.sessions = Store.sessions.map(s => s.id === rec.id ? rec : s);
  LS.set('cpd.sessions', Store.sessions);
  remoteWrite(() => Store.col.doc(rec.id).set(rec));
}
// Everything the doubt chat may know about the page you are on. Nothing here gives away an answer you haven’t reached yet.
function pageContext() {
  const v = S.view, cut = (t, n = 9000) => String(t || '').slice(0, n);
  if (v === 'learn' && LESSON[S.lesson]) { const l = LESSON[S.lesson]; return { title: l.title, text: `The lesson “${l.title}” (module: ${l.mod.title}):\n${cut(stripHtml(l.html))}`, ask: ['Explain this in simpler words', 'Give me an example with numbers', 'How would an interviewer test this?'] }; }
  if (v === 'mock') { const m = MOCK[location.hash.slice(6)]; if (m?.flow) return { title: m.title, text: `A written example case, which the student is reading in full.\nPROMPT: ${m.prompt}\n${Object.values(m.exhibits || {}).map(exhibitText).join('\n')}\n${cut(m.flow.map(([w, t]) => (w === 'i' ? 'Interviewer: ' : w === 'c' ? 'Candidate: ' : 'Coach’s note: ') + t).join('\n'), 11000)}`, ask: ['Why is this a strong structure?', 'Go through the maths step by step', 'What else could the candidate have said?'] }; }
  const sid = v === 'score' ? S.score : v === 'recap' ? S.recap : v === 'practice' && S.run?.status === 'ended' ? S.run.id : '';
  const s = sid && Store.sessions.find(x => x.id === sid);
  const nth = new Map(answerIdx(s?.transcript || []).map((i, k) => [i, `Answer ${k + 1}: `]));
  if (s) return { title: (v === 'recap' ? 'Recap: ' : 'Scorecard: ') + s.caseTitle, text: `The student’s own finished session “${s.caseTitle}” (${modeWord(s)}, ${s.unscored ? 'not scored yet' : scoreOf(s) + ' out of 10'}).\n${s.scores ? 'Skills out of 5: ' + SKILLS.map(k => k.name + ' ' + (s.scores[k.id] == null ? 'n/a' : fmt1(s.scores[k.id]))).join(', ') + '\n' : ''}${s.improvements?.length ? 'To fix: ' + s.improvements.join(' | ') + '\n' : ''}${s.missed?.length ? 'Missed: ' + s.missed.join(' | ') + '\n' : ''}${s.slips?.length ? 'Where the interviewer was wrong and the student was right: ' + s.slips.map(x => (nth.get(x.i) || '') + x.note).join(' | ') + '\n' : ''}${s.brief ? 'NOTES AND MODEL SOLUTION:\n' + cut(briefText(s.brief), 6000) + '\n' : ''}${s.said ? 'WHAT THE INTERVIEWER WROTE AT THE END:\n' + cut(s.said, 6000) + '\n' : ''}TRANSCRIPT (I is the interviewer, C1, C2 and so on are the student’s answers):\n${cut(numberedTranscript(s.transcript || []), 40000)}${s.answerNotes?.length ? '\n' + (s.noteLabel || 'Coach’s comment').toUpperCase() + 'S:\n' + cut(s.answerNotes.map(x => '- ' + (nth.get(x.i) || '') + x.note).join('\n'), 9000) : ''}`, ask: ['What should I fix first?', 'Show me a better opening for this case', 'Give me one exercise for my weakest skill'] };
  return Views.context(v) || { title: 'CaseKraft', text: '', ask: ['I have two weeks. Where do I start?', 'What does MECE mean? Give me an example', 'How are McKinsey interviews different?'] };
}
const exhibitText = x => `${x.title}\n${[x.head, ...x.rows].map(r => r.join(' | ')).join('\n')}${x.note ? '\n' + x.note : ''}`;

// A session from another copy of the site is only taken over in the shape it should have.
const cleanTable = x => x && Array.isArray(x.head) && Array.isArray(x.rows) ? { title: sstr(x.title, 140), head: x.head.slice(0, 8).map(c => sstr(c, 60)), rows: x.rows.slice(0, 14).filter(Array.isArray).map(r => r.slice(0, 8).map(c => sstr(c, 90))), ...(x.note ? { note: sstr(x.note, 300) } : {}) } : null;
const whole = (v, hi = 999) => Number.isInteger(v) && v >= 0 && v <= hi, wholes = (a, n) => Array.isArray(a) ? a.slice(0, n).filter(v => whole(v)) : [];
function cleanSim(x) {
  if (!x || typeof x !== 'object' || !Array.isArray(x.log)) return null;
  const flag = v => v ? 1 : 0, numOr = (v, d) => Number.isFinite(v) ? v : d;
  return {
    v: 1, style: x.style === 'interviewer' ? 'interviewer' : 'candidate', ph: 'done', i: numOr(x.i, 0), r: 1, last: '', got: sarr(x.got, 12).filter(t => /^[a-z]{1,8}\d{0,2}$/.test(t)), n: numOr(x.n, 0), tree: sarr(x.tree, 8).map(flag), ...(Array.isArray(x.treeAt) ? { treeAt: wholes(x.treeAt, 9) } : {}), ...(Array.isArray(x.askAt) ? { askAt: wholes(x.askAt, 1) } : {}),
    sign: flag(x.sign), pushed: flag(x.pushed), dead: numOr(x.dead, 0), recap: flag(x.recap), est: Number.isFinite(x.est) ? x.est : null,
    log: x.log.slice(0, 14).map((l, i) => l && typeof l === 'object' ? { i, pts: sarr(l.pts, 12).map(flag), miss: numOr(l.miss, 0), hint: numOr(l.hint, 0), at: wholes(l.at, 40), ...(/^(?:first|second|close|hint|told|skip|free|part)$/.test(l.res) ? { res: l.res } : {}), ...(l.push ? { push: 1 } : {}), ...(Number.isFinite(l.words) ? { words: l.words, lead: flag(l.lead) } : {}), ...(Number.isFinite(l.mine) ? { mine: l.mine } : {}) } : null)
  };
}
// Bring sessions over from another copy of the site (or the earlier dashboard): the text that “Copy all my data” makes.
const cleanSession = x => {
  if (!x || typeof x !== 'object' || typeof x.id !== 'string' || !/^[a-z0-9]{6,40}$/i.test(x.id) || !Number.isFinite(x.startedAt)) return null;
  const str = (v, n) => typeof v === 'string' ? v.slice(0, n) : '', list = (v, n, k) => Array.isArray(v) ? v.slice(0, n).map(t => str(t, k)).filter(Boolean) : [];
  const made = typeof x.brief?.gen === 'string' ? GEN.write(x.brief.gen, str(x.brief.difficulty, 20)) : null, sim = made ? cleanSim(x.sim) : null;
  const scores = x.scores && typeof x.scores === 'object' ? Object.fromEntries(SKILLS.map(k => [k.id, typeof x.scores[k.id] === 'number' ? clamp(x.scores[k.id], 1, 5) : null])) : null;
  return {
    kind: 'session', v: 1, id: x.id, date: dayKey(x.startedAt), startedAt: x.startedAt, endedAt: Number(x.endedAt) || x.startedAt, durationSec: clamp(Number(x.durationSec) || 0, 0, 86400),
    mode: ['case', 'drill', 'buddy', 'play'].includes(x.mode) ? x.mode : 'case', topic: TOPIC[x.topic] ? x.topic : 'mixed', caseId: str(x.caseId, 40), caseTitle: str(x.caseTitle, 120) || 'Imported session', caseSrc: str(x.caseSrc, 80), difficulty: str(x.difficulty, 20), firm: str(x.firm, 40), hints: clamp(Number(x.hints) || 0, 0, 99), ...(x.early ? { early: 1 } : {}), ...(x.extraSec > 0 ? { extraSec: clamp(Math.round(x.extraSec), 0, 86400) } : {}),
    scores, overall: typeof x.overall === 'number' ? clamp(x.overall, 0, 10) : null, verdict: str(x.verdict, 30), summary: str(x.summary, 600), strengths: list(x.strengths, 4, 600), improvements: list(x.improvements, 4, 600), missed: list(x.missed, 5, 600), modelApproach: str(x.modelApproach, 1500), nextDrill: str(x.nextDrill, 400),
    drill: x.drill ? { correct: Number(x.drill.correct) || 0, total: Number(x.drill.total) || 0 } : null, brief: made ? GEN.brief(made, str(x.brief.difficulty, 20), str(x.brief.style, 20)) : x.brief && typeof x.brief === 'object' ? { ...normBrief({ ...x.brief, answer_logic: x.brief.answerLogic }, { topic: TOPIC[x.brief.topic] ? x.brief.topic : 'mixed', kind: x.brief.kind === 'guess' ? 'guess' : 'case', difficulty: str(x.brief.difficulty, 20), style: str(x.brief.style, 20), industry: str(x.brief.industry, 60), pat: patOf(x.brief) }) } : null,
    ...(sim ? { sim } : {}), ...(x.strong && typeof x.strong === 'object' ? { strong: Object.fromEntries(Object.entries(x.strong).filter(([i, t]) => /^\d{1,3}$/.test(i) && typeof t === 'string').slice(0, 80).map(([i, t]) => [i, t.slice(0, 1500)])) } : {}), ...(x.spoke && ['n', 'sec', 'words', 'fill', 'long'].every(k => Number.isFinite(x.spoke[k])) ? { spoke: Object.fromEntries(['n', 'sec', 'words', 'fill', 'long'].map(k => [k, clamp(x.spoke[k], 0, 1e5)])) } : {}),
    scratch: str(x.scratch, 4000), ...(x.said ? { said: str(x.said, 6000) } : {}), transcript: Array.isArray(x.transcript) ? x.transcript.slice(sim ? -200 : -80).map(m => ({ r: m?.r === 'i' ? 'i' : 'c', t: str(m?.t, 2500), ...(m?.ex && cleanTable(m.ex) ? { ex: cleanTable(m.ex) } : {}), ...(typeof m?.x === 'string' ? { x: m.x.slice(0, 10) } : {}), ...(m?.ok === 0 || m?.ok === 1 ? { ok: m.ok } : {}), ...(m?.bad ? { bad: 1 } : {}), ...(m?.free ? { free: 1 } : {}) })) : [],
    slips: Array.isArray(x.slips) ? x.slips.slice(0, 12).map(a => ({ i: Number(a?.i) || 0, note: str(a?.note, 600) })).filter(a => a.note) : [],
    answerNotes: Array.isArray(x.answerNotes) ? x.answerNotes.slice(0, 80).map(a => ({ i: Number(a?.i) || 0, note: str(a?.note, 1500) })).filter(a => a.note) : [], ...(x.noteLabel ? { noteLabel: str(x.noteLabel, 40) } : {}), ...(x.unscored ? { unscored: true } : {})
  };
};
const cleanChat = c => typeof c?.id === 'string' && /^[a-z0-9]{6,40}$/i.test(c.id) && Number.isFinite(c.at) && Array.isArray(c.msgs) ? {
  id: c.id, at: c.at, msgs: c.msgs.slice(-80).map(m => ({ r: ['u', 'a', 'e'].includes(m?.r) ? m.r : 'n', t: String(m?.t ?? '').slice(0, 6000), ...(typeof m?.q === 'string' ? { q: m.q.slice(0, 600) } : {}), ...(typeof m?.p === 'string' ? { p: m.p.slice(0, 120) } : {}) }))
} : null;
// Ticks from the plan, the drills and the quick checks. What is already here wins.
function pasteTicks(d) {
  let n = 0;
  for (const k of ['plan', 'done', 'quiz']) {
    const far = d?.[k] && typeof d[k] === 'object' && !Array.isArray(d[k]) ? d[k] : {}, near = LS.get('ck.' + k, {});
    const add = Object.entries(far).slice(0, 1500).filter(([id, v]) => /^[a-z0-9:.-]{1,80}$/i.test(id) && !(id in near) && (k === 'quiz' ? v && typeof v === 'object' : Number.isFinite(v)))
      .map(([id, v]) => [id, k === 'quiz' ? Object.fromEntries(Object.entries(v).filter(([q, x]) => /^[0-9]$/.test(q) && [0, 1, 2].includes(x))) : v]);
    if (add.length) { LS.set('ck.' + k, { ...Object.fromEntries(add), ...near }); n += add.length; }
  }
  return n;
}
function openPaste() {
  openDlg('<h2>Bring your data here</h2><p>On the other page, open Progress and press “Copy all my data”. Then paste it below. Sessions you already have stay as they are.</p><textarea id="paste-area" rows="8" aria-label="Your copied data"></textarea><p id="paste-msg" class="no" role="status" style="min-height:1.6em;margin:8px 0 0"></p><div class="row"><button class="btn primary" type="button" data-act="paste-go">Add it</button><button class="btn ghost" type="button" data-act="close-dlg">Cancel</button></div>');
  $('#paste-area').focus();
}
function pasteData() {
  const text = $('#paste-area').value; let d; try { d = JSON.parse(text); } catch { d = null; }
  if (!d && Own.on && Own.take(text)) return;   // a scorecard from the visitor's own Claude
  const list = (Array.isArray(d?.sessions) ? d.sessions : []).map(x => { try { return cleanSession(x); } catch { return null; } }).filter(Boolean), have = new Set(Store.sessions.map(s => s.id)), add = list.filter(s => !have.has(s.id));
  const learned = (Array.isArray(d?.learned) ? d.learned : []).filter(id => LESSON[id]);
  const ticks = pasteTicks(d), chats = (Array.isArray(d?.chats) ? d.chats : []).slice(-60).map(cleanChat).filter(Boolean);
  if (!list.length && !learned.length && !ticks && !chats.length) { $('#paste-msg').textContent = 'That doesn’t look like copied data. Copy it again and paste all of it.'; return; }
  Store.sessions = [...Store.sessions, ...add].sort((a, b) => a.startedAt - b.startedAt); LS.set('cpd.sessions', Store.sessions);
  LS.set('cpd.deleted', LS.get('cpd.deleted', []).filter(id => !add.some(s => s.id === id)));
  for (const [k, v] of Object.entries(d.notes && typeof d.notes === 'object' ? d.notes : {})) if (/^\d{4}-\d\d-\d\d$/.test(k) && typeof v === 'string' && !Store.notes[k]) saveNote(k, v.slice(0, 2000));
  if (learned.length) { const s = new Set([...Store.learned, ...learned]); Store.learned = s; LS.set('cpd.learned', [...s]); }
  if (learned.length || ticks) savePrefs(allTicks());
  if (chats.length) { Chat.merge(chats); if (Account.me) Account.put(chats.map(c => 'chat-' + c.id)); }
  pushMissing(have); onDataChanged();
  openDlg(`<h2>Done</h2><p>${plural(add.length, 'session')} added${learned.length ? ' and ' + plural(learned.length, 'lesson') + ' ticked off' : ''}${ticks ? ', with your ticks from the plan and the drills' : ''}.</p><button class="btn primary" type="button" data-act="close-dlg">See my progress</button>`);
}

/* ------------------------------ dialog ------------------------------ */
let lastFocus = null;
const DLG_REST = ['claude-header', 'main', '.foot', '#ask-open', '#ask'];   // out of reach while a dialog is open
function openDlg(html) {
  if ($('#dlg').classList.contains('hide')) lastFocus = document.activeElement;
  $('#dlg-box').innerHTML = html; $('#dlg').classList.remove('hide');
  for (const s of DLG_REST) $(s).inert = true;
  $('#dlg-box button, #dlg-box a, #dlg-box input')?.focus();
}
function closeDlg() {
  if ($('#dlg').classList.contains('hide')) return;
  $('#dlg').classList.add('hide'); $('#dlg-box').innerHTML = '';
  for (const s of DLG_REST) $(s).inert = false;
  lastFocus?.focus?.({ preventScroll: true });
}
// Escape or a change of page: a question counts as answered with no. False if no dialog was open.
function dismissDlg() {
  if ($('#dlg').classList.contains('hide')) return false;
  if ($('#dlg-no')) $('#dlg-no').click(); else closeDlg();
  return true;
}

/* ------------------------------ the other two files ------------------------------ */
const api = {
  Own, $, $$, esc, pad, dayKey, dayLabel, mmss, durLabel, plural, newId, avg, fmt1, clamp, LS, stripHtml, shuffled, copyText, num,
  TOPICS, TOPIC, CASE_TOPICS, SKILLS, LESSONS, LESSON, MODS, MOCKS, MOCK, S, Store, AI, AI_OFF, DICT, IN_CLAUDE,
  topicWord, LEVELS, casesOf, onePerLevel, nextCase, caseHere, bestPlay, completed, setCompleted, completedText, mockDone, VO, HEAR, keepVoice, hush, idle, listen, micTold, micNote: MIC_NOTE, lineOf, voiceFailed, secondVoice, stateLine, muteHtml, SAID_HERE, tickHtml, exhibitHtml, exhibitText, keep, setLearned, saveSession, remoteWrite, onDataChanged, stopSpeaking,
  openDlg, closeDlg, confirmDlg, aiErrorText, pageContext, route, INDUSTRIES, BOOK_SCHOOLS, GEN, slugOf, keepEnd,
  ME, pillState, itemOf, tickOf, takeItems, strays, adopt, forget, sessions: () => Store.sessions, standing: () => Store.sessions.length ? Versus.short() : ''
};
const Account = api.Account = window.CK_ACCOUNT(api);
const Versus = api.Versus = window.CK_VERSUS(api);
const Views = window.CK_VIEWS(api);
const Chat = window.CK_CHAT(api);

/* ------------------------------ events ------------------------------ */
function startRandom(diff) {
  if (S.practice.mode === 'drill') { if (Own.on) Own.show(); else startDrill(S.practice.topic); return; }
  startGenerated(diff ? { difficulty: diff } : {});
}
const ACTS = {
  skip(t, e) { e.preventDefault(); $('#main').focus(); },
  topic(t) {
    // Fundamentals is only a quiz. Choose another topic after it, and you get back what you had before.
    const p = S.practice, was = TOPIC[p.topic]?.drillOnly; p.topic = t.dataset.topic;
    if (TOPIC[p.topic].drillOnly) { if (!was) p.back = p.mode; p.mode = 'drill'; } else if (was) p.mode = p.back || 'case';
    for (const b of $$('#topic-grid button')) b.setAttribute('aria-pressed', String(b === t));
    renderModeSeg();
  },
  gen(t) { closeDlg(); startGenerated({ topic: t.dataset.topic, difficulty: t.dataset.diff || '' }); },
  'gen-retry'() { const g = S.lastGen || {}; startGenerated(g.over || {}, !!g.buddy); },
  'gen-own'() { const g = S.lastGen || {}; startGenerated({ ...g.over, own: 1 }, !!g.buddy); },
  'more-kind'(t) { startGenerated({ like: t.dataset.k, difficulty: t.dataset.diff || '' }); },
  'like-school'(t) {   // from the casebooks page: set up an interview on a kind of case that this school's books have
    const p = S.practice; p.school = t.dataset.school; p.mode = 'case'; p.industry = '';
    if (!GEN.fits({ topic: p.topic, school: p.school }).length) p.topic = 'mixed';
    if (S.run && S.run.status !== 'live') S.run = null;
  },
  heard(t) {
    const s = Store.sessions.find(x => x.id === t.dataset.id); if (!s?.sim) return;
    const next = { ...s, sim: SIM.correct(s.sim, t.dataset.k, t.getAttribute('aria-pressed') !== 'true') }, part = simPart(next); if (!part) return;
    updateSession({ ...next, ...part }); renderScore(); $(`#score [data-act=heard][data-k="${t.dataset.k}"]`)?.focus({ preventScroll: true });
  },
  'practise-topic'(t) { const p = S.practice; p.topic = t.dataset.topic; p.mode = TOPIC[p.topic]?.drillOnly ? 'drill' : 'case'; if (t.dataset.diff) $('#f-diff').value = p.difficulty = t.dataset.diff; if (S.run && S.run.status !== 'live') S.run = null; goRoom(); },
  'toggle-learned'() { setLearned(S.lesson, !Store.learned.has(S.lesson)); $('#lmeta button')?.focus({ preventScroll: true }); },
  resume() {
    const saved = LS.get('cpd.run', null); if (!saved?.run) return;
    S.run = { ...saved.run, status: 'live' }; S.run.startedAt += Date.now() - saved.at;   // the clock stood still while you were away
    goRoom(); showRunUI();
    if (!S.run.msgs.length || S.run.msgs[S.run.msgs.length - 1].r === 'c') interviewerTurn();
  },
  'discard-saved'() { clearSavedRun(); renderResume(); Views.dataChanged(S.view); },
  reco(t) { S.practice.topic = t.dataset.topic; S.practice.mode = t.dataset.mode; renderTopics(); renderModeSeg(); startRandom(t.dataset.diff || ''); },
  'score-now'(t) { scoreSession(t.dataset.id); },
  'score-again'(t) { scoreSession(t.dataset.id, true); },
  contest(t) { if (S.busy || S.run?.status !== 'live') return; sendAnswer(CHECK_MSGS[Number(t.dataset.k) || 0]); $('#answer').focus({ preventScroll: true }); },
  'self-score'(t) { S.selfFor = t.dataset.id; $('#score').innerHTML = ''; renderScore(); $('#self-sliders input')?.focus(); },
  'self-cancel'() { S.selfFor = null; $('#score').innerHTML = ''; renderScore(); },
  'save-self'() { saveSelf(); },
  'back-setup'() { stopRun(); S.run = null; clearSavedRun(); goRoom(); window.scrollTo(0, 0); },
  async 'drill-again'(t) { if (!(await leaveRunOk())) return; stopRun(); clearSavedRun(); S.run = null; startDrill(t.dataset.topic); },
  'show-brief'(t) { showBrief(t.dataset.id); },
  redo(t) { redoCase(t.dataset.id); },
  'add-notes'(t) { addNotes(t.dataset.id); },
  async 'del-session'(t) { if (!(await confirmDlg('Delete this session from your progress? You can’t get it back.', 'Delete it', 'Keep it'))) return; S.scoring[t.dataset.id]?.ctl?.abort(); deleteSession(t.dataset.id); location.hash = '#progress'; },
  'close-dlg'() { closeDlg(); },
  'case-again'() { route(); },
  'vs-match'(t) {
    S.vs.id = t.dataset.id; if (S.view !== 'progress') { S.vs.kind = 'all'; location.hash = '#progress'; return; }
    renderProgress(); $('#duel').scrollIntoView({ block: 'start' }); $('#duel').focus({ preventScroll: true });
  },
  'vs-who'(t) { S.vs.who = t.dataset.k; renderProgress(); $(`#prog [data-act="vs-who"][data-k="${S.vs.who}"]`)?.focus({ preventScroll: true }); },
  'vs-kind'(t) { Object.assign(S.vs, { kind: t.dataset.k, id: '', all: 0 }); renderProgress(); $(`#prog [data-act="vs-kind"][data-k="${S.vs.kind}"]`)?.focus({ preventScroll: true }); },
  'vs-all'() { const n = $$('#prog .vst tbody tr').length; S.vs.all = 1; renderProgress(); $$('#prog .vst tbody tr')[n]?.querySelector('a')?.focus({ preventScroll: true }); },
  coach(t) { writeCoachNote(t.dataset.day, t); },
  'copy-data'(t) { copyText(JSON.stringify({ sessions: Store.sessions, learned: [...Store.learned], notes: Store.notes, plan: LS.get('ck.plan', {}), done: LS.get('ck.done', {}), quiz: LS.get('ck.quiz', {}), chats: LS.get('ck.chats', []) }), t); },
  'open-paste'() { openPaste(); },
  'paste-go'() { pasteData(); },
  quiz(t) { answerQuiz(Number(t.dataset.q), Number(t.dataset.k)); },
  'quiz-again'() { keep('quiz', S.lesson, null); renderQuiz(0); },
  'carry-on'() { carryOn(); },
  speak(t) { speak(t); },
  talk() { talk(); },
  async 'talk-edit'() { await stopSpeaking(); voiceState('yours'); $('#answer').focus({ preventScroll: true }); },
  'talk-mode'(t) { talkMode(Number(t.dataset.k)); },
  'say-again'() { const m = S.run?.msgs[S.run.msgs.length - 1]; hush(); if (m?.r === 'i') sayLine(m, true); },
  'voice-on'() { VO.set.on = VO.set.on ? 0 : 1; if (VO.set.on) VO.fails = 0; keepVoice(); if (!VO.set.on && VO.state === 'speaking') { hush(); voiceState('yours'); } else voiceState(VO.state); },
  hear() { hearVoice(); },
  'hear-this'(t) { hearThis(t); },
  strong(t) { showStrong(t); },
  'strong-recap'(t) { recapStrong(t); },
  ask() { Chat.open(); }
};
document.addEventListener('click', e => {
  const t = e.target.closest('[data-act]'); if (!t) return;
  const f = ACTS[t.dataset.act] || Views.acts[t.dataset.act] || Chat.acts[t.dataset.act] || Account.acts[t.dataset.act] || Own.acts[t.dataset.act];
  if (f) f(t, e);
});
$('#start-random').addEventListener('click', () => startRandom());
$('#start-buddy').addEventListener('click', () => startGenerated({}, true));
$('#mode-seg').addEventListener('click', e => { const b = e.target.closest('button[data-mode]'); if (!b || b.disabled) return; S.practice.mode = b.dataset.mode; renderModeSeg(); });

$('#talk-seg').addEventListener('click', e => { const b = e.target.closest('button[data-talk]'); if (!b) return; Object.assign(VO.set, { talk: Number(b.dataset.talk), asked: 1 }); keepVoice(); hush(); renderHow(); });
$('#f-voice').addEventListener('change', e => { VO.set.voice = e.target.value; keepVoice(); });
$('#f-rate').addEventListener('change', e => { VO.set.rate = Number(e.target.value) || 1; keepVoice(); });
$('#f-auto').addEventListener('change', e => { VO.set.auto = e.target.checked ? 1 : 0; keepVoice(); });
$('#f-diff').addEventListener('change', e => { S.practice.difficulty = e.target.value; });
$('#f-ind').addEventListener('change', e => { S.practice.industry = e.target.value; renderPickers(); });
$('#f-school').addEventListener('change', e => { S.practice.school = e.target.value; renderPickers(); });
$('#f-style').addEventListener('change', e => { S.practice.style = e.target.value; });
$('#f-speed').addEventListener('change', e => { S.practice.speed = e.target.value; LS.set('cpd.speed', e.target.value); renderModeSeg(); });
for (const id of ['#lesson-search', '#lesson-search-m']) $(id).addEventListener('input', e => { learnFilter = e.target.value; for (const x of ['#lesson-search', '#lesson-search-m']) if ($(x) !== e.target) $(x).value = learnFilter; renderLearnNav(); });
$('#lesson-select').addEventListener('change', e => { if (LESSON[e.target.value]) location.hash = '#lesson-' + e.target.value; });
$('#composer').addEventListener('submit', e => { e.preventDefault(); sendAnswer(); });
keepEnd($('#chat'));
$('#answer').addEventListener('input', () => { if (talking() && (VO.state === 'yours' || VO.state === 'speaking')) voiceState(VO.state); });
$('#answer').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); sendAnswer(); } });
$('#run-hint').addEventListener('click', () => { if (!S.run || S.busy) return; S.run.hints++; sendAnswer(HINT_MSG); });
$('#run-end').addEventListener('click', () => finishRun(false));
$('#run-quit').addEventListener('click', async () => { if (await confirmDlg('Quit this interview without a score?', 'Quit', 'Keep going')) quitRun(); });
$('#stop-gen').addEventListener('click', () => S.ctl?.abort());
$('#dlg').addEventListener('click', e => { if (e.target.id === 'dlg' && !$('#dlg-yes')) closeDlg(); });
document.addEventListener('keydown', e => {
  // The space bar opens the microphone and closes it again, wherever you are on the page, unless you are typing or on a button.
  if (e.key === ' ' && !e.repeat && DICT.d && idle() && $('#dlg').classList.contains('hide')) {
    if (S.view === 'practice' && talking()) { e.preventDefault(); talk(); return; }
    if (S.view === 'play' && Views.space()) { e.preventDefault(); return; }
  }
  if (e.key !== 'Escape') return;
  tipOff();
  if (dismissDlg()) return;
  if (S.view === 'play' && Views.quiet()) return;
  if (VO.state === 'speaking' && talking()) { hush(); voiceState('yours'); } else Chat.escape(e);
});
document.addEventListener('input', e => { if (e.target.matches('#self-sliders input')) e.target.nextElementSibling.textContent = e.target.value; });
addEventListener('hashchange', () => { dismissDlg(); route(); });   // a dialog belongs to the page it was opened on

// Chart tooltips: anything with data-tip="what|value" shows one on hover and on keyboard focus.
const tip = document.createElement('div'); tip.className = 'tip2 hide'; tip.setAttribute('aria-hidden', 'true'); document.body.append(tip);
function tipOff() { tip.classList.add('hide'); }
function tipOn(t) {
  const [what, value] = t.dataset.tip.split('|'), b = document.createElement('b'); b.textContent = value; tip.textContent = ''; tip.append(b, what);
  tip.classList.remove('hide');
  const r = t.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
  tip.style.left = clamp(r.left + r.width / 2 - w / 2, 8, innerWidth - w - 8) + 'px'; tip.style.top = (r.top - h - 8 < 8 ? r.bottom + 8 : r.top - h - 8) + 'px';
}
for (const ev of ['pointerover', 'focusin']) document.addEventListener(ev, e => { const t = e.target.closest?.('[data-tip]'); if (t) tipOn(t); else tipOff(); });
addEventListener('scroll', tipOff, { capture: true, passive: true });

/* ------------------------------ boot ------------------------------ */
function snapshot() {
  return {
    view: S.view, vs: S.vs, practice: S.practice,
    run: S.run && S.run.status === 'live' && S.run.mode !== 'buddy' ? { ...S.run } : null,
    answer: $('#answer')?.value || ''
  };
}
// How much of the window the bar at the top takes: the interview room fills the rest.
function setHH() { const h = $('claude-header'); document.documentElement.style.setProperty('--hh', h.offsetHeight + (parseFloat(getComputedStyle(h).top) || 0) + 'px'); }
function start(data) {
  data = data || {};
  setHH(); new ResizeObserver(() => requestAnimationFrame(setHH)).observe($('claude-header'));
  if (data.practice) S.practice = { ...S.practice, ...data.practice };
  const speed = LS.get('cpd.speed', 'default'); S.practice.speed = ['complex', 'sim'].includes(speed) ? speed : 'default';
  $('#f-speed').value = S.practice.speed; $('#f-diff').value = S.practice.difficulty || ''; $('#f-style').value = S.practice.style || '';
  if (data.vs) S.vs = { ...S.vs, ...data.vs };
  setBankLine();
  route(); booted = true;
  if (data.run && data.run.status === 'live') {
    S.run = data.run; goRoom(); showRunUI(); $('#answer').value = data.answer || '';
  }
  window.claude?.hot?.snapshot?.(snapshot);
  initStore();
  initAI();
  initVoice();
  fetchCases();
  if (location.hash === '#own-claude') Own.show();
  if (S.view === 'hub' && location.hash.startsWith('#practice-')) Views.showCases('');
}
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
})();
