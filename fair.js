// Keeps the interviewer fair. It works in private before it speaks, and a second reader redoes the sum before anything
// that questions you, corrects you or gives you a hint reaches the screen. The scorecard is read twice for the same reason.
// app.js makes the calls to Claude. This file holds the rules, the prompts and the reading of what comes back.
window.CK_FAIR = (() => {
'use strict';
const str = (v, n) => String(v ?? '').trim().slice(0, n);
const int = v => Math.round(Number(v));

/* ------------------------------ the rules everyone follows ------------------------------ */
const SUM_RULES = `HOW TO JUDGE A SUM
- Redo it from the data the candidate's own way first: their split, their base, their order. They speak out loud, so read past the grammar: "offset two percent into hundred, which means two crore" is 100 × 2% = 2.
- It is right if every step holds, the parts add up to their total, and the total agrees with the data. Another route than the notes take, sensible rounding and a different order are all fine. The notes show one route, not the only one. If the notes and the data disagree, the data wins.
- When a price (or a rate) and the volume both change, there are two right ways to split the effect on profit. Price change × OLD volume goes with extra volume × NEW margin. Price change × NEW volume goes with extra volume × OLD margin. Margin here is the price minus the costs that grow with volume. Both ways add up to the same total. Never mix the two, and never push the candidate from one to the other.
- It is wrong only if you can name the step that fails and the right figure for that step.`;

const workRules = drill => drill ? `BEFORE YOU SPEAK
Start every message with private working between [[WORK]] and [[/WORK]]. The learner never sees it. What you say comes after it.
If their last answer has a figure or a calculation, redo it there in short steps, with numbers. End the working with one line: "VERDICT: right", "VERDICT: wrong" or "VERDICT: unclear". If there is nothing to check, the working is only "VERDICT: none".
Your verdict line has to follow from that. "Correct" is also for a right answer reached another way, rounded sensibly or put in other words. Say "Partly" only if something that matters is missing, and name it.

YOU CAN BE WRONG
If they say that you marked them wrongly, redo it from scratch. If they were right, say so first, correct the verdict, and go on with the question that is still open.` : `BEFORE YOU SPEAK
Start every message with private working between [[WORK]] and [[/WORK]]. The candidate never sees it. What you say out loud comes after it.
If their last message has a figure, a calculation or a claim about the data, redo it there in short steps, with numbers. End the working with one line: "VERDICT: right", "VERDICT: wrong", or "VERDICT: unclear" (a figure you don't get, with no working shown). If there is nothing to check, the working is only "VERDICT: none".
Let the verdict decide what you say:
- right: accept it in a few words and go to the next thing. Don't ask them to double-check it, explain it again or do it another way, and don't list it among things to check.
- wrong: name the step to look at again and why you doubt it, without giving the right figure. Never a bare "double-check that".
- unclear: ask in a neutral way how they got there.

YOU CAN BE WRONG
If the candidate pushes back, or you notice that you questioned something right, redo the sum from scratch. If they were right, your first sentence says so ("You're right, and I was wrong to question that"). Don't ask them to go through it again, and move on. Spend no more than two messages on one number. If you still disagree after that, say what you get and how, and go to the next question.`;

// Added to the last message of every turn. Earlier replies are sent back without their working, so it needs reminding.
const turnNote = stuck => `\n\n(To the interviewer, not from the candidate: private working first, between [[WORK]] and [[/WORK]], ending with the VERDICT line. Then what you say.${stuck ? ' You have questioned this twice now. Don\'t question it a third time: say what you get and how, then go to the next question.' : ''})`;

const FAIR_RULES = `WHAT NEVER COUNTS AGAINST THE CANDIDATE
- A right answer that the interviewer questioned, and every repeat, hint and lost minute that followed from it. Credit the first right answer in full.
- A goal, a fact or an exhibit they hadn't been given by then. Judge each answer by what they knew at that point. (That they never asked for the client's goal may be said once, under clarifying.)
- Asking for a second look, or pushing back when they were right. Pushing back with a sum is a strength.`;

/* ------------------------------ reading a reply ------------------------------ */
// Splits what the interviewer wrote into its private working and what it says out loud. Whatever shape the working comes back in, none of it may show.
function readTurn(raw) {
  let say = String(raw ?? ''), work = '';
  const end = /\[\[\s*END\s*\]\]/i.test(say);
  say = say.replace(/\[{1,2}\s*WORK\s*\]{1,2}[\s\S]*?\[{1,2}\s*\/\s*WORK\s*\]{1,2}/gi, m => { work += m; return ''; });
  // A closing tag without an opening one, or a verdict line without any tags: everything up to there is working.
  const shut = /^[\s\S]*\[{1,2}\s*\/\s*WORK\s*\]{1,2}/i.exec(say) || (!work && /^(?:[\s\S]*\n)?[^\w\n]*(?:\[{1,2}\s*WORK\s*\]{1,2}[^\n]*)?VERDICT\s*:\W*(?:[Rr]ight|[Ww]rong|[Uu]nclear|[Nn]one|RIGHT|WRONG|UNCLEAR|NONE)\b[^\n]*(?:\n|$)/.exec(say));
  if (shut) { work += shut[0]; say = say.slice(shut[0].length); }
  const open = say.search(/\[{1,2}\s*WORK\s*\]{1,2}/i);
  if (open >= 0) { work += say.slice(open); say = say.slice(0, open); }
  const all = [...work.matchAll(/VERDICT\W{0,6}(right|wrong|unclear|none)/gi)];
  return { say: say.replace(/\[\[[^\]\n]{0,24}\]\]/g, '').replace(/^\s*\*{2,4}\s*/, m => /\*\*\*\*/.test(m) ? '' : m).trim(), verdict: all.length ? all[all.length - 1][1].toLowerCase() : '', end };
}

// Words that question, correct or steer you. A wide net: a needless match only costs one more check.
const DOUBT = new RegExp([
  'double.?check', 're-?check', '\\bcheck (that|this|it|the|your|those|these|again|how|which|whether|one)\\b', 'things? to check', 'one check\\b',
  'are you sure', '\\bsure (about|that)\\b', 'is that right\\?', '(look|sound|seem)s? (off|wrong|odd|high|low)\\b',
  'not (quite|exactly|entirely|fully)\\b', '^\\W*partly', '(not|n[’\']t) (quite |yet )?(right|correct|add up|match|reconcile|hold|follow|tie)\\b',
  '(another|second|closer) look', '\\b(look|go|run|work)\\b.{0,40}\\bagain\\b', 'go back to', 'revisit', '\\bre-?(do|calculate|work|think|consider|run|count)\\b', 'reconcile',
  'think about (which|what|whether|how)', 'think about it this way', '\\bcareful', '\\bmix(es|ed|ing)\\b', '\\bwrong', 'mistake', '\\berrors?\\b', 'incorrect', '(a bit|slightly) (off|high|low)', '\\boff by\\b',
  'too (high|low|big|small)', 'overstat|understat', 'double.?count', '\\bassumes\\b', '\\bactually\\b', 'you(?:[’\']ve| have)? (forgot|missed|left out|ignored|overlooked|confused)',
  'how did you (get|arrive|reach|come)', 'where (does|do|did) .{0,40}come from', '\\bI (get|make it) (a different|something|₹|\\d)'
].join('|'), 'i');
const CONCEDE = /you(?:[’']re| are| were) right|my (mistake|error|fault)|I was wrong|I misread|apolog|\bsorry\b|correct myself|take that back|fair point/i;
const PUSH = /double.?check|re-?check|are you sure|again\?|not quite|not right|things? to check/i;

// Two challenges in a row are enough. After that the interviewer says what it gets, and moves on.
const stuck = msgs => { const two = msgs.filter(m => m.r === 'i').slice(-2); return two.length === 2 && two.every(m => (m.q === 1 || m.q === 3) && !m.bad); };
// The figures in a text. Small whole numbers ("two things", "12 months") don't count.
const figures = t => (String(t ?? '').replace(/(\d),(?=\d{2,3}(?!\d))/g, '$1').match(/\d+(?:\.\d+)?%?/g) || []).filter(x => /[.%]/.test(x) || Number(x) > 12).map(parseFloat);
const dataOf = b => b ? [b.prompt, b.objective, ...(b.background || []), ...(b.clarifications || []).map(x => x.q + ' ' + x.a), ...(b.exhibits || []).map(x => x.title + ' ' + x.content)].join('\n') : '';
// Does the interviewer bring in a figure that neither the case data nor the conversation has given yet? It may have worked it out wrongly.
function newFigure(say, run) {
  const known = new Set(figures(dataOf(run.brief) + '\n' + run.msgs.map(m => m.t).join('\n')));
  return figures(say).some(n => !known.has(n));
}
// Does this reply have to pass the second reader before you see it?
const needsLook = (d, hint, run) => hint || /wrong|unclear/.test(d.verdict) || DOUBT.test(d.say) || (run.msgs.some(m => m.r === 'i' && m.q && !m.bad) && CONCEDE.test(d.say)) || (run.mode !== 'drill' && newFigure(d.say, run));

/* ------------------------------ the second reader ------------------------------ */
// d is the reply that is waiting to go out. Without it, you pressed “I think I’m right” and the last message is under review.
function checkPrompt(run, notes, d) {
  const drill = run.mode === 'drill', who = drill ? 'coach' : 'interviewer', enough = !!d && stuck(run.msgs);
  const talk = run.msgs.map((m, i) => `[${i + 1}] ${m.r === 'i' ? who.toUpperCase() : 'CANDIDATE'}: ${str(m.t, 2500)}`).slice(-20).join('\n');
  return `You are the second pair of eyes in a mock consulting ${drill ? 'quiz' : 'interview'}. ${d
    ? `The ${who} has drafted a reply that may question the candidate, correct them, give a hint or bring in a figure of its own. Check it before the candidate sees it.`
    : `The ${who} questioned something, and the candidate believes that they were right. Work out from scratch who is right.`} Be sceptical of the ${who}, who is often too quick to doubt a sum because the candidate took another route than the notes. Questioning a right answer costs the candidate time, hints and confidence, so that is the mistake to catch. Be just as honest the other way: if the candidate is wrong, don't call them right.

${SUM_RULES}

WORK IN THIS ORDER
1. Find the candidate's latest real answer. If it repeats or defends an earlier answer, or only asks for a hint or a second look, take that earlier answer too. Write it as a sum and redo it their way.
2. Give your verdict on the candidate: "right"; "wrong" (you can name the failing step and its right figure); "unclear" (a figure you don't get, with no working shown); or "nothing" (no figure, sum or claim to judge).${drill ? ' An answer in words counts too: it is right if it covers what matters, in whatever words.' : ''}
3. Look back at the numbered messages. List the ones where the ${who} questioned, corrected or steered away from something that was right.
${d ? `4. Only now judge the draft. It is NOT ok if it
- questions, corrects or casts doubt on something that is right, or asks the candidate to redo it, explain it again or double-check it;
- lists right figures as things to check;
- gives a figure, a rule or a hint that is wrong, or points a candidate who is right towards another route;
- brings in new data that doesn't fit the rest of the case (new data that fits is fine);
- tells the candidate that they were right when they weren't;
- calls something wrong without naming the step${enough ? `;
- questions the same number again: the last two messages of the ${who} already did` : ''}.
Pressing for more is fine: a cause, a risk, a next step, or an assumption that really is open.
5. If the draft is not ok, write the reply that goes out instead. If it is ok, leave "reply" empty.` : `4. Write what the ${who} says now.`}

THE REPLY
- The candidate is right: accept it in a few words, then ask the next question. If one of the numbered messages had questioned it, the first sentence says that they were right and that it was wrong to question it. Never ask them to go through it again.
- The candidate is wrong: ${enough ? 'don\'t question it again. Say what you get and how, figure included, then go to the next question.' : d ? (drill ? 'say which step fails and give the right figure.' : 'name the step to look at again and why, without giving the right figure.') : 'stay friendly. Show your own sum for the one step that fails, figure included, so that they can compare, and let them carry on from there.'}
- It is unclear: ask in a neutral way how they got there.
- They asked for a hint: if their figures so far are right, say so first. Then point to the next step only, never to another route for a sum they already have right.
- Sound like the ${who}: 1 to 4 sentences of plain spoken English, one question, under 80 words${drill ? ', starting with the verdict line ("Correct —", "Partly —" or "Not quite —")' : ''}. Never mention this check or any notes.
- ${d ? 'Keep any data, and the next question with its number, from the draft.' : 'If a question is still open, ask it again, with its number.'}

Return ONLY a JSON object with these keys, in this order:
{"working": "the candidate's sum redone their way, step by step, with numbers", "verdict": "right" | "wrong" | "unclear" | "nothing", "failing_step": "the step and its right figure, or an empty string", "wrong_messages": [the numbers from step 3, or an empty list], ${d ? '"draft_ok": true | false, ' : ''}"reply": "…"}

${drill ? '' : `CASE NOTES (the data is reliable; the maths shows one route)
<<<
${str(notes, 20000)}
>>>

`}${run.talk ? `The candidate's answers were spoken and turned into text by a machine, so a figure can be misheard (fifteen for fifty, eighteen for eighty). If that would explain the difference, the reply asks "Did you say …?" instead of calling it wrong.

` : ''}THE CONVERSATION
<<<
${talk}
>>>${d ? `

THE DRAFT REPLY
<<<
${str(d.say, 3000)}
>>>` : ''}`;
}
// What the second reader sent back, cleaned up. Null means it can't be used, and then nothing goes out.
function readCheck(c, msgs, contest) {
  const verdict = (/^\W*(right|wrong|unclear|nothing)/i.exec(String(c?.verdict ?? '')) || [])[1]?.toLowerCase();
  if (!verdict) return null;
  const bad = new Set((Array.isArray(c.wrong_messages) ? c.wrong_messages : []).map(n => int(n) - 1).filter(i => msgs[i]?.r === 'i'));
  if (contest && verdict === 'right' && !bad.size) for (let i = msgs.length - 1; i >= 0; i--) if (msgs[i].r === 'i') { bad.add(i); break; }
  return { verdict, ok: String(c.draft_ok) !== 'false', bad: [...bad], step: str(c.failing_step, 400), say: str(readTurn(c.reply).say, 3000) };
}
// Draft and check together make the message you see. kind is 'hint', 'contest' or ''.
// q marks a message that questions you (1) or gives a hint (2): those get a button to disagree with. 3 is a second look that went against you.
function settle(d, c, kind, enough) {
  const right = c.verdict === 'right';
  if (kind === 'contest') {
    const say = c.say || (right ? 'You’re right, and I was wrong to question that. Let’s move on. What would you look at next?'
      : c.verdict === 'wrong' && c.step ? `I’ve worked it through again, and this is the step I see differently. ${c.step} What do you get there?`
      : 'Let’s take it slowly, then. Tell me how you got there, one step at a time.');
    return { say, end: false, q: right || c.verdict === 'nothing' ? 0 : 3, bad: c.bad };
  }
  let say = c.ok ? d.say : c.say;
  if (!say && c.verdict === 'nothing') return null;   // the reply was no good, and there is nothing to put in its place
  // The last net: someone who is right is never sent back to check.
  if (!say || (!c.ok && right && PUSH.test(say) && !CONCEDE.test(say))) say = right ? (kind === 'hint' ? 'Your numbers so far are right. Which part of your structure haven’t you looked at yet?' : 'That’s right. What would you look at next?') : 'Tell me how you got there, one step at a time.';
  const q = kind === 'hint' ? 2 : enough ? 0 : /wrong|unclear/.test(c.verdict) || (DOUBT.test(say) && !CONCEDE.test(say)) ? 1 : 0;
  return { say, end: d.end, q, bad: c.bad };
}

/* ------------------------------ the scorecard's second reader ------------------------------ */
function proofPrompt(run, notes, out, talk) {
  const { checks, ...card } = out;
  return `You are the second reader of a scorecard for a mock ${run.kind === 'guess' ? 'guesstimate' : 'case'} interview. The first reader may have taken over a mistake of the interviewer's, or called a right answer wrong because the notes get there another way. Find that and put it right.

${SUM_RULES}

${FAIR_RULES}

WORK IN THIS ORDER
1. List every place where the scorecard calls a figure, a split or a method wrong, off or weak, and every formula or figure that it teaches. Redo each one from the data, the candidate's own way.
2. Check that nothing in it breaks the rules above.
3. Change only what is wrong. Rewrite that text so that it is true and still useful, or remove it. If the change makes a score unfair, correct that score too, and the overall with it.

Return ONLY a JSON object:
{"working": "the sums you redid, with numbers", "changes": [{"in": "answer_notes" | "interviewer_slips" | "strengths" | "improvements" | "missed" | "summary" | "model_approach" | "next_drill", "n": number, "text": "…"}], "scores": {}, "overall": null}
"n" is the answer number for answer_notes and interviewer_slips, and the position, starting at 1, for strengths, improvements and missed. Leave it out for the others. An empty "text" removes the entry. "scores" holds only the skills that change (integers 1-5), and "overall" stays null if it doesn't change. If everything is right, return an empty "changes" list. Speak to the candidate in the same way as the scorecard does, and keep each note under 35 words.

CASE NOTES (the data is reliable; the maths shows one route)
<<<
${str(notes, 20000)}
>>>

TRANSCRIPT (I = interviewer; C1, C2 … = the candidate's numbered answers)
<<<
${str(talk, 60000)}
>>>

THE SCORECARD
<<<
${JSON.stringify(card).slice(0, 14000)}
>>>`;
}
// Puts the second reader's changes into the scorecard. Anything it can't place is left alone.
function patchScore(out, fix, skills) {
  const res = { ...out }, noted = { answer_notes: 'note', interviewer_slips: 'what' };
  for (const c of (Array.isArray(fix?.changes) ? fix.changes : []).slice(0, 40)) {
    const k = c?.in, n = int(c?.n), text = str(c?.text, 1500), list = Array.isArray(res[k]) ? [...res[k]] : [];
    if (noted[k]) {
      if (!(n > 0)) continue;
      const at = list.findIndex(x => int(x?.n) === n);
      if (at >= 0) list[at] = text ? { ...list[at], [noted[k]]: text } : null; else if (text) list.push({ n, [noted[k]]: text });
      res[k] = list.filter(Boolean);
    } else if (['strengths', 'improvements', 'missed'].includes(k)) {
      if (n > 0 && n <= list.length) { list[n - 1] = text; res[k] = list; }   // an empty line keeps the other positions; it is dropped later
    } else if (['summary', 'model_approach', 'next_drill'].includes(k) && text) res[k] = text;
  }
  const num = v => v != null && v !== '' && Number.isFinite(Number(v));
  for (const id of skills) if (num(fix?.scores?.[id]) && num(out.scores?.[id])) res.scores = { ...res.scores, [id]: Number(fix.scores[id]) };
  if (num(fix?.overall)) res.overall = Number(fix.overall);
  return res;
}

return { SUM_RULES, FAIR_RULES, workRules, turnNote, readTurn, stuck, needsLook, checkPrompt, readCheck, settle, proofPrompt, patchScore, DOUBT };
})();
