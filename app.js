// Case prep dashboard (public edition): Learn, Practice (live AI mock interviews on AI-written cases), Progress.
// No casebook text is included: each practice case is written fresh by Claude for the session.
{
'use strict';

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
const LS = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable */ } },
  del(k) { try { localStorage.removeItem(k); } catch { /* ignore */ } }
};
const stripHtml = h => String(h).replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ').replace(/<br\s*\/?>|<\/(p|li|tr|h3|div)>/gi, '\n').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/[ \t]+/g, ' ').replace(/\n\s+/g, '\n').trim();

const TOPICS = [
  { id: 'profitability', name: 'Profitability', note: 'Profit decline, cost reduction', lesson: 'profitability' },
  { id: 'market-entry', name: 'Market entry', note: 'Enter a market or geography', lesson: 'market-entry' },
  { id: 'pricing', name: 'Pricing', note: 'Price a product or service', lesson: 'pricing' },
  { id: 'growth', name: 'Growth strategy', note: 'Grow revenue, diversify', lesson: 'growth' },
  { id: 'ma', name: 'M&A and PE', note: 'Acquisitions, due diligence', lesson: 'ma' },
  { id: 'npl', name: 'Product launch', note: 'New products, go-to-market', lesson: 'npl' },
  { id: 'unconventional', name: 'Operations and unconventional', note: 'Process, public policy, abstract', lesson: 'unconventional' },
  { id: 'guesstimate', name: 'Guesstimates', note: 'Market sizing and estimates', lesson: 'g-method' },
  { id: 'fundamentals', name: 'Fundamentals', note: 'Concept drill: playbook, finance, maths', lesson: 'flow', drillOnly: true },
  { id: 'mixed', name: 'Miscellaneous', note: 'A random mix of everything', lesson: 'how-to-use' }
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
const SRC_SHORT = s => String(s || '').replace('IIM Ahmedabad', 'IIM A').replace('IIM Bangalore ICON', 'IIM B').replace('IIM Calcutta', 'IIM C').replace('IIM Lucknow', 'IIM L').replace('IIM Udaipur', 'IIM U').replace('MDI Gurgaon', 'MDI').replace('FMS Delhi', 'FMS').replace(' (interview experiences)', ' · real interview');

/* ------------------------------ state ------------------------------ */
const S = {
  view: 'learn', lesson: null, progressDay: null, recap: null, notesJob: null,
  practice: { topic: 'profitability', mode: 'case', difficulty: '', industry: '', style: '', speed: 'quick' },
  run: null, busy: false, ctl: null, clockTimer: null
};
// Outside Claude (for example on GitHub Pages) there is no AI: point people to the Claude version instead.
const IN_CLAUDE = !!window.claude?.use;
const CLAUDE_URL = 'https://claude.ai/artifact/EunUYb7JVgRv44sYDgVWd9';
const AI = { fn: null, state: 'unknown' };
AI.ready = new Promise(r => { AI.readyResolve = r; });
const DICT = { d: null, listening: false, base: '' };
const Store = { db: null, uid: null, col: null, prefsDoc: null, notesCol: null, sync: 'off', pushed: false, sessions: [], learned: new Set(), notes: {}, loaded: false, readyResolve: null };
Store.ready = new Promise(r => { Store.readyResolve = r; });

/* ------------------------------ lessons index ------------------------------ */
const MODS = window.LEARN || [];
const LESSONS = [];
for (const m of MODS) for (const l of m.lessons) LESSONS.push({ ...l, mod: m });
const LESSON = Object.fromEntries(LESSONS.map(l => [l.id, l]));
const lessonText = LESSONS.map(l => (l.title + ' ' + stripHtml(l.html)).toLowerCase());
const MOCKS = window.MOCKS || [];
const MOCK = Object.fromEntries(MOCKS.map(m => [m.id, m]));
// A lesson shows the mocks written for it (lesson field); otherwise the general mocks of its topic.
function lessonMocks(l) {
  if (!l) return [];
  const own = MOCKS.filter(m => m.lesson === l.id);
  return own.length ? own : MOCKS.filter(m => !m.lesson && m.topic === l.topic);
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
  if (Store.sync === 'ok') setPill('ok', 'Progress saved to your Claude account');
  else if (Store.sync === 'failed') setPill('warn', 'Progress saved in this browser only');
  else setPill('', 'Progress saved in this browser');
}
async function initStore() {
  Store.sessions = LS.get('cpd.sessions', []);
  Store.learned = new Set(LS.get('cpd.learned', []));
  Store.notes = LS.get('cpd.notes', {});
  Store.loaded = true; Store.readyResolve();
  pillState(); onDataChanged();
  if (!window.claude?.use) return;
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
    const remote = []; let prefs = null;
    for (const d of snap.docs) {
      const x = d.data(); if (!x) continue;
      if (x.kind === 'session') remote.push(x); else if (x.kind === 'prefs') prefs = x;
    }
    mergeRemote(remote, prefs);
    if (snap.docs.length && Store.sync === 'unknown') { Store.sync = 'ok'; pillState(); }
    if (!snap.metadata?.fromCache && !Store.pushed) { Store.pushed = true; pushMissing(new Set(remote.map(r => r.id))); }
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
  for (const r of remote) if (!byId.has(r.id) && !gone.has(r.id)) { byId.set(r.id, r); changed = true; }
  if (changed) { Store.sessions = [...byId.values()].sort((a, b) => a.startedAt - b.startedAt); LS.set('cpd.sessions', Store.sessions); }
  if (prefs && Array.isArray(prefs.learned)) {
    const s = new Set([...Store.learned, ...prefs.learned]);
    if (s.size !== Store.learned.size) { Store.learned = s; LS.set('cpd.learned', [...s]); changed = true; }
  }
  if (changed) onDataChanged();
}
// One remote write; on failure the browser copy stands and the pill says so.
async function remoteWrite(fn) {
  if (!Store.db) return false;
  try { await fn(); if (Store.sync !== 'ok') { Store.sync = 'ok'; pillState(); } return true; }
  catch { if (Store.sync !== 'failed') { Store.sync = 'failed'; pillState(); } return false; }
}
async function pushMissing(remoteIds) {
  for (const s of Store.sessions) {
    if (remoteIds.has(s.id)) continue;
    if (!(await remoteWrite(() => Store.col.doc(s.id).set(s)))) return;
  }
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
  LS.set('cpd.learned', [...s]);
  const body = { kind: 'prefs', learned: [...s] };
  learnedWrite = learnedWrite.then(() => remoteWrite(() => Store.prefsDoc.set(body)));
  renderLearnNav(); renderLessonMeta();
}
async function saveNote(day, text) {
  Store.notes = { ...Store.notes, [day]: text };
  LS.set('cpd.notes', Store.notes);
  remoteWrite(() => Store.notesCol.doc(day).set({ text, at: Date.now() }));
}
function onDataChanged() {
  if (S.view === 'progress') renderProgress();
  if (S.view === 'practice' && !S.run) renderReco();
  if (S.view === 'learn') { renderLearnNav(); renderLessonMeta(); }
  if (S.view === 'recap') renderRecap();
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
  if (AI_OFF.has(c)) return 'The AI interviewer isn’t available here (it needs your permission inside Claude). You can still practise with a friend.';
  if (c === 'rate_limited') return e?.reason === 'usage_limit' ? 'You’ve reached your Claude usage limit for now. Try again later.' : 'Too many requests at once. Wait a moment, then retry.';
  if (c === 'session_expired') return 'Your Claude session expired. Sign in again, then retry.';
  if (c === 'refused') return 'Claude declined that message. Try rephrasing it.';
  if (c === 'prompt_too_large') return 'This conversation got too long. Finish and score it.';
  return 'Something went wrong reaching Claude. Retry when ready.';
}
async function initDictation() {
  if (!window.claude?.use) return;
  let d = null; try { d = await claude.use('dictation'); } catch { d = null; }
  if (!d) return;
  DICT.d = d; $('#mic').classList.remove('hide');
  d.onPartial(({ text }) => { if (DICT.listening) $('#answer').value = (DICT.base ? DICT.base + ' ' : '') + text; });
  d.onFinal(({ text }) => { DICT.base = (DICT.base ? DICT.base + ' ' : '') + text; $('#answer').value = DICT.base; });
  d.onState(({ state }) => {
    DICT.listening = state === 'listening';
    const m = $('#mic'); m.classList.toggle('on', DICT.listening); m.setAttribute('aria-pressed', String(DICT.listening)); m.textContent = DICT.listening ? 'Stop' : 'Speak';
  });
}

/* ------------------------------ router ------------------------------ */
const VIEWS = ['learn', 'practice', 'progress', 'mock', 'recap'];
function route() {
  const h = decodeURIComponent(location.hash.slice(1));
  if (h.startsWith('lesson-') && LESSON[h.slice(7)]) { showView('learn'); openLesson(h.slice(7)); return; }
  if (h.startsWith('mock-') && MOCK[h.slice(5)]) { showView('mock'); openMock(h.slice(5)); return; }
  // Sessions may still be loading: the recap page renders once they arrive (onDataChanged).
  if (h.startsWith('recap-') && h.length > 6) { S.recap = h.slice(6); showView('recap'); window.scrollTo({ top: 0 }); return; }
  showView(VIEWS.includes(h) && h !== 'mock' && h !== 'recap' ? h : 'learn');
}
function showView(v) {
  S.view = v;
  for (const x of VIEWS) $('#v-' + x).classList.toggle('hide', x !== v);
  $$('.tabs a').forEach(a => a.setAttribute('aria-current', a.dataset.v === v || (v === 'mock' && a.dataset.v === 'learn') || (v === 'recap' && a.dataset.v === 'progress') ? 'page' : 'false'));
  if (v === 'learn') { if (!S.lesson) openLesson(LS.get('cpd.lesson', LESSONS[0]?.id) || LESSONS[0]?.id); else { renderLearnNav(); } }
  if (v === 'practice') { if (S.run && S.run.status === 'done') S.run = null; renderPractice(); }
  if (v === 'progress') renderProgress();
  if (v === 'recap') renderRecap();
}

/* ------------------------------ LEARN ------------------------------ */
let learnFilter = '';
function renderLearnNav() {
  const q = learnFilter.trim().toLowerCase();
  const nav = $('#lesson-nav'); if (!nav) return;
  let html = '';
  for (const m of MODS) {
    const ls = m.lessons.filter(l => !q || lessonText[LESSONS.findIndex(x => x.id === l.id)].includes(q));
    if (!ls.length) continue;
    html += `<div class="mod"><h4>${esc(m.title)}</h4>` + ls.map(l => `<a href="#lesson-${esc(l.id)}" aria-current="${l.id === S.lesson}"><span class="tick ${Store.learned.has(l.id) ? 'on' : ''}" aria-hidden="true">${Store.learned.has(l.id) ? '✓' : ''}</span><span>${esc(l.title)}</span></a>`).join('') + `</div>`;
  }
  nav.innerHTML = html || '<p class="muted">No lessons match.</p>';
  const sel = $('#lesson-select');
  sel.innerHTML = MODS.map(m => `<optgroup label="${esc(m.title)}">` + m.lessons.filter(l => !q || lessonText[LESSONS.findIndex(x => x.id === l.id)].includes(q)).map(l => `<option value="${esc(l.id)}" ${l.id === S.lesson ? 'selected' : ''}>${Store.learned.has(l.id) ? '✓ ' : ''}${esc(l.title)}</option>`).join('') + '</optgroup>').join('');
}
function openLesson(id) {
  const l = LESSON[id]; if (!l) return;
  S.lesson = id; LS.set('cpd.lesson', id);
  const i = LESSONS.findIndex(x => x.id === id);
  const prev = LESSONS[i - 1], next = LESSONS[i + 1];
  const el = $('#lesson');
  el.innerHTML = `<div class="crumb">${esc(l.mod.title)} · ${i + 1} of ${LESSONS.length}</div><h1>${esc(l.title)}</h1><div class="lmeta" id="lmeta"></div><div class="lbody">${l.html}</div>
  <div class="lnav">${prev ? `<a class="btn ghost" href="#lesson-${esc(prev.id)}">← ${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a class="btn dark" href="#lesson-${esc(next.id)}">${esc(next.title)} →</a>` : ''}</div>`;
  for (const t of $$('.lbody table.t', el)) { if (t.closest('.two')) continue; const w = document.createElement('div'); w.className = 'tbl'; t.replaceWith(w); w.append(t); }
  renderLessonMeta(); renderCaseChips(); renderMockLib(); renderLearnNav();
  if (S.view === 'learn') { el.scrollIntoView({ block: 'start' }); window.scrollTo({ top: 0 }); }
}
function renderLessonMeta() {
  const l = LESSON[S.lesson]; const m = $('#lmeta'); if (!l || !m) return;
  const done = Store.learned.has(l.id);
  const t = l.topic && TOPIC[l.topic];
  m.innerHTML = `<span class="muted">About ${l.min || 4} min</span>` +
    (t ? `<button class="btn small dark" type="button" data-act="practise-topic" data-topic="${esc(t.id)}">Practise: ${esc(t.name)}</button>` : '') +
    `<button class="btn small ${done ? 'primary' : 'ghost'}" type="button" data-act="toggle-learned" aria-pressed="${done}">${done ? 'Done ✓' : 'Mark as done'}</button>`;
}
function renderCaseChips() {
  const l = LESSON[S.lesson];
  const topic = l && TOPIC[l.topic] && !TOPIC[l.topic].drillOnly && l.topic !== 'mixed' ? l.topic : null;
  const mocks = lessonMocks(l);
  for (const box of $$('#lesson .cases')) {
    const mockHtml = mocks.length ? '<div class="chipsh">Read a mock case</div>' + mocks.map(mockChip).join('') + '<div class="chipgap"></div>' : '';
    if (!topic) { box.innerHTML = mockHtml; continue; }
    const what = topic === 'guesstimate' ? 'guesstimate' : TOPIC[topic].name.toLowerCase() + ' case';
    box.innerHTML = mockHtml + '<div class="chipsh">Practise this</div>' + ['Easy', 'Moderate', 'Challenging'].map(d => `<button type="button" class="casechip" data-act="gen" data-topic="${esc(topic)}" data-diff="${d}"><span><b>${d} ${esc(what)}</b> <span class="m">Written fresh for you by the AI interviewer</span></span><span class="go">Start →</span></button>`).join('');
  }
}
function mockChip(m) {
  return `<a class="casechip" href="#mock-${esc(m.id)}"><span><b>${esc(m.title)}</b> <span class="m">${esc([m.difficulty, m.style].filter(Boolean).join(' · '))} · full transcript</span></span><span class="go">Read →</span></a>`;
}
function renderMockLib() {
  for (const box of $$('#lesson .mocklib')) {
    const topics = [...new Set(MOCKS.map(m => m.topic))];
    box.innerHTML = topics.map(t => `<h3>${esc(TOPIC[t]?.name || t)}</h3>` + MOCKS.filter(m => m.topic === t).map(mockChip).join('')).join('');
  }
}

/* ------------------------------ MOCK CASES ------------------------------ */
function exhibitHtml(x) {
  return `<div class="exhibit"><div class="xt">${esc(x.title)}</div><div class="tbl"><table class="t"><tr>${x.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr>${x.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table></div></div>`;
}
function openMock(id) {
  const m = MOCK[id]; if (!m) return;
  const from = S.lesson && LESSON[S.lesson] ? LESSON[S.lesson] : (LESSON[m.lesson] || LESSONS.find(l => l.mod.id === 'casetypes' && l.topic === m.topic) || LESSONS.find(l => l.topic === m.topic) || LESSONS[0]);
  const next = MOCKS[(MOCKS.indexOf(m) + 1) % MOCKS.length];
  const lines = m.flow.map(([who, text, ex]) => {
    if (who === 'n') return `<div class="mnote"><b>Coach’s note</b>${esc(text)}</div>`;
    const msg = `<div class="msg ${who === 'i' ? 'i' : 'c'}"><span class="who">${who === 'i' ? 'Interviewer' : 'Candidate'}</span><span>${esc(text)}</span></div>`;
    return msg + (ex && m.exhibits?.[ex] ? exhibitHtml(m.exhibits[ex]) : '');
  }).join('');
  const meta = [TOPIC[m.topic]?.name, m.difficulty, m.style, m.industry, m.minutes ? 'about ' + m.minutes + ' min' : ''].filter(Boolean).join(' · ');
  $('#mock').innerHTML = `<div class="crumb"><a href="#lesson-${esc(from.id)}">← Back to ${esc(from.title)}</a></div>
  <div class="kick">Mock case</div><h1>${esc(m.title)}</h1><p class="muted">${esc(meta)}</p>
  <div class="mprompt"><b>${m.topic === 'guesstimate' ? 'The question' : 'The case'}</b>${esc(m.prompt)}</div>
  <div class="tx" aria-label="Interview transcript">${lines}</div>
  <h2>Key takeaways</h2><ul class="takeaways">${m.takeaways.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
  <div class="row" style="margin-top:22px"><button class="btn primary" type="button" data-act="gen" data-topic="${esc(m.topic)}" data-diff="${esc(m.difficulty)}">Practise a similar ${m.topic === 'guesstimate' ? 'guesstimate' : 'case'}</button><a class="btn ghost" href="#mock-${esc(next.id)}">Next mock case →</a><a class="btn ghost" href="#lesson-${esc(from.id)}">Back to the lesson</a></div>
  <p class="muted" style="margin-top:14px">Written for this dashboard; the company is fictional.</p>`;
  window.scrollTo({ top: 0 });
}

function setBankLine() {
  $('#bank-line').textContent = 'Every case is written fresh for you by the AI interviewer, in the style of top MBA consulting casebooks. It runs it as a real back-and-forth: it shares data only when you ask for it, checks your maths, then scores you on seven skills.';
}

/* ------------------------------ CASE WRITER ------------------------------ */
// Cases are original: the AI writes a brief (prompt, facts, exhibits, maths, model solution) for each session.
const INDUSTRIES = ['FMCG and consumer goods', 'Retail', 'E-commerce', 'Banking and fintech', 'Insurance', 'Telecom', 'Automobiles and EVs', 'Pharma and healthcare', 'Hospitals and diagnostics', 'Energy and utilities', 'Airlines and travel', 'Hotels and hospitality', 'Technology and SaaS', 'Manufacturing and industrials', 'Steel, cement and metals', 'Media and entertainment', 'Education', 'Restaurants and food delivery', 'Logistics', 'Real estate', 'Agriculture and food processing', 'Public sector and government', 'Sports'];
const CLIENT_TYPES = ['an Indian family-owned business', 'a listed Indian company', 'a global company with a big India business', 'a fast-growing Indian startup', 'a public sector undertaking', 'a private-equity-owned company', 'a company outside India'];
const TWISTS = {
  profitability: ['the root cause is on the revenue side (price, volume or mix)', 'a cost line grew faster than revenue', 'the decline is confined to one segment, channel or region', 'an industry-wide shock that the client must respond to', 'a shift in mix towards lower-margin products or customers'],
  'market-entry': ['entering a new geography', 'entering a new customer segment', 'entering an adjacent product market', 'choosing how to enter: build, buy or partner', 'a foreign company deciding whether to enter India'],
  pricing: ['pricing a new product with no direct competitor', 'responding to a competitor’s price cut', 'value-based pricing for a B2B offering', 'pricing a subscription or a bundle', 'setting a price under regulation or for a public service'],
  growth: ['growing revenue in a mature core market', 'choosing between several growth options', 'diversifying into a new business', 'winning share from a strong rival', 'doubling revenue in five years'],
  ma: ['should the client acquire a specific target', 'private equity due diligence on a target', 'capturing synergies after a merger', 'a joint venture or partnership decision', 'what a target is worth'],
  npl: ['launching a new product in an existing market', 'the go-to-market plan for a launch', 'a launch that underperformed', 'launching a digital product', 'whether to launch at all'],
  unconventional: ['an operations bottleneck or capacity problem', 'a public policy or social sector problem', 'a customer experience or NPS problem', 'a supply chain disruption', 'an open-ended, unusual business problem'],
  guesstimate: ['a market size in value', 'a market size in units', 'counting something physical in a city', 'the annual revenue of one store, venue or business', 'demand for a new service']
};
const DIFF_NOTE = {
  Easy: 'one clear root cause or main question, simple maths, one exhibit',
  Moderate: 'two or three branches to explore, one or two exhibits with real maths, one non-obvious insight',
  Challenging: 'several exhibits, multi-step maths, a twist or second-order insight, and a real trade-off in the recommendation'
};
const pick = a => a[Math.floor(Math.random() * a.length)];
const recentWritten = [];
function genOptions(over = {}) {
  const p = S.practice;
  let topic = over.topic || p.topic;
  if (topic === 'mixed' || !TOPIC[topic] || TOPIC[topic].drillOnly) topic = pick(CASE_TOPICS);
  const kind = topic === 'guesstimate' ? 'guess' : 'case';
  return {
    topic, kind,
    difficulty: over.difficulty || p.difficulty || pick(['Easy', 'Moderate', 'Moderate', 'Challenging']),
    industry: over.industry || p.industry || pick(INDUSTRIES),
    style: kind === 'guess' ? 'candidate' : (over.style || p.style || (Math.random() < 0.3 ? 'interviewer' : 'candidate')),
    twist: pick(TWISTS[topic] || ['']), client: pick(CLIENT_TYPES)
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
`;
  return `You write original practice ${guess ? 'guesstimates' : 'cases'} for MBA students preparing for consulting interviews at firms like McKinsey, BCG and Bain. Write ONE new ${guess ? 'guesstimate' : 'case'} for a live mock interview.

THE BRIEF
- Type: ${TOPIC[o.topic].name}: ${o.twist}
- Difficulty: ${o.difficulty} (${DIFF_NOTE[o.difficulty] || DIFF_NOTE.Moderate})
- Industry: ${o.industry}
- Client: ${o.client} (invent a fictional company)
${guess ? '' : `- Interview style: ${o.style === 'interviewer' ? 'interviewer-led: after the clarifications the interviewer asks for a structure, then moves the candidate through specific questions' : 'candidate-led: the candidate drives and the interviewer steers only when needed'}\n`}- Setting: India unless the client is outside India; ₹, lakh and crore are fine.
${avoid.length ? `- Make it clearly different from these earlier ones: ${avoid.join('; ')}\n` : ''}
Make it realistic and internally consistent. Every number in the exhibits must agree with the maths and the insights, and the numbers should be round enough to work out by hand. ${guess ? 'This is a guesstimate, so leave "exhibits" empty, put a worked estimate with stated assumptions in "maths", the sanity checks in "insights", and the final estimate with a sensible range in "recommendation".' : 'The prompt must not give away the root cause or the answer.'}
${logic}
Return ONLY a JSON object with exactly these keys:
{"title": "short neutral title that gives nothing away, e.g. Falling profits at a regional dairy", "industry": "...", "client": "one line on the client", "prompt": "what the interviewer reads out first, 2-3 sentences", "objective": "the client's real objective and how success is measured", "background": ["4-6 facts to share only when asked: business model, products, customers, competitors"], "clarifications": [{"q": "a likely clarifying question", "a": "its answer"}], "structure": "a strong, tailored issue tree in 4-8 short lines", ${guess ? '' : '"answer_logic": "2-4 sentences: the true answer and what the data has to show to prove it: which numbers change between the periods and why, and which stay flat to rule other branches out (in a decision case, the numbers that decide it)", '}"exhibits": [{"title": "Exhibit 1: ...", "share_when": "when the candidate asks about ...", "content": "a small plain-text table or list with specific numbers"}], "maths": "the key calculations with worked answers", "insights": [{"finding": "${guess ? 'a sanity check' : 'a finding a strong candidate reaches'}", "evidence": "${guess ? 'the numbers behind it' : 'the exact numbers that prove it, including what changed'}"}], "recommendation": "what a strong final answer says, with risks and next steps"}
Give 5-7 clarifications${guess ? ' and' : ', ' + nEx + ' and'} 2-4 insights. Plain text only inside the strings: no markdown.`;
}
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
    maths: sstr(b.maths, 1800), insights: sarr(b.insights, 5).map(insightStr).filter(Boolean),
    recommendation: sstr(b.recommendation, 1000)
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
  if (b.maths) L.push((guess ? 'WORKED ESTIMATE' : 'MATHS AND ANSWERS') + ':\n' + b.maths);
  if (b.answerLogic) L.push('THE LOGIC OF THE ANSWER (what the data proves):\n' + b.answerLogic);
  if (b.insights?.length) L.push((guess ? 'SANITY CHECKS' : 'KEY INSIGHTS') + ':\n' + b.insights.map(x => '- ' + x).join('\n'));
  if (b.recommendation) L.push((guess ? 'FINAL ESTIMATE' : 'STRONG RECOMMENDATION') + ':\n' + b.recommendation);
  return L.join('\n\n');
}

/* ------------------------------ PRACTICE: setup ------------------------------ */
function renderPractice() {
  const live = S.run && (S.run.status === 'live' || S.run.status === 'scoring');
  $('#practice-setup').classList.toggle('hide', !!S.run);
  $('#practice-run').classList.toggle('hide', !(S.run && S.run.status === 'live' && S.run.mode !== 'buddy'));
  $('#practice-result').classList.toggle('hide', !(S.run && (S.run.status !== 'live' || S.run.mode === 'buddy')));
  if (live && S.run.mode !== 'buddy' && S.run.status === 'live') return;
  if (S.run) return;
  renderTopics(); renderModeSeg(); renderResume(); renderAIBanner(); renderReco();
}
function renderTopics() {
  $('#topic-grid').innerHTML = TOPICS.map(t => `<button type="button" data-act="topic" data-topic="${t.id}" aria-pressed="${S.practice.topic === t.id}"><b>${esc(t.name)}</b><span>${esc(t.note)}${t.drillOnly ? ' · drill only' : ''}</span></button>`).join('');
}
function renderModeSeg() {
  const drillOnly = TOPIC[S.practice.topic]?.drillOnly;
  if (drillOnly) S.practice.mode = 'drill';
  $$('#mode-seg button').forEach(b => { b.setAttribute('aria-pressed', String(b.dataset.mode === S.practice.mode)); b.disabled = drillOnly && b.dataset.mode === 'case'; });
  const g = S.practice.topic === 'guesstimate';
  $('#mode-seg [data-mode=case]').textContent = g ? 'Guesstimate interview' : 'Case interview';
  const drill = S.practice.mode === 'drill';
  $('#start-random').textContent = drill ? 'Start the concept drill' : (g ? 'Start a fresh guesstimate' : 'Start a fresh case');
  $('#start-buddy').classList.toggle('hide', drill);
  for (const id of ['#f-diff', '#f-ind']) $(id).closest('label').classList.toggle('hide', drill);
  $('#f-style').closest('label').classList.toggle('hide', drill || g);
  $('#gen-note').classList.toggle('hide', drill);
}
function renderAIBanner() {
  const b = $('#ai-banner'); if (!b) return;
  if (AI.state === 'off') {
    b.classList.remove('hide');
    b.innerHTML = IN_CLAUDE
      ? `<span>The AI interviewer needs Claude. Open this page while signed in to Claude and allow it to use Claude when it asks. Meanwhile, every lesson in Learn works without it.</span>`
      : `<span>Live mock interviews run in the Claude version of this dashboard, on your own free Claude account. Here you can read every lesson and all ${MOCKS.length} mock cases.</span><a class="btn small" href="${CLAUDE_URL}" target="_blank" rel="noopener">Open the Claude version</a>`;
  } else b.classList.add('hide');
}
function renderResume() {
  const saved = LS.get('cpd.run', null), b = $('#resume-banner');
  if (saved && saved.run && saved.run.status === 'live' && Date.now() - saved.at < 12 * 3600e3 && !S.run) {
    b.classList.remove('hide');
    b.innerHTML = `<span>You have an unfinished interview: <b>${esc(saved.run.title)}</b> (${saved.run.msgs.filter(m => m.r === 'c').length} answers so far).</span><span class="row"><button class="btn small primary" type="button" data-act="resume">Resume</button><button class="btn small ghost" type="button" data-act="discard-saved">Discard</button></span>`;
  } else b.classList.add('hide');
}
function renderReco() {
  const box = $('#reco'); if (!box) return;
  const r = recommendation();
  if (!r) { box.classList.add('hide'); return; }
  box.classList.remove('hide');
  box.innerHTML = `<span>${esc(r.text)}</span><button class="btn small" type="button" data-act="reco" data-topic="${esc(r.topic)}" data-mode="${esc(r.mode)}" data-diff="${esc(r.diff || '')}">${esc(r.cta)}</button>`;
}

/* ------------------------------ PRACTICE: interview ------------------------------ */
function persistRun() {
  if (!S.run) return;
  if (S.run.status === 'live' && S.run.mode !== 'buddy') LS.set('cpd.run', { at: Date.now(), run: { ...S.run, scratch: $('#scratch').value } });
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
  if (S.run && S.run.status === 'live' && S.run.msgs.some(m => m.r === 'c')) return confirmDlg('Leave your current interview? It will be discarded.', 'Leave it', 'Stay');
  return true;
}
async function aiReady() {
  if (AI.state === 'unknown') await AI.ready;
  if (AI.state !== 'off') return true;
  if (!IN_CLAUDE) {
    openDlg(`<h2>Live interviews run in Claude</h2><p>The AI interviewer writes and runs each case inside the Claude version of this dashboard, on your own Claude account (signing up is free). Here you can read every lesson and all ${MOCKS.length} worked mock cases.</p><div class="row"><a class="btn primary" href="${CLAUDE_URL}" target="_blank" rel="noopener">Open the Claude version</a><a class="btn ghost" href="#lesson-mock-library" data-act="close-dlg">Read the mock cases</a><button class="btn ghost" type="button" data-act="close-dlg">Close</button></div>`);
    return false;
  }
  openDlg(`<h2>The AI interviewer needs Claude</h2><p>Open this page while signed in to Claude, and allow it to use Claude when it asks. Each case is written and run by Claude on your own account. Meanwhile, every lesson in Learn works without it.</p><div class="row"><a class="btn dark" href="#learn" data-act="close-dlg">Go to the lessons</a><button class="btn ghost" type="button" data-act="close-dlg">Close</button></div>`);
  return false;
}
async function startGenerated(over = {}, buddy = false) {
  if (!(await aiReady())) return;
  if (!(await leaveRunOk())) return;
  stopRun(); clearSavedRun();
  const o = genOptions(over);
  const run = { id: newId(), mode: buddy ? 'buddy' : 'case', kind: o.kind, topic: o.topic, caseId: '', title: '', src: 'AI-written', difficulty: o.difficulty, industry: o.industry, style: o.style, firm: '', brief: null, msgs: [], startedAt: 0, hints: 0, status: 'preparing', speed: S.practice.speed };
  S.run = run; S.lastGen = { over, buddy };
  if (location.hash !== '#practice') location.hash = '#practice';
  renderPreparing(o);
  const ctl = new AbortController(); S.ctl = ctl;
  let out;
  try { out = await AI.fn.json(briefPrompt(o), { cache: false, modelTier: 'default', signal: ctl.signal }); }
  catch (e) {
    if (S.run !== run) return;
    if (e?.code === 'cancelled') { S.run = null; renderPractice(); return; }
    if (AI_OFF.has(e?.code)) { AI.state = 'off'; renderAIBanner(); }
    showGenError(aiErrorText(e)); return;
  } finally { if (S.ctl === ctl) S.ctl = null; }
  if (S.run !== run) return;
  const brief = normBrief(out, o);
  if (!brief.prompt) { showGenError('The case came back incomplete.'); return; }
  recentWritten.push(brief.title);
  beginRun(run, brief);
}
function renderPreparing(o) {
  $('#practice-setup').classList.add('hide'); $('#practice-run').classList.add('hide');
  const r = $('#practice-result'); r.classList.remove('hide');
  r.innerHTML = `<h1>Writing a fresh ${o.kind === 'guess' ? 'guesstimate' : 'case'}…</h1><p class="muted">${esc([o.difficulty, TOPIC[o.topic]?.name, o.industry].join(' · '))}. The interviewer is writing the case, its data and a model solution. This usually takes 15–40 seconds.</p><div class="row"><button class="btn ghost" type="button" data-act="back-setup">Cancel</button></div>`;
  window.scrollTo({ top: 0 });
}
function showGenError(msg) {
  $('#practice-result').innerHTML = `<h1>Couldn’t write the case</h1><p>${esc(msg)}</p><div class="row"><button class="btn primary" type="button" data-act="gen-retry">Try again</button><button class="btn ghost" type="button" data-act="back-setup">Back</button></div>`;
}
function beginRun(run, brief) {
  Object.assign(run, { brief, title: brief.title, industry: brief.industry || run.industry, startedAt: Date.now(), status: 'live' });
  if (run.mode === 'buddy') { showBuddy(run); return; }
  showRunUI(); $('#scratch').value = '';
  interviewerTurn();
}
async function redoCase(id) {
  const brief = Store.sessions.find(x => x.id === id)?.brief; if (!brief) return;
  closeDlg();
  if (!(await aiReady())) return;
  if (!(await leaveRunOk())) return;
  stopRun(); clearSavedRun();
  const run = { id: newId(), mode: 'case', kind: brief.kind || (brief.topic === 'guesstimate' ? 'guess' : 'case'), topic: brief.topic, caseId: '', title: brief.title, src: 'AI-written', difficulty: brief.difficulty || '', industry: brief.industry || '', style: brief.style || 'candidate', firm: '', brief, msgs: [], startedAt: 0, hints: 0, status: 'preparing', speed: S.practice.speed };
  S.run = run;
  if (location.hash !== '#practice') location.hash = '#practice';
  beginRun(run, brief);
}
async function startDrill(topic) {
  if (!(await aiReady())) return;
  stopRun();
  const name = TOPIC[topic]?.name || 'Mixed topics';
  S.run = { id: newId(), mode: 'drill', kind: 'drill', topic, caseId: '', title: 'Concept drill: ' + name, src: '', difficulty: '', firm: '', msgs: [], startedAt: Date.now(), hints: 0, status: 'live', speed: S.practice.speed };
  if (location.hash !== '#practice') location.hash = '#practice';
  showRunUI(); $('#scratch').value = '';
  interviewerTurn();
}
function showRunUI() {
  const r = S.run;
  $('#practice-setup').classList.add('hide'); $('#practice-result').classList.add('hide'); $('#practice-run').classList.remove('hide');
  $('#run-title').firstChild.textContent = r.title;
  $('#run-meta').textContent = r.mode === 'drill' ? 'Six questions · answer like you would aloud' : [TOPIC[r.topic]?.name, r.difficulty, r.firm, SRC_SHORT(r.src)].filter(Boolean).join(' · ');
  $('#run-hint').classList.toggle('hide', r.mode === 'drill');
  $('#chat').innerHTML = '';
  for (const m of r.msgs) addMsg(m.r, m.t);
  if (r.mode !== 'drill' && !r.msgs.length) sysMsg('Treat this like the real thing: recap, clarify, ask for a minute to structure, then walk the interviewer through your approach.');
  startClock();
  document.body.classList.add('running');
  window.scrollTo({ top: 0 });
  setTimeout(() => $('#answer').focus({ preventScroll: true }), 50);
}
function startClock() {
  clearInterval(S.clockTimer);
  const tick = () => { if (S.run) $('#run-clock').textContent = mmss((Date.now() - S.run.startedAt) / 1000); };
  tick(); S.clockTimer = setInterval(tick, 1000);
}
function stopRun() { S.ctl?.abort(); clearInterval(S.clockTimer); document.body.classList.remove('running'); if (DICT.listening) DICT.d?.stop().catch(() => {}); }
function addMsg(r, t, thinking) {
  const el = document.createElement('div');
  el.className = 'msg ' + r + (thinking ? ' think' : '');
  const who = document.createElement('span'); who.className = 'who'; who.textContent = r === 'i' ? (S.run?.mode === 'drill' ? 'Coach' : 'Interviewer') : 'You';
  const body = document.createElement('span'); body.textContent = t;
  el.append(who, body); $('#chat').append(el); scrollChat();
  return { el, body };
}
function sysMsg(t) { const el = document.createElement('div'); el.className = 'msg sys'; el.textContent = t; $('#chat').append(el); scrollChat(); return el; }
function scrollChat() { const c = $('#chat'); c.scrollTop = c.scrollHeight; }
function setBusy(b) {
  S.busy = b; $('#send').disabled = b; $('#run-hint').disabled = b; $('#run-end').disabled = b && !S.run?.msgs.length;
  $('#stop-gen').classList.toggle('hide', !b);
}
const cleanAI = t => String(t || '').replace(/\[\[\s*END\s*\]\]/gi, '').trim();

function lessonRef(topic) {
  let ls;
  if (topic === 'fundamentals') ls = LESSONS.filter(l => ['playbook', 'toolkit', 'math'].includes(l.mod.id));
  else if (topic === 'mixed') ls = LESSONS.filter(l => l.mod.id === 'casetypes' || l.id === 'g-method' || l.id === 'g-approach');
  else ls = LESSONS.filter(l => l.topic === topic || l.id === TOPIC[topic]?.lesson);
  return ls.map(l => '## ' + l.title + '\n' + stripHtml(l.html)).join('\n\n').slice(0, 14000);
}
function rulesFor(run, notes) {
  if (run.mode === 'drill') {
    const name = TOPIC[run.topic]?.name || 'all case types and guesstimates';
    return `You are a sharp case-interview coach running a rapid-fire ORAL drill on: ${name}. The learner is an MBA student preparing for consulting placements (often in India, so ₹, lakh and crore are fine).
Run exactly 6 questions, one at a time. Mix the types: a definition or formula; "what clarifying questions would you ask…"; "structure this mini-problem…"; a quick maths question; reading a small data snippet that you provide as plain text; and a short recommendation scenario. Make every question concrete, with a specific company or situation, and vary industries.
After each answer: one verdict line starting with "Correct —", "Partly —" or "Not quite —" plus the key point they missed (1–2 sentences), then the next question, numbered. Keep every message under 110 words, plain text, no markdown headings. If they ask for the answer, give it briefly and move on.
After their answer to question 6: give the verdict line, then say "That's the drill." and end the message with the token [[END]].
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
4. Accept reasonable assumptions; challenge one or two that look off ("Is that realistic?"). Check their maths quietly; if it's wrong, say "Can you double-check that step?" without giving the answer.
5. If the candidate rightly questions a number or an assumption you gave, accept it plainly and move on. Don't defend it.
6. When they reach a final number, ask for a quick sanity check if they haven't done one, then close with one line and end that message with the token [[END]].` : `HOW TO RUN IT
1. Open with one short friendly line, then state ONLY the case prompt (the problem statement) in 1–3 sentences, in your own words. Reveal no other fact.
2. Clarifying questions: answer briefly and only what was asked, using facts from the notes. If the notes don't cover it, give a plausible answer consistent with the case and stick to it, or say it isn't important here. Never volunteer the root cause.
3. Structure: when the candidate shares a structure, react like a real interviewer: a brief acknowledgement, push on anything important that's missing ("Anything else you'd look at?"), and ask where they'd start. Never hand them the framework.
4. Analysis: release each exhibit only when the candidate asks for that information or reaches that branch (the notes say when). If they wander for more than two turns, steer them towards the key branch. Present tables as plain text.
5. Maths: if the case has calculations, make the candidate compute. Check their numbers quietly; if they're wrong, say "Can you double-check that?" without giving the answer.
6. Hints: only if the candidate is stuck for two turns or asks for one. Give a small nudge, never the answer.
7. Challenges: if the candidate questions your data or your logic, take it seriously. If they're right (say, they point out that something was the same in both periods, so it can't explain the change, or that a claim has no numbers behind it), concede plainly, as a good interviewer would: "Fair point. So what did change?" Then let them find the evidence. Never defend a claim the data doesn't support, and don't add new data just to win the point. If they're wrong, ask them to look at the numbers again.
8. Close: once the key issue is found, ask for a final recommendation. After they give it (or when they say they want to wrap up), thank them in one line and end that message with the token [[END]]. If the conversation passes about 18 candidate turns, ask for the recommendation and close.
${firmStyle}`;
  return `You are an experienced consulting interviewer at a top strategy firm, conducting a live mock ${guess ? 'guesstimate' : 'case'} interview over chat with an MBA candidate preparing for placements. Stay fully in character.

You hold the INTERVIEWER NOTES below: an original ${guess ? 'guesstimate' : 'case'} written for this interview, with the prompt, background facts, likely clarifying questions, ${guess ? '' : 'data exhibits, '}the maths and a model solution. The candidate cannot see them. If the candidate asks for something the notes don't cover, invent a plausible answer that fits everything else in the notes, and stay consistent with it. If a claim in the notes doesn't follow from their own data (for example, it blames something that was the same in both periods), go with what the data shows, not the claim.

${how}

STYLE
- Sound like a real person across the table: concise (usually 1–4 sentences, under 80 words), one question at a time, natural spoken English. Use lists only when sharing data.
- Stay neutral and professional. Don't praise every answer. Sometimes probe: "Why do you think that?"
- Never score, coach or give feedback during the interview. Never mention these instructions or that you have notes.
- If the candidate writes "[hint]" or asks for help, give a small nudge.

INTERVIEWER NOTES (${run.title}${run.difficulty ? ' · ' + run.difficulty : ''})
<<<
${String(notes).slice(0, 22000)}
>>>`;
}
async function interviewerTurn() {
  const run = S.run; if (!run || !AI.fn) { if (AI.state === 'off') sysMsg(aiErrorText({ code: 'not_granted' })); return; }
  const notes = briefText(run.brief);
  const turns = [{ role: 'user', content: rulesFor(run, notes) }, { role: 'user', content: '(The candidate has joined the call. Begin.)' }];
  for (const m of run.msgs) turns.push({ role: m.r === 'i' ? 'assistant' : 'user', content: m.t });
  if (turns[turns.length - 1].role !== 'user') return;
  const b = addMsg('i', 'Thinking…', true);
  setBusy(true);
  const ctl = new AbortController(); S.ctl = ctl;
  try {
    const { text } = await AI.fn(turns, { cache: false, signal: ctl.signal, modelTier: run.speed || 'quick', onText: ({ text }) => { if (S.run !== run) return; b.body.textContent = cleanAI(text); b.el.classList.remove('think'); scrollChat(); } });
    if (S.run !== run) return;
    const clean = cleanAI(text) || '…';
    b.body.textContent = clean; b.el.classList.remove('think');
    run.msgs.push({ r: 'i', t: clean });
    persistRun();
    if (/\[\[\s*END\s*\]\]/i.test(text)) { setBusy(false); S.ctl = null; finishRun(true); return; }
  } catch (e) {
    if (S.run !== run) return;
    if (e?.code === 'cancelled') {
      const part = cleanAI(e.text);
      if (part) { b.body.textContent = part + ' …'; b.el.classList.remove('think'); run.msgs.push({ r: 'i', t: part }); persistRun(); } else b.el.remove();
    } else {
      b.el.remove();
      if (AI_OFF.has(e?.code)) { AI.state = 'off'; renderAIBanner(); }
      const s = sysMsg(aiErrorText(e));
      if (!AI_OFF.has(e?.code)) { const btn = document.createElement('button'); btn.className = 'btn small dark'; btn.type = 'button'; btn.textContent = 'Retry'; btn.style.marginLeft = '10px'; btn.onclick = () => { s.remove(); interviewerTurn(); }; s.append(btn); }
    }
  } finally { if (S.ctl === ctl) { S.ctl = null; setBusy(false); } }
}
async function sendAnswer(text) {
  const v = (text ?? $('#answer').value).trim();
  if (!v || S.busy || !S.run || S.run.status !== 'live') return;
  if (DICT.listening) { try { await DICT.d.stop(); } catch { /* ignore */ } }
  DICT.base = '';
  S.run.msgs.push({ r: 'c', t: v }); addMsg('c', v);
  if (text == null) $('#answer').value = '';
  persistRun();
  await interviewerTurn();
}
async function finishRun(auto) {
  const run = S.run; if (!run || run.status !== 'live') return;
  const answers = run.msgs.filter(m => m.r === 'c').length;
  if (!auto && answers < 2) {
    const ok = await confirmDlg('You have barely started. Quit without a score?', 'Quit without score', 'Keep going');
    if (ok) quitRun(true);
    return;
  }
  stopRun();
  run.status = 'scoring'; run.endedAt = Date.now(); run.scratch = $('#scratch').value;
  clearSavedRun();
  renderScoring();
  await evaluate(run);
}
function quitRun(silent) {
  stopRun(); clearSavedRun(); S.run = null;
  if (!silent) location.hash = '#practice';
  renderPractice();
}
function transcriptText(run) { return run.msgs.map(m => (m.r === 'i' ? 'I: ' : 'C: ') + m.t).join('\n'); }
// The candidate's answers are numbered the same way everywhere (hint requests aside), so the scorer's
// comment on answer n lands under "Your answer n" in the recap.
const HINT_MSG = 'I’m a bit stuck. Could I get a small hint?';
const answerIdx = msgs => msgs.reduce((a, m, i) => { if (m.r !== 'i' && m.t !== HINT_MSG) a.push(i); return a; }, []);
function numberedTranscript(msgs) {
  let n = 0;
  return msgs.map(m => m.r === 'i' ? 'I: ' + m.t : m.t === HINT_MSG ? 'C (hint request): ' + m.t : `C${++n}: ` + m.t).join('\n');
}
const NOTE_RULES = `answer_notes: a short coach's comment on each numbered answer that deserves one (skip pure acknowledgements such as "Sure, go ahead"), where n is the answer number. Each note is one or two sentences, under 35 words: what was strong, or what a top candidate would have said or done at that moment, quoting the case's numbers where useful. Be specific and direct, never generic, and don't repeat a point. Judge against what the case data actually proves: if the candidate rightly challenged the data or the logic, say so.`;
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
  if (run.mode === 'drill') return `You are a case-interview coach marking an oral concept drill on ${TOPIC[run.topic]?.name || 'mixed topics'}. Judge the learner's answers (lines starting "C:") to the coach's questions (lines starting "I:").
Return ONLY a JSON object: {"overall": number 1-10 with one decimal, "correct": integer, "total": integer, "verdict": "Strong" | "Solid" | "Patchy" | "Weak", "summary": "two sentences", "strengths": ["2-3 specific points"], "improvements": ["2-3 specific, actionable points"], "missed": ["concepts to revise, up to 5"], "next_drill": "one concrete suggestion"}.
Count partly-correct answers as half. If they stopped early, set total to the number of questions asked.

TRANSCRIPT
<<<
${transcriptText(run).slice(0, 60000)}
>>>`;
  return `You are a senior consulting interviewer writing the scorecard for a mock ${run.kind === 'guess' ? 'guesstimate' : 'case'} interview with an MBA candidate. Be honest and specific, like a real first-round screen at a top firm: 3 is adequate, 4 strong, 5 exceptional. Do not inflate.
Judge only the CANDIDATE (lines starting "C1:", "C2:" and so on, numbered by answer). Use the case notes (they include the model solution) to see what the key insights, data and recommendation were.

Return ONLY a JSON object with exactly these keys:
{"answer_notes": [{"n": 1, "note": "…"}], "scores": {"clarifying": n, "structuring": n, "analysis": n, "math": n or null, "insight": n or null, "synthesis": n, "communication": n}, "overall": n, "verdict": "Strong pass" | "Pass" | "Borderline" | "Needs work", "summary": "two sentences", "strengths": ["…"], "improvements": ["…"], "missed": ["…"], "model_approach": "…", "next_drill": "…"}
Rules: scores are integers 1-5 (1 absent or wrong, 2 weak, 3 adequate, 4 strong, 5 exceptional). Use null for math only if there was no quantitative part, and null for insight only in a pure guesstimate with no business discussion. overall is 1-10 with one decimal, consistent with the scores. strengths: 2-3 specific points that reference what they actually did. improvements: 2-3 specific, actionable fixes. missed: up to 4 key facts, branches or insights from the notes that the candidate never reached (an empty array if none). model_approach: 3-5 sentences on how the model solution in the notes cracks it. next_drill: one concrete practice suggestion. If the candidate stopped early, score only what you saw and say so in the summary. Judge against what the case data actually proves: if the candidate rightly challenged the data or the logic (for example, they noticed that something was the same in both periods, so it can't explain the change), credit it under analysis and insight, and never list a claim the data doesn't support as missed or repeat it in model_approach. They used ${run.hints} hint(s) and took about ${mins} minutes.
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
// For a session saved before answers had comments: ask for the comments alone.
function notesPrompt(s) {
  return `You are a senior consulting interviewer going back over a finished mock ${s.brief?.kind === 'guess' ? 'guesstimate' : 'case'} interview with an MBA candidate, answer by answer, so they can learn from the replay. Use the case notes (they include the model solution).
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
function renderScoring(msg) {
  $('#practice-run').classList.add('hide'); $('#practice-setup').classList.add('hide');
  const r = $('#practice-result'); r.classList.remove('hide');
  r.innerHTML = `<h1>${esc(msg || 'Scoring your interview…')}</h1><p class="muted">The interviewer is writing your scorecard against the model solution. This usually takes 10–60 seconds.</p>`;
}
const num = (v, lo, hi) => { const n = Number(v); return Number.isFinite(n) ? clamp(Math.round(n * 10) / 10, lo, hi) : null; };
const strs = (a, n) => Array.isArray(a) ? a.map(x => String(x ?? '').trim()).filter(Boolean).slice(0, n) : [];
async function evaluate(run) {
  const notes = briefText(run.brief);
  let out;
  try {
    out = await AI.fn.json(evalPrompt(run, notes), { cache: false, modelTier: 'default' });
  } catch (e) {
    const r = $('#practice-result');
    r.innerHTML = `<h1>Couldn’t score this one yet</h1><p>${esc(aiErrorText(e))}</p><div class="row"><button class="btn primary" type="button" data-act="retry-eval">Try scoring again</button><button class="btn ghost" type="button" data-act="self-score">Score it myself</button><button class="btn ghost" type="button" data-act="back-setup">Discard</button></div>`;
    return;
  }
  const rec = buildRecord(run, out);
  S.run.status = 'done'; S.run.result = rec;
  const res = await saveSession(rec);
  renderResult(rec, res);
}
function buildRecord(run, out) {
  out = out && typeof out === 'object' ? out : {};
  const scores = {};
  if (run.mode !== 'drill') for (const k of SKILLS) { const v = out.scores?.[k.id]; scores[k.id] = v == null ? null : num(Math.round(Number(v)), 1, 5); }
  let overall = num(out.overall, 0, 10);
  if (overall == null && run.mode !== 'drill') { const a = avg(Object.values(scores)); overall = a == null ? null : Math.round(a * 20) / 10; }
  const msgs = run.msgs.slice(-80).map(m => ({ r: m.r, t: String(m.t).slice(0, 2500) }));
  return {
    kind: 'session', v: 1, id: run.id, date: dayKey(run.startedAt), startedAt: run.startedAt, endedAt: run.endedAt || Date.now(),
    durationSec: Math.round(((run.endedAt || Date.now()) - run.startedAt) / 1000),
    mode: run.mode, topic: run.topic, caseId: run.caseId || '', caseTitle: run.title, caseSrc: run.src || '', difficulty: run.difficulty || '', firm: run.firm || '',
    hints: run.hints || 0, scores: run.mode === 'drill' ? null : scores, overall,
    verdict: String(out.verdict || '').slice(0, 30), summary: String(out.summary || '').slice(0, 600),
    strengths: strs(out.strengths, 4), improvements: strs(out.improvements, 4), missed: strs(out.missed, 5),
    modelApproach: String(out.model_approach || '').slice(0, 1500), nextDrill: String(out.next_drill || '').slice(0, 400),
    drill: run.mode === 'drill' ? { correct: num(out.correct, 0, 20), total: num(out.total, 0, 20) } : null,
    brief: run.brief || null, scratch: String(run.scratch || '').slice(0, 4000), transcript: msgs,
    answerNotes: run.mode === 'drill' ? [] : answerNotes(out.answer_notes, run.msgs, run.msgs.length - msgs.length)
  };
}
function skillBaseline(beforeTs, excludeId) {
  const prev = Store.sessions.filter(s => s.scores && s.startedAt < beforeTs && s.id !== excludeId).slice(-10);
  const out = {}; for (const k of SKILLS) out[k.id] = avg(prev.map(s => s.scores[k.id])); return out;
}
function stripsHtml(scores, base, max = 5) {
  return SKILLS.map(k => {
    const v = scores?.[k.id], b = base?.[k.id];
    return `<div class="strip"><span>${esc(k.name)}</span><span class="bar">${v != null ? `<i style="width:${(v / max) * 100}%"></i>` : ''}${b != null ? `<u style="left:calc(${(b / max) * 100}% - 1px)" title="Your earlier average ${fmt1(b)}"></u>` : ''}</span><b>${v == null ? 'n/a' : fmt1(v)}</b></div>`;
  }).join('') + `<div class="legend"><span><i></i>This session (out of 5)</span><span><u></u>Your earlier average</span></div>`;
}
function resultBody(rec, base) {
  const bad = /border|needs|weak|patchy/i.test(rec.verdict || '');
  const meta = [TOPIC[rec.topic]?.name, rec.difficulty, SRC_SHORT(rec.caseSrc), durLabel(rec.durationSec || 0), rec.hints ? rec.hints + ' hint' + (rec.hints > 1 ? 's' : '') : ''].filter(Boolean).join(' · ');
  const big = `<div class="big"><div class="n">${rec.overall == null ? '–' : fmt1(rec.overall)}<small> / 10</small></div><div class="v ${bad ? 'red' : ''}">${esc(rec.verdict || '')}</div><div class="s">${esc(rec.summary || '')}</div><div class="s">${esc(meta)}</div></div>`;
  const right = rec.mode === 'drill'
    ? `<div class="strips"><div class="card"><h3>Questions answered well</h3><div class="k">${rec.drill?.correct ?? '–'} of ${rec.drill?.total ?? 6}</div><p>Concept drills count towards your topic scores, not your skill scores.</p></div></div>`
    : `<div class="strips">${stripsHtml(rec.scores, base)}</div>`;
  const li = a => a && a.length ? '<ul>' + a.map(x => `<li>${esc(x)}</li>`).join('') + '</ul>' : '<p class="muted">Nothing noted.</p>';
  return `<div class="readout">${big}${right}</div>
  <div class="fbgrid fb">
    <div><h3>What went well</h3>${li(rec.strengths)}</div>
    <div><h3>What to fix next time</h3>${li(rec.improvements)}</div>
    <div><h3>${rec.mode === 'drill' ? 'Concepts to revise' : 'Insights you missed'}</h3>${li(rec.missed)}</div>
    <div>${rec.modelApproach ? `<h3>How the model solution cracks it</h3><p>${esc(rec.modelApproach)}</p>` : ''}<h3>Your next drill</h3><p>${esc(rec.nextDrill || '')}</p></div>
  </div>`;
}
// The Recap button for a finished session that has a transcript to replay.
const recapBtn = (s, cls = 'btn ghost', extra = '') => s && s.transcript?.length ? `<a class="${cls}" href="#recap-${esc(s.id)}"${extra}>Recap</a>` : '';
function renderResult(rec, saveRes) {
  $('#practice-run').classList.add('hide'); $('#practice-setup').classList.add('hide');
  const r = $('#practice-result'); r.classList.remove('hide');
  const base = skillBaseline(rec.startedAt, rec.id);
  const warn = saveRes && !saveRes.ok ? `<div class="banner"><span>Couldn’t save this session to your account (${esc(saveRes.code)}). It’s kept in this browser and will be saved next time.</span></div>` : '';
  r.innerHTML = `${warn}<h1>${esc(rec.caseTitle)}</h1>${resultBody(rec, base)}
  <div class="row" style="margin-top:22px">
    ${rec.brief ? `<button class="btn dark" type="button" data-act="show-brief" data-id="${esc(rec.id)}">See the model solution</button>` : ''}
    ${recapBtn(rec)}
    ${rec.brief ? `<button class="btn ghost" type="button" data-act="redo" data-id="${esc(rec.id)}">Try this case again</button>` : `<button class="btn ghost" type="button" data-act="drill-again" data-topic="${esc(rec.topic)}">Another drill</button>`}
    <button class="btn primary" type="button" data-act="back-setup">Practise another</button>
    <a class="btn ghost" href="#progress">See my progress</a>
  </div>`;
  window.scrollTo({ top: 0 });
}

/* ------------------------------ buddy / self-score ------------------------------ */
function showBuddy(run) {
  const b = run.brief;
  $('#practice-setup').classList.add('hide'); $('#practice-run').classList.add('hide');
  const r = $('#practice-result'); r.classList.remove('hide');
  r.innerHTML = `<h1>${esc(b.title)}</h1><p class="muted">Practise with a friend: they play the interviewer using the notes below. Hide the notes from the candidate, start the clock, then score yourselves honestly.</p>
  <div class="readout"><div class="big"><div class="v">The ${b.kind === 'guess' ? 'question' : 'prompt'}</div><div class="s" style="font-size:17px">${esc(b.prompt)}</div><div class="n" id="buddy-clock" style="font-size:56px">00:00</div></div>
  <div class="strips"><details><summary class="btn small dark">Interviewer’s notes (for your friend)</summary><pre id="buddy-notes"></pre></details></div></div>
  <h2>Score the interview</h2><div class="sliders" id="self-sliders">${SKILLS.map(k => `<label><span>${esc(k.name)}</span><input type="range" min="1" max="5" step="1" value="3" data-k="${k.id}" aria-label="${esc(k.name)} score"><b>3</b></label>`).join('')}</div>
  <label class="f" style="display:block;margin-bottom:12px">Notes for next time<br><textarea id="self-notes" rows="3" style="width:100%"></textarea></label>
  <div class="row"><button class="btn primary" type="button" data-act="save-self">Save my scores</button><button class="btn ghost" type="button" data-act="back-setup">Cancel</button></div>`;
  $('#buddy-notes').textContent = briefText(b);
  clearInterval(S.clockTimer);
  S.clockTimer = setInterval(() => { const c = $('#buddy-clock'); if (c && S.run) c.textContent = mmss((Date.now() - S.run.startedAt) / 1000); }, 1000);
  window.scrollTo({ top: 0 });
}
function selfScoreForm() {
  const run = S.run; if (!run) return;
  const r = $('#practice-result');
  r.innerHTML = `<h1>Score it yourself</h1><p class="muted">Rate each skill from 1 (absent) to 5 (exceptional) for this interview.</p><div class="sliders" id="self-sliders">${SKILLS.map(k => `<label><span>${esc(k.name)}</span><input type="range" min="1" max="5" step="1" value="3" data-k="${k.id}" aria-label="${esc(k.name)} score"><b>3</b></label>`).join('')}</div>
  <label class="f" style="display:block;margin-bottom:12px">Notes for next time<br><textarea id="self-notes" rows="3" style="width:100%"></textarea></label>
  <div class="row"><button class="btn primary" type="button" data-act="save-self">Save my scores</button><button class="btn ghost" type="button" data-act="back-setup">Discard</button></div>`;
}
async function saveSelf() {
  const run = S.run; if (!run) return;
  run.endedAt = run.endedAt || Date.now();
  const scores = {}; for (const i of $$('#self-sliders input')) scores[i.dataset.k] = Number(i.value);
  const note = ($('#self-notes')?.value || '').trim();
  const o = avg(Object.values(scores));
  const rec = buildRecord({ ...run, mode: run.mode === 'drill' ? 'drill' : (run.mode === 'buddy' ? 'buddy' : 'case') }, { scores, overall: o * 2, verdict: 'Self-scored', summary: note ? 'Your note: ' + note : 'Scores you gave yourself.', improvements: note ? [note] : [] });
  clearInterval(S.clockTimer); clearSavedRun();
  S.run.status = 'done'; S.run.result = rec;
  const res = await saveSession(rec);
  renderResult(rec, res);
}

/* ------------------------------ PROGRESS ------------------------------ */
function dayGroups() {
  const g = new Map();
  for (const s of Store.sessions) { if (!g.has(s.date)) g.set(s.date, []); g.get(s.date).push(s); }
  return [...g.entries()].sort((a, b) => a[0] < b[0] ? 1 : -1);
}
function streak(days) {
  const set = new Set(days.map(d => d[0])); let n = 0; let t = Date.now();
  if (!set.has(dayKey(t))) t -= 864e5;
  while (set.has(dayKey(t))) { n++; t -= 864e5; }
  return n;
}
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
  if (!Store.loaded || !Store.sessions.length) return { text: 'New here? Start with an easy profitability case. It is the most common case type.', topic: 'profitability', mode: 'case', diff: 'Easy', cta: 'Start an easy case' };
  const ts = topicStats(Store.sessions);
  const untried = CASE_TOPICS.filter(t => !ts[t].n);
  const tried = CASE_TOPICS.filter(t => ts[t].n).sort((a, b) => ts[a].avg - ts[b].avg);
  const ws = weightedSkills(Store.sessions);
  const weakSkill = SKILLS.filter(k => ws[k.id]).sort((a, b) => ws[a.id].v - ws[b.id].v)[0];
  if (tried.length && ts[tried[0]].avg != null && ts[tried[0]].avg < 6) {
    const t = TOPIC[tried[0]];
    return { text: `Focus suggestion: ${t.name} is your weakest topic (${fmt1(ts[t.id].avg)}/10 recently)${weakSkill ? ` and ${weakSkill.name.toLowerCase()} is your weakest skill` : ''}. Do one more ${t.name.toLowerCase()} case.`, topic: t.id, mode: 'case', cta: 'Practise ' + t.name };
  }
  if (untried.length) { const t = TOPIC[untried[0]]; return { text: `You haven't tried ${t.name.toLowerCase()} yet. Broaden your range with one.`, topic: t.id, mode: 'case', cta: 'Try ' + t.name }; }
  if (weakSkill) return { text: `Your weakest skill lately is ${weakSkill.name.toLowerCase()} (${fmt1(ws[weakSkill.id].v)}/5). A mixed case keeps you sharp; concentrate on that skill.`, topic: 'mixed', mode: 'case', cta: 'Start a mixed case' };
  return null;
}
function trendSvg(days) {
  const pts = days.slice(0, 30).reverse().map(([k, ss]) => ({ k, v: avg(ss.map(s => s.overall)) })).filter(p => p.v != null);
  return { pts, html: `<svg class="trend" id="trend" role="img" aria-label="Average score per practice day"></svg>` };
}
function drawTrend(pts) {
  const svg = $('#trend'); if (!svg) return;
  const W = svg.clientWidth || 600, H = 220, L = 34, R = 12, T = 12, B = 28;
  const x = i => pts.length <= 1 ? L + (W - L - R) / 2 : L + i * (W - L - R) / (pts.length - 1);
  const y = v => T + (1 - v / 10) * (H - T - B);
  let h = '';
  for (const g of [0, 5, 10]) h += `<line x1="${L}" x2="${W - R}" y1="${y(g)}" y2="${y(g)}" stroke="var(--line)"/><text x="${L - 8}" y="${y(g) + 4}" text-anchor="end">${g}</text>`;
  if (pts.length) {
    h += `<polyline fill="none" stroke="var(--fill)" stroke-width="2.5" points="${pts.map((p, i) => x(i) + ',' + y(p.v)).join(' ')}"/>`;
    pts.forEach((p, i) => { h += `<circle cx="${x(i)}" cy="${y(p.v)}" r="${i === pts.length - 1 ? 5 : 3.5}" fill="${i === pts.length - 1 ? 'var(--red)' : 'var(--fill)'}"><title>${esc(dayLabel(p.k))}: ${fmt1(p.v)}</title></circle>`; });
    h += `<text x="${x(0)}" y="${H - 8}" text-anchor="${pts.length > 1 ? 'start' : 'middle'}">${esc(dayLabel(pts[0].k))}</text>`;
    if (pts.length > 1) h += `<text x="${x(pts.length - 1)}" y="${H - 8}" text-anchor="end">${esc(dayLabel(pts[pts.length - 1].k))}</text>`;
  }
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = h;
}
let trendObs = null, trendPts = [];
function renderProgress() {
  const box = $('#progress'); if (!box) return;
  if (!Store.loaded) { box.innerHTML = '<h1>Your progress</h1><p class="loading">Loading your saved sessions…</p>'; return; }
  const days = dayGroups();
  if (!days.length) {
    box.innerHTML = `<h1>Your progress</h1><div class="empty"><h2>No sessions yet</h2><p>Finish a mock interview or a concept drill and it will show up here by day: where you improved, what to focus on, and your strengths and weaknesses.</p><a class="btn primary" href="#practice">Start practising</a></div>`;
    return;
  }
  const key = S.progressDay && days.some(d => d[0] === S.progressDay) ? S.progressDay : days[0][0];
  const di = dayInsight(key);
  const ws = weightedSkills(Store.sessions);
  const wsSorted = SKILLS.filter(k => ws[k.id]).sort((a, b) => ws[b.id].v - ws[a.id].v);
  const ts = topicStats(Store.sessions);
  const tTried = TOPICS.filter(t => t.id !== 'mixed' && ts[t.id].n).sort((a, b) => ts[b.id].avg - ts[a.id].avg);
  const st = streak(days);
  const totalMin = Math.round(Store.sessions.reduce((a, s) => a + (s.durationSec || 0), 0) / 60);
  const sk = x => x ? `${esc(x.k.name)} <span class="muted">${fmt1(x.v)}</span>` : '–';
  const improvedTxt = di.improved.length ? di.improved.slice(0, 3).map(x => `${esc(x.k.name)} +${fmt1(x.d)}`).join(', ') : (di.scored.length && !Object.values(di.base).some(v => v != null) ? 'First scored day. This is your baseline.' : (di.scored.length ? 'No skill rose by 0.3 or more against your earlier average.' : 'No scored interviews this day (drills only).'));
  const focusTxt = di.focus ? `${esc(di.focus.k.name)} (${fmt1(di.focus.v)}/5${di.focus.d != null ? `, ${di.focus.d >= 0 ? '+' : ''}${fmt1(di.focus.d)} vs before` : ''})` : '–';
  const note = Store.notes[key];
  const { pts, html: trendHtml } = trendSvg(days); trendPts = pts;
  box.innerHTML = `<h1>Your progress</h1>
  <div class="readout"><div class="big"><div class="s">${esc(dayLabel(key))}${key !== dayKey() ? ' · ' + esc(key) : ''}</div><div class="n">${fmt1(di.avgOverall)}<small> / 10</small></div><div class="v">${plural(di.ss.length, 'session')} · ${di.minutes} min</div><div class="s">${st ? `${st}-day streak · ` : ''}${plural(Store.sessions.length, 'session')}, ${totalMin} min in total${di.topics.length ? ' · ' + esc(di.topics.join(', ')) : ''}</div></div>
  <div class="strips">${di.scored.length ? stripsHtml(di.today, di.base) : '<p class="muted">Skill scores come from case and guesstimate interviews. This day only had concept drills.</p>'}</div></div>
  <div class="cards">
    <div class="card"><h3>Where you improved</h3><div class="k">${di.improved[0] ? esc(di.improved[0].k.name) : '–'}</div><p>${improvedTxt}</p></div>
    <div class="card red"><h3>Focus on next</h3><div class="k">${di.nextStep ? 'Next step' : (di.focus ? esc(di.focus.k.name) : '–')}</div><p>${di.nextStep ? esc(di.nextStep) : focusTxt}${di.dropped[0] ? ` · ${esc(di.dropped[0].k.name)} slipped ${fmt1(di.dropped[0].d)}` : ''}${di.focus ? ` · <a href="#lesson-${esc(di.focus.k.lesson)}">revise ${esc(di.focus.k.name.toLowerCase())}</a>` : ''}</p></div>
    <div class="card"><h3>Strength this day</h3><div class="k">${di.tiedTop.length ? esc(di.tiedTop.map(x => x.k.name).join(' · ')) : '–'}</div><p>${di.strength ? fmt1(di.strength.v) + ' out of 5' : 'Needs a scored interview'}</p></div>
    <div class="card red"><h3>Weakness this day</h3><div class="k">${di.tiedLow.length ? esc(di.tiedLow.map(x => x.k.name).join(' · ')) : '–'}</div><p>${di.weakness ? fmt1(di.weakness.v) + ' out of 5' + (di.weakness.b != null ? ` (your earlier average ${fmt1(di.weakness.b)})` : '') : 'Needs a scored interview'}</p></div>
  </div>
  ${note ? `<div class="coach"><b>Coach’s note for ${esc(dayLabel(key).toLowerCase())}</b>\n${esc(note)}</div>` : ''}
  <div class="row" style="margin:-8px 0 26px"><button class="btn small ${note ? 'ghost' : 'dark'}" type="button" data-act="coach" data-day="${esc(key)}" ${AI.state === 'off' ? 'disabled' : ''}>${note ? 'Rewrite the coach’s note' : 'Write a coach’s note for this day'}</button>${key !== days[0][0] ? `<button class="btn small ghost" type="button" data-act="day" data-day="${esc(days[0][0])}">Back to the latest day</button>` : ''}</div>
  <h2>Overall strengths and weaknesses</h2>
  <div class="cards">
    <div class="card"><h3>Strongest skill</h3><div class="k">${wsSorted[0] ? esc(wsSorted[0].name) : '–'}</div><p>${wsSorted[0] ? fmt1(ws[wsSorted[0].id].v) + '/5, recent sessions weighted most' : 'Needs scored interviews'}</p></div>
    <div class="card red"><h3>Weakest skill</h3><div class="k">${wsSorted.length > 1 ? esc(wsSorted[wsSorted.length - 1].name) : '–'}</div><p>${wsSorted.length > 1 ? fmt1(ws[wsSorted[wsSorted.length - 1].id].v) + `/5 · <a href="#lesson-${esc(wsSorted[wsSorted.length - 1].lesson)}">revise</a>` : 'Needs scored interviews'}</p></div>
    <div class="card"><h3>Strongest topic</h3><div class="k">${tTried[0] ? esc(tTried[0].name) : '–'}</div><p>${tTried[0] ? fmt1(ts[tTried[0].id].avg) + '/10 over the last ' + Math.min(5, ts[tTried[0].id].n) + ' sessions' : 'Practise a few topics'}</p></div>
    <div class="card red"><h3>Weakest topic</h3><div class="k">${tTried.length > 1 ? esc(tTried[tTried.length - 1].name) : '–'}</div><p>${tTried.length > 1 ? fmt1(ts[tTried[tTried.length - 1].id].avg) + '/10 recently' : 'Practise more topics to compare'}</p></div>
  </div>
  <h2>Score trend</h2><p class="muted">Average score per practice day (out of 10). The red dot is your latest day.</p>${trendHtml}
  <h2 style="margin-top:26px">By topic</h2>
  <div class="scroll"><table class="log"><tr><th>Topic</th><th>Sessions</th><th>Recent avg</th><th>Last practised</th><th></th></tr>${TOPICS.filter(t => t.id !== 'mixed').map(t => `<tr><td>${esc(t.name)}</td><td class="num">${ts[t.id].n}</td><td class="num">${ts[t.id].n ? fmt1(ts[t.id].avg) : '–'}</td><td>${ts[t.id].last ? esc(dayLabel(ts[t.id].last)) : '<span class="muted">Not yet</span>'}</td><td><button class="btn small ghost" type="button" data-act="practise-topic" data-topic="${t.id}">Practise</button></td></tr>`).join('')}</table></div>
  <h2 style="margin-top:26px">Daily log</h2><p class="muted">Pick a day to see its improvements, focus area, strength and weakness at the top of this page. Open a session for its scorecard, or press Recap to go back through the interview, question by question.</p>
  ${days.map(([k, ss], i) => { const d = dayInsight(k); return `<details class="day" ${k === key ? 'open' : ''}><summary><b>${esc(dayLabel(k))}</b><span>${ss.length} session${ss.length === 1 ? '' : 's'} · avg ${fmt1(d.avgOverall)}/10 · ${d.minutes} min</span><span class="chg">${d.improved[0] ? 'Improved: ' + esc(d.improved.slice(0, 2).map(x => x.k.name).join(', ')) : ''}${d.focus ? (d.improved[0] ? ' · ' : '') + 'Focus: ' + esc(d.focus.k.name) : ''}</span></summary>
    <div class="row" style="margin:6px 0"><button class="btn small ghost" type="button" data-act="day" data-day="${esc(k)}">Show this day’s insights</button></div>
    ${[...ss].reverse().map(s => `<div class="sessrow"><button type="button" class="sess" data-act="open-session" data-id="${esc(s.id)}"><span><b>${esc(s.caseTitle)}</b> <span class="muted">· ${esc(TOPIC[s.topic]?.name || '')}${s.mode === 'drill' ? ' drill' : ''}${s.mode === 'buddy' ? ' · with a friend' : ''}</span></span><span class="sc">${fmt1(s.overall)}</span><span class="x">${esc(s.verdict || '')}${s.summary ? ' · ' + esc(s.summary.slice(0, 160)) : ''}</span></button>${recapBtn(s, 'btn small ghost', ` aria-label="Recap: ${esc(s.caseTitle)}"`)}</div>`).join('')}</details>`; }).join('')}
  <div class="row" style="margin-top:22px"><button class="btn small ghost" type="button" data-act="copy-data">Copy all my data (JSON)</button><span class="muted" id="copy-note"></span></div>`;
  trendObs?.disconnect();
  const svg = $('#trend');
  if (svg) { trendObs = new ResizeObserver(() => drawTrend(trendPts)); trendObs.observe(svg); drawTrend(trendPts); }
}
async function writeCoachNote(day, btn) {
  if (!AI.fn) return;
  const di = dayInsight(day);
  const ws = weightedSkills(Store.sessions.filter(s => s.date <= day));
  const lines = di.ss.map(s => `- ${TOPIC[s.topic]?.name} ${s.mode}: "${s.caseTitle}" scored ${fmt1(s.overall)}/10 (${s.verdict}). Skills: ${s.scores ? SKILLS.map(k => k.name + ' ' + (s.scores[k.id] ?? 'n/a')).join(', ') : 'drill'}. Fix: ${(s.improvements || []).join(' | ')}. Missed: ${(s.missed || []).join(' | ')}`).join('\n');
  const prompt = `You are a case-interview coach for an MBA student preparing for consulting placements. Write a short coaching note (at most 120 words, plain text, no headings, second person) for ${day === dayKey() ? 'today' : 'this day'}: what improved compared with earlier days, the single most important thing to fix next, and a concrete plan for the next practice session (which case type or drill, and what to focus on).

THIS DAY'S SESSIONS
${lines}

SKILL AVERAGES BEFORE THIS DAY (out of 5): ${SKILLS.map(k => k.name + ' ' + fmt1(di.base[k.id])).join(', ')}
RECENT WEIGHTED SKILL AVERAGES: ${SKILLS.map(k => k.name + ' ' + fmt1(ws[k.id]?.v)).join(', ')}`;
  btn.disabled = true; btn.textContent = 'Writing…';
  try {
    const { text } = await AI.fn(prompt, { cache: false, modelTier: 'default' });
    await saveNote(day, text.trim());
  } catch (e) {
    btn.textContent = aiErrorText(e); return;
  }
  renderProgress();
}
function openSession(id) {
  const s = Store.sessions.find(x => x.id === id); if (!s) return;
  const base = skillBaseline(s.startedAt, s.id);
  openDlg(`<div class="row" style="justify-content:space-between"><h2 style="margin:0">${esc(s.caseTitle)}</h2><button class="btn small ghost" type="button" data-act="close-dlg">Close</button></div><p class="muted">${esc(dayLabel(s.date))} · ${new Date(s.startedAt).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}</p>${resultBody(s, base)}
  <div class="row" style="margin-top:18px">${recapBtn(s, 'btn primary', ' data-act="close-dlg"')}${s.brief ? `<button class="btn dark" type="button" data-act="show-brief" data-id="${esc(s.id)}">See the model solution</button><button class="btn ghost" type="button" data-act="redo" data-id="${esc(s.id)}">Try this case again</button>` : ''}<button class="btn ghost" type="button" data-act="del-session" data-id="${esc(s.id)}">Delete this session</button></div>`);
}
function showBrief(id) {
  const s = Store.sessions.find(x => x.id === id) || (S.run?.result?.id === id ? S.run.result : null);
  const b = s?.brief; if (!b) return;
  openDlg(`<div class="row" style="justify-content:space-between"><h2 style="margin:0">${esc(b.title)}</h2><button class="btn small ghost" type="button" data-act="close-dlg">Close</button></div><p class="muted">The interviewer’s notes and model solution, written by the AI for this session.</p><pre id="case-text"></pre>`);
  $('#case-text').textContent = briefText(b);
}

/* ------------------------------ RECAP ------------------------------ */
// A finished session replayed in order: the case, every question with your answer to it (and the coach's comment on it),
// your scratchpad, then the feedback.
function renderRecap() {
  const box = $('#recap'); if (!box) return;
  const back = '<div class="crumb"><a href="#progress">← Back to your progress</a></div>';
  if (!Store.loaded) { box.innerHTML = back + '<p class="loading">Loading your session…</p>'; return; }
  const s = Store.sessions.find(x => x.id === S.recap);
  if (!s) { box.innerHTML = back + '<div class="kick">Recap</div><h1>Session not found</h1><p>This session isn’t in your progress any more. It may have been deleted, or saved in another browser.</p><a class="btn primary" href="#progress">See your progress</a>'; return; }
  const drill = s.mode === 'drill', tx = s.transcript || [], b = s.brief;
  const noteAt = new Map((s.answerNotes || []).map(x => [x.i, x.note]));
  let n = 0;
  const lines = tx.map((m, i) => {
    if (m.r === 'i') return `<div class="msg i"><span class="who">${drill ? 'Coach' : 'Interviewer'}</span><span>${esc(m.t)}</span></div>`;
    const ask = m.t === HINT_MSG, note = noteAt.get(i);
    return `<div class="msg c${ask ? ' ask' : ''}"><span class="who">${ask ? 'You asked for a hint' : 'Your answer ' + (++n)}</span><span>${esc(m.t)}</span></div>${note ? `<div class="mnote rnote"><b>Coach’s note</b>${esc(note)}</div>` : ''}`;
  }).join('');
  // Sessions saved before comments existed (or self-scored ones) can get them now.
  const job = S.notesJob?.id === s.id ? S.notesJob : null;
  const addBar = !drill && b && n && !noteAt.size ? `<div class="banner" id="notes-bar">${job?.busy
    ? '<span>Writing a coach’s comment on each of your answers… This usually takes 10–40 seconds.</span>'
    : `<span>${job?.err ? esc(job.err) : 'Get a short coach’s comment under each of your answers.'}</span><button class="btn small primary" type="button" data-act="add-notes" data-id="${esc(s.id)}">${job?.err ? 'Try again' : 'Add coach’s comments'}</button>`}</div>` : '';
  const when = dayLabel(s.date) + ', ' + new Date(s.startedAt).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
  const meta = [(TOPIC[s.topic]?.name || '') + (drill ? ' drill' : ''), s.difficulty, s.mode === 'buddy' ? 'with a friend' : '', when, durLabel(s.durationSec || 0), s.hints ? plural(s.hints, 'hint') : ''].filter(Boolean).join(' · ');
  const bad = /border|needs|weak|patchy/i.test(s.verdict || '');
  const li = a => a && a.length ? '<ul>' + a.map(x => `<li>${esc(x)}</li>`).join('') + '</ul>' : '<p class="muted">Nothing noted.</p>';
  box.innerHTML = `${back}<div class="kick">Recap</div><h1>${esc(s.caseTitle)}</h1><p class="muted">${esc(meta)}</p>
  <div class="rmeta"><span class="rscore">${fmt1(s.overall)}<small> / 10</small></span>${s.verdict ? `<b class="${bad ? 'red' : ''}">${esc(s.verdict)}</b>` : ''}</div>
  ${s.summary ? `<p class="rsum">${esc(s.summary)}</p>` : ''}
  ${b?.prompt ? `<div class="mprompt"><b>${b.kind === 'guess' ? 'The question' : 'The case'}</b>${esc(b.prompt)}</div>` : ''}
  <h2>${drill ? 'The drill' : 'The interview'}</h2>${addBar}
  ${tx.length ? `<div class="tx" aria-label="Interview transcript">${lines}</div>` : '<p class="muted">No transcript was saved for this session.</p>'}
  ${s.scratch ? `<h2>Your scratchpad</h2><div class="rpad">${esc(s.scratch)}</div>` : ''}
  <h2>How you did</h2>
  <div class="fbgrid fb">
    <div><h3>What went well</h3>${li(s.strengths)}</div>
    <div><h3>What to fix next time</h3>${li(s.improvements)}</div>
    <div><h3>${drill ? 'Concepts to revise' : 'Insights you missed'}</h3>${li(s.missed)}</div>
    <div>${s.modelApproach ? `<h3>How the model solution cracks it</h3><p>${esc(s.modelApproach)}</p>` : ''}${s.nextDrill ? `<h3>Your next drill</h3><p>${esc(s.nextDrill)}</p>` : ''}</div>
  </div>
  <div class="row" style="margin-top:22px">${b ? `<button class="btn dark" type="button" data-act="show-brief" data-id="${esc(s.id)}">See the model solution</button><button class="btn ghost" type="button" data-act="redo" data-id="${esc(s.id)}">Try this case again</button>` : `<button class="btn ghost" type="button" data-act="drill-again" data-topic="${esc(s.topic)}">Another drill</button>`}<button class="btn ghost" type="button" data-act="open-session" data-id="${esc(s.id)}">Full scorecard</button><a class="btn primary" href="#progress">Back to your progress</a></div>`;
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
  S.notesJob = notes.length ? null : { id, err: 'No comments came back that time.' };
  if (notes.length && cur) updateSession({ ...cur, answerNotes: notes });
  if (S.view === 'recap') renderRecap();
}
// Replace a saved session (here: to add comments), in this browser and in the account copy.
function updateSession(rec) {
  Store.sessions = Store.sessions.map(s => s.id === rec.id ? rec : s);
  LS.set('cpd.sessions', Store.sessions);
  remoteWrite(() => Store.col.doc(rec.id).set(rec));
}

/* ------------------------------ dialog ------------------------------ */
let lastFocus = null;
function openDlg(html) { lastFocus = document.activeElement; $('#dlg-box').innerHTML = html; $('#dlg').classList.remove('hide'); const f = $('#dlg-box button, #dlg-box a, #dlg-box input'); f?.focus(); }
function closeDlg() { $('#dlg').classList.add('hide'); $('#dlg-box').innerHTML = ''; lastFocus?.focus?.(); }

/* ------------------------------ events ------------------------------ */
document.addEventListener('click', async e => {
  const t = e.target.closest('[data-act]'); if (!t) return;
  const a = t.dataset.act;
  if (a === 'topic') { S.practice.topic = t.dataset.topic; if (TOPIC[S.practice.topic].drillOnly) S.practice.mode = 'drill'; renderTopics(); renderModeSeg(); }
  else if (a === 'gen') { e.preventDefault(); closeDlg(); startGenerated({ topic: t.dataset.topic, difficulty: t.dataset.diff || '' }); }
  else if (a === 'gen-retry') { const g = S.lastGen || {}; startGenerated(g.over || {}, !!g.buddy); }
  else if (a === 'practise-topic') { closeDlg(); S.practice.topic = t.dataset.topic; S.practice.mode = TOPIC[t.dataset.topic]?.drillOnly ? 'drill' : 'case'; if (S.run && S.run.status !== 'live') S.run = null; location.hash = '#practice'; renderPractice(); }
  else if (a === 'toggle-learned') setLearned(S.lesson, !Store.learned.has(S.lesson));
  else if (a === 'resume') { const saved = LS.get('cpd.run', null); if (saved?.run) { S.run = saved.run; S.run.status = 'live'; showRunUI(); $('#scratch').value = saved.run.scratch || ''; if (S.run.msgs.length && S.run.msgs[S.run.msgs.length - 1].r === 'c') interviewerTurn(); } }
  else if (a === 'discard-saved') { clearSavedRun(); renderResume(); }
  else if (a === 'reco') { S.practice.topic = t.dataset.topic; S.practice.mode = t.dataset.mode; renderTopics(); renderModeSeg(); startRandom(t.dataset.diff || ''); }
  else if (a === 'retry-eval') { if (S.run) { renderScoring(); evaluate(S.run); } }
  else if (a === 'self-score') selfScoreForm();
  else if (a === 'save-self') saveSelf();
  else if (a === 'back-setup') { stopRun(); S.run = null; clearSavedRun(); renderPractice(); window.scrollTo({ top: 0 }); }
  else if (a === 'drill-again') { if (!(await leaveRunOk())) return; stopRun(); clearSavedRun(); S.run = null; startDrill(t.dataset.topic); }
  else if (a === 'show-brief') showBrief(t.dataset.id);
  else if (a === 'redo') redoCase(t.dataset.id);
  else if (a === 'open-session') openSession(t.dataset.id);
  else if (a === 'add-notes') addNotes(t.dataset.id);
  else if (a === 'del-session') { const ok = await confirmDlg('Delete this session from your progress?', 'Delete', 'Keep'); if (ok) deleteSession(t.dataset.id); }
  else if (a === 'close-dlg') closeDlg();
  else if (a === 'day') { S.progressDay = t.dataset.day; renderProgress(); window.scrollTo({ top: 0 }); }
  else if (a === 'coach') writeCoachNote(t.dataset.day, t);
  else if (a === 'copy-data') {
    try { await navigator.clipboard.writeText(JSON.stringify({ sessions: Store.sessions, learned: [...Store.learned], notes: Store.notes }, null, 1)); $('#copy-note').textContent = 'Copied.'; }
    catch { $('#copy-note').textContent = 'Copy was blocked by the browser.'; }
  }
});
function startRandom(diff) {
  if (S.practice.mode === 'drill') { startDrill(S.practice.topic); return; }
  startGenerated(typeof diff === 'string' && diff ? { difficulty: diff } : {});
}
$('#start-random').addEventListener('click', startRandom);
$('#start-buddy').addEventListener('click', () => startGenerated({}, true));
$('#mode-seg').addEventListener('click', e => { const b = e.target.closest('button[data-mode]'); if (!b || b.disabled) return; S.practice.mode = b.dataset.mode; renderModeSeg(); });
$('#f-diff').addEventListener('change', e => { S.practice.difficulty = e.target.value; });
$('#f-ind').addEventListener('change', e => { S.practice.industry = e.target.value; });
$('#f-style').addEventListener('change', e => { S.practice.style = e.target.value; });
$('#f-speed').addEventListener('change', e => { S.practice.speed = e.target.value; LS.set('cpd.speed', e.target.value); });
for (const id of ['#lesson-search', '#lesson-search-m']) $(id).addEventListener('input', e => { learnFilter = e.target.value; $('#lesson-search').value = learnFilter; $('#lesson-search-m').value = learnFilter; renderLearnNav(); });
$('#lesson-select').addEventListener('change', e => { location.hash = '#lesson-' + e.target.value; });
$('#composer').addEventListener('submit', e => { e.preventDefault(); sendAnswer(); });
$('#answer').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); sendAnswer(); } });
$('#answer').addEventListener('input', () => { if (!DICT.listening) DICT.base = $('#answer').value; });
$('#run-hint').addEventListener('click', () => { if (!S.run || S.busy) return; S.run.hints++; sendAnswer(HINT_MSG); });
$('#run-end').addEventListener('click', () => { if (S.busy) S.ctl?.abort(); finishRun(false); });
$('#run-quit').addEventListener('click', async () => { if (await confirmDlg('Quit this interview without a score?', 'Quit', 'Keep going')) quitRun(); });
$('#stop-gen').addEventListener('click', () => S.ctl?.abort());
$('#scratch').addEventListener('input', () => { clearTimeout(S.scratchT); S.scratchT = setTimeout(persistRun, 600); });
$('#mic').addEventListener('click', () => {
  const d = DICT.d; if (!d) return;
  if (DICT.listening) { d.stop().catch(() => {}); return; }
  DICT.base = $('#answer').value.trim();
  d.start().catch(err => { if (err?.code === 'not_granted') $('#mic').classList.add('hide'); });
});
$('#dlg').addEventListener('click', e => { if (e.target.id === 'dlg') closeDlg(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#dlg').classList.contains('hide')) closeDlg(); });
document.addEventListener('input', e => { if (e.target.matches('#self-sliders input')) e.target.nextElementSibling.textContent = e.target.value; });
addEventListener('hashchange', route);
/* ------------------------------ boot ------------------------------ */
function snapshot() {
  return {
    view: S.view, lesson: S.lesson, progressDay: S.progressDay, practice: S.practice,
    run: S.run && S.run.status === 'live' && S.run.mode !== 'buddy' ? { ...S.run } : null,
    answer: $('#answer')?.value || '', scratch: $('#scratch')?.value || ''
  };
}
function start(data) {
  data = data || {};
  const hdr = $('claude-header');
  const setHH = () => document.documentElement.style.setProperty('--hh', hdr.offsetHeight + 'px');
  setHH(); new ResizeObserver(setHH).observe(hdr);
  S.practice.speed = LS.get('cpd.speed', 'quick');
  if (data.practice) S.practice = { ...S.practice, ...data.practice };
  $('#f-ind').innerHTML = '<option value="">Any industry</option>' + INDUSTRIES.map(x => `<option>${esc(x)}</option>`).join('');
  $('#f-speed').value = S.practice.speed; $('#f-diff').value = S.practice.difficulty || ''; $('#f-ind').value = S.practice.industry || ''; $('#f-style').value = S.practice.style || '';
  if (data.lesson && LESSON[data.lesson]) S.lesson = null, LS.set('cpd.lesson', data.lesson);
  if (data.progressDay) S.progressDay = data.progressDay;
  route();
  if (data.run && data.run.status === 'live') {
    S.run = data.run; showRunUI(); $('#answer').value = data.answer || ''; $('#scratch').value = data.scratch || '';
    if (data.view !== 'practice') location.hash = '#practice';
  }
  window.claude?.hot?.snapshot?.(snapshot);
  setBankLine();
  initStore();
  initAI();
  initDictation();
}
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
}
