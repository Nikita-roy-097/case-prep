// CaseKraft: the built-in interviewer. It runs the cases that gen.js writes, without any AI.
// It answers your questions from the facts of the case, listens for the points a strong answer makes, redoes your sums,
// and scores the interview by the rules at the end of this file. One rule comes before all the others: it never calls a right answer wrong.
// If a sum doesn't match, it says that it gets something different and asks for your steps. You can always say that you're right.
(() => {
'use strict';
const G = window.CK_GEN;
const val = (x, e) => typeof x === 'function' ? x(e) : x;
const cache = new Map();
function caseOf(run) {
  const key = run.gen + '|' + run.difficulty;
  if (!cache.has(key)) { if (cache.size > 40) cache.clear(); cache.set(key, G.write(run.gen, run.difficulty)); }
  return cache.get(key);
}

/* ------------------------------ reading numbers, typed or spoken ------------------------------ */
const UNIT = Object.fromEntries('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ').map((w, i) => [w, i]));
const TENS = Object.fromEntries('twenty thirty forty fifty sixty seventy eighty ninety'.split(' ').map((w, i) => [w, 20 + i * 10]));
const SCALE = { hundred: 1e2, thousand: 1e3, thousands: 1e3, k: 1e3, lakh: 1e5, lakhs: 1e5, lac: 1e5, lacs: 1e5, l: 1e5, million: 1e6, millions: 1e6, mil: 1e6, mn: 1e6, mio: 1e6, mm: 1e6, m: 1e6, crore: 1e7, crores: 1e7, cr: 1e7, crs: 1e7, billion: 1e9, billions: 1e9, bn: 1e9, b: 1e9, trillion: 1e12, tn: 1e12 };
const PART = { half: 1 / 2, halves: 1 / 2, third: 1 / 3, thirds: 1 / 3, quarter: 1 / 4, quarters: 1 / 4, fourth: 1 / 4, fourths: 1 / 4, fifth: 1 / 5, fifths: 1 / 5, sixth: 1 / 6, sixths: 1 / 6, eighth: 1 / 8, eighths: 1 / 8, tenth: 1 / 10, tenths: 1 / 10 };
const TIME = { year: 'years', years: 'years', yr: 'years', yrs: 'years', month: 'months', months: 'months', week: 'weeks', weeks: 'weeks', day: 'days', days: 'days', hour: 'hours', hours: 'hours', hr: 'hours', hrs: 'hours', minute: 'minutes', minutes: 'minutes', min: 'minutes', mins: 'minutes' };
const CASH = /^(?:rs|inr|rupees?|usd|dollars?|gbp|pounds?|eur|euros?|cad|aud|sgd|hkd)$/, SIGN = /^[₹$£€]$/, own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
// Every number in a text as {v: its value, k: m money, % percent, x times, t time, '' not said; w: the unit of time; s: it had a word such as crore; b, d: the figure as said and its decimals}.
function numbers(text) {
  const src = String(text).replace(/[\u00a0\u202f\u2009]/g, ' ').replace(/[−–—]/g, '-').replace(/per\s?cent(?:age)?(?:\s+points?)?|\bpct\b/gi, '%').replace(/(^|\n)\s*\(?\d{1,2}[.)]\s+(?=[a-z])/gi, '$1 ');
  const low = src.toLowerCase(), T = [...low.matchAll(/\d{1,3}(?:,\d{2,3})+(?:\.\d+)?|\d+(?:\.\d+)?|\.\d+|[a-z]+|[^\sa-z\d]/g)].map(m => ({ s: m[0], i: m.index, e: m.index + m[0].length }));
  const w = j => T[j]?.s ?? '', digit = j => /\d/.test(w(j)), word = j => own(UNIT, w(j)) || own(TENS, w(j)), out = [];
  const glued = j => T[j] && T[j - 1] && T[j].i === T[j - 1].e;
  let j = 0;
  while (j < T.length) {
    const at = j; let v = null, d = 0, said = false, part = false;
    if (digit(j)) { v = parseFloat(w(j).replace(/,/g, '')); d = (w(j).split('.')[1] || '').length; j++; }
    else if (word(j)) {
      said = true; v = 0;
      for (; ; j++) {
        if (own(TENS, w(j))) { if (v % 100 && v >= 10) break; v = v > 0 && v < 10 ? v * 100 + TENS[w(j)] : v + TENS[w(j)]; }
        else if (own(UNIT, w(j))) { if (v % 10 || (v % 100 > 0 && UNIT[w(j)] > 9)) break; v += UNIT[w(j)]; }
        else if (w(j) === 'hundred') v = (v || 1) * 100;
        else if (w(j) === 'and' && w(j - 1) === 'hundred' && word(j + 1)) continue;
        else if (w(j) === '-' && own(TENS, w(j - 1)) && own(UNIT, w(j + 1))) continue;
        else break;
      }
    }
    else if (w(j) === 'point' && (own(UNIT, w(j + 1)) || digit(j + 1)) && !digit(j - 1)) { said = true; v = 0; }
    else if (/^an?$/.test(w(j)) && own(SCALE, w(j + 1)) && w(j + 1).length > 3) { said = true; v = 1; j++; }
    else if (/^an?$/.test(w(j)) && own(PART, w(j + 1))) { said = part = true; v = PART[w(j + 1)]; j += 2; }
    else if (w(j) === 'half' && !/^(?:first|second|other|last|next|the)$/.test(w(j - 1))) { said = part = true; v = .5; j++; }
    if (v == null) { j = at + 1; continue; }
    if (w(j) === 'point' && (own(UNIT, w(j + 1)) || digit(j + 1)) && !d) {
      let f = ''; for (j++; own(UNIT, w(j)) || digit(j); j++) f += digit(j) ? w(j) : UNIT[w(j)];
      v += parseFloat('0.' + f); d = f.length;
    }
    if (!part && v > 0 && v < 10 && own(PART, w(j)) && Number.isInteger(v)) { v *= PART[w(j)]; part = true; j++; }
    if (!part && w(j) === 'and' && w(j + 1) === 'a' && (w(j + 2) === 'half' || w(j + 2) === 'quarter')) { v += PART[w(j + 2)]; d = 2; j += 3; }
    if (part && /^(?:of|an?)$/.test(w(j))) { let q = j; while (/^(?:of|an?)$/.test(w(q))) q++; if (own(SCALE, w(q)) && w(q).length > 3) j = q; }
    const b = v; let s = 0;
    while (own(SCALE, w(j)) && (w(j).length > 1 || (glued(j) || w(j) === 'k' || w(j) === 'm' || src[T[j].i] === 'L') && !(w(j) === 'm' && digit(j + 1)))) { v *= SCALE[w(j)]; s = SCALE[w(j)]; j++; }
    let k = '', t = '';
    if (w(j) === '%') { k = '%'; j++; }
    else if (w(j) === 'x' && glued(j) && !digit(j + 1)) { k = 'x'; j++; }
    else if (/^(?:times|fold)$/.test(w(j)) && !digit(j + 1) && !word(j + 1)) { k = 'x'; j++; }
    else if (own(TIME, w(j))) { k = 't'; t = TIME[w(j)]; j++; }
    else if (w(j) === '-' && own(TIME, w(j + 1))) { k = 't'; t = TIME[w(j + 1)]; j += 2; }
    else if (CASH.test(w(j))) { k = 'm'; j++; }
    let p = at - 1; while (w(p) === '-' || w(p) === '.') p--;
    if (!k && (SIGN.test(w(p)) || CASH.test(w(p)))) k = 'm';
    if (said && !part && b === 1 && !s && !k) continue;   // “one of them” is not a number
    const me = { v, k, w: t, s, b, d, i: T[at].i, e: T[j - 1].e, weak: said && !part && !s && !k && b < 13, lo: s }, a = out[out.length - 1]; out.push(me);
    // A number in several pieces is also read as one. The pieces stay, marked with “of”, in case they were meant one by one.
    if (a?.s && /^(?:and)?$/.test(low.slice(a.e, T[at].i).trim())) {
      const one = s && a.s > s ? { ...a, v: a.v + v, b: a.v + v, k: a.k || k, d: 2, lo: s }   // three crore twenty lakh
        : !s && !part && !/[%x]/.test(k) && v < a.lo && v >= a.lo / 1e3 ? { ...me, v: a.v + v, b: a.v + v, k: k || a.k, weak: false, lo: 0 }   // two thousand four hundred and fifty
        : s > 1e3 && a.s === 1e3 && b < 1e3 ? { ...me, v: (a.v + b) * s, b: a.v + b, k: k || a.k } : null;   // one thousand and thirty crore
      if (one) { a.of = me.of = 1; out.push({ ...one, i: a.i, e: me.e, of: 0 }); }
    }
    if (digit(at) && w(j) === '/' && digit(j + 1) && !s && !k && b < 100) { const q = parseFloat(w(j + 1)); if (b < q && q <= 100) out.push({ v: b / q, k: '', w: '', s: 0, b: b / q, d: 3, i: T[at].i, e: T[j + 1].e }); }
  }
  return out;
}
const off = (a, b) => b ? Math.abs(a - b) / Math.abs(b) : Math.abs(a);
// Close enough counts as right: within 2.5%, or a fair rounding of the exact figure (16% for 15.5%).
const right = (y, v, x, by) => off(y, v) <= .025 || (off(y, v) <= .05 && Math.abs(x.b - Math.abs(v) / by) <= .5000001 * 10 ** -x.d);
// What a number can mean as an answer in unit u: [value, the scale it was read in]. A bare “31” may stand for 31 crore when the table is in crore.
function reads(x, u, v, w, U) {
  const a = Math.abs(v);
  if (u === 'm' || u === 'n') {
    if (x.k === '%' || x.k === 'x' || x.k === 't') return [];
    const by = [1]; if (!x.s) { by.push(U); if (U === 1e7) { if (a < 1e8) by.push(1e5); if (a >= 1e9) by.push(1e9); } else if (a < 1e7) by.push(1e3); else if (a >= 1e8) by.push(1e9); }
    return [...new Set(by)].filter(s => s === 1 || a >= s * .01).map(s => [x.v * s, x.s || s]);
  }
  if (u === '%') return x.k === '%' ? [[x.v, 1]] : x.k || x.s ? [] : x.v <= 1.5 ? [[x.v * 100, 100], [x.v, 1]] : [[x.v, 1]];
  if (x.k === 't') {
    if (/year/.test(w)) return [[x.w === 'years' ? x.v : x.w === 'months' ? x.v / 12 : x.w === 'weeks' ? x.v / 52 : x.w === 'days' ? x.v / 365 : NaN, x.w === 'years' ? 1 : 1 / 12]];
    if (/minute/.test(w)) return [[x.w === 'hours' ? x.v * 60 : x.w === 'minutes' ? x.v : NaN, 1]];
    return [];
  }
  return x.k === '%' || x.k === 'm' || (x.k === 'x' && !/time/.test(w)) ? [] : [[x.s === 1e6 && /minute/.test(w) ? x.b : x.v, 1]];
}
// Reads the answer to a sum: is it right, a wrong turn we know, a slip with the zeros, or close?
function judge(xs, q, words) {
  const { u, v, w = '', U, near = [] } = q, use = xs.map(x => ({ x, r: reads(x, u, v, w, U).filter(r => Number.isFinite(r[0])) })).filter(a => a.r.length && !(a.x.weak && xs.length > 1 && words > 8));
  let best = null;
  for (const { x, r } of use) for (const [y, by] of r) if (right(y, v, x, by) && (!best || off(y, v) < best)) best = off(y, v);
  if (best != null) return { ok: true, exact: best < .006 };
  const last = use[use.length - 1], end = xs.filter(x => !x.weak).pop();   // from here on, only the figure you ended on counts
  if (end) for (const [y, msg, uu = u] of near) for (const [z, by] of reads(end, uu, y, w, U)) { const a = Math.abs(y); if (Math.abs(z - a) <= Math.max(.012 * a, uu === u ? .002 * Math.abs(v) : 0) || (off(z, a) <= .025 && Math.abs(end.b - a / by) <= .5000001 * 10 ** -end.d)) return { near: msg }; }
  if (!last) return { none: true };
  const gap = Math.min(...last.r.map(([y]) => off(y, v)));
  if (gap <= .15) return { close: true };
  if (u !== '%' && last.x.v > 0) { const e = Math.log10(last.x.v / Math.abs(v)); if (Math.abs(e - Math.round(e)) < .008 && Math.round(e) && Math.abs(e) < 7) return { zeros: true }; }
  return { other: true };
}
// Does the text mention this number, in any of the ways people say it?
const mentions = (xs, v, U) => xs.some(x => !x.weak && [x.v, ...(x.s || x.k === '%' ? [] : [x.v * U, x.v * 1e5, x.v * 1e3])].some(y => off(y, v) <= .04));

/* ------------------------------ listening for points ------------------------------ */
const norm = t => ' ' + String(t).toLowerCase().replace(/[’'‘`´]/g, '').replace(/[^\p{L}\p{N}%.,₹$£€+&]+/gu, ' ').replace(/[.,]+(?=\s|$)/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
const made = new Map();
const hears = (pat, t) => { if (!pat) return true; let r = made.get(pat); if (!r) made.set(pat, r = new RegExp('(?:^|[^\\p{L}\\p{N}])(?:' + pat + ')', 'iu')); return r.test(t); };
const hit = (p, m, U, e) => { const nums = p[2] == null ? null : [].concat(val(p[2], e)); return (p[1] || nums) && hears(p[1], m.t) && (!nums || nums.some(v => mentions(m.xs, v, U))); };
const ASKING = /^ (?:(?:so|ok|okay|and|but|also|um|uh|well|sorry|then|thanks|thank you|sure|great|yes|right|got it) )*(?:what|whats|how|hows|who|whos|when|where|why|which|is|are|was|were|do|does|did|can|could|would|will|has|have|should|may|any|tell me|let me ask)\b|\b(?:do we (?:know|have)|is there|are there|any (?:idea|information|info|data|details) (?:on|about)|(?:can|could) you tell me|(?:id|i would|i) (?:like|want|wanted|need) to (?:know|understand|ask)|i was wondering|my (?:first |next |last )?question)\b/;
const SAYS = {
  stop: /\b(?:end|stop|quit|finish) (?:the|this) (?:interview|case|session)\b|^ (?:(?:ok|okay|sorry|please|can we|could we|lets|i want to|id like to|i have to) )*(?:stop|quit|end|finish)(?: (?:here|now|it here|this here))? $/,
  again: /\b(?:repeat|say) (?:that|it|this|the question|yourself)(?: again)?\b|\bcome again\b|\bpardon\b|\bdidnt (?:catch|hear|get) (?:that|it|you|the)\b|\bone more time\b|\bwhat was (?:the|your) question\b|^ (?:sorry|what) $/,
  think: /\b(?:(?:can|could|may) (?:i|we) (?:please |just )?(?:take|have|get)|give me|let me (?:just )?(?:take|have)|(?:id|i would) like(?: to (?:take|have))?|i(?:ll| will)? (?:just |also )?(?:need|take|want)(?: to take)?) (?:just )?(?:a|an|some|one|another|about a|\d+) ?(?:couple of |few |short |quick |more |little )?(?:minutes?|moments?|seconds?|secs?|mins?|time)\b|\blet me think\b|\bbear with me\b|^ (?:(?:ok|okay|just) )*(?:a|one) (?:moment|second|minute|sec)\b/,
  hint: /\bhint\b|\b(?:im|i am|feeling) (?:a bit |a little |completely |totally |really )?(?:stuck|lost)\b|\b(?:can|could|would) you (?:please )?(?:help me|give me a (?:clue|nudge|pointer))\b|\bhelp me out\b/,
  skip: /\b(?:skip|pass on) (?:this|that|it|the)\b|^ (?:(?:ok|okay|please|can we|could we|lets) )*(?:skip|pass|next|next question|move on|go on)(?: please)? $|\b(?:next question|move on to the next)\b/,
  dunno: /^ (?:(?:um|uh|well|sorry|honestly|hmm|oh|i) )*(?:dont know|do not know|dont really know|no idea|have no idea|not sure|am not sure|im not sure|cant (?:do|work|think|say|answer)|no clue|have no clue)\b/,
  mean: /\bwhat do you mean\b|\bwhat does (?:that|this|it) mean\b|\b(?:can|could) you (?:please )?(?:explain|clarify|rephrase)\b|\b(?:dont|didnt|do not) understand (?:the|your|this|that|what)\b|\bwhat exactly (?:do you|are you)\b/,
  sure: /\bi think (?:im|i am|thats|that is|my (?:answer|number|sum|figure|calculation) is) (?:right|correct)\b|\b(?:im|i am) (?:pretty |quite |very )?(?:sure|certain|confident)\b|\bcheck (?:that|it|my|your|again)\b|\bare you sure\b|\byou(?:re| are) wrong\b|\bthats not right\b|\bi (?:disagree|stand by|stick with)\b/,
  show: /\b(?:show|see|share|give|have|get|look at)(?: me| us)?(?: (?:the|that|this|your|any|some|more|all))* (?:data|tables?|numbers|figures|exhibits?|charts?)\b|\b(?:data|table|exhibit) again\b/,
  ready: /\b(?:no (?:more |further |other )?questions?|thats (?:all|it|clear|everything)|nothing else|im ready|i am ready|ready to (?:start|go|structure)|(?:im|i am|im all) good|all clear|lets (?:start|go|begin)|go ahead|start with (?:my|the) structure|structure (?:my|the) (?:thoughts|approach|problem|case))\b|^ (?:no|nope|none|ok|okay|sure|yes|clear|fine|alright)(?: (?:thanks|thank you))? $/,
  recap: /\b(?:to (?:confirm|recap|summari[sz]e|make sure|check i)|is that (?:right|correct)|did i (?:get|understand)|if i understand|(?:let me|ill) (?:recap|repeat|summari[sz]e|play (?:that|it|this) back|say (?:it|that) back)|so (?:our|the) client)\b/,
  hello: /^ (?:(?:hi|hello|hey|good (?:morning|afternoon|evening)|thanks|thank you|nice to meet you|great|there|interviewer|sir|madam|maam) ?)+/,
  plan: /\b(?:first|second|third|look at|structure|framework|buckets?|areas?|branch(?:es)?|parts|break|divide|split|analy[sz]e|issue tree|approach)\b/,
  first: /\b(?:start|begin|kick off) (?:with|by|at|on|from)\b|\bfirst (?:id|i would|i want|ill|look)\b|\bdive into\b/
};

/* ------------------------------ the interview ------------------------------ */
// The state lives in run.sim as plain data, so that an unfinished interview can be saved and picked up again.
// ph: ask → tree → branch → step (each question of the case) → add → done
function vary(st, list) { st.r = (st.r * 48271 + 11) % 2147483647; let i = st.r % list.length; if (list[i] === st.last && list.length > 1) i = (i + 1) % list.length; st.last = list[i]; return list[i]; }
const join = (...a) => a.filter(Boolean).join('\n\n');
const logOf = st => st.log[st.i] ||= { i: st.i, pts: [], miss: 0, hint: 0, at: [] };
const drop = so => String(so || '').replace(/^(?:Right|You’re right|Good|Exactly|Yes|Correct|That’s it)[.,!]\s*/, '').replace(/^./, x => x.toUpperCase());   // “You’re right.” only when you were
const ASK_TREE = 'How would you structure this? Take a minute if you like, then take me through it.';
function open(run) {
  const c = caseOf(run); if (!c) return null;
  const guess = c.kind === 'guess';
  run.sim = { v: 1, style: run.style, ph: 'ask', i: -1, r: Number(run.gen.split('.')[2]) % 2147483646 + 1, last: '', got: [], n: 0, tree: [], dead: 0, est: null, log: [] };
  const st = run.sim, hi = vary(st, ['Hello, and welcome. Let’s get started.', 'Hi, good to meet you. Here is the case.', 'Welcome. I’ll be your interviewer today, so let’s go straight into it.']).replace('the case', guess ? 'the question' : 'the case');
  return { say: join(hi, c.prompt, guess ? 'Ask me anything you need to know first. Otherwise, go ahead.' : 'What would you like to know before you start?') };
}
// The question that is on the table right now, to repeat it or to come back to it.
function question(c, st) {
  if (st.ph === 'ask') return c.prompt;
  if (st.ph === 'tree') return ASK_TREE;
  if (st.ph === 'branch') return 'Where would you like to start?';
  if (st.ph === 'step') return val(c.steps[st.i].ask, st.est);
  return 'Is there anything you’d like to add before we finish?';
}
// Looks up what you asked about: the facts of this case first, then the ones every case has.
function facts(c, m, max = 3) {
  const out = [], add = (id, label, pat, text) => { if (!text) return; const r = new RegExp('(?:^|[^\\p{L}\\p{N}])(?:' + pat + ')', 'iu').exec(m.t); if (r) out.push({ id, label, text, at: r.index }); };
  c.more.forEach((f, i) => add('m' + i, f[0], f[1], f[2]));
  const own = out.length;
  for (const [f, [label, pat]] of Object.entries(G.ASKS)) add(f, label, pat, c[f]);
  // A precise fact beats a general one that listens to the same words.
  return out.filter((x, i) => i < own || !out.slice(0, own).some(y => Math.abs(y.at - x.at) < 4)).slice(0, max).sort((a, b) => a.at - b.at);
}
function toTree(c, st, pre) {
  if (c.kind === 'guess') return step(c, st, pre);
  st.ph = 'tree'; return { say: join(pre, ASK_TREE) };
}
// On to the next question of the case.
function step(c, st, pre) {
  st.i++; st.ph = 'step';
  const s = c.steps[st.i];
  if (!s) { st.ph = 'add'; return { say: join(pre, question(c, st)) }; }
  logOf(st);
  return { say: join(pre, val(s.ask, st.est)), ...(s.ex ? { ex: s.ex } : {}) };
}
function hint(c, st) {
  const s = c.steps[st.i];
  if (st.ph !== 'step') st.h = (st.h || 0) + 1;
  if (st.h > 1 && st.ph === 'ask') { st.h = 0; return toTree(c, st, 'You know enough to begin.'); }
  if (st.h > 1 && st.ph === 'tree') { st.h = 0; st.pushed = 1; st.treeAt ||= []; return lead(c, st, `Then let me give you one. ${c.tree.map(g => g[0]).join('. ')}.`); }
  if (st.h > 1 && st.ph === 'branch') { st.h = 0; return step(c, st, `Let’s look at ${c.start[2]} first.`); }
  if (st.ph === 'ask') return { say: c.kind === 'guess' ? 'Before you count, make sure you know what counts. Which people or places, and over what time?' : 'Think about what you’d need to know before you plan: the goal, the time frame, the market, how the company makes its money. What would you ask first?' };
  if (st.ph === 'tree') return { say: `Go back to the question itself. Which three or four areas would you have to look at to answer it? One of them could be this. ${c.tree[0][0]}.` };
  if (st.ph === 'branch') return { say: 'Look at the prompt again. Something in it changed. Which part of your structure does that point to?' };
  if (st.ph === 'add' && st.h > 1) { st.ph = 'done'; return { say: 'Then let’s leave it there. Thank you. That’s the end of the interview.', end: true }; }
  if (st.ph !== 'step') return { say: 'You don’t have to add anything. If you left out a risk or a next step, now is the moment.' };
  const L = logOf(st); L.hint++;
  if (L.hint > 1 && s.t === 'num') {
    const how = val(s.how, st.est).split(/(?<=[a-z\d%)]\.) (?=[A-Z₹$£€\d×])/);
    if (L.hint === 2 && how.length > 1) return { say: 'Here is the first step. ' + how[0] };
    return tell(c, st, 'told');
  }
  if (L.hint > 1) return s.push && L.hint === 2 && s.hint ? { say: s.push } : tell(c, st, 'told');
  return { say: s.hint || s.push || (s.t === 'reco' ? 'Start with the answer in one sentence. Then the number behind it, one risk, and what they should do next.' : 'Think about who is involved: the client, its customers and its rivals.') };
}
// You skipped a question, or it took too long: here is the answer, and on we go.
function tell(c, st, res) {
  const s = c.steps[st.i], L = logOf(st); L.res = res;
  if (s.t === 'reco') { st.ph = 'add'; return { say: join('All right. You can read a strong answer in the recap.', question(c, st)) }; }
  if (s.t === 'est') { st.est = s.v; return step(c, st, join(`Then let’s use my own estimate for now. ${s.how}`)); }
  const lead = res === 'skip' ? 'All right, let’s leave that one. ' : '';
  const say = s.t === 'num' ? `${lead}Here is how I get there. ${val(s.how, st.est)}` : `${lead}Here is what I had in mind. ${s.pts.slice(0, s.t === 'ideas' ? 3 : 1).map(p => p[0]).join('. ')}.`;
  return { ...step(c, st, join(say, drop(s.so))), q: s.t === 'num' ? 1 : 0, told: 1 };
}
const praised = so => /^(?:Right|You’re right|Good|Exactly)\b/.test(so || '');   // the next line already says it
const YES = s => ['That’s what I have.', 'I get the same.', 'Right.', 'Agreed.', `Yes, ${s}.`], FINE = ['Okay.', 'That makes sense.', 'I can follow that.', 'Fair enough.', 'Thanks, that’s clear.'];

function reply(run, text, { asked, check } = {}) {
  const c = caseOf(run), st = run.sim, raw = String(text || ''), t = norm(raw), n = t.trim().split(' ').length;
  const m = { raw, t, n, xs: numbers(raw), at: run.msgs.length - 1, q: raw.includes('?') || ASKING.test(t) };
  const s = st.ph === 'step' ? c.steps[st.i] : null, L = s ? logOf(st) : null;
  if (st.ph === 'done') return { say: 'We’ve reached the end. Thank you.', end: true };
  if (asked) return hint(c, st);
  if (check) return sure(c, st);
  if (n <= 14 && SAYS.stop.test(t)) return { say: 'Of course, let’s stop here. Thank you for your time.', end: true };
  if (n <= 16 && SAYS.again.test(t)) return { say: 'Sure. ' + question(c, st), ...(s?.ex ? { ex: s.ex } : {}) };
  const sum = s && s.t === 'num' && judge(m.xs, sumOf(c, st, s), n).ok;   // a right number always counts, whatever else you say
  if (!sum && n <= 26 && SAYS.think.test(t)) {
    if (st.ph === 'ask' && c.kind !== 'guess') { const f = facts(c, m); if (!m.q || !f.length) { st.ph = 'tree'; return { say: 'Of course. Take your time, and then take me through your structure.' }; } }
    else if (st.ph === 'ask') return step(c, st, 'Of course, take your time.');
    else return { say: vary(st, ['Of course. Take your time.', 'Sure, take a minute.', 'Go ahead, there’s no rush.']) };
  }
  if (!sum && n <= 22 && SAYS.hint.test(t)) return { ...hint(c, st), hint: 1 };
  if (!sum && n <= 24 && SAYS.sure.test(t) && (s?.t === 'num' || st.told != null)) return sure(c, st);
  if (!sum && n <= 24 && SAYS.mean.test(t)) return rephrase(c, st, s);
  if (s) {
    if (!sum && n <= 10 && SAYS.skip.test(t)) return tell(c, st, 'skip');
    if (!sum && n <= 14 && SAYS.dunno.test(t) && !m.xs.length) { if (L.hint) return tell(c, st, 'skip'); const h = hint(c, st); return { ...h, say: 'No problem. Try it this way. ' + h.say, hint: 1 }; }
    if (!sum && n <= 5 && !m.xs.length && SAYS.ready.test(t) && !L.push && (L.wait = (L.wait || 0) + 1) < 3) return { say: vary(st, ['Go ahead.', 'I’m listening.', 'Take your time.']) };
    L.at.push(m.at);
    return s.t === 'num' ? onSum(c, st, s, L, m) : s.t === 'est' ? onGuess(c, st, s, L, m) : s.t === 'reco' ? onReco(c, st, s, L, m) : onPoints(c, st, s, L, m);
  }
  if (st.ph === 'ask') return onAsk(c, st, m);
  if (st.ph === 'tree') return onTree(c, st, m);
  if (st.ph === 'branch') return onBranch(c, st, m);
  // The last word: a risk or a next step you add here still counts.
  const r = c.steps.length - 1, R = st.log[r]; if (R && c.steps[r].t === 'reco') { c.steps[r].pts.forEach((p, j) => { if (hit(p, m, c.k.U, st.est)) R.pts[j] = 1; }); if (n > 5) R.at.push(m.at); }
  st.ph = 'done';
  return { say: vary(st, ['Thank you. That’s the end of the interview.', 'Thanks for your time. That brings us to the end of the interview.', 'All right, that’s the end of the interview. Thank you.']), end: true };
}
// Before the structure: you ask, it answers.
function onAsk(c, st, m) {
  st.askAt = [m.at];
  const guess = c.kind === 'guess', groups = guess ? [] : c.tree.map(g => hears(g[1], m.t) ? 1 : 0), many = groups.reduce((a, b) => a + b, 0);
  const plan = !guess && many >= 2 && m.n >= 12 && SAYS.plan.test(m.t) && (!m.raw.includes('?') || /\b(?:id|i would|i will|ill|i want to|lets) (?:like to )?(?:look|start|structure|break|split|divide|analy[sz]e|first|cover)\b/.test(m.t));
  if (plan) { st.ph = 'tree'; return onTree(c, st, m); }
  if (guess && !m.q && (m.xs.some(x => !x.weak) || m.n > 14)) {   // straight into the estimate
    const first = c.steps[0]; if (first.t !== 'est') return step(c, st, 'Let’s take it one step at a time.');
    st.i = 0; st.ph = 'step'; const L = logOf(st); L.at.push(m.at); return onGuess(c, st, first, L, m);
  }
  st.n++;
  const f = facts(c, m), fresh = f.filter(x => !st.got.includes(x.id)), more = st.n >= 5 ? '' : vary(st, ['What else would you like to know?', 'Anything else?', 'What else?', 'Any other questions?']);
  const on = () => toTree(c, st, st.n >= 5 ? 'That’s all I can tell you for now.' : '');
  if (SAYS.recap.test(m.t) && m.n > 8) {   // never a blind yes: it says the main points itself
    const goal = !st.got.includes('goal'); if (goal) st.got.push('goal'); st.recap = 1;
    const core = c.prompt.split(/(?<=[.?!]) /).slice(guess ? 0 : 1).filter(x => !x.endsWith('?')).join(' ').replace(/^It /, c.name + ' ');
    const say = (guess || !core ? '' : 'Let me say it once more, so that we’re sure. ' + core + ' ') + (goal ? 'As for the goal: ' + c.goal : '');
    return more ? { say: join(say.trim() || 'Go with that for now.', more) } : on();
  }
  if (!f.length || !m.q && m.n < 9) {
    if (SAYS.ready.test(m.t)) return on();
    if (SAYS.hello.test(m.t) && m.n < 12 && !m.raw.includes('?')) { st.n--; return { say: 'Good to meet you too. What would you like to know before you start?' }; }
    if (SAYS.show.test(m.t) && !guess) return more ? { say: 'I do have some figures. Tell me first how you’d structure the problem, and we’ll get to them.' } : on();
  }
  if (f.length) {
    for (const x of fresh) st.got.push(x.id);
    const say = (fresh.length ? '' : 'As I said: ') + (fresh.length ? fresh : f).map(x => x.text).join('\n');
    return more ? { say: join(say, more) } : { ...on(), say: join(say, on().say) };
  }
  if (!m.q) return on();
  return more ? { say: join(vary(st, ['I don’t have anything on that. If it matters to you, make an assumption and say so.', 'That’s not something we know. Feel free to assume something sensible.', 'We don’t have figures on that, so I wouldn’t build on it.']), more) } : on();
}
function onTree(c, st, m) {
  const now = c.tree.map((g, i) => st.tree[i] || hears(g[1], m.t) ? 1 : 0), had = st.tree.reduce((a, b) => a + b, 0), n = now.reduce((a, b) => a + b, 0);
  if (m.q && m.raw.includes('?') && m.n < 30 && n - had < 2) { const f = facts(c, m, 2); if (f.length) { for (const x of f) if (!st.got.includes(x.id)) st.got.push(x.id); return { say: join(f.map(x => x.text).join('\n'), 'So, how would you structure it?') }; } }
  if (m.n < 5 && !n && SAYS.ready.test(m.t) && !st.wait) { st.wait = 1; return { say: 'Go ahead. Which areas would you look at?' }; }
  st.tree = now; (st.treeAt ||= []).push(m.at); st.sign ||= /\b(?:first|firstly|one|three|four|two|second|secondly|then|finally|last)\b/.test(m.t) ? 1 : 0;
  if (!st.pushed && n < Math.min(3, c.tree.length)) { st.pushed = 1; return { say: n < 2 ? 'How would you break the problem down? Give me the main areas you’d look at, and why.' : vary(st, ['Okay. Is there anything else you’d look at?', 'What else could matter here?']) }; }
  const pre = vary(st, ['Okay, I can work with that.', 'Thanks, that’s clear.', 'All right, let’s go with that.']);
  return lead(c, st, pre, m);
}
// After the structure: you choose where to start, or the interviewer does.
function lead(c, st, pre, m) {
  st.h = 0;
  if (!c.start || st.style === 'interviewer') return step(c, st, pre);
  st.ph = 'branch'; if (!m) return { say: join(pre, 'Where would you like to start?') };
  if (SAYS.first.test(m.t)) { const tail = m.t.slice(m.t.search(SAYS.first)), b = { ...m, t: ' ' + tail.trim().split(' ').slice(0, 16).join(' ') + ' ' }; if (hears(c.start[0], b.t) || c.start[1].some(x => hears(x[0], b.t))) return onBranch(c, st, b, pre); }
  return { say: join(pre, 'Where would you like to start?') };
}
// You lead: the right place takes you to the data, the others get a short answer.
function onBranch(c, st, m, pre = '') {
  const [good, dead, label] = c.start, d = dead.find(x => hears(x[0], m.t)), ok = hears(good, m.t);
  if (st.path == null) st.path = ok ? 1 : 0;
  if (ok) return step(c, st, join(pre, d ? d[1] : ''));
  if (d && st.dead < 2) { st.dead++; return { say: join(pre, d[1], vary(st, ['Where would you look next?', 'What would you look at instead?'])) }; }
  return step(c, st, join(pre, `Let’s look at ${label} first.`));
}
const sumOf = (c, st, s) => ({ u: s.u, v: val(s.v, st.est), w: s.w, U: c.k.U, near: [...(s.near || []), ...(s.nearFn ? s.nearFn(st.est) : [])] });
const showOf = (s, st) => val(s.show, st.est);
function onSum(c, st, s, L, m) {
  const j = judge(m.xs, sumOf(c, st, s), m.n), show = showOf(s, st);
  if (j.ok) {
    L.res = L.hint ? 'hint' : L.miss ? 'second' : 'first';
    return step(c, st, join(j.exact ? (praised(s.so) ? '' : vary(st, YES(show))) : `Yes, about that. I have ${show}.`, j.exact ? s.so : drop(s.so)));
  }
  if (j.none || (L.miss && !m.xs.some(x => !x.weak))) {
    if (m.q || SAYS.show.test(m.t)) return aside(c, st, m);
    if (j.none && m.xs.some(x => !x.weak) && !L.unit) { L.unit = 1; return { say: s.u === 'm' ? 'I’m after an amount of money here. What do you get?' : s.u === '%' ? 'Can you give me that as a percentage?' : s.u === 'n' ? 'I’m after a count here. How many is it?' : `I’m after a number of ${s.w || 'units'} here. What do you get?` }; }
    L.talk = (L.talk || 0) + 1;
    return L.talk > 2 ? tell(c, st, 'told') : { say: L.talk > 1 && s.hint ? `Let me help you along. ${s.hint}` : vary(st, ['And what number does that give you?', 'Okay. Put a number on it for me.']) };
  }
  if (/[×x*/÷+](?![^=]*(?:=|\bis\b|\bequals?\b|\bgives?\b|\bget\b|\bso\b))[^=]*\d[^=]*$/i.test(m.raw) && !j.near && !L.sum) { L.sum = 1; return { say: 'And what does that come to?' }; }
  L.miss++;
  if (j.close && L.miss > 1) { L.res = 'close'; return step(c, st, join(`Close enough. I have ${show}.`, drop(s.so))); }
  if (L.miss > 2) return tell(c, st, 'told');
  if (j.near) return { say: j.near, q: 1 };
  if (j.zeros) return { say: 'Your digits are right. Check the zeros.', q: 1 };
  if (j.close) return { say: 'That’s close. Can you be a little more precise?', q: 1 };
  return { say: L.miss > 1 ? join('I still get something different.', s.hint || 'Take it one step at a time.') : vary(st, ['I get something different. Can you take me through your steps?', 'Hmm, that’s not what I have. How did you get there?']), q: 1 };
}
// “I think I’m right”: the full working on the table, and the sum is left out of the score. If your steps hold, your answer stands.
function sure(c, st) {
  const s = st.ph === 'step' ? c.steps[st.i] : null, L = s && logOf(st);
  if (s?.t === 'num' && L.miss) { L.res = 'free'; st.told = null; return { ...step(c, st, join(`Then let’s compare. ${val(s.how, st.est)}`, 'If every step of yours holds, your answer stands. Either way, I’ve left this one out of your score.', drop(s.so))), freed: 1 }; }
  if (st.told != null) { const P = st.log[st.told]; st.told = null; if (P) { P.res = 'free'; return { say: join('That’s fair. If every step of yours holds, your answer stands. I’ve left that one out of your score.', 'Back to my question. ' + question(c, st)), freed: 1 }; } }
  return { say: join('Then keep it. I haven’t counted anything against you.', question(c, st)) };
}
function rephrase(c, st, s) {
  if (!s) return { say: st.ph === 'tree' ? 'Imagine you had a week to solve this. Which three or four things would you look at, and in what order?' : st.ph === 'branch' ? 'Pick one part of your structure that you’d look at before the others.' : question(c, st) };
  const say = s.t === 'num' ? `I’m after one number, ${s.u === 'm' ? 'an amount of money' : s.u === '%' ? 'a percentage' : s.u === 'n' ? 'a count' : 'in ' + (s.w || 'units')}. ${val(s.ask, st.est)}`
    : s.t === 'est' ? 'I’d like your best estimate, one number, and the assumptions behind it. Take it step by step, out loud.'
    : s.t === 'reco' ? 'Imagine you have one minute with the person who decides. What should they do, and why?'
    : s.t === 'see' ? 'Look at the figures and tell me the one thing that matters most, and what it means for the client.' : `I’d like to hear a few ideas, and why they matter. ${s.ask}`;
  return { say };
}
// A question in the middle of a step. It is never treated as a wrong answer.
function aside(c, st, m) {
  const s = c.steps[st.i], L = logOf(st), f = facts(c, m, 2); let ex = null;
  if ((L.side = (L.side || 0) + 1) > 3) return tell(c, st, 'told');
  if (SAYS.show.test(m.t)) for (let i = st.i; i >= 0 && !ex; i--) ex = c.steps[i].ex || null;
  if (ex) return { say: 'Here it is again.', ex };
  for (const x of f) if (!st.got.includes(x.id)) st.got.push(x.id);
  return { say: join(f.length ? f.map(x => x.text).join('\n') : 'I don’t have more than what you see. Use that, and say so if you assume something.', (s.t === 'num' ? 'So, what do you get?' : 'So, back to my question. ' + val(s.ask, st.est))) };
}
function onGuess(c, st, s, L, m) {
  s.parts.forEach((p, j) => { if (hears(p[1], m.t)) L.pts[j] = 1; });
  const given = numbers([s.ask, c.prompt, ...G.facts(c).map(f => f[1])].join(' . ')).map(x => x.v), xs = m.xs.filter(x => !/[%xt]/.test(x.k) && !x.weak && x.v > 0);
  // The number you end on. The ones you were given don't count, unless there is nothing else.
  const mine = xs.filter(x => !given.some(g => off(x.v, g) < .005)), last = mine[mine.length - 1];
  if (!last) {
    if (m.q) return aside(c, st, m);
    L.talk = (L.talk || 0) + 1;
    return L.talk > 2 ? tell(c, st, 'told') : { say: L.talk > 1 ? 'Give me one number, even a rough one.' : vary(st, ['Good. Now put numbers on it. What do you end up with?', 'Okay. And what number does that give you?']) };
  }
  const big = s.v >= 1e5 && !last.s && last.v < 1e4 ? last.v * c.k.U : last.v, r = big / s.v, far = Math.max(r, 1 / r), n = L.pts.filter(Boolean).length;
  if (!n && !L.how) { L.how = 1; L.mine = big; return { say: 'How did you get there? Take me through your assumptions.' }; }
  L.mine = big; L.far = Math.round(far * 100) / 100;
  if (far <= 1.7) { L.res ||= L.miss ? 'second' : 'first'; st.est = big; return step(c, st, vary(st, ['That’s in the range I’d expect.', 'That’s a sensible number.', 'Okay, that’s in the same range as mine.'])); }
  if (!L.miss) { L.miss = 1; return { say: far <= 4 ? `That’s on the ${r > 1 ? 'high' : 'low'} side for me. Which of your assumptions are you least sure about? Keep your number or change it.` : `I’d expect something a good deal ${r > 1 ? 'lower' : 'higher'}. Go through your steps once more. Which one could be off?` }; }
  if (far <= 4) { L.res = 'close'; st.est = big; return step(c, st, 'Fair enough. You can explain it, so let’s work with your number.'); }
  L.res = 'told'; st.est = s.v;
  return step(c, st, `Let’s use mine for now, so that we can go on. ${s.how}`);
}
function onPoints(c, st, s, L, m) {
  const had = L.pts.filter(Boolean).length; s.pts.forEach((p, j) => { if (hit(p, m, c.k.U, st.est)) L.pts[j] = 1; });
  const n = L.pts.filter(Boolean).length, enough = s.t === 'see' ? !!L.pts[0] : n >= (s.min || 1);
  if (enough) { L.res = L.push ? 'second' : 'first'; return step(c, st, join(praised(s.so) ? '' : vary(st, FINE), s.so)); }
  if (n === had && (m.raw.includes('?') || SAYS.show.test(m.t))) return aside(c, st, m);
  if (!L.push) { L.push = 1; return { say: s.push || 'Can you take that one step further?' }; }
  L.res = 'part';
  const left = s.pts.filter((p, j) => !L.pts[j]).map(p => p[0]);
  return step(c, st, join(s.t === 'see' ? `What stands out for me is this. ${s.pts[0][0]}.` : `${vary(st, ['Okay. I’d add this.', 'All right. Here is what else I’d think of.'])} ${left.slice(0, s.t === 'ideas' ? 2 : 1).join('. ')}.`, drop(s.so)));
}
function onReco(c, st, s, L, m) {
  if (m.raw.includes('?') && m.n < 16 && !s.pts.some(p => p[1] && hit(p, m, c.k.U, st.est))) return aside(c, st, m);
  s.pts.forEach((p, j) => { if (hit(p, m, c.k.U, st.est)) L.pts[j] = 1; });
  if (L.words == null) { L.words = m.n; L.lead = hit([0, s.pts[0][1], s.pts[0][2]], { ...m, t: ' ' + m.t.trim().split(' ').slice(0, 45).join(' ') + ' ' }, c.k.U, st.est) ? 1 : 0; }
  if (!L.push) {
    const guess = c.kind === 'guess', risk = s.pts.length - 2, ask = !L.pts[0] ? (guess ? 'And your number, in one sentence?' : 'So what is your answer, in one sentence?') : guess ? (!L.pts[1] ? 'How sure are you? Give me a range.' : '') : !L.pts[risk] ? 'And what is the biggest risk?' : '';
    if (ask) { L.push = 1; return { say: ask }; }
  }
  L.res = L.pts[0] ? (L.push ? 'second' : 'first') : 'part'; st.ph = 'add';
  return { say: join(vary(st, ['Thank you.', 'Thanks, that’s clear.', 'All right, thank you.']), question(c, st)) };
}
// One turn, and what it leaves behind: a sum that was told can still be contested on the next message.
function turn(run, text, how) {
  const st = run.sim, i = st.i, open = st.ph === 'step' && !st.log[i]?.res, r = reply(run, text, how);
  if (r.freed) { const L = st.log.filter(l => l?.res === 'free' && l.hint).pop(); if (L) { run.hints = Math.max(0, (run.hints || 0) - L.hint); L.hint = 0; } }   // the hints for a sum that isn't counted don't count either
  const at = run.msgs.length - 1, was = st.log[i]; if (open && was?.res && was.at[was.at.length - 1] !== at) was.at.push(at);   // a question that you passed on gets its note there
  st.told = r.told && r.q ? i : null;
  if (r.end) st.ph = 'done';
  return { say: r.say, ex: r.ex, q: r.q || 0, end: !!r.end, hint: !!r.hint };
}

/* ------------------------------ the scorecard: these are the rules ------------------------------ */
const mean = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null, clip = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
const MATH = { first: 5, second: 4, close: 4, hint: 3, told: 1.5, skip: 1 };
const short = t => { const q = t.split(/(?<=[.?!]) /).filter(x => x.endsWith('?')).pop() || t; return q.length > 110 ? q.slice(0, 107).replace(/\s+\S*$/, '') + '…' : q; };
// Points in a sentence: “The answer: buy it” becomes “the answer (buy it)”.
const say1 = l => G.low(l.replace(/^([^:]{3,40}): (.+)$/, '$1 ($2)')), listed = a => { const l = a.map(say1); return l.some(x => x.includes(',')) ? l.join('; ') : G.list(l); };
const FILL = /\b(?:um+|uh+|erm+|hmm+|like|basically|actually|you know|i mean|sort of|kind of)\b/g;
function score(run, msgs) {
  const c = caseOf(run), st = run.sim; if (!c || !st) return null;
  const guess = c.kind === 'guess', E = st.est ?? c.steps.find(s => s.t === 'est')?.v, seen = c.steps.map((s, i) => ({ s, i, L: st.log[i] })).filter(x => x.L && (x.L.res || x.L.at.length)), of = (...t) => seen.filter(x => t.includes(x.s.t));
  const share = x => x.s.pts.filter((p, j) => x.L.pts[j]).length / x.s.pts.length, sums = of('num').filter(x => x.L.res && x.L.res !== 'free'), est = of('est')[0];
  const recap = st.recap ? 1 : 0, asked = st.got.length, groups = guess ? (est ? est.s.parts.map((p, j) => est.L.pts[j] ? 1 : 0) : []) : c.tree.map((g, i) => st.tree[i] ? 1 : 0), f = groups.length ? mean(groups) : 0;
  const grade = x => { const key = x.L.pts[0], v = x.L.res === 'skip' || x.L.res === 'told' ? 1 : x.s.t === 'see' ? (key ? 3.6 + 1.4 * share(x) : 1.3 + share(x)) : 1.4 + 3.6 * Math.min(1, share(x) * 1.2); return clip(v - (x.L.push && x.L.res !== 'skip' ? .4 : 0) - (x.L.hint ? .5 : 0), 1, 5); };
  const reco = of('reco')[0], cand = msgs.filter(m => m.r !== 'i').map(m => String(m.t)), long = cand.filter(t => t.split(/\s+/).length > 160).length, terse = cand.filter(t => t.split(/\s+/).length < 5).length;
  let comm = 3 + (st.sign ? .6 : 0) + (reco?.L.lead ? .7 : 0) + (reco && reco.L.words >= 30 && reco.L.words <= 190 ? .6 : 0) - (long > 1 ? .5 : 0) - (cand.length > 3 && terse > cand.length / 2 ? 1 : 0);
  const sp = run.spoke; if (sp?.n > 2 && sp.sec > 20) { const pace = sp.words / sp.sec * 60, um = sp.fill / Math.max(1, sp.words); comm += pace >= 105 && pace <= 175 ? .3 : -.3; comm += um < .02 ? .2 : um > .06 ? -.4 : 0; }
  const scores = {
    clarifying: seen.length || st.treeAt ? clip((guess ? 3 : 2) + asked + recap, 1, 5) : null,
    structuring: guess ? (est ? clip(1.5 + 3.5 * f, 1, 5) : null) : st.treeAt ? clip(1 + 4 * f - (st.pushed ? .3 : 0) - .3 * st.dead, 1, 5) : null,
    analysis: guess ? (est?.L.res ? { first: 5, second: 4, close: 3.5, told: 2, skip: 1 }[est.L.res] ?? 3 : null) : mean(of('see').filter(x => x.L.res).map(grade)),
    math: mean(sums.map(x => MATH[x.L.res])),
    insight: mean(of('ideas', 'call').filter(x => x.L.res).map(grade)),
    synthesis: reco ? (reco.L.res === 'skip' || reco.L.res === 'told' ? 1 : clip((reco.L.pts[0] ? 1.6 : 1) + (reco.L.pts[0] ? 3.4 : 2) * share(reco), 1, 5)) : null,
    communication: cand.length ? clip(comm, 1, 5) : null
  };
  const W = { clarifying: .08, structuring: .2, analysis: .17, math: .2, insight: .13, synthesis: .14, communication: .08 };
  const full = c.steps.length, went = seen.filter(x => x.L.res).length, stopped = went < full;
  // If you finish early, the bars cover what you did, and the total counts every question you didn't reach as not answered.
  const rest = (...t) => { const l = c.steps.map((s, i) => ({ s, L: st.log[i] })).filter(x => t.includes(x.s.t) && x.L?.res !== 'free').map(x => !x.L?.res && !x.L?.pts?.some(Boolean) ? 1 : x.s.t === 'num' ? MATH[x.L.res] ?? 1 : grade(x)); return l.length ? mean(l) : null; };
  const total = stopped ? { clarifying: scores.clarifying ?? 1, structuring: scores.structuring ?? 1, analysis: guess ? scores.analysis ?? 1 : rest('see'), math: rest('num'), insight: rest('ideas', 'call'), synthesis: scores.synthesis ?? 1, communication: scores.communication ?? 1 } : scores;
  const have = Object.keys(W).filter(k => total[k] != null), w = have.reduce((a, k) => a + W[k], 0);
  const overall = clip(Math.round(((have.reduce((a, k) => a + W[k] * total[k], 0) / w - .6) / .44 - .1 * (run.hints || 0)) * 10) / 10, 1, 10);   // 3 is adequate and makes 5.5 out of 10, 4 is strong and makes 7.7
  const verdict = stopped ? 'Unfinished' : overall >= 8 ? 'Strong pass' : overall >= 6.5 ? 'Pass' : overall >= 5 ? 'Borderline' : 'Needs work';
  // What to say about it.
  const plus = [], fix = [], missed = [], firsts = sums.filter(x => x.L.res === 'first').length, told = sums.filter(x => /told|skip/.test(x.L.res)), miss = guess ? [] : c.tree.filter((g, i) => !st.tree[i]).map(g => g[0]);
  if (sums.length && firsts / sums.length >= .6) plus.push(`You got ${firsts} of ${sums.length} sums right straight away.`);
  if (!guess && st.treeAt && f >= .75) plus.push(f === 1 ? 'Your structure covered everything that mattered here.' : `Your structure covered most of what mattered: ${listed(c.tree.filter((g, i) => st.tree[i]).map(g => g[0].split(':')[0]))}.`);
  if (guess && est?.L.res === 'first') plus.push(`Your estimate, about ${est.s.u === 'm' ? c.k.m(E) : c.k.n(E)}, was in the same range as ours.`);
  if (!guess && asked >= 2) plus.push(`You asked for the facts first: ${G.list(st.got.slice(0, 3).map(id => G.low((G.ASKS[id]?.[0] || c.more[+id.slice(1)]?.[0] || '').replace(/\?$/, ''))).filter(Boolean).map(x => `“${x}”`))}.`);
  if (reco?.L.lead && share(reco) >= .6) plus.push('Your closing led with the answer and backed it up.');
  const best = of('see', 'ideas', 'call').filter(x => share(x) >= .7)[0]; if (best) plus.push(`Strong answer to “${short(val(best.s.ask, E))}”`);
  if (!plus.length) plus.push(went ? 'You worked through a full question without the answer in front of you. That is what builds the skill.' : 'You made a start.');
  if (!guess && st.treeAt && miss.length) fix.push(`Your structure left out ${miss.length > 1 ? 'these areas' : 'one area'}: ${listed(miss)}. Say all your areas before you go into one of them.`);
  if (told.length) fix.push(`Go over ${told.length === 1 ? 'this sum' : 'these sums'} again: ${told.slice(0, 2).map(x => `“${short(val(x.s.ask, E))}” (${val(x.s.show, E)})`).join(' and ')}.`);
  else if (sums.length && firsts / sums.length < .6) fix.push(`${sums.length - firsts === 1 ? 'One sum' : 'Several sums'} needed a second go. Say the formula first, then the numbers, then check the size of the answer.`);
  if (reco && !reco.L.lead) fix.push('In the closing, start with the answer. The reasons come after it.');
  if (reco) { const gone = reco.s.pts.filter((p, j) => !reco.L.pts[j]).map(p => p[0]); if (gone.length) fix.push(`Your closing left something out: ${listed(gone)}.`); }
  const thin = of('ideas').filter(x => x.L.res && share(x) < .5)[0]; if (thin) fix.push(`On “${short(val(thin.s.ask, E))}”, go wider. Others you could name: ${listed(thin.s.pts.filter((p, j) => !thin.L.pts[j]).slice(0, 3).map(p => p[0]))}.`);
  if (!guess && asked < 2) fix.push('Ask two or three questions before you structure: the goal, the time frame, and what has changed.');
  if (!fix.length) fix.push('Try the next level up, or a kind of case you haven’t done yet.');
  for (const x of of('see', 'call', 'ideas')) if (!x.L.pts[0]) missed.push(x.s.pts[0][0]);
  const weak = Object.entries(scores).filter(x => x[1] != null && x[0] !== 'communication').sort((a, b) => a[1] - b[1])[0]?.[0];
  const next = { clarifying: 'Before your next case, write down four questions you’d ask about any case, and use them.', structuring: 'Do a round of “Pick the best structure” in the drills, then build the tree for this case again from memory.', analysis: 'Do a round of “Read a chart”: say what matters in one sentence before you calculate anything.', math: 'Do a maths sprint, then redo the sums of this case on paper without looking.', insight: 'Take three questions from the recap and give five ideas for each, in groups, in one minute.', synthesis: 'Record yourself giving the closing in 45 seconds: the answer, the number, one risk, the next step.' }[weak] || 'Play another case of this kind.';
  // A note under each answer: what was there, what else a strong answer has, and the working of every sum.
  const notes = [];
  if (!guess && st.treeAt?.length) notes.push({ i: st.treeAt[st.treeAt.length - 1], note: `You covered: ${listed(c.tree.filter((g, i) => st.tree[i]).map(g => g[0])) || 'none of the main areas'}.${miss.length ? ` A strong structure also has: ${listed(miss)}.` : ''}` });
  for (const { s, L } of seen) {
    const at = L.at[L.at.length - 1]; if (at == null || !L.res) continue;
    if (s.t === 'num') notes.push({ i: at, note: `${{ first: 'Right.', second: 'Right on the second go.', close: 'Close.', hint: 'Right, with a hint.', free: 'Not counted.' }[L.res] || `The answer is ${val(s.show, E)}.`} ${val(s.how, E)}` });
    else if (s.t === 'est') notes.push({ i: at, note: `Another way to do it: ${s.how}` });
    else { const got = s.pts.filter((p, j) => L.pts[j]).map(p => p[0]), gone = s.pts.filter((p, j) => !L.pts[j]).map(p => p[0]); notes.push({ i: at, note: `${got.length ? 'You had: ' + got.join('; ') + '. ' : ''}${gone.length ? 'You could add: ' + gone.join('; ') + '. ' : ''}A strong answer: “${val(s.strong, E)}”` }); }
  }
  return {
    scores, overall, verdict, strengths: plus.slice(0, 3), improvements: fix.slice(0, 3), missed: [...new Set(missed)].slice(0, 4),
    summary: `${stopped ? `You stopped after ${went} of ${full} questions. The bars show how those went, and the total counts the rest as not answered. ` : ''}${sums.length ? `${firsts} of ${sums.length} sums right first time` : 'No sums yet'}${guess ? '' : st.treeAt ? `, ${groups.filter(Boolean).length} of ${groups.length} areas in your structure` : ''}${reco ? `, ${reco.s.pts.filter((p, j) => reco.L.pts[j]).length} of ${reco.s.pts.length} points in your closing` : ''}.${guess && est?.L.mine ? ` Your estimate was about ${est.s.u === 'm' ? c.k.m(est.L.mine) : c.k.n(est.L.mine)}, ours is ${val(est.s.show)}.` : ''}`,
    model_approach: c.answer, next_drill: next, notes: notes.sort((a, b) => a.i - b.i)
  };
}
// What it listened for, question by question, so that you can put it right if it missed something you said.
function heard(run) {
  const c = caseOf(run), st = run.sim; if (!c || !st) return [];
  const out = [], E = st.est ?? c.steps.find(s => s.t === 'est')?.v;
  if (c.kind !== 'guess' && st.treeAt) out.push({ ask: 'Your structure', items: c.tree.map((g, i) => ({ id: 't.' + i, label: g[0], ok: !!st.tree[i] })) });
  c.steps.forEach((s, i) => {
    const L = st.log[i]; if (!L?.res) return;
    if (s.t === 'num') out.push({ ask: short(val(s.ask, E)), items: [{ id: `s.${i}`, label: 'The sum: ' + val(s.show, E), ok: /first|second|close|hint/.test(L.res), free: L.res === 'free' }] });
    else if (s.pts) out.push({ ask: short(val(s.ask, E)), items: s.pts.map((p, j) => ({ id: `p.${i}.${j}`, label: p[0], ok: !!L.pts[j] })) });
  });
  return out;
}
// You say that you did mention it, or that the sum was right. Your word counts.
function correct(sim, id, on) {
  const [k, i, j] = id.split('.'), st = JSON.parse(JSON.stringify(sim));
  if (k === 't') st.tree[+i] = on ? 1 : 0;
  else { const L = st.log[+i]; if (!L) return st; if (k === 's') { if (on) { L.was ??= L.res; L.res = 'first'; } else { L.res = L.was && !/first|second|close|hint/.test(L.was) ? L.was : 'told'; } } else { L.pts[+j] = on ? 1 : 0; if (on && /skip|told|part/.test(L.res)) L.res = 'second'; } }
  return st;
}
const strong = (run, i) => { const c = caseOf(run); return c ? val(c.steps[i]?.strong, run.sim?.est) : ''; };
// What a strong candidate says where your message number “at” answered a question. Nothing comes back while that question is still open.
const COUNT = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven'], NTH = ['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth', 'Seventh'];
const OPENERS = { goal: 'what is the client’s goal, and by when', rivals: 'do its rivals see the same thing', model: 'how does the business make its money' };
function model(run, at) {
  const c = caseOf(run), st = run.sim; if (!c || !st) return '';
  const E = st.est ?? c.steps.find(s => s.t === 'est')?.v, last = a => a?.length ? a[a.length - 1] : -1, guess = c.kind === 'guess';
  for (const L of st.log) {
    if (!L?.res || last(L.at) !== at) continue;
    const s = c.steps[L.i]; if (!s) return '';
    return s.t === 'num' ? `${val(s.how, E)}${/[.!?]$/.test(val(s.how, E)) ? '' : '.'}` : s.t === 'est' ? s.how : val(s.strong, E);
  }
  if (!guess && last(st.treeAt) === at && !['ask', 'tree'].includes(st.ph)) return `I’d look at ${COUNT[c.tree.length]} areas. ${c.tree.map((g, i) => `${NTH[i]}, ${G.low(g[0])}.`).join(' ')}${c.start && st.ph !== 'branch' ? ` I’d start with ${c.start[2]}.` : ''}`;
  if (last(st.askAt) === at && st.ph !== 'ask') {
    if (guess) return 'Before I count, two questions. What exactly counts here, and for which place and time? If you’re happy for me to decide, I’ll state my assumptions as I go.';
    const q = Object.entries(OPENERS).filter(([f]) => c[f]).map(x => x[1]);
    return q.length ? `Let me play that back to be sure I have it right, and then I have ${q.length === 1 ? 'one question' : COUNT[q.length] + ' questions'}. ${q.map((x, i) => (q.length > 1 ? NTH[i] + ', ' : '') + x + '?').join(' ').replace(/^./, x => x.toUpperCase())}` : '';
  }
  return '';
}
window.CK_SIM = { open, turn, score, heard, correct, strong, model, caseOf, numbers, judge, norm, hears, FILL };
})();
