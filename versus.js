// You versus you. Every scored session earns points and plays against your last one of the same kind, so a live interview is never
// measured against a maths sprint. The Progress page says where you stand and shows the matches; the scorecard and the end of an
// interview say who won.
window.CK_VERSUS = api => {
const { $, esc, SKILLS, MOCKS, S, Store, avg, clamp, fmt1, plural, mmss, durLabel, dayKey, dayLabel, completed } = api;

const KIND = { live: ['Live interviews', 'live interview'], play: ['Written cases', 'written case'], sprint: ['Maths sprints', 'maths sprint'], quiz: ['Spoken quizzes', 'spoken quiz'] };
const kindOf = s => s.mode === 'drill' ? (s.caseId === 'maths' ? 'sprint' : 'quiz') : s.mode === 'play' ? 'play' : 'live', many = k => KIND[k][0].toLowerCase();
const r1 = v => Math.round(v * 10) / 10, isDrill = m => m.kind === 'sprint' || m.kind === 'quiz';
// A score out of 10. A sprint counts right answers, so it gets a whole number.
const ten = (v, m) => v == null ? '–' : v === 10 || (m && isDrill(m) && Number.isInteger(v)) ? String(v) : fmt1(v);
const andList = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1] : a[0] || '', minutes = n => plural(n, 'minute');
const Up = t => t.charAt(0).toUpperCase() + t.slice(1), midDay = k => dayLabel(k).replace(/^(Today|Yesterday)$/, x => x.toLowerCase());
const WORDS = ['no', 'one', 'two', 'three'], hours = min => [min >= 60 && `${Math.floor(min / 60)} h`, (min % 60 || !min) && `${min % 60} min`].filter(Boolean).join(' ');
const aCase = d => (d === 'Easy' ? 'an ' : 'a ') + d.toLowerCase(), clock = s => mmss(s).replace(/^0(?=\d:)/, '');
const RES = { won: 'Won', lost: 'Lost', draw: 'Draw', first: 'First' };

/* ------------------------------------------------------------------ points */
// Good answers count most: your score out of 10, times 10. A harder case adds a share of that. Time to spare adds up to 15 points,
// but only from a score of 6 on, so rushing through a case never pays.
const HARD = { Easy: 0, Moderate: .25, Challenging: .5 }, GOOD = 6, MOST = 15, SPRINT = 300;
// The minutes a case should take. A written one has them next to its title.
const minutesOf = s => (s.mode === 'play' && MOCKS.find(x => x.id === s.caseId)?.minutes) || (s.topic === 'guesstimate' ? 15 : { Easy: 20, Challenging: 30 }[s.difficulty] || 25);
const used = s => Math.ceil((s.durationSec || 0) / 60);
function pointsOf(s, kind = kindOf(s)) {
  const ans = Math.round(s.overall * 10), sec = s.durationSec || 0, good = s.overall >= GOOD && sec > 0;
  if (kind === 'quiz') return { ans, hard: 0, fast: 0, all: ans };
  if (kind === 'sprint') { const fast = good ? Math.max(0, Math.floor((SPRINT - sec) / 5)) : 0; return { ans, hard: 0, fast, all: ans + fast }; }
  const mins = minutesOf(s), spare = sec ? mins - used(s) : 0, hard = Math.round(ans * (HARD[s.difficulty] || 0)), fast = good && !s.early ? clamp(spare, 0, MOST) : 0;
  return { ans, hard, fast, all: ans + hard + fast, mins, spare };
}
// Where each part of the points comes from.
function factsOf(m) {
  const { s, p } = m;
  if (m.kind === 'quiz') return { ans: s.drill ? `${s.drill.correct} of ${s.drill.total}` : `${ten(m.score, m)} out of 10` };
  if (m.kind === 'sprint') return { ans: `${s.drill?.correct ?? m.score} of ${s.drill?.total || 10}`, fast: s.durationSec ? clock(s.durationSec) : 'No time saved' };
  const none = p.spare > 0 && !p.fast ? (s.early ? ', but you stopped early' : `, but it counts from a ${GOOD}`) : '';
  return { ans: `${ten(m.score)} out of 10`, hard: s.difficulty || 'No level set', fast: s.durationSec ? `${used(s)} of ${p.mins} min${none}` : 'No time saved' };
}
// In words, for the end of an interview: 74 for your answers, 19 for a moderate case, and so on.
function receipt(m) {
  const { p, s } = m, out = [m.kind === 'sprint' ? `${p.ans} for ${plural(s.drill?.correct ?? m.score, 'right answer')}` : `${p.ans} for your answers`];
  if (p.hard) out.push(`${p.hard} for ${aCase(s.difficulty)} case`);
  if (p.fast) out.push(m.kind === 'sprint' ? `${p.fast} for finishing in ${clock(s.durationSec)}` : `${p.fast} for ${p.spare > MOST ? 'finishing with plenty of time to spare' : `${minutes(p.spare)} to spare`}`);
  return andList(out);
}
// Whole numbers that add up to the total that is shown.
function whole(parts, total) {
  const out = parts.map(Math.floor), by = parts.map((p, i) => [p - out[i], i]).sort((a, b) => b[0] - a[0]); let left = total - out.reduce((a, b) => a + b, 0);
  for (let i = 0; left > 0; i++, left--) out[by[i % by.length][1]]++;
  for (let i = by.length - 1; left < 0; i--, left++) out[by[(i + by.length) % by.length][1]]--;
  return out;
}
const PARTS = ['ans', 'hard', 'fast'], meanOf = (list, f) => avg(list.map(f));

// Every scored session in order, each with the one it plays against.
function matches() {
  const by = {}, out = [];
  for (const s of [...Store.sessions].sort((a, b) => a.startedAt - b.startedAt)) {
    if (s.unscored || s.overall == null) continue;
    const kind = kindOf(s), line = by[kind] ||= [], prev = line[line.length - 1] || null, p = pointsOf(s, kind);
    const m = { id: s.id, s, kind, line, i: line.length, score: r1(s.overall), p, all: p.all, prev, top: line.length > 0 && line.every(x => x.all < p.all) };
    Object.assign(m, prev ? judge(m, prev.all) : { res: 'first', by: '' });
    line.push(m); out.push(m); m.no = out.length;
  }
  return out;
}
function judge(m, all) {
  const gap = m.all - all; return gap ? { res: gap > 0 ? 'won' : 'lost', by: `by ${Math.abs(gap)}`, gap } : { res: 'draw', by: '', gap };
}
// Who you play against: your last session, your best one so far, or your average so far.
function rivalOf(m, who) {
  const past = m.line.slice(0, m.i); if (!past.length) return null;
  if (who === 'avg') {
    const all = Math.round(meanOf(past, x => x.all)), [ans, hard, fast] = whole(PARTS.map(k => meanOf(past, x => x.p[k])), all), sec = meanOf(past, x => x.s.durationSec || null), n = r1(meanOf(past, x => x.s.drill?.correct ?? x.score));
    return { name: 'Your average so far', short: 'Average', all, p: { ans, hard, fast, all }, facts: { ans: isDrill(m) ? `${fmt1(n)} right` : `${ten(r1(meanOf(past, x => x.score)))} out of 10`, hard: '', fast: sec == null ? '' : m.kind === 'sprint' ? clock(sec) : `${Math.ceil(sec / 60)} min` },
      skills: Object.fromEntries(SKILLS.map(k => [k.id, avg(past.map(x => x.s.scores?.[k.id]))])), title: `Over ${past.length} ${KIND[m.kind][past.length > 1 ? 0 : 1].toLowerCase()}`, when: '' };
  }
  const x = who === 'best' ? past.reduce((a, b) => b.all >= a.all ? b : a) : m.prev;
  return { name: who === 'best' ? 'Your best so far' : 'You, last time', short: who === 'best' ? 'Your best' : 'Last time', all: x.all, p: x.p, facts: factsOf(x), skills: x.s.scores || {}, title: x.s.caseTitle, when: whenOf(x.s) };
}
const whenOf = s => [dayLabel(s.date), s.difficulty].filter(Boolean).map(x => `<i>${esc(x)}</i>`).join(' ');
const row = (x, a, b) => { const d = a != null && b != null ? r1(a - b) : null; return { ...x, a, b, d, res: d == null ? '' : !d ? 'draw' : d > 0 ? 'won' : 'lost' }; };
// How the points add up, part by part.
function pointRows(m, r) {
  const f = factsOf(m), name = { ans: isDrill(m) ? 'Right answers' : 'Answers', hard: 'Difficulty', fast: 'Speed' };
  return (m.kind === 'quiz' ? ['ans'] : m.kind === 'sprint' ? ['ans', 'fast'] : PARTS).map(k => row({ name: name[k], max: 100, show: String, fa: f[k], fb: r?.facts[k] || '' }, m.p[k], r ? r.p[k] : null));
}
// Skill by skill: what you had this time, what you had then, and who takes the point.
function rounds(m, r) {
  const one = v => typeof v === 'number' ? r1(v) : null;
  return isDrill(m) ? [] : SKILLS.map(k => row({ id: k.id, name: k.name, lesson: k.lesson, max: 5, show: fmt1 }, one(m.s.scores?.[k.id]), one(r?.skills[k.id])));
}

/* ------------------------------------------------------------------ where you stand: better, steady or slipping, and why */
const STEADY = 5;   // points: anything smaller is noise
const byId = id => SKILLS.find(k => k.id === id), skillsOf = list => Object.fromEntries(SKILLS.map(k => [k.id, avg(list.map(m => m.s.scores?.[k.id]))]));
// Your last few sessions of a kind against the few before them.
function trend(line) {
  const n = line.length, kind = line[0].kind; if (n < 3) return { v: 'early', n, kind, line };
  const k = n < 6 ? 2 : 3, now = line.slice(-k), then = line.slice(Math.max(0, n - 2 * k), n - k), a = Math.round(meanOf(now, m => m.all)), b = Math.round(meanOf(then, m => m.all)), d = a - b;
  // Difficulty is a share of the answers, so a better answer also earns more there. Only harder or easier cases count as such: the rest goes to the answers.
  const dif = x => meanOf(now, x) - meanOf(then, x), level = m => HARD[m.s.difficulty] || 0, quick = dif(m => m.p.fast), tough = dif(level) * meanOf([...now, ...then], m => m.p.ans);
  const [ans, hard, fast] = whole([dif(m => m.all) - quick - tough, tough, quick], d);
  const easier = d <= -STEADY && d - hard > -STEADY && ans > -STEADY;   // the points only fell because the cases were easier: your answers held up
  return { v: d >= STEADY ? 'up' : d <= -STEADY && !easier ? 'down' : 'flat', n, kind, line, k, now, then, a, b, d, ans, hard, fast, easier };
}
const HEAD = { up: 'You’re getting better at', flat: 'You’re holding steady in', down: 'You’re slipping in' };
function trendHead(t) { return t.v !== 'early' ? `${HEAD[t.v]} ${many(t.kind)}` : t.n === 1 ? `Your first ${KIND[t.kind][1]} is in` : 'Too early to tell'; }
function trendText(t) {
  const what = KIND[t.kind][1], [first, second] = t.line;
  if (t.n === 1) return `It earned ${plural(first.all, 'point')}. That’s the number to beat next time. After three, you’ll see here whether you’re getting better.`;
  if (t.v === 'early') return `Your second ${what} earned ${second.gap ? `${plural(Math.abs(second.gap), 'point')} ${second.gap > 0 ? 'more' : 'fewer'} than` : 'as many points as'} your first. After one more, you’ll see here whether you’re getting better, holding steady or slipping.`;
  const before = t.then.length === 1 ? 'the time before' : `the ${WORDS[t.then.length]} before`;
  return `Your last ${WORDS[t.k]} earned ${t.a} points each on average, ${t.d > 0 ? `up from ${t.b} in` : t.d < 0 ? `down from ${t.b} in` : 'the same as in'} ${before}.`.replace('in the time before', 'the time before');
}
const WHY = { ans: ['Better answers', 'Weaker answers'], hard: ['Harder cases', 'Easier cases'], fast: ['Quicker finishes', 'Slower finishes'] }, WHY2 = { ans: ['More right answers', 'Fewer right answers'], fast: WHY.fast };
const whyList = t => t.v === 'early' ? [] : PARTS.filter(k => t[k]).sort((a, b) => Math.abs(t[b]) - Math.abs(t[a])).map(k => ({ k, d: t[k], word: (t.kind === 'sprint' || t.kind === 'quiz' ? WHY2 : WHY)[k][t[k] > 0 ? 0 : 1] }));
// The one thing to do about it.
function advice(t) {
  if (t.v === 'early') return '';
  const drill = t.kind === 'sprint' || t.kind === 'quiz', go = k => `<a href="#lesson-${esc(k.lesson)}">Go over ${esc(k.name.toLowerCase())}</a>`;
  if (t.kind === 'sprint') return t.v === 'up' ? '' : t.ans < 0 ? 'Take a little longer over each sum. A right answer is worth 10 points, and 10 seconds only 2.' : 'Your answers are fine, so go for speed. Every 5 seconds under 5 minutes add a point.';
  if (drill) return '';
  if (t.easier) return 'Your answers are about as good as before, but the cases were easier, and those earn less. Go back to a harder one.';
  const now = skillsOf(t.now), then = skillsOf(t.then), have = SKILLS.filter(k => now[k.id] != null), low = have.sort((a, b) => now[a.id] - now[b.id])[0];
  if (t.v === 'down') {
    if (t.fast < 0 && t.fast <= t.ans) { const m = l => Math.round(meanOf(l, x => used(x.s))); return `Most of it is time: ${minutes(m(t.now))} on average, and ${m(t.then)} before. Put a clock next to you and stop each answer after two minutes.`; }
    const drop = have.filter(k => then[k.id] != null).sort((a, b) => (now[a.id] - then[a.id]) - (now[b.id] - then[b.id]))[0], by = drop ? r1(then[drop.id] - now[drop.id]) : 0;
    if (by >= .3) return `${esc(drop.name)} fell the most, by ${fmt1(by)} out of 5. ${go(drop)}`;
  }
  if (t.v === 'flat' && t.ans <= -STEADY && t.hard >= STEADY) return 'You scored lower, but on harder cases, and that evens out. Stay on them: your answers will catch up.';
  if (t.v === 'up' && !t.now.some(m => m.s.difficulty === 'Challenging')) return 'Ready for more? A challenging case earns half as much again for the same answers.';
  return low && now[low.id] < 4.5 ? `Your weakest skill lately is ${esc(low.name.toLowerCase())}, at ${fmt1(now[low.id])} out of 5. ${go(low)}` : '';
}
// Your level comes from your last three cases, live or written.
const RANKS = [['Applicant', 0], ['Intern', 40], ['Analyst', 60], ['Associate', 80], ['Manager', 100], ['Principal', 120], ['Partner', 140]];
const rankOf = v => RANKS.reduce((a, [, from], i) => v >= from ? i : a, 0);
function level(all) {
  const cs = all.filter(m => !isDrill(m)), n = cs.length; if (!n) return null;
  const at = k => Math.round(meanOf(cs.slice(Math.max(0, k - 3), k), m => m.all)), v = at(n), i = rankOf(v); let hi = { i: -1 };
  for (let k = 1; k <= n; k++) if (rankOf(at(k)) > hi.i) hi = { i: rankOf(at(k)), m: cs[k - 1] };
  return { v, i, n: Math.min(n, 3), last: cs[n - 1], hi, then: n > 3 ? rankOf(at(n - 3)) : null, was: n > 1 ? rankOf(at(n - 1)) : null };
}
const LINE = { up: 'M4 40 21 29l13 6 24-25M43 9h16v16', flat: 'M4 25l15-4 15 7 24-3M48 14l11 11-11 11', down: 'M4 9l17 12 13-6 24 25M43 41h16V25', early: 'M4 40 21 29M34 25h.1M46 25h.1M58 25h.1' };
const trendIcon = v => `<svg class="ti" viewBox="0 0 64 50" aria-hidden="true"><path d="${LINE[v]}" fill="none" stroke="currentColor" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
function levelHtml(l) {
  const next = RANKS[l.i + 1], more = [l.hi.i > l.i ? `Your highest so far: ${RANKS[l.hi.i][0]}, on ${midDay(l.hi.m.s.date)}.`.replace(/on (today|yesterday)/, '$1') : l.then != null && l.then < l.i ? `Three cases ago you were at ${RANKS[l.then][0]}.` : ''].filter(Boolean).join(' ');
  return `<div class="mylvl"><h3>Your level</h3><p class="lv">${RANKS[l.i][0]}<span class="sr">, step ${l.i + 1} of ${RANKS.length}</span></p>
  <ol class="stairs" aria-hidden="true">${RANKS.map(([name], i) => `<li class="${i === l.i ? 'on' : i < l.i ? 'past' : ''}" style="--i:${i}"><i></i><span>${name}</span></li>`).join('')}</ol>
  <p>${l.n > 1 ? `Your ${l.n < 3 ? 'first' : 'last'} ${WORDS[l.n]} cases earned ${l.v} points each on average` : `Your first case earned ${plural(l.v, 'point')}`}. ${next ? `${next[0]} starts at ${next[1]}.` : 'That’s the top level.'}${more ? ` ${more}` : ''}</p></div>`;
}
const mainKind = all => ([...all].reverse().find(m => !isDrill(m)) || all[all.length - 1]).kind;
function standHtml(all, kind) {
  const have = Object.keys(KIND).filter(k => all.some(m => m.kind === k)), main = kind === 'all' ? mainKind(all) : kind, t = trend(all.filter(m => m.kind === main)), rest = kind === 'all' ? have.filter(k => k !== main).map(k => trend(all.filter(m => m.kind === k))) : [];
  const l = main === 'sprint' || main === 'quiz' ? null : level(all), tip = advice(t), away = Math.round((new Date(dayKey() + 'T12:00:00') - new Date(all[all.length - 1].s.date + 'T12:00:00')) / 864e5);
  const small = x => x.v === 'early' ? `<b>Too early to tell</b> for ${many(x.kind)}: ${x.n} so far.` : `<b class="${{ up: 'won', down: 'lost', flat: '' }[x.v]}">${{ up: 'Getting better', flat: 'Holding steady', down: 'Slipping' }[x.v]}</b> ${x.v === 'up' ? 'at' : 'in'} ${many(x.kind)}: ${x.a} points each on average, ${x.b} before.`;
  return `<section class="stand v-${t.v}${l ? '' : ' solo'}" aria-labelledby="st-h"><div class="vd">${trendIcon(t.v)}<div><h2 id="st-h">${trendHead(t)}</h2><p>${trendText(t)}</p>
  ${whyList(t).length ? `<ul class="why" aria-label="Why">${whyList(t).map(w => `<li><span class="${w.d > 0 ? 'won' : w.k === 'hard' ? '' : 'lost'}">${w.d > 0 ? '+' : '−'}${Math.abs(w.d)}</span> ${w.word}</li>`).join('')}</ul>` : ''}
  ${tip || away > 3 ? `<p class="adv">${[away > 3 ? `Your last session was ${away} days ago.` : '', tip].filter(Boolean).join(' ')}</p>` : ''}
  ${rest.length ? `<ul class="rest">${rest.map(x => `<li>${small(x)}</li>`).join('')}</ul>` : ''}</div></div>${l ? levelHtml(l) : ''}</section>`;
}
const rulesHtml = kinds => `<details class="howpts"><summary>How the points work</summary><ul>
<li><b>Answers:</b> your score out of 10, times 10. A 7.4 earns 74 points.</li>
<li><b>Difficulty:</b> a moderate case adds a quarter to that. A challenging one adds half.</li>
<li><b>Speed:</b> every minute to spare adds a point, up to ${MOST}. It counts once you score ${GOOD} or more, so rushing doesn’t pay.</li>
${kinds.includes('sprint') ? `<li><b>Maths sprints:</b> 10 points for each right answer. From ${GOOD} right answers on, every 5 seconds under 5 minutes add a point.</li>` : ''}
<li><b>The time you have:</b> a written case shows its minutes next to the title. A live interview has 20 if it’s easy, 25 if it’s moderate and 30 if it’s challenging, and a live guesstimate has 15. The clock stands still while you compare your answer with a strong one, so take your time over those.</li>
<li><b>Your level</b> is your average over your last three cases: ${andList(RANKS.slice(1).map(([n, v]) => `${n} from ${v}`))}.</li></ul></details>`;

/* ------------------------------------------------------------------ the poster and the duel */
let shown = '';   // the match on the screen, so that the seal lands only when it is a new one
const signed = x => !x.d ? 'level' : (x.d > 0 ? '+' : '−') + x.show(Math.abs(x.d));
function boutsHtml(rows, r, cls = '') {
  const bar = (x, val, side) => `<span class="b ${side}">${val == null ? '' : `<i style="width:${Math.max(val ? 2 : 0, Math.min(100, val / x.max * 100))}%"></i>`}</span>`;
  const say = (x, v, f) => v == null ? 'not scored' : x.show(v) + (f ? ` (${f})` : '');
  return `<ul class="bouts ${cls}">${rows.map(x => `<li><span class="sr">${esc(`${x.name}: ${say(x, x.a, x.fa)} this time${r ? `, ${say(x, x.b, x.fb)} for ${r.name.toLowerCase()}` : ''}.${x.res ? ` ${x.res === 'draw' ? 'Level' : 'You ' + x.res + ' this one'}.` : ''}`)}</span><span class="n${x.res === 'won' ? ' win' : ''}" aria-hidden="true">${x.a == null ? '–' : x.show(x.a)}</span>${bar(x, x.a, 'l')}<span class="nm" aria-hidden="true">${esc(x.name)}${x.res ? ` <small class="${x.res}">${signed(x)}</small>` : ''}</span>${bar(x, r ? x.b : null, 'r')}<span class="n r${x.res === 'lost' ? ' win' : ''}" aria-hidden="true">${!r ? '' : x.b == null ? '–' : x.show(x.b)}</span>${x.fa != null ? `<span class="f" aria-hidden="true">${esc(x.fa)}</span><span class="f r" aria-hidden="true">${esc(x.fb)}</span>` : ''}</li>`).join('')}</ul>`;
}
function duelHtml(m, who) {
  const r = rivalOf(m, who), v = r && judge(m, r.all), rows = rounds(m, r).filter(x => x.a != null || x.b != null), key = m.id + who, fresh = shown !== key; shown = key;
  const cnt = k => rows.filter(x => x.res === k).length, tally = [cnt('won') && `won ${cnt('won')}`, cnt('lost') && `lost ${cnt('lost')}`, cnt('draw') && `drew ${cnt('draw')}`].filter(Boolean);
  const byGap = rows.filter(x => Math.abs(x.d) >= .3 && x.lesson).sort((a, b) => b.d - a.d), up = byGap[0]?.d > 0 ? byGap[0] : null, down = byGap[byGap.length - 1]?.d < 0 ? byGap[byGap.length - 1] : null;
  const side = (cls, name, n, title, when, extra = '') => `<div class="corner ${cls}"><span class="lb">${name}</span><span class="pt">${n}</span><span class="un">${n === '?' ? '' : n === 1 ? 'point' : 'points'}</span><span class="wh">${title}</span><small>${when}</small>${extra}</div>`;
  const heads = (h, on) => `<div class="bhead${on ? '' : ' solo'}">${on ? '<span class="sw a">This time</span>' : ''}<h2>${h}</h2>${on ? `<span class="sw b">${r ? r.short : 'Next time'}</span>` : ''}</div>`;
  return `<section class="duel${fresh ? ' fresh' : ''}" id="duel" aria-label="Session ${m.no} against ${r ? r.name.toLowerCase() : 'nobody yet'}" tabindex="-1">
  <div class="ring">${side('a', 'You, this time', m.all, esc(m.s.caseTitle), whenOf(m.s), m.top ? '<span class="flag">New record</span>' : '')}
  ${r ? side('b', r.name, r.all, esc(r.title), r.when) : side('b', 'No rival yet', '?', `This is your first ${KIND[m.kind][1]}.`, 'Next time, you play against these points.')}
  ${r ? `<p class="seal ${v.res}"><b>${RES[v.res]}</b>${v.by ? `<span>${v.by}</span>` : ''}</p>` : ''}</div>
  ${heads('How the points add up', true)}${boutsHtml(pointRows(m, r), r, 'sum')}
  ${rows.length ? heads('Skill by skill, out of 5') + boutsHtml(rows, r) : ''}
  <div class="bfoot">${[tally.length ? `Skill by skill, you ${andList(tally)}.` : '', up ? `Biggest gain: ${up.name.toLowerCase()}, up ${fmt1(up.d)}.` : '', down ? `Biggest drop: ${down.name.toLowerCase()}, down ${fmt1(-down.d)}. <a href="#lesson-${esc(down.lesson)}">Go over ${down.name.toLowerCase()}</a>` : ''].filter(Boolean).join(' ').replace(/^.+$/, '<p>$&</p>')}
  <span class="row"><a class="btn small" href="#score-${esc(m.id)}">Scorecard</a>${m.s.transcript?.length ? `<a class="btn small ghost" href="#recap-${esc(m.id)}">Recap</a>` : ''}</span></div></section>`;
}

/* ------------------------------------------------------------------ the next match */
// The lowest score that beats these points at a level. If even a 10 isn't enough, the minutes to spare that make up for it.
function needed(points, diff) {
  const f = HARD[diff]; for (let x = 10; x <= 100; x++) if (x + Math.round(x * f) > points) return { score: x / 10 };
  const more = points + 1 - 100 - Math.round(100 * f); return more <= MOST ? { score: 10, more } : null;
}
// The two easiest ways to beat a sprint: as many right answers but faster, or more of them. Under a minute isn't realistic.
function sprintWays(points, right) {
  const out = []; for (let n = right; n <= 10 && out.length < 2; n++) { const need = points + 1 - n * 10; if (need <= 0) { out.push(`${n} right`); break; } if (n >= GOOD && SPRINT - need * 5 >= 60) out.push(`${n} right in ${clock(SPRINT - need * 5)} or less`); }
  return out;
}
function nextHtml(m, told) {
  const what = KIND[m.kind][1], low = isDrill(m) ? null : SKILLS.map(k => ({ k, v: m.s.scores?.[k.id] })).filter(x => typeof x.v === 'number' && x.v < 4.5).sort((a, b) => a.v - b.v)[0];
  if (m.kind === 'quiz') return `<div class="reco nextm"><span><b>To beat yourself:</b> ${m.score >= 10 ? 'You can’t beat a 10, but you can match it.' : `Score ${ten(Number.isInteger(m.score) ? m.score + 1 : r1(m.score + .1), m)} or more in your next ${what}.`}</span><button class="btn primary" type="button" data-act="drill-again" data-topic="${esc(m.s.topic)}">Take the next quiz</button></div>`;
  if (m.kind === 'sprint') { const ways = sprintWays(m.all, m.s.drill?.correct ?? m.score); return `<div class="reco nextm"><span><b>${m.all} points to beat:</b> ${ways.length ? `Get ${ways.join(', or ')}.` : 'That’s hard to beat. Match it.'}</span><a class="btn primary" href="#maths">Start the next sprint</a></div>`; }
  const mean = r1(meanOf(m.line.slice(-3), x => x.score)), list = Object.keys(HARD).map(d => ({ d, n: needed(m.all, d) })), best = list.find(x => x.n && !x.n.more && x.n.score <= mean) || [...list].reverse().find(x => x.n);
  const caseFor = d => { const fit = MOCKS.filter(x => x.difficulty === d), open = fit.filter(x => !completed(x.id)); return open.find(x => x.topic === m.s.topic) || open[0] || fit.find(x => x.id !== m.s.caseId) || fit[0]; };
  if (!best) return `<div class="reco nextm"><span><b>${m.all} points to beat:</b> that’s as good as it gets. To match it, score 10 in a challenging case with ${MOST} minutes to spare.</span>${m.kind === 'live' ? '<button class="btn primary" type="button" data-act="practise-topic" data-topic="mixed" data-diff="Challenging">Set one up</button>' : '<a class="btn primary" href="#practice">Pick a case</a>'}</div>`;
  const opt = ({ d, n }) => {
    const c = m.kind === 'play' ? caseFor(d) : null, cls = `btn${best?.d === d ? ' primary' : ''}`;
    return `<li${best?.d === d ? ' class="best"' : ''}><b>${d}</b><span class="nd">${n ? `Score ${n.more ? `10 with ${minutes(n.more)} to spare` : `${ten(n.score)}${n.score < 10 ? ' or more' : ''}`}` : `Not enough points in ${aCase(d)} one`}</span>${n ? (m.kind === 'live' ? `<small>${minutesOf({ difficulty: d })} minutes, a new case</small><button class="${cls}" type="button" data-act="practise-topic" data-topic="mixed" data-diff="${d}" aria-label="Set up ${aCase(d)} live interview">Set it up</button>` : c ? `<small>${esc(c.title)}, ${c.minutes} minutes</small><a class="${cls}" href="#play-${esc(c.id)}" aria-label="Play ${esc(c.title)}">Play it</a>` : '') : ''}</li>`;
  };
  return `<section class="pickm"><h2>Pick your next match</h2><p>Your next ${what} has <b>${m.all} points</b> to beat. The harder the case, the lower the score that wins it, and minutes to spare count on top.${low && !told ? ` Your easiest points are in ${low.k.name.toLowerCase()}, at ${fmt1(low.v)} out of 5. <a href="#lesson-${esc(low.k.lesson)}">Go over it first</a>` : ''}</p><ul>${list.map(opt).join('')}</ul></section>`;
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
  const n = k => list.filter(m => m.res === k).length, run = winRuns(list), days = daysInRow(), cases = list.filter(m => !isDrill(m)), best = (cases.length ? cases : list).reduce((a, b) => b.all > a.all ? b : a);
  const mine = Store.sessions.filter(s => kind === 'all' || kindOf(s) === kind), min = Math.round(mine.reduce((a, s) => a + (s.durationSec || 0) + (s.extraSec || 0), 0) / 60), card = (h, k, p) => `<div class="card"><h3>${h}</h3><div class="k">${k}</div><p>${p}</p></div>`;
  const played = n('won') + n('lost') + n('draw');
  return `<div class="cards duo">${card('Matches', played ? `${n('won')} won, ${n('lost')} lost` : 'No matches yet', played ? (n('draw') ? `And ${plural(n('draw'), 'draw')}. ` : '') + `${plural(played, 'match').replace(/matchs$/, 'matches')} against yourself.` : 'It starts with your second session of a kind.')}
  ${card('Winning run', run.now > 1 ? `${run.now} in a row` : run.now ? '1 win' : 'None right now', run.best > run.now ? `Your longest is ${plural(run.best, 'win')}.` : run.now > 1 ? 'This is your longest so far.' : run.now ? 'Win the next one to make it two.' : 'Win one to start it.')}
  ${card('Your best', plural(best.all, 'point'), `<a href="#score-${esc(best.id)}">${esc(best.s.caseTitle)}</a>, ${esc(midDay(best.s.date))}`)}
  ${card('Time spent', hours(min), `${plural(mine.length, 'session')}. ${days.now > 1 ? `You’ve practised ${days.now} days in a row.` : days.best > 1 ? `Your longest run is ${days.best} days in a row.` : 'Come back tomorrow for two days in a row.'}`)}</div>`;
}

/* ------------------------------------------------------------------ match by match, and every number */
const CHART = 24, rowsNow = () => matchMedia('(max-width:640px)').matches ? 5 : 12;
function chartHtml(list, cur) {
  const some = list.slice(-CHART), last = list[list.length - 1], steps = Math.max(2, Math.ceil((Math.max(...some.map(m => m.all), last.all) + 8) / 50)), max = steps * 50, y = v => Math.round(v / max * 1e4) / 100;
  const col = m => {
    const beat = m.prev?.all, who = `${Up(KIND[m.kind][1])}, ${midDay(m.s.date)}`, segs = PARTS.filter(k => m.p[k]); let at = 0;
    const bars = segs.map((k, i) => { const from = at; at += m.p[k]; return `<i class="${k}${i === segs.length - 1 ? ' top' : ''}" style="bottom:${y(from)}%;height:${y(m.p[k])}%"></i>`; }).join('');
    const sum = PARTS.filter(k => m.p[k]).map(k => `${m.p[k]} for ${{ ans: isDrill(m) ? 'right answers' : 'answers', hard: 'difficulty', fast: 'speed' }[k]}`).join(', ');
    return `<li><button type="button" data-act="vs-match" data-id="${esc(m.id)}" aria-pressed="${m.id === cur.id}" aria-label="Session ${m.no}. ${esc(who)}: ${plural(m.all, 'point')}, ${sum}${beat == null ? '. Your first one' : `. ${beat} to beat. ${RES[m.res]}`}" data-tip="${esc(who)}|${sum}${beat == null ? '' : `. ${beat} to beat`}"><span class="t">${bars}${beat == null ? '' : `<u style="bottom:${y(beat)}%"></u>`}<b style="bottom:${y(Math.max(m.all, beat ?? 0))}%">${m.all}</b></span><span class="res ${m.res}">${RES[m.res]}</span><span class="no">${m.no}</span></button></li>`;
  };
  const key = [['ans', 'Answers'], list.some(m => m.p.hard) && ['hard', 'Difficulty'], list.some(m => m.p.fast) && ['fast', 'Speed'], list.some(m => m.prev) && ['beat', 'Points to beat']].filter(Boolean);
  return `<h2>Match by match</h2><p class="cap">Each bar is a session and the points it earned. The line across it is what you had to beat: your last one of the same kind. Choose a bar to see that match above.</p>
  <ul class="mkey">${key.map(([k, w]) => `<li><i class="${k}"></i>${w}</li>`).join('')}</ul>
  <div class="scroll" id="mcols" tabindex="0" role="region" aria-label="Your sessions as bars"><ol class="mcols" style="--n:${steps}"><li class="ax" aria-hidden="true"><span class="t">${Array.from({ length: steps + 1 }, (_, i) => `<s style="bottom:calc(${100 * i / steps}% - 9px)">${i * 50}</s>`).join('')}</span></li>${some.map(col).join('')}<li class="slot"><span class="sr">Your next ${KIND[last.kind][1]} has ${plural(last.all, 'point')} to beat.</span><span class="t" aria-hidden="true"><em></em><u style="bottom:${y(last.all)}%"></u><b style="bottom:${y(last.all)}%">${last.all}</b></span><span class="res" aria-hidden="true">Next</span></li></ol></div>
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
    const m = at.get(s.id), k = kindOf(s), took = !s.durationSec ? '' : k === 'live' || k === 'play' ? `${used(s)} of ${minutesOf(s)} min` : durLabel(s.durationSec);
    const meta = [s.caseTitle.toLowerCase().startsWith(KIND[k][1]) ? '' : KIND[k][1], s.difficulty, dayLabel(s.date), took, s.hints ? plural(s.hints, 'hint') : ''].filter(Boolean).map(x => x.replace(/ /g, '\u00a0')).join(' · ');
    const name = `<th scope="row"><a href="#score-${esc(s.id)}">${esc(s.caseTitle)}</a><small>${esc(Up(meta))}</small></th>`, recap = `<td class="rc">${s.transcript?.length ? `<a class="btn small ghost" href="#recap-${esc(s.id)}" aria-label="Recap: ${esc(s.caseTitle)}">Recap</a>` : ''}</td>`;
    if (!m) return `<tr><td class="num no"></td>${name}<td colspan="${SKILLS.length + 3}" class="muted wd">Not scored yet. Open it to get your scorecard.</td>${recap}</tr>`;
    return `<tr${m.id === cur?.id ? ' class="on"' : ''}><td class="num no">${m.no}</td>${name}<td class="num sc">${m.all}</td><td class="rs">${m.prev ? `<button class="res ${m.res}" type="button" data-act="vs-match" data-id="${esc(m.id)}" aria-label="${RES[m.res]} ${m.by}. See this match">${RES[m.res]}${m.by ? `<small>${m.by}</small>` : ''}</button>` : '<span class="res first">First</span>'}</td>${isDrill(m) ? `<td colspan="${SKILLS.length + 1}" class="muted wd">${s.drill ? `${s.drill.correct} of ${s.drill.total} right` : ''}${m.kind === 'sprint' ? ` in ${clock(s.durationSec || 0)}` : ''}</td>` : `<td class="num s10" data-l="Score">${ten(m.score)}</td>${SKILLS.map(k => cellHtml(m, k)).join('')}`}${recap}</tr>`;
  };
  return `<h2 style="margin-top:40px">Session by session</h2><p class="cap">The score is out of 10 and the skills are out of 5. The arrows compare them with your last session of the same kind.</p>
  <div class="scroll" tabindex="0" role="region" aria-label="Every session with its points and scores">${roles(`<table class="log vst"><thead><tr><th class="no"><span class="sr">Number</span></th><th>Session</th><th>Points</th><th>Result</th><th>Score</th>${SKILLS.map(k => `<th>${esc(k.name)}</th>`).join('')}<th><span class="sr">Recap</span></th></tr></thead><tbody>${some.map(row).join('')}</tbody></table>`)}</div>
  ${list.length > some.length ? `<button class="btn ghost" type="button" data-act="vs-all" style="margin-top:14px">Show all ${list.length} sessions</button>` : ''}`;
}

/* ------------------------------------------------------------------ stamps */
function stamps(all) {
  const cases = all.filter(m => !isDrill(m)), vals = m => SKILLS.map(k => m.s.scores?.[k.id]).filter(v => typeof v === 'number'), rank = m => Object.keys(HARD).indexOf(m.s.difficulty); let run = 0, three = null;
  for (const m of all) { if (m.res === 'first') continue; run = m.res === 'won' ? run + 1 : 0; if (run === 3) three ||= m; }
  const sweep = m => { if (!m.prev) return false; const r = rounds(m, rivalOf(m, 'last')).filter(x => x.d != null); return r.length >= 5 && r.every(x => x.d > 0); };
  const days = [...new Set(Store.sessions.map(s => s.date))].sort(); let n = 0, five = ''; days.forEach((d, i) => { n = i && dayNo(d) - dayNo(days[i - 1]) === 1 ? n + 1 : 1; if (n >= 5) five ||= d; });
  const now = winRuns(all).now, inRow = daysInRow().now, S1 = (mark, name, how, m, soon) => ({ mark, name, how, date: m?.s ? m.s.date : m || '', soon });
  return [
    S1('1', 'First match', 'Finish a session with a score.', all[0]),
    S1('Win', 'First win', 'Beat your last points.', all.find(m => m.res === 'won')),
    S1('Back', 'Comeback', 'Win the match after a lost one.', all.find(m => m.res === 'won' && m.prev?.res === 'lost')),
    S1('×3', 'Hat-trick', 'Win three matches in a row.', three, now ? `${Math.min(now, 3)} of 3 so far` : ''),
    S1('Up', 'Step up', 'Win on a harder case than the last one.', cases.find(m => m.res === 'won' && m.prev.s.difficulty && rank(m) > rank(m.prev))),
    S1('Hard', 'Deep end', 'Score 6 or more in a challenging case.', cases.find(m => m.s.difficulty === 'Challenging' && m.score >= 6)),
    S1('−5′', 'Ahead of time', 'Score 6 or more with 5 minutes to spare.', cases.find(m => m.p.fast >= 5)),
    S1('100', 'Three figures', 'Earn 100 points in one case.', cases.find(m => m.all >= 100)),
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
  const top = `<h1>You versus you</h1><p class="lead">Every session earns points and plays against your last one of the same kind. Good answers count most. A harder case and a quicker finish add to them.</p>${api.Account.nudge()}${rulesHtml(kinds)}`;
  if (!cur) return `${top}<div class="vsctl">${pick}</div><div class="empty"><p>None of these has a score yet. Open one to get its scorecard, and the first match can start.</p></div>${tableHtml(all, kind)}`;
  if (cur.i < 2) S.vs.who = 'last';   // with one earlier session, last time, best and average are the same
  return `${top}<div class="vsctl">${pick}</div>${standHtml(all, kind)}
  <div class="headrow vsh"><h2>${cur === list[list.length - 1] ? 'Your latest match' : `Match ${cur.no}`}</h2>${cur.i > 1 ? `<div class="ag"><span>Play against</span>${seg('Play against', 'vs-who', S.vs.who, [['last', 'Last time'], ['best', 'My best'], ['avg', 'My average']])}</div>` : ''}</div>
  ${duelHtml(cur, S.vs.who)}${nextHtml(list[list.length - 1], /#lesson-/.test(advice(trend(all.filter(m => m.kind === list[list.length - 1].kind)))))}${chartHtml(list, cur)}<h2 style="margin-top:44px">Your record</h2>${recordHtml(list, kind)}${tableHtml(all, kind, cur)}${stampsHtml(all)}`;
}
function drawn() { const c = $('#mcols'); if (c) c.scrollLeft = c.scrollWidth; }
// For the scorecard and the end of an interview: what you earned, whether you beat yourself, and your level if it changed.
function line(id) {
  const all = matches(), m = all.find(x => x.id === id); if (!m) return '';
  const what = KIND[m.kind][1], l = isDrill(m) ? null : level(all), moved = l && l.last === m && l.was != null && l.was !== l.i ? ` ${l.i > l.was ? 'You’re up to' : 'Your level is now'} <b>${RANKS[l.i][0]}</b>${l.i > l.was ? ' level' : `, down from ${RANKS[l.was][0]}`}.` : '';
  const sum = `<b class="earn">${plural(m.all, 'point')}</b>${m.p.hard || m.p.fast ? `: ${receipt(m)}` : ''}.`;
  if (!m.prev) return `<p class="vs1">${sum} This is your first ${what}, so that’s the number to beat next time.</p>`;
  return `<p class="vs1">${sum} <b class="${m.res}">${{ won: 'You beat yourself', lost: 'Your last one was better', draw: 'A draw with yourself' }[m.res]}:</b> your last ${what} earned ${m.prev.all}.${moved} <button class="link" type="button" data-act="vs-match" data-id="${esc(m.id)}">See the match</button></p>`;
}
const plain = h => h.replace(/<[^>]+>/g, '');
// One sentence for the home page, and the whole picture as text for the doubt chat.
function short() {
  const all = matches(); if (!all.length) return '';
  const t = trend(all.filter(m => m.kind === mainKind(all))), l = level(all); return `${t.v === 'early' ? `${plural(all.length, 'session')} done` : trendHead(t)}.${l ? ` Your level: ${RANKS[l.i][0]}.` : ''}`;
}
function summary() {
  const all = matches(); if (!all.length) return '';
  const l = level(all), ts = Object.keys(KIND).filter(k => all.some(m => m.kind === k)).map(k => trend(all.filter(m => m.kind === k)));
  return `POINTS: the score out of 10 times 10, plus a quarter for a moderate case or half for a challenging one, plus a point for every minute to spare (${MOST} at most, and only from a score of ${GOOD}).\n${ts.map(t => `${KIND[t.kind][0]}: ${trendHead(t)}. ${trendText(t)}${whyList(t).length ? ` Why: ${whyList(t).map(w => `${w.word.toLowerCase()} ${w.d > 0 ? '+' : '−'}${Math.abs(w.d)}`).join(', ')}.` : ''} ${plain(advice(t))}`).join('\n')}${l ? `\nLevel: ${RANKS[l.i][0]}, ${l.v} points a case over the last ${l.n}. The levels: ${RANKS.map(([n, v]) => `${n} from ${v}`).join(', ')}.` : ''}`;
}
return { page, drawn, line, matches, rivalOf, rounds, stamps, pointsOf, minutesOf, trend, level, needed, short, summary, RANKS };
};
