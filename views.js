// CaseKraft pages: home, the 14-day plan, practice, played cases, drills, casebooks and the case finder.
// app.js calls this once with its helpers and then uses what comes back.
window.CK_VIEWS = api => {
'use strict';
const { Own, $, $$, esc, dayKey, mmss, durLabel, plural, newId, avg, fmt1, clamp, LS, shuffled, TOPIC, CASE_TOPICS, TOPICS, SKILLS, LESSON, MOCKS, MOCK, LEVELS, casesOf, onePerLevel, nextCase, caseHere, S, Store, AI, IN_CLAUDE, topicWord, bestPlay, completed, setCompleted, completedText, VO, DICT, tickHtml, exhibitHtml, exhibitText, keep, setLearned, saveSession, stopSpeaking, BOOK_SCHOOLS } = api;
const CASES = window.CASES || [], BOOKS = window.BOOKS || {}, SCHOOLS = window.SCHOOLS || [], REGIONS = window.REGIONS || [];
const STRUCT = window.STRUCT || [], EXHIBITS = window.EXHIBITS || [], GUESS = window.GUESS || [], PLAN = window.PLAN || [], CUES = window.CUES || {};
const nf = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 });
const n0 = v => nf.format(v).replace(/^-/, '−');
const nw = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });
// An estimate, rounded the way you would say it.
const sig = v => { if (!isFinite(v)) return '–'; const a = Math.abs(v); return n0(a >= 1000 ? Number(v.toPrecision(3)) : Number(v.toFixed(a >= 100 ? 0 : a >= 10 ? 1 : 2))); };
// The rupee sign goes in front of a number, every other unit after it: "₹500 a kg", "60%", "12 days".
const rupees = u => u.startsWith('₹'), afterNum = u => (rupees(u) ? u.slice(1) : u).trim();
const withUnit = (n, u) => (rupees(u) ? '₹' : '') + n + (u === '%' ? '%' : afterNum(u) && ' ' + afterNum(u));
const numField = (u, input) => `<span class="nf${rupees(u) ? ' rs' : ''}">${input}</span>${afterNum(u) ? `<span class="u">${esc(afterNum(u))}</span>` : ''}`;
const toNum = v => { const t = String(v ?? '').replace(/[,\s₹%]/g, '').replace('−', '-'); return t === '' ? NaN : Number(t); };
const slug = api.slugOf;
const done = k => LS.get('ck.done', {})[k];
const LEVEL = { E: 'Easy', M: 'Moderate', C: 'Challenging' };
const SECTOR = { T: 'Travel and transport', A: 'Autos', B: 'Banking and insurance', C: 'Consumer goods', R: 'Retail, food and e-commerce', H: 'Health', E: 'Energy', I: 'Industrials and materials', X: 'Tech and telecom', M: 'Media, sport and leisure', P: 'Public sector and education', O: 'Other' };
const skillName = id => SKILLS.find(k => k.id === id)?.name || id;
const finePointer = () => matchMedia('(pointer: fine)').matches;
const crumb = (href, t) => `<div class="crumb"><a href="${href}">← ${esc(t)}</a></div>`;
const right = (n, c) => c.lo != null ? n >= c.lo && n <= c.hi : Math.abs(n - c.v) <= (c.tol || 0) + 1e-9;
// The number check of a played case. The unit stands after “, in ” at the end of its question, and may start with a word such as crore.
const SCALE = { thousand: 1e3, lakh: 1e5, million: 1e6, crore: 1e7, billion: 1e9 };
const unitOf = ch => (ch.q.match(/, in (.+)$/) || [])[1] || '', scaleOf = u => SCALE[u.replace(/^₹\s*/, '').split(' ')[0]] || 1;
const inUnit = (v, ch) => { const u = unitOf(ch); return withUnit(/dollar|pound|euro/.test(u) ? nw.format(v) : n0(v), u); };
const sumText = (v, ch) => { const u = unitOf(ch); return `${ch.q}: ${/dollar|pound|euro/.test(u) ? nw.format(v) : n0(v)}`; };
// The whole number where the box asks for crore, or 0.25 for 25%, is the same answer. Read it the way that makes it right.
const asAsked = (n, ch) => { const u = unitOf(ch), by = scaleOf(u); return [n, by > 1 ? n / by : n, u === '%' ? n * 100 : n].find(v => right(v, ch)) ?? n; };

/* ------------------------------------------------------------------ the 14-day plan */
let planDay = null;   // the day you chose to look at; otherwise the plan opens on the next one with something to do
addEventListener('hashchange', () => { if (planDay != null && dayDone(planDay)) planDay = null; });
const PAGE_WORD = { structures: 'Drill', exhibits: 'Drill', guesstimates: 'Drill', maths: 'Drill', interview: 'Live', progress: 'Review', 'find-a-case': 'Casebook' };
function task(d, i) {
  const [k, a, b] = PLAN[d].x[i], tick = LS.get('ck.plan', {})[d + '-' + i];
  const auto = k === 'l' ? Store.learned.has(a) : k === 'p' ? completed(a) : false;
  return {
    done: tick != null ? !!tick : auto, kind: k,
    href: k === 'l' ? '#lesson-' + a : k === 'p' ? '#play-' + a : k === 'r' ? '#' + a : '',
    word: k === 'l' ? 'Read' : k === 'p' ? 'Play' : k === 'r' ? PAGE_WORD[a] || '' : '',
    text: k === 'l' ? LESSON[a]?.title || a : k === 'p' ? MOCK[a]?.title || a : k === 'r' ? b : a
  };
}
const dayTasks = d => PLAN[d].x.map((_, i) => task(d, i));
const dayDone = d => dayTasks(d).every(t => t.done);
function nextTask() {
  for (let d = 0; d < PLAN.length; d++) { const t = dayTasks(d).find(t => !t.done && t.href); if (t && !dayDone(d)) return { d, t }; }
  return null;
}
function plan(el) {
  const d = planDay ?? nextTask()?.d ?? 0, ts = dayTasks(d);
  el.innerHTML = `<div class="planner"><div class="days" role="group" aria-label="Days">${PLAN.map((p, i) => {
    const x = dayTasks(i), n = x.filter(t => t.done).length, all = n === x.length;
    return `<button type="button" class="dayc${all ? ' done' : ''}" data-act="plan-day" data-d="${i}" aria-pressed="${i === d}" aria-label="Day ${i + 1}: ${esc(p.t)}. ${n} of ${x.length} done"><b>${i + 1}</b><span>${esc(p.t)}</span><span class="cnt">${all ? 'Done' : n ? `${n} of ${x.length}` : plural(x.length, 'task')}</span></button>`;
  }).join('')}</div>
  <div class="dayt"><h3>Day ${d + 1}: ${esc(PLAN[d].t)}</h3><ul class="tasks">${ts.map((t, i) => `<li class="${t.done ? 'on' : ''}"><button type="button" class="box" data-act="plan-tick" data-d="${d}" data-i="${i}" aria-pressed="${t.done}" aria-label="Done: ${esc(t.text)}"></button>${t.href ? `<a href="${esc(t.href)}">${t.word ? `<span class="k">${t.word}</span> ` : ''}${esc(t.text)}</a>` : `<span style="padding:9px 0">${esc(t.text)}</span>`}</li>`).join('')}</ul>
  <p class="muted small" style="margin:auto 0 0">${dayDone(d) ? (d < PLAN.length - 1 ? 'All done. On to the next day.' : 'All done. Good luck with the interview.') : 'Lessons and cases tick themselves off once you finish them. Tick the rest yourself.'}</p></div></div>`;
}
function redrawPlans(focus) {
  for (const p of $$('.planbox')) if (p.offsetParent) { plan(p); if (focus) $(focus, p)?.focus({ preventScroll: true }); }
}

document.documentElement.classList.toggle('in-claude', IN_CLAUDE);   // Claude keeps its comment bubble in the bottom right corner

/* ------------------------------------------------------------------ home */
// The hero is a small case you can solve on the page: a gym that earns ₹3 lakh a month less than last year.
let hero = null;
const HERO_WHY = [
  ['A rival gym opened', 'A rival would take people at every hour. Here, almost all of them trained in the morning.'],
  ['The machines are broken', 'The evening crowd uses the same machines, and it stayed.'],
  ['The 6 am trainer left', '']
];
function heroHtml() {
  const h = hero, node = (k, title, sub, cls = '') => h[k] == null
    ? `<button type="button" class="node" data-act="hero" data-k="${k}">${title}<small>${sub[0]}</small></button>`
    : `<div class="node ${cls}">${title}<small>${sub[1]}</small></div>`;
  const s1 = h.rev || h.cost, open = h.rev;
  let ask = 'A gym earns ₹3 lakh a month less than it did last year. Where would you look first?', foot = '';
  if (h.cost && !h.rev) ask = 'Costs haven’t moved, so cross them off. What’s left?';
  if (open) ask = h.memb ? 'Almost everyone who left trained between 6 and 8 am. What’s your best guess?' : h.fee ? 'The fee is the same as before. What’s left?' : 'Revenue it is. Is it the number of members, or what they pay?';
  if (h.memb) {
    foot = h.why === 2
      ? `<p class="why" style="color:inherit;text-align:left"><b>Solved.</b> 140 members followed the trainer. Bring back a good 6 am class: 140 × ₹2,000 is ₹2.8 lakh a month.</p><div class="row" style="margin-top:12px"><a class="btn small primary" href="#play-hotel">Now try a longer one</a><button type="button" class="btn small" data-act="hero-again">Start again</button></div>`
      : `<div class="lvl flat" style="--n:3">${HERO_WHY.map(([t], i) => h.wrong?.includes(i) ? `<div class="node bad">${t}</div>` : `<button type="button" class="node" data-act="hero" data-k="why" data-v="${i}">${t}</button>`).join('')}</div>${h.why != null ? `<p class="why" role="status">${HERO_WHY[h.why][1]}</p>` : ''}`;
    if (h.why === 2) ask = 'The morning trainer left in March, and the morning members went too.';
  }
  return `<p class="ask1" id="hero-ask" tabindex="-1" aria-live="polite">${ask}</p>
  <div style="margin-top:16px"><div class="root">Profit: ₹8 lakh → ₹5 lakh a month</div>
  <ul class="lvl" style="--n:2"><li>${node('rev', 'Revenue', ['how much came in?', '₹20 lakh → ₹17 lakh'], 'good')}</li><li>${node('cost', 'Costs', ['what was spent?', '₹12 lakh, no change'], 'bad')}</li></ul>
  ${open ? `<ul class="lvl sub" style="--n:2"><li>${node('memb', 'Members', ['how many?', '1,000 → 850'], 'good')}</li><li>${node('fee', 'Monthly fee', ['how much each?', '₹2,000, no change'], 'bad')}</li></ul>` : ''}${s1 ? '' : '<p class="tap">Tap a box to open it.</p>'}</div>
  <div class="btm">${foot}</div>`;
}
function heroPick(t) {
  const k = t.dataset.k;
  if (k === 'why') { const v = Number(t.dataset.v); hero.why = v; if (v !== 2) hero.wrong = [...(hero.wrong || []), v]; }
  else hero[k] = 1;
  $('#hero-sheet').innerHTML = heroHtml(); $('#hero-ask').focus({ preventScroll: true });
}
const CLIP = '<svg class="clip" viewBox="0 0 74 44" aria-hidden="true"><path d="M24 20V9a5 5 0 0 1 5-5h16a5 5 0 0 1 5 5v11" fill="none" stroke="#8b8379" stroke-width="4"/><path class="c1" d="M6 18h62l5 24H1z"/><path class="c2" d="M6 18h62l1 5H5z"/></svg>';
const PEN = '<svg class="pen" viewBox="0 0 270 90" aria-hidden="true"><g transform="rotate(-14 135 45)"><path d="M8 47l26-7v14z" fill="#c9c2b8"/><path d="M8 47l9-2.4v4.8z" fill="#1d3fbb"/><rect x="34" y="37" width="150" height="20" fill="#f7f4ef"/><rect x="34" y="37" width="150" height="6" fill="#fff"/><rect x="34" y="52" width="150" height="5" fill="#ddd6cb"/><rect x="184" y="35" width="72" height="24" rx="3" fill="#1d3fbb"/><rect x="184" y="35" width="72" height="7" rx="3" fill="#4563e0"/><rect x="196" y="29" width="54" height="7" rx="3" fill="#16308f"/><rect x="256" y="41" width="7" height="12" rx="2" fill="#16308f"/></g></svg>';
// One of each drill, picked by the date, so everybody gets the same set on the same day.
function todaySet() {
  const n = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5), p = (a, k) => a[(n * k) % a.length];
  const s = p(STRUCT, 3), x = p(EXHIBITS, 5), g = p(GUESS, 4), sprint = Store.sessions.some(y => y.caseId === 'maths' && y.date === dayKey());
  return [
    ['#structure-' + s.id, 'Structure', s.title, done('s-' + s.id) != null], ['#exhibit-' + x.id, 'Chart', x.title, done('x-' + x.id) != null],
    ['#guess-' + g.id, 'Guesstimate', g.q, done('g-' + g.id) != null], ['#maths', 'Maths', 'Ten sums, no calculator', sprint]
  ];
}
const HEAT_FIRMS = ['BCG', 'Bain', 'McKinsey', 'Kearney', 'Accenture', 'EY-Parthenon', 'Deloitte'];
function heatHtml() {
  const max = Math.max(...HEAT_FIRMS.flatMap(f => CASE_TOPICS.map(t => CASES.filter(c => c[4] === f && c[1] === t).length)));
  return `<div class="scroll" tabindex="0" role="region" aria-label="Cases by firm and type"><table class="heat"><thead><tr><th><span class="sr">Firm</span></th>${CASE_TOPICS.map(t => `<th scope="col">${esc(TOPIC[t].name)}</th>`).join('')}<th scope="col">All</th></tr></thead><tbody>${HEAT_FIRMS.map(f => {
    const row = CASE_TOPICS.map(t => CASES.filter(c => c[4] === f && c[1] === t).length);
    return `<tr><th scope="row">${esc(f)}</th>${row.map((n, i) => `<td>${n ? `<a href="#find-a-case" style="--v:${Math.round(5 + 40 * n / max)}" data-act="find" data-firm="${esc(f)}" data-type="${CASE_TOPICS[i]}" aria-label="${esc(f)}, ${esc(TOPIC[CASE_TOPICS[i]].name)}: ${plural(n, 'case')}">${n}</a>` : '<i>0</i>'}</td>`).join('')}<td><a href="#find-a-case" style="--v:0" data-act="find" data-firm="${esc(f)}" aria-label="All ${row.reduce((a, b) => a + b, 0)} from ${esc(f)}">${row.reduce((a, b) => a + b, 0)}</a></td></tr>`;
  }).join('')}</tbody></table></div>`;
}
const spineHeight = n => clamp(Math.round(n.length * 8.6) + 36, 132, 246) + [0, 14, 30, 8, 22][(n.length * 7 + n.charCodeAt(0)) % 5];
const shelf = () => `<div class="shelfbox"><ul class="shelf">${SCHOOLS.map(s => `<li><a class="spine r-${s.r}" style="--ht:${spineHeight(s.n)}px" href="#school-${slug(s.n)}">${esc(s.n)}</a></li>`).join('')}<li class="end" aria-hidden="true"></li></ul></div><ul class="key">${REGIONS.map(([k, n]) => `<li><i class="r-${k}"></i>${esc(n)}</li>`).join('')}</ul>`;
function home() {
  if (!hero) hero = {};
  const next = nextTask(), started = next && (next.d > 0 || dayTasks(0).some(t => t.done));
  const set = todaySet();
  $('#v-home').innerHTML = `<div class="hero"><div class="wrap"><div>
    <h1>Get good at case interviews</h1>
    <p>Live interviews you do out loud, with a new case each time. ${MOCKS.length} cases to play, short lessons, drills for every day, and the casebooks of ${SCHOOLS.length} top business schools.</p>
    <div class="row">${next ? `<a class="btn primary" href="${esc(next.t.href)}">${started ? `Go on with day ${next.d + 1}` : 'Start the 14-day plan'}</a>` : '<a class="btn primary" href="#interview">Do a live interview</a>'}<a class="btn" href="#practice">Play a case</a></div>
    ${started ? `<p style="font-size:16px;margin:14px 0 0">Next: ${esc(next.t.text)}</p>` : ''}${Store.sessions.length ? `<p style="font-size:16px;margin:${started ? 4 : 14}px 0 0">${esc(api.Versus.short())} <a href="#progress">See your progress</a></p>` : ''}
  </div><div class="sheetbox">${CLIP}<div class="sheet" id="hero-sheet">${heroHtml()}</div>${PEN}</div></div></div>
  <div class="band"><div class="wrap"><div class="headrow"><div><h2>14 days, from first lesson to full interviews</h2><p>Two or three hours a day. Cross off what you’ve done and skip what you know.</p></div></div><div class="planbox"></div></div></div>
  <div class="band blue"><div class="wrap"><div class="headrow"><div><h2>Today’s set</h2><p>One of each, about 25 minutes. It changes every day.</p></div></div>
  <ul class="today">${set.map(([href, k, t, ok]) => `<li><a href="${esc(href)}"><span>${k}</span><b>${esc(t)}</b><span class="tk">${ok ? 'Done ✓' : 'Start'}</span></a></li>`).join('')}</ul></div></div>
  <div class="band"><div class="wrap"><div class="headrow"><div><h2>Which firm asks what</h2><p>${CASES.length} cases from 12 Indian casebooks, sorted by type. In ${CASES.filter(c => c[4]).length} of them the student named the firm. Choose a number to see those cases and the pages they’re on.</p></div><a class="btn ghost" href="#find-a-case">Open the case finder</a></div>${heatHtml()}</div></div>
  <div class="band grey"><div class="wrap"><div class="headrow"><div><h2>Casebooks from ${SCHOOLS.length} schools</h2><p>Choose a spine to see its editions and where to open them.</p></div><a class="btn ghost" href="#casebooks">See the list</a></div>${shelf()}</div></div>`;
  plan($('#v-home .planbox'));
}

/* ------------------------------------------------------------------ practice */
const H = { topic: '', level: '', hide: false };
// The address names the type you’re looking at, so that a reload or a saved link brings you back to it.
const nameTab = () => { try { history.replaceState(history.state, '', '#practice' + (H.topic ? '-' + H.topic : '')); } catch { /* only the address stays as it was */ } };
const MINI = '<svg width="92" height="44" viewBox="0 0 92 44" aria-hidden="true"><path d="M3 2v39h87" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M14 40V25M31 40V18M48 40V12M65 40V21M82 40V31" stroke="currentColor" stroke-width="8"/></svg>';
function hub(topic, back) {
  if (topic) { if (topic !== H.topic || !back) H.level = ''; H.topic = topic; }
  const saved = LS.get('cpd.run', null), live = S.run?.status === 'live';
  const nS = STRUCT.filter(s => done('s-' + s.id) != null).length, nX = EXHIBITS.filter(s => done('x-' + s.id) != null).length, nG = GUESS.filter(s => done('g-' + s.id) != null).length;
  const best = Store.sessions.filter(s => s.caseId === 'maths').sort((a, b) => b.overall - a.overall)[0];
  const own = AI.state === 'off';
  $('#hub').innerHTML = `<h1>Practice</h1>
  <div class="hub"><div class="live"><h2>Live interview</h2>
    <p>The interviewer speaks and you answer out loud, or you both type. ${own ? 'Every case is new' : 'Claude writes a new case each time'}, of a kind that comes up in the casebooks of ${BOOK_SCHOOLS.size} top schools. It answers only what you ask, checks your sums, and gives you a scorecard and a recap at the end.</p>
    <div class="talk" aria-hidden="true"><span class="i">Profit fell 25% this year, but the number of members didn’t. Where would you start?</span><span class="c">Is it all 40 gyms, or only some of them?</span><span class="i">Good question. It’s the 12 newest ones.</span></div>
    <div class="row">${live ? '<a class="btn primary" href="#interview">Go back to your interview</a>' : saved?.run?.status === 'live' && Date.now() - saved.at < 12 * 36e5 ? `<button class="btn primary" type="button" data-act="resume">Go on with “${esc(saved.run.title)}”</button><a class="btn" href="#interview">Set up a new one</a>` : `<a class="btn primary" href="#interview">Set up an interview</a>`}${Own.on ? '<a class="btn" href="#own-claude">Use my own Claude</a>' : ''}</div></div>
  <div class="tiles">
    <a class="tile" href="#maths"><b>Maths sprint</b><span>${best ? `Ten questions. Your best is ${best.drill?.correct ?? '–'} right.` : 'Ten questions, no calculator.'}</span><div class="pic">15% of ₹2,400 crore = ?</div></a>
    <a class="tile" href="#guesstimates"><b>Guesstimates</b><span>${nG ? `${nG} of ${GUESS.length} done.` : 'Work it out, then compare with ours.'}</span><div class="pic">How many balls fit in an auto-rickshaw?</div></a>
    <a class="tile" href="#structures"><b>Structures</b><span>${nS ? `${nS} of ${STRUCT.length} done.` : 'Three issue trees. Pick the best.'}</span><div class="pic">Profit → revenue, costs … or?</div></a>
    <a class="tile" href="#exhibits"><b>Charts</b><span>${nX ? `${nX} of ${EXHIBITS.length} done.` : 'Say what matters in one line.'}</span><div class="pic">${MINI}</div></a>
  </div></div>
  <div class="headrow" style="margin-bottom:14px"><div><h2 id="cases-h" tabindex="-1">Cases to play</h2><p style="max-width:44em">${casesOf(CASE_TOPICS[0]).length} of each type, from easy to challenging. You’re the candidate: answer each question out loud or by typing, hear or read a strong answer, and rate yourself. Every case ends with a scorecard and a recap.</p></div><label class="f">Level<select id="hub-level"><option value="">Any</option>${Object.values(LEVEL).map(l => `<option${H.level === l ? ' selected' : ''}>${l}</option>`).join('')}</select></label></div>
  <div class="filters"><div class="chips scroll" id="hub-types" role="group" aria-label="Type of case">${[['', 'All types'], ...CASE_TOPICS.map(t => [t, TOPIC[t].name])].map(([k, n]) => `<button type="button" data-act="hub-topic" data-k="${k}" aria-pressed="${H.topic === k}">${esc(n)}</button>`).join('')}</div></div>
  <div class="hubbar"><div id="hub-talk"></div><div id="hub-n"></div></div>
  <div id="hub-list"></div>`;
  hubTalk(); hubList();
  const box = $('#hub-types'), on = $('[aria-pressed=true]', box); if (on && H.topic) box.scrollLeft += on.getBoundingClientRect().left - box.getBoundingClientRect().left - (box.clientWidth - on.offsetWidth) / 2;   // on a phone the row of types scrolls sideways
}
// Down to the list: to the case you have just left, or to its heading.
function showCases(last) {
  const a = last && $(`#hub-list .t[href="#play-${last}"]`), h = $('#cases-h');
  (a ? a.closest('.crow') : h).scrollIntoView({ block: a ? 'center' : 'start' }); (a || h).focus({ preventScroll: true });
}
// Talk or type in the written cases: the same choice as in the live interviews.
function hubTalk() {
  const box = $('#hub-talk'); if (!box) return; const m = VO.mouth, ear = DICT.d, on = talks();
  const html = !m && !ear ? (VO.known ? `<p>${IN_CLAUDE ? 'You read and type here. To talk, open this page in Chrome, Edge or the Claude desktop app.' : 'This browser can’t speak or listen, so you read and type. To talk, open this page in Chrome, Edge or Safari.'}</p>` : '')
    : `<span id="ht-l">How you answer</span><div class="seg" role="group" aria-labelledby="ht-l">${[[1, ear ? 'Talk' : 'Listen and type'], [0, ear ? 'Type' : 'Read and type']].map(([k, w]) => `<button type="button" data-act="hub-talk" data-k="${k}" aria-pressed="${on === !!k}">${w}</button>`).join('')}</div>
    <p>${on ? `${m ? 'You hear the interviewer and the strong answers' : 'The interviewer’s lines appear as text'}${ear ? ', and you answer out loud' : ''}.` : 'You read and type.'}${on && m ? ' <a href="#interview">Voice and speed</a>' : ''}</p>`;
  if (box.dataset.now === html) return;
  const k = box.contains(document.activeElement) ? document.activeElement.dataset.k : null; box.dataset.now = html; box.innerHTML = html;
  if (k != null) $(`[data-act="hub-talk"][data-k="${k}"]`, box)?.focus({ preventScroll: true });
}
// One type: all its cases, level by level. All types: the next case of every level from each one, or all of the level you chose.
function hubList() {
  const part = LS.get('ck.play', {}), count = ms => ms.filter(m => completed(m.id)).length, fits = (H.topic ? casesOf(H.topic) : MOCKS).filter(m => !H.level || m.difficulty === H.level), ready = count(fits);
  $('#hub-n').innerHTML = `<span role="status"><b>${ready} of ${fits.length}</b> completed</span>${ready || H.hide ? `<label class="tick2"><input type="checkbox" id="hub-hide"${H.hide ? ' checked' : ''}>Hide completed</label>` : ''}`;
  const row = m => {
    const on = completed(m.id), b = bestPlay(m.id), t = part[m.id]?.turns || [], all = m.answers, left = t.length && t.length === all && t[all - 1].r == null;
    const how = t.length ? `<span class="part">${left ? 'Rate your last answer to finish it' : `${t.length} of ${all} answers given`}</span>` : '';
    return `<li class="crow${on ? ' did' : ''}"><button class="box" type="button" data-act="case-done" data-id="${esc(m.id)}" aria-pressed="${on}" aria-label="Completed: ${esc(m.title)}"></button><div class="t1"><a class="t" href="#play-${esc(m.id)}">${esc(m.title)}</a>${on ? (b ? `<a class="cmp" href="#score-${esc(b.id)}">${esc(completedText(m.id))}</a>` : `<span class="cmp">${esc(completedText(m.id))}</span>`) : ''}${how}</div><span class="ms">${H.topic ? '' : `<span>${esc(m.difficulty)}</span>`}<span>${m.minutes} min</span><span>${esc(m.industry)}</span></span><span class="acts"><a href="#play-${esc(m.id)}"${on && !t.length ? ` data-act="play-again" data-id="${esc(m.id)}"` : ''} aria-label="${t.length ? 'Go on with' : on ? 'Play again:' : 'Play'} ${esc(m.title)}">${t.length ? 'Go on' : on ? 'Play again' : 'Play'}</a><a class="rd" href="#mock-${esc(m.id)}" aria-label="Read ${esc(m.title)}">Read</a></span></li>`;
  };
  $('#hub-list').classList.toggle('bytype', !!H.topic);
  $('#hub-list').innerHTML = (H.topic ? LEVELS.map(l => [l, fits.filter(m => m.difficulty === l)]) : CASE_TOPICS.map(t => [TOPIC[t].name, fits.filter(m => m.topic === t), t])).filter(g => g[1].length).map(([name, ms, t], i) => {
    const open = H.hide ? ms.filter(m => !completed(m.id)) : ms, show = H.topic || H.level ? open : onePerLevel(open);
    return `<section aria-labelledby="cg-${i}"><div class="ghead"><h3 id="cg-${i}">${esc(name)}</h3><span>${count(ms)} of ${ms.length} completed</span>${t ? `<button class="link" type="button" data-act="hub-all" data-k="${t}">See all<span class="sr"> ${casesOf(t).length} ${esc(topicWord(t))}${t === 'guesstimate' ? 's' : ' cases'}</span></button>` : ''}</div>
    ${show.length ? `<ul class="clist">${show.map(row).join('')}</ul>` : '<p class="alldone">You’ve completed all of these.</p>'}</section>`;
  }).join('');
}

/* ------------------------------------------------------------------ played cases */
// P is the case on the screen: turns holds your answers so far; pos and k point into its conversation and its cues.
// pan is what the panel is for: 'how' (talk or type?), 'cue' (your turn), 'rate' or 'over'. say holds the lines that still have to be read out.
let P = null, playClock = null, playLast = 0;
const canTalk = () => !!(VO.mouth || DICT.d), talks = () => !!VO.set.talk && canTalk();
function play(id) {
  const m = MOCK[id], saved = LS.get('ck.play', {})[id] || {};
  if (!m.flow && P) { leavePlay(); P = null; }   // the case you had open is saved before this one takes its place
  if (!caseHere(id, $('#v-play'))) return;
  if (P?.id !== id) P = { id, m, cues: CUES[id] || [], turns: saved.turns || [], sec: saved.sec || 0, rest: saved.rest || 0, scratch: saved.scratch || '', draft: saved.draft || '', at: saved.at || Date.now(), over: null };
  $('#v-play').innerHTML = `<div class="iv"><div class="ivbar"><h1 class="ttl">${esc(m.title)}<small>${esc([TOPIC[m.topic].name, m.difficulty].join(' · '))}</small></h1><span class="clock" id="pclock" role="timer" aria-label="Time so far"></span><small class="oft" id="p-of"></small><button class="btn small ghost" type="button" data-act="ask">Ask a doubt</button><a class="btn small ghost" href="#practice-${esc(m.topic)}">Leave</a></div>
  <div class="chat" id="pchat" role="log" aria-live="polite" aria-label="Interview" tabindex="0"></div><div class="ivside" id="pfoot"></div></div>`;
  playLast = Date.now(); api.keepEnd($('#pchat')); Object.assign(P, { pos: 0, k: 0, n: 0, shown: [], say: [{ t: m.prompt, at: 'p' }], last: [], v: 'yours', read: false });
  for (const e of ['wheel', 'touchmove']) $('#pchat').addEventListener(e, () => { if (P) P.hand = 1; }, { passive: true });
  $('#pchat').innerHTML = `<div class="msg sys">${m.topic === 'guesstimate' ? 'You’ll get a question to estimate.' : 'You’re the candidate.'} Answer first, then compare. ${P.over ? 'You’ve finished this one.' : P.turns.length ? 'You’re back where you left off.' : completed(id) ? `You’ve done this one before: ${completedText(id).replace(/^C/, 'c')}.` : ''}</div>` + bubble('i', 'Interviewer', m.prompt, 'p');
  walk();
  clearInterval(playClock); playClock = setInterval(tickPlay, 1000); tickPlay();
  const c = $('#pchat'); c.scrollTop = P.turns.length ? c.scrollHeight : 0;
}
// The clock runs while it's your turn. It stands still while you compare your answer with a strong one, so there is no hurry over those.
function tickPlay() {
  const now = Date.now(), add = document.hidden ? 0 : Math.min(2, (now - playLast) / 1000); playLast = now; if (!P) return;
  if (P.pan === 'cue') P.sec += add; else if (P.pan === 'rate') P.rest += add;
  const c = $('#pclock'); if (!c) return; const off = P.pan === 'rate'; c.textContent = mmss(P.sec); c.classList.toggle('off', off); $('#p-of').textContent = off ? 'paused' : `of ${P.m.minutes} min`;
}
function savePlay() {
  const all = LS.get('ck.play', {});
  if (P.over || !(P.turns.length || P.draft || P.scratch)) delete all[P.id];
  else all[P.id] = { turns: P.turns, sec: Math.round(P.sec), rest: Math.round(P.rest), scratch: P.scratch, draft: P.draft, at: P.at };
  LS.set('ck.play', all);
}
function leavePlay() {
  clearInterval(playClock); api.hush(); stopSpeaking(); if (!P) return;
  P.draft = $('#cue-a')?.value || ''; savePlay();
}
const bubble = (cls, who, text, at) => `<div class="msg ${cls}"${at != null ? ` data-at="${at}"` : ''}><span class="who">${esc(who)}</span><span class="say1">${esc(text)}</span>${cls === 'strong' ? api.HEAR : ''}</div>`;
// Adds to the conversation and scrolls so that the first new line is at the top. Show the panel for your turn first: it takes some of the height.
function say(html) {
  const c = $('#pchat'), from = c.children.length; c.insertAdjacentHTML('beforeend', html);
  const first = c.children[from]; if (first) c.scrollTop = first.offsetTop - c.offsetTop - 14;
  // Almost all of the question, or of everything new, fits: show it to the end.
  for (const e of [$$('#pchat .msg.i').pop(), c.lastElementChild]) { const under = e ? e.offsetTop + e.offsetHeight - c.offsetTop - c.scrollTop - c.clientHeight : 0; if (under > 0 && under < 32) c.scrollTop += under + 8; }
  c.was = c.clientHeight;
}
// On a phone the new lines often don't fit. The conversation goes along with the voice, unless you have scrolled it yourself.
function follow(at) {
  const c = $('#pchat'), e = at != null && !P.hand && $(`[data-at="${at}"]`, c); if (!e) return;
  const x = e.nextElementSibling, end = x?.matches('.exhibit') ? x : e, top = e.offsetTop - c.offsetTop;
  if (top < c.scrollTop || end.offsetTop + end.offsetHeight - c.offsetTop > c.scrollTop + c.clientHeight) c.scrollTo({ top: top - 14, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}
function turnHtml(turn, cue, strong) {
  const ch = cue[2];
  const mine = turn.skip ? 'You asked to see the answer.' : [turn.t, turn.n != null ? sumText(turn.n, ch) : ''].filter(Boolean).join('\n');
  const verdict = ch && !turn.skip ? `<div class="mnote" style="align-self:flex-end">${turn.ok ? `<span class="ok">Your number is right.</span>` : `<span class="no">Your number is off.</span> ${esc(sumText(ch.v, ch))}.`}</div>` : '';
  return bubble('c', 'You', mine) + verdict + bubble('strong', 'A strong answer', strong, 's' + P.n);
}
// Goes on with the conversation until it’s your turn again.
function walk() {
  let html = '', quiet = false; const { m, cues, turns } = P; P.hand = 0;
  while (P.pos < m.flow.length) {
    const [who, text, ex] = m.flow[P.pos];
    if (who === 'c') {
      const cue = cues[P.k];
      if (!cue) { html += bubble('c', 'You', text); P.shown.push(['You', text]); P.k++; P.pos++; quiet = true; continue; }
      const turn = turns[P.n];
      if (!turn) { P.say.push({ t: cue[1] }); askTurn(cue); say(html); if (P.pan === 'cue') readTurn(); return; }
      html += turnHtml(turn, cue, text); P.shown.push(['Student', turn.skip ? '(asked to see the answer)' : turn.t + (turn.n != null ? ` [${turn.n}]` : '')], ['Strong answer', text]); P.say = [];
      if (turn.r == null) { P.last = strongLines(turn, cue, text); askRate(); return say(html); }
      P.n++; P.k++; P.pos++; continue;
    }
    if (who === 'n') { html += `<div class="mnote"><b>Coach’s note</b>${esc(text)}</div>`; P.shown.push(['Coach’s note', text]); }
    else {
      const x = ex && m.exhibits?.[ex]; html += bubble('i', 'Interviewer', text, P.pos) + (x ? exhibitHtml(x) : ''); P.shown.push(['Interviewer', text + (x ? '\n' + exhibitText(x) : '')]);
      if (!(quiet && !x && text.length < 60)) P.say.push({ t: api.lineOf({ t: text, ex: x }), at: P.pos }); quiet = false;   // “Of course, take your time.” needs no voice
    }
    P.pos++;
  }
  const from = $('#pchat').children.length; say(html); finishPlay(from);
}
const MIC = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 15a4 4 0 0 0 4-4V6a4 4 0 1 0-8 0v5a4 4 0 0 0 4 4Zm7-4a7 7 0 0 1-14 0M12 18v4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function askTurn([skill, text, ch]) {
  const total = P.cues.filter(Boolean).length, on = talks(), ear = on && !!DICT.d;
  P.pan = canTalk() && !VO.set.asked && !P.turns.length && !P.draft ? 'how' : 'cue';
  if (P.pan === 'how') {   // your first case: choose once, and change it whenever you like
    $('#pfoot').innerHTML = `<div class="cue"><div class="hd"><b tabindex="-1">Do you want to talk or type?</b></div>
    <p>${VO.mouth ? 'Talk, and the interviewer speaks to you. ' : ''}${DICT.d ? 'You answer out loud, as in a real interview' : 'You type your answers'}${VO.mouth ? ', and after each answer you hear a strong one' : ''}. The text stays on the screen, and you can switch at any time.</p>
    <div class="acts"><button class="btn dark talkbtn" type="button" data-act="play-how" data-k="1">${MIC}<span>${DICT.d ? 'Talk' : 'Listen and type'}</span></button><button class="btn" type="button" data-act="play-how" data-k="0">${DICT.d ? 'Type' : 'Read and type'}</button></div>
    ${DICT.d?.kind === 'browser' ? `<p class="mn">${esc(api.micNote)}</p>` : ''}</div>`;
    return;
  }
  const box = `<textarea id="cue-a" rows="${on ? 2 : 3}" aria-labelledby="cue-q" placeholder="${ear ? api.SAID_HERE : 'Say it as you would out loud. Enter sends, Shift+Enter starts a new line.'}"></textarea>
  ${ch ? `<label class="nq">${esc(ch.q)}<input type="text" inputmode="decimal" id="cue-n" autocomplete="off"></label>` : ''}<div id="cue-msg" role="alert"></div>`, head = `<div class="hd"><b>Your turn</b><span>${P.n + 1} of ${total} · ${esc(skillName(skill))}</span></div><p id="cue-q">${esc(text)}</p>`;
  $('#pfoot').innerHTML = on ? `<form class="cue talks" id="cue" data-v="yours">${voiceBar()}${head}${box}
  <div class="acts">${ear ? `<button class="btn dark talkbtn" id="p-talk" type="button" data-act="play-talk">${MIC}<span>Talk</span></button><button class="btn ghost hide" id="p-edit" type="button" data-act="play-edit">Edit first</button>` : ''}<button class="btn primary" id="cue-go" type="submit" aria-label="Compare with a strong answer">Compare</button><button class="btn ghost" id="p-skip" type="button" data-act="play-skip">Just show me</button></div></form>`
    : `<form class="cue" id="cue">${head}${box}
  <div class="row"><button class="btn primary" type="submit" aria-label="Compare with a strong answer">Compare<span class="wide"> with a strong answer</span></button><button class="btn ghost mic" type="button" data-act="speak" data-for="#cue-a" aria-pressed="false">Speak</button><button class="btn ghost" type="button" data-act="play-skip">Just show me</button>${canTalk() ? `<button class="btn ghost" type="button" data-act="play-how" data-k="1">${DICT.d ? 'Talk instead' : 'Read it to me'}</button>` : ''}</div></form>`;
  $('#cue-a').value = P.draft; P.draft = '';
  if (!on && P.n && finePointer()) $('#cue-a').focus({ preventScroll: true });
  pState('yours'); tickPlay();
}
/* ---- talking in a played case: the interviewer and the strong answers are read out loud, and you answer by talking */
const voiceBar = () => `<div class="tbar"><span class="tstate" id="p-state" role="status"></span><span class="tbtns">${VO.mouth ? `<button class="btn small ghost" type="button" data-act="play-repeat">Repeat</button><button class="btn small ghost" type="button" data-act="play-mute">${api.muteHtml()}</button>` : ''}<button class="btn small ghost" type="button" data-act="play-how" data-k="0">${DICT.d ? 'Type<span class="wide"> instead</span>' : 'Read<span class="wide"> it myself</span>'}</button></span></div>`;
// What the panel shows: someone is speaking, it's your turn, the microphone is opening, or it is listening.
function pState(v, msg) {
  const f = $('#pfoot .talks'); if (!P || !f) return;
  P.v = f.dataset.v = v; const cue = P.pan === 'cue', ear = !!DICT.d, full = !!$('#cue-a')?.value.trim(), show = (id, ok) => $(id)?.classList.toggle('hide', !ok), b = $('#p-talk');
  if (b) { b.disabled = v === 'opening'; b.classList.toggle('on', v === 'listening'); b.lastElementChild.textContent = v === 'listening' ? 'Done' : full ? 'Go on talking' : 'Talk'; }
  show('#p-edit', v === 'listening'); show('#cue-go', v !== 'listening' && (full || !ear)); show('#p-skip', v !== 'listening' && !(ear && full));
  $('#pchat').setAttribute('aria-live', VO.mouth && VO.set.on ? 'off' : 'polite');   // or a screen reader would talk over the interviewer
  $('#p-state').textContent = msg || (cue ? api.stateLine(v, ear, full && 'compare') : v === 'speaking' ? 'This is a strong answer' : 'Now compare it with yours');
}
// Reads lines out loud, one after the other. b is the second voice, for the strong answers.
async function readAloud(parts) {
  P.last = parts; P.read = false; if (!talks()) return;
  const me = P, my = ++VO.n; let code = '', how = 'done';
  if (VO.mouth && VO.set.on && parts.length) {
    P.read = true; pState('speaking');
    for (const p of parts) {
      follow(p.at); try { how = await VO.mouth.speak(p.t, p.b ? api.secondVoice() : VO.set); VO.fails = 0; } catch (e) { how = 'failed'; code = e?.code || 'unavailable'; }
      if (my !== VO.n || P !== me) return;   // you cut in, or went somewhere else
      if (how !== 'done') break;
    }
  }
  pState('yours', api.voiceFailed(code)); if (P.pan !== 'cue') return;
  if (api.idle() || document.activeElement.closest('.tbtns')) $('#p-talk')?.focus({ preventScroll: true });
  if (how === 'done' && VO.set.auto && DICT.d?.kind === 'browser' && !document.hidden && !$('#cue-a').value.trim()) setTimeout(() => { if (my === VO.n && P === me && P.v === 'yours') playTalk(); }, 250);
}
const readTurn = () => readAloud(P.say.splice(0));
async function playTalk() {
  if (P?.pan !== 'cue' || !DICT.d || !$('#p-talk') || P.v === 'opening') return;
  if (DICT.listening) { await stopSpeaking(); if ($('#cue-a')?.value.trim()) answerTurn(false); else pState('yours', 'I didn’t catch anything. Press Talk and say it again.'); return; }
  api.hush(); if (!api.micTold(playTalk)) { pState('yours'); return; }
  $('#cue-msg').innerHTML = ''; const go = api.listen($('#cue-a')); if (!DICT.listening) pState('opening');
  await go;
}
// Draws the panel again, for example when you switch between talking and typing. What you have written stays.
function drawPanel() {
  if (P.pan === 'rate') { askRate(); return; }
  const n = $('#cue-n')?.value || '', a = $('#cue-a'), had = a && document.activeElement === a ? a.selectionStart : null; P.draft = a ? a.value : P.draft;
  askTurn(P.cues[P.k]); if (n && $('#cue-n')) $('#cue-n').value = n;
  if (had != null && $('#cue-a')) { $('#cue-a').focus({ preventScroll: true }); $('#cue-a').setSelectionRange(had, had); }
}
// The voice can turn up after the page has been drawn: on a direct link, and in Claude.
function voiceReady() {
  if (S.view === 'hub') { hubTalk(); return; }
  if (S.view !== 'play' || !P || P.over || DICT.listening || ['speaking', 'opening'].includes(P.v)) return;
  drawPanel(); if (P.pan === 'cue' && talks() && !P.read) readAloud(P.say.length ? P.say.splice(0) : P.last);
}
// The number you said, in the unit that the box asks for. “One point one crore” and “1.1” are the same answer there.
// A question such as “Months until the money is back” asks for a time, and “two years” answers it too.
const SPAN = { minutes: [0, 1], hours: [0, 60], days: [0, 1440], weeks: [0, 10080], months: [1, 1], years: [1, 12] };
const timeOf = ch => { const u = unitOf(ch); return SPAN[u] ? u : (ch.q.toLowerCase().match(/^(?:working )?(minutes|hours|days|weeks|months|years)\b/) || [])[1]; };
function saidNumbers(t, ch) {
  const u = unitOf(ch), by = scaleOf(u), time = timeOf(ch), out = [], add = v => { v = Number(v.toPrecision(6)); if (!out.includes(v)) out.push(v); };
  for (const x of window.CK_SIM.numbers(t)) {
    if (x.weak || x.of) continue; let v = x.v;
    if (u === '%') { if (x.k ? x.k !== '%' : x.s) continue; if (!x.k && v < 1) v *= 100; }
    else if (x.k === '%') continue;
    else if (x.k === 't') { if (!time || SPAN[x.w][0] !== SPAN[time][0]) continue; v *= SPAN[x.w][1] / SPAN[time][1]; }
    else if (x.s) v /= by;
    else if (by > 1 && v >= (by > 1e5 ? 1e5 : by > 1e3 ? 1e4 : by)) { if (by === 1e3) add(v); v /= by; }   // “40,00,000” where crore are asked for is 0.4. “1,250” where thousands are asked for can mean either
    add(v);
  }
  return out.slice(-6);
}
const strongLines = (turn, cue, text) => { const ch = cue[2]; return [...(ch && !turn.skip ? [{ t: turn.ok ? 'Your number is right.' : `We get a different number: ${inUnit(ch.v, ch)}.` }] : []), { t: text, b: 1, at: 's' + P.n }]; };
async function answerTurn(skip) {
  const cue = P.cues[P.k], ch = cue[2]; api.hush(); await stopSpeaking();
  if (!$('#cue')) return;
  const t = $('#cue-a').value.trim(), raw = $('#cue-n')?.value.trim() || '', n = toNum(raw), tell = m => { $('#cue-msg').innerHTML = `<p class="no">${esc(m)}</p>`; };
  if (!skip) {
    if (ch && !raw && t) {   // you said the number, so you only have to say which one it was
      const ns = saidNumbers(t, ch);
      if (ns.length) { $('#cue-msg').innerHTML = `<div class="picks" role="group" aria-labelledby="pick-q"><span id="pick-q">${ns.length > 1 ? 'Which of these is your answer?' : 'Is this your answer?'}</span>${ns.map(v => `<button class="btn" type="button" data-act="play-num" data-v="${v}">${esc(inUnit(v, ch))}</button>`).join('')}</div>`; pState('yours', 'Choose your number, or type it.'); $('#cue-msg button').focus({ preventScroll: true }); $('.picks').scrollIntoView({ block: 'nearest' }); return; }
    }
    if (ch && !isFinite(n)) { tell(raw ? 'Enter the number in digits only.' : 'Put your number in the box too.'); pState('yours'); $('#cue-n').focus(); return; }
    if (!t && !ch) { tell('Say or write a few words first, or choose “Just show me”.'); pState('yours'); if (!talks()) $('#cue-a').focus(); return; }
  }
  const v = ch ? asAsked(n, ch) : 0, turn = skip ? { t: '', skip: 1 } : { t: t.slice(0, 2500), ...(ch ? { n: v, ok: right(v, ch) ? 1 : 0 } : {}) };
  P.turns.push(turn); savePlay();
  const text = P.m.flow[P.pos][1];
  P.shown.push(['Student', skip ? '(asked to see the answer)' : t + (ch ? ` [${n}]` : '')], ['Strong answer', text]);
  P.pan = 'rate'; P.hand = 0; askRate(); say(turnHtml(turn, cue, text)); readAloud(strongLines(turn, cue, text));
}
const RATE = ['Missed it', 'Weak', 'Good enough', 'Strong', 'Nailed it'];
function askRate() {
  const skipped = P.turns[P.n].skip, on = talks(); P.pan = 'rate';
  $('#pfoot').innerHTML = skipped
    ? `<div class="cue${on ? ' talks' : ''}">${on ? voiceBar() : ''}<div class="hd"><b tabindex="-1">${on ? 'Listen' : 'Read it'}, then say it in your own words</b><span>This one counts as missed.</span></div><button class="btn primary" type="button" data-act="play-rate" data-r="1">Go on</button></div>`
    : `<div class="cue${on ? ' talks' : ''}" id="rate">${on ? voiceBar() : ''}<div class="hd"><b tabindex="-1">How close were you?</b><span>Be honest, it sets your skill scores.</span></div><div class="rate" role="group" aria-label="Rate your answer">${RATE.map((w, i) => `<button type="button" data-act="play-rate" data-r="${i + 1}" aria-label="${i + 1}: ${w}" title="${w}">${i + 1}</button>`).join('')}<span>1 is missed it, 3 is good enough, 5 is nailed it</span></div></div>`;
  $(on ? '#pfoot .hd b' : skipped ? '#pfoot .btn' : '#rate button')?.focus({ preventScroll: true });   // the space bar was your Talk button, so it must not land on a mark
  pState('yours'); tickPlay();
}
function rateTurn(r) {
  const turn = P?.turns[P.n]; if (!turn || turn.r != null) return;
  api.hush(); turn.r = clamp(r, 1, 5); P.n++; P.k++; P.pos++; savePlay(); walk();
}
function finishPlay(from) {
  const first = !P.over, n = P.turns.length; let saved; P.pan = 'over';
  if (first) { const rec = playRecord(); P.over = rec.id; savePlay(); saved = saveSession(rec); }
  $('#pchat').insertAdjacentHTML('beforeend', '<div class="msg sys over">End of interview</div>');
  $('#pfoot').innerHTML = `<section class="over2" aria-label="The interview is over"><h2 tabindex="-1">End of interview</h2><p>That was ${plural(n, 'answer')} in ${durLabel(P.sec)}. The whole conversation stays here, so scroll up if you want to read it again.</p><p class="state" role="status"><span class="ok">✓</span>Your scorecard is ready.</p><div id="play-vs"></div>
  <div class="row"><a class="btn primary" href="#score-${esc(P.over)}">See my scorecard and detailed result</a><a class="btn" href="#recap-${esc(P.over)}">Recap</a><a class="btn ghost" href="#play-${esc(P.id)}" data-act="play-again" data-id="${esc(P.id)}">Play it again</a></div></section>`;
  const c = $('#pchat'), el = c.children[from]; c.scrollTop = el.offsetTop - c.offsetTop - 14;   // now that the panel has taken its space
  if (first) $('#pfoot h2').focus({ preventScroll: true });
  const id = P.over, vs = $('#play-vs'); Promise.resolve(saved).then(() => { vs.innerHTML = api.Versus.line(id); });
  if (first) readAloud(P.say.splice(0));
}
function playRecord() {
  const { m, cues, turns } = P, end = Date.now(), tx = [{ r: 'i', t: m.prompt }], notes = [], rows = [];
  let k = 0, n = 0, quiet = false;
  for (const [who, text, ex] of m.flow) {
    if (who === 'n') { const last = notes[notes.length - 1]; if (last) last.note += '\n\nCoach: ' + text; continue; }
    if (who === 'i') { if (!(quiet && !ex && text.length < 60)) tx.push({ r: 'i', t: text, ...(ex ? { x: ex } : {}) }); quiet = false; continue; }
    const cue = cues[k++]; if (!cue) { quiet = true; continue; }
    const t = turns[n++], ch = cue[2];
    tx.push({ r: 'c', t: t.skip ? 'You asked to see the answer.' : [t.t, t.n != null ? sumText(t.n, ch) : ''].filter(Boolean).join('\n'), ...(t.ok != null ? { ok: t.ok } : {}) });
    notes.push({ i: tx.length - 1, note: text }); rows.push({ skill: cue[0], cue: cue[1], r: t.r, skip: t.skip, ok: t.ok });
  }
  const scores = {}; for (const s of SKILLS) { const v = avg(rows.filter(x => x.skill === s.id).map(x => x.r)); scores[s.id] = v == null ? null : Math.round(v * 10) / 10; }
  const mean = avg(rows.map(x => x.r)), overall = Math.round(mean * 20) / 10, nums = rows.filter(x => x.ok != null), skips = rows.filter(x => x.skip).length;
  const line = x => `${skillName(x.skill)}, ${x.r} out of 5: “${x.cue}”`;
  const low = [...rows].filter(x => x.r <= 3).sort((a, b) => a.r - b.r), other = nextCase(m, overall), up = other && LEVELS.indexOf(other.difficulty) > LEVELS.indexOf(m.difficulty);
  return {
    kind: 'session', v: 1, id: newId(), date: dayKey(end), startedAt: end - Math.round((P.sec + P.rest) * 1000), endedAt: end, durationSec: Math.round(P.sec), extraSec: Math.round(P.rest),
    mode: 'play', topic: m.topic, caseId: m.id, caseTitle: m.title, caseSrc: '', difficulty: m.difficulty, firm: '', hints: 0, scores, overall,
    verdict: overall >= 8.5 ? 'Strong' : overall >= 7 ? 'Solid' : overall >= 5 ? 'Getting there' : 'Worth another go',
    summary: ['These are your own ratings against a strong answer.', nums.length ? `You got ${nums.filter(x => x.ok).length} of ${plural(nums.length, 'number')} right.` : '', skips ? `You went straight to the answer ${skips === 1 ? 'once' : skips + ' times'}.` : ''].filter(Boolean).join(' '),
    strengths: [...rows].filter(x => x.r >= 4).sort((a, b) => b.r - a.r).slice(0, 3).map(line),
    improvements: low.slice(0, 3).map((x, i) => line(x) + (i ? '' : ' Find the strong answer in the recap and say it out loud in your own words.')),
    missed: m.takeaways.slice(0, 5), modelApproach: '', nextDrill: other ? `Play “${other.title}”. It’s the same type of case${up ? `, but ${other.difficulty.toLowerCase()}` : ''}, so you’ll see what has stuck.` : 'Play this one again in a week, without looking at the recap first.',
    drill: null, brief: null, scratch: P.scratch.slice(0, 4000), transcript: tx, answerNotes: notes, noteLabel: 'A strong answer'
  };
}

/* ------------------------------------------------------------------ drills */
const DRILLS = ['maths', 'structures', 'exhibits', 'guesstimates'];
const isDrill = h => DRILLS.includes(h) || STRUCT.some(s => 'structure-' + s.id === h) || EXHIBITS.some(s => 'exhibit-' + s.id === h) || GUESS.some(s => 'guess-' + s.id === h);
let D = null;   // the drill on the screen: { page, item, … }
function drill(h) {
  const i = h.indexOf('-'), kind = i > 0 ? h.slice(0, i) : '', id = i > 0 ? h.slice(i + 1) : '';
  if (D?.t) clearInterval(D.t);
  if (h === 'maths') { D = { page: 'maths' }; drawMaths(); return 'Maths sprint'; }
  if (kind === 'structure') { D = { page: 'structure', item: STRUCT.find(s => s.id === id), pick: null }; drawStructure(); return D.item.title; }
  if (kind === 'exhibit') { D = { page: 'exhibit', item: EXHIBITS.find(s => s.id === id), pick: null }; drawExhibit(); return D.item.title; }
  if (kind === 'guess') { D = { page: 'guess', item: GUESS.find(s => s.id === id), step: 0, vals: [] }; drawGuess(); return D.item.q; }
  D = { page: h }; drawList(h); return { structures: 'Structures', exhibits: 'Charts', guesstimates: 'Guesstimates' }[h];
}
const LISTS = {
  structures: { h: 'Pick the best structure', p: 'You get a question and three issue trees. Choose the one you would draw, then see what’s good or wrong about each.', items: STRUCT, key: 's-', url: '#structure-', title: s => s.title, note: s => TOPIC[s.topic].name },
  exhibits: { h: 'Read a chart', p: 'An interviewer slides a chart across the table. Say what matters, then do the sum that goes with it.', items: EXHIBITS, key: 'x-', url: '#exhibit-', title: s => s.title, note: s => s.level },
  guesstimates: { h: 'Guesstimates', p: 'Write your own chain of factors first. Then put in your numbers and compare them with ours.', items: GUESS, key: 'g-', url: '#guess-', title: s => s.q, note: s => s.way + ', ' + s.level.toLowerCase() }
};
const nextItem = (L, id) => { const i = L.items.findIndex(x => x.id === id), rest = [...L.items.slice(i + 1), ...L.items.slice(0, Math.max(0, i))]; return rest.find(x => done(L.key + x.id) == null) || rest[0]; };
function drawList(h) {
  const L = LISTS[h], next = L.items.find(x => done(L.key + x.id) == null), n = L.items.filter(x => done(L.key + x.id) != null).length;
  $('#drill').innerHTML = `${crumb('#practice', 'Practice')}<h1>${L.h}</h1><p class="lead" style="max-width:40em">${L.p}</p>
  <div class="row" style="margin-bottom:26px"><a class="btn primary" href="${L.url + (next || L.items[0]).id}">${n ? (next ? 'Go on with the next one' : 'Go through them again') : 'Start'}</a><span class="muted">${n} of ${L.items.length} done</span></div>
  <ul class="glist">${L.items.map(x => { const v = done(L.key + x.id); return `<li><a href="${L.url + esc(x.id)}">${tickHtml(v != null)}<span>${esc(L.title(x))}</span><span class="m">${esc(L.note(x))}${h !== 'guesstimates' && v != null ? (v === 0 ? ', right' : ', missed') : ''}</span></a></li>`; }).join('')}</ul>`;
}
const nextRow = (list, id) => { const L = LISTS[list], x = nextItem(L, id); return `<div class="row" style="margin-top:28px"><a class="btn primary" href="${L.url + esc(x.id)}">Next: ${esc(L.title(x))}</a><a class="btn ghost" href="#${list}">All of them</a></div>`; };

function drawStructure(focus) {
  const x = D.item, seen = D.pick != null;
  $('#drill').innerHTML = `${crumb('#structures', 'Structures')}<h1>${esc(x.title)}</h1><div class="mprompt"><b>${esc(TOPIC[x.topic].name)}</b>${esc(x.q)}</div>
  <h2 id="pick-h" tabindex="-1">${!seen ? 'Which tree would you draw?' : D.pick === 0 ? 'Yes, that’s the strongest one' : 'There’s a stronger one'}</h2>
  ${seen ? '' : '<p class="muted" style="margin:-6px 0 14px">Choose one, and you’ll see what’s good or wrong about each.</p>'}<div class="three trees">${shuffled(x.o, 'x-' + x.id).map(([o, k], i) => {
    const body = `<span class="nm">Tree ${'ABC'[i]}${seen && k === 0 ? ' <span class="ok">Best</span>' : seen && k === D.pick ? ' <span class="no">Your choice</span>' : ''}</span><ul>${o.t.map(([b, ps]) => `<li><b>${esc(b)}</b>${esc(ps.join(', '))}</li>`).join('')}</ul>`;
    return seen ? `<div class="pickt${k === 0 ? ' right' : k === D.pick ? ' wrong' : ''}">${body}<p class="rv">${esc(o.why)}</p></div>` : `<button type="button" class="pickt" data-act="pick-tree" data-k="${k}">${body}</button>`;
  }).join('')}</div>${seen ? nextRow('structures', x.id) : ''}`;
  if (focus) $('#pick-h').focus({ preventScroll: true });
}

/* ---- charts */
const C1 = 'var(--c1)', C2 = 'var(--c2)', GREY = 'var(--muted)';
function ticks(max, min = 0) { const raw = (max - min) / 4, p = 10 ** Math.floor(Math.log10(raw)), s = [1, 2, 2.5, 5, 10].map(k => k * p).find(k => k >= raw - 1e-9), out = []; for (let v = Math.ceil(min / s) * s; v <= max + 1e-9; v += s) out.push(Number(v.toFixed(6))); return out; }
// A bar with a rounded end away from the baseline and a square one on it.
const barV = (x, y, w, h, up, fill, r = 4) => { r = Math.min(r, h, w / 2); return up ? `<path d="M${x} ${y + h}V${y + r}q0 ${-r} ${r} ${-r}h${w - 2 * r}q${r} 0 ${r} ${r}V${y + h}z" fill="${fill}"/>` : `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`; };
const barH = (x, y, w, h, fill, r = 4) => { r = Math.min(r, w, h / 2); return `<path d="M${x} ${y}h${w - r}q${r} 0 ${r} ${r}v${h - 2 * r}q0 ${r} ${-r} ${r}h${r - w}z" fill="${fill}"/>`; };
const txt = (x, y, t, a = 'middle', cls = '') => `<text x="${x}" y="${y}" text-anchor="${a}"${cls ? ` class="${cls}"` : ''}>${esc(t)}</text>`;
const mark = (label, value, inner) => `<g tabindex="0" role="img" aria-label="${esc(label + ': ' + value)}" data-tip="${esc(label)}|${esc(value)}">${inner}</g>`;
const grid = (y, L, W, R, v) => `<line x1="${L}" x2="${W - R}" y1="${y}" y2="${y}" stroke="var(--grid)"/>` + txt(L - 8, y + 5, n0(v), 'end');
function chartSvg(c, W) {
  const s = c.s || [], n = c.x?.length || 0; let h = '', H = 300;
  if (c.kind === 'bars') {
    const lw = Math.min(W * .38, 142), row = 42, max = Math.max(...s[0][1]); H = n * row + 8;
    c.x.forEach((x, i) => { const v = s[0][1][i], w = Math.max(2, (W - lw - 74) * v / max), y = i * row + 12; h += txt(lw - 10, y + 17, x, 'end', 'lb') + mark(x, n0(v), `<rect x="${lw}" y="${y - 8}" width="${W - lw}" height="${row - 4}" fill="transparent"/>` + barH(lw, y, w, 24, C1) + txt(lw + w + 8, y + 17, n0(v), 'start')); });
    h += `<line x1="${lw}" x2="${lw}" y1="4" y2="${H - 4}" stroke="var(--muted)"/>`;
    return [H, h];
  }
  const T = 26, B = 34, L = c.kind === 'dots' ? 52 : c.kind === 'line' ? 40 : 8, R = c.kind === 'line' ? 46 : 12, iw = W - L - R, ih = H - T - B, band = iw / Math.max(1, n), cx = i => L + band * (i + .5);
  if (c.kind === 'stack') {
    const tot = c.x.map((_, i) => s.reduce((a, q) => a + q[1][i], 0)), max = Math.max(...tot), y = v => T + (1 - v / max) * ih, w = Math.min(24, band * .4), all100 = tot.every(t => Math.abs(t - 100) < .01);
    c.x.forEach((x, i) => {
      let base = 0;
      s.forEach(([name, vs], j) => { const v = vs[i], y1 = y(base + v), y0 = y(base) - (j ? 2 : 0), top = j === s.length - 1; h += mark(`${x}, ${name}`, n0(v), barV(cx(i) - w / 2, y1, w, Math.max(1, y0 - y1), top, [C1, C2][j]) + txt(cx(i) + w / 2 + 6, (y0 + y1) / 2 + 5, n0(v), 'start')); base += v; });
      if (!all100) h += txt(cx(i), y(tot[i]) - 8, n0(tot[i]), 'middle', 'lb');
      h += txt(cx(i), H - 11, x, 'middle', 'lb');
    });
    h += `<line x1="${L}" x2="${W - R}" y1="${y(0)}" y2="${y(0)}" stroke="var(--muted)"/>`;
  } else if (c.kind === 'line') {
    const vals = s.flatMap(q => q[1]), lo = c.min ?? 0, hi = Math.max(...vals), tk = ticks(hi, lo), max = Math.max(hi, tk[tk.length - 1]), y = v => T + (1 - (v - lo) / (max - lo)) * ih, px = i => L + 14 + i * (iw - 28) / (n - 1);
    for (const t of tk) h += grid(y(t), L, W, R, t);
    s.forEach(([, vs], j) => { h += `<polyline fill="none" stroke="${[C1, C2][j]}" stroke-width="2" points="${vs.map((v, i) => px(i) + ',' + y(v)).join(' ')}"/>` + vs.map((v, i) => `<circle cx="${px(i)}" cy="${y(v)}" r="4.5" fill="${[C1, C2][j]}" stroke="var(--bg)" stroke-width="2"/>`).join('') + txt(px(n - 1) + 10, y(vs[n - 1]) + 5, n0(vs[n - 1]), 'start', 'lb'); });
    c.x.forEach((x, i) => { h += txt(px(i), H - 11, x, 'middle', 'lb') + mark(x, s.map(([name, vs]) => `${name} ${n0(vs[i])}`).join(' · '), `<rect x="${px(i) - 22}" y="${T - 6}" width="44" height="${ih + 12}" fill="transparent"/>`); });
  } else if (c.kind === 'cols') {
    const max = c.max || Math.max(...s[0][1]), y = v => T + (1 - v / max) * ih, w = Math.min(24, band * .62), short = band < 34;
    c.x.forEach((x, i) => { const v = s[0][1][i]; h += mark(x, n0(v), `<rect x="${cx(i) - band / 2}" y="${T}" width="${band}" height="${ih}" fill="transparent"/>` + barV(cx(i) - w / 2, y(v), w, y(0) - y(v), true, C1) + txt(cx(i), y(v) - 7, n0(v))) + txt(cx(i), H - 11, short ? x[0] : x, 'middle', 'lb'); });
    h += `<line x1="${L}" x2="${W - R}" y1="${y(0)}" y2="${y(0)}" stroke="var(--muted)"/>`;
  } else if (c.kind === 'fall') {
    const vs = s[0][1]; let run = 0; const steps = vs.map((v, i) => { const tot = i === 0 || i === n - 1, a = tot ? 0 : run, b = tot ? v : run + v; run = b; return { v, tot, lo: Math.min(a, b), hi: Math.max(a, b), b }; });
    const max = Math.max(...steps.map(q => q.hi)), fillOf = q => q.tot ? GREY : q.v < 0 ? C2 : C1, num = q => (q.tot ? '' : q.v > 0 ? '+' : '') + n0(q.v);
    if (W < 430) {   // on a phone the names don't fit under the columns, so the same steps run down the page
      const lw = 104, row = 40, px = v => lw + v / max * (W - lw - 40);
      steps.forEach((q, i) => {
        const y = i * row + 8;
        if (i < n - 1) h += `<line x1="${px(q.b)}" x2="${px(q.b)}" y1="${y + 22}" y2="${y + row}" stroke="var(--muted)"/>`;
        h += txt(lw - 10, y + 16, c.x[i], 'end', 'lb') + mark(c.x[i], num(q), `<rect x="${lw}" y="${y - 6}" width="${W - lw}" height="${row - 4}" fill="transparent"/>` + (q.tot ? barH(lw, y, px(q.v) - lw, 22, GREY) : `<rect x="${px(q.lo)}" y="${y}" width="${Math.max(2, px(q.hi) - px(q.lo))}" height="22" fill="${fillOf(q)}"/>`) + txt(px(q.hi) + 7, y + 16, num(q), 'start', 'lb'));
      });
      return [n * row + 8, h + `<line x1="${lw}" x2="${lw}" y1="2" y2="${n * row}" stroke="var(--muted)"/>`];
    }
    const y = v => T + (1 - v / max) * ih, w = Math.min(24, band * .5); H += 18;
    steps.forEach((q, i) => {
      const fill = fillOf(q), words = c.x[i].split(' ');
      if (i < n - 1) h += `<line x1="${cx(i) + w / 2}" x2="${cx(i + 1) - w / 2}" y1="${y(q.b)}" y2="${y(q.b)}" stroke="var(--muted)"/>`;
      h += mark(c.x[i], num(q), `<rect x="${cx(i) - band / 2}" y="${T}" width="${band}" height="${ih}" fill="transparent"/>` + barV(cx(i) - w / 2, y(q.hi), w, Math.max(2, y(q.lo) - y(q.hi)), q.tot, fill) + txt(cx(i), y(q.hi) - 7, num(q), 'middle', 'lb'));
      words.forEach((t, j) => { h += txt(cx(i), y(0) + 21 + j * 17, t); });
    });
    h += `<line x1="${L}" x2="${W - R}" y1="${y(0)}" y2="${y(0)}" stroke="var(--muted)"/>`;
  } else if (c.kind === 'dots') {
    H = 340; const h2 = H - T - 52, [x0, x1] = c.xr, [y0, y1] = c.yr, px = v => L + (v - x0) / (x1 - x0) * iw, py = v => T + (1 - (v - y0) / (y1 - y0)) * h2;
    for (const t of ticks(y1, y0)) h += grid(py(t), L, W, R, t);
    for (const t of ticks(x1, x0)) h += txt(px(t), H - 32, n0(t));
    h += txt(L, 14, c.yl, 'start') + txt(W - R, H - 8, c.xl, 'end') + `<line x1="${L}" x2="${W - R}" y1="${py(y0)}" y2="${py(y0)}" stroke="var(--muted)"/>`;
    for (const [name, a, b] of c.p) h += mark('Plant ' + name, `${n0(a)} thousand units, ₹${n0(b)} each`, `<circle cx="${px(a)}" cy="${py(b)}" r="15" fill="transparent"/><circle cx="${px(a)}" cy="${py(b)}" r="6" fill="${C1}" stroke="var(--bg)" stroke-width="2"/>` + txt(px(a) + 12, py(b) + 5, name, 'start', 'lb'));
  }
  return [H, h];
}
function chartTable(c) {
  const head = c.p ? ['Plant', c.xl, c.yl] : ['', ...c.s.map(q => q[0])], rows = c.p ? c.p.map(p => [p[0], n0(p[1]), n0(p[2])]) : c.x.map((x, i) => [x, ...c.s.map(q => n0(q[1][i]))]);
  return `<details><summary>Show the numbers as a table</summary><table class="t"><tr>${head.map(t => `<th>${esc(t)}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(t => `<td>${esc(t)}</td>`).join('')}</tr>`).join('')}</table></details>`;
}
function chartFigure(c) {
  const keys = c.kind === 'fall' ? [['Total', GREY], ['Down', C2], ['Up', C1]] : (c.s?.length || 0) > 1 ? c.s.map((q, j) => [q[0], [C1, C2][j]]) : [];
  return `<figure class="figure"><figcaption>${esc(c.title)}</figcaption>${keys.length ? `<ul class="lgd">${keys.map(([t, k]) => `<li><i class="${c.kind === 'line' ? 'ln' : ''}" style="--k:${k}"></i>${esc(t)}</li>`).join('')}</ul>` : ''}<svg class="chart" role="group" aria-label="${esc(c.title)}"></svg>${chartTable(c)}</figure>`;
}
let chartObs = null;
function mountChart(root, c) {
  chartObs?.disconnect(); const svg = $('.chart', root); let was = 0;
  const draw = () => { const W = Math.round(svg.parentElement.clientWidth - 36); if (W < 60 || W === was) return; was = W; const [H, h] = chartSvg(c, W); svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = h; };
  draw(); chartObs = new ResizeObserver(draw); chartObs.observe(svg.parentElement);
}
function drawExhibit(focus) {
  const x = D.item, seen = D.pick != null, c = x.calc;
  $('#drill').innerHTML = `${crumb('#exhibits', 'Charts')}<h1>${esc(x.title)}</h1><p class="lead" style="max-width:42em">${esc(x.ctx)}</p>
  <div class="xpage"><div>${chartFigure(x.chart)}</div><div>
  <h2 id="pick-h" tabindex="-1" style="font-size:25px">${!seen ? 'What would you say?' : D.pick === 0 ? 'Yes, that’s the point' : 'There’s a better answer'}</h2>
  <div class="opts">${shuffled(x.o, 'x-' + x.id).map(([o, k]) => `<button type="button" class="opt${seen && k === 0 ? ' right' : seen && k === D.pick ? ' wrong' : ''}" data-act="pick-say" data-k="${k}"${seen ? ' disabled' : ''}>${esc(o[0])}${seen ? `<span class="v">${k === 0 ? 'Best answer' : k === D.pick ? 'You chose this' : ''}</span><span class="small">${esc(o[1])}</span>` : ''}</button>`).join('')}</div>
  ${seen ? `<div class="quiz" style="margin-top:22px;padding:18px 20px"><p style="font-weight:650;margin-bottom:10px" id="calc-q">${esc(c.q)}</p>${D.calc == null ? `<form class="row" id="calc">${numField(c.u, '<input type="text" inputmode="decimal" id="calc-n" aria-labelledby="calc-q" autocomplete="off" style="width:130px">')}<button class="btn small primary" type="submit">Check</button><button class="btn small ghost" type="button" data-act="calc-show">Just show me</button><span class="no small" id="calc-msg" role="alert"></span></form>` : `<p style="margin:0" role="status" tabindex="-1" id="calc-out">${D.calc === 'shown' ? '' : right(D.calc, c) ? '<span class="ok">Right.</span> ' : `<span class="no">Not quite: you said ${esc(withUnit(n0(D.calc), c.u))}.</span> `}${esc(c.how)}.</p>`}</div>` : ''}
  </div></div>${seen && D.calc != null ? nextRow('exhibits', x.id) : ''}`;
  mountChart($('#drill'), x.chart);
  if (focus) $(focus)?.focus({ preventScroll: true });
}

/* ---- guesstimates */
// The factors are multiplied as written (25% counts as 25) and k puts the result into the unit of the answer.
const guessOf = (g, vals) => g.f.reduce((a, f, i) => f[1] === '÷' ? a / vals[i] : a * vals[i], 1) * g.k;
const totalOf = (g, vals) => (rupees(g.u) ? '₹' : '') + sig(guessOf(g, vals));
const oursOf = g => guessOf(g, g.f.map(f => f[2]));
function drawGuess(focus) {
  const g = D.item, st = D.step, ours = oursOf(g);
  let body;
  if (st === 0) body = `<h2>How would you work it out?</h2><p style="max-width:42em">Settle what you’re counting, then write a chain of things you can guess, such as people × share × price. No numbers yet.</p>
    <textarea id="g-own" rows="5" aria-label="Your chain" style="max-width:760px" placeholder="First …&#10;× …&#10;× …"></textarea><div class="row" style="margin-top:14px"><button class="btn primary" type="button" data-act="guess-chain">See our chain</button></div>`;
  else {
    const mine = D.vals, all = g.f.every((_, i) => isFinite(mine[i]) && mine[i] > 0);
    body = `${D.own ? `<div class="gw"><aside class="coach"><b>Your chain</b>\n${esc(D.own)}</aside><div>` : '<div class="gw"><div>'}<h2 id="pick-h" tabindex="-1">${st === 1 ? 'Now put in your numbers' : 'Your numbers next to ours'}</h2><p style="max-width:44em"><b>What to settle first:</b> ${esc(g.ask)}</p>
    <ol class="fac">${g.f.map(([what, op, v, u, why], i) => `<li><span class="op" aria-hidden="true">${i || op === '÷' ? op : ''}</span><label for="g-${i}">${op === '÷' ? '<span class="sr">Divided by </span>' : i ? '<span class="sr">Times </span>' : ''}${esc(what)}</label><span class="in">${numField(u, `<input type="text" inputmode="decimal" id="g-${i}" data-i="${i}" value="${isFinite(mine[i]) ? esc(n0(mine[i])) : ''}" autocomplete="off"${st === 2 ? ' readonly' : ''}>`)}</span>${st === 2 ? `<p class="ours"><b>We used ${esc(withUnit(n0(v), u))}.</b> ${esc(why)}</p>` : ''}</li>`).join('')}</ol>
    <div class="total" role="status">${st === 1 || all ? `<span>${st === 1 ? 'Your estimate' : 'You said'}</span><b id="g-total">${all ? totalOf(g, mine) : '–'}</b><span>${esc(afterNum(g.u))}</span>` : ''}${st === 2 ? `<span${all ? ' style="margin-left:auto"' : ''}>We said</span><b>${(rupees(g.u) ? '₹' : '') + sig(ours)}</b><span>${esc(afterNum(g.u))}</span>` : ''}</div>
    ${st === 1 ? `<div class="row"><button class="btn primary" type="button" data-act="guess-compare">Compare with ours</button><button class="btn ghost" type="button" data-act="guess-show">Just show me</button><span class="no small" id="g-msg" role="alert"></span></div>` : `${all ? guessVerdict(g, mine, ours) : ''}<div class="fbgrid" style="margin-top:22px"><div><h3>Check it another way</h3><p>${esc(g.check)}</p></div><div><h3>What moves the answer most</h3><p>${esc(g.moves)}</p></div></div>${nextRow('guesstimates', g.id)}`}</div></div>`;
  }
  $('#drill').innerHTML = `${crumb('#guesstimates', 'Guesstimates')}<h1 style="max-width:18em">${esc(g.q)}</h1><p class="muted">${esc(g.way)} · ${esc(g.level)}</p>${body}`;
  if (st === 0 && D.own) $('#g-own').value = D.own;
  if (focus) $(focus)?.focus({ preventScroll: true });
}
function guessVerdict(g, mine, ours) {
  const r = guessOf(g, mine) / ours, far = r > 1 ? r : 1 / r;
  const gaps = g.f.map((f, i) => ({ f, i, r: mine[i] / f[2] })).map(x => ({ ...x, d: Math.abs(Math.log(x.r)) })).sort((a, b) => b.d - a.d), big = gaps[0];
  const lead = far < 1.1 ? 'You’re within 10% of our answer.' : far <= 2 ? `You’re ${r > 1 ? 'above' : 'below'} us, but within a factor of two. In an interview that’s a good estimate.` : far <= 5 ? `You’re about ${fmt1(far)} times ${r > 1 ? 'higher' : 'lower'}. That’s worth a second look.` : `You’re more than five times ${r > 1 ? 'higher' : 'lower'}. Look for a slip in the zeros or the units.`;
  return `<p style="max-width:44em"><b>${lead}</b>${far >= 1.1 && big.d > .1 ? ` The biggest gap is in “${esc(big.f[0].charAt(0).toLowerCase() + big.f[0].slice(1))}”: you used ${esc(withUnit(n0(mine[big.i]), big.f[3]))}, we used ${esc(withUnit(n0(big.f[2]), big.f[3]))}.` : ''} Our numbers are rounded guesses too, so a different one is fine if you can defend it.</p>`;
}
function readGuess() { D.vals = $$('.fac input').map(i => toNum(i.value)); }

/* ---- maths sprint */
const R = a => a[Math.floor(Math.random() * a.length)];
const SUMS = [
  ['percentages', () => { const p = R([5, 15, 25, 35, 45, 60, 75]), n = R([240, 360, 480, 800, 1200, 1600, 2400, 3200]), v = n * p / 100; return { q: `What is ${p}% of ₹${n0(n)} crore?`, u: '₹ crore', v, how: `10% is ${n0(n / 10)}, and ${p}% is ${n0(p / 10)} times that: ${n0(v)}` }; }],
  ['growth rates', () => { const p = R([15, 20, 25, 30, 40]), b = R([40, 60, 80, 120, 160, 200, 240]), n = b * (1 + p / 100); return { q: `Sales grew from ₹${n0(b)} crore to ₹${n0(n)} crore. What is the growth?`, u: '%', v: p, how: `The rise is ${n0(n - b)}, and ${n0(n - b)} ÷ ${n0(b)} = ${p}%` }; }],
  ['break-even', () => { const [m, U] = R([[200, 12000], [250, 8000], [500, 15000], [400, 24000], [100, 60000], [300, 9000], [150, 40000]]), c = R([150, 300, 350, 600]), F = m * U; return { q: `Fixed costs are ₹${n0(F / 1e5)} lakh a year. A unit sells for ₹${n0(c + m)} and costs ₹${n0(c)} to make. How many units to break even?`, u: 'units', v: U, how: `Each unit leaves ₹${m}. ₹${n0(F)} ÷ ₹${m} = ${n0(U)}` }; }],
  ['payback', () => { const y = R([12, 16, 20, 24, 30, 40]), t = R([2.5, 3, 4, 5, 6]); return { q: `A new line costs ₹${n0(y * t)} crore and adds ₹${y} crore of profit a year. How long until it pays back?`, u: 'years', v: t, how: `${n0(y * t)} ÷ ${y} = ${t} years` }; }],
  ['market share', () => { const m = R([200, 250, 300, 400, 500, 800]), s = R([5, 8, 12, 15, 18, 24]), v = m * s / 100; return { q: `The client sells ₹${n0(v)} crore in a market of ₹${n0(m)} crore. What is its share?`, u: '%', v: s, how: `1% of the market is ${n0(m / 100)}, and ${n0(v)} ÷ ${n0(m / 100)} = ${s}` }; }],
  ['revenue', () => { const c = R([2, 4, 5, 8, 12, 15]), p = R([100, 200, 250, 300, 500]), mth = c * p / 100; return { q: `${c} lakh customers pay ₹${p} a month. What does that make in a year?`, u: '₹ crore', v: mth * 12, how: `${c} lakh × ₹${p} is ₹${n0(mth)} crore a month, and 12 months make ₹${n0(mth * 12)} crore` }; }],
  ['average margins', () => { const a = R([20, 25, 40, 50, 60, 75, 80]), m1 = R([5, 10, 12]), m2 = R([20, 30, 40]), x = a * m1 / 100, y = (100 - a) * m2 / 100; return { q: `${a}% of sales earn a margin of ${m1}%. The rest earn ${m2}%. What is the average margin?`, u: '%', v: x + y, tol: .15, how: `${a}% × ${m1} = ${n0(x)}, and ${100 - a}% × ${m2} = ${n0(y)}. Together that’s ${n0(x + y)}%` }; }],
  ['margin on price', () => { const [c, m] = R([[80, 20], [60, 25], [120, 40], [150, 25], [160, 20], [240, 40], [300, 50], [120, 20], [90, 40]]), p = c / (1 - m / 100); return { q: `A shop buys a bag for ₹${c} and sells it for ₹${n0(p)}. What is its margin on the selling price?`, u: '%', v: m, how: `The profit is ₹${n0(p - c)}, and ${n0(p - c)} ÷ ${n0(p)} = ${m}%. Dividing by the cost would give the markup instead` }; }],
  ['doubling time', () => { const r = R([4, 6, 8, 9, 12, 18]); return { q: `A market grows ${r}% a year. In about how many years does it double?`, u: 'years', v: 72 / r, tol: 72 / r * .1, how: `The rule of 72: 72 ÷ ${r} = ${n0(72 / r)}` }; }],
  ['lakh and crore', () => { const [c, k] = R([[3, 15], [6, 12], [4.5, 30], [9, 45], [12, 40], [2, 8], [7.5, 25]]), v = c * 1e4 / k; return { q: `A company spends ₹${c} crore on ${k},000 customers. How much is that for each one?`, u: '₹', v, how: `₹${c} crore is ₹${n0(c * 1e7)}. Take three zeros off both numbers: ${n0(c * 1e4)} ÷ ${k} = ${n0(v)}` }; }],
  ['capacity', () => { const r = R([30, 40, 50, 60, 80]), h = R([8, 10, 16, 20]), u = R([50, 60, 75, 80, 90]), v = r * h * u / 100; return { q: `A machine makes ${r} parts an hour. It runs ${h} hours a day and is busy ${u}% of that time. How many parts a day?`, u: 'parts', v, how: `${r} × ${h} = ${n0(r * h)}, and ${u}% of that is ${n0(v)}` }; }],
  ['price cuts', () => { const [p, c, d] = R([[100, 60, 10], [200, 120, 10], [100, 50, 10], [500, 300, 20], [100, 70, 10], [400, 300, 5]]), a = p - c, b = p * (1 - d / 100) - c, v = (a / b - 1) * 100; return { q: `A product sells for ₹${p} and costs ₹${c}. The price drops by ${d}%. How much must volume rise to keep the same profit?`, u: '%', v, tol: 1, how: `Profit on each one falls from ₹${a} to ₹${n0(b)}, and ${a} ÷ ${n0(b)} = ${n0(a / b)}, so about ${n0(Math.round(v))}% more` }; }],
  ['multiplication', () => { const [a, b] = R([[35, 48], [25, 64], [45, 22], [18, 55], [75, 32], [15, 68], [125, 24], [95, 14], [65, 18]]), r = Math.round(b / 10) * 10, d = b - r; return { q: `${a} × ${b}`, u: '', v: a * b, how: `${a} × ${r} = ${n0(a * r)}, ${d < 0 ? 'minus' : 'plus'} ${a} × ${Math.abs(d)} = ${n0(a * Math.abs(d))}, makes ${n0(a * b)}` }; }]
];
function startMaths() {
  const kinds = [...SUMS].sort(() => Math.random() - .5).slice(0, 10);
  clearInterval(D.t);
  D = { page: 'maths', qs: kinds.map(([k, f]) => ({ k, ...f() })), ans: [], at: Date.now(), t: setInterval(() => { const c = $('#m-clock'); if (c && !D.rec) c.textContent = mmss((Date.now() - D.at) / 1000); }, 1000) };
  drawMaths('#m-n');
}
function drawMaths(focus) {
  const el = $('#drill'), head = crumb('#practice', 'Practice') + '<h1>Maths sprint</h1>';
  if (!D.qs) {
    const best = Store.sessions.filter(s => s.caseId === 'maths').sort((a, b) => b.overall - a.overall || a.durationSec - b.durationSec)[0];
    el.innerHTML = `${head}<p class="lead" style="max-width:38em">Ten questions like the ones inside a case. No calculator: use paper, or do them in your head. After each one you see the quickest way to do it.</p><div class="row"><button class="btn primary" type="button" data-act="maths-start">Start</button>${best ? `<span class="muted">Your best: ${best.drill.correct} of ${best.drill.total} in ${mmss(best.durationSec)} min</span>` : ''}</div>
    <p class="muted" style="margin-top:30px;max-width:42em">Rusty? Read <a href="#lesson-m-mental">${esc(LESSON['m-mental']?.title || 'the maths lesson')}</a> first.</p>`; return;
  }
  const i = D.ans.length - (D.show ? 1 : 0), q = D.qs[i], a = D.show ? D.ans[i] : null;
  const dots = `<div class="dots" role="img" aria-label="${D.ans.filter(x => x.ok).length} right so far, question ${Math.min(i + 1, 10)} of 10">${D.qs.map((_, j) => `<i class="${D.ans[j] ? (D.ans[j].ok ? 'y' : 'n') : j === i ? 'now' : ''}"></i>`).join('')}</div>`;
  if (D.rec) {
    const ok = D.ans.filter(x => x.ok).length;
    el.innerHTML = `${head}${dots}<section class="over2" style="margin-top:22px;border:1.5px solid var(--ink);border-radius:4px" aria-label="The sprint is over"><h2 tabindex="-1" id="m-end">End of sprint</h2><p>That was ten questions in ${mmss(D.sec)} min.</p><p class="state" role="status"><span class="ok">✓</span>Your scorecard is ready.</p><div class="row"><a class="btn primary" href="#score-${esc(D.rec)}">See my scorecard and detailed result</a><a class="btn" href="#recap-${esc(D.rec)}">Recap</a><button class="btn ghost" type="button" data-act="maths-start">Another sprint</button></div></section>`;
    if (focus) $('#m-end').focus({ preventScroll: true }); return;
  }
  el.innerHTML = `${head}<div class="row" style="justify-content:space-between">${dots}<span class="clock" id="m-clock" role="timer" aria-label="Time so far">${mmss((Date.now() - D.at) / 1000)}</span></div>
  <div class="qbox"><p class="q" id="m-q">${esc(q.q)}</p>${a ? `<div class="fbk" role="status"><p><span class="${a.ok ? 'ok' : 'no'}">${a.ok ? 'Right.' : a.n == null ? `It’s ${withUnit(n0(q.v), q.u)}.` : `Not quite: it’s ${withUnit(n0(q.v), q.u)}, and you said ${n0(a.n)}.`}</span> ${esc(q.how)}.</p><button class="btn primary" type="button" data-act="maths-next" id="m-next">${i === 9 ? 'Finish' : 'Next'}</button></div>`
    : `<form class="ans" id="m-form">${numField(q.u, '<input type="text" inputmode="decimal" id="m-n" aria-labelledby="m-q" autocomplete="off">')}<button class="btn primary" type="submit">Check</button><button class="btn ghost" type="button" data-act="maths-pass">Pass</button><span class="no small" id="m-msg" role="alert"></span></form>`}</div>`;
  if (focus) $(focus)?.focus({ preventScroll: true });
}
function answerMaths(n) {
  const q = D.qs[D.ans.length]; D.ans.push({ n, ok: n != null && Math.abs(n - q.v) <= (q.tol ?? Math.max(Math.abs(q.v) * .005, .05)) }); D.show = true; drawMaths('#m-next');
}
function nextMaths() {
  D.show = false; if (D.ans.length < 10) { drawMaths('#m-n'); return; }
  const end = Date.now(), ok = D.ans.filter(a => a.ok).length, by = v => D.qs.filter((_, i) => D.ans[i].ok === v).map(q => q.k), good = by(true), bad = by(false), cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  D.sec = Math.round((end - D.at) / 1000); clearInterval(D.t);
  const rec = {
    kind: 'session', v: 1, id: newId(), date: dayKey(end), startedAt: D.at, endedAt: end, durationSec: D.sec, mode: 'drill', topic: 'fundamentals', caseId: 'maths', caseTitle: 'Maths sprint', caseSrc: '', difficulty: '', firm: '', hints: 0,
    scores: null, overall: ok, verdict: ok >= 9 ? 'Strong' : ok >= 7 ? 'Solid' : ok >= 5 ? 'Patchy' : 'Needs work', summary: `You got ${ok} of 10 right in ${mmss(D.sec)} minutes.`,
    strengths: good.length ? [cap(good.join(', ')) + '.'] : [], improvements: bad.length ? [cap(bad.join(', ')) + '. The recap shows the quickest way to do each one.'] : [], missed: [], modelApproach: '',
    nextDrill: ok >= 9 ? 'Do the next one faster. Two minutes for ten questions is a good target.' : 'Do another sprint tomorrow. Five minutes a day works better than an hour a week.', drill: { correct: ok, total: 10 }, brief: null, scratch: '',
    transcript: D.qs.flatMap((q, i) => [{ r: 'i', t: q.q }, { r: 'c', t: D.ans[i].n == null ? 'Passed' : withUnit(n0(D.ans[i].n), q.u), ok: D.ans[i].ok ? 1 : 0 }]), answerNotes: D.qs.map((q, i) => ({ i: i * 2 + 1, note: q.how + '.' })), noteLabel: 'How to get there'
  };
  D.rec = rec.id; saveSession(rec); drawMaths('#m-end');
}

/* ------------------------------------------------------------------ casebooks */
const B = { region: '', q: '' };
const BOOK_SCHOOL = {}; for (const s of SCHOOLS) for (const e of s.b) for (const k of e.k || []) BOOK_SCHOOL[k] = slug(s.n);
const inBook = k => CASES.filter(c => c[5].split(' ').some(p => p.startsWith(k + ':'))).length;
function edHtml(e) {
  const lower = t => t.charAt(0).toLowerCase() + t.slice(1), link = t => `<a href="${esc(e.u)}" target="_blank" rel="noopener">${t}</a>`;
  const where = e.s === 'o' ? link('Open the ' + esc(lower(e.h))) : e.s === 'h' ? link('Open on ' + esc(e.h)) : e.s === 'r' ? link('Open on ' + esc(e.h)) : `<span class="muted">${e.s === 'm' ? 'For club members only' : 'No public copy found'}</span>`;
  const why = e.s === 'r' ? 'Uploaded by a reader, not the club.' : '';
  return `<li><span><b>${esc(e.e)}</b><small>${esc([e.t, why].filter(Boolean).join(' '))}</small></span><span class="o">${(e.k || []).map(k => `<a href="#find-a-case" data-act="find" data-book="${k}">${inBook(k)} cases${e.k.length > 1 ? ' in ' + esc(BOOKS[k].s.replace(/^.* (\d{4})/, '$1')) : ' in the finder'}</a>`).join('')}${where}</span></li>`;
}
function booksList() {
  const q = B.q.trim().toLowerCase(), ss = SCHOOLS.filter(s => (!B.region || s.r === B.region) && (!q || (s.n + ' ' + s.p).toLowerCase().includes(q)));
  $('#books-list').innerHTML = ss.length ? `<ul class="schools">${ss.map(s => `<li class="school r-${s.r}" id="school-${slug(s.n)}"><div><h3><i></i>${esc(s.n)}</h3><p class="pl">${esc(s.p)}</p>${BOOK_SCHOOLS.has(s.n) ? `<p class="pl"><a href="#interview" data-act="like-school" data-school="${esc(s.n)}" aria-label="Interview me on a new case like the ones of ${esc(s.n)}">Interview me on a case like theirs</a></p>` : ''}</div><ul class="eds">${s.b.map(edHtml).join('')}</ul></li>`).join('')}</ul>` : '<p class="empty">No school by that name on the list.</p>';
}
function books() {
  B.region = ''; B.q = '';
  $('#v-books').innerHTML = `<div class="page"><h1>Casebooks</h1><p class="lead" style="max-width:44em">Consulting clubs write these for their own students: real interview cases, with transcripts and answers. Here are ${SCHOOLS.reduce((a, s) => a + s.b.length, 0)} editions from ${SCHOOLS.length} top schools, and where you can open each one. For ${BOOK_SCHOOLS.size} of them, a live interview can give you a new case of the same kind.</p>
  <div class="row" style="margin-bottom:26px"><a class="btn primary" href="#find-a-case">Find a case by type or firm</a><a class="btn ghost" href="#lesson-casebook-use">How to use a casebook</a></div>${shelf()}
  <div class="filters" style="margin:44px 0 16px"><div class="chips scroll" role="group" aria-label="Region">${[['', 'All'], ...REGIONS].map(([k, n]) => `<button type="button" data-act="books-region" data-k="${k}" aria-pressed="${!k}">${esc(n)}</button>`).join('')}</div><label>Search<input type="search" id="books-q" placeholder="School or city"></label></div>
  <div id="books-list"></div>
  <p class="muted" style="max-width:46em">These books belong to the clubs that wrote them, so CaseKraft links to them and doesn’t host any. Links were checked in December 2026. The ones on Scribd, SlideShare and Studylib were uploaded by readers and couldn’t be checked, so some may be gone.</p>
  <div class="pairs" style="margin-top:44px"><div><h2>Many books in one place</h2><ul class="glist">${(window.COLLECTIONS || []).map(c => `<li><a href="${esc(c.u)}" target="_blank" rel="noopener" style="grid-template-columns:minmax(0,1fr)"><span><b>${esc(c.n)}</b><br><span class="muted">${esc(c.t)}</span></span></a></li>`).join('')}</ul></div>
  <div><h2>Looked for, not found</h2><p>These schools have no casebook that anyone can open. Ask a student there, or their consulting club.</p><dl style="margin:0">${(window.NOT_FOUND || []).map(([r, n]) => `<dt style="font-weight:650">${esc(r)}</dt><dd style="margin:0 0 12px;color:var(--muted)">${esc(n)}</dd>`).join('')}</dl></div></div></div>`;
  booksList();
}

/* ------------------------------------------------------------------ case finder */
const F = { type: '', sector: '', level: '', firm: '', book: '', q: '', hide: false, n: 40, pick: null };
const caseKey = c => 'c-' + slug(c[0]).slice(0, 24) + '-' + c[5].split(' ')[0];
const found = () => { const q = F.q.trim().toLowerCase(); return CASES.filter(c => (!F.type || c[1] === F.type) && (!F.sector || c[2] === F.sector) && (!F.level || c[3] === F.level) && (!F.firm || (F.firm === '*' ? c[4] : c[4] === F.firm)) && (!F.book || c[5].split(' ').some(p => p.startsWith(F.book + ':'))) && (!q || (c[0] + ' ' + c[4] + ' ' + SECTOR[c[2]] + ' ' + TOPIC[c[1]].name).toLowerCase().includes(q)) && !(F.hide && done(caseKey(c)))); };
const whereHtml = c => c[5].split(' ').map(p => { const [b, pg] = p.split(':'); return `<a href="#school-${BOOK_SCHOOL[b]}">${esc(BOOKS[b].s)}</a>, p. ${esc(pg)}`; }).join('<br>');
function finder() {
  const firms = Object.entries(CASES.reduce((a, c) => { if (c[4]) a[c[4]] = (a[c[4]] || 0) + 1; return a; }, {})).sort((a, b) => b[1] - a[1]);
  const sel = (id, label, any, opts, v) => `<label>${label}<select id="${id}" data-f="${id.slice(2)}"><option value="">${any}</option>${opts.map(([k, n]) => `<option value="${esc(k)}"${k === v ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select></label>`;
  $('#finder').innerHTML = `${crumb('#casebooks', 'Casebooks')}<h1>Case finder</h1><p class="lead" style="max-width:44em">${CASES.length} cases in 12 Indian casebooks: what each one is about, who asked it, and the page it’s on. Open the book, or ask a partner to run it for you.</p>
  <div class="filters" id="find-f">${sel('f-type', 'Type', 'Any type', CASE_TOPICS.map(t => [t, TOPIC[t].name]), F.type)}${sel('f-level', 'Level', 'Any level', Object.entries(LEVEL), F.level)}${sel('f-sector', 'Sector', 'Any sector', Object.entries(SECTOR), F.sector)}${sel('f-firm', 'Firm', 'Any or not named', [['*', 'Any named firm'], ...firms.map(([n, k]) => [n, `${n} (${k})`])], F.firm)}${sel('f-book', 'Casebook', 'All 12', Object.entries(BOOKS).map(([k, b]) => [k, b.s]), F.book)}<label>Search<input type="search" id="f-q" value="${esc(F.q)}" placeholder="airline, coffee, bank…"></label></div>
  <div class="row" style="margin:4px 0 18px"><button class="btn primary" type="button" data-act="find-pick">Pick one for me</button><label class="row" style="gap:8px;min-height:44px;cursor:pointer"><input type="checkbox" id="f-hide" style="width:20px;height:20px;accent-color:var(--btn)"${F.hide ? ' checked' : ''}>Hide the ones I’ve done</label><button class="link" type="button" data-act="find-clear">Clear the filters</button></div>
  <div id="find-out"></div>`;
  F.n = 40; F.pick = null; finderList();
}
function finderList() {
  const cs = found(), some = cs.slice(0, F.n), p = F.pick;
  $('#find-out').innerHTML = `${p ? `<div class="picked" role="status"><h3 tabindex="-1" id="picked">${esc(p[0])}</h3><p>${esc([TOPIC[p[1]].name, SECTOR[p[2]], LEVEL[p[3]], p[4] ? 'asked by ' + p[4] : ''].filter(Boolean).join(' · '))}</p><p>${whereHtml(p).replace(/<br>/g, ' or ')}</p></div>` : ''}
  <p class="muted" role="status">${cs.length ? plural(cs.length, 'case') : 'No case fits all of that. Take one filter off.'}</p>
  ${cs.length ? `<table class="find"><thead><tr><th><span class="sr">Done</span></th><th>Case</th><th>Type</th><th>Sector</th><th>Level</th><th>Firm</th><th>Where (PDF page)</th></tr></thead><tbody>${some.map(c => { const k = caseKey(c), on = !!done(k); return `<tr class="${on ? 'on' : ''}"><td><button type="button" class="box" style="margin:0" data-act="find-done" data-k="${esc(k)}" aria-pressed="${on}" aria-label="Done: ${esc(c[0])}"></button></td><td>${esc(c[0])}</td><td>${esc(TOPIC[c[1]].name)}</td><td>${esc(SECTOR[c[2]] || '')}</td><td>${esc(LEVEL[c[3]] || '')}</td><td>${esc(c[4])}</td><td class="wh">${whereHtml(c)}</td></tr>`; }).join('')}</tbody></table>` : ''}
  ${cs.length > F.n ? `<div class="row" style="margin-top:20px"><button class="btn" type="button" data-act="find-more">Show ${Math.min(40, cs.length - F.n)} more</button></div>` : ''}`;
}
function openFinder(o) { Object.assign(F, { type: '', sector: '', level: '', firm: '', book: '', q: '', hide: false }, o); if (location.hash === '#find-a-case') finder(); }

/* ------------------------------------------------------------------ clicks and typing */
const acts = {
  hero: heroPick,
  'hero-again'() { hero = {}; $('#hero-sheet').innerHTML = heroHtml(); $('#hero-ask').focus({ preventScroll: true }); },
  'plan-day'(t) { planDay = Number(t.dataset.d); redrawPlans(`[data-act=plan-day][data-d="${planDay}"]`); },
  'plan-tick'(t) {
    const { d, i } = t.dataset, [k, a] = PLAN[d].x[i], now = task(d, i).done; planDay = Number(d);
    if (k === 'l') { keep('plan', d + '-' + i, null); setLearned(a, !now); } else keep('plan', d + '-' + i, now ? 0 : 1);
    redrawPlans(`[data-act=plan-tick][data-i="${i}"]`);
  },
  'hub-topic'(t) { H.topic = t.dataset.k; for (const b of $$('[data-act=hub-topic]')) b.setAttribute('aria-pressed', String(b === t)); nameTab(); hubList(); },
  'hub-all'(t) { hub(t.dataset.k); nameTab(); showCases(); },
  'play-skip'() { answerTurn(true); },
  'play-talk'() { playTalk(); },
  async 'play-edit'() { await stopSpeaking(); pState('yours'); $('#cue-a')?.focus({ preventScroll: true }); },
  'play-num'(t) { $('#cue-n').value = t.dataset.v; answerTurn(false); },
  'play-repeat'() { if (DICT.listening) stopSpeaking(); VO.set.on = 1; P.hand = 0; for (const b of $$('#pfoot [data-act=play-mute]')) b.innerHTML = api.muteHtml(); readAloud(P.last); },
  'play-mute'(t) { VO.set.on = VO.set.on ? 0 : 1; if (VO.set.on) VO.fails = 0; api.keepVoice(); t.innerHTML = api.muteHtml(); if (!VO.set.on && P.v === 'speaking') { api.hush(); pState('yours'); } },
  // Talk or type. The first time, the panel asks; after that it remembers, here and in the live interviews.
  async 'play-how'(t) {
    const on = Number(t.dataset.k), first = P.pan === 'how'; api.hush(); await stopSpeaking();
    if (first && on) LS.set('ck.mic', 1);   // the panel has just said where the sound goes
    Object.assign(VO.set, { talk: on, asked: 1, ...(on ? { on: 1 } : {}) }); if (on) VO.fails = 0; api.keepVoice(); drawPanel();
    if (first) { if (on) readTurn(); else { P.last = P.say.splice(0); $('#cue-a').focus({ preventScroll: true }); } } else if (P.pan === 'cue') $(on && DICT.d ? '#p-talk' : '#cue-a')?.focus({ preventScroll: true });
  },
  // Done it somewhere else, or want to do it again from scratch? The tick is yours to set.
  'case-done'(t) {
    const id = t.dataset.id; setCompleted(id, !completed(id));
    if (S.view === 'mock') { $('#mock-done').innerHTML = api.mockDone(id); $('#mock-done [data-act=case-done]').focus({ preventScroll: true }); return; }
    const at = $$('#hub-list .box').indexOf(t); hubList(); ($(`#hub-list [data-act="case-done"][data-id="${id}"]`) || $$('#hub-list .box')[at] || $('#hub-hide'))?.focus({ preventScroll: true });
  },
  'hub-talk'(t) { Object.assign(VO.set, { talk: Number(t.dataset.k), asked: 1 }); api.keepVoice(); hubTalk(); },
  'play-rate'(t) { rateTurn(Number(t.dataset.r)); },
  'play-again'(t, e) { e.preventDefault(); const id = t.dataset.id; if (P?.id === id) P = null; const all = LS.get('ck.play', {}); delete all[id]; LS.set('ck.play', all); if (location.hash === '#play-' + id) api.route(); else location.hash = '#play-' + id; },
  'pick-tree'(t) { D.pick = Number(t.dataset.k); keep('done', 's-' + D.item.id, D.pick); drawStructure(true); },
  'pick-say'(t) { D.pick = Number(t.dataset.k); keep('done', 'x-' + D.item.id, D.pick); drawExhibit('#pick-h'); },
  'calc-show'() { D.calc = 'shown'; drawExhibit('#calc-out'); },
  'guess-chain'() { D.own = $('#g-own').value.trim().slice(0, 1500); D.step = 1; drawGuess('#pick-h'); },
  'guess-compare'() { readGuess(); const bad = D.vals.findIndex(v => !(v > 0)); if (bad >= 0) { $('#g-msg').textContent = 'Fill in every line first, with a number above zero.'; $('#g-' + bad).focus(); return; } finishGuess(); },
  'guess-show'() { readGuess(); finishGuess(); },
  'maths-start': startMaths, 'maths-next': nextMaths, 'maths-pass'() { answerMaths(null); },
  'books-region'(t) { B.region = t.dataset.k; for (const b of $$('[data-act=books-region]')) b.setAttribute('aria-pressed', String(b === t)); booksList(); },
  find(t) { openFinder({ firm: t.dataset.firm || '', type: t.dataset.type || '', book: t.dataset.book || '' }); },
  'find-type'(t) { openFinder({ type: t.dataset.type }); location.hash = '#find-a-case'; },
  'find-done'(t) { const k = t.dataset.k, on = !done(k); keep('done', k, on ? 1 : null); t.setAttribute('aria-pressed', String(on)); t.closest('tr').classList.toggle('on', on); },
  'find-more'() { const from = F.n; F.n += 40; finderList(); $$('.find .box')[from]?.focus({ preventScroll: true }); },
  'find-pick'() { const cs = found(), rest = cs.filter(c => !done(caseKey(c)) && c !== F.pick), a = rest.length ? rest : cs; F.pick = a[Math.floor(Math.random() * a.length)] || null; finderList(); $('#picked')?.focus({ preventScroll: true }); },
  'find-clear'() { openFinder({}); $('#f-type').focus(); }
};
function finishGuess() { D.step = 2; keep('done', 'g-' + D.item.id, 1); drawGuess('#pick-h'); }
document.addEventListener('submit', e => {
  const f = { cue: () => answerTurn(false), calc: () => { const n = toNum($('#calc-n').value); if (!isFinite(n)) { $('#calc-msg').textContent = 'Enter a number.'; return; } D.calc = n; drawExhibit('#calc-out'); }, 'm-form': () => { const n = toNum($('#m-n').value); if (!isFinite(n)) { $('#m-msg').textContent = 'Enter a number, or pass.'; return; } answerMaths(n); } }[e.target.id];
  if (f) { e.preventDefault(); f(); }
});
document.addEventListener('keydown', e => {
  if (e.isComposing || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === 'Enter' && !e.shiftKey && e.target.id === 'cue-a') { e.preventDefault(); answerTurn(false); }
  else if (S.view === 'play' && $('#rate') && /^[1-5]$/.test(e.key) && !e.target.matches?.('input, textarea, select')) rateTurn(Number(e.key));
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'cue-a' && talks() && (P?.v === 'yours' || P?.v === 'speaking')) pState(P.v);
  if (t.matches('.fac input')) { readGuess(); const g = D.item; $('#g-total').textContent = g.f.every((_, i) => D.vals[i] > 0) ? totalOf(g, D.vals) : '–'; }
  else if (t.id === 'books-q') { B.q = t.value; booksList(); }
  else if (t.id === 'f-q') { F.q = t.value; F.n = 40; finderList(); }
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'hub-level') { H.level = t.value; hubList(); }
  else if (t.id === 'hub-hide') { H.hide = t.checked; hubList(); $('#hub-hide')?.focus({ preventScroll: true }); }
  else if (t.dataset.f && t.closest('#find-f')) { F[t.dataset.f] = t.value; F.n = 40; F.pick = null; finderList(); }
  else if (t.id === 'f-hide') { F.hide = t.checked; F.n = 40; finderList(); }
});
addEventListener('pagehide', () => { if (S.view === 'play') leavePlay(); });

/* ------------------------------------------------------------------ what the doubt chat may know */
// Nothing here gives away an answer you haven’t reached: the chat is told what you can see and what you can’t.
const HOLD = '\nThe student has NOT answered this yet. Do not reveal or confirm the answer: explain the idea behind it and give one small nudge.';
function context(v) {
  if (v === 'play' && P) {
    const now = P.pos < P.m.flow.length && !P.turns[P.n] ? P.cues[P.k] : null;
    return { title: P.m.title, text: `The student is playing a written case as the candidate. This is everything they have seen so far.\nPROMPT: ${P.m.prompt}\n${P.shown.map(([w, t]) => w + ': ' + t).join('\n').slice(-9000)}${now ? `\nTHEIR NEXT STEP: ${now[1]}${HOLD}` : ''}`, ask: now ? ['Give me a nudge for this step', 'What is the interviewer looking for here?', 'Explain the last strong answer in simpler words'] : ['Where did I lose the most ground?', 'Explain the maths step by step', 'How else could this case be structured?'] };
  }
  if (v === 'drill' && D) {
    const x = D.item;
    if (D.page === 'structure') return { title: x.title, text: `A structure drill. Question: ${x.q}\n${x.o.map((o, i) => `Tree ${i + 1}: ${o.t.map(([b, p]) => b + ' (' + p.join(', ') + ')').join('; ')}${D.pick != null ? ` | ${i ? 'weaker' : 'best'}: ${o.why}` : ''}`).join('\n')}${D.pick == null ? HOLD + ' The trees are not shown to the student in this order, so don’t call one the first or the best.' : ''}`, ask: D.pick == null ? ['What makes a good structure here?', 'What does MECE mean?'] : ['Why is the best tree better?', 'Could I have used another framework?', 'How would I say this out loud?'] };
    if (D.page === 'exhibit') { const c = x.chart; return { title: x.title, text: `A chart drill. ${x.ctx}\nChart: ${c.title}\n${c.p ? c.p.map(p => `${p[0]}: ${p[1]} (${c.xl}), ${p[2]} (${c.yl})`).join('\n') : c.x.map((k, i) => k + ': ' + c.s.map(q => q[0] + ' ' + q[1][i]).join(', ')).join('\n')}${D.pick == null ? HOLD : '\n' + x.o.map((o, i) => `${i ? 'Weaker' : 'Best'} answer: ${o[0]} (${o[1]})`).join('\n')}\nSum: ${x.calc.q}${D.calc == null ? HOLD : ' Answer: ' + x.calc.how}`, ask: D.pick == null ? ['How do I read this kind of chart?', 'What should I look for first?'] : ['Why is the best answer better?', 'Show me the sum step by step', 'What would I ask next?'] }; }
    if (D.page === 'guess') return { title: x.q, text: `A guesstimate: ${x.q} Approach: ${x.way}.${D.own ? '\nThe student’s own chain: ' + D.own : ''}${D.step ? `\nChain shown to the student: ${x.f.map(f => f[1] + ' ' + f[0] + (D.step === 2 ? ` (we used ${f[2]} ${f[3]}: ${f[4]})` : '')).join('; ')}` : ''}${D.step === 2 ? `\nOur estimate: ${sig(oursOf(x))} ${x.u}. Check: ${x.check} What matters most: ${x.moves}\nThe student’s numbers: ${D.vals.map(q => isFinite(q) ? q : 'blank').join(', ')}` : HOLD}`, ask: D.step === 2 ? ['Is my number for the first line fair?', 'Show me another way to estimate this', 'How would I say this out loud?'] : ['How do I start a guesstimate like this?', 'Demand side or capacity: which fits here?'] };
    if (D.page === 'maths' && D.qs && !D.rec) { const i = D.ans.length - (D.show ? 1 : 0), q = D.qs[i]; return { title: 'Maths sprint', text: `A mental-maths question: ${q.q}${D.show ? ` Answer: ${n0(q.v)} ${q.u}. Method: ${q.how}` : HOLD}`, ask: D.show ? ['Explain this method slowly', 'Give me three more like this'] : ['Which method fits this question?'] }; }
    return { title: 'Drills', text: 'The student is on a list of drills: structures, charts, guesstimates and mental maths.', ask: ['Which drill should I do first?', 'How do I get faster at mental maths?'] };
  }
  if (v === 'books') return { title: 'Casebooks', text: 'The page lists casebooks from top business schools:\n' + SCHOOLS.map(s => `${s.n}: ${s.b.map(e => `${e.e} (${e.s === 'm' ? 'members only' : e.s === 'x' ? 'no public copy' : e.h}) ${e.t || ''}`).join('; ')}`).join('\n').slice(0, 9000), ask: ['Which three casebooks should I start with?', 'How should I use a casebook with a partner?'] };
  if (v === 'finder') { const cs = found(); return { title: 'Case finder', text: `The page lists ${cs.length} cases from 12 Indian casebooks that match the student’s filters. The first ones:\n${cs.slice(0, 60).map(c => [c[0], TOPIC[c[1]].name, LEVEL[c[3]] || '', c[4]].filter(Boolean).join(' | ')).join('\n')}`, ask: ['Which of these should I do first?', 'What do BCG cases usually look like?'] }; }
  if (v === 'progress' && Store.sessions.length) { const won = Object.fromEntries(api.Versus.matches().map(m => [m.id, `, ${m.all} points${m.prev ? ` (${{ won: 'won', lost: 'lost', draw: 'drew' }[m.res]} against ${m.prev.all})` : ' (first of its kind)'}`])); return { title: 'Your progress', text: 'The page is a game: each session earns points and is a match against the student’s last session of the same kind (live interview, written case, maths sprint or spoken quiz).\n' + api.Versus.summary() + '\nThe student’s last sessions:\n' + Store.sessions.slice(-12).map(s => `${s.date} ${s.caseTitle} (${TOPIC[s.topic]?.name || ''}, ${s.mode}): ${s.overall == null ? 'not scored' : fmt1(s.overall) + ' out of 10'}${won[s.id] || ''}${s.scores ? '; ' + SKILLS.map(k => k.name + ' ' + (s.scores[k.id] ?? 'n/a')).join(', ') : ''}${s.improvements?.length ? '; to fix: ' + s.improvements[0] : ''}`).join('\n').slice(0, 9000), ask: ['What should I work on this week?', 'How do I beat my last score?', 'Am I ready for a real interview?'] }; }
  return null;
}

return {
  home, hub, showCases, play, leavePlay, drill, isDrill, books, finder, plan, context, acts, voiceReady,
  mic(on) { if (P?.pan === 'cue') pState(on ? 'listening' : 'yours'); },
  micFailed(t) { if (S.view !== 'play' || !$('#p-talk')) return false; pState('yours', t); return true; },
  space() { if (P?.pan !== 'cue' || !$('#p-talk')) return false; playTalk(); return true; },
  quiet() { if (P?.v !== 'speaking' || !$('#pfoot .talks')) return false; api.hush(); pState('yours'); return true; },
  dataChanged(v) { if (v === 'home') { if (!$('#hero-sheet')?.contains(document.activeElement)) home(); } else if (v === 'hub') hub(); else if (v === 'learn') redrawPlans(); },
  aiChanged() { if (S.view === 'hub') hub(); },
  parts: { chartSvg, oursOf, SUMS, found, playRecord, shelf }
};
};
