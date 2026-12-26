// You versus you. Every scored session is a match against your last one of the same kind, so a live interview is never measured
// against a maths sprint. The Progress page shows the matches; the scorecard and the end of an interview say who won.
window.CK_VERSUS = api => {
const { $, esc, SKILLS, TOPIC, MOCKS, S, Store, avg, fmt1, plural, mmss, durLabel, dayKey, dayLabel, completed } = api;

const KIND = { live: ['Live interviews', 'live interview'], play: ['Written cases', 'written case'], sprint: ['Maths sprints', 'maths sprint'], quiz: ['Spoken quizzes', 'spoken quiz'] };
const kindOf = s => s.mode === 'drill' ? (s.caseId === 'maths' ? 'sprint' : 'quiz') : s.mode === 'play' ? 'play' : 'live';
const r1 = v => Math.round(v * 10) / 10, isDrill = m => m.s.mode === 'drill';
const pts = (v, m) => v == null ? '–' : v === 10 || (m && isDrill(m) && Number.isInteger(v)) ? String(v) : fmt1(v);
const andList = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1] : a[0] || '';
const Up = t => t.charAt(0).toUpperCase() + t.slice(1), midDay = k => dayLabel(k).replace(/^(Today|Yesterday)$/, x => x.toLowerCase());
const hours = min => min < 60 ? `${min} min` : `${Math.floor(min / 60)} h ${min % 60} min`;

// Every scored session in order, each with the one it plays against. A sprint with the same score is won by the faster one.
function matches() {
  const by = {}, out = [];
  for (const s of [...Store.sessions].sort((a, b) => a.startedAt - b.startedAt)) {
    if (s.unscored || s.overall == null) continue;
    const kind = kindOf(s), line = by[kind] ||= [], score = r1(s.overall), prev = line[line.length - 1] || null;
    const m = { id: s.id, s, kind, line, i: line.length, score, prev, top: line.length > 0 && line.every(x => x.score < score) };
    Object.assign(m, prev ? judge(m, prev.score, prev.s.durationSec) : { res: 'first', by: '' });
    line.push(m); out.push(m); m.no = out.length;
  }
  return out;
}
function judge(m, score, sec) {
  const gap = r1(m.score - score), late = Math.round((sec || 0) - (m.s.durationSec || 0));
  if (gap) return { res: gap > 0 ? 'won' : 'lost', by: `by ${pts(Math.abs(gap), m)}`, gap };
  if (m.kind === 'sprint' && late) return { res: late > 0 ? 'won' : 'lost', by: `by ${Math.abs(late)} s`, gap };
  return { res: 'draw', by: '', gap };
}
// Who you play against: your last session, your best one so far, or your average so far.
function rivalOf(m, who) {
  const past = m.line.slice(0, m.i); if (!past.length) return null;
  if (who === 'avg') return { name: 'Your average so far', short: 'Average', score: r1(avg(past.map(x => x.score))), skills: Object.fromEntries(SKILLS.map(k => [k.id, avg(past.map(x => x.s.scores?.[k.id]))])), right: avg(past.map(x => x.s.drill?.correct)), sec: avg(past.map(x => x.s.durationSec)), title: `Over ${past.length} ${KIND[m.kind][past.length > 1 ? 0 : 1].toLowerCase()}`, when: '' };
  const x = who === 'best' ? past.reduce((a, b) => b.score >= a.score ? b : a) : m.prev;
  return { name: who === 'best' ? 'Your best so far' : 'You, last time', short: who === 'best' ? 'Your best' : 'Last time', score: x.score, skills: x.s.scores || {}, right: x.s.drill?.correct, sec: x.s.durationSec, title: x.s.caseTitle, when: whenOf(x.s) };
}
const whenOf = s => [dayLabel(s.date), s.difficulty].filter(Boolean).join(' · ');
// Skill by skill (or, in a sprint, right answers and time): what you had this time, what you had then, and who takes the point.
function rounds(m, r) {
  const row = (x, a, b, less) => { const d = a != null && b != null ? r1(a - b) : null; return { ...x, a, b, d, res: d == null ? '' : !d ? 'draw' : (less ? d < 0 : d > 0) ? 'won' : 'lost' }; }, one = v => typeof v === 'number' ? r1(v) : null;
  if (!isDrill(m)) return SKILLS.map(k => row({ id: k.id, name: k.name, lesson: k.lesson, max: 5, show: fmt1 }, one(m.s.scores?.[k.id]), one(r?.skills[k.id])));
  const out = [row({ name: 'Right answers', max: m.s.drill?.total || 10, show: v => String(v) }, one(m.s.drill?.correct), one(r?.right))];
  if (m.kind === 'sprint') { const a = Math.round(m.s.durationSec || 0), b = r ? Math.round(r.sec || 0) : null; out.push(row({ name: 'Time', max: Math.max(a, b || 0, 1), show: mmss, faster: 1 }, a, b, true)); }
  return out;
}

/* ------------------------------------------------------------------ the poster and the duel */
let shown = '';   // the match on the screen, so that the seal lands only when it is a new one
const RES = { won: 'Won', lost: 'Lost', draw: 'Draw', first: 'First' };
function duelHtml(m, who) {
  const r = rivalOf(m, who), v = r && judge(m, r.score, r.sec), rows = rounds(m, r).filter(x => x.a != null || x.b != null), key = m.id + who, fresh = shown !== key; shown = key;
  const cnt = k => rows.filter(x => x.res === k).length, tally = [cnt('won') && `won ${cnt('won')}`, cnt('lost') && `lost ${cnt('lost')}`, cnt('draw') && `drew ${cnt('draw')}`].filter(Boolean);
  const byGap = rows.filter(x => x.d && x.lesson).sort((a, b) => b.d - a.d), up = byGap[0]?.d > 0 ? byGap[0] : null, down = byGap[byGap.length - 1]?.d < 0 ? byGap[byGap.length - 1] : null;
  const side = (cls, name, score, title, when, extra = '') => `<div class="corner ${cls}"><span class="lb">${name}</span><span class="pt">${score}</span><span class="wh">${title}</span><small>${when}</small>${extra}</div>`;
  const gapWord = x => x.d == null ? '' : !x.d ? 'level' : x.faster ? `${mmss(Math.abs(x.d))} ${x.d < 0 ? 'faster' : 'slower'}` : (x.d > 0 ? '+' : '−') + x.show(Math.abs(x.d));
  const bar = (x, val, cls) => `<span class="b ${cls}">${val == null ? '' : `<i style="width:${Math.max(2, Math.min(100, val / x.max * 100))}%"></i>`}</span>`;
  return `<section class="duel${fresh ? ' fresh' : ''}" id="duel" aria-label="Session ${m.no} against ${r ? r.name.toLowerCase() : 'nobody yet'}" tabindex="-1">
  <div class="ring">${side('a', 'You, this time', pts(m.score, m), esc(m.s.caseTitle), esc(whenOf(m.s)), m.top ? '<span class="flag">New best score</span>' : '')}
  ${r ? side('b', r.name, pts(r.score, m), esc(r.title), esc(r.when)) : side('b', 'No rival yet', '?', `This is your first ${KIND[m.kind][1]}.`, 'Next time, you play against this score.')}
  ${r ? `<p class="seal ${v.res}"><b>${RES[v.res]}</b>${v.by ? `<span>${v.by}</span>` : ''}</p>` : ''}</div>
  ${rows.length ? `<div class="bhead"><span class="sw a">This time</span><h2>${isDrill(m) ? 'Point by point' : 'Skill by skill, out of 5'}</h2><span class="sw b">${r ? r.short : 'Next time'}</span></div>
  <ul class="bouts">${rows.map(x => `<li><span class="sr">${esc(x.name)}: ${x.a == null ? 'not scored this time' : x.show(x.a) + ' this time'}${r ? `, ${x.b == null ? 'not scored' : x.show(x.b)} for ${r.name.toLowerCase()}` : ''}.${x.res ? ` ${x.res === 'draw' ? 'Level' : 'You ' + x.res + ' this one'}.` : ''}</span><span class="n${x.res === 'won' ? ' win' : ''}" aria-hidden="true">${x.a == null ? '–' : x.show(x.a)}</span>${bar(x, x.a, 'l')}<span class="nm" aria-hidden="true">${esc(x.name)}${x.res ? ` <small class="${x.res}">${gapWord(x)}</small>` : ''}</span>${bar(x, r ? x.b : null, 'r')}<span class="n r${x.res === 'lost' ? ' win' : ''}" aria-hidden="true">${!r ? '' : x.b == null ? '–' : x.show(x.b)}</span></li>`).join('')}</ul>` : ''}
  <div class="bfoot">${[tally.length ? `You ${andList(tally)}.` : '', up ? `Biggest gain: ${up.name.toLowerCase()}, up ${fmt1(up.d)}.` : '', down ? `Biggest drop: ${down.name.toLowerCase()}, down ${fmt1(-down.d)}. <a href="#lesson-${esc(down.lesson)}">Go over ${down.name.toLowerCase()}</a>` : ''].filter(Boolean).join(' ').replace(/^.+$/, '<p>$&</p>')}
  <span class="row"><a class="btn small" href="#score-${esc(m.id)}">Scorecard</a>${m.s.transcript?.length ? `<a class="btn small ghost" href="#recap-${esc(m.id)}">Recap</a>` : ''}</span></div></section>`;
}
// What it takes to win the next one, and a button to start it.
function nextHtml(m) {
  const ten = m.score >= 10, sec = m.s.durationSec || 0, what = KIND[m.kind][1];
  const goal = m.kind === 'sprint' ? (ten ? `Get all ten right again, in under ${mmss(sec)}.` : `Get ${m.score + 1} right, or ${pts(m.score, m)} in under ${mmss(sec)}.`)
    : ten ? 'You can’t beat a 10, but you can match it.' : `Score ${m.kind === 'quiz' && Number.isInteger(m.score) ? m.score + 1 : fmt1(m.score + .1)} or more in your next ${what}.`;
  const low = isDrill(m) ? null : SKILLS.map(k => ({ k, v: m.s.scores?.[k.id] })).filter(x => typeof x.v === 'number' && x.v < 4.5).sort((a, b) => a.v - b.v)[0];
  const open = MOCKS.filter(x => !completed(x.id)), c = open.find(x => x.topic === m.s.topic) || open[0];
  const go = m.kind === 'sprint' ? '<a class="btn primary" href="#maths">Start the next sprint</a>'
    : m.kind === 'quiz' ? `<button class="btn primary" type="button" data-act="drill-again" data-topic="${esc(m.s.topic)}">Take the next quiz</button>`
    : m.kind === 'live' ? '<button class="btn primary" type="button" data-act="practise-topic" data-topic="mixed">Start the next interview</button>'
    : c ? `<a class="btn primary" href="#play-${esc(c.id)}">Play the next case</a>` : '<a class="btn primary" href="#practice">Choose a case</a>';
  return `<div class="reco nextm"><span><b>To beat yourself:</b> ${goal}${low ? ` Your easiest points are in ${low.k.name.toLowerCase()}, at ${fmt1(low.v)} out of 5. <a href="#lesson-${esc(low.k.lesson)}">Go over it first</a>` : ''}${m.kind === 'play' && c ? `<small>Next up: ${esc(c.title)}</small>` : ''}</span>${go}</div>`;
}

/* ------------------------------------------------------------------ the record */
const dayNo = key => Math.round(new Date(key + 'T12:00:00').getTime() / 864e5);
function daysInRow() {
  const set = new Set(Store.sessions.map(s => dayNo(s.date))), today = dayNo(dayKey()); let now = 0, best = 0;
  for (let d = set.has(today) ? today : today - 1; set.has(d); d--) now++;
  for (const d of set) if (!set.has(d - 1)) { let n = 1; while (set.has(d + n)) n++; best = Math.max(best, n); }
  return { now, best };
}
function winRuns(list) {
  let now = 0, best = 0; for (const m of list) { if (m.res === 'first') continue; now = m.res === 'won' ? now + 1 : 0; best = Math.max(best, now); }
  return { now, best };
}
function recordHtml(list, kind) {
  const n = k => list.filter(m => m.res === k).length, run = winRuns(list), days = daysInRow(), cases = list.filter(m => !isDrill(m)), best = (cases.length ? cases : list).reduce((a, b) => b.score > a.score ? b : a);
  const mine = Store.sessions.filter(s => kind === 'all' || kindOf(s) === kind), min = Math.round(mine.reduce((a, s) => a + (s.durationSec || 0), 0) / 60), card = (h, k, p) => `<div class="card"><h3>${h}</h3><div class="k">${k}</div><p>${p}</p></div>`;
  const played = n('won') + n('lost') + n('draw');
  return `<div class="cards duo">${card('Your record', played ? `${n('won')} won, ${n('lost')} lost` : 'No matches yet', played ? (n('draw') ? `And ${plural(n('draw'), 'draw')}. ` : '') + `${plural(played, 'match').replace(/matchs$/, 'matches')} against yourself.` : 'It starts with your second session of a kind.')}
  ${card('Winning run', run.now > 1 ? `${run.now} in a row` : run.now ? '1 win' : 'None right now', run.best > run.now ? `Your longest is ${run.best}.` : run.now > 1 ? 'This is your longest so far.' : run.now ? 'Win the next one to make it two.' : 'Win one to start it.')}
  ${card('Best score', `${pts(best.score, best)}`, `<a href="#score-${esc(best.id)}">${esc(best.s.caseTitle)}</a>, ${esc(midDay(best.s.date))}`)}
  ${card('Time spent', hours(min), `${plural(mine.length, 'session')}. ${days.now > 1 ? `You’ve practised ${days.now} days in a row.` : days.best > 1 ? `Your longest run is ${days.best} days in a row.` : 'Come back tomorrow for two days in a row.'}`)}</div>`;
}

/* ------------------------------------------------------------------ match by match, and every number */
const CHART = 24, rowsNow = () => matchMedia('(max-width:640px)').matches ? 5 : 12;
function chartHtml(list, cur) {
  const some = list.slice(-CHART), last = list[list.length - 1], y = v => Math.max(0, Math.min(100, v * 10));
  const col = m => {
    const beat = m.prev?.score, top = Math.max(m.score, beat ?? 0), who = `${Up(KIND[m.kind][1])}, ${midDay(m.s.date)}`;
    return `<li><button type="button" data-act="vs-match" data-id="${esc(m.id)}" aria-pressed="${m.id === cur.id}" aria-label="Session ${m.no}. ${esc(who)}: ${pts(m.score, m)}${beat == null ? ', your first one' : `, with ${pts(beat, m)} to beat. ${RES[m.res]}`}" data-tip="${esc(who)}|${pts(m.score, m)}${beat == null ? '' : ` against ${pts(beat, m)}`}"><span class="t"><i style="height:${y(m.score)}%"></i>${beat == null ? '' : `<u style="bottom:${y(beat)}%"></u>`}<b style="bottom:${y(top)}%">${pts(m.score, m)}</b></span><span class="res ${m.res}">${RES[m.res]}</span><span class="no">${m.no}</span></button></li>`;
  };
  return `<h2>Match by match</h2><p class="cap">Each bar is a session, out of 10. The line across it is the score you had to beat: your last one of the same kind. Choose a bar to see that match at the top.</p>
  <div class="scroll" id="mcols" tabindex="0" role="region" aria-label="Your sessions as bars"><ol class="mcols"><li class="ax" aria-hidden="true"><span class="t"><s>10</s><s>5</s><s>0</s></span></li>${some.map(col).join('')}<li class="slot"><span class="sr">Your next ${KIND[last.kind][1]} has ${pts(last.score, last)} to beat.</span><span class="t" aria-hidden="true"><em></em><u style="bottom:${y(last.score)}%"></u><b style="bottom:${y(last.score)}%">${pts(last.score, last)}</b></span><span class="res" aria-hidden="true">Next</span></li></ol></div>
  ${list.length > some.length ? `<p class="cap">These are your last ${CHART} of ${list.length} sessions. All of them are in the table.</p>` : ''}`;
}
function cellHtml(m, k) {
  const a = m.s.scores?.[k.id], b = m.prev?.s.scores?.[k.id]; if (typeof a !== 'number') return `<td class="num hc" data-l="${esc(k.name)}"><span aria-hidden="true">–</span><span class="sr">not scored</span></td>`;
  const d = typeof b === 'number' ? r1(r1(a) - r1(b)) : 0;
  return `<td class="num hc" data-l="${esc(k.name)}" style="--v:${r1(a)}">${fmt1(a)}${d ? `<small class="${d > 0 ? 'won' : 'lost'}"><span class="sr">${d > 0 ? 'up' : 'down'} </span><span aria-hidden="true">${d > 0 ? '▲' : '▼'}</span>${fmt1(Math.abs(d))}</small>` : ''}</td>`;
}
// A table keeps its meaning for screen readers when the phone layout turns its rows into cards.
const roles = h => h.replace(/<(table|thead|tbody|tr|td|th scope="row"|th)(?=[ >])/g, t => `${t} role="${{ table: 'table', thead: 'rowgroup', tbody: 'rowgroup', tr: 'row', td: 'cell', th: 'columnheader', 'th scope="row"': 'rowheader' }[t.slice(1)]}"`);
function tableHtml(all, kind, cur) {
  const at = new Map(all.map(m => [m.id, m])), list = [...Store.sessions].filter(s => kind === 'all' || kindOf(s) === kind).sort((a, b) => b.startedAt - a.startedAt), some = S.vs.all ? list : list.slice(0, rowsNow());
  const row = s => {
    const m = at.get(s.id), meta = [KIND[kindOf(s)][1], s.difficulty, dayLabel(s.date), durLabel(s.durationSec || 0), s.hints ? plural(s.hints, 'hint') : ''].filter(Boolean).map(x => x.replace(/ /g, '\u00a0')).join(' · ');
    const name = `<th scope="row"><a href="#score-${esc(s.id)}">${esc(s.caseTitle)}</a><small>${esc(Up(meta))}</small></th>`, recap = `<td class="rc">${s.transcript?.length ? `<a class="btn small ghost" href="#recap-${esc(s.id)}" aria-label="Recap: ${esc(s.caseTitle)}">Recap</a>` : ''}</td>`;
    if (!m) return `<tr><td class="num no"></td>${name}<td colspan="${SKILLS.length + 2}" class="muted wd">Not scored yet. Open it to get your scorecard.</td>${recap}</tr>`;
    return `<tr${m.id === cur?.id ? ' class="on"' : ''}><td class="num no">${m.no}</td>${name}<td class="num sc">${pts(m.score, m)}</td><td class="rs">${m.prev ? `<button class="res ${m.res}" type="button" data-act="vs-match" data-id="${esc(m.id)}" aria-label="${RES[m.res]} ${m.by}. See this match">${RES[m.res]}${m.by ? `<small>${m.by}</small>` : ''}</button>` : '<span class="res first">First</span>'}</td>${isDrill(m) ? `<td colspan="${SKILLS.length}" class="muted wd">${s.drill ? `${s.drill.correct} of ${s.drill.total} right` : ''}${m.kind === 'sprint' ? ` in ${mmss(s.durationSec || 0)}` : ''}</td>` : SKILLS.map(k => cellHtml(m, k)).join('')}${recap}</tr>`;
  };
  return `<h2 style="margin-top:40px">Session by session</h2><p class="cap">Skills are out of 5. The arrows compare them with your last session of the same kind.</p>
  <div class="scroll" tabindex="0" role="region" aria-label="Every session with its scores">${roles(`<table class="log vst"><thead><tr><th class="no"><span class="sr">Number</span></th><th>Session</th><th>Score</th><th>Result</th>${SKILLS.map(k => `<th>${esc(k.name)}</th>`).join('')}<th><span class="sr">Recap</span></th></tr></thead><tbody>${some.map(row).join('')}</tbody></table>`)}</div>
  ${list.length > some.length ? `<button class="btn ghost" type="button" data-act="vs-all" style="margin-top:14px">Show all ${list.length} sessions</button>` : ''}`;
}

/* ------------------------------------------------------------------ stamps */
function stamps(all) {
  const cases = all.filter(m => !isDrill(m)), vals = m => SKILLS.map(k => m.s.scores?.[k.id]).filter(v => typeof v === 'number'); let run = 0, three = null;
  for (const m of all) { if (m.res === 'first') continue; run = m.res === 'won' ? run + 1 : 0; if (run === 3) three ||= m; }
  const sweep = m => { if (!m.prev) return false; const r = rounds(m, rivalOf(m, 'last')).filter(x => x.d != null); return r.length >= 5 && r.every(x => x.d > 0); };
  const days = [...new Set(Store.sessions.map(s => s.date))].sort(); let n = 0, five = ''; days.forEach((d, i) => { n = i && dayNo(d) - dayNo(days[i - 1]) === 1 ? n + 1 : 1; if (n >= 5) five ||= d; });
  const now = winRuns(all).now, inRow = daysInRow().now, S1 = (mark, name, how, m, soon) => ({ mark, name, how, date: m?.s ? m.s.date : m || '', soon });
  return [
    S1('1', 'First match', 'Finish a session with a score.', all[0]),
    S1('Win', 'First win', 'Beat your last score.', all.find(m => m.res === 'won')),
    S1('Back', 'Comeback', 'Win the match after a lost one.', all.find(m => m.res === 'won' && m.prev?.res === 'lost')),
    S1('×3', 'Hat-trick', 'Win three matches in a row.', three, now ? `${Math.min(now, 3)} of 3 so far` : ''),
    S1('All', 'Clean sweep', 'Win every skill in one match.', cases.find(sweep)),
    S1('3+', 'All-rounder', 'Score 3 or more in every skill, in one case.', cases.find(m => vals(m).length >= 6 && vals(m).every(v => v >= 3))),
    S1('8+', 'Top marks', 'Score 8 or more in a case.', cases.find(m => m.score >= 8)),
    S1('5', 'Five days', 'Practise five days in a row.', five, inRow > 1 ? `${Math.min(inRow, 5)} of 5 so far` : '')
  ];
}
function stampsHtml(all) {
  const list = stamps(all), got = list.filter(x => x.date).length;
  return `<h2 style="margin-top:44px">Your stamps</h2><p class="cap">${got === list.length ? 'You have all of them.' : `You have ${got} of ${list.length}.`}</p>
  <ul class="stamps">${list.map(x => `<li${x.date ? ' class="got"' : ''}><i aria-hidden="true">${x.mark}</i><span><b>${x.name}</b><small>${x.how}</small><small class="${x.date ? 'won' : ''}">${x.date ? `Yours since ${esc(midDay(x.date))}` : x.soon || ''}</small></span></li>`).join('')}</ul>`;
}

/* ------------------------------------------------------------------ the page */
// The top of the Progress page: everything up to your strong and weak spots.
function page() {
  const all = matches(), kinds = Object.keys(KIND).filter(k => Store.sessions.some(s => kindOf(s) === k)); if (S.vs.kind !== 'all' && !kinds.includes(S.vs.kind)) S.vs.kind = 'all';
  const kind = S.vs.kind, list = kind === 'all' ? all : all.filter(m => m.kind === kind), cur = list.find(m => m.id === S.vs.id) || list[list.length - 1];
  const seg = (label, act, now, opts) => `<div class="seg" role="group" aria-label="${label}">${opts.map(([k, t]) => `<button type="button" data-act="${act}" data-k="${k}" aria-pressed="${k === now}">${t}</button>`).join('')}</div>`;
  const pick = kinds.length > 1 ? seg('Which sessions', 'vs-kind', kind, [['all', 'All'], ...kinds.map(k => [k, KIND[k][0]])]) : '';
  const top = `<h1>You versus you</h1><p class="lead">Every session is a match against your last one of the same kind. Beat that score, and you win.</p>`;
  if (!cur) return `${top}<div class="vsctl">${pick}</div><div class="empty"><p>None of these has a score yet. Open one to get its scorecard, and the first match can start.</p></div>${tableHtml(all, kind)}`;
  if (cur.i < 2) S.vs.who = 'last';   // with one earlier session, last time, best and average are the same
  return `${top}<div class="vsctl">${pick}${cur.i > 1 ? `<span class="ag"><span>Play against</span>${seg('Play against', 'vs-who', S.vs.who, [['last', 'Last time'], ['best', 'My best'], ['avg', 'My average']])}</span>` : ''}</div>
  ${duelHtml(cur, S.vs.who)}${nextHtml(list[list.length - 1])}${recordHtml(list, kind)}${chartHtml(list, cur)}${tableHtml(all, kind, cur)}${stampsHtml(all)}`;
}
function drawn() { const c = $('#mcols'); if (c) c.scrollLeft = c.scrollWidth; }
// One line for the scorecard and the end of an interview: did you beat yourself?
function line(id) {
  const m = matches().find(x => x.id === id); if (!m) return '';
  const what = KIND[m.kind][1]; if (!m.prev) return `<p class="vs1">This is your first ${what}, so it’s the score to beat next time.</p>`;
  return `<p class="vs1"><b class="${m.res}">${{ won: 'You beat yourself', lost: 'Your last one was better', draw: 'A draw with yourself' }[m.res]}:</b> ${pts(m.score, m)} now, ${pts(m.prev.score, m)} in your last ${what}${m.kind === 'sprint' && !m.gap && m.by ? `, and ${m.by.slice(3)} ${m.res === 'won' ? 'faster' : 'slower'}` : ''}. <button class="link" type="button" data-act="vs-match" data-id="${esc(m.id)}">See the match</button></p>`;
}
return { page, drawn, line, matches, rivalOf, rounds, stamps };
};
