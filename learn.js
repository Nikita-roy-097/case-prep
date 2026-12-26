// Lessons for CaseKraft.
// Original lesson text written for this site. Ideas that come from MBA consulting club casebooks
// are credited inline, e.g. (IIM A); no casebook text is reproduced.
// Each lesson’s html is trusted, hand-written markup. <div class="cases"></div> marks where a "practise this" box goes.
window.LEARN = [];

/* ------------------------------------------------------------------ */
LEARN.push({
  id: "start", title: "Start here", blurb: "How CaseKraft works, a 14-day plan and how to use casebooks",
  lessons: [
    { id: "how-to-use", title: "How CaseKraft works", min: 3, html: `
<p class="lead">Learn one idea, use it in a case, look at what went wrong, repeat. Everything here is built around that loop.</p>
<ol class="steps">
<li><b><a href="#learn">Learn.</a></b> Short lessons on running a case, business basics, every case type, guesstimates, maths and industries. Most end with a two-question check.</li>
<li><b><a href="#practice">Practice.</a></b> Play a written case: it stops at each of your turns, you answer, then you compare with a strong answer. Or do a live interview: you get a new case, talk to the interviewer out loud, and it pushes back. Four short drills train one skill at a time: maths, guesstimates, structures and charts.</li>
<li><b>The end of an interview.</b> Nothing jumps away from you. You’ll see “End of interview”, with the whole conversation still on screen. Open your scorecard and detailed result when you’re ready, or read the recap first.</li>
<li><b>Recap.</b> Every finished interview has one: each question, your answer, and a coach’s comment or a strong answer to compare with.</li>
<li><b><a href="#casebooks">Casebooks.</a></b> Where to find the casebooks of top schools around the world, and a <a href="#find-a-case">case finder</a> for 12 Indian ones, by type, sector, level and firm.</li>
<li><b><a href="#progress">Progress.</a></b> You versus you. Every session is a match against your last one, skill by skill, with your strong and weak spots and the score to beat next.</li>
</ol>
<div class="tip"><b>Got a doubt?</b> Press “Ask a doubt” at the bottom right of any page. It knows which page you’re on, and the whole conversation stays there, so you can ask a follow-up. You can also select a sentence and press “Ask about this”.</div>
<h3>The seven skills you are scored on</h3>
<table class="t"><tr><th>Skill</th><th>What it means</th></tr>
<tr><td>Clarifying</td><td>Recap the problem; ask about the objective, business model and scope.</td></tr>
<tr><td>Structuring</td><td>A tailored, MECE issue tree, prioritised with a hypothesis.</td></tr>
<tr><td>Analysis</td><td>The right data requests, comparisons and drill-down to a root cause.</td></tr>
<tr><td>Maths</td><td>Set up the equation, calculate correctly, keep units, sanity-check.</td></tr>
<tr><td>Insight</td><td>Business judgement and specific, creative ideas.</td></tr>
<tr><td>Synthesis</td><td>Answer first, with reasons, risks and next steps.</td></tr>
<tr><td>Communication</td><td>Signposted, concise, calm and coachable.</td></tr></table>` },
    { id: "plan", title: "A 14-day plan", min: 2, html: `
<p class="lead">About 60 to 90 minutes a day. Do the lessons first, then the practice. Swap days if you need to, but practise every day: case skill comes from repetition with feedback.</p>
<div class="planbox"></div>
<div class="tip"><b>Less than two weeks?</b> Do days 1, 2, 4, 5 and 11, and one live interview a day.</div>` },
    { id: "casebook-use", title: "Getting the most from a casebook", min: 3, html: `
<p class="lead">Casebooks are for solving, not for reading. Once you’ve read a case like a story, you can’t practise with it any more.</p>
<h3>Solve it alone in five steps</h3>
<ol class="steps">
<li><b>Read only the prompt</b> and cover the rest. Write your recap, your questions and your structure on one sheet.</li>
<li><b>Uncover one part at a time</b>, and only after you’ve tried it yourself.</li>
<li><b>Compare structures, not answers.</b> What did theirs have that yours missed? What was better in yours?</li>
<li><b>Write one line in a log:</b> the type of case, what cracked it, and your mistake.</li>
<li><b>Come back a week later</b> and solve it from memory in ten minutes.</li>
</ol>
<h3>Which book for what</h3>
<ul class="bul">
<li><b>Indian club casebooks</b> (IIM Ahmedabad, IIM Calcutta, FMS, ISB and others) are the best source of guesstimates in rupees, Indian settings and accounts of real interviews.</li>
<li><b>US and European casebooks</b> usually have more charts, longer maths and more interviewer-led cases.</li>
<li><b>Old books are fine.</b> Prices age. Structures don’t.</li>
</ul>
<h3>Watch out for</h3>
<ul class="bul">
<li>Transcripts where the candidate never slips. They’ve been tidied up, and your interview will be messier.</li>
<li>Structures that nobody would say out loud. Put them in your own words.</li>
<li>Doing only your favourite type. Pick a type and a level in the <a href="#find-a-case">case finder</a> instead.</li>
</ul>
<p>The <a href="#casebooks">Casebooks</a> page shows where to find each book.</p>` }
  ]
});

/* ------------------------------------------------------------------ */
LEARN.push({
  id: "playbook", title: "Interview playbook", blurb: "What is scored and how to run a case end to end",
  lessons: [
    { id: "scoring", title: "What interviewers score", min: 4, topic: "fundamentals", html: `
<p class="lead">A case simulates a client problem. Interviewers rarely care whether you land on the casebook’s exact answer. They score <b>how you get there</b>: they want someone they could put in front of a client.</p>
<table class="t">
<tr><th>Skill</th><th>Great looks like</th><th>Common miss</th></tr>
<tr><td>Clarifying</td><td>Concise recap, then 2–4 sharp questions on objective, business model and scope</td><td>Jumps into a structure, or asks ten trivia questions</td></tr>
<tr><td>Structuring</td><td>Tailored MECE tree, 3–4 branches, says where to start and why</td><td>Force-fits a textbook framework; overlapping buckets</td></tr>
<tr><td>Analysis</td><td>Targeted data requests; compares against history and competitors; reaches the root cause</td><td>Collects data with no “so what”</td></tr>
<tr><td>Maths</td><td>States the equation first, keeps units, rounds sensibly, sanity-checks</td><td>Silent maths, unit slips, no check</td></tr>
<tr><td>Insight</td><td>Specific, practical ideas tied to the facts; spots implications</td><td>Generic ideas such as “increase marketing”</td></tr>
<tr><td>Synthesis</td><td>Answer first, 2–3 reasons with numbers, risks, next steps</td><td>Retells the case in order</td></tr>
<tr><td>Communication</td><td>Signposts, concise, calm, takes hints</td><td>Rambles; gets defensive under pushback</td></tr>
</table>
<h3>How a 1–5 score reads (IIM A’s illustrative scale for the opening)</h3>
<ol class="scale">
<li>Does not clarify the problem statement; no recap.</li>
<li>Clarifies in too much detail; does not prioritise what matters.</li>
<li>Recaps without structure; asks for detailed data too early.</li>
<li>Recaps and covers the key points, but does not show a full grasp of the client.</li>
<li>Concise, structured recap plus a couple of relevant clarifying questions.</li>
</ol>
<div class="tip"><b>What a pass usually needs:</b> solid structuring, analysis and synthesis, no major maths errors, and clear communication. A small slip can be recovered; a messy structure or wrong maths with no check usually cannot.</div>` },
    { id: "flow", title: "The 4-step flow: clarify, structure, analyse, conclude", min: 6, topic: "fundamentals", html: `
<p class="lead">Every casebook teaches the same spine: <b>understand the problem, structure it, analyse the data, conclude with recommendations</b>. Here is what to do and say at each step in a 20–30 minute case.</p>
<ol class="steps">
<li><b>Clarify (2–3 min).</b> Paraphrase the prompt. Confirm the objective (which metric, how much, by when). Understand the business: what it sells, to whom, where, and how it makes money. Check whether the problem is client-specific or industry-wide. Keep it to 3–5 questions.</li>
<li><b>Structure (1–2 min).</b> Ask for a minute. Build a tailored, MECE issue tree. Present it top-down: “I’d look at three areas…”. Say which branch you would test first and why. That is your hypothesis.</li>
<li><b>Analyse (10–15 min).</b> Go branch by branch. Ask for specific data. For every number, compare it with the past and with competitors, then say what it means. Drill down until you find a root cause you can act on. Do maths out loud. Summarise when you move between branches.</li>
<li><b>Conclude (1 min).</b> Recommendation first, then 2–3 reasons with numbers, key risks and next steps.</li>
</ol>
<div class="say"><b>Say it like this: the opening</b><p>“Just to make sure I’ve understood: our client, a low-cost European airline, has been burning cash for two to three years, and we need to find out why and fix it. Is the goal to get back to break-even, and is there a timeline? And is this happening only to us, or to our competitors too?”</p></div>
<div class="say"><b>Say it like this: the structure</b><p>“I’ll look at this in three parts: first, whether revenue has fallen, by price, number of flights and occupancy; second, whether costs have risen, fixed and variable; and third, anything external such as competition or regulation. Since competitors aren’t affected, I suspect something specific to us, so I’ll start with revenue.”</p></div>
<h3>The A4 sheet</h3>
<p>The IIM A casebook recommends an A4 sheet you could hand to the interviewer. Put the problem statement and objective at the top, the structure on the left, data and calculations on the right, and insights and the recommendation at the bottom. Keep it clean enough to read at a glance. Keep a real sheet next to you in the live interviews here, and fill it the same way.</p>` },
    { id: "clarify", title: "Clarifying questions that matter", min: 4, topic: "fundamentals", html: `
<p class="lead">Mistakes made here are the hardest to recover from later in the interview, a point the IIM A casebook stresses. Clarifying questions remove ambiguity, show business sense and pin down the objective. Interviewers also hold back information on purpose, to see whether you extract it.</p>
<h3>Question bank</h3>
<table class="t">
<tr><th>Area</th><th>Ask</th></tr>
<tr><td>Objective</td><td>Which metric (profit, margin, share, revenue)? Target size and timeframe? Any constraints?</td></tr>
<tr><td>Business model</td><td>What do we sell, to whom, where, through which channels? How do we make money?</td></tr>
<tr><td>Scope</td><td>Which products, segments or geographies are in scope?</td></tr>
<tr><td>Problem history</td><td>Since when? Sudden or gradual? How big is the drop?</td></tr>
<tr><td>Market</td><td>Are competitors seeing the same thing? Has anything changed in the industry?</td></tr>
<tr><td>Recent changes</td><td>New product, price change, plant, acquisition, management or channel?</td></tr>
</table>
<div class="tip"><b>Good versus weak.</b> Weak: “What is the company’s revenue?” This is a data dump, asked too early. Good: “Has the decline been gradual or sudden, and are competitors seeing it too?” It narrows the problem.</div>
<ul class="bul">
<li>Do not assume facts. If you must, state the assumption and get it validated.</li>
<li>Every word in the prompt matters. “Low-cost”, “Europe” and “past 2–3 years” are all clues.</li>
<li>If the interviewer says “assume whatever you like”, make a sensible assumption, say it, and move on.</li>
</ul>` },
    { id: "mece", title: "MECE structures and issue trees", min: 6, topic: "fundamentals", html: `
<p class="lead"><b>MECE</b> means mutually exclusive (no overlaps) and collectively exhaustive (no gaps). An issue tree splits the problem into MECE branches, two to four per level, each of which data can test.</p>
<h3>Six reliable ways to split a problem</h3>
<table class="t">
<tr><th>Split by</th><th>Example</th></tr>
<tr><td>Formula</td><td>Profit = Revenue − Cost; Revenue = Price × Volume; Volume = Market size × Share</td></tr>
<tr><td>Process or value chain</td><td>R&amp;D → procurement → manufacturing → logistics → sales → after-sales</td></tr>
<tr><td>Customer journey</td><td>Need → awareness → access → affordability → purchase → experience → repeat</td></tr>
<tr><td>Stakeholders</td><td>Customers, company, competitors, suppliers, regulator, employees</td></tr>
<tr><td>Internal vs external</td><td>Things the company controls versus the market (use PESTEL for external)</td></tr>
<tr><td>Segments</td><td>Product line, customer type, geography, channel; or demand versus supply</td></tr>
</table>
<div class="tree"><ul><li>Why is the stadium kiosk losing money?<ul>
<li>Revenue<ul><li>Footfall at the stadium × share who visit the kiosk</li><li>Items per visitor × price</li></ul></li>
<li>Cost<ul><li>Fixed: kiosk rent, staff, equipment</li><li>Variable: product cost, wastage, logistics</li></ul></li>
<li>External<ul><li>Fewer events, competing outlets, regulation</li></ul></li></ul></li></ul></div>
<h3>Check your tree</h3>
<ul class="bul"><li>Does any item fit in two branches? Then it is not mutually exclusive.</li>
<li>Could the answer sit outside every branch? Then it is not exhaustive.</li>
<li>Are siblings at the same level of detail?</li>
<li>Can each branch be confirmed or ruled out with data?</li></ul>
<div class="tip"><b>80/20.</b> Most of the problem usually sits in a few branches. Prioritise them out loud: “The biggest cost here is fuel, so I’ll start there.”</div>
<div class="warn"><b>Don’t name-drop frameworks.</b> The casebooks repeat this. Say “I’d look at the market, our capabilities and the economics”, not “I’ll use the market entry framework”. Tailor every bucket to the case.</div>` },
    { id: "analysis", title: "Driving the analysis", min: 6, topic: "fundamentals", html: `
<p class="lead">Good analysis is <b>hypothesis-driven</b>: guess where the answer is, ask for the data that tests the guess, update, repeat.</p>
<h3>Two questions for every data point (IIM A)</h3>
<ol class="steps"><li>How did this number look for us earlier? That is the trend.</li><li>How does it look for competitors? That is the benchmark.</li></ol>
<h3>The loop</h3>
<ul class="bul">
<li><b>Ask specifically.</b> “Do we have occupancy for direct and connecting flights over the last three years?”</li>
<li><b>Segment to isolate.</b> By product, region, channel and customer type. Problems usually hide in one segment.</li>
<li><b>Say the “so what”.</b> After each data point: “So the drop is entirely volume, not price.”</li>
<li><b>Drill down.</b> Keep asking why until you reach a cause you can act on: occupancy fell, because travellers find our airport hard to reach, because taxis don’t serve it.</li>
<li><b>Check in at forks.</b> “Shall I look at the reasons for low occupancy, or first rule out costs?”</li>
</ul>
<h3>Exhibits and data</h3>
<ol class="steps"><li>Read the title, units and axes.</li><li>Find the biggest change or outlier.</li><li>Quantify it: by how much, and what share of the gap?</li><li>Connect it to the objective: the so-what.</li></ol>
<h3>When you’re stuck</h3>
<p>Summarise what you know, go back to your tree, and ask which branch to explore or whether there is data on X. Interviewers usually drop hints, so listen for them and use them gracefully.</p>` },
    { id: "synthesis", title: "Synthesis and recommendations", min: 5, topic: "fundamentals", html: `
<p class="lead">End the way a partner would brief a CEO in an elevator: <b>answer first</b>, then why, then what could go wrong and what to do next.</p>
<div class="say"><b>Template</b><p>“I recommend [action]. Three reasons: [1, with a number], [2], [3]. The main risks are [risk] and [risk], which we can reduce by [mitigation]. As next steps, I’d [step 1] and [step 2].”</p></div>
<div class="say"><b>Example from the casebooks: the low-cost airline</b><p>“Our client is burning cash because occupancy fell after it moved to its own airports on the city outskirts, which taxis rarely serve: taxi share of airport trips dropped from 50% to 10%. I recommend fixing access: run a shuttle, partner with cab aggregators and give drivers incentives, and bundle ground transport into the fare. The risk is the shuttle’s cost, so I’d pilot it at one airport and track load factor.”</p></div>
<h3>Brainstorming recommendations</h3>
<p>Bucket ideas so they are MECE and complete:</p>
<ul class="bul"><li>Short term vs long term (quick wins, then structural fixes)</li><li>Revenue levers vs cost levers</li><li>Internal (we control) vs external (partners, regulators)</li><li>Each idea carries its impact, cost and risk</li></ul>
<div class="warn"><b>Two classic misses from IIM A’s key learnings:</b> don’t simply undo a decision the client has taken unless the evidence supports it, and do take the extra step of exploring the client’s strategy (for example, is owning airports viable long term?). Interviewers give extra credit for going that extra step.</div>` },
    { id: "dos", title: "Interview-day do’s and don’ts", min: 3, topic: "fundamentals", html: `
<div class="two"><div><h3>Do</h3><ul class="bul">
<li>Build rapport: a warm opener, active listening.</li>
<li>Take notes, then ask for 30–60 seconds to structure.</li>
<li>Think aloud and signpost: “First… second…”.</li>
<li>Stay confident when stuck. Interviewers drop hints, so take them.</li>
<li>Steer towards your strengths with relevant examples, without overdoing it.</li>
<li>Close every case with a crisp recommendation, and end with a smile.</li></ul></div>
<div><h3>Don’t</h3><ul class="bul">
<li>Interrupt the interviewer: you’ll miss information.</li>
<li>Assume facts that weren’t given.</li>
<li>Force-fit or name-drop frameworks.</li>
<li>Go silent for long stretches or do hidden maths.</li>
<li>Argue defensively when challenged. Re-examine, then defend or adjust.</li>
<li>Give generic recommendations with no numbers or owners.</li></ul></div></div>` },
    { id: "formats", title: "Case formats you will meet", min: 4, topic: "fundamentals", html: `
<table class="t">
<tr><th>Format</th><th>What happens</th><th>How to play it</th></tr>
<tr><td>Candidate-led (typical of Bain and BCG)</td><td>You drive; the interviewer answers and nudges</td><td>Own the roadmap, summarise often, ask for data proactively</td></tr>
<tr><td>Interviewer-led (typical of McKinsey)</td><td>A set of questions: structure, brainstorm, exhibit, maths, recommendation</td><td>Answer each question crisply and completely. Each is scored on its own.</td></tr>
<tr><td>Partner case</td><td>Conversational, big-picture business judgement</td><td>Hypothesis-led, practical, opinionated with reasons</td></tr>
<tr><td>Guesstimate</td><td>Standalone, or inside a case (market size)</td><td>Clarify, structure, maths, sanity check</td></tr>
<tr><td>Data-heavy</td><td>Exhibits or slides with lots of numbers (IIM A data-intensive cases, LEK decks)</td><td>Skim for the story; quantify only what matters</td></tr>
<tr><td>Unconventional</td><td>Public policy, sports, social sector, personal problems</td><td>Define the objective, find a formula or process, stay MECE</td></tr>
</table>
<div class="tip"><b>Buddy cases</b> are cases seniors give juniors in practice. Many cases in club casebooks are labelled “buddy” or “partner”.</div>` },
    { id: "partner", title: "Practising with a partner", min: 4, html: `
<p class="lead">Swap roles every time. Giving a case teaches you almost as much as solving one, because you hear what an interviewer hears.</p>
<h3>Before you start</h3>
<ul class="bul">
<li><b>The giver reads the whole case twice</b>, solution included, and marks what to share only when asked.</li>
<li><b>The solver names one thing to work on</b>, such as “my structures sound generic”. The giver watches for it.</li>
<li><b>Set a clock:</b> 25 minutes for the case, 10 for feedback.</li>
</ul>
<h3>If you are giving the case</h3>
<table class="t"><tr><th>Moment</th><th>What to do</th></tr>
<tr><td>Opening</td><td>Read the prompt once, at normal speed, with no hints.</td></tr>
<tr><td>Questions</td><td>Answer only what was asked. If it isn’t in the case, say it doesn’t matter here, or make up something that fits.</td></tr>
<tr><td>Silence</td><td>Wait ten seconds before you help.</td></tr>
<tr><td>A wrong number</td><td>Say “could you check that?” and nothing about where the slip is.</td></tr>
<tr><td>Lost for two turns</td><td>Give one small nudge, and write it down as a hint.</td></tr>
<tr><td>Time’s up</td><td>Ask for a recommendation, even if the case isn’t finished.</td></tr></table>
<h3>Feedback that helps</h3>
<ol class="steps">
<li>The solver goes first: what went well, what didn’t.</li>
<li>The giver names <b>one strength and two fixes</b>, each tied to a moment: “When I gave you the cost table, you read out every row.”</li>
<li>Redo the weakest two minutes on the spot. Most of the learning happens here.</li>
</ol>
<div class="tip"><b>How often?</b> Three partner cases a week beat ten in the last weekend. Change partners now and then, because you get used to one person’s hints.</div>` },
    { id: "fit", title: "Personal fit questions", min: 6, html: `
<p class="lead">Most consulting interviews also spend time on you. A strong case can’t save a vague answer to “Why consulting?”</p>
<h3>Four questions to prepare</h3>
<table class="t"><tr><th>Question</th><th>What they want to hear</th><th>Common miss</th></tr>
<tr><td>Tell me about yourself</td><td>Two minutes: where you are now, two or three things that led you here, and why this job</td><td>Reading out the CV</td></tr>
<tr><td>Why consulting, and why us?</td><td>A reason from your own experience, and something true of this firm, such as people you’ve met or work you’ve read about</td><td>“I like solving problems”, and nothing else</td></tr>
<tr><td>A time you led, disagreed or failed</td><td>One real story: what you did, and what changed</td><td>“We did this, we did that”</td></tr>
<tr><td>Any questions for us?</td><td>Something you can’t find on the website</td><td>“No”</td></tr></table>
<h3>Build a story in four parts</h3>
<ol class="steps">
<li><b>The situation,</b> in 15 seconds.</li>
<li><b>What made it hard.</b></li>
<li><b>What you did, and why.</b> This is the longest part.</li>
<li><b>The result,</b> with a number if you have one, and what you’d do differently.</li>
</ol>
<div class="say"><b>Say it like this</b><p>“Three weeks before our college fest, the main sponsor pulled out. I was running sponsorship with two juniors. Instead of chasing one big cheque, I split the gap into ten small packages, and we called forty local businesses in four days. We raised 80% of the target and cut the rest from the stage budget. Next time I’d line up a back-up sponsor in the first month.”</p></div>
<h3>Six stories cover most questions</h3>
<p>Leading a team, persuading someone who disagreed, a failure, a tight deadline, a difficult colleague, and something you started. Each one can answer several questions.</p>
<ul class="bul">
<li>Say “I” for what you did and “we” for what the team did.</li>
<li>Keep it true. Interviewers dig three or four questions deep.</li>
<li>Practise out loud, but not word for word. A memorised answer sounds like one.</li>
<li>Stop after about two minutes and let them ask.</li>
</ul>
<div class="tip"><b>McKinsey goes deepest here.</b> Its personal experience interview can spend ten minutes on one story, so know the details: who said what, and what you were thinking.</div>` }
  ]
});

/* ------------------------------------------------------------------ */
LEARN.push({
  id: "toolkit", title: "Business and finance toolkit", blurb: "The numbers and terms every case assumes",
  lessons: [
    { id: "pnl", title: "P&L and profit maths", min: 5, topic: "profitability", html: `
<div class="formula">Profit = Revenue − Cost&nbsp;&nbsp;·&nbsp;&nbsp;Revenue = Σ Price × Quantity&nbsp;&nbsp;·&nbsp;&nbsp;Cost = Fixed + Variable (unit cost × quantity)</div>
<ul class="bul">
<li><b>Profit vs profitability.</b> Profit is revenue minus cost. Profitability is profit as a share of sales (margin). A firm can grow profit while profitability falls.</li>
<li><b>Contribution per unit</b> = price − variable cost per unit. Contribution margin % = contribution ÷ price.</li>
<li><b>The P&amp;L cascade:</b> revenue → COGS → gross profit → operating expenses (SG&amp;A, R&amp;D) → EBITDA → depreciation and amortisation → EBIT → interest → tax → PAT (net profit).</li>
<li><b>Operating leverage.</b> High-fixed-cost businesses such as airlines, telecom, hotels and steel are very sensitive to volume and utilisation.</li></ul>
<div class="say"><b>Worked example</b><p>A stadium kiosk sells 1,000 drinks a month at ₹100. Variable cost is ₹40 a drink and fixed cost ₹30,000 a month. Contribution is ₹60 × 1,000 = ₹60,000, so profit = ₹60,000 − ₹30,000 = ₹30,000 a month. Break-even is ₹30,000 ÷ ₹60 = 500 drinks.</p></div>
<h3>When price and volume both change</h3>
<p>A shop sold 1,000 shirts at a margin of ₹40 each. It cut the price by ₹10 and sold 1,200. Profit went from ₹40,000 to ₹36,000, so it fell by ₹4,000. There are two right ways to split that fall:</p>
<ul class="bul">
<li><b>Price cut on the old volume, extra shirts at the new margin.</b> ₹10 × 1,000 is ₹10,000 lost. 200 × ₹30 is ₹6,000 gained. Together, ₹4,000 down.</li>
<li><b>Price cut on the new volume, extra shirts at the old margin.</b> ₹10 × 1,200 is ₹12,000 lost. 200 × ₹40 is ₹8,000 gained. Together, ₹4,000 down.</li></ul>
<div class="tip">Pick one way and stay with it. If you mix them, ₹12,000 lost and ₹6,000 gained makes ₹6,000, which isn’t the fall. Say which volume you used, so that your interviewer can follow.</div>` },
    { id: "invest", title: "Break-even, payback, ROI, ROCE and NPV", min: 6, topic: "fundamentals", html: `
<table class="t">
<tr><th>Tool</th><th>Formula</th><th>Use it for</th></tr>
<tr><td>Break-even volume</td><td>Fixed costs ÷ contribution per unit</td><td>Launches, entry, pricing floors</td></tr>
<tr><td>Payback period</td><td>Investment ÷ annual cash flow</td><td>Quick go/no-go on an investment</td></tr>
<tr><td>ROI</td><td>Gain ÷ investment</td><td>Comparing options</td></tr>
<tr><td>ROCE</td><td>EBIT ÷ capital employed</td><td>Capital-heavy businesses (see IIM A’s textile retail case)</td></tr>
<tr><td>NPV</td><td>Σ cash flow<sub>t</sub> ÷ (1+r)<sup>t</sup> − investment</td><td>Investment decisions</td></tr>
<tr><td>Perpetuity</td><td>Cash flow ÷ r (growing: CF ÷ (r − g))</td><td>Valuing stable cash flows</td></tr>
<tr><td>IRR</td><td>The discount rate at which NPV = 0</td><td>PE and project returns</td></tr></table>
<div class="say"><b>Worked example</b><p>A machine costs ₹10 Cr and saves ₹2.5 Cr a year for 10 years. Payback = 4 years. At a 10% discount rate the 10-year annuity factor is about 6.1, so PV ≈ ₹15.4 Cr and NPV ≈ +₹5.4 Cr. Invest.</p></div>
<div class="tip">Annuity factors worth remembering at 10%: 5 years ≈ 3.8; 10 years ≈ 6.1; forever = 10.</div>` },
    { id: "metrics", title: "Customer and growth metrics", min: 5, topic: "growth", html: `
<ul class="bul">
<li><b>Market size</b> = customers × purchase frequency × price. <b>Market share</b> = our sales ÷ market sales. Relative share = ours ÷ the largest competitor’s.</li>
<li><b>Penetration</b> = users ÷ target population. <b>Replacement demand</b> = installed base ÷ product life.</li>
<li><b>CAGR</b> = (end ÷ start)<sup>1/years</sup> − 1. The rule of 72: years to double ≈ 72 ÷ growth %.</li>
<li><b>Unit economics.</b> ARPU (revenue per user), AOV (average order value), CAC (acquisition cost per customer), churn, and LTV ≈ ARPU × gross margin ÷ churn rate. Healthy businesses aim for LTV/CAC above 3.</li>
<li><b>Marketplaces:</b> GMV × take rate = net revenue. Watch contribution per order after delivery, discounts and payment costs.</li>
<li><b>Loyalty:</b> repeat rate, retention cohorts, NPS (% promoters − % detractors).</li></ul>` },
    { id: "opmetrics", title: "Revenue drivers and KPIs by business model", min: 5, topic: "fundamentals", html: `
<table class="t">
<tr><th>Business</th><th>Revenue driver</th><th>KPIs to ask for</th></tr>
<tr><td>Airline</td><td>Seats × load factor × yield + ancillaries + cargo</td><td>RASK, CASK, load factor, fuel share of cost, turnaround time</td></tr>
<tr><td>Hotel</td><td>Rooms × occupancy × ADR, plus F&amp;B</td><td>RevPAR, occupancy, ADR</td></tr>
<tr><td>Retail</td><td>Footfall × conversion × basket size</td><td>Same-store growth, sales per sq ft, inventory turns</td></tr>
<tr><td>Manufacturing</td><td>Capacity × utilisation × price</td><td>Cost per unit, yield, OEE, utilisation</td></tr>
<tr><td>Bank</td><td>Loans × NIM + fees</td><td>NIM, CASA ratio, cost-to-income, NPAs</td></tr>
<tr><td>Insurer</td><td>Premiums + investment income</td><td>Claims ratio, combined ratio, persistency</td></tr>
<tr><td>Telecom</td><td>Subscribers × ARPU</td><td>Churn, data per user, network capex</td></tr>
<tr><td>SaaS</td><td>ARR</td><td>Net revenue retention, churn, CAC payback</td></tr>
<tr><td>Food delivery / e-commerce</td><td>Orders × AOV × take rate</td><td>CAC, repeat rate, contribution per order</td></tr>
<tr><td>Power plant</td><td>Capacity × PLF × tariff</td><td>PLF, fuel cost, T&amp;D losses</td></tr>
</table>` },
    { id: "econ", title: "Economics essentials", min: 5, topic: "pricing", html: `
<ul class="bul">
<li><b>Price elasticity</b> e = %ΔQuantity ÷ %ΔPrice. If |e| &gt; 1 (elastic), a price cut raises revenue. If |e| &lt; 1 (inelastic), a price rise raises revenue. Elasticity is higher when substitutes exist, the product is discretionary, it takes a big share of wallet, or buyers have time to switch.</li>
<li><b>Market structures</b> (FMS), from most to least competitive: perfect competition → monopolistic competition → oligopoly → monopoly. Pricing power rises along that line.</li>
<li><b>Price discrimination.</b> First degree: each customer pays their maximum. Second degree: volume or bulk discounts. Third degree: different prices for different groups, such as students or regions.</li>
<li><b>Economies of scale</b> (cost per unit falls with volume) vs <b>economies of scope</b> (shared costs across products).</li>
<li><b>Substitutes and complements</b> shift demand. <b>Network effects</b> and <b>switching costs</b> create stickiness.</li></ul>` },
    { id: "valuation", title: "Valuation and deal basics", min: 5, topic: "ma", html: `
<ul class="bul">
<li><b>Enterprise value</b> = equity value + debt − cash. Use EV/EBITDA and EV/Sales for businesses and P/E for equity.</li>
<li><b>Ways to value:</b> trading comparables, precedent transactions, DCF (forecast free cash flow, discount at WACC, add a terminal value), and for start-ups, cost-to-duplicate or venture method (IIM C’s VC case).</li>
<li><b>Synergies.</b> Revenue (cross-sell, pricing, distribution reach) and cost (procurement, overheads, plant footprint). Subtract one-off integration costs. Revenue synergies are less certain.</li>
<li><b>PE returns.</b> MOIC (money back ÷ money in) and IRR. Value comes from revenue growth, margin expansion, multiple expansion and leverage. Exits: IPO, strategic sale, secondary sale.</li></ul>
<div class="say"><b>Quick check</b><p>A PE fund buys at ₹500 Cr and sells after 5 years at ₹1,000 Cr. MOIC is 2.0×, IRR ≈ 15% (2× in 5 years). Below a typical 20–25% hurdle, so they would want more growth or a lower entry price.</p></div>` }
  ]
});

/* ------------------------------------------------------------------ */
LEARN.push({
  id: "frameworks", title: "Frameworks library", blurb: "Classic lenses and when each one helps",
  lessons: [
    { id: "fw-3c", title: "3C / 4C and 3CP: the business situation", min: 4, topic: "market-entry", html: `
<div class="tree"><ul><li>Business situation<ul>
<li>Company: products, capabilities, cost position, finances, brand</li>
<li>Customers: segments, needs, behaviour, willingness to pay</li>
<li>Competitors: shares, strategies, costs, likely reaction</li>
<li>Context or collaborators: suppliers, distributors, regulation, trends</li></ul></li></ul></div>
<p><b>3CP</b> adds <b>Product</b> (IIM A’s tip for unconventional cases). Use it for open strategy questions, market entry and growth, and for a quick scan when no other framework fits.</p>
<div class="warn">Keep it MECE. Customer and product questions overlap easily, so decide where each item lives.</div>` },
    { id: "fw-4p", title: "4P / 7P marketing mix", min: 3, topic: "npl", html: `
<table class="t"><tr><th>P</th><th>Questions</th></tr>
<tr><td>Product</td><td>Features, quality, range or SKUs, packaging, differentiation</td></tr>
<tr><td>Price</td><td>Level against competitors, discounts, channel margins, perceived value</td></tr>
<tr><td>Place</td><td>Channels, reach, availability, shelf space, online/offline</td></tr>
<tr><td>Promotion</td><td>Awareness, message, media mix, trade promotions</td></tr>
<tr><td>People, Process, Physical evidence (services)</td><td>Staff quality, service process, ambience and touchpoints</td></tr></table>
<p>Use it to diagnose a sales decline from the demand side, to design a launch or go-to-market plan, or to compare against a competitor that is winning.</p>` },
    { id: "fw-porter", title: "Porter’s five forces and barriers to entry", min: 4, topic: "market-entry", html: `
<div class="tree"><ul><li>Industry attractiveness<ul>
<li>Rivalry: number and size of players, growth, differentiation, fixed costs</li>
<li>Threat of new entrants: barriers (below)</li>
<li>Threat of substitutes: alternatives and switching cost</li>
<li>Supplier power: concentration, uniqueness of inputs</li>
<li>Buyer power: concentration, price sensitivity, switching cost</li></ul></li></ul></div>
<h3>Barriers to entry</h3>
<p>Economies of scale · capital needs · licences and regulation · brand loyalty · access to distribution · switching costs · patents and IP · expected retaliation from incumbents.</p>
<p>Use it to judge whether a market is worth entering, whether a target is attractive (M&amp;A), or why margins are squeezed.</p>` },
    { id: "fw-pestel", title: "PESTEL for external causes", min: 3, topic: "unconventional", html: `
<table class="t"><tr><th>Lens</th><th>Examples</th></tr>
<tr><td>Political</td><td>Government policy, subsidies, stability, trade rules</td></tr>
<tr><td>Economic</td><td>Growth, inflation, interest rates, currency, commodity prices</td></tr>
<tr><td>Social</td><td>Demographics, preferences, health awareness</td></tr>
<tr><td>Technological</td><td>Disruption, digital adoption, automation</td></tr>
<tr><td>Environmental</td><td>Climate, pollution norms, ESG pressure</td></tr>
<tr><td>Legal</td><td>Licensing, labour law, price controls, data rules</td></tr></table>
<p>A handy split from the IIM A casebook: a problem is caused either by something inside the company’s control or by something outside it, and PESTEL is the checklist for the outside causes. It is best for entering new countries and for spotting industry-wide shocks.</p>` },
    { id: "fw-valuechain", title: "Value chain and process mapping", min: 5, topic: "profitability", html: `
<p class="lead">Lay out every step from raw material to after-sales, then hunt for the step where cost, delay or failure sits.</p>
<div class="chain"><span>Demand planning</span><span>Procurement</span><span>Inbound logistics</span><span>Manufacturing</span><span>Storage</span><span>Outbound logistics</span><span>Sales and distribution</span><span>After-sales</span></div>
<p>Questions per stage (FMS cheat sheet): forecast accuracy · input prices, suppliers and contracts · transport modes and network · machine efficiency, automation, overheads · capacity and SKUs · inventory · channels and penetration · service quality and frequency.</p>
<h3>Industry versions</h3>
<ul class="bul"><li><b>FMCG:</b> regulation → production → distribution network → customer acquisition (4Ps)</li>
<li><b>Tech start-up:</b> regulation → tech platform → customer acquisition → merchant or supply acquisition</li>
<li><b>Airline:</b> booking → reaching the airport → airport processes → flight → baggage → loyalty</li></ul>
<h3>Bottlenecks</h3>
<p>In a process, output is limited by the slowest step. Dental clinic example (FMS): X-ray 2 min, develop 4 min, cleaning 24 min, exam 5 min, dentist 8 min. Cleaning is the bottleneck, so add cleaning capacity first.</p>` },
    { id: "fw-journey", title: "Customer journey and the 4 A’s", min: 4, topic: "profitability", html: `
<div class="chain"><span>Need</span><span>Awareness</span><span>Accessibility</span><span>Affordability</span><span>Pre-purchase</span><span>Purchase</span><span>Post-purchase</span></div>
<p>When volume or adoption falls, walk the journey and find where customers drop off. The <b>4 A’s</b> are a compact version: Awareness, Availability, Affordability, Acceptability.</p>
<div class="say"><b>From the casebooks</b><p>IIM A’s low-cost airline: occupancy fell. Walking the journey (booking → reaching the airport → …) showed that reaching the new outskirts airport had become harder. Taxis dropped from 50% of trips to 10%, because cabs got no return fares.</p></div>
<p>Use it for revenue decline, low uptake of a product or a public programme (for example vaccination), falling NPS, and app funnel drop-offs.</p>
<div class="cases"></div>` },
    { id: "fw-matrices", title: "BCG and Ansoff matrices", min: 4, topic: "growth", html: `
<div class="two"><div><h3>BCG growth-share</h3><table class="t"><tr><th></th><th>High share</th><th>Low share</th></tr>
<tr><th>High growth</th><td>Star: invest</td><td>Question mark: invest or exit</td></tr>
<tr><th>Low growth</th><td>Cash cow: harvest</td><td>Dog: divest</td></tr></table></div>
<div><h3>Ansoff</h3><table class="t"><tr><th></th><th>Existing products</th><th>New products</th></tr>
<tr><th>Existing markets</th><td>Market penetration</td><td>Product development</td></tr>
<tr><th>New markets</th><td>Market development</td><td>Diversification</td></tr></table></div></div>
<p>Risk rises from penetration to diversification. Coca-Cola (FMS example): more servings per person is penetration; new countries is market development; new flavours and drinks is product development; non-beverage ventures would be diversification.</p>` },
    { id: "fw-org", title: "Organisation and operations frameworks", min: 4, topic: "unconventional", html: `
<ul class="bul">
<li><b>McKinsey 7S:</b> strategy, structure, systems, shared values, style, staff, skills. Use it for transformations, post-merger integration and culture issues.</li>
<li><b>Balanced scorecard:</b> financial, customer, internal process, learning and growth. Use it to design KPIs and incentives.</li>
<li><b>People-Process-Technology</b> (ISB): a simple MECE way to split operational and digital problems.</li>
<li><b>Make vs buy; build, buy or partner:</b> capability, cost, speed, control, risk.</li>
<li><b>Fishbone (root cause):</b> people, process, machines, materials, measurement, environment.</li>
<li><b>Impact vs ease 2×2:</b> prioritise recommendations; quick wins first.</li></ul>` }
  ]
});

/* ------------------------------------------------------------------ */
LEARN.push({
  id: "casetypes", title: "Case types", blurb: "How to crack each kind of case, with practice cases",
  lessons: [
    { id: "mock-library", title: "All written cases", min: 2, html: `
<p class="lead">Full interviews, written like the transcripts in casebooks: the interviewer’s questions, a strong candidate’s answers, the exhibits and the maths, with coach’s notes on why each move works.</p>
<p>There are 15 of each type: five easy, five moderate and five challenging. Below is your next one at each level.</p>
<p><b>Play a case before you read it.</b> It stops at every one of your turns and lets you answer first. The companies are made up, and the cases were written for this site.</p>
<div class="mocklib"></div>` },
    { id: "profitability", title: "Profitability", min: 8, topic: "profitability", html: `
<p class="lead">Profits or margins have fallen, or are below target. Find the root cause and recommend fixes. The problem can sit on the revenue side, the cost side, or both.</p>
<h3>Clarify</h3>
<ul class="bul"><li>Profit or margin? How big is the drop, and since when?</li><li>What do we sell, to whom, through which channels?</li><li>Client-specific or industry-wide? (Ask about competitors.)</li><li>Any recent changes: pricing, new plant, product mix, acquisition?</li></ul>
<h3>Structure</h3>
<div class="tree"><ul><li>Profit<ul>
<li>Revenue = Σ price × volume (by product, segment, channel, region)<ul>
<li>Price: list price, discounts, mix</li>
<li>Volume = market size × market share<ul><li>Demand side: market shrinking? Walk the customer journey: need, awareness, access, affordability, experience</li><li>Supply side: capacity, stock-outs, distribution reach</li></ul></li></ul></li>
<li>Cost<ul><li>Fixed: rent, salaries, depreciation, marketing</li><li>Variable: materials, labour, logistics, commissions (or walk the value chain)</li></ul></li></ul></li></ul></div>
<h3>Drive it</h3>
<ol class="steps"><li>Quantify the drop and split it between revenue and cost.</li><li>Segment to isolate where it happens (product, region, channel).</li><li>Compare with the past and with competitors.</li><li>Find the cause: customer journey for volume, value chain for cost, PESTEL for external shocks.</li><li>Recommend levers matched to the cause, with numbers.</li></ol>
<h3>Usual suspects</h3>
<p>Price war or discounting · mix shift to low-margin products · new competitor or substitute · lost distribution · quality or service failures · input cost spike · under-used capacity · regulation.</p>
<div class="warn"><b>From IIM A’s key learnings:</b> don’t jump to costs before finishing the revenue story, and don’t list ten revenue streams. Prioritise the main one.</div>
<div class="cases"></div>` },
    { id: "cost", title: "Cost reduction", min: 6, topic: "profitability", html: `
<p class="lead">The client wants to cut costs by X% or become cost-competitive. Map every cost, find the big and out-of-line ones, and pull the right levers.</p>
<h3>Clarify</h3>
<ul class="bul"><li>Target (how much, by when) and which costs are in scope.</li><li>Constraints: no lay-offs, quality or service levels to keep.</li><li>How do we compare with competitors on cost per unit?</li></ul>
<h3>Structure</h3>
<p>Walk the value chain, or split fixed and variable. Within each stage, cost = rate × usage (price of input × quantity used).</p>
<div class="tree"><ul><li>Total cost<ul><li>Procurement: input prices, supplier terms, specifications</li><li>Inbound logistics and storage</li><li>Operations: labour productivity, yield and wastage, energy, utilisation</li><li>Outbound logistics and distribution</li><li>Sales and marketing; after-sales</li><li>Overheads: G&amp;A, IT, facilities</li></ul></li></ul></div>
<h3>Levers</h3>
<table class="t"><tr><th>Area</th><th>Levers</th></tr>
<tr><td>Procurement</td><td>Renegotiate, consolidate suppliers, cheaper specifications or materials, hedging</td></tr>
<tr><td>Operations</td><td>Automation, lean, cutting wastage and rejects, energy efficiency, better utilisation</td></tr>
<tr><td>Logistics</td><td>Route optimisation, mode shift (road to rail), network redesign, load consolidation</td></tr>
<tr><td>Product</td><td>Design-to-cost, cutting low-value SKUs</td></tr>
<tr><td>SG&amp;A</td><td>Shared services, digitisation, outsourcing, spans and layers</td></tr></table>
<div class="tip">Quantify savings and remember one-off implementation costs. Lay-offs are rarely the first or best answer.</div>
<div class="cases"></div>` },
    { id: "market-entry", title: "Market entry", min: 8, topic: "market-entry", html: `
<p class="lead">Two questions (IIM A): <b>Is it worth entering</b>, economically and strategically? And if so, <b>how</b>?</p>
<h3>Clarify</h3>
<ul class="bul"><li>Why this market? (Growth, diversification, spare capacity, following customers.)</li><li>How do they define success: profit target, payback, share, timeframe?</li><li>What do we bring? Product, brand, distribution, cost advantage.</li></ul>
<h3>Structure</h3>
<div class="tree"><ul><li>Should we enter?<ul>
<li>Market attractiveness: size, growth, profitability; competition and how incumbents will react; customer segments and needs; regulation and barriers</li>
<li>Client fit: capabilities, synergies with the core business, right to win</li>
<li>Economics: revenue = market size × achievable share × price; cost = fixed (set-up, capex) + variable; then break-even, payback, NPV against target</li>
<li>Entry mode and risks: build, acquire, JV or partnership, licensing or franchise, exports; key risks and mitigation</li></ul></li></ul></div>
<h3>Estimating market share (IIM A: three ways)</h3>
<ol class="steps"><li>Ask the interviewer, based on a 4P comparison against competitors.</li><li>Use the client’s own past launches elsewhere as an analogy.</li><li>Use competitors’ entries in similar markets.</li></ol>
<h3>Feasibility</h3>
<p>Set up the value chain for that industry (FMCG: regulation → production → distribution → customer acquisition; tech start-up: regulation → platform → customer acquisition → supply acquisition). Probe the risks in each step and suggest fixes. Interviewers give extra credit for that.</p>
<div class="tip">Most interviewers are satisfied with a reasoned go or no-go. Going further with a high-level plan for how to enter and win is what makes a case stand out.</div>
<div class="cases"></div>` },
    { id: "npl", title: "New product launch and go-to-market", min: 6, topic: "npl", html: `
<p class="lead">Align on whether the product can succeed, then find the right target, price and route to market. Watch for cannibalisation if it extends a current line.</p>
<h3>Clarify</h3>
<ul class="bul"><li>Purpose of the launch: share, new business line, profit, brand?</li><li>What is the product and how is it different? Is it already developed?</li><li>Investment available and expected payback?</li></ul>
<h3>Structure</h3>
<div class="tree"><ul><li>Should we launch, and how?<ul>
<li>Market and customer: segments, needs, size, growth, adoption barriers</li>
<li>Product and competition: value proposition against alternatives and substitutes</li>
<li>Economics: price, unit cost, investment, break-even, cannibalisation</li>
<li>Go-to-market: segmentation, targeting, positioning; channels; promotion; partnerships; launch sequencing</li>
<li>Risks and KPIs: regulation, capacity, competitor response; adoption and repeat metrics</li></ul></li></ul></div>
<div class="tip"><b>Launch pricing:</b> skim (start high, then lower) when the product is differentiated and early adopters are price-insensitive. Penetrate (start low) for scale and network effects.</div>
<div class="cases"></div>` },
    { id: "pricing", title: "Pricing", min: 7, topic: "pricing", html: `
<p class="lead">Work out how to price a product: new or existing, with or without competitors. Start with the client’s objective, because it drives the method.</p>
<h3>Clarify</h3>
<ul class="bul"><li>Objective: maximise profit, gain share, build access (for example for a drug), recover investment?</li><li>Product features and how new it is; competitors and substitutes.</li><li>Target segments; who pays; the supply chain and its margins.</li><li>Regulation (price controls), capacity, timeframe.</li></ul>
<h3>Three lenses, then triangulate</h3>
<div class="tree"><ul><li>Price<ul>
<li>Cost-based (floor): unit cost + allocated fixed cost + target margin; break-even price</li>
<li>Competitor-based: benchmark against substitutes, adjusted for differentiation</li>
<li>Value-based (ceiling): customer’s willingness to pay, the value created against the next-best alternative (savings, revenue, time)</li></ul></li></ul></div>
<p>The price lands between the cost floor and the value ceiling. Where exactly depends on the objective, elasticity, competition, channel margins and regulation. IIM A suggests sketching the supply-demand trade-off.</p>
<h3>Pricing models</h3>
<p>Skimming · penetration · tiered or versioned · bundling · subscription · freemium · usage-based · dynamic or peak · segment-based (third-degree discrimination).</p>
<div class="warn">Common misses: pricing only on cost, forgetting distributor and retailer margins between our price and the shelf price, and treating all customers as one segment.</div>
<div class="cases"></div>` },
    { id: "growth", title: "Growth strategy", min: 7, topic: "growth", html: `
<p class="lead">The company wants X% growth. Align the target, check what the existing business can deliver, then find new sources of growth and test whether they are feasible.</p>
<h3>Clarify (IIM A’s key questions)</h3>
<ul class="bul"><li>How much growth, by when, in revenue or profit?</li><li>How fast is the industry growing? Is our target above it, so we must gain share?</li><li>Do we have the capacity, or do we need to invest? Any barriers or budget limits?</li></ul>
<h3>Structure</h3>
<div class="tree"><ul><li>Growth<ul>
<li>Organic<ul><li>Existing products and markets: more customers (share, penetration), more per customer (frequency, upsell, cross-sell, bundling, price), new channels</li><li>New products or services next to the core</li><li>New segments or geographies</li></ul></li>
<li>Inorganic: acquisitions (horizontal, vertical, conglomerate), JVs, alliances, licensing</li>
<li>Feasibility: capacity, capabilities, investment, risk; prioritise by impact and ease</li></ul></li></ul></div>
<p>The Ansoff matrix gives the same map. <b>Diversification</b> cases (IIM A): first understand <i>why</i> the client wants to diversify, which capabilities carry over, the synergies, barriers and expected returns. Breadth matters more than depth.</p>
<div class="tip">Size the gap first: target revenue minus business-as-usual. Then show how each lever closes part of it. That turns a brainstorm into a plan.</div>
<div class="cases"></div>` },
    { id: "ma", title: "M&A, PE investment and due diligence", min: 8, topic: "ma", html: `
<p class="lead">Should the client buy, invest in, merge with or sell this business, and at what price? Buy-side diligence checks the target; sell-side prepares one for sale.</p>
<h3>Clarify</h3>
<ul class="bul"><li>Why the deal: growth, capabilities, synergies, defence, financial return?</li><li>Strategic buyer or PE fund? Investment horizon and return hurdle?</li><li>Asking price or valuation, financing, timeline.</li></ul>
<h3>Structure</h3>
<div class="tree"><ul><li>Should we do the deal?<ul>
<li>Strategic rationale and fit</li>
<li>Target attractiveness: the market (size, growth, profitability, competition) and the target’s position (share, customers, capabilities, financials, management)</li>
<li>Synergies: revenue (cross-sell, pricing, distribution) and cost (procurement, overheads, footprint), minus integration costs</li>
<li>Valuation and price: standalone value + synergies against the asking price; multiples, DCF, IRR for PE</li>
<li>Risks and integration: culture, systems, regulation and antitrust, key people, customer churn; exit options for PE</li></ul></li></ul></div>
<h3>Due diligence checklist</h3>
<p>Commercial (market, customers, competition) · financial (quality of earnings, cash conversion, debt) · operational · legal and regulatory · management · ESG.</p>
<div class="tip"><b>The PE lens:</b> will we earn 20–25% IRR? Show the value-creation plan (growth, margin, multiple) and a credible exit.</div>
<div class="cases"></div>` },
    { id: "unconventional", title: "Operations and unconventional cases", min: 7, topic: "unconventional", html: `
<p class="lead">Process delays, capacity, supply chain, customer satisfaction, HR and pay, public policy, sports, social sector, even “help my unhappy friend”. No standard framework fits. Thinking clearly does.</p>
<h3>Approach (IIM A tips)</h3>
<ol class="steps"><li>Never force-fit a framework. Understand the problem really well first.</li><li>Define the objective and how success is measured.</li><li>Break it into a formula (for example accidents = vehicles × km per vehicle × accident rate per km) or a process.</li><li>Bucket MECE: internal vs external, stakeholders, demand vs supply, people-process-technology.</li><li>Look at it both qualitatively and quantitatively. Compare with peers or competitors.</li><li>Use PESTEL for external causes.</li></ol>
<h3>Toolbox</h3>
<ul class="bul"><li>Process flow and bottlenecks; capacity = throughput × utilisation</li><li>Root cause: fishbone, 5 whys</li><li>Stakeholder map: who gains, who loses, who decides</li><li>Prioritise with impact vs ease</li></ul>
<div class="tip"><b>Easy wins:</b> turn it into a formula, remember demand and supply, and split causes into internal and external.</div>
<div class="cases"></div>` }
  ]
});

/* ------------------------------------------------------------------ */
LEARN.push({
  id: "guesstimates", title: "Guesstimates", blurb: "Method, approaches, worked examples and India data",
  lessons: [
    { id: "g-method", title: "The guesstimate method", min: 5, topic: "guesstimate", html: `
<p class="lead">A guesstimate tests structured thinking, comfort with numbers, sensible assumptions and sanity checks. It does not test whether you know the exact answer.</p>
<ol class="steps">
<li><b>Clarify scope.</b> Define the unit (number, volume or value?), the geography, the time period, and what is included. “Smart watches” might or might not include fitness bands.</li>
<li><b>Pick an approach.</b> Demand side (users × usage) or supply side (outlets × capacity × utilisation). Individual vs household. Or a bottleneck.</li>
<li><b>Lay out the equation tree</b> before any numbers, with MECE segments. Talk the interviewer through it.</li>
<li><b>Assume round, defensible numbers</b> and say why: “about 1 in 3 urban adults…”.</li>
<li><b>Calculate cleanly.</b> Keep units, round as you go, write intermediate results.</li>
<li><b>Sanity-check and conclude.</b> Use a second approach, a per-person check or a known benchmark. State the answer, a range, and the assumptions that move it most.</li></ol>
<div class="say"><b>Say it like this</b><p>“Before I start: are we estimating units sold or value, and for which year? … I’ll take a demand-side approach: urban and rural population, filtered by age and income, times adoption and replacement cycle. Then I’ll cross-check with a supply-side view.”</p></div>
<div class="two"><div><h3>Do</h3><ul class="bul"><li>Take about a minute to structure</li><li>State every assumption out loud</li><li>Keep numbers simple and round</li><li>Mention seasonality and peak or off-peak where relevant</li></ul></div>
<div><h3>Don’t</h3><ul class="bul"><li>Start multiplying before the tree is agreed</li><li>Use false precision (“23.7%”)</li><li>Mix up per day, per month and per year</li><li>Skip the sanity check</li></ul></div></div>
<div class="cases"></div>` },
    { id: "g-approach", title: "Approaches and segmentation", min: 6, topic: "guesstimate", html: `
<div class="two"><div><h3>Top-down (start from a universe)</h3><p>Start from the broadest population, then apply filters (urban or rural, age 18+, users) until you reach the target. MDI calls this the supply-side or top-down approach.</p></div>
<div><h3>Bottom-up (build from a unit)</h3><p>Start from a replicable low-level metric (revenue per store, fuel per vehicle, orders per rider), then scale up. Best when a consistent unit exists.</p></div></div>
<p>The casebooks label these slightly differently. What matters is that you pick one consciously and, where possible, cross-check with the other.</p>
<h3>Demand vs supply</h3>
<p>Petrol pumps in Delhi. Demand side: vehicles × fuel needed per day ÷ fuel one pump can dispense per day. Supply side: area or road length ÷ typical spacing between pumps. If two independent routes land close together, you can trust the answer.</p>
<h3>Individual vs household</h3>
<p>Shared goods (TVs, ACs, refrigerators, newspapers, bedsheets) are best counted by <b>household</b>. Personal items (shampoo, toothbrushes, phones) by <b>individual</b>.</p>
<h3>The four filters (IIM A)</h3>
<p>1. Rural vs urban · 2. Gender · 3. Age · 4. Income. Add usage frequency, ownership and channel when relevant (MDI adds psychographics and channels).</p>
<h3>Useful patterns</h3>
<ul class="bul"><li><b>Replacement:</b> annual sales = installed base ÷ product life + first-time buyers</li><li><b>Capacity:</b> output = capacity × utilisation (multiplex seats, toll booths, runway slots)</li><li><b>Time-unit consistency:</b> days vs weeks vs years; weekdays vs weekends; peak vs off-peak</li><li><b>Occupancy</b> for hotels, flights, theatres, buses</li></ul>` },
    { id: "g-ex1", title: "Worked example: smartwatch market (demand side)", min: 6, topic: "guesstimate", html: `
<p class="lead">“Estimate the annual market for smartwatches in India, in value.”</p>
<p><b>Clarify:</b> the year’s sales in value, all brands, fitness bands included, India.</p>
<table class="t">
<tr><th>Step</th><th>Urban</th><th>Rural</th></tr>
<tr><td>Population (140 Cr; 35:65 split)</td><td>49 Cr</td><td>91 Cr</td></tr>
<tr><td>Age 15–50 (about 55%)</td><td>27 Cr</td><td>50 Cr</td></tr>
<tr><td>Can afford a ₹2,000+ wearable</td><td>50% → 13.5 Cr</td><td>15% → 7.5 Cr</td></tr>
<tr><td>Own one (adoption)</td><td>30% → 4 Cr</td><td>10% → 0.75 Cr</td></tr>
<tr><td colspan="3">Installed base ≈ 4.8 Cr. Replaced every 2.5 years → 1.9 Cr a year, plus new users (about 10% growth) ≈ 0.5 Cr. Total ≈ <b>2.4 Cr units a year</b>.</td></tr>
<tr><td colspan="3">Blended price ≈ ₹3,500 → <b>≈ ₹8,400 Cr a year (about US$1 bn)</b></td></tr></table>
<p><b>Sanity check:</b> ₹8,400 Cr ÷ 140 Cr people ≈ ₹60 per person per year, which is plausible for a discretionary gadget. Industry trackers have reported annual shipments in the tens of millions in recent years, so 2–3 crore units is the right order of magnitude.</p>
<p><b>What moves the answer:</b> urban adoption rate and average price. Say so when you conclude.</p>
<div class="cases"></div>` },
    { id: "g-ex2", title: "Worked example: toll plaza revenue (capacity)", min: 6, topic: "guesstimate", html: `
<p class="lead">“Estimate the daily revenue of a busy 16-lane toll plaza on an urban expressway.”</p>
<p><b>Clarify:</b> both directions; two-wheelers are exempt; open 24 hours; toll is the only revenue.</p>
<ol class="steps">
<li><b>Capacity per booth:</b> with FASTag, about one vehicle every 10 seconds, so 360 vehicles an hour at full load.</li>
<li><b>Utilisation by time band:</b> peak 6 h at 90%, normal 10 h at 50%, night 8 h at 20%. That equals 5.4 + 5 + 1.6 = 12 full-load hours.</li>
<li><b>Vehicles:</b> 360 × 12 = 4,320 per booth per day; × 16 booths ≈ <b>69,000 vehicles a day</b>.</li>
<li><b>Average toll:</b> cars 75% at ₹80, buses and LCVs 10% at ₹150, trucks 15% at ₹300 → ₹60 + ₹15 + ₹45 = <b>₹120</b>.</li>
<li><b>Revenue</b> ≈ 69,000 × ₹120 ≈ <b>₹83 lakh a day</b> (about ₹300 Cr a year).</li></ol>
<p><b>Sanity check:</b> about 35,000 vehicles each way a day is plausible for a top urban expressway. A typical highway plaza sees far fewer, so state that the answer is for a busy plaza.</p>
<div class="tip">This is a <b>bottleneck or capacity</b> estimate. It caps the answer by what the infrastructure can physically handle. Pair it with a demand estimate (commuters × trips) when you can.</div>
<div class="cases"></div>` },
    { id: "g-patterns", title: "Families of guesstimates", min: 5, topic: "guesstimate", html: `
<table class="t">
<tr><th>Family</th><th>Template</th><th>Classic examples</th></tr>
<tr><td>Consumption (FMCG)</td><td>Users × frequency × quantity per use</td><td>Shampoo in Mumbai; Maggi in lockdown; sanitary pads</td></tr>
<tr><td>Durables</td><td>Households × penetration ÷ life + new buyers</td><td>Heaters; ACs; X-ray machines; cycles in West Bengal</td></tr>
<tr><td>Services revenue</td><td>Capacity × utilisation × price</td><td>Multiplex; airport; post office; toll plaza</td></tr>
<tr><td>Counting things</td><td>Supply side, or density × area</td><td>Petrol pumps; schools in Delhi; crows in Ahmedabad</td></tr>
<tr><td>Digital and time</td><td>Users × sessions × duration</td><td>Zoom minutes; YouTube ad time; WhatsApp messages</td></tr>
<tr><td>Events</td><td>Population ÷ cohort width, then share who do it</td><td>Indian weddings; credit cards issued</td></tr>
<tr><td>Business revenue</td><td>Sum the revenue streams</td><td>IPL team: media rights + sponsorship + tickets + prize money</td></tr>
<tr><td>Abstract and physical</td><td>Geometry or physics plus rates</td><td>Golf balls in the air; pizza area; window business</td></tr></table>
<div class="say"><b>Example: weddings per year</b><p>About 2.3 Cr people are born each year, so roughly that many reach marriageable age each year. If about 90% marry and a wedding needs two people: 2.3 × 0.9 ÷ 2 ≈ 1 Cr weddings a year.</p></div>
<div class="cases"></div>` },
    { id: "g-data", title: "India data cheat sheet", min: 4, topic: "guesstimate", html: `
<p class="lead">Approximate figures the casebooks use (MDI, FMS, IIM C, IIM L). Treat them as round, stated assumptions, not statistics, and say them out loud.</p>
<table class="t">
<tr><th>Item</th><th>Use</th><th>Notes</th></tr>
<tr><td>Population</td><td>140 Cr (1.4 bn)</td><td>World about 8 bn</td></tr>
<tr><td>Households</td><td>about 30 Cr</td><td>About 4.5 people each: urban 4, rural 5 (MDI used 25 Cr)</td></tr>
<tr><td>Urban : rural</td><td>35 : 65</td><td>Books use 30:70 to 40:60</td></tr>
<tr><td>Gender</td><td>50 : 50</td><td>Precise is about 52:48 male to female</td></tr>
<tr><td>Age bands</td><td>0–14: 30% · 15–24: 20% · 25–34: 15% · 35–44: 15% · 45–54: 10% · 55+: 10%</td><td>About 50% under 25, 65% under 35 (IIM C)</td></tr>
<tr><td>Household income (MDI)</td><td>&gt;₹20L 3% · ₹10–20L 7% · ₹5–10L 15% · ₹1.5–5L 45% · &lt;₹1.5L 30%</td><td>A quick split is 20 / 60 / 20 (low / middle / upper)</td></tr>
<tr><td>Literacy</td><td>about 77%</td><td></td></tr>
<tr><td>Internet users</td><td>about 50–60%</td><td>Smartphone users about 40–50%</td></tr>
<tr><td>Cars</td><td>about 20–30 per 1,000 people</td><td>Two-wheelers are far more common</td></tr>
<tr><td>Births / deaths</td><td>about 2.3 Cr / 1 Cr a year</td><td>Life expectancy about 70</td></tr>
<tr><td>GDP split</td><td>Agriculture 15% · industry 30% · services 55%</td><td>About half of workers are in agriculture</td></tr>
<tr><td>Area</td><td>3.3 mn km²</td><td>28 states + 8 UTs; about 3,200 km north to south</td></tr>
<tr><td>Cities</td><td>Mumbai about 2 Cr (600 km²) · Delhi about 2–3 Cr (1,500 km²) · Bengaluru about 1.2 Cr (700 km²) · Kolkata about 1.4 Cr metro · Chennai, Hyderabad about 1 Cr · Lucknow, Jaipur about 30–40 L</td><td>Top 10 cities hold about 7% of people</td></tr>
<tr><td>Time</td><td>365 days · about 250 working days · 52 weeks · 8,760 hours</td><td></td></tr>
<tr><td>Units</td><td>1 lakh = 100,000 · 1 crore = 10 mn · 100 crore = 1 bn · 1 lakh crore = 1 trillion</td><td>About ₹85 to the US$ (rates move)</td></tr></table>` },
    { id: "g-checks", title: "Sanity checks and common mistakes", min: 3, topic: "guesstimate", html: `
<div class="two"><div><h3>Common mistakes</h3><ul class="bul"><li>Not clarifying (units, year, scope)</li><li>Too many segments, which makes the maths messy</li><li>Unit slips (per day vs per year; lakh vs million)</li><li>Double counting (households and individuals)</li><li>Forgetting replacement demand or non-users</li><li>No sanity check, or no range</li></ul></div>
<div><h3>Sanity checks</h3><ul class="bul"><li>Per person: spend per person per year against income (GDP per capita is about ₹2 lakh)</li><li>Physical limits: can the capacity handle it?</li><li>Second approach: supply vs demand</li><li>Benchmarks you know: company revenues, industry sizes</li><li>Order of magnitude: does it feel 10× off?</li></ul></div></div>` }
  ]
});

/* ------------------------------------------------------------------ */
LEARN.push({
  id: "math", title: "Case maths and charts", blurb: "Mental maths, growth, mix and reading exhibits",
  lessons: [
    { id: "m-mental", title: "Mental maths toolkit", min: 5, topic: "fundamentals", html: `
<ul class="bul">
<li><b>Round and compensate:</b> 49 × 21 ≈ 50 × 21 − 21 = 1,029.</li>
<li><b>Multiply by 25</b> = × 100 ÷ 4; <b>by 15</b> = × 10, plus half of that; <b>by 5</b> = × 10 ÷ 2.</li>
<li><b>Percentages:</b> find 10% or 1% first and scale. x% of y = y% of x (8% of 50 = 50% of 8 = 4).</li>
<li><b>Zeros:</b> write numbers as a × 10<sup>n</sup>: 3,000 × 40,000 = 12 × 10<sup>7</sup>.</li>
<li><b>Indian units:</b> 1 crore = 10 million; 10 lakh = 1 million; 100 crore = 1 billion.</li></ul>
<div class="two"><div><h3>Fractions to know</h3><table class="t"><tr><td>1/3</td><td>33.3%</td><td>1/6</td><td>16.7%</td></tr><tr><td>1/7</td><td>14.3%</td><td>1/8</td><td>12.5%</td></tr><tr><td>1/9</td><td>11.1%</td><td>1/11</td><td>9.1%</td></tr><tr><td>1/12</td><td>8.3%</td><td>1/16</td><td>6.25%</td></tr></table></div>
<div><h3>Compounding to know</h3><table class="t"><tr><td>1.05<sup>5</sup></td><td>≈ 1.28</td></tr><tr><td>1.10<sup>5</sup></td><td>≈ 1.61</td></tr><tr><td>1.10<sup>7</sup>, 1.07<sup>10</sup>, 1.15<sup>5</sup></td><td>≈ 2</td></tr><tr><td>Rule of 72</td><td>doubling years ≈ 72 ÷ %</td></tr></table></div></div>` },
    { id: "m-growth", title: "Percentages, growth and mix", min: 5, topic: "fundamentals", html: `
<ul class="bul">
<li><b>% change vs percentage points:</b> margin from 10% to 12% is +2 pp, which is +20%.</li>
<li><b>Ups and downs don’t cancel:</b> +25% then −20% returns to the start (80 → 100 → 80).</li>
<li><b>Markup vs margin:</b> markup is on cost, margin is on price. A 50% markup is a 33% margin; a 25% markup is a 20% margin.</li>
<li><b>Weighted averages and mix:</b> blended margin = Σ share × margin. When the sales mix shifts towards low-margin products, total margin falls even if no single margin changes. This is a classic profitability root cause.</li>
<li><b>Elasticity in revenue:</b> price −10% with elasticity −1.5 gives volume +15%, so revenue changes by 0.9 × 1.15 = 1.035, i.e. +3.5%.</li>
<li><b>CAGR:</b> 100 → 150 in 4 years ≈ 10.7% a year (1.1<sup>4</sup> ≈ 1.46).</li></ul>` },
    { id: "m-charts", title: "Reading charts and exhibits", min: 4, topic: "fundamentals", html: `
<ol class="steps"><li><b>Orient:</b> read the title, units, time period, axes and legend aloud.</li><li><b>Scan:</b> where is the biggest change, the outlier, or the gap against competitors?</li><li><b>Quantify:</b> by how much, and what share of the problem does it explain?</li><li><b>So what:</b> link it to the objective and your hypothesis, then say what you want to look at next.</li></ol>
<div class="warn"><b>Traps:</b> axes that don’t start at zero, mixed units (₹ vs %), shares vs absolute numbers, averages hiding segments, and correlation vs causation.</div>
<div class="say"><b>Say it like this</b><p>“This shows monthly sales by region over two years, in ₹ crore. The north fell from 40 to 25, about 80% of the total decline, while the others are flat. So the problem is concentrated in the north. Do we know whether we lost distributors or customers there?”</p></div>` },
    { id: "m-drills", title: "Quick maths drills", min: 8, topic: "fundamentals", html: `
<p class="lead">Try each one in your head in under 30 seconds, then open the answer. For new questions every time, do a <a href="#maths">maths sprint</a>.</p>
<ol class="drills">
<li>18% of 450 <details><summary>Answer</summary>81</details></li>
<li>₹3.6 Cr a year, per month? <details><summary>Answer</summary>₹30 lakh</details></li>
<li>Price ₹200, variable cost ₹120, fixed ₹40 lakh a year. Break-even units? <details><summary>Answer</summary>40,00,000 ÷ 80 = 50,000</details></li>
<li>Revenue 80 → 100: % growth? And back to 80? <details><summary>Answer</summary>+25%, then −20%</details></li>
<li>50% markup on cost. What margin on price? <details><summary>Answer</summary>33.3%</details></li>
<li>Revenue doubles in 6 years. CAGR? <details><summary>Answer</summary>About 12% (72 ÷ 6)</details></li>
<li>24 lakh customers × ₹350 a month. Annual revenue? <details><summary>Answer</summary>₹84 Cr a month, about ₹1,008 Cr a year</details></li>
<li>Capacity 5,000 a day, 70% utilisation, 300 days. Annual output? <details><summary>Answer</summary>10.5 lakh units</details></li>
<li>Investment ₹12 Cr, cash flow ₹3 Cr a year. Payback? <details><summary>Answer</summary>4 years</details></li>
<li>₹2,000 Cr market growing 15%. Size in 2 years? <details><summary>Answer</summary>2,000 × 1.3225 ≈ ₹2,645 Cr</details></li>
<li>60% of sales at a 30% margin, 40% at 10%. Blended margin? <details><summary>Answer</summary>22%</details></li>
<li>7 × 48 × 25 <details><summary>Answer</summary>48 × 25 = 1,200; × 7 = 8,400</details></li>
<li>US$25 mn in ₹ crore at ₹85? <details><summary>Answer</summary>₹2,125 mn = ₹212.5 Cr</details></li>
<li>Price −10%, elasticity −1.5. Revenue change? <details><summary>Answer</summary>0.9 × 1.15 = 1.035, so +3.5%</details></li>
</ol>` }
  ]
});

/* ------------------------------------------------------------------ */
LEARN.push({
  id: "industries", title: "Industry primers", blurb: "How major industries make money and what to ask",
  lessons: [
    { id: "ind-fin", title: "Banking, NBFCs, insurance and payments", min: 6, topic: "profitability", html: `
<table class="t">
<tr><th></th><th>Banks</th><th>Insurers</th><th>Cards and payments</th></tr>
<tr><th>Make money from</th><td>Net interest (loans × NIM) plus fees</td><td>Premiums plus investment income on the float</td><td>Interchange and MDR, fees, interest on balances carried over</td></tr>
<tr><th>Main costs</th><td>Interest paid, branches and staff, tech, bad loans (provisions)</td><td>Claims, commissions, operating costs</td><td>Rewards, processing, fraud, credit losses</td></tr>
<tr><th>KPIs</th><td>NIM, CASA ratio, cost-to-income, NPAs, capital adequacy, RoA</td><td>Claims ratio, combined ratio (&lt;100% = underwriting profit), persistency</td><td>Active cards, spend per card, share of balances carried over, defaults</td></tr>
<tr><th>Case angles</th><td>NIM squeeze, NPA spike, branch vs digital, cross-sell, cost cuts</td><td>Low penetration, rising claims, distribution (agents, bancassurance, online)</td><td>Activation, spend growth, partnerships, merchant acceptance</td></tr></table>
<p><b>NBFCs</b> have no low-cost CASA deposits, so their cost of funds is higher. They win in niches (vehicle, gold, MSME, consumer loans). Watch the spread, collection efficiency and asset quality.</p>
<div class="cases"></div>` },
    { id: "ind-consumer", title: "FMCG, retail and e-commerce", min: 6, topic: "growth", html: `
<table class="t">
<tr><th></th><th>FMCG</th><th>Retail</th><th>E-commerce and quick commerce</th></tr>
<tr><th>Make money from</th><td>Volume × price/mix through distribution: company → C&amp;F → distributors → wholesale and retail (general trade, modern trade, online)</td><td>Footfall × conversion × basket</td><td>GMV × take rate (marketplace) or margin (inventory model); ads and fees</td></tr>
<tr><th>Main costs</th><td>Raw materials (often half of sales or more), advertising and promotion, trade margins, logistics</td><td>Goods sold, rent, staff</td><td>Customer acquisition, last-mile delivery, returns, discounts, payments</td></tr>
<tr><th>KPIs</th><td>Volume growth, price/mix, distribution reach, market share, gross margin</td><td>Same-store growth, sales per sq ft, inventory turns, shrinkage</td><td>Orders, AOV, repeat rate, contribution per order, return-to-origin rate</td></tr>
<tr><th>Case angles</th><td>Rural reach, premiumisation, launches, D2C, distributor efficiency</td><td>Store profitability, private labels, format choice</td><td>Unit economics, dark stores, category expansion</td></tr></table>
<div class="cases"></div>` },
    { id: "ind-mfg", title: "Autos, steel, cement and chemicals", min: 5, topic: "profitability", html: `
<table class="t">
<tr><th></th><th>Autos and EVs</th><th>Steel and cement</th><th>Chemicals</th></tr>
<tr><th>Make money from</th><td>Volume × average price, plus spares and service</td><td>Capacity × utilisation × realisation per tonne</td><td>Commodity (volume and spreads) vs specialty (value-priced)</td></tr>
<tr><th>Main costs</th><td>Materials and components (most of the cost), labour, dealer margins</td><td>Raw materials (ore, coal; limestone), power and fuel, freight (cement is regional and freight-heavy)</td><td>Feedstock, energy, compliance</td></tr>
<tr><th>KPIs</th><td>Share by segment, utilisation, dealer inventory days, service revenue</td><td>EBITDA per tonne, cost per tonne, utilisation, logistics cost</td><td>Spreads, utilisation, R&amp;D share of sales</td></tr>
<tr><th>Case angles</th><td>Share loss, EV transition, dealer network, after-sales</td><td>Cost reduction, capacity expansion, pricing in an oligopoly</td><td>Market entry, pricing, capacity</td></tr></table>
<div class="cases"></div>` },
    { id: "ind-travel", title: "Airlines, airports, hotels and logistics", min: 6, topic: "profitability", html: `
<table class="t">
<tr><th></th><th>Airlines</th><th>Hotels</th><th>Logistics</th></tr>
<tr><th>Make money from</th><td>Seat-km × load factor × yield, plus ancillaries and cargo</td><td>Rooms × occupancy × ADR, plus F&amp;B and events</td><td>Volume × rate (per km or per tonne), warehousing fees</td></tr>
<tr><th>Main costs</th><td>Fuel (often 30–40%), leases, staff, airport charges, maintenance</td><td>Staff, energy, upkeep, distribution commissions</td><td>Fuel, vehicles, labour, warehousing</td></tr>
<tr><th>KPIs</th><td>RASK, CASK, load factor, on-time performance, turnaround time, aircraft use</td><td>RevPAR, occupancy, ADR, operating margin</td><td>Asset use, cost per tonne-km, turnaround time, on-time-in-full</td></tr>
<tr><th>Case angles</th><td>Profitability vs low-cost rivals, ancillary revenue, routes, turnaround time</td><td>Occupancy decline, pricing, owned vs managed</td><td>Efficiency, mode shift, network design</td></tr></table>
<p><b>Airports</b> earn from aeronautical charges (landing, parking, passenger fees) and from non-aeronautical sources (retail, F&amp;B, car parking, advertising).</p>
<div class="cases"></div>` },
    { id: "ind-tech", title: "Telecom, IT services, SaaS, media and edtech", min: 6, topic: "growth", html: `
<table class="t">
<tr><th></th><th>Telecom</th><th>IT services</th><th>SaaS</th><th>Media and OTT</th></tr>
<tr><th>Make money from</th><td>Subscribers × ARPU</td><td>Billable staff × utilisation × billing rate</td><td>Recurring subscriptions (ARR)</td><td>Subscriptions plus ads (impressions × CPM)</td></tr>
<tr><th>Main costs</th><td>Spectrum, network capex (towers), interconnect, marketing</td><td>Employees (often more than half of revenue)</td><td>Hosting, R&amp;D, sales and marketing</td><td>Content, tech, marketing</td></tr>
<tr><th>KPIs</th><td>ARPU, churn, data per user</td><td>Utilisation, attrition, staff pyramid, offshore mix</td><td>Net revenue retention, churn, CAC payback, gross margin</td><td>Monthly and daily active users, watch time, churn</td></tr></table>
<p><b>Edtech:</b> B2C subscriptions and courses are customer-acquisition-heavy; B2B and institutional sales are steadier. Watch completion and renewal rates. Hybrid and offline models have grown again since the pandemic.</p>
<div class="cases"></div>` },
    { id: "ind-health", title: "Pharma, hospitals and diagnostics", min: 5, topic: "pricing", html: `
<p><b>Pharma value chain:</b> R&amp;D → clinical trials → approval → manufacturing → distribution (C&amp;F, stockists, chemists) → doctors prescribe, with medical reps driving it. Products are patented, branded generics or generics. Prices are regulated for essential drugs (NPPA and DPCO in India). Exports depend on regulatory approvals such as the US FDA.</p>
<p><b>Hospitals:</b> revenue = beds × occupancy × ARPOB (average revenue per occupied bed). Watch average length of stay, the payer mix (insurance, cash, government schemes), and doctor engagement.</p>
<p><b>Diagnostics:</b> test volume × price. Growth comes from collection-centre networks and home collection.</p>
<div class="cases"></div>` },
    { id: "ind-energy", title: "Oil and gas, power and infrastructure", min: 5, topic: "growth", html: `
<p><b>Oil and gas:</b> upstream is exploration and production. Midstream is pipelines and storage, mostly fee-based. Downstream is refining (refining margin per barrel) plus fuel marketing and retail margins.</p>
<p><b>Power:</b> generation (thermal or renewable; plant load factor; power-purchase tariffs) → transmission → distribution companies (transmission and commercial losses, collection efficiency). For renewables: capacity × capacity utilisation × tariff.</p>
<p><b>Infrastructure:</b> metros and roads earn from ridership and fares, non-fare revenue (advertising, property) and tolls. Ownership models include PPP, build-operate-transfer and hybrid annuity.</p>
<div class="cases"></div>` }
  ]
});
