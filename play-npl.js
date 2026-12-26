// CaseKraft written cases: npl. Original examples written for this site, in the style of consulting-club casebooks.
// None of the text comes from a casebook, and the companies are made up. mocks.js has the title, level and length of each case.
// flow lines: ["i", text] interviewer, ["c", text] a strong answer, ["n", text] coach’s note; a third item names an exhibit shown after the line.
// Below the cases: what to ask the student at each turn, in order: [skill, instruction, check?]. 0 marks a turn that needs no answer.
// check: { q: what to enter, v: the answer, tol: how far off is still right } or { q, v, lo, hi } for an open estimate.
window.CK_PLAY([

{
  id: "millet",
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
  id: "steelbottle",
  prompt: "Your client in Moradabad makes steel kitchenware and wants to launch a water bottle. There are already hundreds in the shops. For whom should it make one, and can that pay off?",
  exhibits: {
    e1: { title: "Exhibit 1: Who buys steel bottles in the big cities", head: ["Buyers", "Bottles a year", "Usual price", "What annoys them most"], rows: [["Parents, for school children", "60 lakh", "₹500", "It leaks in the bag, and the lid gets lost"], ["People in offices", "40 lakh", "₹700", "It’s hard to clean"], ["Hikers and sports fans", "5 lakh", "₹1,500", "It’s heavy"]] },
    e2: { title: "Exhibit 2: One bottle for school children (₹)", head: ["Item", "Amount"], rows: [["Price in the shop", "550"], ["Shop keeps", "150"], ["Making and transport", "220"]], note: "Tools and advertising cost ₹2.5 crore in the first year." }
  },
  flow: [
    ["c", "Nobody is waiting for another bottle. So I’d answer four questions in this order. Who’s it for? What problem does it solve for them that today’s bottles don’t? How many do we have to sell to earn the launch back? And how do we get into the shops, where hundreds are already on the shelf?\n\nThe first two belong together. A bottle for everyone is a bottle for nobody."],
    ["i", "Here’s what we know about buyers.", "e1"],
    ["c", "School children. It’s the largest group, with 60 lakh bottles a year. And they have two problems that nobody has solved: leaks and lost lids. A leaking bottle ruins a school book, so parents really care.\n\nPeople in offices have a problem that a brush solves. Hikers pay a lot, but there are few of them, and they want a brand they know from the mountains."],
    ["i", "Good. Here’s what one bottle would bring.", "e2"],
    ["c", "₹550 − ₹150 − ₹220 = ₹180 a bottle. ₹2.5 crore ÷ ₹180 is about 1.39 lakh bottles. That’s 2.3% of the 60 lakh that parents buy in a year. For a new brand that’s a lot, but possible if the bottle is really better."],
    ["n", "1.39 lakh sounds like a lot or a little, depending on the reader. 2.3% of the market tells everyone the same thing."],
    ["i", "What would make it really better?"],
    ["c", "A lid that clicks when it’s closed, so a child can hear it. A strap that holds the lid to the bottle. And a large space for the name, because half of all lost bottles are lying in a box at school.\n\nTwo people choose: the parent pays, and the child picks the colour. So the message “doesn’t leak” is for the parent, and the look is for the child."],
    ["i", "Children will still lose lids."],
    ["c", "Then each bottle brings ₹25 more on average, so ₹205. ₹2.5 crore ÷ ₹205 is about 1.22 lakh bottles. That’s 12% fewer. And every parent who comes back for a lid sees our name again. Most brands make you buy a new bottle, which makes people angry."],
    ["i", "How would you launch it?"],
    ["c", "Make a bottle for school children that doesn’t leak and that you can buy a new lid for. You need to sell about 1.3 lakh in the first year, a bit more than 2% of what parents buy.\n\nHave it in the shops by April, because parents buy before school starts in June. Until then, give 500 bottles to children in ten schools and see how many still have their lid after two months. If it’s most of them, print that number on the box. Start with shops for school things in three cities, where there are ten bottles on the shelf and not a hundred."]
  ],
  takeaways: [
    "Choose for whom first. Then look for a problem they have and nobody has solved.",
    "Turn the number you must sell into a share of the market.",
    "The person who pays and the person who uses it may be two different people.",
    "Launch when people buy. For school things, that’s the weeks before school starts."
  ]
},

{
  id: "batter",
  prompt: "Your client makes fresh batter for idli and dosa. It keeps for five days in the fridge. In Bengaluru it sells well, and now the company wants to launch it in Delhi. What decides whether that works?",
  exhibits: {
    e1: { title: "Exhibit 1: One pouch (₹)", head: ["Item", "Amount"], rows: [["Price in the shop", "90"], ["Shop keeps", "18"], ["Making it, with the pouch", "30"], ["Cold transport", "17"]], note: "Pouches that aren’t sold in time come back, and we pay for them." },
    e2: { title: "Exhibit 2: Shops in Delhi that would take it", head: ["Shops", "Number", "Pouches delivered to each a day", "Not sold in time"], rows: [["Large supermarkets", "100", "20", "8%"], ["Middle-sized shops", "300", "8", "20%"], ["Corner shops", "2,000", "2", "45%"]] }
  },
  flow: [
    ["i", "What would you look at before launching a fresh product in a new city?"],
    ["c", "Whether people in Delhi want it, what we earn on a pouch, and how we get it there fresh. But the special thing is time. After five days a pouch is worth nothing. So I’d look hardest at how many pouches we deliver that nobody buys. With rice you can wait for a customer. With batter you can’t."],
    ["i", "Exactly. Suppose we deliver 100 pouches and 20 come back.", "e1"],
    ["c", "A pouch that’s sold leaves ₹90 − ₹18 − ₹30 − ₹17 = ₹25. A pouch that comes back costs us ₹30 + ₹17 = ₹47.\n\n80 sold bring ₹2,000 and 20 returned cost ₹940. So ₹1,060 is left on 100 pouches, about half of what we’d have without any returns."],
    ["i", "How many can come back before nothing is left?"],
    ["c", "Each sold pouch brings ₹25, and each returned one costs ₹47. For 25 returned out of 72, 47 are sold, and then both sides are equal. 25 ÷ 72 is 34.7%. So if more than about a third comes back, we lose money on every delivery."],
    ["n", "One returned pouch eats the gain from almost two sold ones. That simple sentence helps everyone in the company."],
    ["i", "Now look at the shops. The sales team wants all 2,400 on the first day.", "e2"],
    ["c", "Large supermarkets get 2,000 pouches a day. With 8% returned, ₹1,924 is left on 100, so ₹38,480 a day.\nMiddle-sized shops get 2,400 a day. With 20% returned, it’s ₹1,060 on 100, so ₹25,440 a day.\nCorner shops lose money, because 45% comes back.\n\nThe first two bring ₹63,920 a day, about ₹19.2 lakh a month. After ₹12 lakh of fixed costs, ₹7.2 lakh is left."],
    ["i", "But people in Delhi buy most of their food at the corner shop."],
    ["c", "Yes, but maybe not through those shops. Two pouches a day is too few to plan with. If one customer is away, half comes back. What we need is one place that serves many homes. The apps that bring food within minutes work from small warehouses, and each of them covers a whole neighbourhood. They’d sell far more than two pouches a day, and they know every evening what to order for the next morning."],
    ["i", "What’s your recommendation?"],
    ["c", "Launch in Delhi, but in 400 shops and not in 2,400. In large and middle-sized shops, about ₹7 lakh a month is left after fixed costs. In corner shops you lose money on every delivery, because almost half comes back.\n\nReach the other homes through the apps that deliver within minutes. Watch one number each day: the share of pouches that comes back, for every shop. Above 25%, deliver less, and above 35%, stop. And start with the parts of Delhi where many families from the south live. They know the product, and they’ll tell you honestly whether it tastes right."]
  ],
  takeaways: [
    "For fresh products, what isn’t sold decides more than what is.",
    "Work out the share of waste at which nothing is left.",
    "More shops can mean less profit. Choose places that sell enough every day.",
    "Watch one number per shop, and act on it."
  ]
},

{
  id: "teencard",
  prompt: "A bank in India wants to launch a money card with an app for teenagers from 13 to 17. The product team says each teenager brings almost nothing. The CEO wants it anyway. Who’s right?",
  exhibits: {
    e1: { title: "Exhibit 1: One teenager with the card", head: ["Item", "Amount"], rows: [["Spends with the card", "₹1,500 a month"], ["The bank gets from shops", "1% of that"], ["Running the account", "₹12 a month"], ["Winning a teenager as a customer", "₹300, once"]] },
    e2: { title: "Exhibit 2: What happens when they turn 18", head: ["Item", "Number"], rows: [["Teenagers who then open their main account with us", "40%"], ["What it costs to win an adult for a main account", "₹2,000"]] }
  },
  flow: [
    ["c", "Two questions. What’s the CEO after: income from the card, or customers for later? Those need very different sums. And what do the rules say about bank accounts for children? I’d expect that a parent has to agree and that we can’t lend them money."],
    ["i", "Customers for later. A parent has to agree, and there’s no lending. This is one teenager today.", "e1"],
    ["c", "1% of ₹1,500 is ₹15 a month. After ₹12 for the account, ₹3 is left. ₹300 ÷ ₹3 = 100 months, more than eight years. By then nobody is a teenager any more. So as a card, the product team is right. It never pays."],
    ["i", "And this is what other banks have seen when these customers turn 18.", "e2"],
    ["c", "40% stay with us and open their main account. To win such a person as an adult costs ₹2,000. So for each teenager we win today, we save 40% × ₹2,000 = ₹800 later. That’s for ₹300 today. Now it’s worth it, even after a few years of waiting."],
    ["n", "Same product, two answers. It fails as a card and works as a way to win adults early. Say which of the two you’re judging."],
    ["i", "So the CEO is right?"],
    ["c", "Yes, and we can make it better. We forgot someone: the parents. Many of them are already our customers, and they have to agree anyway. If we offer the card in the app of a mother who banks with us, winning her child costs maybe ₹50 and not ₹300.\n\nAnd parents get something from it. They can send pocket money, set a limit and see where it goes. That’s a reason to stay with us as well. So the card may keep two customers for the price of one."],
    ["i", "What would you not do?"],
    ["c", "I wouldn’t show them advertising in the app, and I’d never give points for spending more. Teenagers should learn to handle money, not to spend it. A parent who sees us pushing their child to shop will close three accounts at once.\n\nI’d do the opposite: help them save for something they want, and show in simple words where the money went this month."],
    ["i", "Your answer?"],
    ["c", "Both are right. As a card it never pays, because ₹3 a month doesn’t earn back ₹300. As a way to win customers for life, it does: each teenager saves us about ₹800 later.\n\nSo launch it, but not to everyone. Offer it first to the children of our own customers, inside the parent’s app. That costs perhaps ₹50 for each of them. Measure success by how many are still active after a year, and later by how many open their main account at 18. If it’s fewer than 15%, stop, because then even ₹300 is too much."]
  ],
  takeaways: [
    "Ask what a product is for. It can fail as one thing and work as another.",
    "Value a young customer by what it would cost to win them later.",
    "Look for people who are already your customers and can bring the new ones.",
    "With children as customers, decide early what you won’t do."
  ]
},

{
  id: "refill",
  prompt: "Your client makes shampoo and wants to use less plastic. In a test, ten supermarkets had a machine where customers fill their empty bottle for less money. The team now wants 500 machines. Should the company go ahead?",
  exhibits: {
    e1: { title: "Exhibit 1: One litre of shampoo (₹)", head: ["Item", "In a new bottle", "From the machine"], rows: [["Customer pays", "400", "320"], ["Shop keeps", "100", "80"], ["Shampoo", "120", "120"], ["Bottle and transport", "60", "20"], ["Left for us", "120", "100"]], note: "A machine costs ₹8,000 a month for rent and cleaning." },
    e2: { title: "Exhibit 2: The test", head: ["Item", "Result"], rows: [["Litres per machine in the first month", "90"], ["Litres per machine in the third month", "35"], ["Didn’t come back because they forgot the empty bottle", "55%"], ["Because the machine was dirty or broken", "20%"], ["Because the price wasn’t low enough", "15%"], ["For other reasons", "10%"]] }
  },
  flow: [
    ["i", "Here’s the money. How much must a machine sell?", "e1"],
    ["c", "Each litre leaves ₹100, and the machine costs ₹8,000 a month. So it needs 80 litres a month. That’s only the machine itself. If a customer would have bought a new bottle otherwise, we also earn ₹20 less on that litre."],
    ["i", "Now the test.", "e2"],
    ["c", "In the first month 90 litres, which would be enough. In the third month 35, less than half of what we need. People were curious, tried it once and didn’t come back. At 35 litres a machine loses ₹4,500 a month. With 500 machines, that’s ₹22.5 lakh a month. So on this result I wouldn’t roll it out."],
    ["n", "The first month measures curiosity, the third one measures habit. Always ask for the later number."],
    ["i", "The team says a bit more advertising will fix it."],
    ["c", "I don’t think so. The main reason is that people forget their empty bottle. They decide to buy shampoo when they’re standing in the shop, and then the bottle is at home in the bathroom. Advertising doesn’t put a wet bottle into a shopping bag.\n\nThe idea is right: use the bottle again. The place is wrong. It should happen where the bottle is, at home."],
    ["i", "So what would you launch?"],
    ["c", "A soft pouch with one litre that people buy like any other product and pour into the old bottle at home. It needs about a fifth of the plastic of a bottle. It’s in the normal shelf next to the bottles, it’s cheaper, and nobody has to remember anything. And we don’t need a machine that somebody has to clean."],
    ["i", "Suppose a pouch leaves us ₹108. We sell 1 crore litres a year in bottles. A fifth of that would move to pouches, and 5 lakh litres would come from other brands."],
    ["c", "Our own customers: 20 lakh litres move from ₹120 to ₹108, so we lose ₹12 on each, ₹2.4 crore.\nNew customers: 5 lakh litres × ₹108 = ₹5.4 crore.\n\nSo we gain ₹3 crore a year and use far less plastic. Even if only half as many new customers come, we still come out slightly ahead."],
    ["i", "Please sum up."],
    ["c", "Don’t roll out the machines. They need 80 litres a month and sold 35 in the third month, mostly because people forget the bottle at home.\n\nLaunch a refill pouch instead. It’s used where the bottle is, needs a fifth of the plastic and could bring about ₹3 crore more a year. Test it in 50 shops for four months, not one. Put it right next to our bottles, with one line on it: “Keep the bottle. Save ₹65.” What counts is how many people buy a second pouch."]
  ],
  takeaways: [
    "The first month shows curiosity. Look at the third.",
    "Ask why people don’t come back before you spend more to bring them in.",
    "Keep the goal, and change the way to get there.",
    "A new product that replaces your own costs you something. Count it."
  ]
},

{
  id: "gigcard",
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
  id: "fleetscooter",
  prompt: "A scooter maker in Pune has built an electric scooter for people who deliver food. It’s cheap to run, but it costs ₹1.4 lakh, against ₹90,000 for a petrol one. How should it be launched?",
  exhibits: {
    e1: { title: "Exhibit 1: Two scooters", head: ["Item", "Petrol", "Electric"], rows: [["Price", "₹90,000", "₹1,40,000"], ["Petrol or power for 1 km", "₹2.0", "₹0.3"], ["Repairs for 1 km", "₹0.6", "₹0.4"]], note: "A rider drives 100 km a day on 300 days a year. A scooter lasts three years." },
    e2: { title: "Exhibit 2: What 500 riders told us", head: ["Question", "Answer"], rows: [["Have less than ₹10,000 saved", "70%"], ["Don’t expect to do this job for more than a year", "60%"], ["Do most deliveries", "12 to 3 and 7 to 11"]], note: "The electric scooter drives 80 km on one charge. Charging takes two hours." }
  },
  flow: [
    ["c", "I’d begin with the riders. Is it cheaper for them over its life? Can they pay for it on the day they need it? Does it get through their working day? And whom do they trust to repair it?\n\nThen come we: how do we sell it, and what do we earn? I suspect the price on the sign is the main hurdle, even if it’s cheaper in the long run."],
    ["i", "Let’s see if it’s cheaper.", "e1"],
    ["c", "A rider drives 30,000 km a year, so 90,000 km in three years.\n\nPetrol: ₹90,000 + 90,000 × ₹2.60 = ₹90,000 + ₹2,34,000 = ₹3.24 lakh.\nElectric: ₹1,40,000 + 90,000 × ₹0.70 = ₹1,40,000 + ₹63,000 = ₹2.03 lakh.\n\nSo the electric one saves ₹1.21 lakh in three years, about ₹135 for every working day."],
    ["i", "So riders should be queuing up for it."],
    ["c", "They should, if they had the money and the time to wait for it. Do we know more about them?"],
    ["i", "We asked 500 of them.", "e2"],
    ["c", "70% have less than ₹10,000 saved, so they can’t buy something for ₹1.4 lakh. And 60% don’t plan to do this job in a year. Why would they pay today for savings that come in year three?\n\nThey’re not against the scooter. They’re against owning it. They need a scooter for the day, not for three years. So we shouldn’t sell it. We should rent it out by the day."],
    ["n", "The rider thinks in days, and the maker thought in years. The product was fine, but the way of selling it didn’t fit the customer’s life."],
    ["i", "What rent would work for both sides? Count ₹24 a day for insurance and for days when it stands still."],
    ["c", "For us: ₹1,40,000 over 900 working days is about ₹156 a day, plus ₹40 for repairs, plus ₹24. That’s ₹220.\n\nFor a rider with a petrol scooter: ₹200 for petrol, ₹60 for repairs and ₹100 for the scooter itself, so ₹360 a day.\n\nI’d ask ₹280 with repairs included. With ₹30 for power, the rider pays ₹310 and saves ₹50 a day. And we earn ₹60 a day. With 5,000 scooters and 300 days, that’s ₹9 crore a year."],
    ["i", "They need 100 km and the battery gives them 80."],
    ["c", "The day has a gap. Between three and seven there are few orders, and charging takes two hours. So one charge in the afternoon is enough, if there’s a socket where they wait. They wait in front of the same twenty restaurants every day. I’d ask those restaurants for a socket and a bench and pay them a few rupees per charge. Restaurants like to have riders nearby."],
    ["i", "How do you make sure you get the rent?"],
    ["c", "The delivery company. If it takes the rent out of the weekly pay, we don’t have to run after anyone. And the company has its own reason to help: it wants riders who don’t give up because petrol is expensive, and it wants to show that its fleet is clean. So I’d sign the first contract with a delivery company and not with single riders. In return, it promises us a minimum number of scooters."],
    ["i", "Your launch plan?"],
    ["c", "Don’t sell the scooter to riders, rent it to them. It saves ₹1.21 lakh in three years, but they have no savings and don’t plan that far ahead. For ₹280 a day with repairs, a rider saves about ₹50 a day from the first day, and you earn ₹60.\n\nStart with 500 scooters in one part of Pune, together with one delivery company that takes the rent out of the weekly pay. Put sockets at the twenty restaurants where riders wait. Watch how many days a month each scooter is out. The plan needs 25. If it’s 20, the rent has to be higher or the fleet smaller."]
  ],
  takeaways: [
    "Cheaper over three years doesn’t help someone who lives from day to day.",
    "Change the way of paying before you change the product.",
    "Look at the customer’s day. A weakness may fit into a gap.",
    "Find a partner who already pays or reaches your customers."
  ]
},

{
  id: "hearing",
  prompt: "A German maker of hearing aids wants to launch a simple device in India. People would test their hearing on the phone and buy the device in a pharmacy or online for ₹8,000. One from a specialist costs ₹40,000. What must it get right?",
  exhibits: {
    e1: { title: "Exhibit 1: Why people with weak hearing have no device", head: ["Main reason", "Share"], rows: [["Too expensive", "35%"], ["Ashamed to wear one", "30%"], ["No place to get tested nearby", "25%"], ["Think they don’t need it", "10%"]] },
    e2: { title: "Exhibit 2: A trial with two groups of 1,000 buyers", head: ["Item", "Box only", "Box and a video call to set it up"], rows: [["Sent it back within 30 days", "28%", "10%"], ["Cost of the call", "₹0", "₹300 for each buyer"]], note: "A device that’s kept leaves us ₹3,000. One that comes back costs us ₹1,500." }
  },
  flow: [
    ["i", "Start here. Will a low price open this market?", "e1"],
    ["c", "Only part of the way. The price is the main reason for 35%. The phone test helps another 25%, who have no place to go. But 30% are ashamed, and a cheap device that looks like a hearing aid doesn’t help them at all.\n\nSo the look matters almost as much as the price. If it looks like the earphones everyone wears, nobody needs to know. That should go to the engineers before the launch, not after."],
    ["i", "Who’s the customer?"],
    ["c", "Often it isn’t the person themselves. It’s the daughter who has to say everything twice on the phone. A father won’t walk into a pharmacy and ask for a hearing aid. But his children may buy one for him, just as they bought him his phone.\n\nSo I’d speak to people between 30 and 45 about their parents. “You call every Sunday. Does he hear you?” And the box has to be simple enough that he can use it after the children have gone home."],
    ["i", "Good. In a trial, many devices came back. The team tried a video call to help people set it up.", "e2"],
    ["c", "Box only: 720 keep it, 720 × ₹3,000 = ₹21.6 lakh. 280 come back, 280 × ₹1,500 = ₹4.2 lakh. So ₹17.4 lakh is left.\n\nWith the call: 900 keep it, ₹27 lakh. 100 come back, ₹1.5 lakh. The calls cost ₹3 lakh. So ₹22.5 lakh is left.\n\nThe call costs ₹3 lakh and brings ₹8.1 lakh. And 180 more people can hear again."],
    ["n", "Cutting the ₹300 would look like a saving in the budget. The trial shows that it’s the best money in the whole plan."],
    ["i", "The launch costs ₹30 crore in the first year. How many buyers does it take?"],
    ["c", "₹22.5 lakh for 1,000 buyers is ₹2,250 for each. ₹30 crore ÷ ₹2,250 is about 1.33 lakh buyers.\n\nIs that much? If about 6 crore people in India hear badly and 40% of them could pay ₹8,000, that’s 2.4 crore. We’d need one in 180 in the first year. That’s possible, but only if people talk about it."],
    ["i", "Could this device do harm?"],
    ["c", "Yes, in one way: weak hearing can be a sign of an illness. Someone with pain, or who suddenly can’t hear on one side, needs a doctor and not a device. So the phone test must ask about that first and send such people to a doctor, even if we lose a sale.\n\nAnd it has a limit: people with very weak hearing need a specialist. If we say that openly, doctors will send us the simple cases and not warn people about us."],
    ["i", "What’s your launch plan?"],
    ["c", "It has to get three things right, and the price is the easiest one. First, it mustn’t look like a hearing aid, because three in ten people are ashamed of one. Second, someone has to help on the first day. The video call for ₹300 brings returns down from 28% to 10%. Third, speak to the children, who notice the problem and will pay.\n\nYou need about 1.33 lakh buyers in the first year. Start in two cities with 300 pharmacies, a phone test in three languages and helpers who speak them. If returns stay below 12% after three months, go to the whole country."]
  ],
  takeaways: [
    "A low price helps only those for whom the price was the reason.",
    "Find out who notices the problem. That may be the buyer.",
    "Help on the first day can pay for itself through fewer returns.",
    "In health, say clearly for whom your product isn’t right."
  ]
},

{
  id: "plantkebab",
  prompt: "A frozen-food company in India has made a kebab from plants that tastes like chicken. It tested the kebab in 50 supermarkets, and the result was poor. Should it stop, or change something?",
  exhibits: {
    e1: { title: "Exhibit 1: The test in supermarkets", head: ["Item", "Our kebab", "A good new frozen product"], rows: [["Shoppers who tried it", "9%", "8%"], ["Of those, bought it again", "12%", "35%"]], note: "A pack of 250 grams costs ₹360. The same pack with chicken costs ₹240." },
    e2: { title: "Exhibit 2: Who tried it", head: ["Shoppers", "Share of those who tried", "Bought again", "What they said"], rows: [["Vegetarians", "55%", "3%", "“It tastes too much like meat.”"], ["Eat meat, want to eat less of it", "25%", "30%", "“Good, but too expensive.”"], ["Just curious", "20%", "14%", "“Nice for once.”"]] }
  },
  flow: [
    ["c", "What exactly was poor? Did nobody try it, or did people try it and not come back? Those are two different problems. And how did the company present it: as food for vegetarians, or as another kind of kebab for people who like meat?"],
    ["i", "The packs said “100% vegetarian” and stood on the vegetarian shelf. Here are the results.", "e1"],
    ["c", "In coming back. More people tried it than is normal, 9% against 8%. So the pack and the idea make people curious. But only 12% bought it again, about a third of what’s normal. Either the product or the price disappoints, or the wrong people tried it. Who were they?"],
    ["i", "Here’s who they were.", "e2"],
    ["c", "More than half were vegetarians, because we put it on their shelf. But many of them have never liked the taste of meat. For them, “just like chicken” isn’t a compliment, and only 3% came back.\n\nPeople who eat meat and want less of it are different. 30% of them came back, nearly as many as for a good new product, although it costs half as much again as chicken. We’ve made the right kebab and shown it to the wrong people."],
    ["n", "The same product had 3% and 30% in two groups. The average of 12% would have killed a good idea."],
    ["i", "So put it next to the chicken and go on?"],
    ["c", "That would help, but the price remains a problem there. Next to chicken for ₹240, ours looks expensive. So I’d ask where price matters less, and where a kitchen has a reason of its own to want this kebab.\n\nI’d compare supermarkets, restaurants and office canteens on three points: who decides, how much the price counts, and what we have to spend on advertising. My guess is canteens and restaurants. One kitchen often cooks for people who eat meat and people who don’t."],
    ["i", "We asked. In three cities there are 4,000 restaurants and canteens that fit, and 15% would put it on the menu. Each would use 25 kilos a month. A kilo sells for ₹700 and costs us ₹480."],
    ["c", "15% of 4,000 is 600 kitchens. 600 × 25 kilos is 15,000 kilos a month. Each kilo leaves ₹220, so ₹33 lakh a month and ₹3.96 crore a year."],
    ["i", "The product team and factory line cost ₹3 crore a year. Is it worth going on?"],
    ["c", "Yes, but it’s a small plus, about ₹1 crore a year. If only 450 kitchens join instead of 600, we’re back at zero. So I’d look at our cost. With 15 tonnes a month from one line, we can buy ingredients in larger amounts. If the cost falls from ₹480 to ₹420 a kilo, ₹280 is left, and we need only about 360 kitchens. I’d tell the factory that this is the target for the first year."],
    ["i", "And the supermarkets?"],
    ["c", "Later, and for other people. When someone has eaten it in the canteen on Tuesday and liked it, they’ll look for it in the shop on Saturday. Then we stand next to the chicken, with a price below ₹300, which the lower cost makes possible. And the pack doesn’t say “vegetarian”. It says “All the taste, no meat”. We should still show the green dot for vegetarian food, so that nobody has to wonder."],
    ["i", "What’s your answer?"],
    ["c", "Don’t stop, but stop selling it to vegetarians. Of those, 3% came back. Of people who eat meat and want less of it, 30% did, even at a high price.\n\nTake it off the supermarket shelf for now and go to canteens and restaurants. With 600 kitchens it brings about ₹4 crore a year, against ₹3 crore of costs. Bring the cost down to ₹420 a kilo in the first year. Start with 20 office canteens, and count how many people choose it a second time in the same month. If it’s one in three, offer it to everyone."]
  ],
  takeaways: [
    "Separate “they didn’t try it” from “they didn’t come back”.",
    "Look at the result for each kind of customer before you give up an idea.",
    "“Tastes like meat” is good news only for people who like meat.",
    "People often meet a new food outside their home first."
  ]
},

{
  id: "rainpolicy",
  prompt: "An insurer wants to launch a policy for street vendors in Mumbai. On days with heavy rain they earn nothing. The policy would pay by itself, as soon as the city’s rain gauge shows a certain amount. How should it be designed?",
  exhibits: {
    e1: { title: "Exhibit 1: Heavy rain in an average year", head: ["Rain in one day", "Days"], rows: [["More than 50 mm", "14"], ["More than 100 mm", "4"]], note: "A vendor earns about ₹800 on a normal day. The insurer has to keep 25% of the price for its costs and for bad years." },
    e2: { title: "Exhibit 2: What vendors would pay", head: ["Price a month", "Vendors who’d buy"], rows: [["₹100", "60%"], ["₹200", "35%"], ["₹300", "12%"]], note: "There are about 2 lakh street vendors in the city." }
  },
  flow: [
    ["i", "What does such a policy need, to be useful and to work for the insurer?"],
    ["c", "For the vendor: it has to pay when it really hurts, quickly and without paperwork, and the price has to fit into a small daily income. For the insurer: it has to earn a little on average, and survive a very wet year. And both need a rule nobody can argue about. The rain gauge is good for that.\n\nSo I’d decide three things: from how much rain we pay, how much we pay, and what it costs."],
    ["i", "The team’s first idea is to pay ₹800 for each day with more than 50 mm.", "e1"],
    ["c", "14 days × ₹800 = ₹11,200 a year. That has to be 75% of the price, so the policy costs about ₹14,900 a year, more than ₹1,200 a month.\n\nA vendor would pay ₹14,900 to get ₹11,200 back. Nobody will do that, and they’d be right."],
    ["i", "So the idea is dead?"],
    ["c", "The idea isn’t, but this version is. Insurance is good for things that happen rarely and hurt a lot. 14 days a year isn’t bad luck, it’s the monsoon. Every vendor knows it’s coming and puts something aside.\n\nThe four days with more than 100 mm are different. Then the street is under water, the goods are ruined, and maybe the home too. That’s when money the same evening makes a real difference. So let’s pay on those days only."],
    ["n", "“14 days isn’t bad luck, it’s the monsoon” explains the whole theory of insurance in one line."],
    ["i", "Good. This is what vendors would pay in a month.", "e2"],
    ["c", "₹200 a month is ₹2,400 a year. 75% of that is ₹1,800 for payments. Over four days, that’s ₹450 a day. That’s more than half of what a vendor earns on a normal day. It doesn’t make up for everything, but it buys food and new goods."],
    ["i", "Why ₹200 and not ₹100 or ₹300?"],
    ["c", "At ₹200, 35% of 2 lakh vendors buy, so 70,000. They pay ₹16.8 crore a year, and 25% of that is ₹4.2 crore.\nAt ₹100, 1.2 lakh vendors pay ₹14.4 crore, so ₹3.6 crore. But then only ₹225 is paid on a bad day, which hardly helps.\nAt ₹300, 24,000 vendors pay ₹8.6 crore, so ₹2.2 crore.\n\n₹200 is best for both sides."],
    ["i", "What keeps the head of risk awake at night?"],
    ["c", "All of them, on the same day. With car insurance, one person has an accident and thousands don’t. Here, one very wet day costs 70,000 × ₹450 = ₹3.15 crore at once. In a year with ten such days, that’s ₹31.5 crore, against ₹16.8 crore of income.\n\nSo the insurer shouldn’t do this in Mumbai alone. It should offer the policy in cities where it rains at different times. Chennai gets its heavy rain in November, Mumbai in July. And it should pass a part of the risk on to a larger insurer."],
    ["i", "Please sum up."],
    ["c", "Offer this: “₹200 a month. When it rains more than 100 mm, you have ₹450 on your phone the same evening.” Don’t pay for normal monsoon days. That version would cost more than ₹1,200 a month, and nobody would buy it.\n\nAbout 70,000 vendors might join and bring ₹4.2 crore a year for costs and bad years. The big danger is one very wet year, so start in Mumbai and Chennai together and share the risk with a larger insurer. Launch in May, through the vendors’ associations. After the first evening on which everyone in a street gets paid, you won’t need any more advertising."]
  ],
  takeaways: [
    "Insure what’s rare and hurts. What happens every year is a cost, not a risk.",
    "Start from what the customer can pay, and work back to what you can offer.",
    "Ask whether everyone is hit on the same day. Then spread the risk.",
    "A simple rule that nobody can argue about builds trust."
  ]
},

{
  id: "batteryswap",
  prompt: "A start-up has a new service for people who drive electric rickshaws. They swap an empty battery for a full one in two minutes, instead of charging for eight hours. It has ₹12 crore. Where and how should it start?",
  exhibits: {
    e1: { title: "Exhibit 1: A driver’s day", head: ["Item", "Charges at home at night", "Swaps"], rows: [["Kilometres a day", "70", "110"], ["Earned for each kilometre", "₹12", "₹12"], ["Paid for charging or swapping", "₹45 a day", "₹90 a swap, twice a day"]] },
    e2: { title: "Exhibit 2: One swap station", head: ["Item", "Number"], rows: [["25 batteries at ₹40,000 each", "₹10 lakh"], ["Site and chargers", "₹5 lakh"], ["Rent and staff", "₹60,000 a month"], ["Power for one swap", "₹30"], ["Most swaps a day", "75"]], note: "A battery is worn out after about 1,000 swaps." }
  },
  flow: [
    ["c", "Four things. Is it worth it for a driver, every single day? Does one station earn money, and how many swaps does it need? How do we solve the problem that drivers come only if there are stations, and stations pay only if there are drivers? And what do we do with ₹12 crore, because that won’t cover the whole country?\n\nI’d begin with the driver. If it isn’t clearly better for them, the rest doesn’t matter."],
    ["i", "Good. Here’s a driver’s day.", "e1"],
    ["c", "With swapping, a driver goes 40 kilometres further, which brings 40 × ₹12 = ₹480. Two swaps cost ₹180 instead of ₹45 for charging, so ₹135 more. That leaves ₹345 more a day, on top of about ₹800 today. For a driver, that’s a big step."],
    ["i", "Now one station.", "e2"],
    ["c", "Each swap brings ₹90 and costs ₹30 for power, so ₹60 is left. Rent and staff cost ₹60,000 a month. That’s 1,000 swaps a month, about 33 a day. The station can do 75, so it seems to work well."],
    ["i", "Your investor would love that. Read the exhibit again."],
    ["c", "The batteries. One costs ₹40,000 and is finished after 1,000 swaps. So every swap uses up ₹40 of a battery. I counted the battery as something we buy once, but we use it up, like petrol.\n\nSo only ₹90 − ₹30 − ₹40 = ₹20 is left on a swap. Then we need 3,000 swaps a month, 100 a day, and the station can do 75. At ₹90 we lose money, however many drivers come."],
    ["n", "Correcting yourself calmly and drawing the right conclusion is worth more than being right the first time."],
    ["i", "So is it over?"],
    ["c", "At ₹120, ₹50 is left on a swap. Then 1,200 swaps a month pay for rent and staff, 40 a day. At 65 swaps a day, about ₹37,500 a month is left for the site and chargers.\n\nAnd the driver? Two swaps cost ₹240, which is ₹195 more than charging at home. They still take home ₹480 − ₹195 = ₹285 more a day. So ₹120 works for both."],
    ["i", "Drivers come only if there are stations. Where do you put them?"],
    ["c", "It doesn’t cross the city. Most drivers go back and forth around one metro station or market, within a few kilometres. So we don’t need a whole city. We need one area that’s fully covered.\n\nA station needs about 65 swaps a day. At two swaps for each driver, that’s 33 drivers. Five stations in one area serve about 165. One of them is always near, and in one area we can talk to every driver in person.\n\nThe opposite would be one station each in 40 cities. Then no driver could rely on us anywhere."],
    ["i", "How would you use the ₹12 crore?"],
    ["c", "A station costs ₹15 lakh. With all the money, we could build 80, but then nothing would be left for the months until they’re full, or for new batteries. So I’d use half: 40 stations, which is eight areas with five each, all in one or two cities. And I’d open them one after the other. The first area shows us what goes wrong.\n\nI’d also talk to makers of rickshaws. If a driver doesn’t have to buy a battery, the vehicle costs ₹40,000 less. That brings new drivers, and they come to us from their first day."],
    ["i", "Please give the founders your advice."],
    ["c", "Start in one area of one city with five stations, around a busy metro station. That serves about 165 drivers, and none of them is ever far from a full battery.\n\nCharge ₹120 a swap and not ₹90. Batteries wear out, and that costs ₹40 for each swap. At ₹90 you’d lose money with every new customer. At ₹120, a station needs 40 swaps a day, and a driver still takes home ₹285 more. Use ₹6 crore for 40 stations, area by area, and keep the rest. Open the second area only when the first does 50 swaps a day at every station."]
  ],
  takeaways: [
    "Things that wear out are a cost of every use, not a one-time purchase.",
    "If two sides need each other, begin so small that both can be there at once.",
    "One area that’s fully covered beats many places with a single station.",
    "Check a new price from the customer’s side as well as from yours."
  ]
},

{
  id: "cancertest",
  prompt: "A chain of laboratories in India can offer a new blood test that finds early signs of cancer. It would cost ₹6,000. The marketing head wants to sell it to everyone over 50. Would you?",
  exhibits: {
    e1: { title: "Exhibit 1: What happens if 10,000 people over 50 take the test", head: ["Item", "Number"], rows: [["Have cancer and don’t know it", "50"], ["Of those, the test finds", "8 in 10"], ["Of the healthy, the test raises an alarm by mistake in", "5 in 100"]], note: "After an alarm, a person needs a scan for ₹25,000." },
    e2: { title: "Exhibit 2: The same for 10,000 people over 50 at higher risk", head: ["Item", "Number"], rows: [["Have cancer and don’t know it", "300"], ["Of those, the test finds", "8 in 10"], ["Of the healthy, the test raises an alarm by mistake in", "5 in 100"]], note: "Higher risk: they’ve smoked for many years, or several people in the family had cancer." }
  },
  flow: [
    ["i", "What would you want to know before you launch a test like this?"],
    ["c", "Three things. How good is the test? That means two numbers: how many cancers it finds, and how often it frightens healthy people. Second, what happens after an alarm: who explains it, who does the scan, who pays? And third, for whom does it do more good than harm?\n\nIf those three are right, then I’d look at price and size."],
    ["i", "Let’s begin with everyone over 50.", "e1"],
    ["c", "50 people have cancer, and the test finds 40 of them. 9,950 are healthy, and 5% of them get an alarm by mistake, which is about 498 people.\n\nSo 538 people get an alarm, and only 40 of them have cancer. That’s 7.4%. Of 100 people who are told “there may be something”, about 93 are healthy."],
    ["i", "But the test is right 95 times out of 100."],
    ["c", "Both are true. The test is rarely wrong with one person. But there are so many healthy people that even rare mistakes add up. 5 in 100 of almost 10,000 healthy people are far more than 8 in 10 of just 50 ill ones.\n\nSo it isn’t only the quality of the test that counts. It’s how many of those who take it are really ill."],
    ["n", "This surprises many people, doctors included. Count people instead of quoting percentages, and it becomes clear."],
    ["i", "What does it cost to find one cancer this way?"],
    ["c", "10,000 tests at ₹6,000 cost ₹6 crore. 538 scans at ₹25,000 cost ₹1.35 crore. Together ₹7.35 crore for 40 cancers found, so about ₹18.4 lakh for each. And there’s a cost we can’t see in rupees: 498 healthy families who are afraid for weeks."],
    ["i", "Now look at people at higher risk.", "e2"],
    ["c", "300 have cancer, and the test finds 240. Of the 9,700 healthy people, 485 get an alarm by mistake. So 725 alarms, and 240 are real. That’s one in three.\n\nThe tests cost ₹6 crore and the scans ₹1.81 crore, together ₹7.81 crore for 240 cancers found. That’s about ₹3.3 lakh for each, less than a fifth. It’s the same test, and it does six times as much good."],
    ["i", "The marketing head says: “But the other group is five times as big. We’re leaving money on the table.”"],
    ["c", "I’d say: yes, this year. Next year, a newspaper writes about a healthy grandmother who thought for six weeks that she’d die, and it was our test. A laboratory lives from one thing, that people believe its results. We’d risk that for all our other tests as well.\n\nAnd doctors decide whether this test has a future. If we sell it only where it helps, they’ll recommend it. If we sell it to everyone, they’ll warn against it."],
    ["i", "So how would you launch it for the people at higher risk?"],
    ["c", "I’d sell the whole way, not just the test. Before it, six questions decide whether someone belongs to the higher-risk group. If not, we don’t sell it to them. After an alarm, a doctor calls the same day and explains that two out of three alarms are nothing. The scan is booked within three days and is already paid for.\n\n725 scans for 10,000 people cost about ₹1,800 for each person tested. So I’d charge ₹7,800 for everything. Nobody should have to look for ₹25,000 in the worst week of their life."],
    ["i", "And someone whose test shows nothing?"],
    ["c", "They have to know that it isn’t a promise. In this group, 60 of 300 cancers are missed. So the letter has to say: “Go on with your normal check-ups, and see a doctor if something changes.”"],
    ["i", "Your recommendation?"],
    ["c", "No, not to everyone over 50. Of 100 alarms, 93 would be false, and each cancer found would cost about ₹18 lakh.\n\nOffer it to people over 50 at higher risk. There, one alarm in three is real, and a cancer found costs ₹3.3 lakh. Sell it through doctors for ₹7,800, with the scan included and a doctor’s call on the same day. Start in two cities with 3,000 people and follow every one of them for a year. If the test proves as good as we think, the results will bring us more customers than any advertisement."]
  ],
  takeaways: [
    "When an illness is rare, most alarms of a good test are false.",
    "Count people instead of percentages. It makes the result easy to see.",
    "The same test can do good in one group and harm in another. Choose the group first.",
    "Design what happens after a bad result before you sell the first test."
  ]
},

{
  id: "foldable",
  prompt: "A phone maker has a folding phone that could be in the shops in October, just before Diwali. In tests, 6% of the hinges break within a year. By March, that would be fixed. Should it launch now or wait?",
  exhibits: {
    e1: { title: "Exhibit 1: Two dates", head: ["Item", "October", "March"], rows: [["Phones sold in the first year", "4 lakh", "3 lakh"], ["Hinges that break within a year", "6%", "1%"]], note: "Each phone leaves ₹12,000. A broken one costs ₹15,000 to repair. A rival is expected to launch in January." },
    e2: { title: "Exhibit 2: Our normal phones", head: ["Item", "Number"], rows: [["Sold a year", "2 crore"], ["Left on each", "₹1,500"]], note: "A rival once launched a phone that often broke. It was in the news for weeks, and its other phones sold 3% less for a year." }
  },
  flow: [
    ["c", "Before any number: what happens when a hinge breaks? Does the phone stop folding, or can someone get hurt, for example from sharp glass or a damaged battery? If anyone can get hurt, we don’t launch, and we don’t need a calculation.\n\nIf it’s only a nuisance, I’d like to know what we gain by being early and what a repair costs."],
    ["i", "Nobody gets hurt. The phone just doesn’t close any more. Here are both dates.", "e1"],
    ["c", "October: 4 lakh × ₹12,000 = ₹480 crore. 6% break, so 24,000 phones at ₹15,000, which is ₹36 crore. That leaves ₹444 crore.\n\nMarch: 3 lakh × ₹12,000 = ₹360 crore. 1% break, 3,000 phones, ₹4.5 crore. That leaves ₹355.5 crore.\n\nSo October is ahead by ₹88.5 crore, even after we’ve repaired every broken phone."],
    ["i", "Then October it is."],
    ["c", "They tell others, and some of them make videos. The folding phone is new and expensive, so everyone will be watching. My concern isn’t the ₹36 crore for repairs. It’s what people will think about all our other phones. Do we know what that’s worth?"],
    ["i", "This is our main business, and what happened to a rival.", "e2"],
    ["c", "2 crore phones × ₹1,500 is ₹3,000 crore a year. 3% of that is ₹90 crore, just as much as the whole advantage of October.\n\nSo if we’re sure to have such a scandal, both dates are equal. If the chance is one in two, October is still ahead by about ₹43 crore. But the folding phone is a small part of the company, and we’d put the large part at risk for it."],
    ["n", "The candidate compared the risk with the gain, not with zero. And they noticed which of the two businesses matters more."],
    ["i", "The head of sales says a rival launches in January. If we wait, we’ll look like someone who copies."],
    ["c", "Two things: the attention before Diwali, and being seen as the first. The 1 lakh fewer phones already include that. But a first phone that breaks isn’t a victory. If the rival’s hinge is no better than ours, waiting may even help us, because then they’ll be in the news and not us.\n\nStill, I’d like to have both: be first, and not have 24,000 broken phones."],
    ["i", "How?"],
    ["c", "With a small launch. We sell 40,000 phones in October, by invitation, to our best customers. We tell them openly: “You’re the first. If anything breaks, we bring you a new one the next day.” 6% of 40,000 is 2,400 phones, and that we can handle well.\n\nWe’re first, before the rival. We learn how people really use the hinge. And something that’s hard to get makes people curious. In March, everyone else can buy the better version."],
    ["i", "And in money? Assume 3.3 lakh more phones from March, because people have already heard about it."],
    ["c", "October: 40,000 × ₹12,000 = ₹48 crore, minus 2,400 × ₹15,000 = ₹3.6 crore. That’s ₹44.4 crore.\nMarch: 3.3 lakh × ₹12,000 = ₹396 crore, minus 3,300 × ₹15,000, about ₹5 crore. That’s ₹391 crore.\n\nTogether about ₹435.5 crore. That’s only ₹8.5 crore less than the big launch in October, with a tenth of the broken phones at the start."],
    ["i", "Your recommendation for the board?"],
    ["c", "Do both, in two steps. In October, sell 40,000 phones by invitation, and replace every broken one the next day. In March, launch the improved version for everyone.\n\nA big launch in October looks better by ₹88.5 crore. But 24,000 broken phones could cost us 3% of our normal sales, which is ₹90 crore, and that business is far more important. In two steps we’re first, we earn nearly as much, and we risk little. Three things have to be ready: a replacement within a day in ten cities, an honest sentence about the hinge for the invitation, and a rule. If more than 8% break by January, we move March back."]
  ],
  takeaways: [
    "Ask first whether anyone can get hurt. That ends the discussion or starts it.",
    "Compare what you gain from being early with what you put at risk elsewhere.",
    "A small launch can give you most of the benefit and little of the danger.",
    "Tell early customers the truth, and look after them very well."
  ]
},

{
  id: "herbal",
  prompt: "India’s second-largest toothpaste maker has a herbal toothpaste ready for launch. The marketing team expects to sell 3 crore tubes a year. The finance head says it’ll only take buyers from our own brands. Who’s right?",
  exhibits: {
    e1: { title: "Exhibit 1: Where 100 herbal tubes would come from", head: ["Taken from", "Tubes", "Such a tube leaves us now"], rows: [["Rival brands", "45", "₹0"], ["Our normal toothpaste", "45", "₹15"], ["Our premium toothpaste", "10", "₹30"]], note: "A herbal tube leaves ₹22. Advertising for it costs ₹30 crore a year." },
    e2: { title: "Exhibit 2: Shops give us eight places on the shelf. One product must go.", head: ["Our smaller products", "Tubes a year", "Left on a tube", "Buyers who’d take another of ours"], rows: [["Strawberry for children", "40 lakh", "₹12", "30%"], ["Whitening", "50 lakh", "₹25", "40%"], ["Salt", "60 lakh", "₹10", "80%"], ["Gel", "90 lakh", "₹14", "50%"]] }
  },
  flow: [
    ["i", "How would you settle this argument?"],
    ["c", "I’d count what it brings the whole company, not the product. That’s what a herbal tube leaves, minus what we lose because people buy fewer of our other tubes, minus the advertising. The question is where the 3 crore tubes come from.\n\nThen two more things. What happens if we don’t launch it? And what does it do in the shop, because the shelf doesn’t get longer?"],
    ["i", "Good. Here’s where the tubes would come from.", "e1"],
    ["c", "3 crore tubes × ₹22 = ₹66 crore.\n45% come from our normal toothpaste: 1.35 crore × ₹15 = ₹20.25 crore lost.\n10% come from our premium one: 30 lakh × ₹30 = ₹9 crore lost.\n\nThat leaves ₹36.75 crore. After ₹30 crore for advertising, it’s ₹6.75 crore a year. So both are right. It takes more than half of its buyers from us, and it still brings a little."],
    ["i", "The finance head leans back: “₹6.75 crore. For all that work?”"],
    ["c", "I’d ask him what happens if we don’t. People want herbal toothpaste, and others will sell it to them. Every buyer we “take from ourselves” is one a rival could take. It’s better if they move to our herbal tube, which leaves ₹22, than to a rival’s, which leaves us nothing. How many would we lose if a rival came first?"],
    ["i", "Marketing thinks 5% of the 20 crore normal tubes we sell a year."],
    ["c", "5% of 20 crore is 1 crore tubes. At ₹15 each, we’d lose ₹15 crore a year if we do nothing. So launching brings ₹6.75 crore instead of minus ₹15 crore. That’s a difference of ₹21.75 crore a year."],
    ["n", "The first sum compares with today, the second with what would really happen. The second is the one a board should decide on."],
    ["i", "Now the shelf. Shops won’t give us a ninth place. Which product goes?", "e2"],
    ["c", "We lose only the buyers who don’t take another of our tubes.\n\nStrawberry: 40 lakh × 70% × ₹12 = ₹3.36 crore.\nWhitening: 50 lakh × 60% × ₹25 = ₹7.5 crore.\nSalt: 60 lakh × 20% × ₹10 = ₹1.2 crore.\nGel: 90 lakh × 50% × ₹14 = ₹6.3 crore.\n\nSalt should go. Strawberry sells fewer tubes, but its buyers have nowhere to go within our range. Four out of five salt buyers stay with us, and I’d guess that many of them will like the herbal one."],
    ["i", "Can you do something so that fewer buyers come from our own brands?"],
    ["c", "Yes, by making it look different from what our buyers have now. If it’s called “our brand, now herbal”, we invite our own customers to switch. A separate name and a pack that looks like an old remedy speak to people who buy herbal brands today.\n\nAnd I’d ask a little more than for our normal tube, because then a buyer who moves over leaves us more and not less. If only 35 of 100 tubes come from our normal toothpaste and 55 from rivals, that’s ₹4.5 crore more a year."],
    ["i", "Please tell the two of them who’s right."],
    ["c", "You’re both right. More than half of the buyers come from our own brands, and still it’s worth launching. It brings ₹6.75 crore a year compared with today. Compared with a rival doing it first, it’s ₹21.75 crore.\n\nTake the salt toothpaste off the shelf to make room, which costs only ₹1.2 crore. Give the herbal one its own name and a slightly higher price, so that it takes more from rivals and less from us. Start in the two states where herbal brands sell best. After six months, ask 1,000 buyers what they used before. If more than 60 of 100 came from us, change the message before you go to the rest of the country."]
  ],
  takeaways: [
    "Count what a new product takes from your own, at what each of those leaves you.",
    "Compare with what happens if you don’t launch. A rival may not wait.",
    "When space is limited, remove the product whose buyers will stay with you.",
    "The smallest product isn’t always the right one to drop."
  ]
},

{
  id: "aitutor",
  prompt: "A start-up has built an AI tutor that helps pupils in classes 8 to 10 with maths. In tests it works well. The founders have money for one year and ask whether to sell it to parents or to schools. What do you say?",
  exhibits: {
    e1: { title: "Exhibit 1: Two ways to sell", head: ["Item", "To a parent", "To a school with 800 pupils"], rows: [["Price", "₹300 a month", "₹600 a pupil and year"], ["Cost of the AI and support", "₹60 a month", "₹150 a pupil and year"], ["Winning the customer, once", "₹1,500", "₹60,000"], ["The customer stays", "6 months", "4 years"]] },
    e2: { title: "Exhibit 2: Pupils who still use it every week after three months", head: ["How they got it", "Share"], rows: [["A parent bought it", "22%"], ["The school bought it, teachers got no training", "15%"], ["The school bought it, teachers give homework with it", "70%"]] }
  },
  flow: [
    ["c", "I’d compare them on four points. What does a customer bring over the whole time, minus what it costs to win one? How long does it take until they say yes and pay? Do pupils really use it, because a tutor nobody opens gets cancelled? And what does each way need that a small team may not have?\n\nThere’s one difficulty. Neither the parent nor the school is the one who has to sit down and practise. That’s the pupil."],
    ["i", "Good. Here’s the money.", "e1"],
    ["c", "Parent: ₹240 a month for six months is ₹1,440, minus ₹1,500 to win them. That’s a loss of ₹60.\n\nSchool: 800 pupils × ₹450 = ₹3.6 lakh a year. Over four years that’s ₹14.4 lakh, minus ₹60,000, so ₹13.8 lakh.\n\nIt looks clear. Parents don’t pay for themselves, schools do. But that depends on schools really staying for four years."],
    ["i", "You asked whether pupils use it. Here’s what we saw.", "e2"],
    ["c", "Not who pays. It’s the teacher. With homework from the teacher, 70% use it every week. Without, it’s 15%, even less than when a parent bought it.\n\nAnd no school pays a second time for something that 15% of its pupils use. So without training for the teachers, a school stays for one year and not for four. Then ₹3 lakh is left, not ₹13.8 lakh."],
    ["n", "The candidate went back to the first table and changed it. The four years were an assumption, and the second exhibit showed what it depends on."],
    ["i", "Training the teachers costs ₹50,000 a year for each school. Is that worth it?"],
    ["c", "With training: ₹13.8 lakh − 4 × ₹50,000 = ₹11.8 lakh over four years. Without: ₹3.6 lakh − ₹60,000 = ₹3 lakh, and then the school is gone. So it’s worth almost four times as much. Training isn’t an extra. It’s part of the product."],
    ["i", "So, schools with training. The founders have ₹3 crore and spend ₹25 lakh a month."],
    ["c", "₹3 crore ÷ ₹25 lakh is 12 months. That’s what worries me now. Schools buy once a year, before the school year starts, and it often takes months until the principal, the owner and the maths teachers all agree. If we miss this spring, the next chance comes when the money is gone.\n\nSo the best customer is also the slowest one. The plan has to survive the wait."],
    ["i", "What can they do about that?"],
    ["c", "Two things. First, ask schools to pay half when they sign. 30 schools × 800 pupils × ₹600 is ₹1.44 crore a year, and half of that is ₹72 lakh, almost three more months.\n\nSecond, the parents come back in through the school. The school pays for homework in class. For ₹150 a month, parents can add practice at home before exams. We don’t have to win them, because they already know it from their child. If one in ten does it, that’s 80 parents. After ₹30 a month for the AI, ₹120 is left for ten months. That’s ₹96,000 a year for each school, without any advertising."],
    ["i", "Any risk you’d tell the founders about?"],
    ["c", "Yes: a wrong answer. If the tutor explains something wrongly, the teacher will notice, and we lose the person who makes it work. So teachers need a button to report mistakes, and an answer the same day. And they’re children, so we keep as little as possible about them, and never sell it."],
    ["i", "What’s your advice?"],
    ["c", "Sell to schools, but only together with training for the teachers. A school that uses it well leaves about ₹11.8 lakh over four years. A parent won by advertising leaves nothing.\n\nYou have 12 months of money and schools decide in spring, so speed counts. Sign 30 schools before the new school year and ask for half of the price at once. Begin with schools where a maths teacher is already excited, not with those where only the owner is. Let parents add practice at home for ₹150 a month. The number to watch is the share of pupils who use it every week. Below 50%, somebody from the team should be sitting in that school the next day."]
  ],
  takeaways: [
    "The one who pays, the one who decides and the one who uses it can be three different people.",
    "How long a customer stays depends on whether the product gets used.",
    "Compare how long customers take to decide with how long your money lasts.",
    "One customer can open the door to another. Here, the school leads to the parents."
  ]
}

], {
"millet": [
  ["clarifying", "Recap, then ask why this product and why now."],
  ["structuring", "Lay out the launch plan, starting with the customer."],
  ["insight", "Choose a price and defend it with a comparison."],
  ["math", "How many packs cover the marketing?", { q: "Packs a year, in crore", v: 2, tol: 0 }],
  ["analysis", "Is that a lot? Compare it with something we already know."],
  ["insight", "Pick the channels, and say which comes first."],
  ["analysis", "What would you measure in the first three months?"],
  ["synthesis", "Summarise the launch in under a minute."]
],
"steelbottle": [
  ["structuring", "“Another bottle” isn’t an idea yet. What do you have to decide?"],
  ["analysis", "Which group would you choose?"],
  ["math", "How many bottles must we sell in the first year to cover the launch?", { q: "Bottles to sell in the first year, in lakh", v: 1.39, tol: 0.03 }],
  ["insight", "Solve the two problems, and think about who chooses."],
  ["math", "Say half of the parents buy one new lid for ₹90, and ₹50 of that is left for us. What does that do to the number you need?", { q: "Bottles to sell then, in lakh", v: 1.22, tol: 0.03 }],
  ["synthesis", "For whom, with what, how many, when and where."]
],
"batter": [
  ["structuring", "What’s special about something that keeps for five days?"],
  ["math", "What’s left on these 100 pouches?", { q: "Left on 100 pouches when 20 come back, in ₹", v: 1060, tol: 0 }],
  ["math", "Find the share where both sides are equal.", { q: "Share not sold at which nothing is left, in %", v: 34.7, tol: 0.8 }],
  ["math", "Which shops would you take? With large and middle-sized shops only, and ₹12 lakh of fixed costs a month, what’s left?", { q: "Left a month after fixed costs, in ₹ lakh", v: 7.2, tol: 0.3 }],
  ["insight", "Is there another way to reach the same people?"],
  ["synthesis", "Launch or not, where first, and which number to watch."]
],
"teencard": [
  ["clarifying", "What does the CEO want from it? And what are the rules for children?"],
  ["math", "How long until the ₹300 is earned back from the card alone?", { q: "Months to earn back ₹300", v: 100, tol: 0 }],
  ["math", "What does one teenager save the bank later?", { q: "Saved later for each teenager won today, in ₹", v: 800, tol: 0 }],
  ["insight", "Can you make the ₹300 smaller? Who else is involved?"],
  ["communication", "We’re talking about children. Where do you draw the line?"],
  ["synthesis", "Who’s right? Then what to launch, and for whom first."]
],
"refill": [
  ["math", "Litres a month to pay for the machine.", { q: "Litres a month to pay for the machine", v: 80, tol: 0 }],
  ["analysis", "What does it say? Look at how it changes over time."],
  ["insight", "What’s the main reason, and would advertising change it?"],
  ["insight", "How do you bring the refill to the bottle?"],
  ["math", "What does the company gain or lose in a year?", { q: "Gain a year, in ₹ crore", v: 3, tol: 0.05 }],
  ["synthesis", "500 machines or not? What instead, and how do you test it this time?"]
],
"gigcard": [
  ["structuring", "What would you need to know before deciding?"],
  ["math", "Narrow down from 1 crore workers. State each assumption.", { q: "Cards in three years, in lakh", v: 3, lo: 1, hi: 8 }],
  ["math", "A quick one.", { q: "Yearly profit, in ₹ crore", v: 45, tol: 0 }],
  ["analysis", "Stress-test it. What if losses are three times as high?"],
  ["insight", "How would you keep those losses down?"],
  ["synthesis", "Launch or not? Set a condition for growing it."]
],
"fleetscooter": [
  ["structuring", "Who uses it, who pays for it, and what has to be true for them?"],
  ["math", "Compare the total cost over three years.", { q: "Saved with the electric one in three years, in ₹ lakh", v: 1.21, tol: 0.01 }],
  0,
  ["insight", "Why would a sensible rider still say no?"],
  ["math", "First our cost for a day, then what a rider pays today. Then choose.", { q: "Our cost for one day, in ₹", v: 220, tol: 2 }],
  ["insight", "Look at when they work."],
  ["analysis", "Who pays the riders every week?"],
  ["synthesis", "Say what you offer, to whom, for how much, and where you start."]
],
"hearing": [
  ["analysis", "How far does the price take you?"],
  ["insight", "Who notices first that someone doesn’t hear well?"],
  ["math", "What’s left on 1,000 buyers in each group?", { q: "Left on 1,000 buyers with the call, in ₹ lakh", v: 22.5, tol: 0.1 }],
  ["math", "Use what’s left on one buyer with the call.", { q: "Buyers needed in the first year, in lakh", v: 1.33, tol: 0.03 }],
  ["analysis", "Think of a doctor who reads your advertisement."],
  ["synthesis", "The three things it has to get right, and the first step."]
],
"plantkebab": [
  ["clarifying", "“Poor” in what way? And what did the company promise people?"],
  ["analysis", "Where’s the problem: in trying it or in coming back?"],
  ["insight", "What did the company misunderstand?"],
  ["structuring", "Where do people who eat meat decide what to eat? Compare a few places."],
  ["math", "What’s left in a year?", { q: "Left a year from restaurants and canteens, in ₹ crore", v: 3.96, tol: 0.05 }],
  ["analysis", "Compare, and say what would make it safer."],
  ["insight", "When would you come back, and with what message?"],
  ["synthesis", "Stop or change? Name the change, the number and the first step."]
],
"rainpolicy": [
  ["structuring", "Look at it from both sides."],
  ["math", "What does the insurer pay a vendor in an average year, and what must the policy cost?", { q: "Paid to one vendor in an average year, in ₹", v: 11200, tol: 0 }],
  ["insight", "What is insurance good for, and what isn’t it good for?"],
  ["math", "Take ₹200 a month. How much can the policy pay on each of the four days?", { q: "Paid on each of these days, in ₹", v: 450, tol: 0 }],
  ["math", "Compare what the insurer keeps in a year for its costs.", { q: "Kept a year at ₹200 a month, in ₹ crore", v: 4.2, tol: 0.05 }],
  ["insight", "When one vendor is hit, who else is hit?"],
  ["synthesis", "Describe the policy in one line, then the numbers and the start."]
],
"batteryswap": [
  ["structuring", "A service like this needs drivers and stations at the same time. What do you have to work out?"],
  ["math", "How much more does a driver take home on a day with swapping?", { q: "More for the driver a day, in ₹", v: 345, tol: 0 }],
  ["math", "How many swaps a day does it need to pay for rent and staff?", { q: "Swaps a day for rent and staff", v: 33, tol: 1 }],
  ["insight", "Something wears out. What does it cost for each swap?"],
  ["math", "What about ₹120 a swap? Check both sides.", { q: "Swaps a day for rent and staff at ₹120", v: 40, tol: 1 }],
  ["insight", "How does an electric rickshaw move through a city?"],
  ["analysis", "What does a station cost, and what do you keep in reserve?"],
  ["synthesis", "Where, how, at what price, and what they must not forget."]
],
"cancertest": [
  ["structuring", "Think about the person who takes the test, not only about the business."],
  ["math", "Of all the people who get an alarm, how many really have cancer?", { q: "Alarms that are real, in %", v: 7.4, tol: 0.4 }],
  ["insight", "How can both be true? Explain it so that anyone understands."],
  ["math", "Count the tests and the scans.", { q: "Cost for each cancer found, in ₹ lakh", v: 18.4, tol: 0.3 }],
  ["math", "Do the same for this group.", { q: "Cost for each cancer found in this group, in ₹ lakh", v: 3.3, tol: 0.1 }],
  ["communication", "He’s thinking of this year. What would you say?"],
  ["insight", "The worst moment is the call after an alarm. How do you design that?"],
  0,
  ["synthesis", "Would you sell it to everyone over 50? For whom, how, and at what price?"]
],
"foldable": [
  ["clarifying", "What does “break” mean? Ask the most important question first."],
  ["math", "What’s left in the first year for each date, and how large is the difference?", { q: "Advantage of October, in ₹ crore", v: 88.5, tol: 1 }],
  ["insight", "24,000 people with a broken phone. What do they do, besides sending it in?"],
  ["math", "What if the same thing happened to us?", { q: "Lost on normal phones, in ₹ crore", v: 90, tol: 0 }],
  ["analysis", "He has a point. What exactly do you lose by coming second?"],
  ["insight", "Between “now” and “later” there’s something else. How can you be first without being big?"],
  ["math", "Add the small start and the launch in March.", { q: "Left from both together, in ₹ crore", v: 435.5, tol: 2 }],
  ["synthesis", "Now or later? Give one clear answer and what you’d prepare."]
],
"herbal": [
  ["structuring", "What does a new product bring the company, once everything is counted?"],
  ["math", "What does the launch really bring in a year?", { q: "Real gain a year, in ₹ crore", v: 6.75, tol: 0.1 }],
  ["insight", "He compares it with today. What if today isn’t an option?"],
  ["math", "Compare launching with a rival doing it.", { q: "Better a year than if a rival does it, in ₹ crore", v: 21.75, tol: 0.1 }],
  ["math", "For each one, work out what you lose when its place is gone.", { q: "Smallest loss a year, in ₹ crore", v: 1.2, tol: 0.02 }],
  ["insight", "Think about name, price and message."],
  ["synthesis", "Close the argument, then the decision and what you’d watch."]
],
"aitutor": [
  ["structuring", "Compare the two customers. And don’t forget who has to use it."],
  ["math", "What’s left on a parent and on a school over the whole time?", { q: "Left on one school over four years, in ₹ lakh", v: 13.8, tol: 0.1 }],
  ["insight", "What decides whether pupils use it, and what follows for the school?"],
  ["math", "Compare four years with training to one year without.", { q: "Left on a school with training, in ₹ lakh", v: 11.8, tol: 0.1 }],
  ["analysis", "How long does the money last, and how long does a school take to decide?"],
  ["insight", "How can a school bring money earlier, and what role is left for the parents?"],
  0,
  ["synthesis", "Parents or schools? Say how, by when, and what must happen first."]
]
});
