// CaseKraft written cases: ma. Original examples written for this site, in the style of consulting-club casebooks.
// None of the text comes from a casebook, and the companies are made up. mocks.js has the title, level and length of each case.
// flow lines: ["i", text] interviewer, ["c", text] a strong answer, ["n", text] coach’s note; a third item names an exhibit shown after the line.
// Below the cases: what to ask the student at each turn, in order: [skill, instruction, check?]. 0 marks a turn that needs no answer.
// check: { q: what to enter, v: the answer, tol: how far off is still right } or { q, v, lo, hi } for an open estimate.
window.CK_PLAY([

{
  id: "pharmacy",
  prompt: "Your client has 40 pharmacies in Kerala. A family that owns ten more in the same region wants to retire and asks ₹12 crore for them. Your client wants its money back within five years. Should it buy?",
  exhibits: {
    e1: { title: "Exhibit 1: The ten pharmacies in a year (₹ crore)", head: ["Item", "Amount"], rows: [["Sales", "30.0"], ["Cost of the medicines", "25.5"], ["Staff, rent and office", "3.3"], ["Profit", "1.2"]] },
    e2: { title: "Exhibit 2: What changes if we own them", head: ["Item", "Change"], rows: [["We buy for 50 shops, not 10", "medicines cost 3% less"], ["One office is enough for all", "saves ₹0.4 crore a year"], ["Some customers leave with the family", "5% of sales are lost"]] }
  },
  flow: [
    ["i", "What do you want to know before you say yes to a price?"],
    ["c", "Three things. What do the ten shops earn on their own? What would they earn as part of our chain, because we may buy cheaper and need only one office? And what could we lose, such as customers who come because they know the family?\n\nThen I’d compare the price with what else we could do with ₹12 crore, for example open new shops ourselves."],
    ["i", "Good. Here’s how they do on their own.", "e1"],
    ["c", "They earn ₹1.2 crore a year, so ₹12 crore is ten years of profit. On their own that’s too much for us, since we want the money back within five. So it depends on what we can add.\n\nWhat I notice is that medicines are ₹25.5 crore of ₹30 crore in sales. Even a small discount there is worth more than anything we could save on staff."],
    ["i", "Here’s what our team expects.", "e2"],
    ["c", "3% of ₹25.5 crore is about ₹0.77 crore a year. That alone raises their profit by almost two thirds."],
    ["i", "And all three changes together?"],
    ["c", "₹1.2 crore plus ₹0.77 crore for medicines plus ₹0.4 crore for the office is ₹2.37 crore.\n\nLost customers: 5% of ₹30 crore is ₹1.5 crore of sales. We don’t need to buy medicines for those, so we lose only the 15% we earn on them, ₹0.23 crore. That leaves ₹2.14 crore a year."],
    ["n", "When sales are lost, count only what was earned on them. Taking away the full ₹1.5 crore is a common mistake."],
    ["i", "So buy or not?"],
    ["c", "At ₹12 crore it takes 12 ÷ 2.14, about 5.6 years. To have the money back within five years, we shouldn’t pay more than 5 × ₹2.14 crore = ₹10.7 crore."],
    ["i", "The family says ₹12 crore or nothing."],
    ["c", "Then let’s talk about how we pay, not only how much. ₹10 crore now, and ₹2 crore after two years if at least 95% of the sales are still there. The family gets its price if it helps us keep the customers. I’d also ask one of them to stay in the shops for the first six months and introduce our people. The customers who leave are our biggest risk, and the family can do more about that than we can."],
    ["i", "Please conclude."],
    ["c", "Yes, buy them, for ₹10 crore now and up to ₹2 crore after two years if customers stay. On their own the shops earn ₹1.2 crore. With us it’s about ₹2.1 crore, mostly because we buy medicines 3% cheaper.\n\nCheck one thing before you sign: ask your three largest suppliers whether they’ll really give that discount for ten more shops. And keep the name over the door for the first year. People don’t like it when their pharmacy changes overnight."]
  ],
  takeaways: [
    "Work out what a business is worth alone, and then what it’s worth to you.",
    "Look for the largest cost. A small saving there beats a large one elsewhere.",
    "If you lose sales, you also save the cost of the goods.",
    "A part of the price that’s paid later, and only if things go well, brings both sides together."
  ]
},

{
  id: "hotellaundry",
  prompt: "Your client owns nine hotels in Goa and sends all its sheets and towels to an outside laundry. The owner of the laundry is retiring and offers it to the hotels for ₹5 crore. Should they buy it?",
  exhibits: {
    e1: { title: "Exhibit 1: The laundry in a year (₹ crore)", head: ["Item", "Amount"], rows: [["Paid by our hotels", "6.0"], ["Paid by other hotels", "4.0"], ["Staff", "4.5"], ["Water, power and soap", "2.5"], ["Rent and vans", "1.4"]] }
  },
  flow: [
    ["c", "First, why would the hotels want to own a laundry? Is it about saving money, about clean sheets on time, or are they afraid of who comes next? And who else uses the laundry, because that decides what it’s worth?"],
    ["i", "They hope to save money, and they fear a new owner may raise prices. Here’s the laundry.", "e1"],
    ["c", "It takes in ₹10 crore and spends ₹4.5 crore + ₹2.5 crore + ₹1.4 crore = ₹8.4 crore. So it earns ₹1.6 crore, and ₹5 crore would be back in a bit more than three years. That sounds very good, if everything stays as it is."],
    ["i", "Will it?"],
    ["c", "I don’t think so. The other ₹4 crore comes from hotels that compete with ours. Would they send their sheets to a laundry that belongs to us? We’d know how full they are every single night. In high season they’d also wonder whose sheets are washed first. I think most of them would leave."],
    ["n", "This is the turning point. The profit the laundry shows today depends on not belonging to one of its customers."],
    ["i", "Say three quarters of that income goes, and costs fall by ₹1.6 crore."],
    ["c", "Income falls by ₹3 crore to ₹7 crore. Costs fall to ₹6.8 crore. That leaves ₹0.2 crore a year, so it would take 25 years to get ₹5 crore back. The machines wouldn’t even last that long."],
    ["i", "But the fear of higher prices is real. What would you do about it?"],
    ["c", "We’re 60% of the laundry’s business. That’s a strong position, and we don’t need to buy anything to use it. I’d offer the next owner a contract for five years. We promise our ₹6 crore a year, and they promise a price that rises only with wages and power, clean sheets by noon, and a fine if they’re late.\n\nFor a buyer, such a contract makes the laundry worth more. So the owner who’s retiring will help us get it."],
    ["i", "What do you tell the client?"],
    ["c", "Don’t buy it. The laundry earns ₹1.6 crore today, but only because other hotels use it too. If it belonged to you, most of them would leave, and about ₹0.2 crore would be left.\n\nWhat you need is a fair price and clean sheets on time, and a contract gives you both. Call the owner this week and offer to sign for five years with whoever buys the laundry. Ask for a lower price in return. Even 5% off would save you ₹0.3 crore a year, more than you’d earn as the owner. And find a second laundry for a tenth of your sheets, so that you never depend on just one."]
  ],
  takeaways: [
    "Ask why the client wants to own something. A contract may be enough.",
    "Some customers leave when a rival becomes the owner. Take them out of the numbers.",
    "A large customer has power. Use it before you spend money."
  ]
},

{
  id: "audiobooks",
  prompt: "Your client publishes Hindi books and has 2,000 titles. A small audiobook app is for sale for ₹30 crore. The owner thinks books and audio belong together. Should the publisher buy the app?",
  exhibits: {
    e1: { title: "Exhibit 1: The app today", head: ["Item", "Number"], rows: [["Listeners who pay", "1 lakh"], ["Each pays", "₹100 a month"], ["Paid on to publishers, speakers and app stores", "₹60 a month"], ["Team and technology", "₹3.6 crore a year"]] }
  },
  flow: [
    ["i", "Here’s the app. What do you make of the price?", "e1"],
    ["c", "₹40 is left for each listener and month. For 1 lakh listeners, that’s ₹4.8 crore a year. After ₹3.6 crore for the team and technology, ₹1.2 crore is left.\n\n₹30 crore is 25 years of profit. So the price only makes sense if the app grows a lot, or if we bring something that nobody else can."],
    ["i", "What could the publisher bring?"],
    ["c", "Three things. Our 2,000 titles: if they belong to us, we don’t have to pay another publisher for them. Our readers: we know who buys our books and can tell them about the app. And maybe our name with authors, who may prefer to give their audio rights to someone they trust.\n\nAnd I’d ask the opposite question too: which of these can we use without buying the app?"],
    ["i", "Good. We write to 10 lakh readers, and 3% of them would subscribe. With our own titles, ₹10 more is left for each listener a month. Recording our books costs ₹1 crore a year."],
    ["c", "30,000 of our readers join, so 1.3 lakh listeners. Each leaves ₹50 a month, so ₹7.8 crore a year. After ₹3.6 crore for the app and ₹1 crore for recordings, ₹3.2 crore is left.\n\nSo we’d make almost three times as much of it. But ₹30 crore would still take more than nine years to come back."],
    ["n", "The candidate counted what the publisher adds and still didn’t fall in love with the deal. The price has to stand up to the sum."],
    ["i", "You asked what we could do without buying it. Go on."],
    ["c", "The app needs good Hindi titles and new listeners, and we have both. We need someone with an app. That’s a contract, not a purchase.\n\nSuppose we give the app our titles and tell our readers about it, and it pays us ₹10 a month for each listener. With 1.3 lakh listeners that’s ₹1.56 crore a year. After ₹1 crore for recordings, we earn ₹0.56 crore, and we haven’t spent ₹30 crore."],
    ["i", "But as owners you’d earn ₹3.2 crore."],
    ["c", "₹3.2 crore − ₹0.56 crore = ₹2.64 crore a year more, for ₹30 crore. That’s more than eleven years. And we’d have to run a technology company, which we’ve never done. I’d rather begin with the contract."],
    ["i", "What if someone else buys the app next month?"],
    ["c", "Don’t buy the app now. Sign a contract instead. We give it our titles and our readers, and earn about ₹0.6 crore a year without ₹30 crore at risk.\n\nTo be safe if someone else buys it, put two things into the contract: it stays valid with a new owner, and we’re told first when the app is for sale and may match the price. After a year we’ll know how many of our readers really listen. If it’s far more than 3%, owning the app may be worth it, and then we’ll buy with numbers and not with a feeling."]
  ],
  takeaways: [
    "Divide the price by the yearly profit. It tells you what you have to believe.",
    "Ask what each side brings, and whether a contract would do the same job.",
    "Compare buying with the best other choice, not with doing nothing."
  ]
},

{
  id: "schoolbuy",
  prompt: "Your client runs 15 private schools in Maharashtra. It can buy another one in Nashik for ₹20 crore. The school has room for 1,500 pupils but only 900. Building a new school of that size would cost ₹28 crore. Is it a good buy?",
  exhibits: {
    e1: { title: "Exhibit 1: The school today", head: ["Item", "Number"], rows: [["Pupils", "900"], ["Fee", "₹60,000 a year"], ["Teachers, building and office", "₹4.8 crore a year"]], note: "Each extra pupil would cost about ₹12,000 a year, for books, meals and some more teaching." },
    e2: { title: "Exhibit 2: Why parents took their children out (last two years)", head: ["Reason", "Share"], rows: [["The head of the school left", "45%"], ["Teachers changed too often", "30%"], ["Moved away", "15%"], ["Too expensive", "10%"]] }
  },
  flow: [
    ["c", "₹20 crore for 1,500 places is cheaper than building for ₹28 crore. But places don’t earn money. Pupils do. So I’d ask three things. What does the school earn now? What would it earn if it were as full as our others? And why is it 40% empty? That third one matters most, because if parents have a good reason to stay away, we’d be buying the reason too."],
    ["i", "Here’s the school as it is.", "e1"],
    ["c", "900 pupils × ₹60,000 is ₹5.4 crore. Minus ₹4.8 crore leaves ₹0.6 crore a year. At that rate it would take 33 years to earn ₹20 crore back. So we’d be paying for the 600 empty places, and the question is whether we can fill them."],
    ["i", "Our other schools are 85% full, usually after three years."],
    ["c", "85% of 1,500 is 1,275 pupils, so 375 more. Each brings ₹60,000 and costs ₹12,000, so ₹48,000 is left. That’s ₹1.8 crore more, and ₹2.4 crore in total. Now the ₹20 crore takes a little over eight years to come back."],
    ["n", "Most costs of a school are there anyway. That’s why 375 more pupils turn ₹0.6 crore into ₹2.4 crore."],
    ["i", "You asked why it’s empty. We called the parents.", "e2"],
    ["c", "Three quarters left because of people: the head went away, and teachers kept changing. That’s good news for us, because it can be fixed. It would be worse if there were too few children in the area, or if families couldn’t pay.\n\nAnd it’s something a chain can do better than a single school. We can send a good head from one of our schools and offer teachers a career in 16 schools."],
    ["i", "So we pay the ₹20 crore?"],
    ["c", "I’d try to share that risk. The seller wants a price for a full school, and we see one that’s 60% full. So I’d offer ₹15 crore now, and another ₹5 crore when the school reaches 1,200 pupils. If the seller really believes in the school, that’s easy to accept. If they say no at once, we’ve learned something too."],
    ["i", "Please sum up for your client."],
    ["c", "Yes, buy it, but pay part of the price only when the school fills up: ₹15 crore now and ₹5 crore at 1,200 pupils.\n\nToday it earns ₹0.6 crore a year. As full as your other schools, it would earn ₹2.4 crore. Parents left because of the head and the teachers, and that’s something you know how to fix. Before you sign, find the new head, ideally someone from your own schools, and talk to the ten best teachers. In the first spring, invite the families who left. They know the building. They only need a reason to come back."]
  ],
  takeaways: [
    "Buying is cheaper than building only if you can fill it.",
    "Find out why something is cheap before you call it a bargain.",
    "When most costs are fixed, extra customers bring almost their full price.",
    "If a price depends on the future, pay part of it when the future arrives."
  ]
},

{
  id: "icecream",
  prompt: "Two sisters in Coimbatore have built a well-loved ice cream brand. A large food company offers them ₹40 crore for all of it. They’re proud, tired and unsure. Should they sell?",
  exhibits: {
    e1: { title: "Exhibit 1: The brand", head: ["Item", "Number"], rows: [["Sales", "₹25 crore a year"], ["Profit", "₹3 crore a year"], ["Growth of profit", "10% a year"], ["Money in the bank earns", "7% a year"]], note: "Brands like this usually sell for about 12 times their yearly profit." }
  },
  flow: [
    ["i", "Where do you start when the owners are your clients?"],
    ["c", "With them. A company sells when the price is right. A person sells when the life afterwards is right. So I’d ask each of them separately: do you want to stop working, or just work less? Do you need the money for something now? And how would you feel if the recipe changed?\n\nTwo sisters may well have two different answers, and it’s better to know that before we talk about a price."],
    ["i", "One wants to stop within two years. The other would like to go on, but not alone."],
    ["c", "Then I’d compare three choices: sell everything now, keep it and sell in five years, or sell a part to someone who helps. For each I’d look at the money they end up with, how sure it is, and whether it fits what each sister wants."],
    ["i", "Let’s do the money. Here’s the brand.", "e1"],
    ["c", "Profit grows by 10% a year: ₹3.3 crore, ₹3.6 crore, ₹4 crore, ₹4.4 crore and ₹4.8 crore. Together that’s about ₹20 crore. Selling in year five at 12 × ₹4.8 crore brings ₹58 crore. So ₹78 crore in total."],
    ["i", "And if they sell today and leave the money in the bank?"],
    ["c", "7% a year for five years makes about 1.4 times as much, so ₹56 crore.\n\nSo keeping it brings ₹22 crore more on paper. The offer is about 13 times today’s profit, which is a fair price for today. But it pays them nothing for the growth to come."],
    ["i", "So they should keep it?"],
    ["c", "Not so fast. The ₹56 crore is almost certain. The ₹78 crore needs five more good years. One failed summer, a problem with a cold chain, or a large company with 5,000 freezers next to ours can change it. If profit doesn’t grow at all, they end up with ₹15 crore of profit plus ₹36 crore, so ₹51 crore. That’s less than if they sell.\n\nAnd today everything they own is in one brand. One sister wants to stop. So the choice is between more money and a calm night."],
    ["n", "The candidate looked at a bad case as well. For people who have everything in one business, how sure the money is matters as much as how much it is."],
    ["i", "Is there something in between?"],
    ["c", "Freezers, trucks and shops all over South India. The sisters have the recipe and a name people love. So they could sell a part. For example, 40% for ₹16 crore, with an agreement that the partner sells the ice cream through its freezers. The sister who wants to stop can take most of that money. The other goes on and isn’t alone.\n\nAnd in five years they can sell the rest at a price that’s fixed today as 12 times profit. If the brand grows faster with the partner, both sides win."],
    ["i", "Your advice?"],
    ["c", "Don’t sell all of it, and don’t say no either. ₹40 crore is a fair price for today, but you’d give away the growth. If things go well, keeping the brand is worth about ₹78 crore in five years. If they don’t, about ₹51 crore.\n\nOffer them 40% for ₹16 crore, with the promise that your ice cream goes into their freezers. That lets one of you stop and the other go on. Before you talk to them, write down together the three things you’d never give up. I’d guess the recipe is one of them."]
  ],
  takeaways: [
    "When owners sell, ask about their lives before you ask about the price.",
    "Compare a sure amount with an unsure one, and look at a bad case too.",
    "Between “sell” and “keep” there’s often “sell a part”.",
    "A partner’s network can be worth more than their money."
  ]
},

{
  id: "cement",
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
  id: "petvet",
  prompt: "An investor wants to buy 30 animal clinics in Germany within two years and run them as one group. Most belong to vets who will retire soon. Does the plan make sense?",
  exhibits: {
    e1: { title: "Exhibit 1: One clinic in a year (thousand euros)", head: ["Item", "Amount"], rows: [["Paid by pet owners", "800"], ["Vets and assistants", "480"], ["Medicine and material", "120"], ["Rent and other costs", "100"]], note: "A clinic costs 600 to buy, six times its yearly profit." },
    e2: { title: "Exhibit 2: What changes in a group of 30 (thousand euros a year)", head: ["Item", "Change"], rows: [["Medicine and material", "15% cheaper for each clinic"], ["Bookkeeping and phone calls done together", "saves 12 for each clinic"], ["Head office for the whole group", "costs 900 in total"]] }
  },
  flow: [
    ["c", "I see three sources. Each clinic could earn more because it’s part of a group: cheaper medicine, less paperwork, better opening hours. The group could be sold later at a higher price than the single clinics cost. And there are risks that take something away, above all that vets or pet owners leave.\n\nI’d test the first one hardest, because it’s the only one that makes the clinics better."],
    ["i", "Here’s one clinic, and here’s what the group is supposed to change.", "e1"],
    ["c", "A clinic earns 800 − 480 − 120 − 100 = 100 thousand euros a year. May I see the changes?"],
    ["i", "Of course.", "e2"],
    ["c", "Medicine is 15% cheaper, which saves 18. Paperwork saves 12. But the head office costs 900 for 30 clinics, so 30 for each. That’s 100 + 18 + 12 − 30 = 100.\n\nSo the group gains nothing. The savings only pay for the head office. At 60 clinics it would be 115. With 30, the investor becomes busier but not richer."],
    ["n", "Small savings per clinic and a large head office: the two cancel each other out. Many plans to buy small companies look like this."],
    ["i", "The investor smiles and says: “Large groups are sold for ten times their profit. I pay six.”"],
    ["c", "30 clinics cost 30 × 600 thousand = 18 million euros. Together they earn 3 million a year, so at ten times that’s 30 million. A gain of 12 million euros, without a single clinic getting better."],
    ["i", "Isn’t that a good plan, then?"],
    ["c", "It works if someone pays ten times the profit in a few years. That depends on interest rates and on the mood of buyers, not on us. If it’s seven times, only 3 million is left for years of work. And if many investors have the same idea, the clinics themselves get more expensive.\n\nI’d take that gain if it comes. I wouldn’t build the plan on it."],
    ["i", "What could go wrong in the clinics?"],
    ["c", "The vet, not the sign on the door. If the old owner stops soon after the sale, many pet owners may look for someone else. Say the owner brings 40% of the income and half of those people leave. That’s 160 thousand euros less, and we’d save perhaps 24 on medicine. The profit of 100 is gone.\n\nSo the owner has to stay for two or three years and introduce a younger vet. I’d pay part of the price only after that time."],
    ["i", "And what would really make the clinics better?"],
    ["c", "Being there at night. An animal that gets hurt on Sunday evening is a big problem for its owner, and a single vet can’t be on duty every night. Five clinics in one region can share one emergency clinic. Young vets would like it too, because they’d have fixed hours. That helps with the real shortage in this business, which is people. If it brings 40 thousand euros more profit for each clinic, the plan works even at six times the profit."],
    ["i", "Your answer to the investor?"],
    ["c", "Yes, but not as it stands. Thirty clinics under one roof earn no more than thirty alone, because the head office eats the savings. The gain of 12 million euros comes only from selling at a higher price, and you don’t control that.\n\nBuy five clinics in one region first, not thirty all over the country. Pay 400 thousand now and 200 after three years, if the vet has stayed and handed over well. Open one emergency clinic for all five. If that brings the extra 40 thousand per clinic, go on to the next region."]
  ],
  takeaways: [
    "Check whether being larger really saves more than it costs to run.",
    "Buying at six times and selling at ten is a bet on the market, not an improvement.",
    "In a business built on trust, plan for the day the old owner leaves.",
    "Ask what several small companies can do together that none can do alone."
  ]
},

{
  id: "couriers",
  prompt: "Two parcel companies in South India want to join. Company A delivers 2 lakh parcels a day and Company B 1 lakh. A would pay ₹60 crore more than B is worth on its own. Is it worth that much?",
  exhibits: {
    e1: { title: "Exhibit 1: Where the two overlap", head: ["Item", "Number"], rows: [["Cities where both have a depot", "30"], ["Cost of one depot", "₹40 lakh a year"], ["Parcels a day in the areas where both deliver", "1.5 lakh"], ["Cost to bring one parcel to the door there, now", "₹20"], ["The same with one van for both", "₹16"]], note: "Count 300 delivery days a year." },
    e2: { title: "Exhibit 2: Customers of Company B", head: ["Customers", "Parcels a day", "Work with Company A as well?"], rows: [["Large online sellers", "60,000", "Yes, all of them"], ["Small shops", "40,000", "No"]], note: "A parcel leaves B ₹12 after the costs of delivering it." }
  },
  flow: [
    ["i", "Where should ₹60 crore of extra value come from?"],
    ["c", "From things they can do together and not apart. First, costs: one depot in a city instead of two, and one van in a street instead of two. A van with twice as many parcels drives only a little further. Second, sales: A could offer its customers the towns that only B reaches.\n\nAgainst that I’d set what we lose: customers who leave, and the cost and trouble of putting two companies together. The first year is usually harder than the plan says."],
    ["i", "Let’s take the costs first.", "e1"],
    ["c", "Depots: we close one in each of the 30 cities, so 30 × ₹40 lakh = ₹12 crore a year.\nVans: 1.5 lakh parcels a day × ₹4 × 300 days = ₹18 crore a year.\n\nTogether ₹30 crore a year. So the ₹60 crore would be back in two years, if nothing goes wrong."],
    ["i", "Now look at B’s customers.", "e2"],
    ["c", "On purpose. If one company has a strike or raises its prices, they send everything with the other. If A and B become one, they no longer have that safety. So they’ll look for a new second company and give it a part of their parcels, however good our service is."],
    ["n", "The candidate asked why customers behave as they do today. The merger takes away exactly the thing these customers want."],
    ["i", "Suppose they move a third of B’s parcels to someone else."],
    ["c", "A third of 60,000 is 20,000 parcels a day. At ₹12 each and 300 days, we lose ₹7.2 crore a year. So ₹22.8 crore of the ₹30 crore is left."],
    ["i", "Joining the two costs ₹15 crore once, for computers, new signs and people who have to leave. So?"],
    ["c", "₹60 crore plus ₹15 crore is ₹75 crore. At ₹22.8 crore a year, that’s 3.3 years. It’s worth it, but it isn’t the two years it looked like at first.\n\nAnd the ₹22.8 crore won’t be there on day one. If it takes a year to get there, we’re closer to four years. Still acceptable."],
    ["i", "The CEO wants to close all 30 depots within three months, before Diwali."],
    ["c", "I’d say: please not before Diwali. That’s when everyone sends parcels. If we move depots at that time, parcels get lost, and then small shops leave us too. They’re the customers who stay with us today.\n\nLet’s begin in January with three cities, learn what goes wrong, and do the other 27 by summer. We lose about ₹6 crore of savings by going slower. One bad Diwali would cost more."],
    ["i", "Your conclusion?"],
    ["c", "Yes, but there isn’t much room. Depots and vans save ₹30 crore a year. We lose about ₹7 crore, because large sellers want two independent companies. That leaves ₹22.8 crore a year for ₹75 crore, so about three to four years.\n\nTwo things must go right. First, call the ten largest sellers before the news is public. Offer them two separate delivery networks for a year, so that they don’t rush to a third company. Second, start after Diwali, city by city. And I wouldn’t go above ₹60 crore. If B asks for ₹90 crore, it takes almost five years, and then one mistake is enough to make it a bad deal."]
  ],
  takeaways: [
    "Count what a merger saves, and also which customers it drives away.",
    "Customers often use two suppliers on purpose. Joining them breaks that.",
    "Add the one-time costs, and remember that savings start late.",
    "The order and the timing of the steps can decide whether a merger works."
  ]
},

{
  id: "papermill",
  prompt: "A family group in Tamil Nadu owns a sugar factory, a power plant and a paper mill. The paper mill earns the least. A buyer offers ₹250 crore for it, and the finance head wants to sell. Should they?",
  exhibits: {
    e1: { title: "Exhibit 1: The three businesses (₹ crore)", head: ["Business", "Profit a year", "Money tied up in it"], rows: [["Sugar", "60", "400"], ["Power", "45", "300"], ["Paper", "15", "250"]] },
    e2: { title: "Exhibit 2: What the paper mill buys inside the group", head: ["Item", "Amount a year", "The mill pays", "Others would pay us"], rows: [["Cane waste from the sugar factory", "1.5 lakh tonnes", "₹3,000 a tonne", "₹1,000 a tonne"], ["Electricity from the power plant", "5 crore units", "₹7 a unit", "₹6 a unit"]] }
  },
  flow: [
    ["c", "An owner should sell a business when someone else pays more than it’s worth to the owner. So I’d compare the ₹250 crore with what the group would really lose.\n\nTo find that out, I’d look at three things: what the mill earns for the money tied up in it, how it’s connected with the sugar and the power business, and what the family would do with the ₹250 crore."],
    ["i", "Here are the three businesses.", "e1"],
    ["c", "Sugar: ₹60 crore on ₹400 crore is 15%.\nPower: ₹45 crore on ₹300 crore is 15%.\nPaper: ₹15 crore on ₹250 crore is 6%.\n\nOn this table, the finance head is right. But these three belong together. Paper can be made from what’s left of the sugar cane. So does the mill buy something from the other two, and at what price?"],
    ["i", "It does. Here’s what and at what price.", "e2"],
    ["c", "Without the mill, we’d sell the cane waste for ₹1,000 instead of ₹3,000. On 1.5 lakh tonnes, that’s ₹30 crore a year less. The electricity would bring ₹1 less on 5 crore units, so ₹5 crore.\n\nWith the mill’s own ₹15 crore, the group would lose ₹50 crore a year. That’s 20% on the ₹250 crore. The weakest of the three is in fact the strongest."],
    ["n", "Prices inside a group decide where profit shows up. Always ask who buys from whom, and what the price would be outside."],
    ["i", "So don’t sell?"],
    ["c", "Not for ₹250 crore as it is. But the ₹35 crore from waste and electricity doesn’t depend on who owns the mill. It depends on whether the mill goes on buying from us. If the buyer signs a contract for ten years at today’s prices, we keep the ₹35 crore and lose only ₹15 crore a year. Then ₹250 crore is almost 17 years of what we give up, and that’s a very good price."],
    ["i", "Why would a buyer sign that?"],
    ["c", "Because the mill needs the waste. Without it, they’d have to buy wood pulp and bring it over long distances. We’re next door. A long contract protects them as well. If they refuse, that tells us something: maybe they want to close the mill and use the land.\n\nI’d also want a minimum amount in the contract, and the right to buy the mill back if they stop."],
    ["i", "What would you tell the family?"],
    ["c", "Sell only together with a contract. On paper the mill earns ₹15 crore, 6% on your money. In truth it’s worth ₹50 crore a year to the group, because it pays more for your cane waste and electricity than anyone else.\n\nSo ask the buyer to take both at today’s prices for ten years, with a minimum amount. If they sign, sell. You keep ₹35 crore a year and get a very good price for the rest. If they don’t sign, keep the mill. The first step is simple: put the contract on the table before you talk about the price."]
  ],
  takeaways: [
    "Profit inside a group depends on the prices the parts charge each other.",
    "Ask what would really be lost, not what the table of results shows.",
    "A contract can keep the benefit even after the business is sold.",
    "If a buyer refuses a fair condition, find out why."
  ]
},

{
  id: "designagency",
  prompt: "A technology consulting firm wants to buy a design agency in Pune with 80 designers for ₹60 crore. The agency makes good money, and its clients love it. What would the firm really be buying?",
  exhibits: {
    e1: { title: "Exhibit 1: The agency in a year (₹ crore)", head: ["Item", "Amount"], rows: [["Paid by clients", "32"], ["Salaries", "20"], ["Office and other costs", "4"], ["Profit", "8"]] },
    e2: { title: "Exhibit 2: What happened in earlier deals of this kind", head: ["How the sellers were paid", "Designers who left within two years"], rows: [["Everything on the first day", "45%"], ["Half on the first day, half after three years if results are good", "15%"]] }
  },
  flow: [
    ["i", "So, what would they be buying?"],
    ["c", "People, and the trust of clients in those people. There’s no factory, just some computers and a rented office. Everything that’s worth ₹60 crore goes home at night and has to want to come back in the morning.\n\nSo I’d look less at last year’s profit and more at one question: who will still be here in two years, and who will the clients call?"],
    ["i", "How would you go about judging the price?"],
    ["c", "First, what does the agency earn if it goes on as today, and how many years of that are ₹60 crore? Second, what happens to that if designers leave? Third, what can the two do together that they can’t do alone, for example offer design to the firm’s own clients?\n\nAnd then how to pay, because that may decide who stays."],
    ["i", "Here’s the agency today, and what happened in earlier deals.", "e1"],
    ["c", "₹8 crore of profit, so ₹60 crore is seven and a half years. That’s fine if nothing changes. May I see the earlier deals?"],
    ["i", "Here.", "e2"],
    ["c", "Income falls by 45% to ₹17.6 crore, and salaries fall to ₹11 crore. The office still costs ₹4 crore. That leaves ₹2.6 crore. So nearly half of the people go, and two thirds of the profit goes with them. ₹60 crore would then be 23 years of profit."],
    ["n", "Office costs stay when people leave. That’s why profit falls faster than the number of designers."],
    ["i", "And with the second way of paying? The firm also expects 20 of its own clients to buy design for ₹50 lakh a year each, and 25% of that would be left as profit."],
    ["c", "Income falls to ₹27.2 crore and salaries to ₹17 crore. Minus ₹4 crore for the office, ₹6.2 crore is left. The new clients bring 20 × ₹50 lakh = ₹10 crore, and 25% of that is ₹2.5 crore. Together ₹8.7 crore a year. Then ₹60 crore is about seven years.\n\nSo how the sellers are paid makes a difference of ₹3.6 crore a year. That’s more than all the new clients bring."],
    ["i", "The founders say: “We want all of it on the first day.”"],
    ["c", "I’d say: you’re telling us that the team will stay and that clients love you. We believe you, and we’re ready to pay for it. Take ₹30 crore today and ₹36 crore in three years if the results are as good as you say. That’s ₹6 crore more than you asked for.\n\nIf they still say no, I’d ask what they know that we don’t."],
    ["i", "And the designers who aren’t founders? They get nothing from the sale."],
    ["c", "Because it stops feeling like their place. A new logo, forms to fill in every hour, a new boss who doesn’t draw. So I’d leave the name, the office and the way they work alone for at least two years.\n\nAnd I’d share some of the money. I’d set aside ₹3 crore for the fifteen designers whom clients ask for by name, paid after two years. That’s 5% of the price for the people who are most of the value."],
    ["i", "Your recommendation?"],
    ["c", "Buy it, but pay for the next three years and not for the last one. You’re buying 80 people. If they’re paid out on the first day, almost half may leave, and ₹8 crore of profit becomes ₹2.6 crore.\n\nPay ₹30 crore now and up to ₹36 crore in three years, and set aside ₹3 crore for the key designers. Keep the name and the office. Before you sign, have dinner with five of the designers, not only with the founders. If they ask what will change for them, you have to have a good answer."]
  ],
  takeaways: [
    "In a people business, the value can walk out of the door.",
    "How you pay can matter more than how much you pay.",
    "Profit falls faster than income when some costs stay.",
    "Think of the people who gain nothing from the sale. They decide whether it works."
  ]
},

{
  id: "labs",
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
  id: "fundexit",
  prompt: "Three years ago, an investment fund bought a snack maker for ₹200 crore: ₹80 crore of its own money and a loan of ₹120 crore. Now a large food company offers ₹400 crore. The fund had planned to sell in two years. Should it sell now or wait?",
  exhibits: {
    e1: { title: "Exhibit 1: The snack maker (₹ crore)", head: ["Item", "Today", "In two years (plan)"], rows: [["Profit a year", "40", "56"], ["Loan still to pay back", "80", "30"]], note: "Companies like this sell for about 10 times their yearly profit. The fund’s investors expect 20% a year." },
    e2: { title: "Exhibit 2: Two ways it could go", head: ["Case", "Chance", "Price in two years", "Loan left"], rows: [["The plan works", "60%", "₹560 crore", "₹30 crore"], ["Weaker sales, careful buyers", "40%", "₹400 crore", "₹30 crore"]] }
  },
  flow: [
    ["c", "The fund is our client, not the snack maker. So what counts is what’s left for the fund after the loan is paid back, and how fast its money grows. I’d ask two things. What do its investors expect in a year? And must the fund give the money back by a certain date, so that waiting has a limit?"],
    ["i", "They expect 20% a year, and there’s time. Here are the numbers.", "e1"],
    ["c", "Today: ₹400 crore minus the loan of ₹80 crore is ₹320 crore. The fund put in ₹80 crore, so its money is worth four times as much after three years.\n\nIn two years: 10 × ₹56 crore is ₹560 crore, minus ₹30 crore of loan leaves ₹530 crore. That’s 6.6 times its money."],
    ["i", "One partner says: “Four times in three years is 59% a year. If we wait, it’s only 46% a year over five years. So sell.” What do you think?"],
    ["c", "The numbers are correct, but they mix the past with the future. The first three years are over, and nobody can take them away. The question today is what the next two years bring on the money we could have now.\n\nWe’d leave ₹320 crore in the company and get ₹530 crore. That’s 66% in two years, or about 29% a year. This is what we have to compare with the 20% the investors expect. So if the plan works, waiting is better."],
    ["n", "This is the key idea of the case. Judge the next step by itself, not by the average since the beginning."],
    ["i", "“If the plan works” is a big if. We see two ways it could go.", "e2"],
    ["c", "If the plan works: ₹530 crore. If it doesn’t: ₹400 crore − ₹30 crore = ₹370 crore.\nOn average: 60% × ₹530 crore + 40% × ₹370 crore = ₹318 crore + ₹148 crore = ₹466 crore.\n\nFrom ₹320 crore to ₹466 crore is 46% in two years, about 21% a year. That’s just above the 20% the investors expect."],
    ["i", "So wait?"],
    ["c", "I wouldn’t wait for that. 21% is an average of a very good and a poor result. In four out of ten cases, we’d get ₹370 crore after two years, which is less than 8% a year. For carrying that risk, one extra point isn’t enough.\n\nAt ₹400 crore, selling and waiting are worth about the same to us. That’s useful to know. Every rupee above ₹400 crore makes selling clearly better."],
    ["i", "Would the buyer pay more?"],
    ["c", "I think so. The buyer is a large food company with its own trucks, and it’s already in every shop. If it saves ₹8 crore a year by delivering our snacks in its own trucks, the company earns ₹48 crore in its hands. At 10 times, that’s worth ₹480 crore to them.\n\nFor us it’s worth ₹400 crore, for them up to ₹480 crore. The price will be somewhere in between, and it depends on whether they think we have to sell. We don’t."],
    ["i", "What price would you ask for?"],
    ["c", "I’d ask for ₹450 crore and be happy with ₹440 crore. I’d show them our plan for the next two years, so that they see we can wait. And I’d invite one other food company to look at the business."],
    ["i", "Please sum up for the partners."],
    ["c", "Sell now, but not for ₹400 crore. Ask for ₹450 crore, and accept ₹440 crore.\n\nAt ₹400 crore, selling and waiting are equally good for us. Waiting brings about 21% a year on average, but in four out of ten cases much less. The buyer can save about ₹8 crore a year, so for them the company is worth up to ₹480 crore. At ₹440 crore we’d get ₹360 crore after the loan, four and a half times our money. If they stay at ₹400 crore, let’s wait six months and show them another good half-year. That costs us nothing."]
  ],
  takeaways: [
    "What’s already earned doesn’t matter for the next decision. Look only at the time ahead.",
    "Compare the extra return from waiting with what investors could get elsewhere.",
    "An average hides the bad case. Ask whether the reward is worth the risk.",
    "A buyer who can save costs can pay more. Work out what it’s worth to them."
  ]
},

{
  id: "roaster",
  prompt: "A large coffee company wants to buy a small roaster in Chikmagalur whose customers adore it. The price is ₹300 crore, and the roaster earns ₹12 crore a year. The CEO says: “With our trucks we’ll sell three times as much.” Is it a good deal?",
  exhibits: {
    e1: { title: "Exhibit 1: The roaster", head: ["Item", "Now", "CEO’s plan, in four years"], rows: [["Packs a year", "60 lakh", "1.8 crore"], ["Left on each pack", "₹30", "₹30"], ["Team and advertising a year", "₹6 crore", "₹10 crore"]] },
    e2: { title: "Exhibit 2: What customers told us", head: ["Question", "Answer"], rows: [["Would stop buying if it belonged to a large company", "25% of today’s customers"], ["New customers who’d otherwise buy our own brand", "30%"]], note: "A pack of our own brand leaves us ₹15." }
  },
  flow: [
    ["i", "Let’s begin with the plan. What would the roaster earn in four years if the CEO is right?", "e1"],
    ["c", "Today: 60 lakh × ₹30 = ₹18 crore, minus ₹6 crore is ₹12 crore. In the plan: 1.8 crore × ₹30 = ₹54 crore, minus ₹10 crore is ₹44 crore a year.\n\n₹300 crore is 25 years of today’s profit, but only about seven years of the profit in the plan. So we’d be paying for the plan, not for the company. Everything depends on whether it’s true."],
    ["i", "How would you test it?"],
    ["c", "I’d go through three groups. Customers: will the people who love it still love it when it belongs to us, and are the new customers really new, or do they come from our own brand? Coffee: can the roaster make three times as much without getting worse? And us: do our trucks and shops really help a product that people like because it’s small?"],
    ["i", "Good. We asked customers.", "e2"],
    ["c", "If 25% of today’s customers leave, that’s 15 lakh packs at ₹30, so ₹4.5 crore.\n\nOf the 1.2 crore new packs, 30% would replace our own brand. That’s 36 lakh packs, and we lose ₹15 on each, so ₹5.4 crore.\n\n₹44 crore − ₹4.5 crore − ₹5.4 crore = ₹34.1 crore. The price is now almost nine years of profit, and only after four years of growing."],
    ["i", "And the coffee itself?"],
    ["c", "That’s what I’d worry about most. What makes this coffee special is probably the farms, small batches, and someone who tastes every one of them. Three times as many packs need three times as many good beans. A coffee plant takes about four years until it gives a full harvest. So even if we plant tomorrow, the beans aren’t there in time.\n\nIf we fill the gap with ordinary beans, customers will taste it. Then we’ve paid ₹300 crore for a name and ruined it."],
    ["n", "A fact from the real world, how long a plant needs to grow, says more than any percentage. You don’t have to know it exactly. Asking where the beans come from is enough."],
    ["i", "The farms could give twice as many beans in four years, not three times. Team and advertising would cost ₹8 crore."],
    ["c", "1.2 crore × ₹30 = ₹36 crore, minus ₹8 crore is ₹28 crore. Customers who leave cost ₹4.5 crore as before. Of the 60 lakh new packs, 30% replace our own brand, 18 lakh × ₹15 = ₹2.7 crore.\n\nThat leaves ₹20.8 crore a year, so ₹300 crore is more than 14 years of profit. At this price it’s not a good deal."],
    ["i", "The CEO says: “If we don’t buy it, our largest rival will.”"],
    ["c", "I’d say: that may happen. But then the rival has the same problem. A quarter of the customers leave, and there still aren’t enough beans. They’d pay ₹300 crore for something that’s worth less in their hands too. Being afraid of a rival is a reason to talk to the founders. It isn’t a reason to pay any price.\n\nAnd there may be a way that’s better for everyone: keep the roaster independent, and be the friend who helps it grow."],
    ["i", "What would that look like?"],
    ["c", "We want a share of the growth and the right to buy later. The founders want trucks and money for farms. So I’d buy 25% for about ₹75 crore, let them keep their name and their way of working, and carry their coffee on our trucks for a fee. The money goes to the farms, for new plants.\n\nAnd we agree today on the right to buy the rest in five years at 12 times the profit it makes then. Customers see that it’s still their roaster, so far fewer of them should leave."],
    ["i", "Your recommendation?"],
    ["c", "Not at ₹300 crore. The plan of three times the sales doesn’t hold. A quarter of today’s customers would leave, some new ones would come from our own brand, and there aren’t enough good beans. What remains is about ₹21 crore a year, so more than 14 years of profit.\n\nBuy 25% instead and leave the roaster independent. Bring its coffee to more shops on your trucks, pay for new coffee plants, and fix today how you may buy the rest in five years. First step: spend two days on the farms before you talk about money again. The beans decide this deal."]
  ],
  takeaways: [
    "A high price means that you’re paying for a plan. Test the plan, line by line.",
    "What customers love about a small brand may be that it isn’t yours.",
    "New sales that replace your own aren’t new sales.",
    "Look for the limit in the real world: beans, people, time."
  ]
},

{
  id: "telcos",
  prompt: "A country has three mobile phone companies. The second largest wants to buy the smallest, which loses money, for 1.5 billion dollars. The CEO says: “Together we save 400 million a year.” Should the company buy?",
  exhibits: {
    e1: { title: "Exhibit 1: The two companies in a year (million dollars)", head: ["Item", "Ours", "The smallest"], rows: [["Customers (million)", "20", "10"], ["Paid by customers", "1,200", "600"], ["Network", "550", "450"], ["Shops, staff and other costs", "400", "250"]] },
    e2: { title: "Exhibit 2: The two together", head: ["Item", "Change"], rows: [["One network instead of two", "saves 300 a year"], ["Fewer shops and offices", "saves 100 a year"], ["Customers of the smallest who’d leave", "15%"]] },
    e3: { title: "Exhibit 3: What may happen if we don’t buy", head: ["Case", "Chance", "For us, a year (million dollars)"], rows: [["The smallest closes, and many of its customers come to us", "50%", "+180"], ["It stays as it is", "20%", "0"], ["A strong foreign company buys it and cuts prices", "30%", "−200"]] }
  },
  flow: [
    ["c", "Most of the cost is the network, and it costs nearly the same whether many people use it or few. So putting two sets of customers on one network can save a lot. I’d check three things: what the two earn together after savings and lost customers, what the authorities will allow, because going from three companies to two can mean higher prices, and what happens if we don’t buy."],
    ["i", "Good. Here are the two companies today.", "e1"],
    ["c", "We earn 1,200 − 550 − 400 = 250 million a year. The smallest has 600 − 450 − 250, so it loses 100 million. What changes when they’re together?"],
    ["i", "This is our team’s estimate.", "e2"],
    ["c", "250 − 100 is 150. Savings add 400. 15% of 10 million customers leave, 1.5 million at 60 dollars, so we lose 90 million. That makes 460 million a year, 210 million more than we earn today.\n\n1.5 billion for 210 million a year is about seven years. Not cheap, but possible."],
    ["i", "The CEO was sure you’d say yes at this point."],
    ["c", "I’m not there yet. I’ve compared buying with the world as it is now. But the smallest company loses 100 million a year. Its owners won’t pay for that forever. If it closes, its 10 million customers need a new company, and many would come to us for free. On the other hand, someone strong could buy it and start a price war.\n\nSo the right question is: what do we get if we don’t buy?"],
    ["n", "“Compared with what?” is one of the best questions in any case. The choice is never between a deal and today, but between a deal and what happens otherwise."],
    ["i", "Our team sees three ways it could go.", "e3"],
    ["c", "Waiting: 50% × 180 + 20% × 0 − 30% × 200 = 90 − 60 = plus 30 million a year on average.\n\nBuying brings 210 million. So compared with waiting, it adds 180 million a year. Then 1.5 billion is more than eight years."],
    ["i", "What’s the most you’d pay? The company wants its money back within six years."],
    ["c", "6 × 180 million = 1,080 million dollars. So about 1.1 billion, not 1.5 billion. And time is on our side: every year the owners wait costs them another 100 million."],
    ["i", "The authority that watches over competition won’t like two companies instead of three."],
    ["c", "It’ll fear higher prices. It may forbid price rises for some years. Our sum doesn’t need any, so that’s fine. It may also ask us to give up some radio frequencies or to let a new company use our network. The second one could hurt, because a new rival might win the customers we’ve just paid for.\n\nSo I’d talk to the authority before we sign, and I’d write into the contract that we can step back or pay less if the conditions are too hard. We also have a good argument: the smallest company is losing money, and without a buyer there may be only two left anyway."],
    ["i", "What’s your answer to the CEO?"],
    ["c", "Buy it, but for about 1 billion and not for 1.5 billion. The savings of 400 million are real, but 100 million goes to its losses and 90 million to customers who leave. So we’d earn 210 million more than today.\n\nAnd today isn’t the right comparison. If we wait, there’s a good chance that the company closes and many customers come to us for free, and some chance that a strong rival takes over. Compared with that, buying adds 180 million a year. For six years, that’s about 1.1 billion. Offer 950 million, go up to 1.1 billion, and speak with the authority first. The seller loses 100 million a year, so let time do some of the work."]
  ],
  takeaways: [
    "Compare a deal with what happens without it, not with how things are today.",
    "A company that loses money has less time than its buyer.",
    "Take lost customers and existing losses out of the savings.",
    "Talk to the authorities before you agree on a price, not after."
  ]
},

{
  id: "coalmine",
  prompt: "An Indian energy group owns a coal mine that earns ₹300 crore a year and has coal for ten more years. Its banks now charge higher interest because of the coal. A mining company offers ₹900 crore for the mine. What should the group do?",
  exhibits: {
    e1: { title: "Exhibit 1: The mine and the group", head: ["Item", "Number"], rows: [["Earned by the mine", "₹300 crore a year"], ["Cleaning up the land when the mine closes", "₹800 crore"], ["Loans of the whole group", "₹12,000 crore"], ["Extra interest because of the coal", "1.5% a year"], ["Coal", "50 lakh tonnes a year"]] },
    e2: { title: "Exhibit 2: What ₹1 paid later is worth today", head: ["Payment", "Worth today"], rows: [["₹1 every year for 10 years", "₹5.65"], ["₹1 every year for 4 years", "₹3.04"], ["₹1 once, in 10 years", "₹0.32"], ["₹1 once, in 4 years", "₹0.64"]] }
  },
  flow: [
    ["i", "Which choices does the group have?"],
    ["c", "I see three. Keep the mine and dig for ten more years. Sell it for ₹900 crore. Or close it earlier than planned and tell the banks so.\n\nFor each I’d look at the money, which includes what the mine costs the rest of the group. I’d look at who cleans up the land and who takes care of the miners. And at the reason why the banks are worried: does less coal get burned, or does it only change hands?"],
    ["i", "Good. Start with what the mine really brings.", "e1"],
    ["c", "The mine earns ₹300 crore a year. But because of it, the whole group pays 1.5% more on ₹12,000 crore of loans, which is ₹180 crore a year. So the mine really brings ₹120 crore. More than half of what it earns goes to the banks."],
    ["i", "Use this table for amounts that come later. What’s keeping the mine worth today?", "e2"],
    ["c", "₹120 crore a year for ten years is worth 120 × 5.65 = ₹678 crore today. The clean-up of ₹800 crore in ten years is worth 800 × 0.32 = ₹256 crore today. So keeping the mine is worth ₹422 crore.\n\nThe offer is ₹900 crore, more than twice as much. On money alone, we should sell tomorrow."],
    ["i", "The buyer would also take over the clean-up. Any worries?"],
    ["c", "Yes, a big one. The buyer promises to spend ₹800 crore in ten years. It’s a small mining company with one more mine. When the coal is gone, so is its income. If it goes bankrupt then, the hole stays, the villages have dirty water, and everyone will remember whose mine it was.\n\nSo I’d make sure the money for the clean-up is there. We put ₹256 crore of the price into a separate account today, which can only be used for that and grows to ₹800 crore in ten years. Then ₹644 crore is left for us. That’s still far more than ₹422 crore."],
    ["n", "The candidate didn’t just say “that’s wrong”. They found a way to do it properly and showed what it costs."],
    ["i", "Our chair says: “If we sell, the same coal gets burned. Only the owner’s name changes.”"],
    ["c", "She’s right. Selling helps the group’s name, but it doesn’t help the air. To change that, someone has to leave the coal in the ground.\n\nSuppose we close in four years, and the banks agree to drop the extra interest now, because there’s a clear plan. I’d like to work out what that’s worth."],
    ["i", "They’ve said they would. Go ahead."],
    ["c", "₹300 crore a year for four years is worth 300 × 3.04 = ₹912 crore today. The clean-up comes earlier and is worth 800 × 0.64 = ₹512 crore. That leaves ₹400 crore.\n\nSo closing in four years is worth almost as much as going on for ten, ₹400 crore against ₹422 crore. Six more years of digging bring the group next to nothing, because the banks take most of it."],
    ["i", "But selling with the clean-up account brings ₹644 crore."],
    ["c", "Yes, so closing early costs ₹244 crore more than selling. For that, six years of coal stay in the ground, which is 3 crore tonnes. That’s about ₹81 for each tonne of coal that isn’t burned. That’s a small price for it.\n\nWhether the group wants to pay ₹244 crore for that is a question for the owners, not for a calculation. But now they know the price. And they should see that keeping the mine is the worst of the three on every count."],
    ["i", "Then please give us your recommendation."],
    ["c", "Don’t keep digging for ten years. Because of higher interest, the mine brings the group ₹120 crore a year and not ₹300 crore, and that’s worth ₹422 crore.\n\nI’d close it in four years. That’s worth about ₹400 crore, almost the same, and 3 crore tonnes of coal stay in the ground. If the owners need the money more, sell, but only if ₹256 crore of the price goes into an account for the clean-up. That leaves ₹644 crore. Whichever they choose, talk to the miners first. Four years are long enough to train people for the group’s solar parks, and that should be part of the plan from the first day."]
  ],
  takeaways: [
    "Look at what a business costs the rest of the group, not only at what it earns.",
    "A duty that’s far away and expensive can come back to you. Secure the money for it.",
    "Selling a problem doesn’t solve it. Say so, and show what solving it would cost.",
    "Where values matter, put a price on each choice and let the owners decide."
  ]
}

], {
"pharmacy": [
  ["structuring", "What are they worth alone, what are they worth to us, and what could go wrong?"],
  ["analysis", "Is ₹12 crore a fair price for these numbers?"],
  ["math", "What does the discount on medicines bring?", { q: "Saved on medicines a year, in ₹ crore", v: 0.77, tol: 0.02 }],
  ["math", "Losing sales also saves the medicines for them.", { q: "Profit a year with us, in ₹ crore", v: 2.14, tol: 0.05 }],
  ["math", "What’s the most the client should pay?", { q: "Highest price for five years, in ₹ crore", v: 10.7, tol: 0.3 }],
  ["insight", "Is there a way to pay ₹12 crore that also protects us?"],
  ["synthesis", "Buy, at what price, and what to do first."]
],
"hotellaundry": [
  ["clarifying", "Why do they want it? Ask that first."],
  ["math", "What does it earn today, and how long would ₹5 crore take to come back?", { q: "Profit of the laundry a year now, in ₹ crore", v: 1.6, tol: 0 }],
  ["insight", "Look at who pays the other ₹4 crore."],
  ["math", "What does it earn then?", { q: "Profit a year if we buy it, in ₹ crore", v: 0.2, tol: 0 }],
  ["analysis", "How can you get what you want without owning it?"],
  ["synthesis", "Buy or not, why, and what to do this week."]
],
"audiobooks": [
  ["math", "Work out the yearly profit, then compare it with the price.", { q: "Profit of the app a year, in ₹ crore", v: 1.2, tol: 0 }],
  ["structuring", "Think about books, readers and money."],
  ["math", "What would the app earn together with us?", { q: "Profit a year together, in ₹ crore", v: 3.2, tol: 0 }],
  ["insight", "What does the app want from you, and what do you want from the app?"],
  ["math", "How much more do you get for the ₹30 crore?", { q: "Extra profit a year from owning the app, in ₹ crore", v: 2.64, tol: 0.05 }],
  ["synthesis", "Recommendation, with an answer to this worry."]
],
"schoolbuy": [
  ["structuring", "A cheap school can be a bargain or a problem. What do you need to find out?"],
  ["math", "What does it earn now?", { q: "Profit a year now, in ₹ crore", v: 0.6, tol: 0 }],
  ["math", "What would it earn at 85%?", { q: "Profit a year at 85%, in ₹ crore", v: 2.4, tol: 0 }],
  ["analysis", "Can your client fix this?"],
  ["insight", "Today it’s a school with 900 pupils. Who should carry the risk that it doesn’t fill up?"],
  ["synthesis", "Buy or not, what price, and what must happen first."]
],
"icecream": [
  ["clarifying", "It’s their life’s work. What do they want?"],
  ["structuring", "What do you compare, now that you know this?"],
  ["math", "They keep it for five years, take the profit each year, and then sell at 12 times the profit. What do they end up with?", { q: "Total after five years, in ₹ crore", v: 78, tol: 1.5 }],
  ["math", "₹40 crore at 7% for five years.", { q: "Worth after five years, in ₹ crore", v: 56, tol: 0.7 }],
  ["insight", "One number is safe and the other one isn’t. What stands between them?"],
  ["insight", "What does the large company have that the sisters need?"],
  ["synthesis", "Speak to the sisters, not to a board."]
],
"cement": [
  ["clarifying", "Recap, then ask what the client could do instead of buying."],
  ["structuring", "How would you assess the deal?"],
  ["math", "Work out yearly EBITDA today, and under the client.", { q: "EBITDA under the client, in ₹ crore", v: 153, tol: 2 }],
  ["math", "Use the multiple to value the plant both ways. Compare with building one.", { q: "Value under the client, in ₹ crore", v: 1836, tol: 30 }],
  ["insight", "Decide. What would you offer, and when would you walk away?"],
  ["insight", "Think past the signing. What could go wrong?"],
  ["synthesis", "Summarise for the board."]
],
"petvet": [
  ["structuring", "Where could the gain come from when you put 30 clinics together?"],
  0,
  ["math", "What does a clinic earn as part of the group?", { q: "Profit of a clinic in the group, in thousand euros", v: 100, tol: 0 }],
  ["math", "What would that be worth for 30 clinics?", { q: "Gain from selling the group, in million euros", v: 12, tol: 0 }],
  ["insight", "What does this gain depend on?"],
  ["analysis", "Who do pet owners trust?"],
  ["insight", "Think of what one clinic can’t do alone, but five can together."],
  ["synthesis", "Does the plan make sense? Say under which conditions."]
],
"couriers": [
  ["structuring", "What do two parcel companies save together, and what could they lose?"],
  ["math", "What do depots and vans save in a year?", { q: "Saved a year, in ₹ crore", v: 30, tol: 0 }],
  ["insight", "All large sellers use both companies today. Why would they do that?"],
  ["math", "What does that cost in a year, and what’s left of the gain?", { q: "Gain a year in the end, in ₹ crore", v: 22.8, tol: 0.1 }],
  ["math", "Compare everything we pay with what we gain.", { q: "Years until the money is back", v: 3.3, tol: 0.1 }],
  ["communication", "Tell him what might happen, and offer a better order."],
  ["synthesis", "Is it worth ₹60 crore? Give the number and the two things that must go right."]
],
"papermill": [
  ["structuring", "When should an owner sell a part of the group? Give a rule, then what you’d check."],
  ["math", "What does each earn on the money tied up in it?", { q: "Earned on the money in the paper mill, in %", v: 6, tol: 0 }],
  ["math", "What would the group really lose in a year if the mill were gone?", { q: "Lost by the group a year, in ₹ crore", v: 50, tol: 0 }],
  ["insight", "Under which condition could selling still be right?"],
  ["analysis", "Look at it from the buyer’s side."],
  ["synthesis", "Sell or not? Give the condition clearly."]
],
"designagency": [
  ["insight", "There are no machines and no patents. What’s left?"],
  ["structuring", "Three questions are enough."],
  0,
  ["math", "What’s left of the profit if 45% of the designers leave? Income and salaries fall with them.", { q: "Profit then, in ₹ crore", v: 2.6, tol: 0.1 }],
  ["math", "15% leave, and the new clients come on top.", { q: "Profit a year then, in ₹ crore", v: 8.7, tol: 0.1 }],
  ["communication", "How would you answer without losing them?"],
  ["insight", "They’re the ones who may leave. Why would they, and what helps?"],
  ["synthesis", "Buy or not, how to pay, and what to leave alone."]
],
"labs": [
  ["structuring", "List what you would check, in a sensible order."],
  ["math", "EBITDA first, then the multiple.", { q: "How many times EBITDA is the fund paying?", v: 25, tol: 0 }],
  ["math", "Work back from tripling the money.", { q: "EBITDA needed in five years, in ₹ crore", v: 150, tol: 1 }],
  ["analysis", "Which levers get there, and how realistic are they?"],
  ["insight", "Give the fund a view on the price, with numbers."],
  ["insight", "Name the risks that matter most here."],
  ["synthesis", "Invest or not, and on what terms?"]
],
"fundexit": [
  ["clarifying", "Who is the client, and what counts for them?"],
  ["math", "What’s left for the fund today, and in two years if the plan works?", { q: "Left for the fund if it sells today, in ₹ crore", v: 320, tol: 0 }],
  ["insight", "Those two numbers answer the wrong question. What’s the right one?"],
  ["math", "What does the fund get on average, and what growth a year is that?", { q: "Growth a year on average, in %", v: 21, tol: 1 }],
  ["analysis", "You get 21% on average for a risk, and 20% is expected. How do you see that?"],
  ["insight", "What’s the company worth to them, and why might that differ?"],
  0,
  ["synthesis", "Sell or wait? Give the price and the reason in simple words."]
],
"roaster": [
  ["math", "Then compare it with the price.", { q: "Profit a year in four years, in ₹ crore", v: 44, tol: 0 }],
  ["structuring", "Who has to do what for the plan to come true?"],
  ["math", "Correct the plan for both answers.", { q: "Real gain a year for the large company, in ₹ crore", v: 34.1, tol: 0.2 }],
  ["insight", "Where do three times as many beans come from?"],
  ["math", "Work out the real gain once more with 1.2 crore packs.", { q: "Real gain a year then, in ₹ crore", v: 20.8, tol: 0.2 }],
  ["communication", "Take the worry seriously, but don’t let it set the price."],
  ["insight", "Which part of the deal do you really want?"],
  ["synthesis", "Is it a good deal? Say what you’d do instead."]
],
"telcos": [
  ["structuring", "A phone company is a network that’s paid for by its customers. Where does the value of a merger lie?"],
  0,
  ["math", "What would the two earn together in a year? A customer pays 60 dollars a year.", { q: "Profit a year together, in million dollars", v: 460, tol: 5 }],
  ["insight", "You’ve compared it with today. Is today what you’d get without the deal?"],
  ["math", "What’s waiting worth on average, and what does buying add to that?", { q: "Extra profit a year compared with waiting, in million dollars", v: 180, tol: 2 }],
  ["math", "Use the number you’ve just worked out.", { q: "Highest price, in million dollars", v: 1080, tol: 15 }],
  ["analysis", "What might it ask for, and what does that do to the value?"],
  ["synthesis", "Buy or not, at what price, and why his 400 million isn’t the right number."]
],
"coalmine": [
  ["structuring", "There are more than “keep” and “sell”."],
  ["math", "Think of the whole group.", { q: "What the mine really brings the group a year, in ₹ crore", v: 120, tol: 0 }],
  ["math", "Ten years of earnings, then the clean-up.", { q: "Worth of keeping the mine, in ₹ crore", v: 422, tol: 5 }],
  ["insight", "Ask who will still be there in ten years."],
  ["analysis", "She’s right. What would closing early cost?"],
  ["math", "Four years of full earnings, then the clean-up.", { q: "Worth of closing in four years, in ₹ crore", v: 400, tol: 5 }],
  ["insight", "Put a price on what the chair wants."],
  ["synthesis", "Take a position. What would you do, and in which order?"]
]
});
