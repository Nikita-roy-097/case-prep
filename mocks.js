// Mock cases for the case prep dashboard (public edition).
// Original worked examples written for this dashboard, in the style of consulting-club casebook transcripts.
// None of the text comes from a casebook. Companies are fictional.
// flow lines: ['i', text] interviewer, ['c', text] candidate, ['n', text] coach's note; a third item names an exhibit shown after the line.
// lesson: show this mock on that lesson only (otherwise it shows on every lesson with the same topic).
window.MOCKS = [

{
  id: "bakery", topic: "profitability", title: "Shrinking profits at a Pune bakery chain",
  difficulty: "Easy", style: "Candidate-led", industry: "Restaurants and food delivery", minutes: 20,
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
  id: "tyres", topic: "profitability", title: "Falling margins at a two-wheeler tyre maker",
  difficulty: "Moderate", style: "Interviewer-led", industry: "Automobiles and EVs", minutes: 25,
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
  id: "delivery", topic: "profitability", lesson: "cost", title: "Cutting delivery costs at a grocery app",
  difficulty: "Moderate", style: "Candidate-led", industry: "E-commerce", minutes: 25,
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
  id: "purifier", topic: "market-entry", title: "A Japanese air-purifier brand eyeing India",
  difficulty: "Moderate", style: "Candidate-led", industry: "Consumer durables", minutes: 30,
  prompt: "Your client is a Japanese maker of premium air purifiers with no presence in India. Its board wants to enter India and reach ₹300 crore of annual revenue within five years. Should it enter, and is the target realistic?",
  exhibits: {
    e1: { title: "Exhibit 1: Home air purifiers in India’s top eight cities", head: ["Brand", "Market share", "Average price (₹)"], rows: [["Brand A (Dutch)", "30%", "18,000"], ["Brand B (Indian)", "25%", "9,000"], ["Brand C (Korean)", "20%", "15,000"], ["Others", "25%", "8,000–25,000"]] }
  },
  flow: [
    ["c", "So a Japanese premium air-purifier maker wants to enter India and reach ₹300 crore of revenue in five years, and we need to decide whether to enter and whether that target is realistic. Are we looking only at purifiers for homes, and in which cities?"],
    ["i", "Home purifiers only, sold in the top eight cities, where pollution is worst. Their products sell for ₹20,000 to ₹25,000."],
    ["c", "Thank you. I would look at four things: how big and fast-growing the market is, how competitive it is, whether the client has an edge, and how it should enter, including the economics. The first check is whether ₹300 crore is achievable at all, so I’d like to size the market."],
    ["i", "Go ahead. Make your own assumptions."],
    ["c", "The top eight cities have about 2.4 crore households. Purifiers at this price suit households earning over ₹10 lakh a year; I’ll assume 20% of households, so about 48 lakh. Say 10% of them own one today, an installed base of 4.8 lakh.\n\nYearly sales come from replacements and new buyers. If purifiers last five years, replacements are about 96,000 a year. If ownership rises two percentage points a year, new buyers add another 96,000. That is roughly 1.9 lakh units a year, call it 2 lakh. At an average price of ₹20,000 the market is about ₹400 crore today."],
    ["i", "That’s close to our estimate. The market is growing about 15% a year."],
    ["c", "Then in five years it is about ₹400 crore × 1.15⁵, roughly double, so about ₹800 crore. Reaching ₹300 crore would mean almost 40% market share for a new entrant, more than today’s leader. Could I see the competitive landscape?"],
    ["i", "Here it is.", "e1"],
    ["c", "The leader, a Dutch brand, has 30% at about ₹18,000. Our client would be priced at the top of the market, so a realistic share in five years is perhaps 10–15%, which is ₹80–120 crore, not ₹300 crore."],
    ["n", "A quick top-down market size turned a vague question (“should we enter?”) into a sharp insight: the market is attractive, but the target is not credible."],
    ["i", "So should they enter at all?"],
    ["c", "I think yes, with a different target. The market is growing fast, no single player dominates, and the client’s Japanese engineering and filter quality can justify a premium. I would enter through online marketplaces and a premium electronics retail partner rather than own stores, and set up service through a partner, because after-sales service drives the repeat purchase of filters.\n\nBeyond homes, the client could sell to offices, schools and hospitals, which would close part of the gap to the board’s ambition."],
    ["i", "What are the main risks?"],
    ["c", "Sales are seasonal and peak in the winter smog months; Indian brands could start a price war; and weak service would hurt reviews. I would also track filter replacement revenue, since it is recurring and high-margin."],
    ["i", "Thanks. Summarise, please."],
    ["c", "The client should enter India, but ₹300 crore in five years would need almost 40% of a market that will be worth about ₹800 crore. A realistic goal is about ₹100 crore, around 12% share at the premium end, through online and premium retail, with a strong service partner and a push into offices and hospitals. Next step: test pricing and channels in Delhi and Mumbai before the coming winter."]
  ],
  takeaways: [
    "Size the market early when the client gives a revenue target: it tells you whether the goal is credible.",
    "State assumptions clearly and round numbers so the maths stays easy.",
    "An honest “yes, but with a different target” is a strong recommendation.",
    "Think about the whole business model: filters and service create repeat revenue."
  ]
},

{
  id: "coffee", topic: "market-entry", title: "A coffee chain’s move into Tier-2 cities",
  difficulty: "Easy", style: "Interviewer-led", industry: "Restaurants and food delivery", minutes: 20,
  prompt: "Your client runs 60 cafés in India’s big metros. It is considering opening 20 cafés across Tier-2 cities such as Indore, Jaipur and Lucknow. The founder asks: is this a good idea?",
  exhibits: {
    e1: { title: "Exhibit 1: Expected economics of one Tier-2 café", head: ["Item", "Value"], rows: [["Average bill", "₹250"], ["Ingredients and packaging", "30% of revenue"], ["Rent, staff and utilities", "₹6.5 lakh a month"], ["Set-up cost", "₹60 lakh"]] }
  },
  flow: [
    ["i", "What would you consider before saying yes or no?"],
    ["c", "Three areas. First, the market: demand for cafés in these cities, how many students and young professionals there are, and local competitors. Second, the economics: revenue per café, costs, set-up cost and payback compared with our metro cafés. Third, our ability to execute: supply chain, hiring and brand awareness outside the metros."],
    ["i", "Let’s go into the economics. Here is what one Tier-2 café would look like. If it serves 150 orders a day, how long does it take to pay back the set-up cost?", "e1"],
    ["c", "Revenue per day is 150 × ₹250 = ₹37,500, so about ₹11.25 lakh a month. Ingredients take 30%, leaving 70%, about ₹7.9 lakh. Subtract ₹6.5 lakh of fixed costs and the café makes about ₹1.4 lakh a month. Payback is ₹60 lakh ÷ ₹1.4 lakh, about 44 months, so roughly three and a half years."],
    ["i", "Our metro cafés pay back in about 15 months. What would a Tier-2 café need to match that?"],
    ["c", "To pay back ₹60 lakh in 15 months, a café needs ₹4 lakh of profit a month. So 70% of revenue minus ₹6.5 lakh must equal ₹4 lakh, which means revenue of ₹15 lakh a month. At ₹250 an order, that is 2,000 orders a month… sorry, let me redo that: ₹15 lakh ÷ ₹250 is 6,000 orders a month, or 200 orders a day."],
    ["n", "Catching and correcting your own slip calmly is fine. Interviewers care more about the self-check than about a perfect first pass."],
    ["i", "Is 200 orders a day realistic?"],
    ["c", "I would check what successful local cafés manage. If good local chains in Indore serve around 180 to 220 orders a day, then 200 is possible for us at the best sites, near colleges and offices, but not guaranteed. A smaller format with a lower set-up cost would also shorten payback."],
    ["i", "So what do you recommend?"],
    ["c", "Don’t open 20 cafés at once. Pilot five cafés in two cities, in a smaller, cheaper format near colleges and offices. If they reach about 180 to 200 orders a day within six months, roll out the rest. That limits the downside if demand turns out weaker than in the metros."],
    ["i", "Thank you."]
  ],
  takeaways: [
    "Work out unit economics and payback for one outlet before deciding on twenty.",
    "Turn the question around: what volume do we need to match our current returns?",
    "With high fixed costs, break-even volume is critical: small changes in orders per day swing payback a lot.",
    "A staged pilot with a clear success threshold is often the best answer to uncertain demand."
  ]
},

{
  id: "cgm", topic: "pricing", title: "Pricing a glucose-monitoring patch",
  difficulty: "Moderate", style: "Candidate-led", industry: "Pharma and healthcare", minutes: 25,
  prompt: "Your client is an Indian health-tech start-up about to launch a 14-day glucose-monitoring patch for people with diabetes. Worn on the arm, it reads blood sugar continuously and sends the readings to a phone app. How should it price the patch?",
  exhibits: {
    e1: { title: "Exhibit 1: Survey of target users", head: ["Price per 14-day patch", "Share of target users who would buy"], rows: [["₹2,000", "40%"], ["₹3,000", "20%"], ["₹4,000", "8%"], ["₹5,000", "3%"]] }
  },
  flow: [
    ["c", "To recap: a start-up is launching a 14-day continuous glucose patch in India and needs a price. What is its objective: maximise profit, or get as many users as possible early on? And who are the users?"],
    ["i", "Profit matters, but they also want enough users to convince doctors. Users are people with diabetes who check their sugar often, mainly those on insulin. Patients pay themselves; insurance doesn’t cover it."],
    ["c", "I would triangulate three views: the cost floor, meaning what it costs us to make and sell a patch; the alternatives and what they cost; and value, meaning what patients are willing to pay, which sets the ceiling. Then I’d pick a price that balances profit and adoption. Do we know our costs?"],
    ["i", "Each patch costs ₹1,500, including manufacturing and the pharmacy’s margin. An imported patch sells for ₹5,000. Many patients use finger-prick test strips instead, at about ₹15 a strip."],
    ["c", "A patient testing four times a day uses 56 strips in 14 days, about ₹840, plus the pain and hassle of pricking. So our floor is ₹1,500, strips cost about ₹840 for the same period, and the imported patch is ₹5,000. Our price should sit between ₹1,500 and ₹5,000. Do we have any data on willingness to pay?"],
    ["i", "Yes, from a survey.", "e1"],
    ["c", "Let me compare profit per 100 target users at each price.\n\nAt ₹2,000: 40 buyers × ₹500 profit = ₹20,000.\nAt ₹3,000: 20 buyers × ₹1,500 = ₹30,000.\nAt ₹4,000: 8 buyers × ₹2,500 = ₹20,000.\nAt ₹5,000: 3 buyers × ₹3,500 = ₹10,500.\n\nProfit peaks at around ₹3,000."],
    ["n", "A small table of price × volume × margin is the core move in most pricing cases. Notice the candidate compared profit, not revenue."],
    ["i", "But at ₹3,000 they get half the users they would at ₹2,000. Isn’t that a problem?"],
    ["c", "It is a real trade-off. Doctors are more likely to recommend a device many of their patients already use, and more users mean more data to improve the app. One option: a list price of ₹2,999 with a cheaper subscription, say ₹2,499 a patch on a six-month plan. Committed users get a lower price, we lock in repeat purchases, and the list price still earns more from occasional buyers."],
    ["i", "What would you watch after launch?"],
    ["c", "Uptake and repeat rates by plan, how many patients doctors recommend it to, and the share who go back to test strips. If uptake is weak, I’d lower the subscription price before touching the list price."],
    ["i", "Summarise your recommendation."],
    ["c", "Price the patch at ₹2,999, 40% below the imported option and about twice our cost, which maximises profit per user according to the survey. Add a six-month subscription at ₹2,499 a patch to build loyal users and give doctors a reason to recommend it. Review the price after six months of data."]
  ],
  takeaways: [
    "Triangulate cost (the floor), alternatives (reference points) and customer value (the ceiling).",
    "Compare profit at each price point, not revenue.",
    "Tactics such as subscriptions can serve two goals at once: profit and adoption.",
    "Say what you will measure after launch."
  ]
},

{
  id: "bus", topic: "pricing", title: "Setting the fare for an airport express bus",
  difficulty: "Easy", style: "Interviewer-led", industry: "Airlines and travel", minutes: 20,
  prompt: "Your client is launching premium air-conditioned buses from a tech park in Bengaluru to the airport, a 90-minute ride. A cab costs about ₹1,200 one way and a regular city bus about ₹300. What fare should it charge?",
  exhibits: {
    e1: { title: "Exhibit 1: Cost per trip", head: ["Item", "₹ per trip"], rows: [["Fuel", "3,000"], ["Driver", "800"], ["Bus lease and maintenance", "2,200"], ["Total", "6,000"]] },
    e2: { title: "Exhibit 2: Expected seats filled on a 40-seat bus", head: ["Fare", "Seats filled"], rows: [["₹400", "80%"], ["₹500", "65%"], ["₹600", "45%"]] }
  },
  flow: [
    ["i", "What would you consider when setting the fare?"],
    ["c", "Three things: our cost per seat, which sets the minimum; the alternatives, cabs at ₹1,200 and buses at ₹300, which frame what riders compare us with; and the value riders put on comfort, luggage space and reliability, which tells us how far above ₹300 we can go. I would also look at demand, since a higher fare fills fewer seats."],
    ["i", "Here is the cost per trip. If we fill 60% of the 40 seats, what fare do we need to break even?", "e1"],
    ["c", "60% of 40 is 24 passengers. ₹6,000 ÷ 24 = ₹250 per seat to break even."],
    ["i", "Here is what we expect at different fares. Which fare would you pick?", "e2"],
    ["c", "Let me work out profit per trip.\n\nAt ₹400: 32 passengers, revenue ₹12,800, profit ₹6,800.\nAt ₹500: 26 passengers, revenue ₹13,000, profit ₹7,000.\nAt ₹600: 18 passengers, revenue ₹10,800, profit ₹4,800.\n\n₹500 makes slightly more per trip than ₹400, and both beat ₹600."],
    ["n", "When two options are this close, say so, then use a second criterion to choose. That shows better judgement than picking the biggest number."],
    ["i", "So, ₹500?"],
    ["c", "Profit is almost the same at ₹400 and ₹500, but ₹400 carries six more riders per trip, which builds the habit and word of mouth a new service needs. I would launch at ₹449, between the two, with a 10-ride pass at ₹3,990 for frequent flyers, and revisit after three months of data on how full the buses are."],
    ["i", "Good. Thank you."]
  ],
  takeaways: [
    "Break-even price = cost per trip ÷ expected passengers.",
    "Compare profit per trip across price points; revenue alone can mislead.",
    "When options are close, use strategic goals, such as building a habit early, to decide.",
    "Passes and bundles reward regular customers without cutting the headline price."
  ]
},

{
  id: "spices", topic: "growth", title: "Doubling revenue at a South Indian spice brand",
  difficulty: "Moderate", style: "Candidate-led", industry: "FMCG and consumer goods", minutes: 30,
  prompt: "Your client is a spice and masala company based in Kerala with ₹200 crore of revenue, 80% of it from South India. The promoters want to double revenue to ₹400 crore in five years. How should they get there?",
  exhibits: {
    e1: { title: "Exhibit 1: Growth options sized by the client’s team", head: ["Option", "Extra revenue in year 5 (₹ crore)", "Investment (₹ crore)", "Note"], rows: [["Push blended masalas in South India", "70", "30", "Category growing 12% a year"], ["Enter Maharashtra and Gujarat", "60", "50", "Strong local brands"], ["Online and quick commerce", "40", "10", "Fast growth, thinner margins"], ["Exports to the Gulf", "50", "15", "Large Indian community"], ["Buy a North Indian masala brand", "80", "150", "Integration risk"]] }
  },
  flow: [
    ["c", "So a Kerala spice company with ₹200 crore of revenue, mostly from South India, wants ₹400 crore in five years, about 15% growth a year. Before I structure: how fast is the business growing today, what does it sell, and through which channels?"],
    ["i", "It grows about 6% a year. 70% of sales are plain spices such as chilli and turmeric powder, 30% blended masalas. 85% is sold through small grocery stores, 10% through supermarkets and 5% online."],
    ["c", "Thanks. I would first work out the gap, then look for growth in four places: selling more of what we already sell where we sell it, new products, new markets or channels, and acquisitions. Then I would rank the options by revenue, investment and risk.\n\nThe gap first. At 6% a year, ₹200 crore becomes 200 × 1.06⁵, about ₹268 crore in five years. So we need roughly ₹130 crore of extra revenue from new initiatives."],
    ["n", "Working out the gap after organic growth sets up the rest of the case: every option can be judged against the ₹130 crore needed."],
    ["i", "Good. The client’s team has sized some options.", "e1"],
    ["c", "One way to compare them is extra revenue per rupee invested.\n\nOnline: ₹40 crore from ₹10 crore, 4 times.\nGulf exports: ₹50 crore from ₹15 crore, about 3.3 times.\nBlended masalas: ₹70 crore from ₹30 crore, about 2.3 times.\nWest India: ₹60 crore from ₹50 crore, 1.2 times.\nAcquisition: ₹80 crore from ₹150 crore, about half.\n\nThe top three, masalas, online and exports, add ₹160 crore for ₹55 crore of investment, which more than covers the ₹130 crore gap."],
    ["i", "Why not just buy the North Indian brand? It’s the biggest single option."],
    ["c", "It is the biggest, but it costs ₹150 crore, three-quarters of a year’s revenue, and carries integration risk. The three organic options get us there with about a third of the money and build on what we already do well: our brand, products and sourcing. I would keep the acquisition in reserve in case the organic plan falls behind."],
    ["i", "Any risks in your plan?"],
    ["c", "Online sales have thinner margins, so revenue could double while profit lags; we should watch margins channel by channel. Exports depend on food-safety certification and rules in the Gulf. And pushing masalas means competing with big national brands, so we need a clear regional-taste position."],
    ["i", "Summarise for the promoters."],
    ["c", "To reach ₹400 crore in five years: the current business will get us to about ₹268 crore, and the remaining ₹130 crore can come from pushing blended masalas in the South, building online and quick-commerce sales, and exporting to the Gulf. Together they add about ₹160 crore for ₹55 crore of investment, leaving headroom if one disappoints. Entering West India or buying a brand can wait for phase two."]
  ],
  takeaways: [
    "Quantify the gap after organic growth before choosing initiatives.",
    "Rank options with a simple ratio, such as revenue per rupee invested, then sense-check the risk.",
    "The biggest option is not always the best; capital and risk matter.",
    "Plan for more than the gap, in case one initiative underdelivers."
  ]
},

{
  id: "saas", topic: "growth", title: "Why a payroll software start-up stopped growing",
  difficulty: "Moderate", style: "Interviewer-led", industry: "Technology and SaaS", minutes: 30,
  prompt: "Your client sells payroll software to small and mid-sized businesses in India, with ₹60 crore of annual recurring revenue. Growth has slowed from 60% to 10% a year, and investors expect 40%. What is going on, and how can growth recover?",
  exhibits: {
    e1: { title: "Exhibit 1: Customers and revenue by segment", head: ["Segment", "Customers today", "Revenue per customer per year", "New customers last year", "Share who left last year"], rows: [["Small (under 20 staff)", "6,000", "₹60,000", "2,500", "45%"], ["Mid-sized (20–200 staff)", "800", "₹3 lakh", "300", "8%"]] },
    e2: { title: "Exhibit 2: Why small customers left (exit survey)", head: ["Reason", "Share"], rows: [["Set-up too complex, no help", "50%"], ["Price", "30%"], ["Went out of business", "20%"]] }
  },
  flow: [
    ["i", "How would you break down the revenue growth of a software company like this?"],
    ["c", "Growth in recurring revenue comes from new customers, minus the revenue lost from customers who leave, plus changes in what existing customers pay through price increases or upgrades. I would look at each by segment, because small and mid-sized businesses behave differently."],
    ["i", "Here is the data by segment. How much recurring revenue did they add last year, net?", "e1"],
    ["c", "New revenue: small, 2,500 × ₹60,000 = ₹15 crore; mid-sized, 300 × ₹3 lakh = ₹9 crore. That’s ₹24 crore.\n\nLost revenue: 45% of 6,000 small customers is 2,700 customers × ₹60,000 = ₹16.2 crore. 8% of 800 mid-sized customers is 64 × ₹3 lakh, about ₹1.9 crore. That’s about ₹18 crore.\n\nNet, about ₹6 crore, which is 10% of ₹60 crore, matching the slowdown."],
    ["n", "Reconciling your numbers with a fact you were given (10% growth) is a quiet way to show your maths is right."],
    ["i", "So what is the real problem?"],
    ["c", "The small segment is a leaky bucket. We win ₹15 crore of small customers a year and lose ₹16.2 crore, so all our sales effort there is cancelled out. Mid-sized customers are worth five times as much each and rarely leave."],
    ["i", "Here is why small customers left. What would you do?", "e2"],
    ["c", "Half of them left because set-up was too hard, which is fixable. First, guided onboarding: a set-up wizard, templates, and help through the accountants who already serve these firms. Second, shift sales effort towards mid-sized firms, where each customer is worth more and stays longer. Third, for price-sensitive small firms, offer a discounted annual plan, which also commits them for a year."],
    ["i", "Would that get them to 40%?"],
    ["c", "If onboarding halves small-firm churn to about 22%, we lose 1,350 customers instead of 2,700, which saves ₹8.1 crore. Net growth rises from ₹6 crore to about ₹14 crore, around 23%. If we also double new mid-sized customers to 600, that adds ₹9 crore, taking net new revenue to about ₹23 crore, close to 40%. So we need both levers."],
    ["i", "Good. Final recommendation?"],
    ["c", "Growth stalled because small customers leave as fast as we win them, mostly because set-up is hard. Fix onboarding to halve small-customer churn, and double down on mid-sized firms that pay five times more and stay. Together these bring growth back to about 38–40%. Start with an onboarding pilot for all new small customers next month and track how many are still with us after 90 days."]
  ],
  takeaways: [
    "Recurring-revenue growth = new revenue − lost revenue (churn) ± changes in what customers pay.",
    "Look segment by segment: the average hid one segment leaking all its gains.",
    "Exit surveys turn churn from a number into causes you can fix.",
    "Show how far each lever moves the metric, and whether one is enough."
  ]
},

{
  id: "cement", topic: "ma", title: "Should a cement maker buy a rival’s plant?",
  difficulty: "Moderate", style: "Candidate-led", industry: "Steel, cement and metals", minutes: 30,
  prompt: "Your client is a South Indian cement company with 10 million tonnes a year of capacity. Its plants in Karnataka are running full. A struggling rival has offered to sell its 2-million-tonne Karnataka plant for ₹1,600 crore. Should the client buy it?",
  exhibits: {
    e1: { title: "Exhibit 1: The rival’s plant today, and under the client", head: ["Metric", "Today", "Under the client (estimate)"], rows: [["Capacity", "2 million tonnes", "2 million tonnes"], ["Capacity used", "60%", "85%"], ["EBITDA per tonne", "₹600", "₹900"], ["Why the difference", "Weak brand, long freight routes", "Client’s dealers and logistics"]] }
  },
  flow: [
    ["c", "To recap: a cement company whose Karnataka plants are full has been offered a rival’s 2-million-tonne plant for ₹1,600 crore, and wants to know whether to buy. Is the goal more capacity in Karnataka, and what are the alternatives, such as building a new plant?"],
    ["i", "Yes, it wants more capacity in Karnataka. Building a plant of the same size would cost about ₹1,800 crore and take three years."],
    ["c", "I would assess the deal in four steps: strategic fit, meaning whether we need the capacity and the plant suits us; the target’s quality, such as its condition and limestone reserves; value, meaning what the plant is worth to us including synergies, compared with the price; and risks and alternatives, mainly building our own plant."],
    ["i", "Strategic fit is good. The plant is in decent shape and has 30 years of limestone. Let’s talk value. Here is what we know.", "e1"],
    ["c", "Today the plant uses 60% of 2 million tonnes, so 1.2 million tonnes, at ₹600 a tonne: EBITDA of about ₹72 crore. Under us, at 85% use and ₹900 a tonne, that is 1.7 million tonnes × ₹900, about ₹153 crore."],
    ["i", "Cement deals usually happen at about 12 times EBITDA."],
    ["c", "Then the plant is worth about 12 × ₹72 crore = ₹864 crore as it stands, and 12 × ₹153 crore, about ₹1,840 crore, with our improvements. At ₹1,600 crore we would hand most of the synergies to the seller, but we would still pay less than the ₹1,800 crore cost of building, and get the capacity three years sooner."],
    ["n", "Valuing the target both stand-alone and with synergies shows how much of the value the buyer is paying away. That is the heart of most M&A cases."],
    ["i", "So would you pay ₹1,600 crore?"],
    ["c", "I would buy, but negotiate. The seller is struggling, which gives us leverage, and the stand-alone value is well below ₹1,600 crore. I would open around ₹1,200 crore and walk away above ₹1,600 crore, because beyond that, building our own plant looks better. Before signing I would also want the limestone mining lease confirmed and an estimate of any kiln upgrade costs."],
    ["i", "What could go wrong after the deal?"],
    ["c", "The synergies could take longer than planned, for example if dealers are slow to take on the extra volume. The plant’s workforce might resist changes. And cement demand in Karnataka could slow if construction weakens. I would plan the first 100 days carefully: dealer onboarding, freight routes and energy efficiency."],
    ["i", "Summarise."],
    ["c", "Buy the plant. It gives us capacity in a market where we are sold out, three years sooner and more cheaply than building. It is worth about ₹1,840 crore to us with our dealers and logistics, but only about ₹860 crore as it stands, so we should negotiate hard, opening near ₹1,200 crore and capping our bid at ₹1,600 crore, subject to checks on limestone rights and the kiln’s condition."]
  ],
  takeaways: [
    "Assess strategic fit, target quality, value versus price, and risks, including the option to build.",
    "Value the target stand-alone and with synergies; the gap shows your negotiating room.",
    "Know your walk-away price and why: here, the cost of building instead.",
    "Integration planning is part of the recommendation, not an afterthought."
  ]
},

{
  id: "labs", topic: "ma", title: "A private equity bet on a diagnostics chain",
  difficulty: "Challenging", style: "Interviewer-led", industry: "Hospitals and diagnostics", minutes: 35,
  prompt: "Your client, a private equity fund, is considering buying 60% of a chain of 40 diagnostic labs in Gujarat. The seller wants ₹600 crore for the 60% stake, valuing the company at ₹1,000 crore. The fund needs to triple its money in five years. Should it invest?",
  exhibits: {
    e1: { title: "Exhibit 1: The chain today", head: ["Metric", "Value"], rows: [["Labs", "40"], ["Revenue per lab per year", "₹5 crore"], ["EBITDA margin", "20%"], ["Market growth (Gujarat diagnostics)", "12% a year"], ["Typical exit multiple for diagnostics chains", "20 × EBITDA"]] }
  },
  flow: [
    ["i", "What would you look at in due diligence?"],
    ["c", "Five things. The market: growth, and competition from national chains and hospital labs. The company: its reputation with doctors and patients, test mix, quality accreditation and home-collection network. Unit economics: what a lab earns and how quickly new labs ramp up. The management team. And the deal itself: the price, what must happen for us to triple our money, and how we would exit."],
    ["i", "Let’s go straight to the numbers. What is the company’s EBITDA, and what multiple is the fund paying?", "e1"],
    ["c", "Revenue is 40 labs × ₹5 crore = ₹200 crore. At a 20% margin, EBITDA is ₹40 crore. The price values the company at ₹1,000 crore, so the fund is paying 25 times EBITDA."],
    ["i", "What does the company need to look like in five years for the fund to triple its money?"],
    ["c", "The fund puts in ₹600 crore and needs ₹1,800 crore back. Its 60% stake must be worth ₹1,800 crore, so the whole company must be worth ₹3,000 crore. At an exit multiple of 20 times, EBITDA must reach ₹150 crore, almost four times today’s ₹40 crore."],
    ["n", "Working backwards from the return target to the required EBITDA is the standard private equity move. It turns “is this a good deal?” into “is this plan believable?”"],
    ["i", "How could EBITDA get to ₹150 crore?"],
    ["c", "Two levers: more labs and more profit per lab. Today each lab makes ₹1 crore of EBITDA. If we grow to 100 labs and lift EBITDA per lab to ₹1.5 crore, through home collection, contracts with hospitals and companies, and a richer test mix, we reach ₹150 crore. But that means opening 60 labs in five years while raising margins, which is aggressive, especially as new labs take two to three years to mature."],
    ["i", "What would you advise the fund?"],
    ["c", "The business is attractive: a growing market, a healthy margin and room to expand. But at 25 times EBITDA the price assumes almost everything goes right, so I would negotiate the valuation down. At ₹800 crore, the fund pays ₹480 crore for 60% and needs ₹1,440 crore back, so the company must be worth ₹2,400 crore, which is ₹120 crore of EBITDA: about 80 labs at ₹1.5 crore each, which is far more reachable. I would also consider paying part of the price later, only if growth targets are met."],
    ["i", "And the main risks?"],
    ["c", "National chains cutting prices, new labs ramping up more slowly than planned, finding enough qualified pathologists, and quality lapses, which can damage a diagnostics brand overnight."],
    ["i", "Good. Wrap up."],
    ["c", "Invest, but not at ₹1,000 crore. At that price the fund needs EBITDA to grow almost fourfold to ₹150 crore in five years, which requires 60 new labs and higher margins. At an ₹800 crore valuation the requirement falls to ₹120 crore, achievable with about 80 labs. Offer close to ₹800 crore, with part of the payment linked to performance."]
  ],
  takeaways: [
    "Work backwards: return target → exit value → required EBITDA → operating plan.",
    "Turn the required EBITDA into concrete operating numbers (labs, profit per lab) to judge whether it is believable.",
    "If the plan is too aggressive, the fix is often the price or the deal structure, not “don’t invest”.",
    "Know the standard levers: entry multiple, growth, margin and exit multiple."
  ]
},

{
  id: "millet", topic: "npl", title: "Launching a baked millet snack",
  difficulty: "Easy", style: "Candidate-led", industry: "FMCG and consumer goods", minutes: 25,
  prompt: "Your client is an Indian snacks company with ₹800 crore of revenue, mostly from potato chips and namkeen. It wants to launch a baked snack made from millets. How should it launch, and what would success look like?",
  exhibits: {
    e1: { title: "Exhibit 1: Economics of one ₹40 pack", head: ["Item", "₹ per pack"], rows: [["Price to the consumer (MRP)", "40"], ["Retailer and distributor margins", "10"], ["Client receives", "30"], ["Ingredients, packing and freight", "15"], ["Contribution", "15"]] }
  },
  flow: [
    ["c", "So a large chips and namkeen company wants to launch a baked millet snack, and needs a launch plan and a way to measure success. Why millets, and why now?"],
    ["i", "Healthy snacks are about a ₹2,000 crore segment growing about 20% a year, against 8% for snacks overall. Millets are popular with health-conscious buyers."],
    ["c", "Then I would build the plan around six questions: who the customer is, what the product and positioning are, the price, where it is sold, how we promote it, and the economics and success measures.\n\nThe customer: urban, health-conscious 20- to 40-year-olds who snack between meals but want something better than chips. Positioning: tasty but healthier, baked not fried, high in protein and fibre. That is different from our chips brand, so I might use a separate sub-brand."],
    ["i", "What price would you set?"],
    ["c", "Healthy snacks sell at about ₹40 to ₹50 for 70 grams, while our chips sell at ₹20 for 50 grams. I would launch at ₹40 for 70 grams, the accessible end of the healthy segment, plus a ₹10 pack to drive trial."],
    ["i", "Here is the economics of the ₹40 pack. If they spend ₹30 crore on marketing in year one, how many packs must they sell to cover it?", "e1"],
    ["c", "Each pack contributes ₹15, so ₹30 crore ÷ ₹15 = 2 crore packs a year, about 55,000 packs a day across India."],
    ["n", "Break-even volume = fixed spend ÷ contribution per unit. It is quick to compute and lets the interviewer test your feel for scale."],
    ["i", "Is that achievable?"],
    ["c", "Our ₹800 crore chips business, at roughly ₹15 received per pack, is about 50 crore packs a year. So 2 crore millet packs would be about 4% of our current volume, which seems achievable if people buy it again."],
    ["i", "Where would you sell it?"],
    ["c", "Start where health-conscious buyers shop: supermarkets, quick-commerce apps and e-commerce in the top ten cities, plus gyms and office cafeterias. Our existing distribution to small grocery stores can follow once the brand is known. For promotion: sampling, fitness influencers and offers on quick-commerce apps."],
    ["i", "How would you know if the launch is working?"],
    ["c", "In the first three months, trial and repeat rates: I’d want at least 30% of buyers to buy again. Then sales per store against the 55,000-packs-a-day benchmark, and contribution after promotions. If repeat purchase is weak, the product needs fixing before we spend more on marketing."],
    ["i", "Summarise."],
    ["c", "Launch a baked millet snack under a separate healthy sub-brand at ₹40 for 70 grams plus a ₹10 trial pack, aimed at health-conscious urban adults, starting in supermarkets, quick-commerce apps and gyms in ten cities. We need about 2 crore packs in year one to cover ₹30 crore of marketing, around 4% of our chips volume. Watch for repeat purchase above 30% before scaling to small grocery stores nationwide."]
  ],
  takeaways: [
    "A launch plan covers customer, positioning, price, channels, promotion, and economics with success measures.",
    "Break-even volume = fixed spend ÷ contribution per unit.",
    "Sense-check volumes against something you know, such as the client’s current business.",
    "Repeat purchase, not trial, tells you whether a new product works."
  ]
},

{
  id: "gigcard", topic: "npl", title: "A credit card for gig workers",
  difficulty: "Moderate", style: "Interviewer-led", industry: "Banking and fintech", minutes: 30,
  prompt: "Your client, a mid-sized private bank, is considering a credit card for delivery and ride-hailing workers that uses their platform earnings data to set credit limits. Should it launch?",
  exhibits: {
    e1: { title: "Exhibit 1: Expected economics per card per year", head: ["Item", "₹ per card"], rows: [["Fees from merchants (interchange)", "1,100"], ["Interest income", "1,500"], ["Annual and late fees", "300"], ["Credit losses (5% of an average balance of ₹10,000)", "–500"], ["Operating costs", "–600"], ["Acquisition cost, spread over 3 years", "–300"], ["Profit", "1,500"]] }
  },
  flow: [
    ["i", "How would you decide whether to launch?"],
    ["c", "I would look at four things: the size of the opportunity; the economics of a card, especially credit risk; the bank’s ability to win and serve these customers; and strategic fit, for example whether this brings in new customers for savings accounts and loans. Then a decision and a launch approach."],
    ["i", "Let’s size it. India has about 1 crore gig workers. How many cards could the bank issue in three years?"],
    ["c", "Not every gig worker qualifies. I’ll assume about 30% have a year or more of steady platform earnings and a bank account we can see, so 30 lakh eligible. If the bank partners with one or two large platforms and reaches 10% of them in three years, that’s about 3 lakh cards."],
    ["i", "Here are the expected economics per card. What is the annual profit at 3 lakh cards?", "e1"],
    ["c", "₹1,500 per card × 3 lakh cards = ₹45 crore a year."],
    ["i", "What if losses are higher than expected?"],
    ["c", "Gig incomes are volatile, so losses could easily be three times higher: 15% instead of 5%, or ₹1,500 per card instead of ₹500. Profit per card would fall from ₹1,500 to ₹500, and total profit to ₹15 crore. Still profitable, but thin, so credit risk is the thing to manage."],
    ["n", "Stress-testing the riskiest assumption, here credit losses, is what separates a good answer from a great one in a launch case."],
    ["i", "How would you manage that risk?"],
    ["c", "Link repayment to platform payouts, so the minimum due is deducted from weekly earnings, with the worker’s consent. Start with small limits, say ₹5,000 to ₹10,000, and raise them for people who repay well. And use earnings history from the platform, not just credit scores, which many gig workers don’t have."],
    ["i", "So, launch or not?"],
    ["c", "Launch, but as a pilot. Partner with one large platform, issue 25,000 cards with small limits and payout-linked repayment, and track losses for six to nine months. Scale towards 3 lakh cards only if losses stay below about 8%, where profit per card is still around ₹1,200. The bank also gains young customers it can later serve with savings accounts and loans."],
    ["i", "Great, thanks."]
  ],
  takeaways: [
    "Size the opportunity in steps: total population → eligible → realistic uptake.",
    "Build the economics per unit, then multiply out.",
    "Stress-test the riskiest assumption and show how the answer changes.",
    "A pilot with a clear threshold for scaling is a strong recommendation under uncertainty."
  ]
},

{
  id: "metro", topic: "unconventional", title: "Long queues at a metro station",
  difficulty: "Easy", style: "Candidate-led", industry: "Public sector and government", minutes: 20,
  prompt: "At one busy interchange station on a city metro, people queue for up to 25 minutes to get in during the morning peak. The metro corporation wants to fix this within three months, without major construction.",
  exhibits: {
    e1: { title: "Exhibit 1: Morning peak, passengers per hour", head: ["Stage", "Units", "Capacity per unit", "Total capacity", "Peak demand"], rows: [["Token counters and machines", "6", "300", "1,800", "2,160 (30% buy tokens)"], ["Security check lanes", "6", "1,000", "6,000", "7,200"], ["Entry gates", "12", "1,500", "18,000", "7,200"]] }
  },
  flow: [
    ["c", "Let me recap: at one interchange station, morning queues reach 25 minutes, and we need a fix within three months without big construction. Do we know where people queue, and how many arrive in the peak?"],
    ["i", "About 7,200 passengers arrive in the peak hour. Queues form before the security check and at the token counters."],
    ["c", "I would follow a passenger’s journey through the station: buying a token or using a card, the security check, the entry gates, then the platform. At each stage I would compare capacity with demand to find the bottleneck, then look for ways to add capacity or reduce demand at that stage."],
    ["n", "For operations cases, walking through the process step by step is the natural structure. The bottleneck is wherever demand exceeds capacity."],
    ["i", "Here are the numbers.", "e1"],
    ["c", "There are two bottlenecks. Security can handle 6,000 people an hour, but 7,200 arrive, so 1,200 an hour can’t get through. Token sales can handle 1,800, but 2,160 people need tokens, a shortfall of 360. The gates are fine, with 18,000 of capacity.\n\nSecurity is the bigger problem. By the end of the peak hour about 1,200 people are waiting there, which takes 1,200 ÷ 6,000 = 0.2 hours, or 12 minutes, to clear. Add the token queue in front, and that explains the long waits."],
    ["i", "What would you do?"],
    ["c", "For security: add two lanes, which raises capacity to 8,000, above the 7,200 who arrive. We could also add a fast lane for people without bags, since checking a person is quicker than scanning a bag.\n\nFor tokens: reduce the number of people who need one. If QR tickets on phones get a small discount and are promoted well, the share buying tokens could fall from 30% to 20%, which is 1,440 people, within our 1,800 capacity. Two more ticket machines would add a buffer."],
    ["i", "Anything else?"],
    ["c", "Two cheaper ideas: open a second entrance if the station has an underused one, and work with large offices nearby to stagger start times, which spreads the peak. I would measure queue times every week after each change."],
    ["i", "Summarise."],
    ["c", "Queues form because the security check can handle 6,000 people an hour while 7,200 arrive, and token sales are also about 360 an hour short. Two more security lanes, a fast lane for people without bags, and moving token buyers to discounted QR tickets would remove both bottlenecks within three months, without construction."]
  ],
  takeaways: [
    "Map the process and compare capacity with demand at each step to find the bottleneck.",
    "Improving a stage that isn’t the bottleneck, like the gates here, does nothing for the queue.",
    "You can add capacity or cut demand: both count.",
    "Excess demand ÷ capacity tells you how long a queue takes to clear."
  ]
},

{
  id: "vaccines", topic: "unconventional", title: "Raising child vaccination in a rural district",
  difficulty: "Moderate", style: "Interviewer-led", industry: "Public sector and government", minutes: 30,
  prompt: "The health officer of a largely rural district has asked for help. Only 62% of children are fully vaccinated, against a state average of 85%. The target is 90% within two years. What should the district do?",
  exhibits: {
    e1: { title: "Exhibit 1: Why children missed vaccines (survey of 200 families)", head: ["Main reason", "Share of families"], rows: [["Session day clashes with work, losing a day’s wages", "35%"], ["Did not know the date of the session", "25%"], ["Fear of side effects", "20%"], ["Vaccine out of stock at the centre", "10%"], ["Centre too far away", "10%"]] }
  },
  flow: [
    ["i", "How would you structure the reasons coverage might be low?"],
    ["c", "I would split it three ways. Supply: are vaccines and trained staff available, is the cold chain working, and are sessions held often enough? Access: distance to the centre, transport and session timings. Demand: do parents know when to come, do they trust vaccines, and can they afford the time off? I would also check that the records are accurate, since coverage could be under-reported."],
    ["i", "Here is a survey of families whose children missed vaccines. What stands out?", "e1"],
    ["c", "Most of the problem is access and demand, not supply. 35% can’t afford to lose a day’s wages, 25% didn’t know the date, and 20% fear side effects. Only 10% faced stock-outs. So fixing timings, reminders and trust would address 80% of the reasons."],
    ["i", "The district has about 40,000 births a year. How many more children need to be fully vaccinated each year to reach 90%?"],
    ["c", "At 62%, 24,800 children are vaccinated and 15,200 are not. At 90% we need 36,000, so 11,200 more a year."],
    ["i", "Suppose evening and Sunday sessions fix 60% of the work-clash cases, text and health-worker reminders fix 70% of the ‘didn’t know’ cases, counselling by local leaders fixes 40% of the fear cases, better stock planning fixes 90% of stock-outs, and outreach camps fix half of the distance cases. Do we get there?"],
    ["c", "Applying those to the 15,200 children:\n\nWork clash: 35% is 5,320 children; 60% fixed is about 3,190.\nDidn’t know: 25% is 3,800; 70% is 2,660.\nFear: 20% is 3,040; 40% is about 1,220.\nStock-outs: 10% is 1,520; 90% is about 1,370.\nDistance: 10% is 1,520; half is 760.\n\nThat totals about 9,200 more children, taking coverage to about 85%. A big improvement, but still about 2,000 children short of 90%."],
    ["n", "Working out each lever separately and then adding up shows exactly how far the plan gets, and how big the remaining gap is."],
    ["i", "How would you close the rest of the gap?"],
    ["c", "First, push harder on the two biggest groups. A small reward for completing the schedule, such as a food kit, could bring in more of the work-clash families, and mothers whose children are vaccinated can be powerful voices against fear. Second, track every child: a monthly list of children who are due, followed up by health workers, so nobody drops out between doses."],
    ["i", "Summarise your plan."],
    ["c", "Coverage is low mainly because of access and demand, not supply: parents lose wages, don’t know session dates or fear side effects. Evening and Sunday sessions, reminders, community counselling, better stock planning and outreach camps can lift coverage from 62% to about 85%. To reach 90%, add a small reward for completing the schedule and track every child who is due each month."]
  ],
  takeaways: [
    "Public-sector cases still need structure: supply, access and demand.",
    "Let the data tell you which branch matters; here, access and demand dominated.",
    "Estimate each intervention’s effect separately and add them up to see if the target is met.",
    "Be honest when the plan falls short, then add levers to close the gap."
  ]
},

{
  id: "orders", topic: "guesstimate", title: "Daily food-delivery orders in Hyderabad",
  difficulty: "Easy", style: "", industry: "Restaurants and food delivery", minutes: 15,
  prompt: "Estimate the number of food-delivery orders placed in Hyderabad on a typical day.",
  exhibits: {},
  flow: [
    ["c", "Before I start: do we mean orders across all delivery apps, for restaurant food only, on an average day?"],
    ["i", "Yes: all apps, restaurant food, an average day."],
    ["c", "I’ll estimate from the demand side: people who order, times how often they order. Then I’ll sanity-check from the supply side using delivery riders.\n\nHyderabad has about 1 crore people. Most orders come from people aged roughly 15 to 45 with a smartphone and some spare income. I’ll assume 40% of the population is in that age group, which is 40 lakh, and that 60% of them can afford to order and use the apps: about 24 lakh potential customers."],
    ["i", "Is 60% realistic?"],
    ["c", "It may be high for the city as a whole, since lower-income households rarely order. But Hyderabad has a large population of IT workers and students who order often. I’ll keep 60% and flag it as the assumption to test."],
    ["n", "When challenged, explain the reasoning behind an assumption, then either adjust it or keep it and flag it. Don’t change it just because you were asked."],
    ["i", "Fine. Go on."],
    ["c", "Now frequency. I’ll split the 24 lakh into three groups:\n\nHeavy users, 20%, order three times a week.\nRegular users, 50%, order once a week.\nOccasional users, 30%, order twice a month, about 0.5 times a week.\n\nWeighted, that is 0.2 × 3 + 0.5 × 1 + 0.3 × 0.5 = 0.6 + 0.5 + 0.15 = 1.25 orders per person per week. 24 lakh × 1.25 = 30 lakh orders a week, or about 4.3 lakh a day. Adding about 10% for office and group orders gives roughly 4.7 lakh orders a day."],
    ["i", "How would you sanity-check that?"],
    ["c", "From the supply side: if Hyderabad has around 30,000 active delivery riders and each does about 15 orders a day, that is 4.5 lakh orders, close to my estimate. So I’d say about 4.5 lakh orders a day, in a range of 4 to 5 lakh."],
    ["i", "Good."]
  ],
  takeaways: [
    "Clarify the scope first: which apps, what kind of food, which day.",
    "Segment users by how often they order instead of using one average.",
    "When challenged, defend or adjust assumptions with reasons.",
    "Sanity-check with a second method (here, the supply side) and give a range."
  ]
},

{
  id: "screen", topic: "guesstimate", title: "Annual revenue of one multiplex screen",
  difficulty: "Moderate", style: "", industry: "Media and entertainment", minutes: 20,
  prompt: "Estimate the annual revenue of a single screen in a multiplex in a big Indian city.",
  exhibits: {},
  flow: [
    ["c", "Do we include food and drinks and advertising, or only tickets? And is this a typical screen in a mall multiplex?"],
    ["i", "Include everything the screen earns: tickets, food and drinks, and ads. A typical mall multiplex in a metro."],
    ["c", "I’ll estimate from the supply side: seats × shows × occupancy gives the number of viewers, then revenue per viewer from tickets and food, plus advertising.\n\nA typical screen has about 250 seats and runs 5 shows a day, so 1,250 seats a day. Occupancy varies a lot by day: I’ll assume 25% on weekdays and 55% at weekends."],
    ["i", "Why so different?"],
    ["c", "Weekday shows, especially in the afternoon, are often close to empty, while weekend evenings can sell out for big films. Across the week that averages about a third of seats filled, which seems reasonable."],
    ["i", "OK, continue."],
    ["c", "Viewers per week: weekdays, 5 days × 1,250 × 25%, about 1,560. Weekends, 2 days × 1,250 × 55%, about 1,380. That’s about 2,940 viewers a week, or roughly 1.53 lakh a year.\n\nRevenue per viewer: an average ticket of about ₹250, and about ₹120 on food and drinks. Tickets bring in 1.53 lakh × ₹250, about ₹3.8 crore, and food 1.53 lakh × ₹120, about ₹1.8 crore. Advertising before the shows might add about ₹30 lakh a year. In total, about ₹5.9 crore; call it ₹6 crore a year."],
    ["n", "Laying out the formula first (seats × shows × occupancy × revenue per viewer) makes the estimate easy to follow and to adjust."],
    ["i", "What would change your number most?"],
    ["c", "Occupancy and food spend. If occupancy were 5 points higher across the week, viewers would rise by about 15%. And food is very profitable, so although it is about a third of revenue, it may be closer to half of the profit. A year with several blockbusters could push the screen to ₹7–8 crore."],
    ["i", "Good."]
  ],
  takeaways: [
    "For businesses with fixed capacity, estimate from the supply side: capacity × utilisation × price.",
    "Split by time when demand varies, such as weekdays and weekends.",
    "Include every revenue stream the question covers, such as food and advertising.",
    "Close by naming the assumptions your answer is most sensitive to."
  ]
}

];
