// Drill content for CaseKraft: quick checks after lessons, structure drills, chart drills, guesstimates and the 14-day plan.
// Everything here is original. Companies and their numbers are made up.

/* ------------------------------------------------------------------ quick checks */
// By lesson id: [question, [right answer, wrong, wrong], why]. The page shuffles the answers.
window.QUIZ = {
scoring: [
  ["You reach a different answer from the casebook, but your structure was clear and your maths was right. What happens?", ["You can still do well, because the route matters more than the exact answer", "You fail, because the answer is what gets scored", "You get half marks for effort"], "Interviewers want someone they could put in front of a client. They score how you get there: structure, analysis, maths, judgement and how clearly you talk."],
  ["Which slip is hardest to recover from?", ["Wrong maths that you never checked", "Asking for a moment to think", "Rounding 4.9 to 5 and saying so"], "A small slip can be fixed. A messy structure, or wrong maths with no sense check, usually can’t."]
],
flow: [
  ["The interviewer has just read out the case. What do you do first?", ["Recap it in your own words and confirm the goal", "Ask for a minute and draw your structure", "Ask for last year’s profit and loss figures"], "A structure built on the wrong goal is wasted, so the recap and the goal come first. Detailed data comes later, branch by branch."],
  ["You’ve found the root cause and have two minutes left. How do you finish?", ["Recommendation first, then two or three reasons with numbers, the risks and the next step", "Retell the case in the order it happened", "Suggest as many ideas as you can"], "A CEO wants the answer first. Retelling the case makes them wait for it."]
],
clarify: [
  ["A dairy’s profit has fallen. Which question helps most right away?", ["Is this happening to other dairies too?", "What was your revenue in each of the last five years?", "Who is your chief executive?"], "It splits the problem in two at once: something in the industry, or something in this company. Five years of data is a dump you can’t use yet."],
  ["The interviewer says, “Assume whatever you like.” What do you do?", ["Make a sensible assumption, say it out loud and move on", "Ask again until you get a number", "Leave that part out"], "They are testing your judgement. Say the assumption, so that they can correct it if it matters."]
],
mece: [
  ["You split a bank’s customers into students, salaried people and people under 30. What’s wrong?", ["The groups overlap, and some customers fit none of them", "Three groups are too few", "Nothing, because it covers everyone"], "A student can also be under 30, so the groups overlap. A shop owner aged 45 isn’t in any of them, so there is a gap too."],
  ["Which opening sounds best?", ["“I’d look at the market, what we bring to it, and whether the numbers work.”", "“I’ll use the market entry framework.”", "“Let me apply Porter’s five forces and then a SWOT.”"], "Describe the areas you’ll look at, in the words of the case. Naming a framework only shows that you memorised one."]
],
analysis: [
  ["You learn that the client’s delivery cost is ₹60 an order. What do you ask next?", ["What was it last year, and what do competitors pay?", "What does petrol cost?", "Nothing, because ₹60 is clearly too high"], "A number means nothing on its own. Compare it with the past and with rivals, then say what it tells you."],
  ["Sales fell from ₹100 crore to ₹90 crore. In the north they fell from ₹40 crore to ₹31 crore. What’s the best thing to say?", ["“The north explains ₹9 crore of the ₹10 crore drop, so I’d look there first.”", "“Sales fell in the north.”", "“Sales fell 10%, so we need more marketing.”"], "Give the size, the share of the problem and the next step. The second answer only describes, and the third jumps to a fix."]
],
synthesis: [
  ["How should a final recommendation begin?", ["With what the client should do", "With the data you looked at", "With the risks"], "Answer first, then two or three reasons with numbers, then the risks and the next steps."],
  ["An airline moved to a far-off airport two years ago, and passengers fell. Which advice is stronger?", ["Fix how people reach the airport, then test whether owning it still makes sense", "Move back to the old airport", "Lower all fares"], "Don’t simply undo a decision the client made unless the evidence supports it. Fix the cause first, then question the strategy."]
],
partner: [
  ["Your partner is solving and gets a number wrong. What do you say?", ["“Could you check that?”", "“You forgot to multiply by twelve.”", "Nothing until the feedback"], "Finding their own slip is part of the test. A real interviewer would point to the number, not to the mistake."],
  ["Which feedback helps most?", ["“When I gave you the cost table, you read out every row. Say what stands out instead.”", "“Good job overall. Work on your structure.”", "“You missed seven things. Here they are.”"], "Tie it to one moment and say what to do instead. Seven points at once are forgotten by dinner."]
],
fit: [
  ["“Tell me about a time you led a team.” How long should your answer be?", ["About two minutes, then let them ask", "As long as the story needs", "One sentence, so that they ask for more"], "Two minutes is enough for the situation, what you did and the result. Their questions show you what they care about."],
  ["Which part of the story should be the longest?", ["What you did, and why", "The background", "What the rest of the team did"], "They are hiring you, not the situation. Keep the background to a few seconds."]
],
pnl: [
  ["A juice stall sells 1,500 glasses a month at ₹80. Each glass costs ₹30 to make, and fixed costs are ₹50,000. What is the profit?", ["₹25,000", "₹75,000", "₹70,000"], "₹50 a glass × 1,500 = ₹75,000, minus ₹50,000 of fixed costs. ₹75,000 forgets the fixed costs, and ₹70,000 forgets the cost of each glass."],
  ["Customers drop by 10%. Which business is hurt most?", ["An airline", "A trader who buys stock only after it’s sold", "A tutor who is paid by the hour"], "Most of an airline’s costs are fixed, so lost revenue falls almost straight through to profit. That is operating leverage."]
],
invest: [
  ["A machine costs ₹18 lakh and saves ₹4.5 lakh a year. What is the payback?", ["4 years", "4.5 years", "13.5 years"], "₹18 lakh ÷ ₹4.5 lakh = 4 years."],
  ["The same machine lasts five years, and money costs 10% a year. The five-year factor is about 3.8. Is it worth buying?", ["No: ₹4.5 lakh × 3.8 is about ₹17 lakh, less than it costs", "Yes: it pays back before it wears out", "Yes: five years of savings add up to ₹22.5 lakh"], "Payback ignores the fact that money next year is worth less than money today. In today’s money, the savings don’t quite cover the ₹18 lakh."]
],
metrics: [
  ["A customer pays ₹500 a month, the margin is 60%, and 5% of customers leave every month. What is a customer worth, roughly?", ["₹6,000", "₹10,000", "₹300"], "₹500 × 60% ÷ 5% = ₹6,000. ₹10,000 forgets the margin, and ₹300 is only one month."],
  ["It costs ₹2,400 to win that customer. Is that healthy?", ["Not quite: ₹6,000 ÷ ₹2,400 is 2.5, and you’d like more than 3", "Yes, because ₹6,000 is more than ₹2,400", "You can’t tell without the number of customers"], "LTV ÷ CAC above 3 leaves room for overheads and for customers who leave sooner than expected."]
],
econ: [
  ["The price goes up 10% and volume falls 4%. What happens to revenue?", ["It rises by about 5.6%", "It falls by 4%", "It falls by about 6%"], "1.10 × 0.96 = 1.056. Demand is inelastic here: volume falls by less than the price rises."],
  ["Which of these has the most elastic demand?", ["One brand of bottled water, with five others on the shelf", "Insulin", "Electricity at home"], "Buyers switch when there are close substitutes. They can’t easily do without insulin or power."]
],
valuation: [
  ["A firm’s equity is worth ₹400 crore. It has ₹150 crore of debt and ₹50 crore of cash. What is its enterprise value?", ["₹500 crore", "₹600 crore", "₹300 crore"], "Equity + debt − cash: 400 + 150 − 50 = ₹500 crore."],
  ["A fund doubles its money in five years. What yearly return is that, roughly?", ["About 15%", "20%", "40%"], "Rule of 72: 72 ÷ 5 is about 14. Funds usually want 20–25%, so this deal falls short."]
],
"fw-porter": [
  ["Which fact makes a market harder to enter?", ["Shops sign three-year contracts with today’s brands", "The market grew 20% last year", "Raw materials are cheap"], "If the shelves are locked up, a newcomer can’t reach customers. Growth and cheap inputs make entry more tempting, not harder."],
  ["Three airlines fly a route, and buyers compare fares on one website. What does that do to profits?", ["Squeezes them, because buyers can switch in seconds", "Raises them, because the website brings more buyers", "Nothing, because there are only three airlines"], "Easy comparison and no cost of switching give buyers power, even with few sellers."]
],
"fw-valuechain": [
  ["A clinic visit has four steps: check-in 3 minutes, scan 20 minutes, doctor 10 minutes, billing 5 minutes. One person works at each. How many patients an hour can it handle?", ["3", "6", "About 1.6, because a visit takes 38 minutes"], "The slowest step sets the pace: 60 ÷ 20 = 3. Patients are at different steps at the same time, so you don’t divide by the total."],
  ["You can add one more person or machine to that clinic. Where?", ["The scan", "Check-in, because it comes first", "The doctor, because that is the most skilled step"], "Only the bottleneck limits the clinic. A second scanner doubles it to six patients an hour, which is also the most the doctor can see."]
],
"fw-matrices": [
  ["A biscuit maker starts selling its usual biscuits in Kenya. Which route to growth is that?", ["The same product in a new market", "A new product in the same market", "Diversification"], "Ansoff calls this market development. The product is known, so the risk is in reaching and understanding new customers."],
  ["Which route is usually the riskiest?", ["New products in new markets", "Selling more to today’s customers", "Today’s products in a new city"], "With new products in new markets, you are learning two things at once."]
],
profitability: [
  ["Profit fell but revenue is flat. Which question comes next?", ["Which costs have risen over the same period?", "How big is the market?", "Should we raise prices?"], "Profit = revenue − cost. If revenue is flat, costs must have gone up. Find the line that moved, then ask why."],
  ["Product A earns a 30% margin and product B 10%. Neither has changed, but the company’s margin fell. Why?", ["B is now a bigger part of its sales", "A’s costs went up", "It sold fewer units overall"], "When the mix moves towards the low-margin product, the average falls, even though nothing got worse on its own."]
],
cost: [
  ["What’s the most useful way to write down a fuel bill?", ["Kilometres driven × litres per km × price per litre", "Fixed cost + variable cost", "Last year’s bill + inflation"], "Usage × rate shows three separate levers: drive less, burn less per km, pay less per litre."],
  ["A factory spends ₹60 crore on materials, ₹15 crore on power, ₹15 crore on wages and ₹10 crore on rent. It wants to save ₹12 crore. Where do you start?", ["Materials: 10% off is worth ₹6 crore", "Rent: it is the smallest, so it’s the easiest", "Wages: cut some jobs"], "Start where the money is. 10% off materials is half the target. 10% off rent is only ₹1 crore."]
],
"market-entry": [
  ["The market is large and growing fast. Should the client enter?", ["You can’t say yet: can it win, and do the numbers work?", "Yes, because growth is what matters", "No, because rivals will come too"], "An attractive market is only the first question. Many companies lose money in very attractive markets."],
  ["The client needs ₹200 crore in sales. The market is ₹1,000 crore, and past newcomers reached 5%. What do you say?", ["“We’d need 20%, four times what others managed. That looks unrealistic.”", "“The market is big enough.”", "“We need better advertising.”"], "Turn the target into a market share, then compare it with what others have achieved."]
],
npl: [
  ["A soap maker launches a premium soap and sells 10 lakh bars. 4 lakh of those buyers used to buy its regular soap. How many sales are truly new?", ["6 lakh", "10 lakh", "14 lakh"], "Sales that moved from your own product aren’t new. Count the profit you lost on them as a cost of the launch."],
  ["When does a high launch price make sense?", ["When the product is clearly different and early buyers care less about price", "When you need market share quickly", "When a cheaper copy is already on sale"], "Start high when you can, and lower the price later. To win share fast or to fight a copy, start low."]
],
pricing: [
  ["A pump saves a farmer ₹30,000 over its life. The next best pump costs ₹12,000 and saves ₹15,000. What is the most a sensible farmer would pay for ours?", ["₹27,000", "₹30,000", "₹12,000"], "The next best pump leaves the farmer ₹3,000 better off. Ours must leave at least that much: ₹30,000 − ₹3,000 = ₹27,000."],
  ["The price on the shelf is ₹100. The shop keeps 20%, and the distributor keeps 10% of what’s left. What does the maker receive?", ["₹72", "₹70", "₹100"], "₹100 − ₹20 = ₹80, and 10% of ₹80 is ₹8. Forgetting these margins is a common miss."]
],
growth: [
  ["Sales are ₹500 crore and growing 10% a year. The target is ₹900 crore in four years. How big is the gap, roughly?", ["₹170 crore", "₹400 crore", "₹200 crore"], "₹500 crore × 1.1⁴ is about ₹730 crore without doing anything new. Only the rest has to come from new ideas."],
  ["The market grows 8% a year and the client wants 15%. What does that mean?", ["It has to win share, or find new products or markets", "It only has to keep up with the market", "The target is impossible"], "Compare the target with the market first. It tells you how hard the job is."]
],
ma: [
  ["A target is worth ₹300 crore on its own, and ₹360 crore with the savings from merging. The owner asks for ₹350 crore. What do you say?", ["“That works only if nearly all the savings come true. I’d open lower.”", "“It’s below ₹360 crore, so accept.”", "“It’s above ₹300 crore, so walk away.”"], "At ₹350 crore, ₹50 crore of the ₹60 crore gain goes to the seller, while you carry the risk."],
  ["Which gain from a merger is the safest to count on?", ["One head office instead of two", "Selling each other’s products to both sets of customers", "A better brand image"], "Cost savings are in your own hands. Extra sales depend on customers, so count them with caution."]
],
unconventional: [
  ["A city wants fewer road accidents. What’s a good first step?", ["Write accidents as vehicles × km driven × accidents per km", "Use the profitability framework", "List every idea you can think of"], "A formula gives you separate parts to work on, and it shows which ones the city can change."],
  ["“Improve our city’s libraries.” What do you settle first?", ["What “improve” means, and how we would measure it", "How many books they have", "Which country has the best libraries"], "More visitors, happier visitors and lower costs each need a different answer."]
],
"g-method": [
  ["“How much milk does Pune use?” What do you ask first?", ["Is that per day or per year, and does it include curd and sweets?", "What’s the answer, roughly?", "What does a litre of milk cost?"], "Settle the unit, the period and what counts. Otherwise you may answer a different question."],
  ["What should you say before the first multiplication?", ["The whole equation, so that they can agree to it", "The final answer you expect", "Nothing, just start"], "If the interviewer agrees with the equation, a wrong assumption later is easy to fix."]
],
"g-approach": [
  ["You want to know how many fridges are sold in a year. What do you count?", ["Households", "People", "Shops"], "A home shares one fridge. Phones and toothbrushes are counted by person."],
  ["Homes own 20 crore fridges, and one lasts 10 years. One crore more homes get their first fridge every year. How many are sold in a year?", ["3 crore", "2 crore", "1 crore"], "2 crore replacements + 1 crore first-time buyers. Forgetting one of the two is a common mistake."]
],
"g-checks": [
  ["Your estimate says India spends ₹14 lakh crore a year on biscuits. What’s the quickest check?", ["Divide by 140 crore people: ₹10,000 each is far too high", "Do the whole sum again", "Give a wider range"], "A per-person check takes five seconds. Income per person is about ₹2 lakh a year, and nobody spends 5% of it on biscuits."],
  ["Which of these is a common slip with units?", ["Mixing up per day and per year", "Writing ₹ in front of the number", "Using 360 days for a year"], "Per day against per year is a 365-fold error. Using 360 days is a sensible shortcut."]
],
"m-mental": [
  ["What is 16% of 250?", ["40", "36", "45"], "16% of 250 is the same as 250% of 16: 2.5 × 16 = 40."],
  ["₹48 crore is spread over 60 lakh customers. How much is that each?", ["₹80", "₹800", "₹8"], "₹48 crore is ₹4,800 lakh, and 4,800 ÷ 60 = 80."]
],
"m-growth": [
  ["A margin goes from 8% to 10%. How do you describe that?", ["Up 2 percentage points, which is 25% higher", "Up 2%", "Up 20%"], "2 ÷ 8 = 25%. Say “points” for the difference and “per cent” for the change."],
  ["You raise a price by 25%, then give 20% off. Where are you?", ["Back where you started", "5% higher", "5% lower"], "1.25 × 0.8 = 1."]
],
"m-charts": [
  ["What do you do first when you’re handed a chart?", ["Read the title, the units and the axes", "Comment on the biggest bar", "Ask what it means"], "Half the mistakes with charts come from missing a unit or a time period."],
  ["A bar chart’s axis starts at 90. Two bars stand at 92 and 96. What’s the risk?", ["The gap looks huge, but it is only about 4%", "The numbers must be wrong", "None, because the heights are correct"], "One bar looks three times as tall as the other. Always check where the axis starts."]
]
};

/* ------------------------------------------------------------------ structure drills */
// o: the first option is the best one (the page shuffles them). Each tree is [[branch, [points]], …].
window.STRUCT = [
{ id: "gyms", topic: "profitability", title: "Gyms with the same members and less profit",
  q: "A chain of 40 gyms saw its profit fall 25% this year. The number of members hasn’t changed. Where would you look?",
  o: [
    { t: [["What each member brings in", ["fees and discounts", "monthly against yearly plans", "extras such as trainers"]], ["What each member costs", ["trainers and cleaning", "power", "repairs"]], ["Fixed costs", ["rent", "equipment leases", "head office"]]],
      why: "It uses the clue in the question. Membership is flat, so it leaves volume out and goes straight to revenue per member and costs. It also gives you a natural first question: is this all 40 gyms, or a few?" },
    { t: [["Revenue", ["number of members", "new joiners", "members who left"]], ["Costs", ["rent", "salaries", "power"]]],
      why: "It splits the one thing you already know hasn’t changed. Fees, discounts and extras, where the revenue problem would be, are missing." },
    { t: [["Customers", ["needs", "segments"]], ["Competitors", ["other chains", "home workouts"]], ["Company", ["strengths", "weaknesses"]]],
      why: "This describes the market, not where the money went. Profit fell, so start from profit = revenue − cost and use competitors later to explain what you find." }
  ] },
{ id: "scooters", topic: "market-entry", title: "An electric scooter maker eyes India",
  q: "A Vietnamese maker of electric scooters is thinking about entering India. Should it?",
  o: [
    { t: [["Is the market worth it?", ["size and growth", "profit per scooter", "rules and subsidies"]], ["Can we win?", ["rivals and their prices", "what we do better", "service and charging"]], ["Does it pay?", ["build or import", "scooters to break even", "payback"]], ["How would we enter?", ["alone or with a partner", "first cities", "risks"]]],
      why: "Four questions that lead to a decision, in the order you’d ask them. If the first three come out badly, you never need the fourth." },
    { t: [["Product", ["range", "battery"]], ["Price", ["against local brands"]], ["Place", ["dealers", "online"]], ["Promotion", ["launch campaign"]]],
      why: "This plans how to sell scooters, so it assumes that the answer is yes. The question is whether to enter at all." },
    { t: [["Market size", ["scooters sold"]], ["Market growth", ["last five years"]], ["Customer demand", ["who buys"]], ["Competitors’ sales", ["top five brands"]]],
      why: "These are four ways of asking how big the market is, and they overlap. Nothing here tells you whether the client can win or make money." }
  ] },
{ id: "surgery", topic: "profitability", title: "Costly operations at a private hospital",
  q: "A surgery patient costs one private hospital 20% more than its peers. It wants to close the gap.",
  o: [
    { t: [["The operation", ["theatre time", "implants and supplies", "surgeon’s fee"]], ["Days in hospital", ["waiting before surgery", "recovery", "waiting to go home"]], ["Cost of each day", ["nurses per bed", "medicines", "food and cleaning"]]],
      why: "It is a formula: cost of the operation + days × cost per day. Each part can be compared with the peers, so you’ll know quickly where the 20% comes from." },
    { t: [["Fixed costs", ["building", "machines"]], ["Variable costs", ["medicines", "supplies"]], ["Staff costs", ["doctors", "nurses"]], ["Other costs", ["anything else"]]],
      why: "Staff costs are also fixed or variable, so the same nurse sits in two branches. And “other” is a sign that the split isn’t finished." },
    { t: [["Fewer nurses", ["per ward"]], ["Cheaper supplies", ["new contracts"]], ["Earlier discharge", ["one day less"]], ["Outside cleaners", ["one contract"]]],
      why: "These are solutions, and you don’t yet know the problem. If the gap is all in theatre time, none of them helps." }
  ] },
{ id: "cows", topic: "pricing", title: "A sensor that spots sick cows early",
  q: "A start-up’s sensor warns a dairy farmer two days before a cow falls ill. What should it charge?",
  o: [
    { t: [["What it’s worth to a farmer", ["milk saved", "vet bills avoided", "cows not lost"]], ["What else they could do", ["check by hand", "rival sensors", "nothing"]], ["What it costs us", ["making it", "installing it", "support"]], ["How we charge", ["once or monthly", "per cow or per farm", "free trial"]]],
      why: "The value sets the most you can charge, the cost sets the least, and the alternatives tell you where in between. The last branch is easy to forget, and it matters to a farmer who is short of cash." },
    { t: [["Material", ["per sensor"]], ["Labour", ["per sensor"]], ["Overheads", ["shared out"]], ["Profit margin", ["our target"]]],
      why: "Cost plus a margin gives you a floor, not a price. It ignores the main thing: what two days’ warning is worth to a farmer." },
    { t: [["Start high", ["then lower it"]], ["Start low", ["to win share"]], ["Match rivals", ["same price"]]],
      why: "These are three pricing tactics, with nothing to help you choose between them." }
  ] },
{ id: "bags", topic: "unconventional", title: "Seventy minutes for a suitcase",
  q: "Passengers at an airport wait 70 minutes for their bags. The airport wants to get that under 30.",
  o: [
    { t: [["Plane to cart", ["loaders ready on time", "minutes to unload"]], ["Cart to terminal", ["distance", "trips", "carts free"]], ["Belt to passenger", ["belts in use", "flights sharing a belt", "jams"]]],
      why: "It follows the bag. Time each step, and the slowest one tells you where to work. Each branch can be measured this afternoon." },
    { t: [["People", ["number", "training"]], ["Process", ["steps"]], ["Technology", ["systems"]]],
      why: "These labels fit any problem in the world. After drawing this, you still don’t know where the 70 minutes go." },
    { t: [["Internal causes", ["airport", "airlines", "handling staff"]], ["External causes", ["weather", "air traffic"]]],
      why: "It is complete but not useful. Nearly everything sits under “internal”, so you have only renamed the problem." }
  ] },
{ id: "snacks", topic: "ma", title: "Buying a regional snack brand",
  q: "A snack maker could buy a regional namkeen brand for ₹300 crore. Should it?",
  o: [
    { t: [["Is it a good business?", ["growth and margins", "the brand in its region", "the family that runs it"]], ["What do we add together?", ["our distribution", "shared factories", "buying power"]], ["Is ₹300 crore fair?", ["value on its own", "plus the gains", "cost of building instead"]], ["Can we make it work?", ["keeping key people", "funding", "merging systems"]]],
      why: "It covers the target, the gains, the price and the hard part after signing. The cost of building your own brand is a sharp thing to compare with." },
    { t: [["Strengths", ["brand"]], ["Weaknesses", ["old plant"]], ["Opportunities", ["new states"]], ["Threats", ["big rivals"]]],
      why: "A SWOT sorts facts into four boxes. It doesn’t lead to a decision, and the price isn’t in it at all." },
    { t: [["Extra sales", ["more shops"]], ["Lower costs", ["shared plants"]], ["Tax", ["possible savings"]]],
      why: "This looks only at the gains from combining. It takes for granted that the brand is healthy, and it never asks about the price." }
  ] },
{ id: "coaching", topic: "growth", title: "Doubling a chain of coaching centres",
  q: "A chain of coaching centres sells ₹200 crore a year and wants ₹400 crore in three years. How?",
  o: [
    { t: [["Size the gap", ["where today’s growth takes us", "what’s left to find"]], ["More from today’s centres", ["fill empty seats", "fees", "extra courses"]], ["New places", ["more cities", "franchises"]], ["New offers", ["online classes", "work with schools", "buy a rival"]]],
      why: "It starts by sizing the gap, so you know how bold to be. Then it moves from the safest source of growth to the riskiest." },
    { t: [["Online", ["live classes"]], ["Offline", ["new centres"]], ["Marketing", ["adverts", "social media"]]],
      why: "Marketing isn’t a third source of growth. It’s a tool for the other two. And getting more from today’s centres is missing." },
    { t: [["Today’s students", ["sell more courses"]], ["Today’s courses", ["raise fees"]], ["Today’s cities", ["add seats"]]],
      why: "All three branches are about the business as it is. Doubling in three years means growing about 26% a year, and that will probably need something new." }
  ] },
{ id: "library", topic: "unconventional", title: "Twice as many library visitors",
  q: "A city’s public library wants twice as many visitors. How would you think about it?",
  o: [
    { t: [["Do people know about it?", ["students", "families", "older people"]], ["Can they get there?", ["opening hours", "distance", "joining rules"]], ["Is it worth the trip?", ["books", "seats and wifi", "events"]], ["Do they come back?", ["visits per member", "reminders"]]],
      why: "It walks through a visitor’s journey, and each step can lose people. Find the step that loses most, and you know what to fix." },
    { t: [["Rivals", ["bookshops"]], ["Suppliers", ["publishers"]], ["Buyers", ["readers"]], ["Substitutes", ["phones"]], ["New entrants", ["cafés"]]],
      why: "Five forces explains why an industry makes money. This library isn’t short of profit, it’s short of visitors." },
    { t: [["Students", ["exam season"]], ["Children", ["story time"]], ["Adults", ["evenings"]], ["Readers", ["novels"]]],
      why: "The groups overlap: a student can also be a child or a reader. And listing visitors doesn’t explain why people stay away." }
  ] }
];

/* ------------------------------------------------------------------ chart drills */
// chart kinds: stack (columns), line, bars (horizontal), fall (a bridge from one total to another), cols, dots.
// o: the first option is the best one (the page shuffles them): [what you say, what is good or wrong about it].
window.EXHIBITS = [
{ id: "channels", title: "Growing sales at a kitchenware brand", level: "Easy",
  ctx: "A kitchenware brand asks why it should change anything. Sales grow every year.",
  chart: { kind: "stack", title: "Sales by channel, ₹ crore", x: ["2023", "2024", "2025", "2026"], s: [["Stores", [80, 78, 75, 72]], ["Online", [10, 18, 30, 44]]] },
  o: [
    ["All the growth comes from online, and store sales slip every year. Next I’d ask whether an online sale earns as much as a store sale.", "It finds the story under the total, and it says what to look at next."],
    ["Sales grew from ₹90 crore to ₹116 crore, so the business is healthy.", "True, but it stops at the total. The total hides that stores, still 62% of sales, are shrinking."],
    ["Online is taking sales from the stores, so the brand should stop selling online.", "The chart can’t show that. Stores lost ₹8 crore while online gained ₹34 crore, so most online sales can’t have come from the stores."]
  ],
  calc: { q: "What share of sales was online in 2026?", u: "%", v: 37.9, tol: 1, how: "44 ÷ 116 ≈ 38%" } },
{ id: "steel", title: "Prices and costs at a furniture maker", level: "Moderate",
  ctx: "A maker of steel furniture says, “We raise our prices every year, so margins can’t be the problem.”",
  chart: { kind: "line", title: "Cost of steel and our selling price, 2022 = 100", x: ["2022", "2023", "2024", "2025"], s: [["Cost of steel", [100, 108, 119, 130]], ["Our price", [100, 104, 108, 112]]], min: 90 },
  o: [
    ["Steel went up 30% and prices only 12%, so each unit probably earns less every year. I’d check how much of our cost is steel.", "It compares the two lines, says what that does to profit, and names the number it still needs."],
    ["Prices and costs are both rising, so margins are stable.", "Both rise, but at very different speeds. The gap between the lines is the whole story."],
    ["Costs are above prices, so the company sells at a loss.", "Both lines are indexes. They start at 100 whatever the rupee amounts, so you can’t read a loss from them."]
  ],
  calc: { q: "In 2022 a table sold for ₹100, with ₹50 of steel and ₹30 of other costs that haven’t changed. What is the profit on it in 2025?", u: "₹", v: 17, tol: 0, how: "Price ₹112 − steel ₹65 − other costs ₹30 = ₹17, down from ₹20" } },
{ id: "complaints", title: "Complaints at a grocery app", level: "Easy",
  ctx: "A grocery delivery app wants fewer complaints next month.",
  chart: { kind: "bars", title: "Complaints last month, by reason", x: ["Late delivery", "Wrong item", "Damaged item", "Slow refund", "Rude staff"], s: [["Complaints", [420, 130, 110, 80, 60]]] },
  o: [
    ["Late deliveries cause more than half of all complaints. I’d start there and ask which step makes them late.", "It names the biggest cause, gives its share and says what to ask next."],
    ["There are five kinds of complaint, so the app needs five projects.", "That puts equal effort into unequal problems. The other four together are still fewer than the late deliveries."],
    ["The app is nearly always late.", "420 complaints say nothing about how often it’s late until you know how many orders there were."]
  ],
  calc: { q: "If complaints about late deliveries halve, by how much does the total fall?", u: "%", v: 26.25, tol: 1, how: "210 of 800 complaints, about 26%" } },
{ id: "shoes", title: "A falling margin nobody can explain", level: "Moderate",
  ctx: "A shoe company’s margin has fallen. Both product managers say, “My margin is the same as before”: 30% on premium shoes, 10% on basic ones.",
  chart: { kind: "stack", title: "Share of sales, %", x: ["2023", "2025"], s: [["Premium", [60, 40]], ["Basic", [40, 60]]] },
  o: [
    ["Both managers are right. Sales moved towards basic shoes, which earn a third as much, and that pulls the average down.", "It explains how the total can fall when no part did. This is called a mix effect, and it’s a favourite in interviews."],
    ["Someone’s figures are wrong, because a total can’t fall when its parts don’t.", "It can. The company’s margin is a weighted average, and the weights changed."],
    ["Basic shoes lose money, so drop them.", "They earn 10%. Dropping them loses that profit, unless their buyers move up to premium."]
  ],
  calc: { q: "What is the company’s margin in 2025?", u: "%", v: 18, tol: 0, how: "40% × 30% + 60% × 10% = 18%, down from 22%" } },
{ id: "detergent", title: "Was the price cut worth it?", level: "Moderate",
  ctx: "A detergent maker cut its prices last year to win customers. Profit fell.",
  chart: { kind: "fall", title: "Profit from 2024 to 2025, ₹ crore", x: ["2024", "Lower prices", "More volume", "Materials", "Other", "2025"], s: [["Profit", [50, -10, 6, -9, 1, 38]]] },
  o: [
    ["The price cut cost ₹10 crore and won back only ₹6 crore in volume. Dearer materials took another ₹9 crore.", "It weighs the price cut against what it brought in, and keeps materials as a separate problem."],
    ["Materials are the main problem.", "Materials took ₹9 crore and the price cut took ₹10 crore. The price cut was also the company’s own choice."],
    ["The price cut worked, because volume went up.", "Volume did rise, but it earned back only ₹6 crore of the ₹10 crore the company gave away."]
  ],
  calc: { q: "By how much did profit fall?", u: "%", v: 24, tol: 0.5, how: "12 ÷ 50 = 24%" } },
{ id: "resort", title: "Forty more rooms at a beach resort?", level: "Moderate",
  ctx: "A beach resort loses money over the year. Its owner wants to build 40 more rooms because December is always full.",
  chart: { kind: "cols", title: "Rooms filled each month, %", x: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], s: [["Rooms filled", [85, 80, 60, 40, 45, 35, 30, 35, 40, 65, 80, 90]]], max: 100 },
  o: [
    ["The resort is less than half full for six months. It needs guests from April to September more than it needs rooms.", "It looks at the whole year and turns the owner’s idea into a better question."],
    ["December is 90% full, so more rooms would pay off.", "One month isn’t a year. The new rooms would stand empty for most of it."],
    ["Bookings are collapsing, from 85% in January to 30% in July.", "That is the season, not a trend: December is back at 90%. Compare each month with the same month last year."]
  ],
  calc: { q: "Roughly how full is the resort over the whole year?", u: "%", v: 57, tol: 3, how: "The twelve months add up to 685, and 685 ÷ 12 ≈ 57%" } },
{ id: "app", title: "From download to first order", level: "Moderate",
  ctx: "A food app wants more first orders and plans a big advertising campaign to get more downloads.",
  chart: { kind: "bars", title: "People reaching each step", x: ["Downloaded", "Signed up", "Filled a basket", "Reached payment", "Paid"], s: [["People", [100000, 60000, 30000, 24000, 9600]]], ordered: 1 },
  o: [
    ["Six in ten people who reach payment give up there. I’d fix that before paying for more downloads.", "These people want to buy, so they’re the cheapest to win back. And every future download will gain from the fix."],
    ["The biggest loss is at sign-up, where 40,000 people drop out.", "That is the largest number, but someone who has only just downloaded an app isn’t committed. Look at the rate, and at how close people are to buying."],
    ["Fewer than one in ten downloads ends in an order, so the app needs more downloads.", "More downloads would leak away at the same step, and the app would pay for every one of them."]
  ],
  calc: { q: "If 70% of the people who reach payment paid, how many more orders would there be?", u: "orders", v: 7200, tol: 0, how: "24,000 × 70% = 16,800, and 16,800 − 9,600 = 7,200" } },
{ id: "plants", title: "Which plant should worry the board?", level: "Challenging",
  ctx: "A packaging company has five plants. The board wants to close the one with the highest cost per unit.",
  chart: { kind: "dots", title: "Cost per unit (₹) against units made a month (thousands)", xl: "Units made a month, thousands", yl: "Cost per unit, ₹", p: [["A", 20, 95], ["B", 40, 80], ["C", 60, 72], ["D", 80, 68], ["E", 60, 90]], xr: [0, 100], yr: [50, 110] },
  o: [
    ["Plant A costs the most because it is small. Plant E is the odd one: the same size as C, but ₹18 more a unit. I’d look at E first.", "It sees the pattern, then the plant that breaks it. That’s where something can be fixed."],
    ["Plant A has the highest cost, so close it.", "A is the smallest plant, and small plants cost more per unit. That is about size, not about bad management."],
    ["Bigger is always cheaper, so move everything into D.", "Four plants fit that pattern, but E doesn’t. It also ignores transport, and whether D has any room."]
  ],
  calc: { q: "What would the company save a month if E matched C’s cost?", u: "₹ lakh", v: 10.8, tol: 0.3, how: "₹18 × 60,000 units = ₹10.8 lakh" } }
];

/* ------------------------------------------------------------------ guesstimates */
// f: the chain, one factor a row: [what, × or ÷, our number, unit, why]. Our estimate = the chain × k.
// ask: what to settle first · check: a second way to look at it · moves: the assumption that matters most.
window.GUESS = [
{ id: "tea", level: "Easy", way: "Demand side", q: "How many cups of tea do Mumbai’s street stalls sell in a day?", u: "lakh cups", k: 1,
  ask: "Cups, not rupees. Stalls and small shops only: no homes, offices or cafés.",
  f: [["People in Mumbai", "×", 2, "crore", "A round number worth remembering."], ["Share who buy tea outside on a given day", "×", 25, "%", "About half the city are working adults, and perhaps half of those stop for a tea."], ["Cups each", "×", 1.5, "cups", "One for most people, two or three for drivers and shopkeepers."]],
  check: "A busy stall sells about 400 cups a day. 75 lakh ÷ 400 is about 19,000 stalls, or one for every 1,000 people. That fits a city with a stall on most corners.",
  moves: "The share who buy outside. At 15% the answer drops to 45 lakh." },
{ id: "bags", level: "Easy", way: "Demand side", q: "How much do Indian families spend on school bags in a year?", u: "₹ crore", k: 0.01,
  ask: "In rupees, for school children only. No college or office bags.",
  f: [["Children in school", "×", 25, "crore", "Twelve years of school × 2.3 crore children born each year is nearly 28 crore. Some drop out."], ["Share who get a new bag in a year", "×", 40, "%", "A bag lasts two to three years."], ["Price of a bag", "×", 500, "₹", "Less in villages, more in big cities."]],
  check: "That is ₹200 a child, or about ₹170 a household. For one bag every two or three years, that is believable.",
  moves: "The price. If the average is ₹300, the market is ₹3,000 crore." },
{ id: "umbrellas", level: "Easy", way: "Stock ÷ life", q: "How many umbrellas are sold in Kerala in a year?", u: "lakh", k: 0.01,
  ask: "Units, not rupees. Kerala only, every kind of umbrella.",
  f: [["People in Kerala", "×", 350, "lakh", "About 3.5 crore."], ["Share with their own umbrella", "×", 70, "%", "Almost everyone except small children."], ["Years one lasts", "÷", 2, "years", "Lost on a bus or blown inside out."]],
  check: "At ₹300 each, that’s about ₹370 crore a year, or ₹105 a person. Reasonable in a state where it rains for months.",
  moves: "How long one lasts. At three years, the answer drops to about 80 lakh." },
{ id: "sweets", level: "Easy", way: "Demand side", q: "How much does India spend on sweets for Diwali?", u: "₹ crore", k: 0.01,
  ask: "Bought sweets, in rupees, for this festival only. Homemade ones don’t count.",
  f: [["Households in India", "×", 30, "crore", "140 crore people at four to five a home."], ["Share that buy sweets", "×", 60, "%", "Not every home celebrates, and some make their own."], ["Sweets each home buys", "×", 1.5, "kg", "A box for the family and a box or two as gifts."], ["Price", "×", 500, "₹ a kg", "₹300 at a small shop, ₹1,000 for cashew sweets."]],
  check: "That’s ₹750 for each home that buys, and about ₹100 a person across the country. Believable for the biggest festival of the year.",
  moves: "The kilos per home. Offices also give boxes to their staff, which this leaves out." },
{ id: "landings", level: "Moderate", way: "Capacity", q: "How many planes land at Delhi airport in a day?", u: "landings", k: 0.01,
  ask: "Landings only, not take-offs. All terminals, passengers and cargo.",
  f: [["Runways in use at once", "×", 3, "runways", "The airport has four, and rarely uses all of them together."], ["Landings and take-offs on each, an hour", "×", 25, "flights", "One every two to three minutes."], ["Busy hours a day", "×", 20, "hours", "It never closes, but the small hours are quiet."], ["Share that are landings", "×", 50, "%", "Every plane that lands also leaves."]],
  check: "The airport handles about 8 crore passengers a year, or 2.2 lakh a day. At 150 to a plane, that’s nearly 1,500 flights, so about 730 landings. Very close.",
  moves: "How many flights a runway takes in an hour. At 30, the answer is 900." },
{ id: "pizza", level: "Moderate", way: "Demand side", q: "How many pizzas are sold in Hyderabad on a Saturday?", u: "pizzas", k: 10,
  ask: "Restaurants and delivery. Frozen pizzas at home don’t count.",
  f: [["People in Hyderabad", "×", 1, "crore", "A round number."], ["Share who can afford one now and then", "×", 40, "%", "Upper-income homes and part of the middle."], ["Share of those who eat pizza in a week", "×", 10, "%", "About once every ten weeks each."], ["Share of the week’s pizzas eaten on Saturday", "×", 25, "%", "One day in seven would be 14%, but the weekend is busier."], ["People sharing a pizza", "÷", 2, "people", "Between a small one alone and a large one for four."]],
  check: "250 outlets selling 200 pizzas each gives the same number. That’s 20 an hour for ten hours: busy, but it is a Saturday.",
  moves: "How often people eat it. If 15% have one in a week, the answer is 75,000." },
{ id: "dhaba", level: "Moderate", way: "Capacity", q: "What does a busy highway dhaba sell in a year?", u: "₹ crore", k: 1e-7,
  ask: "Sales, not profit. One dhaba, food and drinks only.",
  f: [["Seats", "×", 100, "seats", "About 25 tables for four."], ["Customers per seat in a day", "×", 3, "people", "Full at lunch and dinner, nearly empty in between."], ["Spent per person", "×", 180, "₹", "A plate, some tea or lassi, perhaps a sweet."], ["Days open", "×", 360, "days", "Closed for a festival or two."]],
  check: "300 customers over 12 hours is 25 an hour, or about eight cars an hour with three people each. A busy place manages that.",
  moves: "How often a seat is used. At two people a day, sales are ₹1.3 crore." },
{ id: "dentists", level: "Moderate", way: "Demand ÷ capacity", q: "How many dentists can Jaipur keep busy?", u: "dentists", k: 1000,
  ask: "Full-time dentists with enough patients, not everyone who has the degree.",
  f: [["People in Jaipur", "×", 40, "lakh", "One of India’s larger second-tier cities."], ["Share who see a dentist in a year", "×", 15, "%", "Most people go only when it hurts."], ["Visits each", "×", 2, "visits", "A check and a treatment."], ["Patients a dentist sees in a day", "÷", 10, "patients", "Half an hour to an hour each."], ["Working days a year", "÷", 300, "days", "Six days a week, minus holidays."]],
  check: "That is one dentist for every 10,000 people. Richer countries have several times as many, which fits, because people there go for check-ups.",
  moves: "The share who go at all. If one person in three went, the city would need almost 900." },
{ id: "cafe", level: "Moderate", way: "Capacity", q: "How many drinks does one airport coffee counter sell in a day?", u: "drinks", k: 0.01,
  ask: "One counter with two tills. Hot and cold drinks, no food.",
  f: [["Tills", "×", 2, "tills", "Given in the question."], ["Orders each can take in an hour", "×", 40, "orders", "One every 90 seconds."], ["Hours open", "×", 20, "hours", "Early flights to late ones."], ["Share of that time they’re busy", "×", 40, "%", "A rush before each wave of flights, quiet in between."], ["Drinks per order", "×", 1.3, "drinks", "Mostly one, sometimes two."]],
  check: "At ₹300 a drink, that’s ₹2.5 lakh a day, or about ₹9 crore a year. High for a café, but airports are busy and their rent is high too.",
  moves: "How busy the counter is. At 25%, it sells about 500." },
{ id: "diapers", level: "Moderate", way: "Demand side", q: "How many disposable diapers does India use in a day?", u: "crore", k: 0.01,
  ask: "For babies only, not adults. Disposable ones, not cloth.",
  f: [["Babies born in a year", "×", 2.3, "crore", "Worth remembering: it helps with many guesstimates."], ["Years a child wears them", "×", 2, "years", "Most are done at about two."], ["Share who use disposables", "×", 25, "%", "Common in cities, rare in villages."], ["Diapers a day", "×", 2.5, "diapers", "Many homes use one only at night or for going out."]],
  check: "At ₹8 each, that’s about ₹8,400 crore a year, or ₹600 a month for each baby who uses them. That fits a middle-class budget.",
  moves: "The share who use disposables, which is much higher in cities than in villages." },
{ id: "gyms", level: "Moderate", way: "Demand side", q: "How many people in Bengaluru pay for a gym?", u: "lakh", k: 1e-4,
  ask: "Paying members today, not people who joined and gave up. Gyms only, no yoga studios.",
  f: [["People in Bengaluru", "×", 1.2, "crore", "A round number."], ["Share aged 18 to 45", "×", 45, "%", "A young city with many workers from elsewhere."], ["Share of those who can afford it", "×", 35, "%", "About ₹1,500 a month is a lot for most homes."], ["Share of those who join", "×", 10, "%", "Many say they will. Few do."]],
  check: "A local gym has about 200 members, so that’s around 950 gyms, a bit more than one for every square kilometre of the city. Believable.",
  moves: "The share who join. At 5%, it’s under 1 lakh." },
{ id: "pumps", level: "Challenging", way: "Demand ÷ capacity", q: "How many petrol pumps does Bengaluru need?", u: "pumps", k: 100,
  ask: "“Need” points to demand: the fuel used, divided by what one pump can sell. Petrol and diesel, road vehicles only.",
  f: [["Vehicles in daily use", "×", 70, "lakh", "1.2 crore people, and most homes have a two-wheeler."], ["Fuel each uses in a week", "×", 5, "litres", "Two or three litres for a scooter, ten for a car, far more for a bus."], ["Days in a week", "÷", 7, "days", "To get to one day."], ["Fuel one pump sells in a day", "÷", 8, "thousand litres", "About 1,000 customers buying eight litres each."]],
  check: "From the supply side: 700 km² of city with a pump for every 1 to 1.2 km² gives 600 to 700. The two routes agree.",
  moves: "Fuel per vehicle, because it mixes scooters with buses. At four litres, 500 pumps would do." },
{ id: "lights", level: "Challenging", way: "Area × density", q: "How many street lights does Chennai have?", u: "lakh", k: 1e-5,
  ask: "Lights on public roads inside the city, not in parks, campuses or suburbs.",
  f: [["Area of the city", "×", 430, "km²", "The city corporation only."], ["Road in each km²", "×", 13, "km", "A road every 150 metres in both directions."], ["Lights on each km of road", "×", 40, "lights", "One every 25 metres."]],
  check: "With about 1 crore people, that’s one light for every 45, or one for every ten homes. That looks right for a city street.",
  moves: "How dense the roads are. Old areas have a lane every 50 metres, new ones far fewer." },
{ id: "sheets", level: "Challenging", way: "Stock ÷ life", q: "How many bed sheets does a 200-room hotel buy in a year?", u: "sheets", k: 1,
  ask: "Sheets only, no towels or pillowcases. A normal year, not the opening.",
  f: [["Rooms", "×", 200, "rooms", "Given in the question."], ["Beds in a room", "×", 1.3, "beds", "Mostly one large bed, some rooms with two."], ["Sheets on a bed", "×", 2, "sheets", "One under you, one over you."], ["Sets for each bed", "×", 3, "sets", "One on the bed, one in the wash, one on the shelf."], ["Years a sheet lasts", "÷", 1.5, "years", "Each is washed about 85 times a year and wears thin after 120 to 130 washes."]],
  check: "At ₹800 a sheet, that’s about ₹8 lakh a year, or ₹4,200 a room. Small next to what a room earns.",
  moves: "How long a sheet lasts. Better cloth costs more and lasts longer, which could make a small case of its own." },
{ id: "balls", level: "Moderate", way: "Volume", q: "How many cricket balls fit in an auto-rickshaw?", u: "balls", k: 1e4,
  ask: "Fill the space inside with the seats left in, and imagine the sides are closed.",
  f: [["Space inside", "×", 2.5, "m³", "About 1.3 m wide, 1.5 m long and 1.3 m high."], ["Share the balls can fill", "×", 62, "%", "Round things leave gaps between them."], ["Volume of one ball", "÷", 200, "cm³", "It’s about 7 cm across."]],
  check: "7,750 balls at 160 g each weigh over 1,200 kg. They would fit, but the rickshaw wouldn’t move.",
  moves: "The space inside. Picture yourself sitting in one and measure with your arms." }
];

/* ------------------------------------------------------------------ 14-day plan */
// x: tasks. ['l', lesson id] · ['p', mock id] · ['r', page, text] · ['t', text]
window.PLAN = [
  { t: "How a case runs", x: [["l", "scoring"], ["l", "flow"], ["l", "clarify"], ["l", "mece"], ["r", "structures", "Pick the best structure, three rounds"]] },
  { t: "Profit", x: [["l", "pnl"], ["l", "invest"], ["l", "profitability"], ["p", "bakery"], ["r", "maths", "One maths sprint"]] },
  { t: "Costs and your first estimates", x: [["l", "cost"], ["l", "g-method"], ["p", "delivery"], ["p", "orders"], ["r", "guesstimates", "One guesstimate on your own"]] },
  { t: "Entering a market", x: [["l", "market-entry"], ["l", "fw-porter"], ["l", "fw-pestel"], ["p", "coffee"], ["p", "purifier"]] },
  { t: "Pricing and quick maths", x: [["l", "pricing"], ["l", "m-mental"], ["l", "m-growth"], ["p", "bus"], ["r", "maths", "One maths sprint"]] },
  { t: "Growth", x: [["l", "growth"], ["l", "fw-matrices"], ["p", "spices"], ["r", "guesstimates", "One guesstimate on your own"]] },
  { t: "Look back", x: [["r", "progress", "Find your weakest skill and topic"], ["r", "interview", "Two interviews in that topic"], ["l", "partner"]] },
  { t: "Launches and deals", x: [["l", "npl"], ["l", "ma"], ["l", "valuation"], ["p", "millet"], ["p", "cement"]] },
  { t: "Cases that fit no framework", x: [["l", "unconventional"], ["l", "m-charts"], ["p", "metro"], ["r", "exhibits", "Three charts"]] },
  { t: "Industries", x: [["l", "ind-consumer"], ["l", "ind-fin"], ["l", "casebook-use"], ["r", "find-a-case", "Two casebook cases with a partner"]] },
  { t: "A strong finish", x: [["l", "synthesis"], ["l", "dos"], ["p", "labs"], ["r", "interview", "One interview, any topic"]] },
  { t: "Harder cases", x: [["p", "hotel"], ["p", "streaming"], ["r", "exhibits", "Three charts"]] },
  { t: "Two full interviews", x: [["l", "fit"], ["r", "interview", "Two interviews back to back, then read both recaps"]] },
  { t: "A light day", x: [["l", "g-data"], ["r", "maths", "One sprint to warm up"], ["t", "Reread your best recap, pack your bag and sleep early"]] }
];
