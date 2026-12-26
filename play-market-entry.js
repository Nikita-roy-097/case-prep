// CaseKraft written cases: market-entry. Original examples written for this site, in the style of consulting-club casebooks.
// None of the text comes from a casebook, and the companies are made up. mocks.js has the title, level and length of each case.
// flow lines: ["i", text] interviewer, ["c", text] a strong answer, ["n", text] coach’s note; a third item names an exhibit shown after the line.
// Below the cases: what to ask the student at each turn, in order: [skill, instruction, check?]. 0 marks a turn that needs no answer.
// check: { q: what to enter, v: the answer, tol: how far off is still right } or { q, v, lo, hi } for an open estimate.
window.CK_PLAY([

{
  id: "coffee",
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
  id: "yoga",
  prompt: "Your client runs four yoga studios in Pune. They’re full in the evening and nearly empty during the day. The founder wants to offer classes inside offices, paid for by employers. Should she?",
  exhibits: {
    e1: { title: "Exhibit 1: One office with three classes a week (₹ a month)", head: ["Item", "Amount"], rows: [["Employer pays", "40,000"], ["Teacher", "16,000"], ["Travel", "4,000"], ["Mats and booking app", "4,000"]], note: "A salesperson and a planner would cost ₹3.2 lakh a month in total." },
    e2: { title: "Exhibit 2: Offices in Pune with more than 200 people", head: ["Item", "Number"], rows: [["All such offices", "600"], ["Would pay for classes", "1 in 4"], ["Already have a provider", "60"]] }
  },
  flow: [
    ["c", "So she wants to fill quiet daytime hours by teaching in offices. Two questions: what would make this a success for her, in money and by when? And does she have teachers who are free during the day, or would she have to hire?"],
    ["i", "She’d like ₹3 lakh of profit a month from it, soon. She pays teachers by the class, and twelve of them have time during the day."],
    ["c", "I’d answer four questions. Do employers want this, and how many of them are there? Does one office earn money, and how many do we need? Can we win them against others who already do it? And can the founder do this without hurting the studios?\n\nI’d begin with one office, because if that loses money, the rest doesn’t matter."],
    ["i", "Here’s what one office looks like.", "e1"],
    ["c", "One office pays ₹40,000 and costs ₹24,000 for teacher, travel and mats. That leaves ₹16,000 a month.\n\n₹3.2 lakh ÷ ₹16,000 = 20 offices to break even. For ₹3 lakh of profit on top, she needs ₹6.2 lakh, so about 39 offices."],
    ["n", "The candidate worked out the break-even point and the goal in one go. Always bring the sum back to what the client asked for."],
    ["i", "And this is the market.", "e2"],
    ["c", "One in four of 600 offices would pay, so 150. Sixty already have someone, which leaves 90. To break even she needs 20 of those 90, a bit over a fifth. That’s hard but possible in a year. For ₹3 lakh of profit she needs 39, which is more than four in ten. I wouldn’t promise that for the first year."],
    ["i", "So is it a no?"],
    ["c", "Not yet. The ₹3.2 lakh is only needed once there are many offices. With five offices close to her studios, she could sell and plan it herself. Five offices leave ₹80,000 a month with no extra staff. That also shows her the thing nobody knows yet: whether people still come in the third month. Office classes are full in January and empty in March, and an employer who sees two people on the mats will cancel."],
    ["i", "What’s your advice to her?"],
    ["c", "Yes, but start small. Win five offices near your studios and run them yourself. That earns about ₹80,000 a month without any risk. Hire a salesperson and a planner when you’re near 20 offices, because that’s where they pay for themselves.\n\nWatch one number: how many people come in week 12 compared with week 1. If it stays above two thirds, grow. If not, change the classes, for instance to 30 minutes for a stiff back, before you hire anyone."]
  ],
  takeaways: [
    "Start with one customer. If one doesn’t earn money, a hundred won’t either.",
    "Compare the number you need with the number that exists. That is the reality check.",
    "Look for a way to begin without the fixed costs, and learn before you spend.",
    "Name one number that tells the client whether to go on."
  ]
},

{
  id: "laundry",
  prompt: "Your client runs laundry shops in Bengaluru where you pay per wash. The owner wants to put machines into college hostels. Three colleges have said yes. She has money for only one of them this year. Is it a good business, and where should she begin?",
  exhibits: {
    e1: { title: "Exhibit 1: One washing machine", head: ["Item", "Amount"], rows: [["Students pay per wash", "₹40"], ["Water, power and soap per wash", "₹12"], ["Share for the college per wash", "₹4"], ["Washes a day", "8"], ["Days a year the hostel is full", "250"], ["Machine and installation", "₹60,000"]] },
    e2: { title: "Exhibit 2: The three colleges", head: ["College", "Students in the hostel", "How they wash today", "Length of the contract"], rows: [["A", "3,000", "A washerman, ₹8 for each piece", "1 year"], ["B", "1,200", "By hand", "3 years"], ["C", "2,000", "Free machines from the college", "3 years"]], note: "One machine is enough for 50 students." }
  },
  flow: [
    ["i", "Start with one machine. How long does it take to pay for itself?", "e1"],
    ["c", "Each wash leaves ₹40 − ₹12 − ₹4 = ₹24. With 8 washes a day on 250 days, that’s 2,000 washes, so ₹48,000 a year.\n\nThe machine costs ₹60,000. ₹60,000 ÷ ₹48,000 is 1.25 years, or 15 months. After that, almost all of it is profit, as long as the machine lasts and we’re allowed to stay."],
    ["i", "What makes a hostel a good place for machines?"],
    ["c", "Four things. Enough students for each machine, so that it’s busy. No cheap or free way to wash, because that decides whether students pay ₹40. A contract that is longer than the 15 months we need to get the money back. And practical things: water, power, and someone who lets us in when a machine breaks."],
    ["i", "Here are the three.", "e2"],
    ["c", "College B, although it’s the smallest.\n\nA has the most students, but the contract ends after 12 months and we need 15 to get our money back. C has free machines, so hardly anyone would pay us ₹40. At B, students wash by hand, nobody else offers a service, and three years is more than twice as long as we need."],
    ["n", "Size is the first thing people look at, and here it points to the wrong college. The candidate used the 15 months from the first answer to rule one out."],
    ["i", "How much would College B bring over the three years?"],
    ["c", "1,200 students at 50 per machine is 24 machines. They cost 24 × ₹60,000 = ₹14.4 lakh. They earn 24 × ₹48,000 = ₹11.52 lakh a year, so ₹34.56 lakh over three years. After the machines, ₹20.2 lakh is left."],
    ["i", "What could go wrong?"],
    ["c", "Eight washes a day is an average, but students don’t wash on average. They all come on Sunday evening. If there’s a queue, they go back to washing by hand. I’d make weekday washes cheaper, say ₹30, and let students book a time on their phone. I’d also keep one spare machine, because a broken one on a Sunday does more harm than two on a Tuesday."],
    ["i", "Please sum up."],
    ["c", "Yes, it’s a good business: a machine pays for itself in 15 months. Begin with College B. Nobody else offers a service there and the contract runs for three years, so ₹14.4 lakh of machines should leave about ₹20 lakh.\n\nTell College A that you’ll come when they offer you at least two years, and leave C alone. In the first month, count the washes per machine and day. If it’s fewer than six, find out why before you sign the next college."]
  ],
  takeaways: [
    "The contract has to last longer than the time you need to get your money back.",
    "The biggest customer isn’t always the best one. Look at what they use today.",
    "Averages hide queues. Ask when people want the service, not only how often."
  ]
},

{
  id: "noodles",
  prompt: "A noodle maker from Seoul wants to sell its spicy instant noodles in India, where Korean food has become popular with young people. A pack would cost ₹100 in the shop, against ₹15 to ₹50 for Indian brands. Should it come, and how?",
  exhibits: {
    e1: { title: "Exhibit 1: One pack brought in from Korea (₹)", head: ["Item", "Amount"], rows: [["Price in the shop", "100"], ["Shop and distributor keep", "30"], ["Making it and shipping it to India", "40"], ["Import duty", "15"]], note: "A team in India and advertising would cost ₹12 crore a year." },
    e2: { title: "Exhibit 2: Young people in the eight biggest cities", head: ["Item", "Number"], rows: [["Aged 15 to 30", "2 crore"], ["Eat instant noodles often", "60%"], ["Of these, would pay ₹100 for a pack now and then", "20%"]] }
  },
  flow: [
    ["i", "How would you approach this?"],
    ["c", "First, does a pack leave enough money, and how many must we sell to pay for the team and advertising? Second, are there that many people who would pay ₹100? Third, how do we get into shops, and who is there already? And fourth, should we ship from Korea or make the noodles in India?\n\nI’d start with the money on one pack, because a high price can still leave very little when you ship a light, bulky product around the world."],
    ["i", "Here’s one pack.", "e1"],
    ["c", "Out of ₹100 we get ₹70. After ₹40 for making and shipping and ₹15 of duty, ₹15 is left. To cover ₹12 crore we have to sell ₹12 crore ÷ ₹15 = 80 lakh packs a year."],
    ["i", "Is that a lot? Here’s what we know about the customers.", "e2"],
    ["c", "60% of 2 crore is 1.2 crore, and 20% of those is 24 lakh people. With one pack a month, that’s 24 lakh × 12 = 288 lakh packs a year, or 2.88 crore.\n\nSo 80 lakh packs is 28% of all the packs these people would buy. That’s a lot for a newcomer, since other Korean brands are already on the shelf."],
    ["n", "“80 lakh packs” means nothing on its own. Turning it into 28% of the market is what makes it useful."],
    ["i", "So what would you change?"],
    ["c", "Shipping and duty. If a factory in India makes the noodles for us with our recipe, a pack might cost ₹35 and there’s no duty. Then ₹35 is left instead of ₹15, and we need only 34 lakh packs a year. That’s 12% of the market instead of 28%.\n\nI’d also look at the recipe. Many young Indians don’t eat meat, so there has to be a vegetarian pack from the first day."],
    ["i", "The factory wants an order for at least 25 lakh packs a year. Would you sign now?"],
    ["c", "Not yet. People will buy one pack out of curiosity. What I don’t know is whether they buy a second one. I’d bring in about 3 lakh packs from Korea and sell them for four months in two cities, online and in a few big shops. We’d lose some money on that, but far less than on 25 lakh packs nobody wants. If at least a third of the buyers come back within two months, I’d sign."],
    ["i", "Your recommendation?"],
    ["c", "Come, but don’t stay an importer. With packs shipped from Korea you’d need 28% of the market just to break even. Made in India, you’d need about 12%.\n\nStart with a four-month test in two cities, with a vegetarian pack in the range. If a third of the buyers come back, sign with a factory in India and go to all eight cities. The biggest risk is that this is a fashion. That’s why I’d use someone else’s factory and not build one."]
  ],
  takeaways: [
    "Turn a break-even number into a share of the market. Only then can you judge it.",
    "Freight and duty can eat the profit of a cheap, bulky product. Ask where it’s made.",
    "A first purchase shows curiosity. A second one shows demand.",
    "Test in a way that costs little if you’re wrong."
  ]
},

{
  id: "tiffin",
  prompt: "Your client cooks home-style Indian lunches in Mumbai and brings them to offices by noon. She wants to do the same in London. A lunch would cost £9. Can it work there?",
  exhibits: {
    e1: { title: "Exhibit 1: One lunch in London (£)", head: ["Item", "Brought to one person", "Eight or more to the same office"], rows: [["Price", "9.00", "9.00"], ["Food", "2.50", "2.50"], ["Box", "0.50", "0.50"], ["Delivery, per lunch", "2.00", "0.50"]], note: "Kitchen, cooks and office cost £40,000 a month. There are 20 working days in a month." }
  },
  flow: [
    ["c", "Four things must be true. Enough people near the kitchen want an Indian lunch at £9. Each lunch leaves money after food, box and delivery. We can bring it on time, because lunch at two o’clock isn’t lunch. And our food is a reason to choose us over a sandwich or a curry from the shop next door.\n\nI’d start with the money on one lunch."],
    ["i", "Here it is, for two ways to deliver.", "e1"],
    ["c", "£9 minus £2.50, £0.50 and £2 leaves £4 a lunch. £40,000 ÷ £4 = 10,000 lunches a month, which is 500 on each of the 20 working days.\n\nIf eight or more go to the same office, £5.50 is left. Then it’s about 7,300 a month, or 364 a day."],
    ["i", "There are 300,000 office workers within reach of the kitchen, and six in ten buy their lunch. Is 500 a day a problem?"],
    ["c", "That’s 180,000 people who buy lunch each day. 500 of them is less than one in 300, so there are enough customers. What worries me more is that everyone wants to eat between twelve and one. We don’t have a day to deliver 500 lunches, we have one hour."],
    ["n", "The candidate didn’t celebrate the big market. They saw that time, not demand, limits this business."],
    ["i", "Good point. A rider manages four stops in that hour. What does that mean?"],
    ["c", "With one lunch per stop, 500 lunches take 500 ÷ 4 = 125 riders, all for a single hour. Nobody can run that.\n\nWith eight lunches per stop, 364 lunches are about 46 stops, so 12 riders. The same business needs a tenth of the riders."],
    ["i", "So how would you sell it?"],
    ["c", "To offices, not to people. The office signs up, and colleagues choose their meals by ten in the morning. We bring one big bag at noon. I’d ask for at least eight lunches for each stop, and give the person who collects the orders a free lunch.\n\nThat also makes cooking easier, because we know at ten how much to cook, so we throw away little."],
    ["i", "What do you tell the client?"],
    ["c", "Yes, but not lunch by lunch. For single deliveries you’d need 500 lunches a day and 125 riders for one hour. If you sell to offices with at least eight lunches each, you break even at about 364 lunches a day with 12 riders.\n\nStart with 15 offices within ten minutes of the kitchen and cook in a rented kitchen for three months. Go on if most offices order at least twice a week. If they order only once a month, people see it as a treat, and that won’t pay for a kitchen."]
  ],
  takeaways: [
    "Ask what limits the business. Here it’s the lunch hour, not the number of customers.",
    "Delivery gets cheap when many orders go to one door.",
    "Copying a model from another city works only if the reason it worked is there too.",
    "Rent before you build when you’re still testing demand."
  ]
},

{
  id: "purifier",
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
  id: "usedcars",
  prompt: "Your client sells 2 lakh new cars a year in India through 400 dealers. More used cars than new ones change hands in the country, and your client earns nothing from them. Should it start selling checked used cars under its own name?",
  exhibits: {
    e1: { title: "Exhibit 1: One used car (₹)", head: ["Item", "Amount"], rows: [["Buy it from the owner", "4,00,000"], ["Check and repair it", "20,000"], ["One-year guarantee", "10,000"], ["Sell it for", "4,60,000"]], note: "A car stands with the dealer for 60 days before it’s sold. Money costs 12% a year." },
    e2: { title: "Exhibit 2: What happens when our dealers sell new cars", head: ["Item", "Number"], rows: [["New cars sold a year", "2,00,000"], ["Buyers who hand in an old car", "30%"], ["Old cars good enough for our name", "50%"], ["What a dealer earns today by passing one to a broker", "₹5,000"]] }
  },
  flow: [
    ["c", "I’d look at four questions. Does a used car leave enough money? Can we get good cars, because in this business finding cars is often harder than finding buyers? What does it do to our new cars? And are our dealers able and willing to do it?\n\nWhat the client may have that others don’t is its dealers. People already bring them their old cars when they buy a new one."],
    ["i", "Let’s begin with one car.", "e1"],
    ["c", "₹4,60,000 − ₹4,00,000 − ₹20,000 − ₹10,000 leaves ₹30,000.\n\nBut we pay for the car two months before we sell it. ₹4.2 lakh at 12% a year for 60 days costs 4,20,000 × 12% ÷ 6 = ₹8,400. So ₹21,600 is left. If a car stands for 120 days, that drops to ₹13,200, so selling quickly matters almost as much as buying well."],
    ["n", "Whenever something is bought first and sold later, ask how long the money is tied up. Many candidates would have stopped at ₹30,000."],
    ["i", "Where would the cars come from?", "e2"],
    ["c", "30% of 2 lakh is 60,000 old cars handed in, and half of those are good enough: 30,000 a year. At ₹21,600 each, that’s ₹64.8 crore. Dealers already earn ₹5,000 on each of these cars from brokers, which is ₹15 crore. So the extra profit is about ₹50 crore a year."],
    ["i", "Our sales head says used cars will steal buyers from our new ones. Is he right?"],
    ["c", "A little. A used car costs ₹4.6 lakh and our cheapest new one ₹6.5 lakh, so most used-car buyers couldn’t buy new. If 1 in 20 would have, that’s 1,500 cars. At ₹40,000 of profit each, we lose ₹6 crore.\n\nIt also works the other way. A fair price for the old car is what lets many people buy a new one. If that brings only 1% more new cars, it’s 2,000 cars and ₹8 crore. So the two roughly cancel out."],
    ["i", "What worries you most, then?"],
    ["c", "Two things. First, money: 30,000 cars a year, each standing for 60 days, means about 5,000 cars at any time. At ₹4.2 lakh each, that’s ₹210 crore, and small dealers don’t have that. Second, our name: one bad car with our badge on it hurts the new cars too. So the checks must be done by people who aren’t paid for the number of cars they pass."],
    ["i", "Please conclude."],
    ["c", "Yes, go in, but only with cars that come from our own new-car buyers. They bring us good cars that nobody else gets to see first. That’s worth about ₹50 crore a year, and it doesn’t hurt new cars much.\n\nStart with the 50 dealers who take in the most old cars. Agree on a loan with a bank for the ₹210 crore of cars, and send every car through a central check with a one-year guarantee. The number to watch is days in the yard: above 90, lower the price at once."]
  ],
  takeaways: [
    "In used goods, access to good supply is usually the real advantage.",
    "Add the cost of money while stock is standing around.",
    "Subtract what the client already earns today, or you count it twice.",
    "Test “it will steal our sales” with numbers, and look for the effect in the other direction."
  ]
},

{
  id: "solar",
  prompt: "Your client sells batteries and inverters that keep homes running when the power goes. Power cuts are getting rarer, and sales have stopped growing. The CEO wants to sell solar panels for the roofs of homes. Is that a good idea?",
  exhibits: {
    e1: { title: "Exhibit 1: One solar system for a home, as the customer sees it (₹)", head: ["Item", "Amount"], rows: [["Price", "1,80,000"], ["Paid by the government", "60,000"], ["Saved on the power bill a year", "30,000"]] },
    e2: { title: "Exhibit 2: One solar system, as we see it (₹)", head: ["Item", "Amount"], rows: [["Price", "1,80,000"], ["Panels and parts", "1,20,000"], ["Putting it on the roof", "25,000"], ["Share for the dealer", "15,000"]], note: "A solar team and training for dealers would cost ₹40 crore a year." }
  },
  flow: [
    ["i", "Put yourself in the customer’s place first. Is it a good deal for a family?", "e1"],
    ["c", "The family pays ₹1,80,000 − ₹60,000 = ₹1,20,000 and saves ₹30,000 a year. So it has its money back after 4 years, and panels last for 20 or more. That’s a good deal.\n\nWithout the government’s share it takes 6 years. Still fine on paper, but many families won’t wait that long. So demand depends on something we don’t control, and I’d like to come back to that."],
    ["i", "Good. And what would this client bring to solar that others don’t?"],
    ["c", "It has the customers: families who already bought a battery from us and trust the brand. It has the reach: dealers in small towns who go into homes to install and repair. And it knows about power in homes, so a solar system with a battery fits well.\n\nWhat’s missing is the roof. Panels have to be fixed safely, connected to the grid and approved by the power company. Our dealers don’t know how to do that yet."],
    ["i", "We have 40 lakh past customers. Three in ten own their roof and have a bill that’s high enough. We think 4% of those would buy in a year."],
    ["c", "That’s 40 lakh × 30% = 12 lakh homes, and 4% of them is 48,000 systems a year. May I see what we earn on one?"],
    ["i", "Of course.", "e2"],
    ["c", "Each system leaves ₹1,80,000 − ₹1,20,000 − ₹25,000 − ₹15,000 = ₹20,000. For 48,000 systems, that’s ₹96 crore. After ₹40 crore for the team and training, ₹56 crore is left.\n\nWe break even at 40 crore ÷ 20,000 = 20,000 systems a year, so we could miss the plan by more than half and not lose money."],
    ["n", "Giving the break-even point without being asked shows how much room there is for error. Interviewers notice that."],
    ["i", "You wanted to come back to the government’s share. Say it ends, and only 1.5% of the homes buy each year."],
    ["c", "1.5% of 12 lakh is 18,000 systems. They leave ₹36 crore, and we need ₹40 crore, so we’d lose about ₹4 crore a year. It’s not a disaster, but the business wouldn’t stand on its own."],
    ["i", "So how would you protect the client?"],
    ["c", "In two ways. First, sell the battery with it. If one in three solar homes adds a battery that leaves us ₹12,000, each system is worth ₹4,000 more. At 18,000 systems that’s ₹7 crore, which turns the small loss into a small profit. No pure solar company can do that as easily.\n\nSecond, keep the ₹40 crore flexible. Work with trained roof teams who are paid per job in the first two years, and don’t hire our own until we know how the rules develop."],
    ["i", "Your recommendation, please."],
    ["c", "Yes, go into solar, because you already have what’s hardest to get: 12 lakh suitable homes that know your name, and dealers who visit them. At 48,000 systems a year it brings about ₹56 crore.\n\nThe main risk is that the government’s share ends. So sell solar and battery as one package and pay roof teams per job, and then you survive even with 18,000 systems. Start in two states with high power prices, with 200 dealers, and measure how many past customers say yes when a dealer they know calls them."]
  ],
  takeaways: [
    "Ask what the client brings to a new market that others don’t have.",
    "Look at the deal from the customer’s side. Years to get the money back is what they ask about.",
    "If demand depends on a government rule, check whether the business survives without it.",
    "Selling two things together can protect you when one of them gets weaker."
  ]
},

{
  id: "motorbikes",
  prompt: "Your client makes low-cost motorbikes in India and wants to sell 50,000 a year in Nigeria. It can ship finished bikes, send parts and put them together there, or build a plant. Which way in would you choose?",
  exhibits: {
    e1: { title: "Exhibit 1: Cost of one bike in Nigeria (dollars)", head: ["Item", "Shipped finished", "Parts, put together there", "Own plant"], rows: [["Making the bike or its parts", "500", "450", "430"], ["Freight", "60", "30", "20"], ["Import duty", "140", "40", "20"], ["Putting it together", "0", "40", "30"], ["Total", "700", "560", "500"], ["To invest first", "0", "4 million", "30 million"]], note: "Dealers in Nigeria would pay us 680 dollars for a bike." }
  },
  flow: [
    ["c", "Three questions. Who buys these bikes in Nigeria, and what for? How sure are we about 50,000 a year? And has the client done this before in another country in Africa?"],
    ["i", "Most buyers drive a motorbike taxi, so the bike is how they earn their living. 50,000 is what similar brands reached after three years. This would be the client’s first country in Africa."],
    ["c", "I’d compare them on four points. What does a bike cost us there, so that we can meet the market price? How much do we have to invest, and when do we get it back? What happens if we sell fewer bikes than planned? And how well can we look after the bikes, because a taxi driver loses a day’s income for each day in the workshop?"],
    ["i", "Here are the costs.", "e1"],
    ["c", "Finished bikes cost us 700 dollars and we get 680, so we’d lose 20 on each. That way is out, mainly because of the duty.\n\nParts: 680 − 560 = 120 dollars a bike, so 6 million dollars a year.\nOwn plant: 680 − 500 = 180 dollars a bike, so 9 million dollars a year."],
    ["i", "So the plant wins?"],
    ["c", "It earns more, but look at the extra step. The plant costs 26 million dollars more and brings 3 million more a year. That takes 8.7 years to earn back, for a brand that has never sold a bike in the country.\n\nAt about 110,000 bikes a year it would take four years. So the plant is a good second step, not a first one."],
    ["n", "Compare the extra cost with the extra profit, not the two totals. It’s the cleanest way to choose between a small and a large investment."],
    ["i", "The naira, the Nigerian currency, has lost a lot of its value in the past. Say it falls by 20% overnight."],
    ["c", "The 680 dollars a dealer pays in naira are then worth 544 dollars. A bike from parts costs us 560, so we go from making 120 dollars to losing 16. That’s the biggest danger in this plan.\n\nWe can’t stop the currency from falling. But we can keep little stock there, change prices every month, and buy simple parts such as seats and tyres locally, so that fewer of our costs are in dollars."],
    ["i", "What would make a taxi driver choose us over the brand he knows?"],
    ["c", "Days on the road. For him a cheaper bike that stands in the workshop is an expensive bike. So I’d sell the promise that spare parts are there on the same day. That means parts in 100 small shops and trained roadside mechanics before the first big advertising campaign. It’s also hard for a cheaper rival to copy quickly."],
    ["i", "Your recommendation?"],
    ["c", "Send parts and put the bikes together in Nigeria with a local partner. Finished bikes lose money because of the duty, and a plant would take almost nine years to earn back its extra cost.\n\nAt 50,000 bikes, parts bring about 6 million dollars a year for 4 million invested. The biggest risk is the currency, so buy more parts locally and keep stock low. Begin in Lagos with 100 spare-part shops. Think about the plant again when you sell about 110,000 bikes a year."]
  ],
  takeaways: [
    "Import duty often decides how you enter, more than the cost of making the product.",
    "Judge the bigger investment by the extra profit it brings, not by its total.",
    "If you earn in one currency and pay in another, test what a sudden fall does.",
    "A smaller first step keeps the bigger one open."
  ]
},

{
  id: "onlinedegree",
  prompt: "Your client is a private university in Jaipur with a good name in its state. The board wants to offer its two-year MBA online to students all over India, for ₹75,000 a year. Should it?",
  exhibits: {
    e1: { title: "Exhibit 1: One online student (₹)", head: ["Item", "Amount"], rows: [["Fee a year", "75,000"], ["Teaching and support a year", "25,000"], ["Advertising and calls to win a student, once", "35,000"]], note: "Three in ten students stop after the first year. Platform, recordings and team cost ₹6 crore a year." },
    e2: { title: "Exhibit 2: People who asked about the online MBA", head: ["Item", "Straight from college", "Working, 25 to 35"], rows: [["Share of those who asked", "55%", "40%"], ["Would otherwise come to the campus", "20%", "1%"]], note: "A campus student leaves the university ₹2,00,000 over two years. The remaining 5% are older." }
  },
  flow: [
    ["i", "What would you want to find out before you say yes?"],
    ["c", "I’d look at four things. Is there a group of people who want this degree and can’t come to Jaipur? Does each student leave money after we’ve paid to win them? Does the online course take students away from the campus? And can we keep the quality, because a weak online degree would hurt the name that brings people to the campus?"],
    ["i", "Take the money first.", "e1"],
    ["c", "Each year a student pays ₹75,000 and costs ₹25,000, so ₹50,000 is left. In the second year only 7 in 10 are still there, so on average that’s ₹35,000. Together ₹85,000, minus ₹35,000 to win the student, leaves ₹50,000.\n\nTo cover ₹6 crore a year, we need 1,200 new students every year."],
    ["i", "That sounds possible: 9,000 people have asked already. Look at who they are.", "e2"],
    ["c", "Two very different groups. Of those who come straight from college, 20% would have come to the campus. Each of those leaves us ₹2,00,000 there, so per online student we lose 20% × ₹2,00,000 = ₹40,000. That takes the ₹50,000 down to ₹10,000.\n\nFor people who work, it’s 1%, so ₹2,000, and ₹48,000 is left. So the smaller group is worth almost five times as much per student."],
    ["n", "The candidate counted the loss on the campus per online student. That puts both effects in the same unit and makes the groups easy to compare."],
    ["i", "How does that change your plan?"],
    ["c", "I’d build it for people who work, not for everyone. That changes the product: live classes in the evening, exams at the weekend, and projects from their own jobs. It also changes how we sell. We’d go to employers, who pay part of the fee and send ten people at once, which should cost less than ₹35,000 for each student.\n\nAnd I’d ask for two years of work experience to join. That keeps the campus safe."],
    ["i", "Three in ten give up after a year. What would it be worth to make that one in ten?"],
    ["c", "Then 9 in 10 stay for the second year, and that year is worth ₹45,000 on average instead of ₹35,000. So each new student leaves ₹60,000 instead of ₹50,000, a fifth more, without a single new student. A tutor who calls anyone who has missed two classes would probably pay for itself."],
    ["i", "What’s your answer to the board?"],
    ["c", "Yes, for people who work. Each of them leaves about ₹48,000, and the campus loses almost nothing. You need about 1,250 new students a year to cover the ₹6 crore. Students straight from college would bring only ₹10,000 each, because one in five would have come to Jaipur.\n\nStart with one group of 300 through ten employers in Rajasthan and Delhi. Use the same exams as on the campus, so that nobody can call it a second-class degree. Watch two numbers: what it costs to win a student, and how many are still there after a year."]
  ],
  takeaways: [
    "Count what it costs to win a customer, and how long they stay.",
    "When a new product takes from an old one, work out the loss per new customer.",
    "The biggest group of interested people isn’t always the one to build for.",
    "Keeping customers for longer is often cheaper than finding new ones."
  ]
},

{
  id: "charging",
  prompt: "Your client is an oil company with 3,000 petrol pumps along India’s roads. It is thinking about adding fast chargers for electric cars at its pumps. Should it, and where?",
  exhibits: {
    e1: { title: "Exhibit 1: One fast charger", head: ["Item", "Value"], rows: [["Set-up cost", "₹20 lakh"], ["Electricity sold per car", "25 units"], ["Selling price", "₹20 a unit"], ["Power and payment costs", "₹10 a unit"], ["Fixed costs", "₹2 lakh a year"]] },
    e2: { title: "Exhibit 2: The client’s pumps by type of road", head: ["Road", "Pumps", "Cars a day per charger", "Growth a year"], rows: [["Expressways near big cities", "300", "9", "30%"], ["Main highways between cities", "900", "4", "40%"], ["Other roads", "1,800", "1", "40%"]] }
  },
  flow: [
    ["c", "So an oil company with 3,000 pumps wants to know whether to add fast chargers for electric cars, and where. What is it hoping for: profit from charging itself, or protection as drivers move away from petrol? And does it have a return in mind?"],
    ["i", "Both, but each site has to stand on its own. It wants its money back within four years."],
    ["c", "I’d look at four things.\n\nDemand: how many electric cars pass each kind of pump, and how many stop to charge.\nEconomics: what one charger costs and earns, and how many cars a day it needs.\nFit: who else is building chargers, and what the client brings, mainly locations, land and shops.\nRoll-out: which sites first, alone or with a partner, and the risks.\n\nI’d start with the economics of one charger, because that tells me how much traffic a site needs."],
    ["i", "Good. Here is one fast charger. How many cars a day does it need?", "e1"],
    ["c", "Each car brings 25 units × ₹10 of margin = ₹250. To pay back ₹20 lakh in four years, the charger must earn ₹5 lakh a year after fixed costs, so ₹7 lakh before them. ₹7 lakh ÷ ₹250 is 2,800 cars a year, about 8 a day."],
    ["i", "Drivers wait about half an hour while the car charges. Does that change anything?"],
    ["c", "It should help. People with half an hour to fill buy tea and snacks. If a driver spends ₹150 in our shop and the shop keeps 30%, that is another ₹45 a car. Each car is now worth ₹295, and the charger needs about 2,400 cars a year, so 6 to 7 a day. A rival with chargers in an empty car park doesn’t get that, so the shop is part of our edge."],
    ["n", "Few candidates think beyond the charger. Asking what else the customer does while they wait turned a borderline site into a good one."],
    ["i", "Here is the traffic across the client’s pumps. What would you do with it?", "e2"],
    ["c", "I’d hold each group against the 6 to 7 cars a day we need.\n\nExpressways near big cities: 9 a day, so they pay back today. Start here.\nMain highways: 4 a day, growing 40% a year. That becomes 5.6 next year and 7.8 the year after, so they cross the line in about two years.\nOther roads: 1 a day. Even at 40% growth they need five or six years. Not now."],
    ["i", "Suppose it puts two chargers at each of the 300 expressway pumps. What does that cost, and what does it earn?"],
    ["c", "600 chargers × ₹20 lakh = ₹120 crore.\n\nEach one serves 9 cars × 365 days, about 3,300 cars a year. At ₹295 a car that is ₹9.7 lakh, less ₹2 lakh of fixed costs: ₹7.7 lakh. For 600 chargers, about ₹46 crore a year. Payback is ₹120 crore ÷ ₹46 crore, about 2.6 years, well inside the four-year limit."],
    ["i", "What could break this plan?"],
    ["c", "Three things. Traffic: rival chargers nearby would split it, and at 5 cars a day payback stretches to about six years. Reliability: a broken charger on a highway loses that driver for good, so uptime has to be in the maintenance contract. And technology: faster chargers will come, so I’d lay heavier power cables now and lease the chargers where we can."],
    ["i", "Your recommendation?"],
    ["c", "Yes, but only where the traffic already supports it. Put two fast chargers at each of the 300 expressway pumps: about ₹120 crore, paid back in around two and a half years with help from the shop. Get the 900 main-highway sites ready and add chargers as each reaches about 7 cars a day, probably in two years. Leave the other 1,800 for now. The first step is a six-month trial at 20 expressway pumps, to test the 9 cars a day and the spending in the shop."]
  ],
  takeaways: [
    "Turn the client’s return target into a volume target. Then every site is a simple yes, no or later.",
    "Look for the second source of income: here, what drivers buy while they wait.",
    "Not one answer for 3,000 sites, but three: now, in two years, not yet.",
    "Say what would break your plan, with the number at which it breaks."
  ]
},

{
  id: "superloan",
  prompt: "Your client runs 300 supermarkets in India and has 40 lakh members with a loyalty card. The CEO has seen shops abroad earn well from loans to their customers. He wants to offer ₹30,000 for a year. Should the chain become a lender?",
  exhibits: {
    e1: { title: "Exhibit 1: A loan of ₹30,000 for a year", head: ["Item", "Amount"], rows: [["Interest the customer pays", "20%"], ["What the money costs us", "8%"], ["Never paid back, average of small lenders", "6%"], ["Checking and collecting", "₹1,200 a loan"]] },
    e2: { title: "Exhibit 2: A test with 10,000 loans", head: ["Members", "Number of members", "Never paid back"], rows: [["Shop every week", "8 lakh", "3%"], ["Shop about once a month", "12 lakh", "6%"], ["Shop now and then", "20 lakh", "13%"]] },
    e3: { title: "Exhibit 3: Two ways to do it", head: ["Item", "We lend ourselves", "A bank lends"], rows: [["Who provides the money", "We do", "The bank"], ["Who loses when a loan isn’t paid back", "We do", "The bank"], ["We get", "The interest", "₹750 for each loan"]] }
  },
  flow: [
    ["c", "I’d split it into four questions. Does a loan leave money after interest, losses and work? Do we have an advantage over a bank, and could that be what we know about how people shop? How much money do we need, and what happens in a bad year? And does it help or hurt the supermarkets?\n\nLending looks easy, because the money goes out first and the losses come later. So I’d look hardest at losses."],
    ["i", "Good. Here’s one loan.", "e1"],
    ["c", "20% minus 8% minus 6% leaves 6% of ₹30,000, which is ₹1,800. After ₹1,200 for checking and collecting, ₹600 is left.\n\nThat’s thin. If 8% don’t pay back instead of 6%, nothing is left. So an average loan isn’t a business. It becomes one only if we can tell who will pay back."],
    ["i", "That’s what the CEO believes. Here’s our test.", "e2"],
    ["c", "Only 3% of the weekly shoppers fail to pay back. So we keep 20 − 8 − 3 = 9%, which is ₹2,700, and ₹1,500 after the work.\n\nA quarter of 8 lakh is 2 lakh loans, so ₹30 crore a year. Those who come now and then would lose us money: 20 − 8 − 13 is below zero. So the CEO has a point. The loyalty card tells us something a bank doesn’t know."],
    ["n", "The candidate gave the CEO credit where it was due. A good answer doesn’t have to fight the client."],
    ["i", "So go ahead?"],
    ["c", "Not so fast. 2 lakh loans of ₹30,000 are ₹600 crore out of the door, for ₹30 crore of profit.\n\nAnd our test ran in a good year. In a bad one, when people lose their jobs, losses could go from 3% to 10%. Then we keep 2%, or ₹600, against ₹1,200 of work. We’d lose ₹600 a loan, ₹12 crore in total. Is there a way to use what we know without risking our own money?"],
    ["i", "A bank has offered to work with us. Compare the two. In the test, borrowers also spent ₹300 more a month in our shops, and we keep 20% of that.", "e3"],
    ["c", "The extra shopping is worth ₹300 × 20% × 12 = ₹720 a year for each borrower, so ₹14.4 crore, whoever lends.\n\nIf the bank lends: 2 lakh × ₹750 = ₹15 crore, plus ₹14.4 crore, is ₹29.4 crore in any year.\nIf we lend: ₹30 crore + ₹14.4 crore = ₹44.4 crore in a good year, but only about ₹2 crore in a bad one.\n\nSo lending ourselves earns ₹15 crore more in a good year and about ₹27 crore less in a bad one."],
    ["i", "How would you decide between the two?"],
    ["c", "We gain ₹15 crore in a good year and lose ₹27 crore in a bad one, so lending ourselves pays off only if there are about two good years for each bad one. That may well be true. But we’d be betting ₹600 crore on it with no experience, and we’d have to phone our best customers about late payments. A weekly shopper who feels ashamed doesn’t come back to buy rice.\n\nSo I’d let the bank lend first and learn how our members pay back over a few years. The contract should let us take a share of the loans later."],
    ["i", "Please give the CEO your answer."],
    ["c", "You’re right that your loyalty card is worth something: weekly shoppers fail to pay back only half as often as the average borrower. But use it with a bank, not instead of one.\n\nIf the bank lends and pays us ₹750 a loan, we earn about ₹29 crore a year including the extra shopping, with no money at risk. Lending ourselves could bring ₹44 crore, but it ties up ₹600 crore and leaves almost nothing in a bad year. Offer loans only to weekly shoppers, make sure the bank treats them well, and keep the right to join in as a lender after three years."]
  ],
  takeaways: [
    "Lending looks profitable until the first bad year. Always test the losses.",
    "Ask what the client knows that others don’t. That’s the reason to enter a new business.",
    "Compare choices in a good year and in a bad one, not only on average.",
    "A partner can carry the risk while you learn."
  ]
},

{
  id: "satellite",
  prompt: "Your client’s satellites can bring internet to any village in India. A dish costs ₹40,000, and most families in villages pay about ₹200 a month for a mobile plan. The board asks whether there’s a business in villages, and if so, with whom.",
  exhibits: {
    e1: { title: "Exhibit 1: What it costs us (₹ a month)", head: ["Item", "One home", "One village, shared", "One mobile tower"], rows: [["Dish and other equipment, over 4 years", "850", "1,700", "1,000"], ["Satellite time", "400", "5,000", "8,000"], ["Local shopkeeper who runs it", "0", "3,300", "0"], ["Total", "1,250", "10,000", "9,000"]] },
    e2: { title: "Exhibit 2: Villages without a good mobile signal", head: ["Villages", "Number", "Homes in each, on average"], rows: [["Larger ones", "18,000", "250"], ["Small ones", "27,000", "60"]], note: "Mobile companies plan towers in 15,000 of the larger villages. A tower needs a link to the network. By cable, that would cost them about ₹40,000 a month in such places." }
  },
  flow: [
    ["c", "I see three kinds of customers: families who buy it for their own home, a village that shares one dish, and organisations that need a link there, such as mobile companies, schools or banks.\n\nFor each I’d ask what it costs us, what they can pay, how many there are and how long they’d need us. The last question matters, because mobile networks keep growing into areas where we’re the only choice today."],
    ["i", "Here are the costs.", "e1"],
    ["c", "One home costs us ₹1,250 a month, and a family pays about ₹200. That will never work.\n\nA shared dish costs ₹10,000 a month, so at ₹200 a home we need 50 homes to break even. Whether that’s many depends on the size of the village."],
    ["i", "These are the villages without a good signal.", "e2"],
    ["c", "In a small village with 60 homes, 50 would have to join. That’s more than eight in ten, so I’d rule it out. In a larger one with 250 homes, it’s one in five, which is realistic.\n\nBut I see a problem in the note. Mobile companies plan towers in 15,000 of the 18,000 larger villages. As soon as a tower is there, families go back to their phones. So our best villages are the ones that need us for the shortest time."],
    ["n", "Reading the small note under an exhibit is a habit worth having. Here it changes the whole answer."],
    ["i", "So is there a business at all?"],
    ["c", "Yes, but the customer is someone else. A new tower needs a link to the network, and by cable that costs the mobile company about ₹40,000 a month in such places. We can provide the link for ₹9,000. So the company we took for our rival is our best customer.\n\nAnd every tower it builds with us is one it might not have built at all."],
    ["i", "Say they’d pay us ₹25,000 a month. What’s that worth if we win half of the 15,000 towers?"],
    ["c", "Each tower leaves ₹25,000 − ₹9,000 = ₹16,000 a month, so ₹1.92 lakh a year. With 7,500 towers, that’s ₹144 crore a year.\n\nFor comparison, a shared dish with 75 homes brings ₹15,000 and leaves ₹5,000 a month. Even in all 3,000 larger villages without a planned tower, that’s ₹18 crore a year, with 3,000 shopkeepers to look after."],
    ["i", "What could make this go wrong?"],
    ["c", "Three things. A mobile company may lay a cable once a village uses a lot of data, so I’d ask for contracts of at least five years. There are only a few mobile companies, so each of them can push our price down. That’s why I’d try to sign two at the same time. And another satellite company could offer the same. Being first with thousands of towers helps, because nobody likes to climb up and change a dish that works."],
    ["i", "And the 27,000 small villages?"],
    ["c", "Families there can’t carry it on their own. What could work is a school, a health post or a bank agent that needs a link anyway and is paid for by the state. I’d treat that as a public contract and take it only if it covers our costs."],
    ["i", "Then your answer to the board, please."],
    ["c", "Yes, there’s a business in villages, but families aren’t the customer. One home costs us ₹1,250 a month and can pay ₹200.\n\nSell links to the mobile companies. A cable costs them about ₹40,000 a month in these places. At ₹25,000 we’re much cheaper and still keep ₹16,000. With half of the 15,000 planned towers, that’s about ₹144 crore a year. First step: offer two companies a trial with 100 towers each, with five-year contracts. Use shared dishes only in the 3,000 larger villages where no tower is planned."]
  ],
  takeaways: [
    "When the person who uses a service can’t pay for it, ask who else gains from it.",
    "Today’s rival can be tomorrow’s customer.",
    "Ask how long customers will need you, not only how many there are.",
    "Compare your price with what the customer would pay otherwise, not with your cost."
  ]
},

{
  id: "injectables",
  prompt: "Your client is an Indian drug maker with a new factory that US inspectors have approved. It has the money to prepare one medicine for American hospitals, as a cheaper copy of an original whose patent runs out. The sales team wants the medicine with the biggest market. Do you agree?",
  exhibits: {
    e1: { title: "Exhibit 1: Two medicines to choose from", head: ["Item", "Medicine A, for infections", "Medicine B, for a rare blood cancer"], rows: [["Vials used in the US a year", "10 million", "1 million"], ["Price of the original, a vial", "40 dollars", "90 dollars"], ["Our cost to make and ship a vial", "5 dollars", "15 dollars"], ["Others who plan to sell a copy", "8", "1"], ["Our cost to get it approved", "10 million dollars", "15 million dollars"]] },
    e2: { title: "Exhibit 2: Price of a copy, compared with the original", head: ["Companies selling a copy", "Price"], rows: [["1", "70%"], ["2", "55%"], ["3 to 5", "35%"], ["6 or more", "12%"]] }
  },
  flow: [
    ["i", "How would you choose between two medicines?"],
    ["c", "What we earn is vials sold times what’s left on each vial, minus the cost of getting approved. So I’d look at the size of the market, the share we can win, the price after others have come in, and what a vial costs us.\n\nI’d also ask how hard the medicine is to make. If it’s easy, many companies will make it, and then the price falls. So the biggest market may also be the most crowded one."],
    ["i", "Here are the two.", "e1"],
    ["c", "In value, A is more than four times as big: 10 million vials at 40 dollars is 400 million dollars a year, and B is 90 million. That’s why the sales team likes it. But eight others want to sell A and only one wants to sell B.\n\nWhat I need now is how far the price falls when more companies sell a copy."],
    ["i", "This is what usually happens.", "e2"],
    ["c", "A: with us, nine companies sell a copy. The price falls to 12% of 40 dollars, which is 4.80 dollars. Our cost is 5 dollars, so we’d lose 20 cents on every vial. The 400 million dollar market is worth nothing to us.\n\nB: with us, there are two. The price is 55% of 90 dollars, so 49.50 dollars. After 15 dollars of cost, 34.50 dollars is left."],
    ["n", "The surprise is worth a full sentence: a market of 400 million dollars, and we’d lose money on every vial."],
    ["i", "Say we sell 40% of all vials of B. When do we get our money back?"],
    ["c", "40% of 1 million is 400,000 vials. At 34.50 dollars each, that’s 13.8 million dollars a year. Getting it approved costs 15 million dollars, so we have our money back after about 13 months of sales."],
    ["i", "Good profits attract others. After two years, two more companies start to sell B, and our share falls to a quarter."],
    ["c", "With four companies the price falls to 35% of 90 dollars, so 31.50 dollars. After 15 dollars of cost, 16.50 is left. A quarter of 1 million is 250,000 vials, so about 4.1 million dollars a year.\n\nOver five years that’s 2 × 13.8 + 3 × 4.1, about 40 million dollars, against 15 million invested. Still clearly worth it, but most of the money comes early. So being on time matters more than anything else."],
    ["i", "Is there a way to keep earning after the others arrive?"],
    ["c", "Running out. If a cancer medicine is missing, patients miss a treatment, and hospitals have seen that happen when a factory had problems. So I’d offer hospital groups a three-year contract: a fair price, and a promise that we keep three months of stock in the US. Someone who must never run out won’t change supplier for two dollars.\n\nIt also helps that B is hard to make. That’s why only one other company tries."],
    ["i", "And what would worry you?"],
    ["c", "The factory. If inspectors find a problem, we can’t ship, and then we break exactly the promise that we sell. I’d put part of the first profits into quality checks, and I’d get a second site approved for B, even if that costs a few million dollars. The other risk is timing: each month of delay costs us more than a million dollars in the best phase."],
    ["i", "Please close with your recommendation."],
    ["c", "No, I’d choose B, the small market. A looks four times as big, but nine sellers would push the price below our cost. B leaves about 34 dollars on a vial, brings almost 14 million dollars a year at first, and pays back in about 13 months.\n\nThree steps: be ready on the day the patent ends, sign three-year contracts with hospital groups before others arrive, and get a second site approved. And I’d use this as a rule for the next medicines too: look for the ones that are hard to make, not the ones everyone wants."]
  ],
  takeaways: [
    "A big market can be worth nothing if many others want it too.",
    "Work with the price after rivals arrive, not with today’s price.",
    "Something hard to make protects you. Easy products attract crowds.",
    "Ask what the customer fears. Here it’s running out, not paying a little more."
  ]
},

{
  id: "budgetair",
  prompt: "Your client is a full-service airline that carries 50 lakh passengers a year on its ten busiest routes. A cheap airline will start on all ten next month. The CEO wants to answer with a cheap airline of his own. Is that a good idea?",
  exhibits: {
    e1: { title: "Exhibit 1: One passenger on these routes (₹)", head: ["Item", "Us", "The new rival", "Our own cheap airline (plan)"], rows: [["Fare", "6,000", "4,200", "4,200"], ["Cost", "5,200", "3,700", "4,500"]] },
    e2: { title: "Exhibit 2: What we know about our passengers and planes", head: ["Item", "Number"], rows: [["Choose by price alone", "40%"], ["Pay more for our times, free changes and food", "60%"], ["Cost we save when we fly one passenger less", "₹4,200"], ["Seats that stay empty on our flights", "25%"]] }
  },
  flow: [
    ["c", "Before I judge the idea, I’d like to put it next to the other choices. We could do nothing, cut our own fares, start a cheap airline, or change what we sell on our own planes.\n\nFor each I’d ask how many passengers we keep, what each leaves us, and which costs stay whatever we do. So I need the cost per passenger for us and for the rival, and how many of our passengers care only about price."],
    ["i", "Good. Here’s one passenger.", "e1"],
    ["c", "Today we make ₹800 on a passenger, so ₹400 crore a year on these routes. If we match ₹4,200 for everyone, we lose ₹1,000 on each, ₹500 crore a year. That’s out.\n\nThe cheap airline worries me too. It costs ₹4,500 per passenger against ₹3,700 for the rival, probably because it would use our crew contracts and our airport counters. At a fare of ₹4,200 it loses ₹300 on every passenger. A cheap airline isn’t cheap because of its fares, but because of its costs."],
    ["i", "Now look at our passengers. What happens if we do nothing?", "e2"],
    ["c", "40% of 50 lakh leave, which is 20 lakh. When we fly fewer passengers, we save ₹4,200 on each, so ₹1,000 of the ₹5,200 stays. For 50 lakh passengers, that’s ₹500 crore a year we have to pay in any case.\n\nThe 30 lakh who stay bring ₹6,000 − ₹4,200 = ₹1,800 each, so ₹540 crore. After ₹500 crore, we make ₹40 crore instead of ₹400 crore. So doing nothing hurts, but we stay above zero."],
    ["n", "Splitting the cost into what goes away and what stays is the key step. Without it, doing nothing would look much better than it is."],
    ["i", "Now the CEO’s plan. Say his cheap airline wins half of the 20 lakh back, and 10 lakh of our loyal passengers move to it as well."],
    ["c", "Our main airline keeps 20 lakh passengers at ₹1,800 each, so ₹360 crore. After the ₹500 crore that stays, that’s minus ₹140 crore. The cheap airline carries 20 lakh passengers and loses ₹300 on each, so another ₹60 crore. Together we lose ₹200 crore.\n\nThat’s ₹240 crore worse than doing nothing. It loses money on its own passengers and pulls good ones out of our main airline."],
    ["i", "The CEO says: “We can’t just watch.” What else is there?"],
    ["c", "Use the empty seats. After we cut flights to fit 30 lakh passengers, 25% of the seats are still empty, so about 10 lakh a year. An extra passenger on a seat that flies anyway costs us only fuel and fees, perhaps ₹800.\n\nSo I’d sell a basic ticket for ₹4,400 on our own planes: no bag, no changes, no food, and only as many as we expect to have empty. It’s a fair answer to the rival without a second airline."],
    ["i", "Say you fill 6 lakh of those seats, and 3 lakh of the passengers who pay ₹6,000 switch to the basic ticket."],
    ["c", "Each new passenger leaves ₹4,400 − ₹800 = ₹3,600, so 6 lakh of them bring ₹216 crore. The 3 lakh who switch pay ₹1,600 less, which costs us ₹48 crore. On top of the ₹40 crore from before, that makes ₹208 crore a year."],
    ["i", "Then please answer the CEO."],
    ["c", "Don’t start a cheap airline. Ours would cost ₹4,500 a passenger against ₹3,700 for the rival, and it would pull passengers out of our main airline. We’d lose about ₹200 crore a year.\n\nAct on your own planes instead. Sell a basic ticket for about ₹4,400 for seats that would stay empty. That keeps about ₹208 crore of profit, against ₹40 crore if we do nothing. Make sure the basic ticket is plain enough that business travellers don’t want it, and start on the three routes where the rival has the most flights. In the longer run, get our own cost down, because the rival won’t be the last one."]
  ],
  takeaways: [
    "Cheap prices need low costs. Copying only the price copies the loss.",
    "Compare every idea with doing nothing, and work out honestly what doing nothing costs.",
    "Split costs into what goes away and what stays when you lose a customer.",
    "A second brand can take more from you than from your rival."
  ]
}

], {
"coffee": [
  ["structuring", "What would you look at before saying yes or no? Three or four areas are enough."],
  ["math", "Work out one café’s monthly profit, then the payback.", { q: "Payback, in months", v: 44, tol: 4 }],
  ["math", "Turn the question around: how much does each café have to sell?", { q: "Orders a day needed", v: 200, tol: 4 }],
  ["analysis", "How would you judge whether that volume is realistic?"],
  ["synthesis", "Make your recommendation."]
],
"yoga": [
  ["clarifying", "Ask what success means and what she already has."],
  ["structuring", "Which questions decide this? Keep it to four."],
  ["math", "How many offices does she need to cover the salesperson and the planner?", { q: "Offices needed to break even", v: 20, tol: 0 }],
  ["analysis", "Is 20 realistic? Is 39?"],
  ["insight", "Look for a way to begin without the big fixed cost."],
  ["synthesis", "Yes or no, then the first steps and the signal to watch."]
],
"laundry": [
  ["math", "Work out what a machine leaves in a year first.", { q: "Months until a machine has paid for itself", v: 15, tol: 0.5 }],
  ["structuring", "List what you’d compare the three colleges on."],
  ["analysis", "Pick one, and say why not the others."],
  ["math", "Count the machines, then three years of earnings minus the price.", { q: "Left after three years at College B, in ₹ lakh", v: 20.2, tol: 0.3 }],
  ["insight", "Think about when students wash."],
  ["synthesis", "Good business or not, where to begin, and what next."]
],
"noodles": [
  ["structuring", "Four questions are enough. Put the one that could stop the plan first."],
  ["math", "How many packs a year does it take to break even?", { q: "Packs a year to break even, in lakh", v: 80, tol: 0 }],
  ["math", "Estimate the packs a year these people would buy, then compare. Assume one pack a month each.", { q: "Packs a year they could buy, in lakh", v: 288, tol: 5 }],
  ["insight", "Which line of the first table can you do something about?"],
  ["analysis", "You don’t know yet whether people will buy twice."],
  ["synthesis", "Should they come, and how? One minute."]
],
"tiffin": [
  ["structuring", "What must be true for this to work in a new city?"],
  ["math", "How many lunches a working day to break even, if each goes to one person?", { q: "Lunches a day to break even", v: 500, tol: 0 }],
  ["analysis", "Compare it with the market, then say what you’d worry about instead."],
  ["math", "How many riders do you need each way?", { q: "Riders needed for 500 single lunches", v: 125, tol: 0 }],
  ["insight", "If groups are what makes it work, sell to groups."],
  ["synthesis", "Can it work? Say how, and what to try first."]
],
"purifier": [
  ["clarifying", "Recap, then pin down the scope of the decision."],
  ["structuring", "What would you have to believe before saying yes? Say where you start."],
  ["math", "Size the market: households, who can afford one, how many own one, how often they buy.", { q: "Your yearly market, in ₹ crore", v: 400, lo: 200, hi: 800 }],
  ["math", "Take ₹400 crore today and 15% growth a year. Work out the market in five years, then the share that ₹300 crore implies.", { q: "Share needed, in %", v: 37, tol: 3 }],
  ["analysis", "Look at the competitors. What share is realistic for this client?"],
  ["insight", "Enter or not? Take a position and say how."],
  ["insight", "Name the risks that matter most here."],
  ["synthesis", "Summarise for the board."]
],
"usedcars": [
  ["structuring", "What would this carmaker be good at that others aren’t?"],
  ["math", "Don’t forget that money is tied up while the car stands there.", { q: "Left on each car after the cost of money, in ₹", v: 21600, tol: 700 }],
  ["math", "Together, how much better off would the client and its dealers be than today?", { q: "Extra profit a year, in ₹ crore", v: 50, tol: 2 }],
  ["insight", "How many buyers would really switch, and is there an effect the other way?"],
  ["analysis", "Look at money and at your name."],
  ["synthesis", "Recommendation, value, how to start."]
],
"solar": [
  ["math", "When has the family got its money back, with and without the government’s share?", { q: "Years with the government’s share", v: 4, tol: 0 }],
  ["structuring", "Think about customers, reach and skills. What’s missing?"],
  0,
  ["math", "What’s the profit in a year at 48,000 systems?", { q: "Profit a year, in ₹ crore", v: 56, tol: 1 }],
  ["math", "Does the business survive?", { q: "Systems sold a year", v: 18000, tol: 0 }],
  ["insight", "Find something that makes each customer worth more, or that lowers the fixed cost."],
  ["synthesis", "A yes or a no, the number, the main risk, the first step."]
],
"motorbikes": [
  ["clarifying", "Who buys the bikes, and how sure is the 50,000?"],
  ["structuring", "How would you compare the three ways in?"],
  ["math", "What would parts and the plant earn in a year at 50,000 bikes?", { q: "Earned a year with parts, in million dollars", v: 6, tol: 0 }],
  ["math", "What does the extra money you put in earn you?", { q: "Years until the plant’s extra cost is earned back", v: 8.7, tol: 0.2 }],
  ["analysis", "We’re paid in naira and pay for parts in dollars. What happens to a bike?"],
  ["insight", "Think about his day, not about the bike."],
  ["synthesis", "Which way in, why, and when would you build the plant?"]
],
"onlinedegree": [
  ["structuring", "Think about students, money, and what it does to the campus."],
  ["math", "Remember that some students stop after a year.", { q: "Left on a new student over two years, in ₹", v: 50000, tol: 0 }],
  ["math", "What’s left on a student straight from college once you count the campus?", { q: "Left on a student straight from college, in ₹", v: 10000, tol: 0 }],
  ["insight", "Who is the course for, and what follows from that?"],
  ["math", "Only the second year changes.", { q: "Left on a new student then, in ₹", v: 60000, tol: 0 }],
  ["synthesis", "Yes or no, for whom, and what has to go right."]
],
"charging": [
  ["clarifying", "Recap, then ask what success looks like."],
  ["structuring", "Set out what you would look at, and say where you start."],
  ["math", "Work from the four-year payback to the number of cars.", { q: "Cars a day needed", v: 7.7, tol: 0.4 }],
  ["insight", "Think about the driver, not only the charger."],
  ["analysis", "Sort the pumps into groups: now, later, not yet."],
  ["math", "Total cost, yearly profit, then payback. Count the shop too, at ₹295 a car.", { q: "Payback, in years", v: 2.6, tol: 0.2 }],
  ["insight", "Say what would break the plan, and at what point."],
  ["synthesis", "Recommend: where, how much, in what order, and what comes first."]
],
"superloan": [
  ["structuring", "A shop knows how to sell rice. What does it need to be good at lending?"],
  ["math", "What’s left on an average loan?", { q: "Left on each loan, in ₹", v: 600, tol: 0 }],
  ["math", "Say a quarter of the weekly shoppers take a loan. What would that bring in a year?", { q: "Earned a year from weekly shoppers, in ₹ crore", v: 30, tol: 0.5 }],
  ["analysis", "How much money would we have to lend, and what if a bad year comes?"],
  ["math", "Good year and bad year, for both ways, with 2 lakh loans.", { q: "Earned a year if the bank lends, in ₹ crore", v: 29.4, tol: 0.3 }],
  ["insight", "How often may a bad year come before the answer changes?"],
  ["synthesis", "He wants to be a lender. What’s your advice?"]
],
"satellite": [
  ["structuring", "“With whom” is the interesting part. Who could pay for this?"],
  ["math", "Check the first two groups. How many homes must share a dish?", { q: "Homes that must join in a village", v: 50, tol: 0 }],
  ["analysis", "Where can sharing work, and where can’t it?"],
  ["insight", "Who needs us most when a tower is built?"],
  ["math", "Profit for a year.", { q: "Profit a year, in ₹ crore", v: 144, tol: 1 }],
  ["analysis", "Think about how long they need us, and how few customers there are."],
  0,
  ["synthesis", "Is there a business, with whom, and what would you do first?"]
],
"injectables": [
  ["structuring", "Market size is one factor. Which others decide how much we earn?"],
  ["analysis", "What do you notice, and which number is still missing?"],
  ["math", "What’s left on a vial of each?", { q: "Left on a vial of B, in dollars", v: 34.5, tol: 0.1 }],
  ["math", "Yearly profit first, then the time.", { q: "Profit a year, in million dollars", v: 13.8, tol: 0.1 }],
  ["math", "What do we earn a year from then on?", { q: "Profit a year then, in million dollars", v: 4.1, tol: 0.1 }],
  ["insight", "What do hospitals fear more than a high price?"],
  ["analysis", "We have one factory. What does that mean for the plan?"],
  ["synthesis", "Do you agree with the sales team? Answer that, then the plan."]
],
"budgetair": [
  ["structuring", "What choices does the CEO have, and how would you compare them?"],
  ["analysis", "What can you already say about cutting fares, and about the cheap airline?"],
  ["math", "Those who choose by price leave. We cut flights, but part of our costs stays.", { q: "Profit a year on these routes, in ₹ crore", v: 40, tol: 2 }],
  ["math", "Work out both airlines together.", { q: "Loss a year with the cheap airline, in ₹ crore", v: 200, tol: 5 }],
  ["insight", "A quarter of our seats fly empty. What does one more passenger cost on such a seat?"],
  ["math", "Add both effects to the case where we do nothing.", { q: "Profit a year with basic tickets, in ₹ crore", v: 208, tol: 5 }],
  ["synthesis", "He wants to act. Give him something better to do."]
]
});
