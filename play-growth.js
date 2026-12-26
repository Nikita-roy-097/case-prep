// CaseKraft written cases: growth. Original examples written for this site, in the style of consulting-club casebooks.
// None of the text comes from a casebook, and the companies are made up. mocks.js has the title, level and length of each case.
// flow lines: ["i", text] interviewer, ["c", text] a strong answer, ["n", text] coach’s note; a third item names an exhibit shown after the line.
// Below the cases: what to ask the student at each turn, in order: [skill, instruction, check?]. 0 marks a turn that needs no answer.
// check: { q: what to enter, v: the answer, tol: how far off is still right } or { q, v, lo, hi } for an open estimate.
window.CK_PLAY([

{
  id: "bookshop",
  prompt: "Your client owns a bookshop in Kolkata that people love to visit. Sales have been flat at ₹12 lakh a month for three years. She’d like to reach ₹15 lakh within a year, without opening a second shop. How?",
  exhibits: {
    e1: { title: "Exhibit 1: The shop in a month", head: ["Item", "Number"], rows: [["Visitors", "6,000"], ["Visitors who buy something", "25%"], ["Average purchase", "₹800"]] },
    e2: { title: "Exhibit 2: Why 100 visitors left without buying", head: ["Reason", "Visitors"], rows: [["Didn’t find the book they wanted", "40"], ["Just looking around", "35"], ["Cheaper online", "20"], ["The queue was too long", "5"]] }
  },
  flow: [
    ["c", "Sales are visitors, times the share who buy, times what they spend. So there are three ways to grow: bring in more people, get more of them to buy, or get each buyer to spend more. I’d find out which of the three has the most room, and which costs the least.\n\nI’d also ask what she has tried already, so that I don’t repeat it."],
    ["i", "She’s tried advertising. It brought a few more people, but hardly any more sales. Here’s a month.", "e1"],
    ["c", "Today 25% of 6,000 is 1,500 buyers at ₹800, so ₹12 lakh. ₹15 lakh is 25% more.\n\nSo she needs 1,500 more visitors a month, or 31.25% of visitors buying instead of 25%, or an average purchase of ₹1,000 instead of ₹800. What strikes me is the 4,500 people who come in and leave with nothing. They’re already in the shop, so no advertising is needed."],
    ["i", "She asked 100 of them why.", "e2"],
    ["c", "40% of 4,500 is 1,800 people a month who wanted a book and couldn’t find it. Suppose the shop orders it on the spot and brings it to their home in two days. If one in three says yes and pays ₹500 on average, that’s 600 × ₹500 = ₹3 lakh a month. That’s exactly what she needs."],
    ["n", "The candidate checked an idea against the goal straight away. “This would be enough” is a much stronger line than “this would help”."],
    ["i", "One in three sounds hopeful. Why wouldn’t they just order it online?"],
    ["c", "Some will. But these people have already made the trip, and they like this shop. What helps is asking at the right moment: a member of staff who says “I can have it at your home on Thursday”, before the customer takes out a phone. If only one in six agrees, that’s still ₹1.5 lakh, half of the goal.\n\nI’d add a second idea with little cost: a table with ten books the staff love, next to the till. If every fifth buyer adds a ₹300 book, that’s 300 × ₹300, about ₹90,000 a month."],
    ["i", "What do you suggest to her?"],
    ["c", "Stop paying for more visitors. You have 4,500 people a month in the shop who leave with nothing, and four in ten of them couldn’t find their book.\n\nTrain the staff to order it on the spot, with delivery in two days. If one in three says yes, that’s ₹3 lakh a month and you’re at ₹15 lakh. Try it for a month with a simple list at the till: how many were asked, how many said yes. The list has another use. It shows which books people keep asking for, and those belong on the shelf."]
  ],
  takeaways: [
    "Split sales into visitors, share who buy, and amount. Then look for the part with the most room.",
    "The cheapest customers to win are those who are already in the shop.",
    "Work out how far each idea takes you towards the goal.",
    "Ask people who didn’t buy. They know what’s missing."
  ]
},

{
  id: "dairy",
  prompt: "Your client brings fresh milk to 20,000 homes in Jaipur every morning before seven. Nearly everyone in the city who wants milk at the door already gets it from the company. The owner wants to grow. How?",
  exhibits: {
    e1: { title: "Exhibit 1: An average home in a month", head: ["Item", "Amount"], rows: [["Spends on our milk", "₹1,800"], ["Leaves us after all costs", "₹120"]] },
    e2: { title: "Exhibit 2: What else we could bring", head: ["Item", "Homes that would order", "They’d spend a month", "We keep", "Extra cost for us a month"], rows: [["Curd and paneer", "40%", "₹400", "20%", "₹2 lakh"], ["Bread and eggs", "50%", "₹300", "15%", "₹1 lakh"], ["Vegetables", "20%", "₹1,500", "10%", "₹8 lakh"]] }
  },
  flow: [
    ["i", "Which ways to grow do you see?"],
    ["c", "Four ways. Sell more milk to the same homes, but people don’t drink more milk because we’d like them to. Take milk to new homes, which means a new city, because this one is full. Bring other things to the homes we already visit. Or do something completely new.\n\nI’d start with the third. We’re at 20,000 front doors every morning before breakfast. The trip is already paid for by the milk."],
    ["i", "I like that. What do we earn today?", "e1"],
    ["c", "20,000 homes × ₹120 is ₹24 lakh a month. That’s about 7% of what they pay us, which is thin. So even a small extra order for the same trip would make a real difference."],
    ["i", "Here’s what people told us they’d order.", "e2"],
    ["c", "Curd and paneer: 8,000 homes × ₹400 × 20% = ₹6.4 lakh, minus ₹2 lakh leaves ₹4.4 lakh.\nBread and eggs: 10,000 × ₹300 × 15% = ₹4.5 lakh, minus ₹1 lakh leaves ₹3.5 lakh.\nVegetables: 4,000 × ₹1,500 × 10% = ₹6 lakh, minus ₹8 lakh is a loss of ₹2 lakh.\n\nSo the first two together bring ₹7.9 lakh a month, a third more profit from the same homes."],
    ["n", "Vegetables have the biggest sales and the worst result. Always go down to what is left at the end."],
    ["i", "Why do you think vegetables look so bad?"],
    ["c", "A pack of curd is the same every day. A tomato isn’t. Someone has to sort them, some go bad, and people want to choose for themselves. If one is soft, they complain, and then they’re unhappy with their milkman too. So it costs more, and it puts the business we already have at risk."],
    ["i", "How would you begin?"],
    ["c", "Time. If each stop takes twenty seconds longer, the last homes get their milk after seven, and then we lose what we’re known for. So I’d take orders on the phone until eight the evening before and pack a bag for each home at the depot. The rider only drops it.\n\nI’d try it on 2,000 homes for a month, with curd and bread only, and look at two things: how many order again, and when the last home gets its milk."],
    ["i", "Sum up for the owner, please."],
    ["c", "Grow at the front doors you already visit. Curd, paneer, bread and eggs would bring about ₹7.9 lakh more a month, on top of ₹24 lakh from milk, because the trip is already paid for. Leave vegetables alone. They’d lose ₹2 lakh a month and could annoy good customers.\n\nStart with 2,000 homes and orders the evening before. If the milk still arrives before seven, offer it to everyone within three months. After that, think about a second city."]
  ],
  takeaways: [
    "Old and new customers, old and new products: four boxes show you all the ways to grow.",
    "Something that is already paid for, like a daily trip, is the best place to start.",
    "Rank ideas by what’s left at the end, not by sales.",
    "Protect the promise that customers know you for."
  ]
},

{
  id: "waterpark",
  prompt: "Your client owns a water park near Ahmedabad. From March to June it’s packed. For the other eight months it stays open but loses money. The owner wants to earn more in a year and wonders whether to close after June.",
  exhibits: {
    e1: { title: "Exhibit 1: The park in a month", head: ["Item", "March to June", "July to February"], rows: [["Visitors", "60,000", "8,000"], ["Left on each visitor", "₹500", "₹500"], ["Staff, power and care of the park", "₹50 lakh", "₹50 lakh"]], note: "If the park is closed, it still costs ₹15 lakh a month." },
    e2: { title: "Exhibit 2: Ideas for the quiet months", head: ["Idea", "Months", "Left a month", "To invest first"], rows: [["Weddings on the lawn", "4", "₹30 lakh", "₹60 lakh"], ["School trips with science shows", "8", "₹20 lakh", "₹40 lakh"], ["A snow hall", "8", "₹40 lakh", "₹20 crore"]] }
  },
  flow: [
    ["c", "There are two. Should the park close in the quiet months, or does staying open help? And what could bring money in those months, apart from water?\n\nFor the first, I’d compare what visitors bring with the costs we’d really save by closing. For the second, I’d look at what the park has that others don’t: space, parking, kitchens, and staff who know how to handle crowds."],
    ["i", "Here are the numbers for a month.", "e1"],
    ["c", "March to June: 60,000 × ₹500 is ₹3 crore, minus ₹50 lakh, so ₹2.5 crore a month and ₹10 crore for four months.\n\nJuly to February: 8,000 × ₹500 is ₹40 lakh, minus ₹50 lakh, so a loss of ₹10 lakh a month and ₹80 lakh for eight months. Together, ₹9.2 crore a year."],
    ["i", "So close it after June and save the ₹80 lakh?"],
    ["c", "No. A closed park still costs ₹15 lakh a month, for guards, pumps and garden. Open, it loses ₹10 lakh. So closing would cost another ₹5 lakh a month, or ₹40 lakh over eight months. Losing money and being better off closed aren’t the same thing."],
    ["n", "Many people compare the loss with zero. The right comparison is what happens in the other case, and here closing is worse."],
    ["i", "Good. Now the ideas. Which would you choose?", "e2"],
    ["c", "Weddings: 4 × ₹30 lakh = ₹1.2 crore a year for ₹60 lakh. Back in one season.\nSchool trips: 8 × ₹20 lakh = ₹1.6 crore a year for ₹40 lakh. Back in two months.\nSnow hall: 8 × ₹40 lakh = ₹3.2 crore a year for ₹20 crore. That takes more than six years.\n\nI’d do weddings and school trips. Together they bring ₹2.8 crore a year for ₹1 crore of investment, and they don’t get in each other’s way, because schools come on weekdays and weddings are in the evening."],
    ["i", "What would have to be true for the weddings to work?"],
    ["c", "People must see a wedding place and not a water slide. So the lawn needs its own entrance and lights, and the slides must stay dark. Music at night can annoy the neighbours, so we need a permit before we sell the first date. And weddings are booked many months ahead, so for this winter we may already be late. I’d count on half in the first year."],
    ["i", "Please sum up."],
    ["c", "Don’t close. Open, the park loses ₹10 lakh a month. Closed, it would lose ₹15 lakh.\n\nUse the quiet months for weddings and school trips. They cost ₹1 crore to start and bring about ₹2.8 crore a year, so profit goes from ₹9.2 crore to about ₹12 crore. Start with the schools now, because they can come within weeks, and get the permit for evening events. Look at the snow hall again when these two are running well."]
  ],
  takeaways: [
    "Before you close something, work out what it still costs when it’s closed.",
    "Use what you already have, such as space and staff, in the hours and months it stands empty.",
    "Compare ideas by how fast the money comes back, not only by what they earn."
  ]
},

{
  id: "uniforms",
  prompt: "Your client in Lucknow makes school uniforms and sells for ₹9.4 crore a year. Every school in the region that wants a supplier has one. The owner wants to double sales in three years by finding new customers. Who should they be?",
  exhibits: {
    e1: { title: "Exhibit 1: The factory in a year", head: ["Months", "Share of machines busy"], rows: [["February to June", "100%"], ["July to January", "40%"]], note: "With all machines busy, the factory makes uniforms worth ₹1.2 crore a month." },
    e2: { title: "Exhibit 2: Who else buys uniforms nearby", head: ["Customer", "Number", "Each buys a year", "When they order"], rows: [["Hospitals", "120", "₹8 lakh", "Every month"], ["Hotels", "200", "₹2 lakh", "October"], ["Factories and guard companies", "400", "₹3 lakh", "April"]] }
  },
  flow: [
    ["i", "Before we look for customers, look at the factory. What do you see?", "e1"],
    ["c", "From February to June it’s full, because all schools want uniforms before the new school year. From July to January, 60% of the machines stand still. That’s ₹0.72 crore a month, and over seven months ₹5.04 crore.\n\nSo the factory can make about ₹5 crore more a year, but only if the new customers order between July and January."],
    ["n", "The candidate turned a table about machines into a rule for choosing customers. That link is the insight in this case."],
    ["i", "Now, here’s who else buys uniforms. What do you think?", "e2"],
    ["c", "Hospitals spend 120 × ₹8 lakh = ₹9.6 crore a year. Hotels ₹4 crore. Factories and guard companies ₹12 crore, the most.\n\nBut factories order in April, when we’re full. We’d have to buy machines that then stand still in winter as well. Hospitals order every month, and hotels in October, when we’re quiet. So I’d go for hospitals first and hotels second."],
    ["i", "How do hospital clothes differ from school shirts?"],
    ["c", "In three ways. The cloth: it has to survive hot washing every day. The sizes: grown-ups, and many different jobs with their own colours. And the way they buy: a hospital wants the same shirt again next month, in ten days, and not one big delivery a year.\n\nThe sewing itself is the same. So I’d buy the right cloth, get it tested, and keep the most common sizes in stock."],
    ["i", "Will the owner reach double sales in three years?"],
    ["c", "40% of ₹9.6 crore is ₹3.84 crore, and 25% of ₹4 crore is ₹1 crore. That’s ₹4.84 crore more, so sales go from ₹9.4 crore to about ₹14.2 crore. That’s half as much again, not double. And it just fits into the quiet months.\n\nI’d say this openly. To double, the client would need schools in another region, and more machines for the spring."],
    ["i", "Fine. Please give the owner your recommendation."],
    ["c", "Go for hospitals first, then hotels. They order when your machines stand still, so you can sell almost ₹5 crore more a year without buying a single machine. Factories and guard companies look bigger, but they order in April, when you’re already full.\n\nThat takes you to about ₹14 crore in three years, half as much again as today. Doubling would need a second region as well. Start with five hospitals in Lucknow: give each of them twenty free sets, and let them wash those for two months."]
  ],
  takeaways: [
    "Look at when customers order, not only at how much.",
    "Unused machines are the cheapest way to grow.",
    "If the goal is out of reach with a plan, say so, and say what it would take."
  ]
},

{
  id: "eyeclinic",
  prompt: "Your client runs ten eye clinics in Madhya Pradesh. It operates on patients whose sight is clouded by cataract. It spends more on advertising every year, but still does only 500 operations a month. How can it help more people?",
  exhibits: {
    e1: { title: "Exhibit 1: The way to an operation, in a month", head: ["Step", "People"], rows: [["Call or walk in", "5,000"], ["Come for an eye check", "3,000"], ["Are told they need an operation", "1,250"], ["Agree on a date", "625"], ["Are operated", "500"]] },
    e2: { title: "Exhibit 2: Our best clinic compared with all ten", head: ["Step", "Best clinic", "All ten"], rows: [["Come, of those who call", "62%", "60%"], ["Need an operation, of those who come", "42%", "42%"], ["Agree on a date, of those who need it", "75%", "50%"], ["Are operated, of those with a date", "82%", "80%"]] }
  },
  flow: [
    ["c", "A patient takes several steps. They hear about us and call, they come for a check, they’re told they need an operation, they agree on a date, and they turn up on the day. We lose some at every step.\n\nAdvertising works only on the first one. So I’d like to see how many people we have at each step, and where we lose more than we should."],
    ["i", "Here’s a month.", "e1"],
    ["c", "60% of those who call come for a check. 42% of those need an operation. Of those who need it, half agree on a date. And 80% of those are operated.\n\nThe number who need an operation is medical, so we shouldn’t try to change it. What surprises me is the next step. Someone is told they can see again, and half of them say no. I’d like to know whether that’s normal. Is it the same in every clinic?"],
    ["i", "Good question. Look at our best clinic.", "e2"],
    ["n", "Comparing with the best clinic of the same company is a strong move. Nobody can say that it isn’t possible here."],
    ["c", "The best clinic is like the others on every step but one: 75% agree on a date there, and only 50% overall.\n\nIf all reached 75%, that’s 1,250 × 75% = 938 people with a date, and 80% of those are operated. So 750 operations a month instead of 500, without one more call."],
    ["i", "What do you think the best clinic does differently?"],
    ["c", "I’d guess someone takes the time to talk. A patient hears “operation” and is afraid. They wonder what it costs, who will take care of them, and whether they’ll go blind. Often a son or daughter decides, and they aren’t in the room.\n\nSo maybe a nurse sits down with the family, explains the cost and shows them somebody from their village who can see again. I’d spend a day in that clinic and one in a weak one, and compare."],
    ["i", "That’s it: a nurse who talks to each family. One for every clinic costs ₹30,000 a month. Each operation leaves ₹8,000."],
    ["c", "250 more operations × ₹8,000 is ₹20 lakh a month. Ten nurses cost ₹3 lakh. So we gain ₹17 lakh a month, and 250 more people can see."],
    ["i", "Then please conclude."],
    ["c", "Don’t spend more on advertising. You already see 1,250 people a month who need an operation, and half of them go home without a date.\n\nPut one nurse in each clinic who sits down with the patient and the family. If all clinics become as good as your best one, you’ll do 750 operations a month instead of 500, and earn about ₹17 lakh more. Start with two clinics next month. Let the nurse from the best clinic train the others."]
  ],
  takeaways: [
    "Write down every step a customer takes, and find the one where most are lost.",
    "Compare with the best part of the same company. It shows what’s possible.",
    "More advertising doesn’t help if people leave later on the way.",
    "Numbers show where people are lost. A visit shows why."
  ]
},

{
  id: "spices",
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
  id: "saas",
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
  id: "bankdeposits",
  prompt: "Your client is a small bank in Karnataka. People keep ₹10,000 crore with it and get 6% interest. It could lend more if it had about ₹2,000 crore more in savings. The CEO wants to raise the rate to 6.5% for everyone. Good idea?",
  exhibits: {
    e1: { title: "Exhibit 1: What the bank earns on money it lends", head: ["Item", "Share of the loan"], rows: [["Interest from borrowers", "11%"], ["Loans not paid back", "1.5%"], ["Work and offices", "1%"]] },
    e2: { title: "Exhibit 2: Two other ways to bring in savings", head: ["Way", "Money it brings", "Interest", "Other cost a year"], rows: [["Special 15-month deposit", "₹2,500 crore, of which ₹800 crore moves over from our own 6% accounts", "7.2%", "none"], ["Salary accounts with local companies", "₹600 crore", "3.5%", "₹12 crore"]] }
  },
  flow: [
    ["c", "A bank buys money and sells it. So I’d compare two numbers: what a new rupee of savings really costs us, and what it earns when we lend it.\n\nThen I’d ask what else could bring in savings. A higher rate is one way, but people also choose a bank because their salary goes there, because a branch is near, or because they trust it."],
    ["i", "Good. The rise to 6.5% should bring the ₹2,000 crore. Here’s what we earn on loans.", "e1"],
    ["c", "The new money costs 6.5% of ₹2,000 crore, so ₹130 crore a year. But we’d also pay 0.5% more on the ₹10,000 crore we already have. That’s ₹50 crore for money that was here anyway.\n\nTogether ₹180 crore a year for ₹2,000 crore, so the new money really costs 9%."],
    ["n", "This is the heart of the case. The rate on the sign is 6.5%, but the price of the extra money is 9%."],
    ["i", "And is that too much?"],
    ["c", "Yes. A loan brings 11%, minus 1.5% for loans that aren’t paid back and 1% for work, so 8.5%. If the money costs 9%, we’d lose half a percent on every new rupee, about ₹10 crore a year. We’d grow and get poorer."],
    ["i", "So how else could we get the savings? Here are two ideas from the team.", "e2"],
    ["c", "₹2,500 crore come in, but ₹800 crore of that is our own customers moving over. So only ₹1,700 crore is new.\n\nThe new money costs 7.2%, so ₹122.4 crore. For the ₹800 crore that moved, we pay 1.2% more than before, ₹9.6 crore. Together ₹132 crore for ₹1,700 crore, which is about 7.8%. That’s below the 8.5% we earn. It works, but the gain is small."],
    ["i", "And the salary accounts?"],
    ["c", "3.5% of ₹600 crore is ₹21 crore, plus ₹12 crore for the people who look after them, so ₹33 crore. That’s 5.5%, by far the cheapest. And someone whose salary comes to us will often take a home loan from us later."],
    ["i", "So only salary accounts?"],
    ["c", "I’d use both. Salary accounts are cheap and stay for years, but they take time, because someone has to visit company after company. The special deposit brings money within weeks, but it leaves again after 15 months if someone else pays more.\n\nSo the deposit is the bridge and the salary accounts are the road. Together they bring ₹2,300 crore of new money for ₹165 crore, which is about 7.2%."],
    ["i", "Please answer the CEO."],
    ["c", "No. The higher rate would cost you 9% for each new rupee, because you’d also pay more for the ₹10,000 crore you already have. A loan leaves only 8.5%.\n\nOffer a special 15-month deposit at 7.2% and build up salary accounts with local companies. Together they bring ₹2,300 crore for about 7.2%. To keep old savings from moving over, limit the special deposit to money that’s new to the bank. Start with the 50 largest employers who already borrow from you, and ask each for their salary accounts."]
  ],
  takeaways: [
    "If you raise a price for new customers, count what it costs with the old ones.",
    "The cost of the next rupee can be far higher than the average.",
    "Subtract customers who only move from one of your products to another.",
    "Fast money and loyal money are different things. Plan for both."
  ]
},

{
  id: "sweets",
  prompt: "Your client makes famous sweets in Varanasi and has 12 shops of its own in the city and nearby. The family wants 100 shops in North India within five years. Should it open its own shops, or let partners open them under its name?",
  exhibits: {
    e1: { title: "Exhibit 1: One shop (₹ lakh)", head: ["Item", "Our own", "Run by a partner"], rows: [["We invest to open it", "60", "5"], ["Sales a year", "240", "240"], ["We earn a year", "30", "16"]] },
    e2: { title: "Exhibit 2: What we learned from two partner shops", head: ["Item", "Our own shops", "Partner shops"], rows: [["Complaints for 1,000 customers", "4", "11"], ["Sweets sold after their third day", "1%", "9%"]] }
  },
  flow: [
    ["i", "How would you compare the two?"],
    ["c", "On four points. How much money do we need for each shop and what do we earn? How fast can we open them? How well can we keep the quality, because people come for the taste and the name? And how easily can we change something later if a shop doesn’t work?\n\nI’d also ask what limits the family today: money, people, or sweets."],
    ["i", "Money. They can invest ₹6 crore a year. Here’s one shop.", "e1"],
    ["c", "Own shops: ₹6 crore ÷ ₹60 lakh is 10 shops. They earn ₹3 crore a year.\n\nPartner shops: 30 shops cost us only ₹1.5 crore, and they earn 30 × ₹16 lakh = ₹4.8 crore a year.\n\nAn own shop earns almost twice as much, but it needs twelve times the money. Only partners get us to 100 shops in five years. With our own money alone, we’d have about 62."],
    ["i", "Before you decide, look at the two partner shops we have.", "e2"],
    ["c", "Partner shops get almost three times as many complaints, and 9% of their sweets are sold after the third day. I think these two belong together. If a partner throws old sweets away, the partner loses money. So they sell them.\n\nThe partner saves a few rupees, and our name pays. That isn’t bad character. It’s how we set up the deal."],
    ["n", "“It isn’t bad character, it’s how we set up the deal” is the sentence to remember. Look for the rule that makes people act the way they do."],
    ["i", "So how would you change the deal?"],
    ["c", "Let us carry the loss. We take back everything that’s unsold after two days and pay the partner for it. Then nobody has a reason to sell old sweets. If that’s 5% of sales, and making the sweets costs 40% of the price, it costs us 2% of ₹240 lakh, about ₹5 lakh a year for each shop. We still earn ₹11 lakh with ₹5 lakh invested.\n\nI’d also send someone unannounced once a month, and end the contract after two bad visits."],
    ["i", "Sweets last three days. The kitchen is in Varanasi. Does that worry you for shops in Delhi or Jaipur?"],
    ["c", "Yes, it’s the real limit. Sweets that spend a day on the road have only two left. So we need a kitchen near each group of shops, and a kitchen pays only if it has many shops to supply, maybe fifteen.\n\nSo I wouldn’t spread 100 shops over 40 towns. I’d go city by city: first a kitchen and three shops of our own, so that people learn the taste and our staff know the place. Then twelve partner shops around it."],
    ["i", "Your recommendation?"],
    ["c", "Both, city by city. In each new city, open a kitchen and three shops of your own, then about twelve with partners. Partners bring the speed: 30 shops a year for ₹1.5 crore. That leaves enough of your ₹6 crore for kitchens and own shops.\n\nChange the contract first. Take back unsold sweets after two days, even if it costs about ₹5 lakh for each shop and year. Your name is worth more than that. Start in Lucknow, which is close enough to be supplied from Varanasi for the first months, and move on to the next city when complaints there are as low as at home."]
  ],
  takeaways: [
    "Partners bring money and speed. You pay with control.",
    "If partners behave badly, look at what the contract rewards.",
    "Fresh products set a limit on distance. Grow in groups around a kitchen.",
    "Your own shops in a new city teach you and set the standard."
  ]
},

{
  id: "tractors",
  prompt: "Your client makes tractors in Punjab. It sells 60,000 a year, and the market has stopped growing. 6 lakh of its tractors are at work in the fields. The CEO wants more profit within two years. Where would you look?",
  exhibits: {
    e1: { title: "Exhibit 1: The business in a year", head: ["Item", "New tractors", "Spare parts"], rows: [["Sales", "₹3,600 crore", "₹101 crore"], ["Profit, as a share of sales", "4%", "35%"]] },
    e2: { title: "Exhibit 2: What owners spend on parts", head: ["Age of the tractor", "Tractors", "Spent a year on each", "Bought from us"], rows: [["Up to 2 years", "1.2 lakh", "₹2,000", "80%"], ["3 to 6 years", "2.4 lakh", "₹8,000", "30%"], ["7 years and more", "2.4 lakh", "₹10,000", "10%"]] }
  },
  flow: [
    ["c", "In a flat market, one more tractor for us is one less for a rival, and that usually ends in a price war. So I’d look at two other places. The 6 lakh tractors that already carry our name: they need parts, repairs and oil. And the farmers who own them: they need loans, insurance and other machines.\n\nI’d begin with parts, because we already make them and everybody needs them."],
    ["i", "Here’s the business today.", "e1"],
    ["c", "New tractors bring 4% of ₹3,600 crore, so ₹144 crore. Parts bring 35% of ₹101 crore, about ₹35 crore.\n\nA tractor sells for ₹6 lakh and leaves ₹24,000. For ₹20 crore more, we’d have to sell about 8,300 more tractors a year, 14% more in a market that isn’t growing. In parts, the same ₹20 crore needs ₹57 crore of sales."],
    ["i", "Then let’s look at parts.", "e2"],
    ["c", "Up to 2 years: 1.2 lakh × ₹2,000 = ₹24 crore, and we get ₹19 crore.\n3 to 6 years: 2.4 lakh × ₹8,000 = ₹192 crore, and we get ₹58 crore.\n7 and more: 2.4 lakh × ₹10,000 = ₹240 crore, and we get ₹24 crore.\n\nTogether owners spend ₹456 crore on parts for our own tractors, and we get ₹101 crore, just 22%. They leave us in the third year, exactly when the tractor starts to need parts."],
    ["n", "The market for the client’s own spare parts is more than four times what it sells. A number like that wakes everyone up."],
    ["i", "Why do they leave in the third year?"],
    ["c", "The guarantee ends. Until then the owner has to come to our dealer. After that, he goes to the mechanic in his village, because in harvest time every day counts and our dealer may be 40 kilometres away. And the mechanic puts in whatever part he has on the shelf, often a copy.\n\nSo the person who chooses the part isn’t the farmer. It’s the mechanic. We’ve been advertising to the wrong person."],
    ["i", "What would you do with that?"],
    ["c", "Make our parts the easiest ones to use. Supply 3,000 village mechanics, with delivery within a day, a small box of the ten most used parts on credit, and training. We’d give them 7% of the price, so our profit drops from 35% to 28% on those sales.\n\nIf that lifts our share for tractors of 3 to 6 years from 30% to 60%, sales grow by ₹58 crore, and at 28% that’s ₹16 crore a year."],
    ["i", "And the oldest tractors?"],
    ["c", "There the copies are much cheaper, and the owner may sell the tractor soon. I wouldn’t fight for them with the same parts. A simpler and cheaper line under a second name could work, but that’s a second step."],
    ["i", "Please give the CEO your answer."],
    ["c", "Look at the 6 lakh tractors you’ve already sold. Their owners spend ₹456 crore a year on parts, and only 22% of it reaches you. They leave in the third year, when the guarantee ends and the village mechanic takes over.\n\nWin the mechanics. With 3,000 of them, quick delivery and a fair share, you could earn about ₹16 crore more a year. To earn that with new tractors, you’d have to sell more than 6,000 more. Start with 300 mechanics in two districts before the next harvest, because that’s when a part is worth the most."]
  ],
  takeaways: [
    "In a flat market, look at what customers need after they’ve bought.",
    "Work out your share of what your own customers spend. It’s often surprisingly small.",
    "Find out who really chooses. It may not be the person who pays.",
    "Ask when customers leave, and what happens at that moment."
  ]
},

{
  id: "newspaper",
  prompt: "Your client is a respected newspaper in Kerala. It loses 8% of its print readers every year. Online it has more readers than ever, but they pay nothing. The owners ask how the paper can earn as much in five years as it does today.",
  exhibits: {
    e1: { title: "Exhibit 1: The paper today", head: ["Item", "Print", "Online"], rows: [["Readers", "5 lakh copies", "40 lakh a month"], ["Readers pay, a month", "₹150", "₹0"], ["Advertising, per reader a month", "₹200", "₹2"], ["Paper, printing and delivery, a month", "₹230", "₹0"]], note: "Journalists and offices cost ₹65 crore a year." },
    e2: { title: "Exhibit 2: Two ways to ask online readers for ₹99 a month (from a test)", head: ["Way", "Readers who subscribe", "Advertising income"], rows: [["Everything is locked", "1.5%", "falls by 60%"], ["Ten articles a month are free", "1%", "falls by 15%"]] }
  },
  flow: [
    ["i", "Start with today. What does the paper earn, and where will it be in five years if nothing changes?", "e1"],
    ["c", "A print copy leaves ₹150 + ₹200 − ₹230 = ₹120 a month. For 5 lakh copies, that’s ₹72 crore a year. Online advertising brings 40 lakh × ₹2 × 12 = ₹9.6 crore. After ₹65 crore for journalists and offices, the paper earns ₹16.6 crore.\n\nAfter five years at minus 8%, about 66% of the copies are left, 3.3 lakh. Print then brings ₹47.4 crore. With online it’s ₹57 crore, against ₹65 crore of costs. So a loss of ₹8 crore. The gap to today is about ₹25 crore a year."],
    ["i", "That’s the task. How would you close it?"],
    ["c", "From four places. Online readers who begin to pay. Print readers who pay more, because those who still read on paper are the most loyal. New income around the name, such as events or small ads for homes and weddings. And lower costs, though I’d be careful with journalists, because they’re the reason why people read us.\n\nI’d start with online readers. There are 40 lakh of them, and even a small share would matter."],
    ["i", "We tested two ways.", "e2"],
    ["c", "Everything locked: 60,000 subscribers × ₹99 × 12 = ₹7.1 crore. But advertising falls by ₹5.8 crore. That leaves ₹1.4 crore.\n\nTen free articles: 40,000 subscribers bring ₹4.8 crore, and advertising falls by ₹1.4 crore. That leaves ₹3.3 crore.\n\nSo the softer way is better, but it closes only an eighth of the gap. A subscription for everyone isn’t the answer."],
    ["n", "A good candidate says “this is right, and it’s far too small”. Keep the size of the gap in view all the time."],
    ["i", "Who among these 40 lakh readers might pay a lot more than ₹99?"],
    ["c", "People who no longer live there. Millions of people from Kerala work abroad, many in the Gulf. For them we aren’t one news site among many. We’re home. They want news from their district, not from the whole state. They also buy houses there, look for a husband or wife for a relative, and care for parents. I’d like to know how many of our online readers live abroad."],
    ["i", "One in ten. We asked them, and 5% would pay ₹500 a month for news from their own district and help with matters at home."],
    ["c", "10% of 40 lakh is 4 lakh. 5% of those is 20,000 people at ₹500 a month, so ₹1 crore a month and ₹12 crore a year. That’s two and a half times what 40,000 subscribers at home would pay, from half as many people."],
    ["i", "And print?"],
    ["c", "In five years we have 3.3 lakh copies. If 5% stop, it’s 3.13 lakh. Each copy then leaves ₹150 a month instead of ₹120, so ₹56.3 crore a year instead of ₹47.4 crore. That’s ₹8.9 crore more.\n\nTogether: ₹12 crore from abroad, about ₹3 crore from readers at home and ₹8.9 crore from print. That’s about ₹24 crore, almost the whole gap."],
    ["i", "Please close with your answer to the owners."],
    ["c", "Yes, it can be done, but not with one subscription for everyone. If nothing changes, you’ll lose about ₹8 crore a year in five years.\n\nThree steps almost close the gap. Offer readers abroad news from their district and help with matters at home, for ₹500 a month: ₹12 crore. Raise the print price step by step to ₹180: about ₹9 crore. And let readers at home read ten articles free, then ₹99 a month: ₹3 crore. The largest risk is the first step, because we only asked people. So begin with one district and its readers in Dubai, and see whether 500 of them really pay within three months."]
  ],
  takeaways: [
    "Put a number on the gap first. Then every idea can be measured against it.",
    "Look for the small group for whom your product means the most.",
    "The last customers of a shrinking product are often loyal and accept a higher price.",
    "What people say in a survey is only a hope until some of them pay."
  ]
},

{
  id: "homeservices",
  prompt: "Your client’s app sends trained people for cleaning and repairs in five Indian cities. Growth has slowed. The founders want to spend ₹40 crore on five new cities. One board member says they should fix something at home first. Who’s right?",
  exhibits: {
    e1: { title: "Exhibit 1: One new city (₹ crore)", head: ["Year", "Result"], rows: [["1", "−6"], ["2", "−2"], ["3", "0"], ["4", "2"], ["5", "3"]] },
    e2: { title: "Exhibit 2: Why 100 customers stopped using the app", head: ["Reason", "Customers"], rows: [["They now call the worker directly", "45"], ["They don’t need it any more", "25"], ["They moved away", "15"], ["They weren’t happy with the work", "15"]], note: "8 lakh customers stop in a year. An order costs ₹800. The app keeps 25% of that and spends ₹50 on each order." }
  },
  flow: [
    ["c", "Growth can come from more customers or from more orders for each customer. New cities do the first. Fixing what’s wrong at home does the second.\n\nI’d compare them on what they cost, how fast the money comes back, and how likely they are to work. There’s also an order to it. If customers leave us quickly at home, they’ll leave us quickly in new cities too. Then we’d pay five more times for the same problem."],
    ["i", "Good point. This is what a new city has looked like so far.", "e1"],
    ["c", "−6 − 2 + 0 + 2 + 3 = −₹3 crore. So after five years a city still hasn’t paid back. For five cities, that’s a loss of ₹15 crore, and in between the founders would have to put in ₹40 crore.\n\nA city should do better than that once it’s known. That makes me think customers don’t stay. Why do they stop using the app?"],
    ["i", "We asked them.", "e2"],
    ["c", "45% of 8 lakh is 3.6 lakh customers who now call the worker directly. With five orders each, that’s 18 lakh orders. We keep 25% of ₹800, so ₹200, minus ₹50 of cost is ₹150 an order. So we lose ₹27 crore a year.\n\nThey aren’t unhappy. They like the worker so much that they no longer need us. We find the match, and then we’re cut out."],
    ["n", "45% of lost customers are happy ones. Seeing that changes the problem from “better quality” to “a reason to stay”."],
    ["i", "One founder suggests: take just 10% instead of 25% when a customer books the same worker again. Then it’s not worth leaving. There are 25 lakh such orders a year today."],
    ["c", "On the 25 lakh orders we have, we’d give up 15% of ₹800, so ₹120 each. That’s ₹30 crore a year.\n\nWe’d win back 1.8 lakh customers with five orders each, 9 lakh orders. But each leaves only ₹80 − ₹50 = ₹30, so ₹2.7 crore. We’d be ₹27.3 crore worse off. We’d pay 25 lakh loyal orders to save 9 lakh."],
    ["i", "So what would you do?"],
    ["c", "When they leave, they split our ₹200, and both are better off. We can’t win that with a discount. We have to give each side something they can’t get on their own.\n\nFor the customer: if something breaks, we pay for it, up to ₹10,000. If the worker is ill, someone else comes. For the worker: insurance against accidents, a full calendar without phone calls, and a loan for tools. All of it ends when they work outside the app. For someone who lives from their hands, accident insurance is worth more than ₹100 an order."],
    ["i", "That costs about ₹10 on each of our 40 lakh orders. Say it keeps half of the people who’d leave."],
    ["c", "It costs 40 lakh × ₹10 = ₹4 crore a year. We’d keep half of the ₹27 crore, so ₹13.5 crore. That’s ₹9.5 crore more a year, without spending the ₹40 crore."],
    ["i", "And the new cities?"],
    ["c", "Yes. In a new city we pay a lot to win each customer. If more of them stay, the same city earns more from the second year on, and it could pay back within the five years. So fixing this at home also makes every new city better. It’s not one or the other. It’s first and second."],
    ["i", "Who’s right, then?"],
    ["c", "The board member is right about the order. Fix the leak first. 45% of the customers who stop now call the worker directly, and that costs you ₹27 crore a year, more than five new cities would earn for a long time.\n\nDon’t lower your share. That would cost another ₹27 crore. Give both sides protection they lose when they leave: damage cover for customers, accident insurance and a full calendar for workers. That should bring about ₹9.5 crore a year. Try it in one city for six months. If fewer happy customers leave, open one new city, not five, and see whether it pays back sooner."]
  ],
  takeaways: [
    "Before you pour in more water, look for the hole in the bucket.",
    "When you only bring two sides together, ask what keeps them from leaving you out.",
    "A lower price for everyone to keep a few is usually too expensive.",
    "Sometimes the question isn’t which idea, but which one first."
  ]
},

{
  id: "jeweller",
  prompt: "Your client is a family that owns 20 jewellery shops in Tamil Nadu. Sales are good, and the family wants to open ten more shops. But every year it needs a larger loan, and little money is left. Should it open the ten shops?",
  exhibits: {
    e1: { title: "Exhibit 1: One shop in a year (₹ crore)", head: ["Item", "Amount"], rows: [["Jewellery in the shop", "20"], ["Sales", "30"], ["Earned on sales (12%)", "3.6"], ["Staff, rent and security", "1.4"]], note: "The bank pays for the jewellery in the shop and charges 9% a year." },
    e2: { title: "Exhibit 2: What stands in the shop", head: ["Kind", "Share of the jewellery", "Share of sales", "Earned on sales"], rows: [["Chains, rings and bangles", "40%", "75%", "10%"], ["Heavy sets for weddings", "60%", "25%", "18%"]] }
  },
  flow: [
    ["i", "Here’s an average shop. What does it earn?", "e1"],
    ["c", "₹3.6 crore minus ₹1.4 crore leaves ₹2.2 crore. But the bank pays for ₹20 crore of jewellery, and 9% of that is ₹1.8 crore. So only ₹0.4 crore is left.\n\nTen more shops would need ₹200 crore of loans and bring ₹4 crore a year. That’s a very small reward for a very large loan. If interest rises to 11%, a shop earns nothing."],
    ["i", "So the answer is no?"],
    ["c", "Not as the shops are run today. The money goes into gold that stands in the window. So I’d look at three things: whether we need ₹20 crore in every shop, whether we can earn more on what we sell, and whether there’s a cheaper way to pay for the gold.\n\nI’d begin with the first, because it’s the biggest number on the page. How quickly does the jewellery sell?"],
    ["n", "Going straight to the largest number is a good habit. ₹20 crore of stock matters more than anything you could do about rent."],
    ["i", "It depends on the kind. Look here.", "e2"],
    ["c", "Chains, rings and bangles: ₹8 crore in the shop, ₹22.5 crore of sales, so they sell out 2.8 times a year.\nWedding sets: ₹12 crore in the shop, ₹7.5 crore of sales, so only 0.6 times. A set stands there for about 19 months.\n\nSo more than half of our money is asleep. People think of a wedding set as our best product, because we earn 18% on it. Let me check whether that’s true once the bank is paid."],
    ["i", "Go on."],
    ["c", "Chains, rings and bangles: 10% of ₹22.5 crore is ₹2.25 crore. Interest on ₹8 crore is ₹0.72 crore. ₹1.53 crore is left.\nWedding sets: 18% of ₹7.5 crore is ₹1.35 crore. Interest on ₹12 crore is ₹1.08 crore. ₹0.27 crore is left.\n\nSo the simple pieces bring almost six times as much. The wedding sets hardly pay for the space they take."],
    ["i", "The family says: “Without wedding sets we’re not a real jeweller. Brides come to us for them.”"],
    ["c", "I agree with them. But a bride doesn’t need ₹12 crore of sets in each of 20 towns. She needs to see them once. So I’d keep the full range in three large showrooms. The other 17 shops show the most popular designs, and the rest as copies in silver with a thin layer of gold, which she can touch and try on. She orders the real one and has it within ten days.\n\nAnd I’d send the full collection from town to town, with an invitation for families with a wedding coming up. That makes it an event, and not something that’s always in the window."],
    ["i", "Suppose that halves the wedding sets across all shops and sales stay the same."],
    ["c", "Half of ₹12 crore is ₹6 crore a shop, so ₹120 crore for 20 shops. The loan shrinks by that, and at 9% we save ₹10.8 crore of interest a year.\n\nToday the 20 shops earn 20 × ₹0.4 crore = ₹8 crore. Then it’s ₹18.8 crore, more than double, without a single new shop."],
    ["i", "And then the new shops?"],
    ["c", "It needs ₹14 crore of jewellery instead of ₹20 crore, and earns ₹3.6 crore − ₹1.4 crore − ₹1.26 crore = ₹0.94 crore. With the ₹120 crore we’ve freed, the family could open eight shops and not borrow a rupee more than today.\n\nI’d still open two or three a year. If the price of gold falls by a tenth, each shop loses ₹1.4 crore on what’s in the window. So less gold in the window also means less risk."],
    ["i", "Your recommendation?"],
    ["c", "Yes, open new shops, but first wake up the gold you have. Today ten more shops would need ₹200 crore of loans and bring just ₹4 crore a year.\n\n60% of your jewellery is wedding sets that stand there for about 19 months. Keep the full range in three showrooms, show copies elsewhere, and deliver within ten days. That frees ₹120 crore and takes profit from ₹8 crore to about ₹19 crore. Then open two or three shops a year from your own money. Try it in four shops before the next wedding season, and count how many brides leave without ordering."]
  ],
  takeaways: [
    "Growth that needs a loan for every rupee of stock can make you larger and poorer.",
    "Compare how much money stands in the shop with how often it sells.",
    "A high margin on something that sells slowly may earn less than a small one on something quick.",
    "Freeing money you already have is the cheapest way to pay for growth."
  ]
},

{
  id: "cancercare",
  prompt: "Your client is a non-profit cancer hospital in Chennai. It treats 8,000 patients a year and is full. It wants to treat twice as many. The plan on the table is a second hospital for ₹600 crore. Is there a better way?",
  exhibits: {
    e1: { title: "Exhibit 1: The 2 lakh visits a year", head: ["Reason for the visit", "Share", "Needs the main hospital?"], rows: [["Radiation", "45%", "Yes, because of the machines"], ["Medicine by drip, home the same day", "35%", "No, a small centre is enough"], ["Check-up", "12%", "No, a small centre is enough"], ["Operation and stay", "8%", "Yes"]], note: "A small day centre costs ₹4 crore to build and can handle 15,000 visits a year." },
    e2: { title: "Exhibit 2: A patient who lives 200 km away", head: ["Item", "Number"], rows: [["Visits for the whole treatment", "25"], ["Travel, a bed and lost wages for each visit to Chennai", "₹2,500"], ["The same for a centre near home", "₹300"], ["Patients from far away who stop the treatment early", "30%"]] }
  },
  flow: [
    ["c", "What does the hospital want most: to treat more people, to cure more people, or to reach people who don’t come today? Those can lead to different plans. And I’d like to know what fills the hospital up. Is it beds, machines, doctors, or simply the number of visits?"],
    ["i", "It’s the number of visits. An average patient comes 25 times. Above all, they want more people to be cured."],
    ["c", "Then I’d look at the visits before I look at buildings. A second hospital would do everything the first one does, but maybe not every visit needs a hospital.\n\nI’d ask three things. What are the visits for? Which of them need the big machines and the specialists in Chennai? And where do patients come from, because 25 trips are a lot for someone who is ill?"],
    ["i", "That’s the right question. Here’s what the visits are for.", "e1"],
    ["c", "16,000 patients with 25 visits each make 4 lakh visits a year. Radiation and operations have to stay, and that’s 53%. So 2.12 lakh visits, only 6% more than the 2 lakh today.\n\nSo the hospital we have could treat almost twice as many patients, if the other 47% went somewhere else."],
    ["n", "The answer to “we need a second hospital” was already inside the first one. The table by reason of visit made it visible."],
    ["i", "And how many small centres would that take, at what cost?"],
    ["c", "47% of 4 lakh is 1.88 lakh visits. At 15,000 for each centre, that’s 12.5, so 13 centres. They cost 13 × ₹4 crore = ₹52 crore, against ₹600 crore for a second hospital. That’s less than a tenth."],
    ["i", "Now look at it from the patient’s side.", "e2"],
    ["c", "Today, 25 trips cost a family 25 × ₹2,500 = ₹62,500. If 12 of the visits are near home, it’s 13 × ₹2,500 + 12 × ₹300 = ₹36,100. That’s 42% less.\n\nBut the money isn’t the main point. Three in ten patients from far away stop early, and a cancer treatment that’s stopped halfway often fails. I think many stop because of the trips. So the centres may cure more people even without a single new patient. That’s what the hospital wants most."],
    ["i", "If 6 in 10 of the 16,000 patients come from far away, and the centres halve the number who stop early, how many more finish?"],
    ["c", "60% of 16,000 is 9,600 patients from far away. Today 30% of such patients stop. If it’s 15%, that’s 1,440 more people a year who finish their treatment. I’d put this number on the first page for the donors."],
    ["i", "What could go wrong?"],
    ["c", "Three things. Safety: these medicines are strong, and a wrong dose is dangerous. So I’d have them prepared in Chennai for each patient and sent to the centre, and a nurse there checks each one with a doctor on video.\n\nDoctors: there aren’t enough cancer specialists for 13 towns. One doctor could look after three centres, a day or two in each.\n\nAnd radiation: it needs 6% more visits than today and twice as many patients depend on it. An extra shift in the evening would cover that, but if one machine breaks, everything stops. So I’d keep money aside for a spare one."],
    ["i", "What’s your recommendation?"],
    ["c", "Don’t build a second hospital. 47% of all visits don’t need one. Move drips and check-ups to 13 day centres near where patients live. That costs about ₹52 crore instead of ₹600 crore, and the hospital in Chennai can then treat twice as many people with 6% more visits.\n\nIt also spares families half of the trips, and about 1,440 more people a year could finish their treatment. Start with three centres in the districts that send the most patients. Prepare all medicines in Chennai, and compare the results of every patient with those treated in the main hospital. If they’re as good after a year, build the rest."]
  ],
  takeaways: [
    "Before you build more of the same, look at what the building is used for.",
    "Keep in the expensive place only what really needs it.",
    "Look at the treatment from the patient’s side. The trip can be the hardest part.",
    "For a non-profit, count what it exists for. Here, that’s people who finish and are cured."
  ]
},

{
  id: "gamestudio",
  prompt: "Your client is a game studio in Bengaluru. Its one hit is a phone game with 2 crore players a month. The number of players has stopped growing. The founders have ₹40 crore and want to make a second game. Would you?",
  exhibits: {
    e1: { title: "Exhibit 1: Players and what they bring", head: ["Players", "Share", "Each brings a month"], rows: [["Play for free and see adverts", "96%", "₹1.50"], ["Pay a little", "3.5%", "₹60"], ["Pay a lot", "0.5%", "₹900"]], note: "Every month 12% of the players leave, and just as many new ones come." },
    e2: { title: "Exhibit 2: Three ideas", head: ["Idea", "Cost", "What the team expects"], rows: [["A second game", "₹40 crore", "1 in 5 such games is a hit. A hit brings ₹150 crore over 3 years."], ["Play in teams, in the game we have", "₹8 crore", "10% of the players leave each month, not 12%"], ["Launch the game in Brazil", "₹12 crore", "1 in 2 chance that it works. Then it brings ₹40 crore over 3 years."]] }
  },
  flow: [
    ["i", "Before we talk about a second game, look at the first. What do you see?", "e1"],
    ["c", "Free players: 1.92 crore × ₹1.50 = ₹2.9 crore a month.\nPay a little: 7 lakh × ₹60 = ₹4.2 crore.\nPay a lot: 1 lakh × ₹900 = ₹9 crore.\n\nThat’s about ₹16.1 crore a month, or ₹193 crore a year. 56% comes from 1 lakh people, one in every 200 players. That’s a strong business on a very narrow base."],
    ["i", "Does that worry you?"],
    ["c", "Yes, for two reasons. If a few thousand of them move to another game, we feel it at once. And I’d like to know who they are. Some may be teenagers, or people who spend more than they can afford. That’s wrong, and it’s also a risk. If a new rule limits what players may spend, more than half of our income is in danger.\n\nSo I’d set a monthly limit myself, before someone else does, and look for growth that brings in more players and not more from these few."],
    ["n", "The candidate raised a question of right and wrong, and then tied it to the business. Both belong in a good answer."],
    ["i", "How would you compare different ideas for growth?"],
    ["c", "On four things. How much could it bring? How likely is it to work? How soon do we see money? And does it make us less dependent on one game and a few players?\n\nFor games, the second one matters most, because most new games fail. So I’d multiply what an idea could bring by its chance, and then subtract the cost."],
    ["i", "Here are three ideas.", "e2"],
    ["c", "Second game: 1 in 5 of ₹150 crore is ₹30 crore, minus ₹40 crore. On average, a loss of ₹10 crore. And four times out of five, all ₹40 crore are gone, and that’s all the money they have.\n\nBrazil: half of ₹40 crore is ₹20 crore, minus ₹12 crore. On average, plus ₹8 crore."],
    ["i", "And playing in teams? The founders say: “Only two points. That’s nothing.”"],
    ["c", "Today 12% of 2 crore leave, so 24 lakh a month, and 24 lakh new ones come. If only 10% leave and the same 24 lakh come, the number of players grows until 10% of them is 24 lakh. That’s 2.4 crore players.\n\nSo two points mean 20% more players. With the same mix, that’s about ₹3.2 crore more a month, or ₹39 crore a year, for ₹8 crore. We’d see most of it within a year."],
    ["i", "They’ll be disappointed. They became founders to make games, not to add buttons."],
    ["c", "I’d say: you’ll make another game, but not like this. One game for ₹40 crore is one ticket in a lottery. Let’s buy five small ones first. Make five simple versions for ₹1 crore each, let 10,000 players try each of them, and stop the ones people don’t come back to. Put ₹35 crore into the best one, and only if it’s really good.\n\nIf that raises the chance from 1 in 5 to 2 in 5, the same ₹40 crore bring ₹60 crore on average. That’s a gain of ₹20 crore instead of a loss of ₹10 crore. And the hit you already have can pay for it."],
    ["i", "Then please sum up."],
    ["c", "Don’t put ₹40 crore into one new game. On average, that loses ₹10 crore, and four times out of five the money is gone.\n\nFirst, spend ₹8 crore on playing in teams. If 10% of the players leave each month instead of 12%, you’ll have 20% more players and about ₹39 crore more a year. Next to that, make five small test games for ₹5 crore in total, and build only the best one. Keep Brazil for later. And set a limit on what a player can spend in a month. It costs you something now, but more than half of your income depends on 1 lakh people, and that has to change anyway."]
  ],
  takeaways: [
    "If players come and go all the time, a small change in how many leave has a large effect.",
    "Multiply what an idea could bring by its chance. Then subtract the cost.",
    "Several small tests beat one large bet when most new products fail.",
    "Income from a very small group is a risk. Ask who they are."
  ]
}

], {
"bookshop": [
  ["structuring", "What makes up the sales of a shop? Use it to list the ways to grow."],
  ["math", "How far would each of the three have to go to reach ₹15 lakh?", { q: "Share of visitors who would have to buy, in %", v: 31.25, tol: 0.6 }],
  ["math", "How many people a month don’t find their book? What if some of them could still buy it?", { q: "Extra sales a month, in ₹ lakh", v: 3, tol: 0.05 }],
  ["insight", "What does the shop have that a website doesn’t?"],
  ["synthesis", "What first, what it brings, and how she’ll know."]
],
"dairy": [
  ["structuring", "Think of customers and products. Old and new gives you four boxes."],
  ["math", "Profit in a month from all homes.", { q: "Profit a month now, in ₹ lakh", v: 24, tol: 0 }],
  ["math", "What does each idea leave in a month after its extra cost?", { q: "Left a month from curd and paneer, in ₹ lakh", v: 4.4, tol: 0.05 }],
  ["insight", "Compare a tomato with a pack of curd."],
  ["analysis", "What could go wrong when you add things to a round that has to be over by seven?"],
  ["synthesis", "How to grow, by how much, and what to leave alone."]
],
"waterpark": [
  ["structuring", "Two questions hide in this. Which ones?"],
  ["math", "What does the park earn in a year today?", { q: "Earned a year now, in ₹ crore", v: 9.2, tol: 0.05 }],
  ["analysis", "Compare being open with being closed, not with zero."],
  ["math", "What do the ideas bring in a year, compared with what they cost?", { q: "Brought a year by weddings and school trips, in ₹ crore", v: 2.8, tol: 0 }],
  ["insight", "Think about couples, neighbours and dates."],
  ["synthesis", "Close or not, what to add, and what it brings."]
],
"uniforms": [
  ["math", "How much more could the factory make in the quiet months, without buying a machine?", { q: "Could be made in the quiet months, in ₹ crore", v: 5.04, tol: 0.1 }],
  ["analysis", "Compare size, but also when they order."],
  ["structuring", "What must the factory learn or change?"],
  ["math", "Assume 40% of what hospitals buy and 25% of what hotels buy.", { q: "Sales a year then, in ₹ crore", v: 14.2, tol: 0.2 }],
  ["synthesis", "Who, how much, and an honest word about the goal."]
],
"eyeclinic": [
  ["structuring", "Think of the steps from hearing about the clinic to the operation."],
  ["analysis", "Work out the share that goes on at each step. Which one do you want to look into?"],
  ["math", "How many operations a month if all clinics got as many people to agree as the best one?", { q: "Operations a month then", v: 750, tol: 0 }],
  ["insight", "Put yourself in the place of a 70-year-old who has just heard the word “operation”."],
  ["math", "Is it worth it?", { q: "Gain a month for all ten clinics, in ₹ lakh", v: 17, tol: 0.1 }],
  ["synthesis", "Where to act, what it brings, and what to do with the advertising."]
],
"spices": [
  ["clarifying", "Recap, work out the yearly growth this target implies, and ask your questions."],
  ["math", "How far does today’s business get us? Size the gap, then say where growth could come from.", { q: "The gap in year five, in ₹ crore", v: 132, tol: 5 }],
  ["analysis", "Rank the options. What is the fairest way to compare them?"],
  ["insight", "Answer the challenge: why not take the biggest option?"],
  ["insight", "Be honest about the weak spots in your own plan."],
  ["synthesis", "Summarise for the promoters."]
],
"saas": [
  ["structuring", "What adds to recurring revenue, and what takes away from it?"],
  ["math", "New revenue minus lost revenue, one segment at a time.", { q: "Net new revenue, in ₹ crore", v: 5.9, tol: 0.4 }],
  ["analysis", "Say it in one sentence: what is really going on?"],
  ["insight", "Half of them leave for one reason. What would you do about it, and what else?"],
  ["math", "Say onboarding halves the loss of small customers, and new mid-sized customers double. What do you get?", { q: "Net new revenue then, in ₹ crore", v: 23, tol: 1 }],
  ["synthesis", "Final recommendation, with the first step."]
],
"bankdeposits": [
  ["structuring", "What does new money really cost, and what can the bank do with it?"],
  ["math", "What do the new ₹2,000 crore really cost, as a rate?", { q: "Real cost of the new money, in %", v: 9, tol: 0.05 }],
  ["analysis", "Compare it with what a loan leaves."],
  ["math", "Work out the real cost of the special deposit in the same way.", { q: "Real cost with the special deposit, in %", v: 7.8, tol: 0.1 }],
  ["math", "Interest plus the other cost, as a rate.", { q: "Real cost of the salary accounts, in %", v: 5.5, tol: 0.05 }],
  ["insight", "How fast does each way work, and how long does the money stay?"],
  ["synthesis", "Is 6.5% for everyone a good idea? Then your plan."]
],
"sweets": [
  ["structuring", "Money, speed, and what customers taste."],
  ["math", "How many shops does ₹6 crore buy, and what do they earn a year? Partners could open at most 30 shops a year.", { q: "Earned a year by 30 partner shops, in ₹ crore", v: 4.8, tol: 0 }],
  ["analysis", "What does this tell you?"],
  ["insight", "Take away the reason to sell old sweets."],
  ["analysis", "What does it mean for where the shops go?"],
  ["synthesis", "Own or partners? Then the order of steps, and the numbers."]
],
"tractors": [
  ["structuring", "The market is flat. Where else can a tractor maker earn money?"],
  ["math", "Compare the profit from both. How many more tractors would it take to earn ₹20 crore more?", { q: "More tractors needed a year for ₹20 crore", v: 8300, tol: 150 }],
  ["math", "How much do owners spend in a year in total, and how much of it goes to us?", { q: "Spent on parts a year by all owners, in ₹ crore", v: 456, tol: 2 }],
  ["insight", "What ends after two years, and who decides which part goes in?"],
  ["analysis", "How do you win the mechanics, and what does it cost?"],
  0,
  ["synthesis", "Where the profit is, how to get it, and the first step."]
],
"newspaper": [
  ["math", "Work out today, then let print shrink by 8% a year for five years.", { q: "Loss a year in five years, in ₹ crore", v: 8, tol: 0.6 }],
  ["structuring", "₹25 crore a year is a lot. List where it could come from."],
  ["math", "Which way brings more, once you count the advertising we lose?", { q: "Gain a year from the better way, in ₹ crore", v: 3.3, tol: 0.1 }],
  ["insight", "Who misses Kerala the most?"],
  ["math", "What would that bring in a year?", { q: "From readers abroad a year, in ₹ crore", v: 12, tol: 0 }],
  ["math", "Raise the price from ₹150 to ₹180, and 5% of the readers stop. What does it add in five years?", { q: "Gain a year from the higher print price, in ₹ crore", v: 8.9, tol: 0.3 }],
  ["synthesis", "Can it be done? Name the parts, their size, and the largest risk."]
],
"homeservices": [
  ["structuring", "Compare the two ways of growing. What decides which one is better?"],
  ["math", "Where does a new city stand after five years?", { q: "Loss from one city after five years, in ₹ crore", v: 3, tol: 0 }],
  ["math", "What does the biggest reason cost us in a year, if each of these customers would have ordered five more times?", { q: "Lost a year to direct calls, in ₹ crore", v: 27, tol: 0.3 }],
  ["math", "Count what we give away on today’s orders. Say half of those who leave would then stay.", { q: "Lost a year by the lower share, in ₹ crore", v: 27.3, tol: 0.5 }],
  ["insight", "When both sides save money by leaving, what can you give them that they lose when they leave?"],
  ["math", "Is it worth it?", { q: "Gain a year, in ₹ crore", v: 9.5, tol: 0.2 }],
  ["analysis", "Does your answer change what a new city is worth?"],
  ["synthesis", "Answer the question in the case, with the order of steps."]
],
"jeweller": [
  ["math", "Don’t forget who pays for the gold in the window.", { q: "Profit of a shop in a year, in ₹ crore", v: 0.4, tol: 0 }],
  ["structuring", "What would have to change so that growing makes sense?"],
  ["math", "How often does each kind sell out in a year?", { q: "Times a year that chains, rings and bangles sell out", v: 2.8, tol: 0.1 }],
  ["math", "What does each kind leave after interest?", { q: "Left from wedding sets after interest, in ₹ crore", v: 0.27, tol: 0.01 }],
  ["insight", "They’re right about brides. Do 20 shops all have to show everything?"],
  ["math", "How much money becomes free, and what does that do to profit?", { q: "Money freed in all 20 shops, in ₹ crore", v: 120, tol: 0 }],
  ["analysis", "What does a new shop need and earn under the new way?"],
  ["synthesis", "Ten shops or not? Give the order of steps."]
],
"cancercare": [
  ["clarifying", "“Twice as many patients” can mean several things. What do you want to know?"],
  ["structuring", "Before you build the same thing again, look at what’s inside those visits."],
  ["math", "Suppose they treat 16,000 patients and move what they can to small centres. How many visits stay in Chennai?", { q: "Visits a year in the main hospital, in lakh", v: 2.12, tol: 0.02 }],
  ["math", "Use the visits that move.", { q: "Day centres needed", v: 13, tol: 0.6 }],
  ["insight", "What does this change for a patient, and for the number of people cured?"],
  ["math", "Take it step by step.", { q: "More patients a year who finish the treatment", v: 1440, tol: 0 }],
  ["analysis", "Think about safety, doctors and the machines that stay in Chennai."],
  ["synthesis", "Second hospital or not? Then the numbers and the first step."]
],
"gamestudio": [
  ["math", "Where does the money come from?", { q: "Share of income from those who pay a lot, in %", v: 56, tol: 1 }],
  ["insight", "Who are these 1 lakh people, and what could change?"],
  ["structuring", "Think about size, chance, time and risk."],
  ["math", "Work out the first and the third in that way.", { q: "Expected loss of the second game, in ₹ crore", v: 10, tol: 0 }],
  ["math", "Each month as many come as leave. How many players do we have once it settles?", { q: "Players a month once it settles, in crore", v: 2.4, tol: 0.02 }],
  ["communication", "How would you tell them, and what can you offer?"],
  ["synthesis", "What first, what later, and how much of the ₹40 crore you’d use."]
]
});
