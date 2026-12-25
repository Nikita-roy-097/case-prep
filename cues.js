// Play mode: what to do at each of the candidate's turns in a mock case (mocks.js), in order.
// Each cue is [skill, instruction, check?]. 0 marks a turn that needs no answer ("May I take a minute?").
// check: { q: what to enter, v: the answer, tol: how far off is still right } or { q, v, lo, hi } for an open estimate.
window.CUES = {
bakery: [
  ["clarifying", "Recap the problem in a sentence or two, with the numbers."],
  ["clarifying", "Ask two or three questions. What do you need to know about the goal, and about what has changed?"],
  0,
  ["structuring", "Lay out your structure, then say where you would start and why."],
  ["analysis", "Read the exhibit. What stands out, and what do you want to see next?"],
  ["math", "How much of the ₹1.1 crore fall does the shift to delivery apps explain?", { q: "Profit lost because of the shift, in ₹ crore", v: 1.1, tol: 0.06 }],
  ["insight", "Give two or three things she could do, and say which comes first."],
  ["insight", "Name the main risks, and how you would test the idea before going all in."],
  ["synthesis", "Thirty seconds for the founder. Answer first."]
],
tyres: [
  ["structuring", "Margin fell from 15% to 9%. How would you break the problem down?"],
  ["insight", "Brainstorm, but in groups. What could push up a tyre maker’s costs?"],
  ["analysis", "What explains the rise in cost, and what does that make you suspect?"],
  ["math", "Work out the average price today, then the margin on each tyre.", { q: "Margin per tyre today, in ₹", v: 90, tol: 1 }],
  ["math", "Work it through step by step.", { q: "New margin per tyre, in ₹", v: 140, tol: 2 }],
  ["synthesis", "Tell the CEO what to do, and name the main risk."]
],
delivery: [
  ["clarifying", "Recap the case, then ask the two questions that matter most."],
  ["structuring", "How would you break down delivery cost per order?"],
  ["analysis", "Where is the gap? Say what drives it and what you want to see next."],
  ["analysis", "Connect this table to the cost gap. Which drivers explain it?"],
  ["insight", "What would you change, and how close does that get us to ₹45?"],
  ["math", "Size the prize for a full year.", { q: "Yearly saving, in ₹ crore", v: 21.9, tol: 0.6 }],
  ["insight", "What could go wrong, and how would you limit it?"],
  ["synthesis", "Wrap up in under a minute: cause, fix, value, next step."]
],
purifier: [
  ["clarifying", "Recap, then pin down the scope of the decision."],
  ["structuring", "What would you have to believe before saying yes? Say where you start."],
  ["math", "Size the market: households, who can afford one, how many own one, how often they buy.", { q: "Your yearly market, in ₹ crore", v: 400, lo: 200, hi: 800 }],
  ["math", "Take ₹400 crore today and 15% growth a year. Work out the market in five years, then the share that ₹300 crore implies.", { q: "Share needed, in %", v: 37, tol: 3 }],
  ["analysis", "Look at the competitors. What share is realistic for this client?"],
  ["insight", "Enter or not? Take a position and say how."],
  ["insight", "Name the risks that matter most here."],
  ["synthesis", "Summarise for the board."]
],
coffee: [
  ["structuring", "What would you look at before saying yes or no? Three or four areas are enough."],
  ["math", "Work out one café’s monthly profit, then the payback.", { q: "Payback, in months", v: 44, tol: 4 }],
  ["math", "Turn the question around: how much does each café have to sell?", { q: "Orders a day needed", v: 200, tol: 4 }],
  ["analysis", "How would you judge whether that volume is realistic?"],
  ["synthesis", "Make your recommendation."]
],
cgm: [
  ["clarifying", "Recap, then ask about the goal and the customer."],
  ["structuring", "How do you approach a price? Name the views you would combine."],
  ["analysis", "Use these facts to set a floor and a ceiling."],
  ["math", "Compare profit per 100 target users at each price.", { q: "The price that earns the most, in ₹", v: 3000, tol: 0 }],
  ["insight", "Answer the pushback. Is there a way to get both profit and reach?"],
  ["analysis", "What would you measure, and what would make you change course?"],
  ["synthesis", "Give your final answer, with the numbers behind it."]
],
bus: [
  ["structuring", "What sets the lowest fare, what sets the highest, and what else matters?"],
  ["math", "Find the break-even fare.", { q: "Break-even fare, in ₹", v: 250, tol: 0 }],
  ["math", "Compare profit per trip at each fare.", { q: "The fare with the highest profit, in ₹", v: 500, tol: 0 }],
  ["insight", "Is the highest number always the right answer? Decide, and defend it."]
],
spices: [
  ["clarifying", "Recap, work out the yearly growth this target implies, and ask your questions."],
  ["math", "How far does today’s business get us? Size the gap, then say where growth could come from.", { q: "The gap in year five, in ₹ crore", v: 132, tol: 5 }],
  ["analysis", "Rank the options. What is the fairest way to compare them?"],
  ["insight", "Answer the challenge: why not take the biggest option?"],
  ["insight", "Be honest about the weak spots in your own plan."],
  ["synthesis", "Summarise for the promoters."]
],
saas: [
  ["structuring", "What adds to recurring revenue, and what takes away from it?"],
  ["math", "New revenue minus lost revenue, one segment at a time.", { q: "Net new revenue, in ₹ crore", v: 5.9, tol: 0.4 }],
  ["analysis", "Say it in one sentence: what is really going on?"],
  ["insight", "Half of them leave for one reason. What would you do about it, and what else?"],
  ["math", "Say onboarding halves the loss of small customers, and new mid-sized customers double. What do you get?", { q: "Net new revenue then, in ₹ crore", v: 23, tol: 1 }],
  ["synthesis", "Final recommendation, with the first step."]
],
cement: [
  ["clarifying", "Recap, then ask what the client could do instead of buying."],
  ["structuring", "How would you assess the deal?"],
  ["math", "Work out yearly EBITDA today, and under the client.", { q: "EBITDA under the client, in ₹ crore", v: 153, tol: 2 }],
  ["math", "Use the multiple to value the plant both ways. Compare with building one.", { q: "Value under the client, in ₹ crore", v: 1836, tol: 30 }],
  ["insight", "Decide. What would you offer, and when would you walk away?"],
  ["insight", "Think past the signing. What could go wrong?"],
  ["synthesis", "Summarise for the board."]
],
labs: [
  ["structuring", "List what you would check, in a sensible order."],
  ["math", "EBITDA first, then the multiple.", { q: "How many times EBITDA is the fund paying?", v: 25, tol: 0 }],
  ["math", "Work back from tripling the money.", { q: "EBITDA needed in five years, in ₹ crore", v: 150, tol: 1 }],
  ["analysis", "Which levers get there, and how realistic are they?"],
  ["insight", "Give the fund a view on the price, with numbers."],
  ["insight", "Name the risks that matter most here."],
  ["synthesis", "Invest or not, and on what terms?"]
],
millet: [
  ["clarifying", "Recap, then ask why this product and why now."],
  ["structuring", "Lay out the launch plan, starting with the customer."],
  ["insight", "Choose a price and defend it with a comparison."],
  ["math", "How many packs cover the marketing?", { q: "Packs a year, in crore", v: 2, tol: 0 }],
  ["analysis", "Is that a lot? Compare it with something we already know."],
  ["insight", "Pick the channels, and say which comes first."],
  ["analysis", "What would you measure in the first three months?"],
  ["synthesis", "Summarise the launch in under a minute."]
],
gigcard: [
  ["structuring", "What would you need to know before deciding?"],
  ["math", "Narrow down from 1 crore workers. State each assumption.", { q: "Cards in three years, in lakh", v: 3, lo: 1, hi: 8 }],
  ["math", "A quick one.", { q: "Yearly profit, in ₹ crore", v: 45, tol: 0 }],
  ["analysis", "Stress-test it. What if losses are three times as high?"],
  ["insight", "How would you keep those losses down?"],
  ["synthesis", "Launch or not? Set a condition for growing it."]
],
metro: [
  ["clarifying", "Recap, then ask where and when the queues form."],
  ["structuring", "Follow one passenger from the street to the platform. What do you compare at each step?"],
  ["math", "Find the bottleneck.", { q: "People an hour who can’t get through security", v: 1200, tol: 0 }],
  ["insight", "Fix it within three months, without construction."],
  ["insight", "Two more ideas, cheaper ones."],
  ["synthesis", "Summarise."]
],
vaccines: [
  ["structuring", "Why might coverage be low? Sort the reasons into groups."],
  ["analysis", "What stands out in the survey?"],
  ["math", "Work out the gap.", { q: "More children to vaccinate each year", v: 11200, tol: 0 }],
  ["math", "Apply each fix to the children it reaches, then add up.", { q: "Extra children vaccinated", v: 9200, tol: 200 }],
  ["insight", "You are still short. How would you close the rest of the gap?"],
  ["synthesis", "Summarise your plan."]
],
orders: [
  ["clarifying", "Settle the scope before you touch a number."],
  ["structuring", "Lay out your approach, then estimate how many people could order."],
  ["communication", "Defend your assumption, or flag it as one to test."],
  ["math", "How often do they order? Get to orders a day.", { q: "Orders a day, in lakh", v: 4.5, lo: 2, hi: 10 }],
  ["analysis", "Check it a second way."]
],
screen: [
  ["clarifying", "Ask what should be included."],
  ["structuring", "Lay out the equation, then start with seats and shows."],
  ["communication", "Explain the assumption in a sentence or two."],
  ["math", "Viewers in a year, then rupees per viewer.", { q: "Revenue a year, in ₹ crore", v: 5.9, lo: 3, hi: 12 }],
  ["analysis", "Which assumption moves the answer most?"]
],
hotel: [
  ["structuring", "Set out the possible reasons, then say what you would check first."],
  ["math", "Compare revenue per night then and now. What did the extra rooms cost in a year?", { q: "Extra cost a year, in ₹ lakh", v: 82, tol: 2 }],
  ["analysis", "Don’t answer yes or no too fast. What would you want to see?"],
  ["math", "Compare what each available room earns after the ₹1,500, then and now.", { q: "Lost per available room on a weekend night, in ₹", v: 1250, tol: 0 }],
  ["insight", "What could explain an odd decision like this?"],
  ["synthesis", "Give the owner clear steps, and size the biggest one."],
  ["insight", "Name the risk. How many guests could we lose and still be better off?"],
  ["communication", "Thirty seconds. Lead with the answer to the owner’s question."]
],
callcentre: [
  ["clarifying", "Recap, then ask what “unhappy customers” means here and what is off limits."],
  ["structuring", "Turn the cost into a formula. Which lever would you pull first?"],
  ["math", "Rank the reasons by cost, not by number of calls.", { q: "Cost of the most expensive reason, in ₹ crore", v: 40, tol: 0.5 }],
  ["insight", "Test the idea with numbers before you accept it or turn it down."],
  ["math", "Add up the three savings.", { q: "Total yearly saving, in ₹ crore", v: 43, tol: 1 }],
  ["insight", "Handle the people side with care."],
  ["analysis", "Put the actions in order, and find the assumption that could sink the target."],
  ["synthesis", "Sum up for the CEO in under a minute."]
],
charging: [
  ["clarifying", "Recap, then ask what success looks like."],
  ["structuring", "Set out what you would look at, and say where you start."],
  ["math", "Work from the four-year payback to the number of cars.", { q: "Cars a day needed", v: 7.7, tol: 0.4 }],
  ["insight", "Think about the driver, not only the charger."],
  ["analysis", "Sort the pumps into groups: now, later, not yet."],
  ["math", "Total cost, yearly profit, then payback. Count the shop too, at ₹295 a car.", { q: "Payback, in years", v: 2.6, tol: 0.2 }],
  ["insight", "Say what would break the plan, and at what point."],
  ["synthesis", "Recommend: where, how much, in what order, and what comes first."]
],
streaming: [
  ["structuring", "Name the trade-off, then list the numbers you would need."],
  ["math", "Work out what each kind of subscriber is worth to us.", { q: "Lost on each switcher a month, in ₹", v: 50, tol: 0 }],
  ["math", "Gains minus losses at each price.", { q: "Net gain a month at ₹70, in ₹ crore", v: 23, tol: 0.5 }],
  ["insight", "Find out when she would be right."],
  ["insight", "Keep the full plan worth paying for. How?"],
  ["synthesis", "Your answer for the CEO, with the number to watch."]
],
highway: [
  ["clarifying", "Restate the target as a number, then ask what limits you."],
  ["structuring", "No framework fits this one. Build a formula, or follow the process."],
  ["analysis", "What stands out, and what kind of problem is this really?"],
  ["math", "Choose what to fund, then add up the lives saved.", { q: "Deaths avoided in a year", v: 130, tol: 3 }],
  ["analysis", "Compare what each crore buys."],
  ["insight", "Keep the goal and change the route. What can start now?"],
  ["synthesis", "Summarise for the minister."]
],
acs: [
  ["clarifying", "Settle what counts and where."],
  ["structuring", "Lay out the equation before the numbers."],
  ["math", "Split the households, then count the ACs.", { q: "ACs in Delhi homes today, in lakh", v: 33, lo: 15, hi: 65 }],
  ["math", "Replacements plus growth, then add businesses.", { q: "ACs sold in a year, in lakh", v: 7.5, lo: 4, hi: 15 }],
  ["analysis", "Check it another way, and give a range."]
]
};
