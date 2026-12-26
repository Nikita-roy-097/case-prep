// CaseKraft written cases: pricing. Original examples written for this site, in the style of consulting-club casebooks.
// None of the text comes from a casebook, and the companies are made up. mocks.js has the title, level and length of each case.
// flow lines: ["i", text] interviewer, ["c", text] a strong answer, ["n", text] coach’s note; a third item names an exhibit shown after the line.
// Below the cases: what to ask the student at each turn, in order: [skill, instruction, check?]. 0 marks a turn that needs no answer.
// check: { q: what to enter, v: the answer, tol: how far off is still right } or { q, v, lo, hi } for an open estimate.
window.CK_PLAY([

{
  id: "bus",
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
  id: "museum",
  prompt: "Your client is a palace museum in Mysuru. Every adult pays ₹100, and the price hasn’t changed for eight years. The roof has to be repaired, which costs ₹3 crore a year for the next three years. How should the museum set its ticket prices?",
  exhibits: {
    e1: { title: "Exhibit 1: Tickets in a year", head: ["Visitors", "Number", "Price", "Income"], rows: [["Adults from India", "5 lakh", "₹100", "₹5 crore"], ["Adults from abroad", "80,000", "₹100", "₹0.8 crore"], ["School children", "1 lakh", "₹20", "₹0.2 crore"]] },
    e2: { title: "Exhibit 2: Share of visitors who would still come", head: ["Price", "From India", "From abroad"], rows: [["₹150", "90%", "100%"], ["₹200", "70%", "100%"], ["₹500", "15%", "95%"], ["₹800", "5%", "80%"], ["₹1,000", "2%", "55%"]] }
  },
  flow: [
    ["i", "Where would you start?"],
    ["c", "With the goal. A shop would look for the price that earns the most. A museum also wants people to see the palace, above all families and children from the region. So I’d ask: do you want as much money as possible, or ₹3 crore more a year with as many visitors as possible?"],
    ["i", "The second one. We need ₹3 crore more, and we’d hate to see empty rooms."],
    ["c", "Then I’d look at the visitors in groups, because they won’t all react the same way. For each group I’d ask how many come, what else they pay for on such a day, and how many would stay away at a higher price. Someone who has flown to India for two weeks hardly notices ₹400 more. A family of five from the next town does."],
    ["i", "Here are the groups, and what we learned when we asked them.", "e1"],
    ["c", "Thank you. The visitors from abroad are only 80,000, but I’d expect them to accept a much higher price. May I see how each group reacts?"],
    ["i", "Here it is.", "e2"],
    ["c", "₹500: 95% of 80,000 is 76,000 visitors, so ₹3.8 crore.\n₹800: 64,000 visitors, so ₹5.12 crore.\n₹1,000: 44,000 visitors, so ₹4.4 crore.\n\n₹800 is best. Today this group brings ₹0.8 crore, so that’s ₹4.32 crore more a year. This one change pays for the roof, and nobody from India pays a rupee more."],
    ["n", "The candidate went back to the goal of ₹3 crore and noticed that one group is enough. That is worth more than a perfect price for everyone."],
    ["i", "Should Indian visitors pay more as well?"],
    ["c", "At ₹150, 4.5 lakh come, so ₹6.75 crore. At ₹200, 3.5 lakh come, so ₹7 crore.\n\n₹200 earns just ₹25 lakh more than ₹150 and keeps another 1 lakh people out. So if we raise this price at all, then to ₹150. But we don’t need to. I’d leave it at ₹100 for now."],
    ["i", "Some will say it’s unfair that visitors from abroad pay eight times as much. What do you answer?"],
    ["c", "I’d say two things. People in India already pay for this palace with their taxes, and visitors from abroad don’t. And I’d give them something for it: a good audio guide in their language and a separate line at the entrance. Many monuments in India charge visitors from abroad more, so it won’t surprise anyone."],
    ["i", "Please sum up."],
    ["c", "Raise the ticket for visitors from abroad to ₹800 and include an audio guide. That brings about ₹4.3 crore more a year, which is more than the ₹3 crore for the roof. Keep ₹100 for adults from India and ₹20 for school children, so the rooms stay full.\n\nAfter six months, check whether visitors from abroad still come as we expect. If fewer than 60% of them do, go down to ₹500, which still brings ₹3 crore more."]
  ],
  takeaways: [
    "Ask for the goal before you look for a price. The highest income isn’t always the aim.",
    "Split customers by what they’re able and willing to pay.",
    "If one group can carry the whole amount, leave the others alone.",
    "Explain a price difference with a reason, and give something in return."
  ]
},

{
  id: "cakes",
  prompt: "Your friend bakes birthday cakes at home in Kochi and sells them for ₹800. She works all week, turns people away, and still feels she earns nothing. What should she charge?",
  exhibits: {
    e1: { title: "Exhibit 1: One cake", head: ["Item", "Amount"], rows: [["Price", "₹800"], ["Ingredients and box", "₹350"], ["Delivery", "₹50"], ["Her time", "3 hours"]], note: "She can bake 8 cakes a week. About 12 people ask each week." },
    e2: { title: "Exhibit 2: How many of 12 people would buy at each price", head: ["Price", "People"], rows: [["₹800", "12"], ["₹1,000", "10"], ["₹1,200", "9"], ["₹1,500", "5"], ["₹2,000", "2"]] }
  },
  flow: [
    ["c", "Three questions. What does one cake cost her, in money and in hours? How many can she bake, and how many people ask? And what else can people buy in town for a birthday?"],
    ["i", "Here’s one cake. A plain cake in a shop costs ₹700. A studio that makes special designs asks ₹2,200.", "e1"],
    ["c", "₹800 − ₹350 − ₹50 leaves ₹400 a cake. For three hours of work, that’s ₹133 an hour. With 8 cakes she earns ₹3,200 for 24 hours of work a week. So she’s right, it’s very little.\n\nAnd one thing stands out: 12 people ask and she can only bake 8. When you turn people away every week, your price is too low."],
    ["i", "She asked those 12 people what they’d pay.", "e2"],
    ["c", "She can’t bake more than 8, so at the lower prices it’s always 8.\n\n₹800: 8 × ₹400 = ₹3,200.\n₹1,000: 8 × ₹600 = ₹4,800.\n₹1,200: 8 × ₹800 = ₹6,400.\n₹1,500: 5 × ₹1,100 = ₹5,500.\n₹2,000: 2 × ₹1,600 = ₹3,200.\n\n₹1,200 is best. She bakes the same 8 cakes and earns twice as much, ₹267 an hour."],
    ["n", "The trick is to remember the limit of 8 cakes. Without it, the lower prices look better than they are."],
    ["i", "She’s afraid that customers will be angry when the price goes up by half."],
    ["c", "I’d tell her: nine out of twelve said they’d still buy, and you can only serve eight. You lose only people you’d have turned away anyway.\n\nAnd she can make it easy for them. Keep ₹800 for anyone who has already ordered. Tell the others a month before. And offer a small, simple cake for ₹700, so nobody leaves empty-handed. If that one takes only an hour, it’s even good business for her."],
    ["i", "What would you advise her in the end?"],
    ["c", "Charge ₹1,200. You’ll bake as many cakes as today and earn ₹6,400 a week instead of ₹3,200. The price sits well between the shop at ₹700 and the studio at ₹2,200, because your cakes are special but not works of art.\n\nThen watch how many people you turn away. If it’s still two or three each week in three months, go up again by ₹100. If you have free days, stay where you are."]
  ],
  takeaways: [
    "Turning customers away is a sign that the price is too low.",
    "Count your own hours. A business can look busy and pay almost nothing.",
    "When you can only make a fixed number, find the price at which that number just sells.",
    "Give existing customers notice, and offer a simpler product to those who can’t pay more."
  ]
},

{
  id: "parking",
  prompt: "Your client owns a shopping mall in Gurugram. Parking is free, and on weekdays the car park is full from eleven to six. Shops complain that customers drive away. Should the mall charge for parking, and how much?",
  exhibits: {
    e1: { title: "Exhibit 1: The 800 spaces on a weekday", head: ["Who parks", "Cars at noon", "Hours they stay", "Spent in the mall"], rows: [["Shoppers", "500", "2.5", "₹1,800"], ["People who work in the offices next door", "300", "9", "almost nothing"]], note: "The mall receives 10% of what the shops sell as rent. A space can serve three shoppers one after the other in a day." },
    e2: { title: "Exhibit 2: Three ways to charge", head: ["Way", "A shopper who stays 2.5 hours pays", "An office worker who stays 9 hours pays"], rows: [["₹50 for each hour", "₹150", "₹450"], ["₹200 for each visit", "₹200", "₹200"], ["3 hours free, then ₹100 an hour", "₹0", "₹600"]] }
  },
  flow: [
    ["c", "Before I talk about a price, what should it achieve? The mall could want income from parking, or it could want space for people who shop. Those lead to different prices. And do we know who is parking there now?"],
    ["i", "Space for shoppers. This is who we found when we counted.", "e1"],
    ["c", "An office worker takes a space all day and spends nothing. The same space could serve three shoppers who spend ₹1,800 each, so ₹5,400 of sales. The mall gets 10% of that, ₹540 a day for each space.\n\nFor 300 spaces, that’s ₹1.62 lakh a day. With 22 weekdays, it’s about ₹36 lakh a month, if all those spaces filled up with shoppers."],
    ["n", "The candidate priced the space by what it could earn with a shopper. That is a much bigger number than any parking fee."],
    ["i", "Would they all fill up?"],
    ["c", "Probably not on every weekday. We know that some shoppers drive away, but not how many. If only half of the spaces fill, it’s still ₹18 lakh a month. I’d have someone count the cars that turn round at the entrance for a week."],
    ["i", "Fine. Here are three ways to charge. Which one do you like?", "e2"],
    ["c", "The third one. A shopper pays nothing, because three hours are enough for most visits. Someone who stays all day pays ₹600 and will look for another place to park.\n\n₹50 an hour also scares shoppers, who can go to a mall with free parking. And ₹200 a visit is the worst: a shopper pays the same as someone who stays nine hours, so it hits the people we want."],
    ["i", "With the third way, the mall may earn almost nothing from parking."],
    ["c", "No, that would be a sign that it works. We don’t want the fee, we want the space. If the office workers leave, nobody pays ₹600, and we earn through the rent from the shops instead.\n\nI’d think of two exceptions, though. A film with dinner takes longer than three hours, so a cinema ticket should give two more free hours. And people who work in the shops need a place too, so I’d give them the top floor."],
    ["i", "Please give the owner your recommendation."],
    ["c", "Yes, charge, but only people who stay long. Make the first three hours free, and ask ₹100 for each hour after that. Three in eight spaces are taken by people who work next door and don’t shop. Giving those spaces to shoppers could bring up to ₹36 lakh of rent a month.\n\nBefore you start, offer the offices a monthly pass for a part of the top floor that’s never full on weekdays before noon, so you don’t make enemies next door. Then count cars for a month, and check whether the shops sell more."]
  ],
  takeaways: [
    "Decide what a price should achieve before you decide how high it is.",
    "A good price can be one that hardly anyone pays.",
    "Value a scarce space by what the best user would bring.",
    "Check each price against every group. Who does it hit?"
  ]
},

{
  id: "examapp",
  prompt: "Your client has an app that helps students prepare for government exams. It costs ₹500 a month, and students can stop at any time. The founder wants to add a yearly plan for ₹3,000, because “half price for a year sells itself”. Is she right?",
  exhibits: {
    e1: { title: "Exhibit 1: How long students stay", head: ["Students", "Out of 100", "Months they stay"], rows: [["Those who try it", "60", "2"], ["Serious ones", "40", "8"]] }
  },
  flow: [
    ["i", "This is how students use the app today. What does an average student pay?", "e1"],
    ["c", "Those who try it pay 2 × ₹500 = ₹1,000. The serious ones pay 8 × ₹500 = ₹4,000. Out of 100 students, that’s 60 × ₹1,000 plus 40 × ₹4,000, which is ₹2,20,000. So ₹2,200 for an average student."],
    ["i", "Who would take the yearly plan at ₹3,000?"],
    ["c", "Mostly the serious ones. They stay for 8 months and pay ₹4,000 today, so ₹3,000 saves them ₹1,000. All of them would switch, and we’d lose money on each.\n\nFrom the other group, a few would take it because they believe they’ll study for a year. Those are the ones who bring us more: ₹3,000 instead of ₹1,000. So the plan pays only if enough of them switch."],
    ["n", "A discount is always taken first by the people who would have paid the full price. Good candidates see that before doing any sums."],
    ["i", "Say all 40 serious students switch, and 10 of the other 60."],
    ["c", "50 students pay ₹3,000, so ₹1,50,000. The other 50 pay ₹1,000, so ₹50,000. Together ₹2,00,000, or ₹2,000 for an average student. That’s ₹200 less than today.\n\nWith 50,000 new students a year, the founder would lose ₹1 crore a year on a plan that looks like a success, because half of all students would take it."],
    ["i", "She says: “But then I get the money at the start.”"],
    ["c", "She has a point. Money at the start is worth something, and students who have paid for a year don’t leave when they have a bad week. But that isn’t worth ₹1,000 for each serious student.\n\nThe answer is in the price. For the serious ones, the plan has to cost about what they pay today. At ₹3,800 they still save ₹200 and have peace of mind."],
    ["i", "And with ₹3,800, say 4 of the other 60 take it."],
    ["c", "44 students pay ₹3,800, which is ₹1,67,200. The other 56 pay ₹1,000, so ₹56,000. Together ₹2,23,200, or ₹2,232 for an average student. That’s slightly more than today, and most of it comes in on the first day."],
    ["i", "So what do you tell the founder?"],
    ["c", "A yearly plan is a good idea, but not at ₹3,000. Your best students would take it and pay ₹1,000 less than they do now. You’d lose about ₹200 for each new student.\n\nOffer it for ₹3,800. Don’t sell it as “half price” but as “ready for the exam”: the same price until exam day, with ten mock exams that monthly users don’t get. Test both prices for a month with new students only, and look at the average paid per student, not at how many take the yearly plan."]
  ],
  takeaways: [
    "Ask who would take an offer. Often it’s the people who would have paid more.",
    "Compare the average paid per customer before and after, not the number who sign up.",
    "Set a yearly price close to what loyal customers already pay in total.",
    "Add something to a plan rather than cutting its price."
  ]
},

{
  id: "cgm",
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
  id: "lifts",
  prompt: "Your client builds lifts and looks after them. It earns little on a new lift. The money is in the yearly service contract, which costs ₹60,000. Half of the buildings now choose a local mechanic for ₹36,000 instead. The head of service wants to cut the price to ₹48,000. Good idea?",
  exhibits: {
    e1: { title: "Exhibit 1: Service contracts for our 10,000 lifts", head: ["Item", "Today", "With the lower price"], rows: [["Price a year", "₹60,000", "₹48,000"], ["Our cost a year", "₹24,000", "₹24,000"], ["Buildings that choose us", "50%", "70%"]] },
    e2: { title: "Exhibit 2: Who stays with us today", head: ["Buildings", "Lifts", "With us", "What they say matters"], rows: [["Hospitals, hotels and offices", "3,000", "2,700", "The lift must never stand still"], ["Blocks of flats", "7,000", "2,300", "The price"]] }
  },
  flow: [
    ["c", "First I’d test the idea as it is: do the buildings we win back make up for the lower price that everyone pays?\n\nThen I’d look behind the average. A hospital and a small block of flats need very different things from a lift. So I’d ask who leaves us, why they leave, and what the local mechanic does and doesn’t offer. Maybe we don’t need one lower price but two different contracts."],
    ["i", "Let’s test it.", "e1"],
    ["c", "Today 5,000 lifts leave ₹36,000 each, so ₹18 crore a year. At ₹48,000 each lift leaves ₹24,000. With 7,000 lifts, that’s ₹16.8 crore.\n\nSo we’d look after 2,000 more lifts and earn ₹1.2 crore less. To break even, we’d need 75% of the buildings, not 70%. The idea doesn’t work for everyone at once."],
    ["i", "Now look behind the average, as you said.", "e2"],
    ["c", "Nine in ten hospitals, hotels and offices stay with us. They’d get a cheaper price although they aren’t asking for one. Of the blocks of flats, only one in three stays. So we don’t have one problem with price. We have a product that fits hospitals and that we also try to sell to people in small blocks."],
    ["n", "Two groups with 90% and 33% hide behind an average of 50%. The average described nobody."],
    ["i", "What would you offer the blocks of flats?"],
    ["c", "A basic contract. A lift in a small block makes a fraction of the trips a hospital lift makes, so it needs six visits a year and not twelve. Repairs could happen on working days within 24 hours, not at night. The safety check stays exactly the same, because on safety there’s no basic version.\n\nThat lowers our cost to about ₹16,000, and we could ask for ₹40,000. That’s a bit more than the local mechanic, but with our parts and our name."],
    ["i", "Suppose 60% of the blocks of flats would then choose us, including all who are with us today."],
    ["c", "60% of 7,000 is 4,200 lifts. Each leaves ₹40,000 − ₹16,000 = ₹24,000, so ₹10.08 crore a year. Today the blocks bring 2,300 × ₹36,000 = ₹8.28 crore. So we earn ₹1.8 crore more, although all 2,300 pay less than before."],
    ["i", "What stops a hotel from taking the basic contract as well?"],
    ["c", "The repair time. A hotel can’t tell its guests to take the stairs until tomorrow. So the basic contract must clearly say: working days only, within 24 hours.\n\nAnd I’d go the other way for hospitals and hotels too. Some would pay more for a promise that we arrive within an hour, with sensors that warn us before the lift stops. If half of our 2,700 lifts took that for ₹15,000 more, and it costs us ₹5,000, that’s another ₹1.35 crore a year."],
    ["i", "Your advice to the head of service?"],
    ["c", "Don’t cut the price for everyone. You’d win 2,000 lifts and lose ₹1.2 crore a year, mostly by giving a discount to hospitals and hotels that never asked for one.\n\nOffer two contracts instead. A basic one for ₹40,000 for blocks of flats, with fewer visits and repairs on working days, brings ₹1.8 crore more. And a plus contract for hospitals and hotels, with help within an hour, could add about ₹1.35 crore. Start with the blocks that left us in the past year, because we know their lifts and have their phone numbers."]
  ],
  takeaways: [
    "Work out how many customers a price cut must bring just to stand still.",
    "Look behind an average. Two very different groups often hide there.",
    "Take out what a customer doesn’t need before you cut the price of what they do.",
    "Give the cheaper version a limit that your best customers won’t accept."
  ]
},

{
  id: "seeds",
  prompt: "Your client has developed a rice seed that survives three weeks without rain. A bag of normal seed for one acre costs farmers ₹800. What should a bag of the new seed cost?",
  exhibits: {
    e1: { title: "Exhibit 1: What the new seed changes on an acre", head: ["Item", "Land that depends on rain", "Land with irrigation"], rows: [["Extra income in a dry year", "₹9,000", "₹1,800"], ["Extra income in a normal year", "₹0", "₹0"], ["Dry years", "1 in 3", "1 in 3"], ["Acres in our states", "10 lakh", "20 lakh"]], note: "A bag costs us ₹300 to make." }
  },
  flow: [
    ["i", "How would you go about it?"],
    ["c", "There are three ways to look at a price. What it costs us, which is the least we can ask. What others charge, here ₹800 for normal seed. And what it’s worth to the farmer, which is the most they’d pay.\n\nThe new seed does something normal seed can’t, so I’d begin with what it’s worth to the farmer. That depends on how often it’s dry and on whether they can water the field."],
    ["i", "Here’s what we know.", "e1"],
    ["c", "One year in three is dry. On land that depends on rain, that’s ₹9,000 ÷ 3 = ₹3,000 more in an average year. With irrigation it’s ₹1,800 ÷ 3 = ₹600, because the farmer can pump water and only saves part of the cost.\n\nSo the same bag is worth five times as much to one farmer as to another."],
    ["i", "Farmers tell us they want to keep two thirds of what they gain, since they carry the risk."],
    ["c", "Then we can add one third of the gain to the ₹800 they pay today. On land that depends on rain, that’s ₹800 + ₹1,000 = ₹1,800. With irrigation, it’s ₹800 + ₹200 = ₹1,000."],
    ["i", "At those prices, about 40% of the farmers in each group would buy. If you could set only one price, which one?"],
    ["c", "At ₹1,800 only farmers who depend on rain buy: 40% of 10 lakh acres is 4 lakh bags. Each leaves ₹1,500, so ₹60 crore.\n\nAt ₹1,000 both groups buy: 40% of 30 lakh acres is 12 lakh bags. Each leaves ₹700, so ₹84 crore.\n\nWith a single price, ₹1,000 is better. With two prices it would be ₹60 crore plus 8 lakh × ₹700, which is ₹56 crore, so ₹116 crore."],
    ["n", "Working out the value of two prices tells you how much effort it’s worth to find a way to charge them. Here it’s ₹32 crore."],
    ["i", "But a farmer can buy the cheap bag and sell it to a neighbour. How could you charge two prices?"],
    ["c", "The bag can’t cost two prices, because it’s the same bag. But the payment can depend on the weather. Everyone pays ₹1,000 for the bag. In districts without irrigation, farmers can choose a plan where they pay nothing extra in a normal year, and ₹2,400 more after a dry year in which the crop survived. On average, that’s ₹800 a year, so ₹1,800 in total."],
    ["i", "Why would a farmer agree to pay ₹2,400?"],
    ["c", "Because they pay only when it has worked. In a normal year they pay nothing extra, so they never feel they’ve paid for nothing. In a dry year they gain ₹9,000 and pay ₹2,400 of it, while the neighbour’s field is brown.\n\nIt also solves our biggest problem. Farmers don’t believe a new seed, and they shouldn’t have to. But they’d believe a company that gets paid only if it’s right. The nearest weather station can decide what counts as a dry year, so nobody can argue about it."],
    ["i", "Please give your recommendation."],
    ["c", "Sell the bag for ₹1,000. It’s just ₹200 more than normal seed, so farmers will try it, and it brings about ₹84 crore at the start.\n\nIn districts that depend on rain, offer the second part: ₹2,400 after a dry year, and only if the crop survived. That lifts us towards ₹116 crore. Before that, plant the seed on a corner of a well-known farmer’s field in 200 villages, because people buy seed they have seen. The main risk is a dry year in which many can’t or won’t pay, so I’d collect the money through the traders who buy the rice."]
  ],
  takeaways: [
    "Look at cost, competitors and value. For something new, value leads.",
    "Something that helps only in bad years has to be valued with how often they come.",
    "If you can’t have two prices for one product, let the payment depend on the result.",
    "“Pay when it works” also helps with customers who don’t believe you yet."
  ]
},

{
  id: "sachet",
  prompt: "Your client sells washing powder in a pack of 100 grams for ₹10, mostly in small shops. It sells 10 crore packs a month. The ingredients have just become 16% more expensive. What should it do about the price?",
  exhibits: {
    e1: { title: "Exhibit 1: One pack (₹)", head: ["Item", "Before", "Now"], rows: [["Price in the shop", "10.00", "10.00"], ["What we get", "7.60", "7.60"], ["Ingredients for 100 g", "5.00", "5.80"], ["Pack, factory and transport", "1.40", "1.40"]] },
    e2: { title: "Exhibit 2: What happened in a test in three districts", head: ["Change", "Packs sold"], rows: [["Same pack for ₹12", "40% fewer"], ["88 grams for ₹10", "5% fewer"]], note: "At ₹12, we get ₹9.12 a pack." }
  },
  flow: [
    ["c", "Before I look at numbers, who buys the ₹10 pack? If it’s people who live on a daily wage and buy what they need for the week, then ₹10 isn’t just a price. It’s one coin. I’d also like to know whether rivals have the same problem with costs, and what they’ve done so far."],
    ["i", "That’s who buys it. Rivals buy the same ingredients, and nobody has moved yet. Here’s one pack.", "e1"],
    ["c", "Before, a pack left ₹7.60 − ₹5 − ₹1.40 = ₹1.20. Now it leaves ₹0.40. With 10 crore packs, we go from ₹12 crore to ₹4 crore a month.\n\nSo ingredients went up by 16%, and two thirds of our profit is gone. Doing nothing isn’t an option for long."],
    ["i", "What could you do?"],
    ["c", "I see four. Raise the price, to ₹12 for example. Keep ₹10 and put less in the pack. Lower our own costs, with a thinner pack or a different recipe. Or move people to a bigger pack, where wrapping and transport cost less per gram.\n\nThe first two work at once. The other two take months. So I’d compare the first two now and start on the others at the same time."],
    ["i", "Here’s what happened when we tested the first two.", "e2"],
    ["c", "₹12: we get ₹9.12, and after ₹5.80 and ₹1.40 that leaves ₹1.92. With 6 crore packs, it’s ₹11.5 crore.\n\n88 grams for ₹10: the ingredients cost 88% of ₹5.80, so ₹5.10. That leaves ₹1.10 a pack. With 9.5 crore packs, it’s about ₹10.4 crore.\n\nSo ₹12 earns about ₹1 crore more."],
    ["n", "The numbers point to ₹12, but only just. That is the moment to ask what the numbers leave out."],
    ["i", "So we go for ₹12?"],
    ["c", "I wouldn’t. For ₹1 crore more a month, we’d hand 4 crore packs a month to our rivals. Someone who has washed with another powder for three months may never come back.\n\nAnd why does ₹2 make such a difference? Because people pay with a ₹10 coin or note, and a small shop has no change. The coin decides, not the price per gram. So I’d keep ₹10 and take grams out."],
    ["i", "The sales head says: “Good, and nobody will notice the 88 grams.” What do you say?"],
    ["c", "I’d say: people will notice. They use the same spoon every day, and the pack will be empty a day earlier. The weight has to be printed on the pack anyway. So let’s say it ourselves: “Costs have gone up. Still ₹10, now 88 grams.” Being caught hiding it costs more than saying it. And let’s tell the shopkeepers first, because they’re the ones who get asked."],
    ["i", "And in the longer run?"],
    ["c", "Yes, families who buy two or three packs at a time. For them, I’d bring a ₹20 pack with 190 grams. That’s a bit more powder than two small packs, and it pays with one note. We get ₹15.20. The powder costs about ₹11, and pack and transport about ₹1.80, so ₹2.40 is left. Each family that switches from two small packs leaves us ₹0.20 more, and has a reason to stay."],
    ["i", "Please sum up."],
    ["c", "Keep ₹10 and reduce the pack to 88 grams, and say so openly. That brings profit back to about ₹10.4 crore a month, from ₹4 crore if we do nothing. ₹12 would earn a little more today, but we’d lose four in ten buyers to rivals, because the pack is bought with a ₹10 coin.\n\nNext, launch a ₹20 pack with 190 grams, and look for savings in wrapping and transport. If ingredients rise again, don’t cut the weight a second time. At some point the pack is too small to be useful, and then it’s time for a new price for everyone."]
  ],
  takeaways: [
    "Some prices are tied to a coin or a note. Going above them costs far more than you expect.",
    "A small rise in cost can take away most of a thin profit.",
    "When two choices are close, think about the customers you’d lose.",
    "If you change what people get for their money, tell them yourself."
  ]
},

{
  id: "courts",
  prompt: "Your client owns a badminton hall with 8 courts in Hyderabad. A court costs ₹500 an hour at any time. From five to ten in the evening it’s full and people are turned away. At noon it’s nearly empty. How should the prices change?",
  exhibits: {
    e1: { title: "Exhibit 1: A normal weekday", head: ["Time", "Hours open", "Courts in use"], rows: [["Morning, 6 to 9", "3", "75%"], ["Day, 9 to 5", "8", "25%"], ["Evening, 5 to 10", "5", "100%"]] },
    e2: { title: "Exhibit 2: Courts in use in a two-week test", head: ["Time", "Price", "Courts in use"], rows: [["Evening", "₹750", "95%"], ["Evening", "₹1,000", "70%"], ["Day", "₹300", "45%"], ["Day", "₹200", "60%"]] }
  },
  flow: [
    ["i", "Here’s a normal day. What does the hall take in?", "e1"],
    ["c", "Morning: 8 courts × 3 hours × 75% = 18 court hours.\nDay: 8 × 8 × 25% = 16.\nEvening: 8 × 5 × 100% = 40.\n\nThat’s 74 court hours at ₹500, so ₹37,000 a day. More than half of it comes from the evening, in less than a third of the time."],
    ["i", "And what does that tell you about the price?"],
    ["c", "Both. In the evening it’s too low: people would pay more, and we turn them away. During the day it may be too high for the few who have time. One price treats seven in the evening and noon as the same product, but for someone with a job they aren’t.\n\nSo I’d test a higher price in the evening and a lower one during the day, and leave the morning alone because it works."],
    ["i", "They ran such a test. What’s the best price for each time?", "e2"],
    ["c", "Evening has 40 court hours. At ₹750, 38 are used, so ₹28,500. At ₹1,000, 28 are used, so ₹28,000. Today it’s ₹20,000. ₹750 is best, and the hall still feels full.\n\nDay has 64 court hours. At ₹300, 28.8 are used, so ₹8,640. At ₹200, 38.4, so ₹7,680. Today it’s ₹8,000.\n\nWith the morning at ₹9,000, the new total is ₹46,140 a day, so ₹9,140 more. That’s about ₹2.7 lakh a month."],
    ["n", "Look at where the gain comes from: ₹8,500 from the evening and ₹640 from the day. Saying that out loud leads straight to the next idea."],
    ["i", "So lowering the daytime price hardly helps?"],
    ["c", "Hardly: ₹640 a day. At noon the price isn’t the problem. People are at work. A cheaper court doesn’t give them time.\n\nSo I’d look for people who do have time: schools, retired players, coaches. If two schools rent 4 courts for 3 hours on weekdays at ₹250, that’s 12 court hours and ₹3,000 a day. That’s almost five times what the lower price brings."],
    ["i", "Some players have come every Tuesday at seven for years. They’ll be furious about ₹750."],
    ["c", "I’d talk to them before the sign goes up. They want to be sure of their court, more than they want a low price. So I’d offer a fixed court for the season at ₹600 an hour, paid each month. They keep their Tuesday and pay less than others, and we know that the court is paid for even when it rains.\n\nI’d limit that to about a third of the evening courts. Otherwise the best hours are all gone at the lower price."],
    ["i", "Please conclude."],
    ["c", "Charge by the hour of the day. ₹750 in the evening, ₹500 in the morning as today, and ₹300 during the day. That brings about ₹2.7 lakh more a month, almost all of it from the evening.\n\nGive regular players a fixed court for ₹600, for up to a third of the courts. For the empty hours, call schools and coaches, because a lower price alone won’t fill them. Watch how many evening courts are booked a day before. If it falls below 90%, ₹750 is too much."]
  ],
  takeaways: [
    "If customers want the same thing at different times, the hour is part of the product.",
    "Income per price step tells you more than the number of customers.",
    "A lower price doesn’t help people who have no time. Look for other people.",
    "Talk to loyal customers before the change, and offer them what they value most."
  ]
},

{
  id: "streaming",
  prompt: "Your client is a streaming service in India with 2 crore subscribers, who each pay ₹150 a month. It is considering a cheaper plan that shows adverts. Should it launch one, and at what price?",
  exhibits: {
    e1: { title: "Exhibit 1: What research expects at each price", head: ["Ad plan, a month", "New subscribers", "Today’s subscribers who switch to it"], rows: [["₹50", "80 lakh", "45%"], ["₹70", "60 lakh", "25%"], ["₹100", "30 lakh", "8%"]] }
  },
  flow: [
    ["i", "What is the main tension in this decision?"],
    ["c", "New money against lost money. A cheaper plan brings in people who won’t pay ₹150, and each of them adds a small fee plus advertising revenue. But some of today’s subscribers will move down to it, and each of those earns us less than before. The plan is worth launching only if the new viewers add more than the switchers take away.\n\nSo I’d want four numbers at each price: new subscribers, the share who switch, advertising revenue per viewer, and the cost of serving one more viewer. Beyond that, I’d think about the brand and what rivals charge."],
    ["i", "Advertisers pay about ₹30 a month for each viewer on the ad plan, and serving any subscriber costs about ₹20 a month. If the ad plan costs ₹70, what does a new subscriber add, and what does a switcher cost us?"],
    ["c", "A new subscriber pays ₹70, brings ₹30 from adverts and costs ₹20 to serve, so adds ₹80 a month.\n\nA switcher used to pay ₹150. Now they bring ₹70 + ₹30 = ₹100. It costs the same to serve them either way, so we lose ₹50 a month on each one."],
    ["n", "The cost to serve cancels out for a switcher, because we pay it on either plan. Leaving it out, and saying why, is a sign of clear thinking."],
    ["i", "Research gives us this. Which price would you choose?", "e1"],
    ["c", "We have 2 crore subscribers, so the switchers are 90 lakh, 50 lakh and 16 lakh.\n\nAt ₹50: 80 lakh × ₹60 = ₹48 crore gained, and 90 lakh × ₹70 = ₹63 crore lost. Net: minus ₹15 crore a month.\nAt ₹70: 60 lakh × ₹80 = ₹48 crore gained, and 50 lakh × ₹50 = ₹25 crore lost. Net: plus ₹23 crore.\nAt ₹100: 30 lakh × ₹110 = ₹33 crore gained, and 16 lakh × ₹20, about ₹3 crore, lost. Net: plus ₹30 crore.\n\nOn these numbers ₹100 earns the most. And ₹50 loses money, even though it brings in the most new subscribers."],
    ["i", "The head of advertising disagrees. She says ₹70 is better, because advertisers pay for scale. How would you test that?"],
    ["c", "She has a point. At ₹70 the ad plan has 110 lakh viewers, 60 new and 50 switched. At ₹100 it has only 46 lakh. A bigger audience can charge advertisers more.\n\nSo I’d ask what would have to be true. If advertising rises from ₹30 to ₹40 a viewer at the ₹70 price, a new subscriber adds ₹90 and a switcher costs us ₹40. That is ₹54 crore minus ₹20 crore, so ₹34 crore a month, which beats ₹30 crore. The tipping point is about ₹36 a viewer. I’d ask a few large advertisers what they would pay for each audience size before choosing."],
    ["n", "When someone senior disagrees, don’t defend your number. Find the condition under which they are right, then go and check it."],
    ["i", "How would you stop your best subscribers from switching down?"],
    ["c", "Make the difference matter to the people who would pay for it. Keep the best picture quality, downloads and several screens on the full plan, and limit the ad plan to one screen. Offer it first to people who have left or never joined, not on the home page of paying subscribers. And reward yearly subscribers for staying, since they are the most valuable."],
    ["i", "So what do you tell the CEO?"],
    ["c", "Launch the ad plan, but not at ₹50. At that price so many subscribers switch that we lose about ₹15 crore a month. At ₹100 we gain about ₹30 crore, and at ₹70 about ₹23 crore, or more if a bigger audience lifts advertising above ₹36 a viewer. I’d launch at ₹100 in two states for three months and test ₹70 in two others, with fewer features than the full plan. Then decide on the switching rate we actually see, and on what advertisers bid. Switching is the main risk, so that is the number to watch every week."]
  ],
  takeaways: [
    "With a cheaper version, count two groups: who comes in, and who moves down.",
    "The price that wins the most customers can be the one that loses money.",
    "Use “what would have to be true?” to settle a disagreement with numbers.",
    "Keep real differences between the plans, so that switching down costs the customer something."
  ]
},

{
  id: "raredrug",
  prompt: "Your client has a new treatment for a rare blood disease. It’s given once. Today a patient in Britain costs the health service £100,000 a year for the rest of their life. What should the treatment cost?",
  exhibits: {
    e1: { title: "Exhibit 1: One patient", head: ["Item", "Number"], rows: [["Care today", "£100,000 a year"], ["Care if the treatment works", "£10,000 a year"], ["The treatment works for", "8 in 10 patients"], ["Years a patient still lives, on average", "30"], ["Longest time patients have been followed so far", "5 years"]] },
    e2: { title: "Exhibit 2: The whole country", head: ["Item", "Number"], rows: [["Patients today", "600"], ["New patients a year", "30"], ["Patients the hospitals can treat a year", "120"], ["Our cost to make one treatment", "£150,000"]] }
  },
  flow: [
    ["i", "Where do you start with a price for something that has never existed?"],
    ["c", "There’s no price to copy, so I’d build it from three sides. What’s it worth to the health service, which pays? That’s the most we can ask. What does it cost us to make? That’s the least. And what happens when many patients come at once, because a price that breaks the budget won’t be accepted even if it’s fair?\n\nI’d also ask how sure we are that it lasts. That will be the health service’s first question."],
    ["i", "Good. Here’s one patient.", "e1"],
    ["c", "If it works, the health service saves £90,000 a year. It works for 8 in 10, so on average £72,000 a year for each patient treated. Over 30 years, that’s £2.16 million.\n\nBut a pound saved in 25 years is worth less to them than a pound today, and we’ve only followed patients for 5 years. After 5 years, we’ve proved savings of £360,000. The truth is somewhere between those two."],
    ["i", "The health service counts 30 years of savings as if they were 18 years of today’s money. What’s the most they should pay?"],
    ["c", "18 × £72,000 is about £1.3 million. At that price they gain nothing, so it’s the ceiling, not the price. I’d leave them a clear gain, about 30%, and start from £900,000."],
    ["n", "The candidate called £1.3 million a ceiling and left something for the buyer. A price that takes all of the value gives nobody a reason to say yes."],
    ["i", "Say £900,000. Look at the whole country. What does our business look like over time?", "e2"],
    ["c", "Each treatment leaves £900,000 − £150,000 = £750,000. Hospitals can treat 120 patients a year, so we earn £90 million a year at first.\n\nBut 600 patients are waiting and just 30 are added each year. If 120 are treated, the line gets shorter by 90 a year, so it’s gone after about seven years. After that it’s 30 patients a year, and £22.5 million.\n\nThat’s special about a cure. It uses up its own market. So I’d rent production for the first years and not build a large factory."],
    ["i", "The health service says: “You’ve followed patients for five years, and you want to be paid for thirty.” What do you offer?"],
    ["c", "We should, because we know the treatment best. I’d split the price into five yearly payments, and each one is due only if the patient is still well. If it stops working, they stop paying.\n\nIt also helps with their budget. £900,000 on one day is hard to pay for 120 patients. A yearly payment is close to what they spend on the patient anyway."],
    ["i", "If it fails, it usually fails in the first year. What must each payment be so that we still get £900,000 on average?"],
    ["c", "On average a patient brings 0.8 × 5 + 0.2 × 1 = 4.2 payments. £900,000 ÷ 4.2 is about £214,300 a year.\n\nFor a patient who stays well, that’s £1.07 million in total. It sounds more, but the health service pays only when it works, and on average exactly £900,000."],
    ["i", "Please sum up for the client’s board."],
    ["c", "Ask for about £214,000 a year for five years, due only while the patient is well. On average that’s £900,000, well below the £1.3 million it’s worth to the health service.\n\nYou’ll earn about £90 million a year at first, and after about seven years much less, because the waiting patients have been treated. So rent production, and use the good years to prepare the next treatment. Offer to share the results of every patient. The longer we can show that it lasts, the easier the next country will be."]
  ],
  takeaways: [
    "For something new, start from what it’s worth to the person who pays.",
    "Savings that are far away and not yet proven count for less. Say how much you count.",
    "Being paid only when it works turns doubt into a deal.",
    "A cure uses up its market. Look at the years after the first rush."
  ]
},

{
  id: "aisupport",
  prompt: "Your client sells software to customer-service teams for ₹2,000 a month per user. Its new AI answers many customer questions without a person. Customers love it, but the finance head is worried. Why, and how should the client charge for the AI?",
  exhibits: {
    e1: { title: "Exhibit 1: An average customer of ours", head: ["Item", "Number"], rows: [["People who use the software", "50"], ["Questions their own customers ask in a month", "25,000"], ["Questions the AI can answer", "40%"], ["Cost of one service employee for them", "₹30,000 a month"], ["Our cost for each question the AI answers", "₹8"]] },
    e2: { title: "Exhibit 2: Who would switch the AI on", head: ["Price for each answered question", "Share of customers"], rows: [["₹10", "90%"], ["₹20", "75%"], ["₹30", "40%"], ["₹40", "15%"]] }
  },
  flow: [
    ["c", "Today customers pay for people who sit in front of our software. If the AI answers questions, they need fewer people, so they pay us less, exactly because our product got better. I think that’s what worries the finance head.\n\nI’d look at three things: how much income we lose for each customer, what the AI saves the customer, and which way of charging grows with that value and not with the number of people."],
    ["i", "Let’s see whether you’re right. Here’s an average customer.", "e1"],
    ["c", "Now they pay 50 × ₹2,000 = ₹1,00,000 a month. If the AI answers 40% of the questions, they need about 30 people, so they pay ₹60,000.\n\nAnd the AI costs us money: 10,000 questions × ₹8 = ₹80,000 a month. So we’d go from plus ₹1,00,000 to minus ₹20,000 a month with this customer. The finance head is right to worry."],
    ["i", "And what does the customer gain?"],
    ["c", "They need 20 people fewer. At ₹30,000 each, that saves ₹6 lakh a month. The AI answers 10,000 questions, so each answer is worth ₹60 to them and costs us ₹8. There’s a lot of room between the two."],
    ["n", "Putting value and cost into the same unit, rupees per answered question, makes the room for a price visible at once."],
    ["i", "Good. We asked customers at which price they’d switch it on.", "e2"],
    ["c", "When a customer switches the AI on, we lose ₹40,000 a month from users. On top, we earn the price minus ₹8 for 10,000 questions.\n\n₹10: ₹20,000 − ₹40,000 = −₹20,000, times 90% is −₹18,000.\n₹20: ₹1,20,000 − ₹40,000 = ₹80,000, times 75% is ₹60,000.\n₹30: ₹2,20,000 − ₹40,000 = ₹1,80,000, times 40% is ₹72,000.\n₹40: ₹3,20,000 − ₹40,000 = ₹2,80,000, times 15% is ₹42,000.\n\nSo ₹30 brings the most, ₹12,000 more than ₹20."],
    ["i", "So ₹30 it is?"],
    ["c", "I’m not sure. At ₹30, six in ten customers work without our AI. For them we’re old software, and a rival with a cheaper AI can walk in. At ₹20, it’s only one in four.\n\nIf such a customer leaves, we lose ₹1,00,000 a month. There are 35 more of them in every 100 at ₹30. If about a third of those leave, the extra ₹12,000 is gone. In a market that changes this fast, I think that will happen within two years. So I’d go for ₹20."],
    ["i", "What exactly is an “answered question”? You’ll be paid for each one."],
    ["c", "It needs a simple rule: the AI has answered, and the same person doesn’t ask again within three days and doesn’t ask for a human. Then it counts, otherwise it’s free.\n\nThat’s fair, and it puts us on the customer’s side, because we earn only when the answer was good. I’d also show every counted question in a list, so that nobody has to believe our bill."],
    ["i", "Our own salespeople worry: “With this I never know what a customer will pay.”"],
    ["c", "They have a point, and so do the customers, who have a budget. I’d sell packages: 10,000 answers a month for ₹2 lakh, and ₹22 for each one above that. The customer knows the bill in advance, and we know our income. After a quarter, we look at the numbers together and change the package if needed."],
    ["i", "Your recommendation, please."],
    ["c", "Charge for answers, not for users. If the AI is free, an average customer goes from bringing ₹1,00,000 a month to costing us ₹20,000, because they need fewer users.\n\nAsk ₹20 for each question the AI really solves. The customer saves ₹60 and keeps two thirds of it. An average customer brings about ₹60,000 more a month. ₹30 would bring ₹12,000 more today, but leaves six in ten customers without our AI and open to a rival. Sell it in monthly packages, and start with customers who have more than 50 users, because they gain the most."]
  ],
  takeaways: [
    "If a better product means the customer buys less, charge for something else.",
    "Find the unit in which the customer feels the value, and price that unit.",
    "Include what you lose elsewhere when a customer takes the new offer.",
    "The price with the highest profit today can be the one that opens the door to a rival."
  ]
},

{
  id: "cricketrights",
  prompt: "Your client runs a streaming service in India. The right to show a cricket league for the next five years goes to the highest bidder, in sealed envelopes. The CEO wants to win at any price. What’s the most it should bid for a season?",
  exhibits: {
    e1: { title: "Exhibit 1: One season for us", head: ["Item", "Number"], rows: [["Matches", "70"], ["Advertising slots in a match", "300"], ["Slots we sell", "80%"], ["Price of a slot", "₹4 lakh"], ["New subscribers for the season", "60 lakh"], ["They pay", "₹150 a month for 2 months"], ["Filming, streaming and advertising the season", "₹132 crore"]], note: "One in five new subscribers stays for the other 10 months of the year." },
    e2: { title: "Exhibit 2: The last three auctions of this kind (₹ crore a season)", head: ["Rights", "Winning bid", "What they really brought the winner"], rows: [["Football league", "650", "560"], ["Cricket series", "800", "610"], ["Tennis tournament", "230", "175"]] }
  },
  flow: [
    ["i", "How do you find the most the client should pay?"],
    ["c", "The most we can pay is what the season is worth to us. I’d build that from three parts. What it brings: advertising, and people who subscribe because of cricket, during the season and after it. What it costs to show the matches. And what we’d lose if a rival had the league.\n\nThen I’d think about the auction itself. In sealed envelopes, the winner is the one who hoped for the most. That can be a problem."],
    ["i", "Good. Here’s a season.", "e1"],
    ["c", "Advertising: 70 × 300 × 80% = 16,800 slots at ₹4 lakh each, so ₹672 crore.\nNew subscribers during the season: 60 lakh × ₹150 × 2 = ₹180 crore.\nThose who stay: 12 lakh × ₹150 × 10 = ₹180 crore.\n\nThat’s ₹1,032 crore. After ₹132 crore of costs, ₹900 crore is left. If we pay that, we make exactly nothing."],
    ["i", "How sure are you about the ₹900 crore?"],
    ["c", "Not very. Two thirds of the income is advertising, and that depends on the economy. If a slot brings ₹3 lakh instead of ₹4 lakh, we lose ₹168 crore. If only one in ten subscribers stays instead of one in five, it’s ₹90 crore less. Together, ₹900 crore becomes ₹642 crore. And we’d have signed for five years."],
    ["i", "Here’s how others did in such auctions.", "e2"],
    ["c", "All three paid too much. The rights brought them 86%, 76% and 76% of what they had bid, so about 80% on average.\n\nI don’t think they were careless. Everyone guesses what the rights are worth. Some guess too high, some too low. The highest bid wins, so the winner is usually the one whose guess was too high. If we bid what we honestly believe, we’ll win mostly when we’re wrong."],
    ["n", "This is known as the winner’s curse. You don’t need the name. You need the reason, in one or two sentences, as here."],
    ["i", "So how much lower would you go?"],
    ["c", "If winners get about 80% of what they hoped for, I’d count our ₹900 crore as ₹720 crore.\n\nOn the other side, if a rival wins, 25 lakh of our subscribers go. That’s 25 lakh × ₹40 × 12 = ₹120 crore a year. Keeping them is worth as much as earning it. So the most I’d bid is ₹720 crore + ₹120 crore = ₹840 crore a season."],
    ["i", "The CEO hears that a rival will bid ₹950 crore. He says: “Then we bid ₹1,000 crore.”"],
    ["c", "I’d say: if they bid ₹950 crore, let them. On our own numbers, we’d lose about ₹160 crore a season at ₹1,000 crore, for five years. That’s ₹800 crore. With that money, we could make a lot of our own shows.\n\nAnd there’s a third way. A television channel needs the matches on TV, and we need them on phones. We could bid together and split the price. Then we can go above ₹1,000 crore together, and neither of us pays more than it’s worth."],
    ["i", "Please conclude for the board."],
    ["c", "Bid at most ₹840 crore a season. On our best guess a season is worth ₹900 crore, but winners of such auctions usually get about a fifth less than they hoped for. Keeping the league away from a rival adds ₹120 crore.\n\nFirst, talk to a TV channel about a joint bid, because that’s the best way to win without overpaying. Write the limit down today, before the last phone calls come. If someone bids ₹950 crore, congratulate them, and offer to buy the highlights and the matches in regional languages from them. After a price like that, they’ll need the money."]
  ],
  takeaways: [
    "Work out what something is worth to you before you look at what others may pay.",
    "In an auction, the winner is often the one who guessed too high. Allow for it.",
    "Count what you lose if a rival wins, but don’t let it turn into any price.",
    "Fix your limit early and write it down."
  ]
},

{
  id: "rainsurge",
  prompt: "Your client runs a cab app in Mumbai. When it rains hard, everyone wants a cab and many drivers go home. The app then raises its fares, and people complain loudly. The CEO asks what the right fare is for an hour of heavy rain.",
  exhibits: {
    e1: { title: "Exhibit 1: One hour of heavy rain", head: ["Fare compared with normal", "Rides people ask for", "Rides drivers can give"], rows: [["Normal", "16,000", "6,000"], ["1.5 times", "11,000", "8,000"], ["1.8 times", "9,000", "9,000"], ["2.2 times", "6,500", "10,000"]], note: "A normal ride costs ₹200. The app keeps a quarter of the fare." },
    e2: { title: "Exhibit 2: What passengers do in the month after", head: ["Fare they paid in the rain", "Rides they take less"], rows: [["1.5 times", "0.3"], ["1.8 times", "1"], ["2.2 times", "2"]] }
  },
  flow: [
    ["c", "A higher fare does two things. Fewer people ask for a cab, and more drivers stay on the road. So the fare can bring the two together.\n\nWhat’s “right” depends on what we count. I’d look at how many people get home, what we earn in that hour, and what people think of us afterwards. Someone who feels cheated once may use another app for a year."],
    ["i", "Here’s one hour of rain.", "e1"],
    ["c", "The number of rides is the smaller of the two columns, and we keep a quarter of the fare.\n\nNormal: 6,000 rides × ₹50 = ₹3 lakh.\n1.5 times: 8,000 × ₹75 = ₹6 lakh.\n1.8 times: 9,000 × ₹90 = ₹8.1 lakh.\n2.2 times: 6,500 × ₹110 = ₹7.15 lakh.\n\n1.8 times is best for us, and it’s also the fare at which the most people get a cab. At the normal fare, 10,000 people stand in the rain with a cheap price for a cab that doesn’t come."],
    ["n", "The fare that people call unfair gets 3,000 more of them home. That point belongs in the answer, because the CEO will need it when talking to the press."],
    ["i", "So 1.8 it is? Here’s what the same passengers do later.", "e2"],
    ["c", "1.5 times: 8,000 passengers × 0.3 rides × ₹50 = ₹1.2 lakh lost later. ₹6 lakh − ₹1.2 lakh = ₹4.8 lakh.\n1.8 times: 9,000 × 1 × ₹50 = ₹4.5 lakh lost. ₹8.1 lakh − ₹4.5 lakh = ₹3.6 lakh.\n2.2 times: 6,500 × 2 × ₹50 = ₹6.5 lakh lost. Only ₹0.65 lakh is left.\n\nNow 1.5 times is best. The highest fare earns well for an hour and almost nothing over a month."],
    ["i", "But at 1.5 times, 3,000 people who’d pay that fare don’t get a cab."],
    ["c", "Let me test that. Drivers give 9,000 rides if they earn what they’d get at 1.8 times, which is 75% of ₹360 = ₹270. Passengers would pay 1.5 times, ₹300. So we’d keep ₹30 a ride. For 9,000 rides, that’s ₹2.7 lakh, and after the rides we lose later, about ₹1.35 lakh.\n\nThat’s far below the ₹4.8 lakh, for 1,000 more rides. We could do it on a few very bad days for our name, but not every time it rains."],
    ["i", "Any other way to get more people home?"],
    ["c", "The seats. Most cabs drive with one passenger. If we offer to share a cab in heavy rain, one car takes two people who go the same way. Each pays 70% of the fare, so ₹210 instead of ₹300. The driver earns more for the same trip, because together they pay ₹420.\n\nIf one ride in five is shared, 1,600 more people get home with the same drivers. And we keep ₹105 instead of ₹75 on each of those trips, which is about ₹48,000 more in the hour."],
    ["i", "How should the app explain the higher fare, so that people don’t feel cheated?"],
    ["c", "I’d show three things before they book. The fare in rupees, not “1.5 times”. The reason in one line: “Heavy rain. Few drivers. Most of the extra fare goes to your driver.” And a choice: share a cab for less, or get a message when fares are back to normal.\n\nI’d also promise a limit in public: never more than 1.5 times in rain. A limit people know in advance feels fair. A surprise doesn’t."],
    ["i", "Please answer the CEO."],
    ["c", "Charge 1.5 times the normal fare in heavy rain and promise never to go higher. 1.8 times earns more in that hour, ₹8.1 lakh against ₹6 lakh. But passengers take fewer rides afterwards, and then 1.5 times is ahead: ₹4.8 lakh against ₹3.6 lakh.\n\nTo get more people home, let passengers share a cab at 70% of the fare. That could serve 1,600 more people an hour with the same drivers. Test it in two parts of the city in the next monsoon. I’d check the numbers for lost rides carefully, because the whole answer rests on them."]
  ],
  takeaways: [
    "A price in a shortage has two jobs: fewer people ask, and more people offer.",
    "Look at a month, not only at the hour. Customers remember.",
    "If supply is short, look for unused space in what you already have.",
    "A known limit feels fairer than a surprise, even when the price is the same."
  ]
}

], {
"bus": [
  ["structuring", "What sets the lowest fare, what sets the highest, and what else matters?"],
  ["math", "Find the break-even fare.", { q: "Break-even fare, in ₹", v: 250, tol: 0 }],
  ["math", "Compare profit per trip at each fare.", { q: "The fare with the highest profit, in ₹", v: 500, tol: 0 }],
  ["insight", "Is the highest number always the right answer? Decide, and defend it."]
],
"museum": [
  ["clarifying", "A price needs a goal. Whose goal is it here?"],
  ["structuring", "Who comes, and what would each group pay?"],
  0,
  ["math", "Which price for visitors from abroad brings the most, and how much more than today?", { q: "Extra income a year from visitors from abroad, in ₹ crore", v: 4.32, tol: 0.05 }],
  ["math", "Compare ₹150 and ₹200 with today.", { q: "Income a year from Indian adults at ₹150, in ₹ crore", v: 6.75, tol: 0 }],
  ["communication", "Give a reason people can accept, and something in return."],
  ["synthesis", "The price for each group, what it brings, and what you’d check."]
],
"cakes": [
  ["clarifying", "Ask about her cakes, her time and what others charge."],
  ["math", "What does she earn for an hour of work now?", { q: "Earned an hour now, in ₹", v: 133, tol: 2 }],
  ["math", "For each price, how many cakes does she sell, and what’s left in a week?", { q: "Best price, in ₹", v: 1200, tol: 0 }],
  ["communication", "What would you tell her, and what could she tell them?"],
  ["synthesis", "One price, the reason, and how she can tell whether it works."]
],
"parking": [
  ["clarifying", "What is the car park for? Ask that before you talk about a price."],
  ["math", "What do the 300 office cars cost the mall in lost rent on a day?", { q: "Lost rent a day, in ₹ lakh", v: 1.62, tol: 0.02 }],
  ["analysis", "Give a careful view."],
  ["analysis", "Look at what each group pays, not at what the mall earns."],
  ["insight", "Is that a problem?"],
  ["synthesis", "The price, the reason, and the first step."]
],
"examapp": [
  ["math", "Weigh the two groups.", { q: "Paid by an average student, in ₹", v: 2200, tol: 0 }],
  ["insight", "Think about each group. Who gains?"],
  ["math", "What does an average student pay now?", { q: "Paid by an average student with this plan, in ₹", v: 2000, tol: 0 }],
  ["analysis", "Is there something to that? What would the plan have to look like?"],
  ["math", "Work it out once more.", { q: "Paid by an average student at ₹3,800, in ₹", v: 2232, tol: 5 }],
  ["synthesis", "Was she right? Say it kindly, with the better plan."]
],
"cgm": [
  ["clarifying", "Recap, then ask about the goal and the customer."],
  ["structuring", "How do you approach a price? Name the views you would combine."],
  ["analysis", "Use these facts to set a floor and a ceiling."],
  ["math", "Compare profit per 100 target users at each price.", { q: "The price that earns the most, in ₹", v: 3000, tol: 0 }],
  ["insight", "Answer the pushback. Is there a way to get both profit and reach?"],
  ["analysis", "What would you measure, and what would make you change course?"],
  ["synthesis", "Give your final answer, with the numbers behind it."]
],
"lifts": [
  ["structuring", "Test the idea first, then look behind the average."],
  ["math", "What do we earn from contracts now and with the lower price?", { q: "Earned a year with the lower price, in ₹ crore", v: 16.8, tol: 0.1 }],
  ["analysis", "What does this tell you about the price cut?"],
  ["insight", "What do they pay for today that they don’t need?"],
  ["math", "What does the basic contract add in a year?", { q: "Extra earned a year, in ₹ crore", v: 1.8, tol: 0.05 }],
  ["insight", "What would a hotel not want to give up?"],
  ["synthesis", "Yes or no to the price cut, then the better plan."]
],
"seeds": [
  ["structuring", "Three ways to think about a price. Which one leads here?"],
  ["math", "What’s the new seed worth in an average year on each kind of land?", { q: "Worth in an average year on land that depends on rain, in ₹", v: 3000, tol: 0 }],
  ["math", "What would each group pay for a bag?", { q: "Most a farmer who depends on rain would pay, in ₹", v: 1800, tol: 0 }],
  ["math", "Compare what each price leaves us.", { q: "Left at the better price, in ₹ crore", v: 84, tol: 1 }],
  ["insight", "Find something that differs between the two groups and can’t be traded."],
  ["analysis", "Look at it from their side, in both kinds of year."],
  ["synthesis", "A price, how to begin, and what might go wrong."]
],
"sachet": [
  ["clarifying", "Who buys this pack, and how do they pay?"],
  ["math", "What does the increase do to our profit in a month?", { q: "Left a month now, in ₹ crore", v: 4, tol: 0 }],
  ["structuring", "List the ways to respond. There are more than two."],
  ["math", "What would each bring in a month?", { q: "Left a month with ₹12, in ₹ crore", v: 11.5, tol: 0.1 }],
  ["insight", "What happens to the 4 crore packs we no longer sell?"],
  ["communication", "He’ll like your choice, but not for the right reason."],
  ["analysis", "Is there a customer who would happily pay more?"],
  ["synthesis", "What to do now, what to do next, and why not ₹12."]
],
"courts": [
  ["math", "Count court hours: courts × hours × share in use.", { q: "Income a day now, in ₹", v: 37000, tol: 0 }],
  ["insight", "One price for very different hours. Is it too high, too low, or both?"],
  ["math", "Compare income a day for every price.", { q: "Income a day from evenings at the best price, in ₹", v: 28500, tol: 0 }],
  ["analysis", "Why not, and who else could use the hall then?"],
  ["communication", "They’re your best customers. What do you offer them?"],
  ["synthesis", "Prices for each time, the gain, and what to watch."]
],
"streaming": [
  ["structuring", "Name the trade-off, then list the numbers you would need."],
  ["math", "Work out what each kind of subscriber is worth to us.", { q: "Lost on each switcher a month, in ₹", v: 50, tol: 0 }],
  ["math", "Gains minus losses at each price.", { q: "Net gain a month at ₹70, in ₹ crore", v: 23, tol: 0.5 }],
  ["insight", "Find out when she would be right."],
  ["insight", "Keep the full plan worth paying for. How?"],
  ["synthesis", "Your answer for the CEO, with the number to watch."]
],
"raredrug": [
  ["structuring", "Who pays, who decides, and what do they compare it with?"],
  ["math", "What does the health service save on an average patient over 30 years?", { q: "Saved over 30 years, in million pounds", v: 2.16, tol: 0.02 }],
  ["math", "Use the same £72,000.", { q: "The most it’s worth to them, in million pounds", v: 1.3, tol: 0.01 }],
  ["math", "Compare the first years with later ones.", { q: "Left for us a year in the first years, in million pounds", v: 90, tol: 0.5 }],
  ["insight", "Who should carry the risk that it stops working?"],
  ["math", "8 in 10 patients bring five payments, 2 in 10 bring only one.", { q: "Each yearly payment, in pounds", v: 214300, tol: 1500 }],
  ["synthesis", "Price, way of paying, and what it means for the business."]
],
"aisupport": [
  ["structuring", "What are customers paying for today, and what will they need tomorrow?"],
  ["math", "What do we earn from this customer if the AI is free?", { q: "Loss a month from this customer with a free AI, in ₹", v: 20000, tol: 0 }],
  ["math", "Turn it into rupees for each question the AI answers.", { q: "Worth to the customer per answered question, in ₹", v: 60, tol: 0 }],
  ["math", "Remember what we lose on users when a customer switches it on. What does each price bring us, for an average customer?", { q: "Best average gain per customer a month, in ₹", v: 72000, tol: 0 }],
  ["insight", "What happens to the customers who don’t switch it on?"],
  ["analysis", "Choose a rule both sides can check."],
  ["communication", "Customers will say the same. Find something in between."],
  ["synthesis", "Explain the danger, the price, and why you don’t take the highest profit."]
],
"cricketrights": [
  ["structuring", "Think of what the season brings, what it costs, and what happens if someone else wins."],
  ["math", "What’s a season worth to us, before we pay for the rights?", { q: "Worth of a season, in ₹ crore", v: 900, tol: 5 }],
  ["analysis", "Which numbers carry the result? Try a weaker year."],
  ["insight", "What do the three winners have in common, and why?"],
  ["math", "Use what happened to the others, then add what a rival’s win would cost us: 25 lakh subscribers would leave, and each leaves us ₹40 a month.", { q: "The most to bid for a season, in ₹ crore", v: 840, tol: 15 }],
  ["communication", "Stay calm, use numbers, and give him another way to win."],
  ["synthesis", "Your highest bid, the reason, and what you’d do if you lose."]
],
"rainsurge": [
  ["structuring", "A higher fare does two things at once. Name both, then say what “right” means."],
  ["math", "What do we keep in that hour at 1.8 times the fare? Compare it with the others.", { q: "Kept in that hour at 1.8 times, in ₹ lakh", v: 8.1, tol: 0.05 }],
  ["math", "Take the lost rides into account. A normal ride brings us ₹50.", { q: "Left at 1.5 times after the lost rides, in ₹ lakh", v: 4.8, tol: 0.05 }],
  ["analysis", "One idea is to pay drivers more without charging passengers more. Does it work?"],
  ["insight", "You can’t get more drivers cheaply. What else is empty in a cab?"],
  ["communication", "What would you want to read on your phone, standing in the rain?"],
  ["synthesis", "The right fare, the reason, and what else to do."]
]
});
