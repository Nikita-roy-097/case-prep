// CaseKraft written cases: profitability. Original examples written for this site, in the style of consulting-club casebooks.
// None of the text comes from a casebook, and the companies are made up. mocks.js has the title, level and length of each case.
// flow lines: ["i", text] interviewer, ["c", text] a strong answer, ["n", text] coach’s note; a third item names an exhibit shown after the line.
// Below the cases: what to ask the student at each turn, in order: [skill, instruction, check?]. 0 marks a turn that needs no answer.
// check: { q: what to enter, v: the answer, tol: how far off is still right } or { q, v, lo, hi } for an open estimate.
window.CK_PLAY([

{
  id: "bakery",
  prompt: "Your client runs 12 bakery-cafés in Pune. Revenue has grown slightly over the last two years, from ₹30 crore to ₹31 crore, but profit has fallen from about ₹2.9 crore to ₹1.8 crore. The founder wants to know why, and what to do about it.",
  exhibits: {
    e1: { title: "Exhibit 1: Revenue by channel (₹ crore)", head: ["Channel", "Two years ago", "This year"], rows: [["In-store", "27.0", "18.6"], ["Delivery apps", "3.0", "12.4"], ["Total", "30.0", "31.0"]] },
    e2: { title: "Exhibit 2: Cost and profit per ₹100 of sales", head: ["Item", "In-store", "Delivery apps"], rows: [["Ingredients", "35", "35"], ["Staff and rent", "40", "25"], ["Other overheads", "14", "10"], ["App commission", "–", "25"], ["Packaging", "–", "7"], ["Profit", "11", "–2"]] }
  },
  flow: [
    ["c", "Let me make sure I have this right. A 12-outlet bakery chain in Pune has grown revenue from ₹30 crore to ₹31 crore in two years, yet profit has dropped from ₹2.9 crore to ₹1.8 crore, a fall of almost 40%. We need to find out why and fix it. Is that correct?"],
    ["i", "That’s right."],
    ["c", "A few clarifying questions. Does the founder have a target, such as getting profit back to where it was? Has anything changed in these two years: new outlets, new products or prices? And are other bakeries seeing the same thing?"],
    ["i", "She wants profit back to at least ₹2.9 crore within 18 months. Same 12 outlets, same menu, same menu prices. Competitors complain about margins too, but less than our client does."],
    ["n", "Good clarifying questions cover the objective, what changed, and whether the problem is the client’s alone. The last answer already hints that something specific to this client is going on."],
    ["c", "May I take a minute to put a structure together?"],
    ["i", "Go ahead."],
    ["c", "Profit is revenue minus costs, so I would look at both sides.\n\nRevenue: by outlet, by product, and by channel, since a bakery can sell in-store and through delivery apps.\nCosts: ingredients, staff, rent, overheads, and any costs that are new, such as app commissions or packaging.\n\nSince revenue is up while profit is down, my hypothesis is that either costs rose or the mix shifted towards lower-margin sales. I’d like to start by checking whether the revenue mix has changed."],
    ["i", "Good. Here is revenue by channel.", "e1"],
    ["c", "Delivery apps went from ₹3 crore, 10% of sales, to ₹12.4 crore, 40% of sales, while in-store sales fell from ₹27 crore to ₹18.6 crore. Customers seem to be moving online. Do we know how profitable each channel is?"],
    ["i", "Here is the cost per ₹100 of sales for each channel.", "e2"],
    ["c", "Every ₹100 sold in-store makes ₹11 of profit, but every ₹100 sold through the apps loses ₹2, mainly because of the 25% commission and ₹7 of packaging. So each rupee that moves from the store to an app costs us 13 paise of profit.\n\nLet me check whether that explains the whole drop. In-store sales fell by ₹8.4 crore, which loses 8.4 × 11%, about ₹0.92 crore of profit. App sales grew by ₹9.4 crore at minus 2%, another ₹0.19 crore. Together that is about ₹1.1 crore, the entire fall from ₹2.9 crore to ₹1.8 crore."],
    ["n", "The candidate quantified the root cause before recommending anything. Showing that the channel shift explains the full ₹1.1 crore is far stronger than saying “delivery apps are less profitable”."],
    ["i", "Good. So what should she do?"],
    ["c", "I see three levers.\n\nFirst, price: most restaurants charge more on apps than in-store. Raising app prices by about 10% on ₹12.4 crore of sales would add roughly ₹1.2 crore, enough to restore profit if volumes hold.\nSecond, cost: negotiate a lower commission given our volume, cut packaging cost, and design an app menu around higher-margin items.\nThird, channel: move regular customers to our own ordering, such as a WhatsApp or website order with store pickup, which avoids the commission.\n\nI would start with the price change because it is quick and large, then work on the other two."],
    ["i", "What are the risks?"],
    ["c", "Higher app prices could cut orders or lower our ranking on the apps, and the platforms may resist renegotiation. I would test the price rise in a few outlets first and watch order volumes for a month."],
    ["i", "Great. Please summarise for the founder."],
    ["c", "Profit fell by ₹1.1 crore because 30% of our sales moved from the store, where we make 11%, to delivery apps, where we lose 2% after commission and packaging. To recover it, raise app prices by about 10%, renegotiate commission and packaging costs, and build our own ordering for regular customers. Next step: a one-month price test in three outlets."]
  ],
  takeaways: [
    "When revenue is flat or rising but profit falls, check the mix before digging into every cost line.",
    "Unit economics per ₹100 of sales make channels easy to compare.",
    "Quantify how much of the drop your root cause explains before you recommend.",
    "Lead the summary with the answer, then the numbers, then the next step."
  ]
},

{
  id: "florist",
  prompt: "Your client owns six flower shops in Chennai. Sales have been steady at ₹50 lakh a month for two years, yet monthly profit has dropped from ₹8 lakh to ₹3 lakh. The owner wants to know where the money went and how to get it back.",
  exhibits: {
    e1: { title: "Exhibit 1: Monthly costs (₹ lakh)", head: ["Item", "Two years ago", "Today"], rows: [["Flowers", "20", "25"], ["Staff and rent", "17", "17"], ["Everything else", "5", "5"], ["Total", "42", "47"]] },
    e2: { title: "Exhibit 2: Stems a month (lakh)", head: ["Stems", "Two years ago", "Today"], rows: [["Bought, at ₹10 each", "2.0", "2.5"], ["Sold", "1.8", "1.8"], ["Thrown away", "0.2", "0.7"]] }
  },
  flow: [
    ["c", "Let me check I have this right. Six flower shops in Chennai, sales steady at ₹50 lakh a month, but profit down from ₹8 lakh to ₹3 lakh in two years.\n\nThree questions. Is the drop the same in all six shops? Has she changed anything, such as prices, suppliers or opening hours? And is there a goal, such as getting back to ₹8 lakh?"],
    ["i", "All six shops look alike, and prices are the same. She did change how she buys: a wholesaler now delivers twice a week, which saves her a trip to the market every morning. She’d like to be back near ₹8 lakh."],
    ["c", "Sales haven’t moved, so profit fell because costs rose by ₹5 lakh a month. I’d look at three groups: the flowers we buy, the staff and rent of the shops, and everything else, such as electricity and packing.\n\nFor flowers I’d go one step further: what a stem costs, and how many we buy for each one we sell. I’d start there, because the way she buys has changed."],
    ["i", "Here are the monthly costs.", "e1"],
    ["c", "Only one line moved. Flowers went from ₹20 lakh to ₹25 lakh a month, and that ₹5 lakh is the whole drop in profit. Since sales are flat, we’re paying more for flowers without selling more. Either each stem costs more, or we buy more stems than we sell. Can I see how many we buy and sell?"],
    ["i", "Here you are.", "e2"],
    ["n", "Flat sales with a higher bill for goods can only mean a higher price or more waste. Asking for both at once saves a question."],
    ["c", "A stem still costs ₹10, and we still sell 1.8 lakh of them. But we now buy 2.5 lakh instead of 2 lakh. We throw away 0.7 lakh stems a month, which is 28% of what we buy. It used to be 10%.\n\nAt ₹10 each, the waste costs ₹7 lakh a month instead of ₹2 lakh. That’s ₹5 lakh extra, exactly the profit that went missing."],
    ["i", "Why would waste go up like that?"],
    ["c", "Flowers last only a few days. When she bought every morning, she bought what she expected to sell that day. With two deliveries a week, each shop has to guess three or four days ahead, and by the third day the stock looks tired. So the cause is the twice-a-week delivery, not the staff or the shops."],
    ["i", "What should she do?"],
    ["c", "Go back to daily deliveries. If waste returns to 10%, she saves ₹5 lakh a month. Even if a van for the morning run costs ₹40,000 a month, she keeps ₹4.6 lakh of that, and profit is back at about ₹7.6 lakh.\n\nTwo smaller steps: sell flowers at half price on their third day instead of binning them, and let each shop order from its own sales of the week before. I’d try daily delivery in two shops for a month first, and count the stems in the bin every evening."]
  ],
  takeaways: [
    "If sales are flat and the bill for goods goes up, check the price per unit and the waste.",
    "Measure waste as a share of what you buy. A jump from 10% to 28% is hard to see in rupees alone.",
    "Ask what changed. The cause is often something that was meant to save time.",
    "For anything that spoils, small and frequent orders beat a few large ones."
  ]
},

{
  id: "furniture",
  prompt: "Your client sells sofas from a large shop in Ludhiana. Since last year there has been a “20% off” sale every single month. The shop sells a quarter more sofas than before, but the owner says there’s less money in the bank. What’s going on?",
  exhibits: {
    e1: { title: "Exhibit 1: The sofa business in a month", head: ["Item", "Before the sale", "Now"], rows: [["Price of a sofa", "₹25,000", "₹20,000"], ["Cost of a sofa, delivered", "₹18,000", "₹18,000"], ["Sofas sold", "200", "250"], ["Rent, staff and other fixed costs", "₹8 lakh", "₹8 lakh"]] }
  },
  flow: [
    ["i", "Which numbers would you ask for to find out?"],
    ["c", "Four numbers, before the sale and now: the price of a sofa, what it costs us, how many we sell, and the fixed costs of the shop.\n\nA discount cuts the money we make on every sofa, and it brings in extra buyers. So the question is whether the extra sofas make up for what we lose on each one. I expect they don’t, because a 20% lower price often takes away most of the margin."],
    ["i", "Here they are. What do they tell you?", "e1"],
    ["c", "Before the sale, each sofa left ₹25,000 − ₹18,000 = ₹7,000. With 200 sofas, that’s ₹14 lakh a month. After ₹8 lakh of fixed costs, the shop made ₹6 lakh.\n\nNow each sofa leaves only ₹20,000 − ₹18,000 = ₹2,000. With 250 sofas, that’s ₹5 lakh, so after fixed costs the shop loses ₹3 lakh a month. By the way, sales in rupees haven’t moved at all: 200 × ₹25,000 and 250 × ₹20,000 are both ₹50 lakh."],
    ["n", "Comparing the money left on each unit, and not the sales, is the whole case. The aside about unchanged sales shows the interviewer that you check the story from more than one side."],
    ["i", "How many sofas would the shop have to sell at the sale price to earn what it earned before?"],
    ["c", "It needs ₹14 lakh from sofas again. At ₹2,000 each, that’s ₹14 lakh ÷ ₹2,000 = 700 sofas a month. That is three and a half times the old number, against the 25% more it really got."],
    ["i", "Why did sales go up so little?"],
    ["c", "A sale works when it’s rare. If it runs every month, ₹20,000 is simply the price, so nobody hurries. A sofa is also something people buy once in ten years: a lower price makes them choose this shop over another, but it doesn’t make them buy two. And other shops have probably answered with sales of their own."],
    ["i", "So what should the owner do on Monday?"],
    ["c", "End the monthly sale. Even if the shop falls back to 200 sofas, it goes from losing ₹3 lakh a month to making ₹6 lakh.\n\nI’d keep two short sales a year, only for old models that take up space. To soften the change, I’d offer things that feel valuable but cost far less than ₹5,000, such as free assembly or paying in instalments. And I’d watch the number of sofas each week: at the full price the shop beats today’s result as long as it sells more than about 70 a month."]
  ],
  takeaways: [
    "Judge a discount by the money left on each unit, not by the units or the sales.",
    "A 20% discount on a 28% margin takes away more than two thirds of the profit on each sale.",
    "Work out how many more units you need to stand still. It ends most arguments about discounts.",
    "A sale that never ends is just a lower price."
  ]
},

{
  id: "schoolbus",
  prompt: "Your client runs 40 school buses in Nagpur. Parents pay a monthly fee for each child. Two years ago the company made ₹4 lakh a month. Now it loses ₹2 lakh a month, although the fee has gone up a little. The owner asks what to do.",
  exhibits: {
    e1: { title: "Exhibit 1: The business in a month", head: ["Item", "Two years ago", "Today"], rows: [["Children carried", "1,600", "1,200"], ["Fee per child", "₹1,400", "₹1,500"], ["Buses", "40", "40"], ["Cost of one bus, driver and fuel included", "₹46,000", "₹50,000"]] },
    e2: { title: "Exhibit 2: Children on each route today", head: ["Routes", "Number of buses", "Children on each bus"], rows: [["Busy routes", "24", "40"], ["Thin routes", "16", "15"]] }
  },
  flow: [
    ["c", "So, a school bus company with 40 buses in Nagpur has gone from making ₹4 lakh a month to losing ₹2 lakh, even with a higher fee.\n\nI’d like to know three things. How many children do we carry now, and how many two years ago? Has the cost of running a bus changed? And are we free to change the routes, or do contracts with the schools fix them?"],
    ["i", "We can change routes at the start of a term. Here are the numbers.", "e1"],
    ["c", "Sales fell from 1,600 × ₹1,400 = ₹22.4 lakh to 1,200 × ₹1,500 = ₹18 lakh, because we lost a quarter of the children. Costs went up from ₹18.4 lakh to ₹20 lakh, since we still run all 40 buses.\n\nA bus costs ₹50,000 and a child brings ₹1,500, so a bus needs 50,000 ÷ 1,500, about 34 children, to pay for itself. On average we carry 30. I’d like to see whether that’s the same on every route."],
    ["n", "An average hides more than it shows. Asking for the split by route is what turns this from a sum into an insight."],
    ["i", "It isn’t. Here are the routes.", "e2"],
    ["c", "A busy bus brings in 40 × ₹1,500 = ₹60,000 and costs ₹50,000, so it makes ₹10,000. The 24 of them make ₹2.4 lakh.\n\nA thin bus brings in 15 × ₹1,500 = ₹22,500, so it loses ₹27,500. The 16 of them lose ₹4.4 lakh. So the company doesn’t have a problem everywhere. It has 16 routes that lose more than the other 24 earn."],
    ["i", "The thin routes are in areas where parents have switched to shared vans that stop at the door. What would you do?"],
    ["c", "Three options. We could drop the thin routes, which stops the loss but lets down 240 children and their schools. We could put them together: 8 buses instead of 16, with about 30 children each, at the price of longer rides. Or we could raise the fee there, which would push more parents to the vans.\n\nI’d put them together. It saves 8 buses at ₹50,000, which is ₹4 lakh a month."],
    ["i", "Some parents won’t like a longer ride. What if 40 of the 240 children leave?"],
    ["c", "We’d lose 40 × ₹1,500 = ₹60,000 a month. Today’s loss of ₹2 lakh, plus ₹4 lakh saved, minus ₹0.6 lakh gives a profit of ₹1.4 lakh a month. So the plan still works, and it would even with twice as many leaving."],
    ["i", "Please sum up for the owner."],
    ["c", "Run 32 buses instead of 40. The loss doesn’t come from the whole business but from 16 thin routes with 15 children each, when a bus needs about 34 to pay for itself.\n\nPutting those 16 routes into 8 takes us from losing ₹2 lakh a month to making between ₹1.4 lakh and ₹2 lakh. Next step: draw the new routes with no child on board for more than an hour, talk to the parents before the new term, and sell or rent out the 8 spare buses."]
  ],
  takeaways: [
    "When you run a fixed number of vehicles, seats filled decide everything. Find the break-even number first.",
    "Split an average by route, shop or customer before you draw a conclusion.",
    "Test your plan against the most likely thing to go wrong, in numbers."
  ]
},

{
  id: "shoes",
  prompt: "Your client sells shoes online across India. A year ago it made returns free, hoping to sell more. Orders went up by 10%, but a small monthly profit has turned into a loss. The founder asks whether free returns were a mistake.",
  exhibits: {
    e1: { title: "Exhibit 1: The business in a month", head: ["Item", "Before", "With free returns"], rows: [["Orders", "50,000", "55,000"], ["Share sent back", "10%", "30%"], ["Left on each pair kept", "₹400", "₹400"], ["Cost to us of each return", "₹100", "₹200"], ["Fixed costs", "₹150 lakh", "₹150 lakh"]] },
    e2: { title: "Exhibit 2: Why customers send shoes back", head: ["Reason", "Share of returns"], rows: [["Wrong size", "60%"], ["Ordered two or three pairs, kept one", "25%"], ["Not like the picture", "10%"], ["Damaged", "5%"]] }
  },
  flow: [
    ["c", "Free returns should do two things: bring in more orders, and bring back more shoes. So I’d compare a month before and after on three numbers: how many pairs customers keep, what we earn on each of those, and what each return costs us.\n\nI’d also look at who sends shoes back and why, because the answer may be to fix the reason, not to end free returns."],
    ["i", "Good. Here are the numbers.", "e1"],
    ["c", "Before: 90% of 50,000 is 45,000 pairs kept, at ₹400 each, so ₹180 lakh. Minus 5,000 returns at ₹100, ₹5 lakh, and minus ₹150 lakh of fixed costs. That’s a profit of ₹25 lakh.\n\nNow: 70% of 55,000 is 38,500 pairs kept, so ₹154 lakh. There are 16,500 returns at ₹200, which is ₹33 lakh. After ₹150 lakh of fixed costs, that’s a loss of ₹29 lakh.\n\nWhat strikes me is that orders are up by 10%, but customers keep 14% fewer pairs than before."],
    ["n", "The candidate didn’t stop at the loss. Orders up and pairs kept down is the sentence the founder will remember."],
    ["i", "Exactly. This is why people send shoes back.", "e2"],
    ["c", "Sizes. 60% come back because the size was wrong, and 25% because people order two or three pairs to try on and keep one. So 85% of returns happen because customers don’t trust our sizes. Free returns made it easy to use us as a fitting room. Pictures and damage are small in comparison."],
    ["i", "What would you do about it?"],
    ["c", "First, help people get the size right: a guide that asks which size they wear in a brand they know, a note such as “runs small, take one size up”, and a warning when someone puts two sizes in the basket.\n\nSecond, keep swapping a size free, but charge ₹100 for a refund. An exchange still ends in a sale. A refund doesn’t."],
    ["i", "Say returns fall to 15% and orders slip to 52,000. Is that enough?"],
    ["c", "85% of 52,000 is 44,200 pairs kept, at ₹400, so ₹176.8 lakh. The 7,800 returns at ₹200 cost ₹15.6 lakh. After ₹150 lakh of fixed costs, that leaves ₹11.2 lakh a month. So we’re back in profit, even before the ₹100 fee."],
    ["i", "What do you tell the founder?"],
    ["c", "Free returns for everything were a mistake. They added 10% more orders, but customers keep 14% fewer pairs, and we went from making ₹25 lakh a month to losing ₹29 lakh.\n\nDon’t end them, though. Keep swaps free, charge for refunds, and fix the size advice, because 85% of returns come from sizes. If returns fall to 15%, we make about ₹11 lakh a month. I’d test the size guide on our ten best-selling shoes first."]
  ],
  takeaways: [
    "Count what customers keep, not what they order.",
    "Look for the one cause behind several reasons. Here, two lines of the table are both about size.",
    "Don’t only ask “keep it or stop it?”. Often the best answer changes who pays for what."
  ]
},

{
  id: "tyres",
  prompt: "Your client makes tyres for two-wheelers and sells about ₹1,000 crore a year. Two years ago its EBITDA margin was 15%; today it is 9%. The CEO wants to know what happened and how to recover.",
  exhibits: {
    e1: { title: "Exhibit 1: Cost per tyre (₹)", head: ["Cost item", "Two years ago", "Today"], rows: [["Natural rubber", "300", "390"], ["Other materials", "250", "250"], ["Labour", "150", "150"], ["Energy and other", "150", "150"], ["Total", "850", "940"]] },
    e2: { title: "Exhibit 2: Sales and prices", head: ["Customer type", "Share of volume", "Price two years ago (₹)", "Price today (₹)"], rows: [["Vehicle makers (OEMs)", "70%", "1,000", "1,000"], ["Replacement market", "30%", "1,000", "1,100"]] }
  },
  flow: [
    ["i", "Let’s start with how you would structure the problem."],
    ["c", "Margin fell from 15% to 9%, so for every ₹1,000 of sales we now keep about ₹90 instead of ₹150. I would split this into price and cost per tyre.\n\nPrice: by customer type, since tyre makers sell both to vehicle makers and in the replacement market, and by product mix.\nCost: raw materials such as rubber, then labour, energy and overheads.\n\nI would also check whether competitors saw the same fall, to separate industry effects from client-specific ones."],
    ["i", "Competitors’ margins dropped too, but only by about two points. What could make costs go up for a tyre maker?"],
    ["c", "I’d group them three ways. Materials: natural and synthetic rubber, carbon black, steel cord. Conversion: energy for curing, wages, lower plant utilisation spreading fixed costs over fewer tyres, higher scrap. And logistics: freight to vehicle makers and dealers."],
    ["n", "In an interviewer-led case, a brainstorm should be structured, not a random list. Grouping ideas into buckets shows the interviewer how you think."],
    ["i", "Good. Here is the cost per tyre.", "e1"],
    ["c", "Total cost per tyre rose from ₹850 to ₹940, and the entire ₹90 increase comes from natural rubber, which went up 30%, from ₹300 to ₹390. Everything else is flat. Since competitors face the same rubber prices, the difference is probably in how we priced. Do we have pricing data?"],
    ["i", "Here it is.", "e2"],
    ["c", "Vehicle makers buy 70% of our tyres at a price fixed at ₹1,000, so we could not pass on any increase there. In the replacement market we raised prices by 10%.\n\nOur average price is 70% × ₹1,000 + 30% × ₹1,100 = ₹1,030. Cost is ₹940, so margin per tyre is ₹90, under 9%, down from ₹150. The fixed contracts with vehicle makers explain the gap: competitors with more replacement sales could pass on more of the rubber increase."],
    ["i", "Suppose we renegotiate the contracts so that 80% of any rubber cost increase is passed through. What would our margin be?"],
    ["c", "80% of the ₹90 increase is ₹72, so the price to vehicle makers becomes ₹1,072. The new average price is 70% × ₹1,072 + 30% × ₹1,100, which is ₹750 + ₹330 = ₹1,080. Margin per tyre is ₹1,080 − ₹940 = ₹140, about 13%."],
    ["n", "Saying each step out loud, formula first and then the numbers, lets the interviewer follow and catch errors early."],
    ["i", "What would you recommend to the CEO?"],
    ["c", "Three things. First, add raw-material indexation to the vehicle-maker contracts as they come up for renewal, which alone takes margin back to about 13%. Second, grow the replacement business, where we have pricing power, through more dealers and two-wheeler service garages. Third, reduce exposure to rubber prices by hedging part of our purchases and cutting scrap in the plant.\n\nThe risk is that vehicle makers push back or move volume to rivals, so I would offer something in return, such as longer contracts or joint cost-saving work."],
    ["i", "Thank you. That’s a good place to stop."]
  ],
  takeaways: [
    "Express margin per unit (₹ per tyre) to make the price and cost bridge concrete.",
    "If one cost line explains the whole increase, ask why competitors coped better: here, contract terms.",
    "Fixed-price contracts turn input inflation into lost margin; indexation clauses fix that.",
    "In interviewer-led cases, answer exactly what is asked, then offer the next step."
  ]
},

{
  id: "delivery",
  prompt: "Your client is a 30-minute grocery delivery app in Bengaluru that handles about 40,000 orders a day. Its delivery cost is ₹60 per order, while its main rival’s is about ₹45. The CEO wants to match the rival within 12 months without making deliveries slower.",
  exhibits: {
    e1: { title: "Exhibit 1: Delivery cost per order (₹)", head: ["Cost item", "Client", "Rival (estimate)"], rows: [["Rider pay", "40", "27"], ["Fuel allowance", "8", "8"], ["Packaging", "7", "7"], ["Failed deliveries", "5", "3"], ["Total", "60", "45"]] },
    e2: { title: "Exhibit 2: Rider productivity", head: ["Metric", "Client", "Rival"], rows: [["Orders per rider-hour", "2.0", "3.0"], ["Average distance per order", "3.2 km", "2.1 km"], ["Orders batched with another order", "5%", "35%"], ["Rider pay per hour", "₹80", "₹80"]] }
  },
  flow: [
    ["c", "Let me recap: a grocery delivery app doing 40,000 orders a day spends ₹60 on delivery per order against the rival’s ₹45, and wants to close that ₹15 gap within a year while still delivering within 30 minutes. Two questions: is the 30-minute promise fixed, and how are riders paid?"],
    ["i", "The 30-minute promise stays. Riders are gig workers paid ₹80 for every hour they are logged in."],
    ["c", "Thanks. I would break delivery cost per order into its parts, such as rider pay, fuel, packaging and failed deliveries, and compare each with the rival. For the biggest gaps I would look at the drivers. For rider pay, that is pay per hour divided by orders delivered per hour, which depends on distance, batching and idle time."],
    ["i", "Here is the cost breakdown.", "e1"],
    ["c", "Rider pay is the big gap: ₹40 against ₹27, so ₹13 of the ₹15. Failed deliveries make up the other ₹2. Fuel and packaging are the same. Since both pay ₹80 an hour, our riders must deliver fewer orders per hour. Do we know their productivity?"],
    ["i", "Yes.", "e2"],
    ["c", "Our riders deliver 2 orders an hour against the rival’s 3. At ₹80 an hour that is ₹40 against about ₹27 per order, which matches the first exhibit. Two drivers stand out: our average distance is 3.2 km against 2.1 km, and we batch only 5% of orders against 35%."],
    ["n", "Linking the cost gap to a driver tree (pay per hour ÷ orders per hour) turns a cost question into an operations question the client can act on."],
    ["i", "What would you do about it?"],
    ["c", "On distance: our dark stores may be too far apart or badly placed, so I would map where orders come from and add or move stores where customers are far from the nearest one. On batching: group orders that leave the same store within a few minutes and head the same way, as long as both still arrive within 30 minutes.\n\nIf we reach 3 orders an hour, rider pay falls to about ₹27. Cutting failed deliveries from ₹5 to ₹3, with address checks and delivery codes, saves another ₹2. That brings us to about ₹45."],
    ["i", "What is that worth in a year?"],
    ["c", "₹15 per order × 40,000 orders a day is ₹6 lakh a day, or about ₹22 crore a year."],
    ["i", "Any risks?"],
    ["c", "Batching could slow some deliveries, so I would pilot it in two zones and track the share of orders arriving within 30 minutes. New dark stores need capital, so they should go only where order density justifies them. And riders may resist if they feel worse off, so pay per hour should stay competitive."],
    ["i", "Good. Wrap it up for me."],
    ["c", "Our delivery cost is ₹15 higher than the rival’s because our riders deliver 2 orders an hour instead of 3, mainly due to longer distances and little batching, plus more failed deliveries. Moving or adding dark stores, batching nearby orders and verifying addresses can bring the cost to about ₹45 and save around ₹22 crore a year. I would start a batching pilot in two zones this month."]
  ],
  takeaways: [
    "Benchmark cost per unit line by line; the biggest gap tells you where to dig.",
    "Turn cost lines into drivers: rider pay per order = pay per hour ÷ orders per hour.",
    "Respect the constraint the client set (the 30-minute promise) in every recommendation.",
    "Size the prize per year: ₹15 × 40,000 orders × 365 days."
  ]
},

{
  id: "textbooks",
  prompt: "Your client supplies textbooks to 2,000 shops in Maharashtra and sells ₹120 crore a year. Its operating profit has held at ₹9 crore for three years. But profit before tax has gone from ₹7 crore to ₹2 crore. The family that owns the company wants to know why.",
  exhibits: {
    e1: { title: "Exhibit 1: Three years apart (₹ crore)", head: ["Item", "Three years ago", "Today"], rows: [["Sales", "120", "120"], ["Operating profit", "9", "9"], ["Interest", "2", "7"], ["Profit before tax", "7", "2"]] },
    e2: { title: "Exhibit 2: Where the money is tied up (₹ crore)", head: ["Item", "Three years ago", "Today"], rows: [["Shops owe us", "15", "40"], ["Books in stock", "15", "20"], ["We owe publishers", "10", "10"], ["Bank loan", "20", "50"], ["Interest rate on the loan", "10%", "14%"]] }
  },
  flow: [
    ["c", "If operating profit is the same, then prices, costs of books, staff and transport aren’t the problem. Between operating profit and profit before tax there are only two things: interest on loans, and one-off items such as a fine or a loss on something we sold.\n\nSo I’d look at the size of our loans, the interest rate on them, and why we need them. For a distributor that is usually about money tied up in stock and in shops that haven’t paid yet. May I see the lines between the two profits?"],
    ["i", "Here they are.", "e1"],
    ["c", "It’s all interest. It went from ₹2 crore to ₹7 crore, and that ₹5 crore is the whole fall in profit. There are no one-offs. Interest is the loan times the rate, so I’d like to see both, and what the loan pays for."],
    ["i", "This is where the money sits.", "e2"],
    ["n", "The candidate knew that interest is loan × rate and asked for exactly those two numbers. A formula is also a list of questions."],
    ["c", "Shops owe us ₹40 crore out of yearly sales of ₹120 crore. That’s a third of a year, so 120 days. Three years ago it was ₹15 crore, or 45 days.\n\nSo shops now take almost three times as long to pay. That needs ₹25 crore more, and stock needs another ₹5 crore. Together, that’s the ₹30 crore by which our loan has grown."],
    ["i", "The rate went up too. How much of the extra ₹5 crore comes from the larger loan?"],
    ["c", "At the old rate, the extra ₹30 crore of loan costs 30 × 10% = ₹3 crore. The rate going from 10% to 14% on the whole ₹50 crore adds 50 × 4% = ₹2 crore. Together, that’s the ₹5 crore.\n\nYou could also count the extra loan at the new rate, which gives ₹4.2 crore for the loan and ₹0.8 crore for the rate. Either way the loan is the bigger cause. And the two are linked: the bank asks for more because we owe more."],
    ["i", "Why might shops take so much longer to pay?"],
    ["c", "My guess is our own salespeople. If they’re rewarded for sales, the easiest way to win an order is to tell the shop to pay later. It costs them nothing, and nobody sees the bill, because interest is far away from the sales report. I’d check whether the bonus depends on money received, and whether anyone stops deliveries to shops that are late."],
    ["i", "Your guess is right. What would it be worth to get shops back to 60 days?"],
    ["c", "At 60 days, shops would owe us 60 ÷ 360 of ₹120 crore, which is ₹20 crore instead of ₹40 crore. The loan shrinks by ₹20 crore, and at 14% that saves ₹2.8 crore a year. Profit before tax would go from ₹2 crore to ₹4.8 crore. With a smaller loan, we could also ask the bank for the old rate, which would add another ₹1.2 crore."],
    ["i", "Please close with your advice to the family."],
    ["c", "Your business is healthy, but you’ve become a bank for your shops. They take 120 days to pay instead of 45, and the loan that pays for this eats ₹7 crore of your ₹9 crore.\n\nThree steps. Pay salespeople on money received, not on orders. Give a 2% discount to shops that pay within 30 days, and stop supplying those that are more than 90 days late. And clear old stock before the next school year. Getting to 60 days is worth about ₹2.8 crore a year. Some shops may leave, so I’d begin with the ones that owe the most and are the latest."]
  ],
  takeaways: [
    "If operating profit is steady and net profit falls, look at interest and one-offs.",
    "Money owed ÷ yearly sales × 360 tells you how many days customers take to pay.",
    "Growth or sales bought with long credit has a cost that nobody sees in the sales report.",
    "When two things change at once, either order of splitting them is fine. Say which one you use."
  ]
},

{
  id: "biscuits",
  prompt: "Your client makes a ₹10 pack of biscuits in Indore. It sells 4 crore packs a month, the same as a year ago, at the same price. But profit has slipped from ₹3.6 crore to ₹2.9 crore a month. The factory says it hasn’t changed a thing. Where is the money going?",
  exhibits: {
    e1: { title: "Exhibit 1: Ingredients in a month", head: ["Item", "A year ago", "Today"], rows: [["Packs sold", "4 crore", "4 crore"], ["Flour, sugar and oil used", "4,040 tonnes", "4,200 tonnes"], ["Price of ingredients", "₹45 a kg", "₹45 a kg"]] },
    e2: { title: "Exhibit 2: Weight of 1,000 packs from each line (label: 100 g)", head: ["Line", "Average", "Lightest and heaviest"], rows: [["Line 1", "101 g", "100 to 102 g"], ["Line 2", "101 g", "100 to 102 g"], ["Line 3", "109 g", "100 to 118 g"], ["Line 4", "109 g", "100 to 118 g"]], note: "Each line makes 1 crore packs a month." }
  },
  flow: [
    ["i", "How would you look for the missing money?"],
    ["c", "Packs and price are the same, so sales are the same. That leaves costs. I’d split them into what goes into each pack, which is ingredients and wrapping, and what the factory costs whether it runs or not, such as salaries, rent and power.\n\nFor ingredients I’d want two numbers, the price per kilo and the kilos we use. A factory can say “nothing has changed” and still use more flour than before."],
    ["i", "Wrapping and factory costs are flat. Here are the ingredients.", "e1"],
    ["c", "4,200 tonnes over 4 crore packs is 105 grams a pack. A year ago it was 4,040 tonnes, so 101 grams.\n\nPrices per kilo haven’t moved, so it’s all quantity: 160 tonnes more a month. At ₹45 a kilo, that’s ₹72 lakh a month, which explains the fall in profit."],
    ["i", "The label says 100 grams. Where could the other five grams go?"],
    ["c", "Either into the bin or into the pack. In the bin would mean more broken or burnt biscuits. In the pack would mean we fill more than we promise and give biscuits away for free. I’d weigh the waste for a week, and I’d weigh a sample of packs from each line, because four lines rarely behave the same."],
    ["i", "The waste hasn’t changed. These are the packs.", "e2"],
    ["c", "Lines 3 and 4 give away 9 grams a pack, and lines 1 and 2 only one. But the last column tells me why. On lines 3 and 4 the weight jumps around by 9 grams either way. If nobody wants a pack below 100 grams, they have to aim for 109. So the high average isn’t careless. It’s the price of a machine that can’t fill evenly."],
    ["n", "Many candidates stop at “lines 3 and 4 overfill”. The spread in the last column is what explains it, and it decides which solution works."],
    ["i", "Exactly. Six months ago an inspector found light packs, and the company paid a fine of ₹5 lakh. Since then these lines aim for 109. New filling heads would cost ₹1.2 crore a line and bring the average to 101. Is it worth it?"],
    ["c", "We’d save 8 grams a pack on the 2 crore packs from lines 3 and 4. That’s 160 tonnes a month, or ₹72 lakh. The filling heads cost ₹2.4 crore for both lines, so they pay for themselves in 2.4 ÷ 0.72, about 3.3 months."],
    ["i", "The factory head says: “Just set those lines to 101 grams. That’s free.” What do you say?"],
    ["c", "I’d say: I like free, but let’s look at the spread. These lines swing by 9 grams either way. If we aim for 101, many packs will weigh less than 100, some as little as 92. Then the inspector comes back, and this time the brand is in the newspaper. We can lower the setting only after the swing is gone. Until then, let’s service both machines and move as many packs as we can to lines 1 and 2."],
    ["i", "Please sum up for the owner."],
    ["c", "You’re giving away about 5 grams of biscuit in every pack, which costs ₹72 lakh a month. It comes from lines 3 and 4. After the fine, they were set to 109 grams, because they can’t fill evenly.\n\nBuy new filling heads for both. They cost ₹2.4 crore and pay for themselves in a bit over three months. Try them on line 3 first, weigh 100 packs an hour for two weeks, and then do line 4. And put grams per pack on the monthly report, so this can’t hide again."]
  ],
  takeaways: [
    "When sales are flat and prices are flat, look at how much you use, not only at what you pay.",
    "An average can look careless when the real problem is the spread around it.",
    "Ask when it started. A rule or a fine often changes behaviour in ways nobody writes down.",
    "Compare the price of a fix with what it saves in a month. It makes the decision easy to explain."
  ]
},

{
  id: "trucks",
  prompt: "Your client runs 100 trucks that carry car parts from Pune to Delhi. The rate for the trip north hasn’t changed, and neither has the number of customers. Yet the company went from a healthy profit last year to losing money. The owner wants to know what to do.",
  exhibits: {
    e1: { title: "Exhibit 1: Trucks coming back from Delhi", head: ["Way back", "Last year", "Now"], rows: [["With a load", "75%", "35%"], ["Empty", "25%", "65%"]] },
    e2: { title: "Exhibit 2: Three ways to run a round trip", head: ["Item", "Straight back, empty", "Wait a day for a load", "Wait three days for a better load"], rows: [["Days for the round trip", "7", "8", "10"], ["Paid for the trip north", "₹90,000", "₹90,000", "₹90,000"], ["Paid for the trip back", "₹0", "₹45,000", "₹55,000"], ["Fuel and tolls", "₹65,000", "₹70,000", "₹70,000"]], note: "A truck also costs ₹4,000 a day for lease, driver and insurance, whether it moves or not." }
  },
  flow: [
    ["c", "A truck earns on the way north and, if it finds a load, on the way back. It costs fuel and tolls when it moves, and lease and driver every day. The rate north is the same, so I’d look at three things: how often we come back with a load, what fuel and tolls cost, and how many trips a truck manages in a month.\n\nI’d start with the way back. An empty truck costs almost as much as a full one."],
    ["i", "Good instinct. This is how trucks come back from Delhi.", "e1"],
    ["c", "Last year three in four trucks came back with a load, now only one in three. Half of the journey earns nothing for most of our trucks.\n\nIt could be the market, with less freight from Delhi to Pune. It could be the price we ask. Or it’s our own rule about how long a truck may wait there. Has anything changed in how we send trucks home?"],
    ["i", "Yes. In January one customer complained that a truck was late for loading in Pune, so the office now sends every truck straight home. These are the choices we have.", "e2"],
    ["c", "The trips take different times, so I’ll work out profit per truck per day.\n\nStraight back: ₹90,000 − ₹65,000 − 7 × ₹4,000 = −₹3,000 a trip, so we lose about ₹430 a day.\nWait a day: ₹1,35,000 − ₹70,000 − 8 × ₹4,000 = ₹33,000 a trip, so ₹4,125 a day.\nWait three days: ₹1,45,000 − ₹70,000 − 10 × ₹4,000 = ₹35,000 a trip, so ₹3,500 a day.\n\nWaiting three days earns the most per trip, but waiting one day earns the most per day, and days are what we have a fixed number of."],
    ["n", "Trucks, planes, machines and consultants all sell time. When the choices take different amounts of time, compare them per day or per hour."],
    ["i", "Nice. If 40 of the 100 trucks went back to waiting a day, what would that bring in a month?"],
    ["c", "Each truck goes from losing about ₹430 a day to making ₹4,125, a difference of about ₹4,555. For 40 trucks over 30 days, that’s 40 × 30 × ₹4,555, about ₹55 lakh a month."],
    ["i", "And the customer who complained?"],
    ["c", "One late truck changed the rule for a hundred. I’d keep the promise to that customer in a different way: have five trucks in Pune as a buffer, or give that customer the trucks that arrive a day early. If a buffer truck stands still, it costs ₹4,000 a day, so five of them cost ₹6 lakh a month. That’s cheap next to ₹55 lakh."],
    ["i", "What’s your message to the owner?"],
    ["c", "You’re losing money because since January most trucks drive 1,400 kilometres back with nothing in them. That rule was made for one complaint.\n\nLet trucks wait up to one day in Delhi for a load, but not longer. For 40 trucks this is worth about ₹55 lakh a month. Keep five trucks in Pune as a buffer for the customer who needs to be sure. First step: sign up two freight agents in Delhi, so that loads are booked while the truck is still driving north. Then many trucks won’t have to wait at all."]
  ],
  takeaways: [
    "For anything that sells time, compare profit per day, not per trip.",
    "The choice with the highest profit per trip isn’t always the best one.",
    "Look for a rule that was made for one case and is now applied to all.",
    "Fix the promise to a single customer with a small buffer, not with a change for everyone."
  ]
},

{
  id: "hotel",
  prompt: "Your client owns a 100-room hotel in Jaipur. Over two years occupancy has risen from 60% to 75%, yet yearly profit has fallen from about ₹2.4 crore to ₹1.5 crore. The owner is puzzled: how can a fuller hotel earn less?",
  exhibits: {
    e1: { title: "Exhibit 1: The hotel, then and now", head: ["Item", "Two years ago", "Today"], rows: [["Occupancy", "60%", "75%"], ["Average room rate", "₹6,000", "₹4,800"], ["Cost to serve one occupied room", "₹1,500", "₹1,500"], ["Fixed costs a year", "₹7.5 crore", "₹7.5 crore"]] },
    e2: { title: "Exhibit 2: Weekends and weekdays", head: ["Nights", "Occupancy then", "Rate then", "Occupancy now", "Rate now"], rows: [["Weekend (2 a week)", "90%", "₹8,000", "100%", "₹6,100"], ["Weekday (5 a week)", "48%", "₹4,500", "65%", "₹4,000"]] }
  },
  flow: [
    ["i", "Before we look at any data, what could make a fuller hotel less profitable?"],
    ["c", "Profit is revenue minus costs, and both move as a hotel fills up.\n\nRevenue: rooms × occupancy × room rate, plus food and events. Occupancy is up, so the room rate may have fallen, or guests may be spending less on food and events.\nCosts: every extra guest brings cleaning, laundry, breakfast and booking commission, so serving more guests costs more even at the same price. Fixed costs such as salaries could have risen too.\n\nMy guess is that the hotel bought its occupancy with lower prices, so I’d check the room rate first."],
    ["i", "Good guess. Here are the numbers. What do they tell you?", "e1"],
    ["c", "Let me work per night. Two years ago: 60 rooms × ₹6,000 = ₹3.6 lakh. Today: 75 rooms × ₹4,800 = ₹3.6 lakh. So the extra 15 rooms a night brought in no extra revenue at all.\n\nThey did bring cost: 15 × ₹1,500 = ₹22,500 a night, about ₹82 lakh a year. Fixed costs are flat, so this explains the whole fall in profit."],
    ["n", "Occupancy × room rate is the number to check in any hotel case. Here it is ₹3,600 per available room in both years, which tells you at once that the extra guests added nothing."],
    ["i", "So was cutting prices a mistake?"],
    ["c", "On average, yes, but an average can hide things. A leisure city like Jaipur fills up at weekends and empties on weekdays. A discount on a night that would have sold anyway is wasted, while a discount on a quiet night may pay for itself. Could I see weekends and weekdays separately?"],
    ["i", "Here you go. Compare the two.", "e2"],
    ["c", "I’ll use contribution per available room: occupancy × (rate − ₹1,500).\n\nWeekend: before, 90% × ₹6,500 = ₹5,850. Now, 100% × ₹4,600 = ₹4,600. We lose ₹1,250 a room each night.\nWeekday: before, 48% × ₹3,000 = ₹1,440. Now, 65% × ₹2,500 = ₹1,625. We gain ₹185 a room each night.\n\nSo the weekday discount works. The weekend discount is what hurts."],
    ["n", "The average said that discounts failed. Splitting by type of night showed that one works and one doesn’t. Segment before you judge."],
    ["i", "Why would the manager discount weekends when the hotel was already 90% full?"],
    ["c", "I’d ask how the manager is paid. If the bonus depends on occupancy, filling the last few weekend rooms is the easiest way to earn it, whatever the rate. It could also be an old discount that nobody has reviewed, or a reaction to a new competitor. What do we know?"],
    ["i", "The manager’s bonus is tied to occupancy. So what would you tell the owner to do?"],
    ["c", "Three steps.\n\nFirst, take the weekend rate back towards ₹8,000. Returning to the old weekend numbers is worth ₹1,250 × 100 rooms × 2 nights × 52 weeks, about ₹1.3 crore a year.\nSecond, keep the weekday discount, because it earns more than the old price did.\nThird, tie the manager’s bonus to profit per available room instead of occupancy, so this doesn’t happen again."],
    ["i", "What could go wrong?"],
    ["c", "Guests have got used to ₹6,100, so a sudden jump could push bookings to rivals. I’d raise the rate in steps over a few weekends, add something guests notice, such as breakfast, and watch weekend occupancy. We can afford to lose some guests: at ₹8,000 the hotel needs only about 71% weekend occupancy to earn what it earns today, because ₹4,600 ÷ ₹6,500 is 71%."],
    ["i", "Last thing: thirty seconds for the owner."],
    ["c", "Your hotel is fuller but earns about ₹82 lakh less, because it filled rooms by cutting prices and each extra guest costs ₹1,500 to serve. The weekday discount pays for itself; the weekend one doesn’t. Take weekend rates back towards ₹8,000 in steps, keep the weekday offer, and pay the manager on profit per room. That is worth about ₹1.3 crore a year, which takes profit above where it was two years ago."]
  ],
  takeaways: [
    "Volume is not the goal. Check what each extra customer brings in after the cost of serving them.",
    "An average can hide one good decision and one bad one. Split it before you judge.",
    "Ask how people are paid. A bonus often explains an odd decision.",
    "Give a break-even with a price rise: how much volume can we lose and still come out ahead?"
  ]
},

{
  id: "callcentre",
  prompt: "Your client is a private bank that spends ₹120 crore a year on its call centre. The new CEO wants to take ₹40 crore out within a year, without making customers unhappy. How would you do it?",
  exhibits: {
    e1: { title: "Exhibit 1: Why customers call", head: ["Reason", "Share of calls", "Minutes per call"], rows: [["Balance and statements", "40%", "4"], ["Failed payments", "25%", "8"], ["“Where is my request?”", "15%", "8"], ["Loans and new products", "10%", "6"], ["Lost cards and other", "10%", "6"]] },
    e2: { title: "Exhibit 2: What the team has found", head: ["Reason", "Finding"], rows: [["Failed payments", "40% of these calls come from one faulty payment gateway, which can be replaced"], ["Balance and statements", "Half of these callers would use WhatsApp instead, at ₹2 a query"], ["“Where is my request?”", "Automatic status messages would end half of these calls"]] }
  },
  flow: [
    ["c", "To recap: a private bank spends ₹120 crore a year on its call centre, and the CEO wants ₹40 crore out within a year, which is a third, without upsetting customers. How does the bank measure whether customers are happy, and is anything off limits, such as job cuts or moving the centre?"],
    ["i", "They track the share of problems solved on the first call. Nothing is off limits, but the CEO doesn’t want headlines about lay-offs. The centre takes 2 crore calls a year, six minutes each on average, and a minute costs ₹10."],
    ["c", "That gives me the cost as a formula: calls × minutes per call × cost per minute. 2 crore × 6 × ₹10 is ₹120 crore, so it ties up.\n\nThat leaves three levers. Fewer calls: fix what makes people call, or let them help themselves. Shorter calls: better tools for agents. Cheaper minutes: location, shifts and technology.\n\nI’d start with fewer calls, because a call that never happens saves its whole cost and leaves the customer happier. Do we know why people call?"],
    ["n", "The formula does two jobs. It proves the ₹120 crore, and it gives three levers that don’t overlap."],
    ["i", "We do. Where would you look first?", "e1"],
    ["c", "Share of calls isn’t share of cost, so let me weigh by minutes.\n\nBalance and statements: 0.8 crore calls × 4 × ₹10 = ₹32 crore.\nFailed payments: 0.5 crore × 8 × ₹10 = ₹40 crore.\nRequest status: 0.3 crore × 8 × ₹10 = ₹24 crore.\nEverything else: ₹24 crore.\n\nFailed payments are a quarter of the calls but a third of the cost, so I’d start there. Balance checks and request status come next, because neither really needs a person."],
    ["i", "The head of operations has a simpler idea: tell agents to finish every call in five minutes. Should we?"],
    ["c", "On paper that saves 2 crore × 1 minute × ₹10 = ₹20 crore. But rushed calls leave problems unsolved, and people ring back. If that adds 20% more calls, we have 2.4 crore × 5 minutes × ₹10, which is ₹120 crore again. The saving disappears and customers are angrier. I’d rather remove the reason for the call."],
    ["i", "Fair. Here is what the team has found about the three big reasons. What is it all worth?", "e2"],
    ["c", "Failed payments: a new gateway removes 40% of 0.5 crore calls, so 0.2 crore calls × ₹80 = ₹16 crore.\nBalance checks: 0.4 crore calls drop from ₹40 to ₹2 each, saving about ₹15 crore.\nRequest status: 0.15 crore calls × ₹80 = ₹12 crore.\n\nTogether that is about ₹43 crore, just past the target, and none of it needs shorter calls or a cheaper location."],
    ["i", "What happens to the agents?"],
    ["c", "About a third fewer minutes means about a third fewer agents. Call centres usually lose a lot of staff every year anyway, so I’d stop hiring and let numbers fall naturally, and retrain some agents for loan and card enquiries. I’d check the yearly attrition rate before promising the CEO that nobody will be laid off."],
    ["i", "What would you do first, and what could slip?"],
    ["c", "The gateway first: it is the biggest saving, and it fixes a real problem for customers. Status messages next, because they are simple. WhatsApp balance checks third.\n\nThe risk is adoption. If only a quarter of balance callers switch instead of half, we lose nearly ₹8 crore and end up around ₹36 crore, short of the target. So I’d track calls per customer every week, and tell callers about WhatsApp while they wait."],
    ["i", "Sum up for the CEO."],
    ["c", "We can take about ₹43 crore out of the ₹120 crore call centre in a year by removing calls, not by rushing them. Replacing one faulty payment gateway saves ₹16 crore, moving half of balance checks to WhatsApp saves ₹15 crore, and automatic status messages save ₹12 crore. Customers face fewer problems, and the team can shrink without lay-offs if enough people leave on their own. I’d start on the gateway this month and report calls per customer every week."]
  ],
  takeaways: [
    "Write the cost as a formula first. It checks the total and hands you your levers.",
    "Rank by cost, not by count: a quarter of the calls was a third of the money.",
    "Test the obvious idea with numbers before you turn it down.",
    "Know which assumption could make you miss the target, and measure that one."
  ]
},

{
  id: "flightroute",
  prompt: "Your client is an airline based in Kolkata. One aircraft does nothing but fly between Kolkata and Dibrugarh. The accounts say this route loses ₹4 crore a year. The CEO wants to close it and has asked you to confirm.",
  exhibits: {
    e1: { title: "Exhibit 1: The route in a year (₹ crore)", head: ["Item", "Amount"], rows: [["Tickets", "36"], ["Fuel, airport fees and crew for these flights", "30"], ["Lease of the aircraft (three more years)", "6"], ["Share of head office", "4"], ["Result", "−4"]] },
    e2: { title: "Exhibit 2: Passengers from Dibrugarh in a year", head: ["Item", "Number"], rows: [["All passengers", "1,20,000"], ["Of these, change in Kolkata to another of our flights", "36,000"], ["What such a passenger leaves us on the second flight, after extra costs", "₹2,500"]] }
  },
  flow: [
    ["c", "A route can lose money on paper and still help the airline, so I’d like to ask three things. Which of the costs would really go away if we stopped flying? What would the aircraft do instead? And do passengers from Dibrugarh fly on with us to other cities?"],
    ["i", "All good questions. Start with the costs. The lease runs for three more years.", "e1"],
    ["c", "If we stop, we lose ₹36 crore of tickets and save ₹30 crore for fuel, fees and crew. The lease and head office stay. So the route adds ₹6 crore a year to paying for things we have to pay anyway. If we just close it and park the aircraft, we’re ₹6 crore worse off, not ₹4 crore better."],
    ["i", "The CEO wouldn’t park it. She’d fly it from Kolkata to Pune, and her team expects ₹10 crore a year from that, counted the same way."],
    ["c", "Now closing looks right again: ₹10 crore from Pune against ₹6 crore from Dibrugarh. But I’ve only counted the tickets for this one flight. Someone who flies from Dibrugarh to Kolkata and then to Mumbai buys a second ticket from us. If we leave Dibrugarh, we may lose that one too. How many passengers change to our other flights?"],
    ["n", "The candidate gave the CEO’s idea a fair comparison and then said what was still missing. That is better than defending the first answer."],
    ["i", "Here is what we know.", "e2"],
    ["c", "36,000 passengers a year at ₹2,500 each is ₹9 crore. If 70% of them would go to another airline, we lose ₹6.3 crore on our other flights.\n\nSo Dibrugarh really brings ₹6 crore + ₹6.3 crore = ₹12.3 crore, against ₹10 crore from Pune. The route that “loses” ₹4 crore is the better use of the aircraft."],
    ["i", "How sure are you about the 70%?"],
    ["c", "Not very sure, so I’d turn it around. Pune is ₹4 crore ahead without these passengers. Together they’re worth ₹9 crore. So Dibrugarh wins if we’d lose more than 4 out of 9 of them, about 44%. From Dibrugarh there are few ways to reach Mumbai without changing planes, so most will take whichever airline sells the whole trip. I think 44% is likely, but I’d check with a sample of bookings."],
    ["i", "So we keep Dibrugarh and forget Pune?"],
    ["c", "No. We’ve treated the aircraft as if there were only one. A second one costs ₹6 crore a year to lease, and Pune brings ₹10 crore before the lease. So we could lease another aircraft for Pune and earn ₹4 crore a year more, on top of Dibrugarh. If the airline can find the aircraft and the crew, that beats both of the choices on the table."],
    ["i", "Then please give the CEO your answer."],
    ["c", "Please don’t close Dibrugarh. The ₹4 crore loss contains ₹10 crore of lease and head office that we’d pay anyway. The flights bring ₹6 crore, and passengers who fly on with us are worth about ₹6 crore more.\n\nYour Pune idea is good, though. Do it with a second aircraft: at a lease of ₹6 crore it should add about ₹4 crore a year. Before we sign, I’d check two things: how many Dibrugarh passengers would really leave us, and whether the ₹10 crore for Pune still holds if a rival cuts fares."]
  ],
  takeaways: [
    "Ask which costs go away if you stop. Leases and head office usually don’t.",
    "Count what a product does for the rest of the business, not only its own line in the accounts.",
    "When a number is uncertain, work out how wrong it can be before your answer changes.",
    "Check whether “A or B” could be “A and B”."
  ]
},

{
  id: "paintplant",
  prompt: "Your client’s paint factory near Surat sells everything it can make. For two years the sales team has pushed premium paint, because it earns the most on every litre. Premium sales are up, but the factory’s profit has gone down. Why, and what should they do?",
  exhibits: {
    e1: { title: "Exhibit 1: Three kinds of paint", head: ["Item", "Premium", "Standard", "Primer"], rows: [["Price for a litre", "₹400", "₹220", "₹120"], ["Materials for a litre", "₹240", "₹130", "₹70"], ["Litres the mixer makes in an hour", "400", "1,000", "2,400"], ["Hours on the mixer now, a month", "240", "270", "90"], ["Most hours we could sell, a month", "240", "300", "200"]], note: "There is one mixer. It runs 600 hours a month, day and night." },
    e2: { title: "Exhibit 2: The mixer’s 240 hours with premium paint", head: ["Item", "Hours a month"], rows: [["Mixing 96,000 litres", "96"], ["Washing between colours, 96 times", "144"]] }
  },
  flow: [
    ["i", "Premium earns the most per litre and we sell more of it. How can profit fall?"],
    ["c", "“Sells everything it can make” tells me the factory is full. So every litre of premium pushes out something else. The question isn’t what a litre earns, but what an hour of the busiest machine earns.\n\nI’d find the machine that holds everything up, work out what each paint earns per hour on it, and compare that with how we use the hours today."],
    ["i", "The mixer is the one that’s full. Here is what we know.", "e1"],
    ["c", "Price minus materials, times litres an hour.\n\nPremium: ₹160 × 400 = ₹64,000 an hour.\nStandard: ₹90 × 1,000 = ₹90,000 an hour.\nPrimer: ₹50 × 2,400 = ₹1,20,000 an hour.\n\nThe order turns upside down. Premium earns the most per litre and the least per hour, because it’s so slow on the mixer."],
    ["n", "Say it in one line when a result turns the client’s view upside down. The interviewer should hear that you noticed."],
    ["i", "So what would the best use of the 600 hours be, and what would it bring?"],
    ["c", "Start with primer up to what we can sell, 200 hours: ₹2.4 crore. Then standard, 300 hours: ₹2.7 crore. That leaves 100 hours for premium: ₹0.64 crore. Together, ₹5.74 crore a month.\n\nToday it’s 240 hours of premium, 270 of standard and 90 of primer: ₹1.54 crore + ₹2.43 crore + ₹1.08 crore, about ₹5.05 crore. So a better mix adds about ₹70 lakh a month."],
    ["i", "The sales head won’t like that. Premium customers have been with them for years. Any other way?"],
    ["c", "I’d ask why premium takes so long. Is it the mixing itself, or something around it? Premium probably comes in many colours, in small amounts, and a mixer has to be washed between colours. If washing is what takes the time, we could change that and wouldn’t have to choose between customers."],
    ["i", "Here is how those 240 hours are used.", "e2"],
    ["c", "Only 96 of the 240 hours are mixing. The other 144 are washing, an hour and a half each time. Without washing, premium would run at 1,000 litres an hour and earn ₹1,60,000 an hour, the best of the three.\n\nSo premium isn’t a bad product. Small batches of many colours are the problem. We could make one white base in the factory and let a small machine in the shop add the colour when the customer buys."],
    ["i", "Such a machine costs ₹1.5 lakh, and they’d need 500. Is it worth it?"],
    ["c", "Premium would need 96 hours, primer 200 and standard 300. That’s 596 hours, so everything fits.\n\nWe’d earn ₹1.54 crore + ₹2.4 crore + ₹2.7 crore = ₹6.64 crore a month, against ₹5.05 crore today. That’s about ₹1.59 crore more each month. The machines cost 500 × ₹1.5 lakh = ₹7.5 crore, so they pay for themselves in about five months."],
    ["i", "Your closing words to the CEO?"],
    ["c", "Profit fell because premium paint takes up the mixer. An hour of premium earns about half of what an hour of primer does, and most of that hour goes into washing.\n\nYou don’t have to give premium up. Make a white base in the factory and add the colour in the shop. Then all three paints fit, and you earn about ₹1.6 crore more a month for ₹7.5 crore of machines. Start with 50 shops in Surat, and check that the colours match every time, because that is what premium customers pay for. Until then, give more hours to primer. And pay the sales team on what an hour of the mixer earns, not on price per litre."]
  ],
  takeaways: [
    "When a factory is full, compare products by what they earn per hour of the busiest machine.",
    "High margin per unit and high profit aren’t the same thing when time is short.",
    "Before you drop a product, ask why it’s slow. The cause may be removable.",
    "Check what people are rewarded for. Here, the sales team followed the wrong number."
  ]
},

{
  id: "carinsurer",
  prompt: "Your client insures cars and charges every driver the same ₹5,000 a year. Two years ago it made ₹45 crore. This year it will lose ₹30 crore. The CEO blames garages for charging too much and wants to raise the price by 20%. Do you agree?",
  exhibits: {
    e1: { title: "Exhibit 1: The business in a year", head: ["Item", "Two years ago", "Now"], rows: [["Drivers insured", "6 lakh", "5 lakh"], ["Paid by drivers", "₹300 crore", "₹250 crore"], ["Accidents we paid for", "60,000", "70,000"], ["Average paid for each", "₹30,000", "₹30,000"], ["Other costs, mostly fixed", "₹75 crore", "₹70 crore"]] },
    e2: { title: "Exhibit 2: Two kinds of drivers", head: ["Drivers", "Accidents a year for 100 drivers", "Insured two years ago", "Insured now"], rows: [["Drive less than 10,000 km a year", "5", "4 lakh", "2 lakh"], ["Drive more than 10,000 km a year", "20", "2 lakh", "3 lakh"]] }
  },
  flow: [
    ["c", "An insurer earns the yearly price times the number of drivers. It spends on accidents, which is how many there are times what each costs, and on running the company.\n\nIf the CEO is right about garages, the cost of each accident has gone up. If there are more accidents instead, garages aren’t the reason, and a higher price may not be the cure. So I’d like to see accidents and cost per accident for both years."],
    ["i", "Here you are.", "e1"],
    ["c", "No. An accident costs ₹30,000, as before, so garages aren’t the reason. But we have 70,000 accidents with 5 lakh drivers, which is 14 for every 100 drivers. Two years ago it was 60,000 with 6 lakh, so 10 for every 100.\n\nAccidents now cost ₹210 crore out of ₹250 crore we take in. People don’t suddenly drive worse, so I think we now insure different people. Can we split the drivers in some way that tells safe ones from risky ones?"],
    ["n", "The candidate put the CEO’s claim to the test with one line of the table, and only then moved on."],
    ["i", "We can, by how far they drive.", "e2"],
    ["c", "Someone who drives little has 5 accidents per 100 drivers, so 5% × ₹30,000 = ₹1,500 a year. Someone who drives a lot costs us 20% × ₹30,000 = ₹6,000 a year.\n\nAnd both pay ₹5,000. So we lose ₹1,000 on each person who drives a lot, before any other cost. We’ve lost 2 lakh drivers of the good kind and won 1 lakh of the other. Neither group has changed. The mix has."],
    ["i", "Why did that happen? You may guess."],
    ["c", "I’d guess a rival has started to charge by distance. People who drive little get a lower price there, so they leave us. People who drive a lot would pay more there, so they come to us. Our single price has become a bargain for exactly the drivers we don’t want."],
    ["i", "That’s what happened. The rival charges ₹3,500 to people who drive little and ₹8,000 to people who drive a lot. Now, the CEO’s 20% rise for everyone. What would it do?"],
    ["c", "At ₹6,000 we’re still cheap for people who drive a lot, so all 3 lakh stay. Of the 2 lakh who drive little, only 50,000 remain. That’s 3.5 lakh drivers and ₹210 crore.\n\nAccidents: 5% of 50,000 is 2,500, and 20% of 3 lakh is 60,000. Together 62,500, at ₹30,000 each, so ₹187.5 crore. With ₹70 crore of other costs, we lose ₹47.5 crore, more than today. The rise drives away the people who pay for everyone else."],
    ["i", "What would you do instead?"],
    ["c", "I’d charge by distance too, close to the rival: ₹3,500 and ₹8,000. Each driver then leaves us ₹2,000 after accidents, whichever group they’re in.\n\nWith 3 lakh drivers who drive little and 2 lakh who drive a lot, that’s 5 lakh × ₹2,000 = ₹100 crore. After ₹70 crore of other costs, we make ₹30 crore a year. And from then on we don’t mind which kind of driver walks in."],
    ["i", "Please answer the CEO."],
    ["c", "Please don’t raise the price for everyone. Garages aren’t the cause: an accident costs the same as two years ago. We charge one price for two very different risks, so good drivers leave and risky ones arrive. A 20% rise would speed that up, and the loss would grow to about ₹47 crore.\n\nCharge by distance instead, about ₹3,500 and ₹8,000. That takes us from losing ₹30 crore to making about ₹30 crore. Two things to watch: people may tell us they drive less than they do, so we should read the odometer at the start and end of the year. And we must call the good drivers who left, because the plan only works if about 1 lakh of them come back."]
  ],
  takeaways: [
    "One price for customers with different costs attracts the expensive ones and loses the cheap ones.",
    "Split claims into how often and how much. It shows at once which story is wrong.",
    "A result can change because the mix of customers changed, even if no group did.",
    "A price rise for everyone can make a loss bigger. Work out who would leave."
  ]
}

], {
"bakery": [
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
"florist": [
  ["clarifying", "Recap in a sentence, then ask two or three questions."],
  ["structuring", "Split the problem, and say where you would start."],
  ["analysis", "Which line explains the fall, and what do you want to see next?"],
  ["math", "What does the waste cost, then and now?", { q: "Extra waste a month, in ₹ lakh", v: 5, tol: 0 }],
  ["insight", "Link it to something that changed."],
  ["synthesis", "Give the owner an answer with a number in it."]
],
"furniture": [
  ["structuring", "Name the few numbers that decide whether a discount pays."],
  ["math", "Work out the money left from sofas in a month, before fixed costs, then and now.", { q: "Left from sofas in a month now, in ₹ lakh", v: 5, tol: 0 }],
  ["math", "Turn it around.", { q: "Sofas a month needed", v: 700, tol: 0 }],
  ["insight", "Put yourself in the place of a buyer, and of the shop next door."],
  ["synthesis", "One clear answer, then how to do it safely."]
],
"schoolbus": [
  ["clarifying", "Recap, then ask what you need to know about the buses and the children."],
  ["math", "What went wrong? Then find how many children a bus needs to pay for itself.", { q: "Children a bus needs to break even", v: 34, tol: 1 }],
  ["analysis", "What does each kind of route earn or lose in a month?"],
  ["insight", "Give options, then choose one."],
  ["math", "Does the plan still work?", { q: "Profit a month after the change, in ₹ lakh", v: 1.4, tol: 0.05 }],
  ["synthesis", "Answer first, then the reason, then the next step."]
],
"shoes": [
  ["structuring", "Which numbers decide whether free returns pay?"],
  ["math", "Work out the monthly result now, and compare it with before.", { q: "Loss a month now, in ₹ lakh", v: 29, tol: 0.5 }],
  ["analysis", "What do these reasons have in common?"],
  ["insight", "Go for the cause first, then the price of a return."],
  ["math", "Check it with the same sum.", { q: "Result a month, in ₹ lakh", v: 11.2, tol: 0.3 }],
  ["synthesis", "Were free returns a mistake? Answer that question first."]
],
"tyres": [
  ["structuring", "Margin fell from 15% to 9%. How would you break the problem down?"],
  ["insight", "Brainstorm, but in groups. What could push up a tyre maker’s costs?"],
  ["analysis", "What explains the rise in cost, and what does that make you suspect?"],
  ["math", "Work out the average price today, then the margin on each tyre.", { q: "Margin per tyre today, in ₹", v: 90, tol: 1 }],
  ["math", "Work it through step by step.", { q: "New margin per tyre, in ₹", v: 140, tol: 2 }],
  ["synthesis", "Tell the CEO what to do, and name the main risk."]
],
"delivery": [
  ["clarifying", "Recap the case, then ask the two questions that matter most."],
  ["structuring", "How would you break down delivery cost per order?"],
  ["analysis", "Where is the gap? Say what drives it and what you want to see next."],
  ["analysis", "Connect this table to the cost gap. Which drivers explain it?"],
  ["insight", "What would you change, and how close does that get us to ₹45?"],
  ["math", "Size the prize for a full year.", { q: "Yearly saving, in ₹ crore", v: 21.9, tol: 0.6 }],
  ["insight", "What could go wrong, and how would you limit it?"],
  ["synthesis", "Wrap up in under a minute: cause, fix, value, next step."]
],
"textbooks": [
  ["structuring", "Operating profit hasn’t moved. Where can profit get lost after that line?"],
  ["analysis", "Read the table. What do you want to see next?"],
  ["math", "How long do shops take to pay? Use a year of 360 days.", { q: "Days the shops take to pay today", v: 120, tol: 2 }],
  ["math", "Split the rise in interest into its two causes.", { q: "Extra interest from the larger loan, in ₹ crore", v: 3, lo: 3, hi: 4.2 }],
  ["insight", "Think about who decides on credit, and what they are rewarded for."],
  ["math", "Start with what shops would owe us then.", { q: "Interest saved a year at 14%, in ₹ crore", v: 2.8, tol: 0.1 }],
  ["synthesis", "Cause, fix, value, and what could go wrong."]
],
"biscuits": [
  ["structuring", "Rule out what hasn’t changed, then split what’s left."],
  ["math", "How many grams go into each pack we sell?", { q: "Grams used for each pack today", v: 105, tol: 0.5 }],
  ["analysis", "Two places. How would you tell them apart?"],
  ["insight", "Two lines stand out. Look at the last column too."],
  ["math", "Find the saving a month, then compare it with the price.", { q: "Months until the new filling heads have paid for themselves", v: 3.3, tol: 0.2 }],
  ["communication", "Be polite, and be clear about what would happen."],
  ["synthesis", "Cause, fix, value, next step."]
],
"trucks": [
  ["structuring", "Think of a truck’s round trip. What can go wrong with the money on the way?"],
  ["analysis", "That’s a big change. What might be behind it?"],
  ["math", "Compare the choices fairly. A trip that takes longer keeps a truck busy longer.", { q: "Profit per truck per day when it waits one day, in ₹", v: 4125, tol: 50 }],
  ["math", "Use the difference per day, for 30 days.", { q: "Extra profit a month, in ₹ lakh", v: 55, tol: 1.5 }],
  ["insight", "You need a way to keep them happy without punishing the whole fleet."],
  ["synthesis", "Start with the reason, then the new rule, then the first step."]
],
"hotel": [
  ["structuring", "Set out the possible reasons, then say what you would check first."],
  ["math", "Compare revenue per night then and now. What did the extra rooms cost in a year?", { q: "Extra cost a year, in ₹ lakh", v: 82, tol: 2 }],
  ["analysis", "Don’t answer yes or no too fast. What would you want to see?"],
  ["math", "Compare what each available room earns after the ₹1,500, then and now.", { q: "Lost per available room on a weekend night, in ₹", v: 1250, tol: 0 }],
  ["insight", "What could explain an odd decision like this?"],
  ["synthesis", "Give the owner clear steps, and size the biggest one."],
  ["insight", "Name the risk. How many guests could we lose and still be better off?"],
  ["communication", "Thirty seconds. Lead with the answer to the owner’s question."]
],
"callcentre": [
  ["clarifying", "Recap, then ask what “unhappy customers” means here and what is off limits."],
  ["structuring", "Turn the cost into a formula. Which lever would you pull first?"],
  ["math", "Rank the reasons by cost, not by number of calls.", { q: "Cost of the most expensive reason, in ₹ crore", v: 40, tol: 0.5 }],
  ["insight", "Test the idea with numbers before you accept it or turn it down."],
  ["math", "Add up the three savings.", { q: "Total yearly saving, in ₹ crore", v: 43, tol: 1 }],
  ["insight", "Handle the people side with care."],
  ["analysis", "Put the actions in order, and find the assumption that could sink the target."],
  ["synthesis", "Sum up for the CEO in under a minute."]
],
"flightroute": [
  ["clarifying", "Before you agree with the accounts, what do you want to know?"],
  ["math", "What changes for the airline if it simply stops flying the route?", { q: "What the route adds a year before the lease and head office, in ₹ crore", v: 6, tol: 0 }],
  ["analysis", "That changes the comparison. Does it settle it?"],
  ["math", "What are these passengers worth if 70% of them would choose another airline?", { q: "Lost on the other flights a year, in ₹ crore", v: 6.3, tol: 0.1 }],
  ["insight", "Don’t defend the number. Find the point where your answer would change."],
  ["insight", "Is it really one or the other?"],
  ["synthesis", "She expects a yes. Give her the real answer kindly and clearly."]
],
"paintplant": [
  ["structuring", "Think about what the factory is short of."],
  ["math", "What does each paint earn for an hour of the mixer?", { q: "Earned per hour with primer, in ₹", v: 120000, tol: 0 }],
  ["math", "Fill the hours with the best earner first.", { q: "Earned a month with the best mix, in ₹ crore", v: 5.74, tol: 0.05 }],
  ["analysis", "Don’t only change the mix. Ask why premium is slow."],
  ["insight", "What does this do to your answer?"],
  ["math", "See whether all three paints fit on the mixer now, then what that adds.", { q: "Extra earned a month compared with today, in ₹ crore", v: 1.59, tol: 0.03 }],
  ["synthesis", "Explain the surprise, then the better way out."]
],
"carinsurer": [
  ["structuring", "What does an insurer earn and spend? Test the CEO’s idea against it."],
  ["analysis", "Does the CEO’s explanation hold?"],
  ["math", "What do accidents cost us for one driver of each kind?", { q: "Accidents cost us a year for one driver who drives a lot, in ₹", v: 6000, tol: 0 }],
  ["insight", "Think about what a rival could offer each group."],
  ["math", "Assume 1.5 lakh of the drivers who drive little leave, and the others stay.", { q: "Loss a year after the price rise, in ₹ crore", v: 47.5, tol: 1 }],
  ["math", "Set a price for each group, then see what’s left with 3 lakh who drive little and 2 lakh who drive a lot.", { q: "Profit a year, in ₹ crore", v: 30, tol: 1 }],
  ["synthesis", "Answer the question about the 20% rise, then give the better plan and its risks."]
]
});
