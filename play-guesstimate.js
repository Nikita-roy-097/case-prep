// CaseKraft written cases: guesstimate. Original examples written for this site, in the style of consulting-club casebooks.
// None of the text comes from a casebook, and the companies are made up. mocks.js has the title, level and length of each case.
// flow lines: ["i", text] interviewer, ["c", text] a strong answer, ["n", text] coach’s note; a third item names an exhibit shown after the line.
// Below the cases: what to ask the student at each turn, in order: [skill, instruction, check?]. 0 marks a turn that needs no answer.
// check: { q: what to enter, v: the answer, tol: how far off is still right } or { q, v, lo, hi } for an open estimate.
window.CK_PLAY([

{
  id: "orders",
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
  id: "haircuts",
  prompt: "Estimate how many haircuts people in Mumbai pay for in a year.",
  exhibits: {},
  flow: [
    ["c", "Do you mean Mumbai itself, without Thane and Navi Mumbai? And only cuts that someone pays for, so not the ones a parent does at home?"],
    ["i", "The city itself, and only those that are paid for."],
    ["c", "People × haircuts a year. The biggest difference is between men and women. Most men have it cut about once a month, most women far less often. Children are somewhere in between, because their parents take them. So three groups are enough.\n\nMumbai has about 1.3 crore people. I’ll take 40% men, 35% women and 25% children."],
    ["i", "Good. Go on."],
    ["c", "Men: 52 lakh × 10 a year = 5.2 crore.\nWomen: about 45 lakh × 3 a year = 1.35 crore.\nChildren: about 33 lakh × 8 a year = 2.6 crore.\n\nThat’s about 9.2 crore. If one in ten is done at home, about 8.3 crore are paid for."],
    ["n", "Three groups, one number for each. More detail would look clever, but it wouldn’t make the answer better."],
    ["i", "How could you check that?"],
    ["c", "Through the barbers. One person can do about 12 haircuts a day, on 300 days a year. That’s 3,600 a year. For 8.3 crore, we’d need about 23,000 people cutting hair. With three in each shop, that’s about 7,700 shops, or one for every 1,700 people.\n\nWhen I walk through Mumbai, I see one every few streets. So it fits."],
    ["i", "Which of your numbers would change the result most?"],
    ["c", "How often men go. If it’s 8 times a year and not 10, that’s a crore less.\n\nSo my answer is about 8 crore paid haircuts a year, in a range of 6.5 to 10 crore. Men are more than half of it. If I had an hour, I’d stand in front of three barber shops on a Saturday and on a Tuesday, and count."]
  ],
  takeaways: [
    "Split people by what makes the biggest difference. Here, that’s men and women.",
    "Check from the other side: who does the work, and how much can one person do?",
    "Say which assumption moves the result most, and give a range."
  ]
},

{
  id: "autodriver",
  prompt: "Estimate how much money an auto-rickshaw driver in Bengaluru has left at the end of a month, after all costs.",
  exhibits: {},
  flow: [
    ["c", "Does the driver own the auto or rent it? And is it someone who works full-time?"],
    ["i", "Full-time, and the auto is rented by the day."],
    ["c", "I’ll work out one normal day and multiply. What comes in is rides × fare. What goes out is gas, the rent for the auto, and small things. Then times the working days in a month.\n\nThe key is how many rides fit into a day, because a driver also spends a lot of time without a passenger."],
    ["i", "Then let’s take one day."],
    ["c", "I’ll assume ten hours. A ride takes about 20 minutes, and then it takes another 20 until the next passenger. That’s 1.5 rides an hour, so 15 a day. An average ride is maybe 5 kilometres and costs about ₹90.\n\n15 × ₹90 = ₹1,350 a day."],
    ["i", "And what’s left of it?"],
    ["c", "Gas: 75 kilometres with passengers and about 35 without, so 110 kilometres. At 25 kilometres per kilo and ₹90 a kilo, that’s about ₹400.\nRent for the auto: ₹300. Tea, phone and small things: ₹50.\n\n₹1,350 − ₹750 = ₹600 a day. With 26 working days, that’s ₹15,600 a month."],
    ["n", "The candidate didn’t forget the kilometres without a passenger. That’s what makes the estimate feel real."],
    ["i", "Does ₹15,600 make sense?"],
    ["c", "I’d compare it with what else a driver could do. A guard or a delivery rider in the city gets something like ₹15,000 to ₹20,000. If driving an auto paid much less, people would stop doing it. So it’s in the right range. Someone who owns the auto saves the ₹300 rent, which is ₹7,800 a month, and has about ₹23,000."],
    ["i", "What would help the driver most?"],
    ["c", "The 20 minutes without a passenger. If it were 10, there’d be two rides an hour and not 1.5. That’s 20 rides a day, five more. They bring ₹450, minus about ₹100 for more gas. So ₹350 more a day, on top of ₹600. That’s far more than a rent that’s ₹50 lower.\n\nSo my answer is about ₹15,000 a month, somewhere between ₹12,000 and ₹20,000, and it depends most on the time between two passengers."]
  ],
  takeaways: [
    "Work out one normal day, then multiply.",
    "Don’t forget the time and the distance without a customer.",
    "Compare an income with what the person could earn elsewhere."
  ]
},

{
  id: "toothpaste",
  prompt: "Estimate how much people in India spend on toothpaste in a year.",
  exhibits: {},
  flow: [
    ["c", "Only toothpaste, or tooth powder as well? And you’d like the answer in rupees, at the price people pay in the shop?"],
    ["i", "Only toothpaste, in rupees, at shop prices."],
    ["c", "People who use toothpaste × how much each uses in a year × price.\n\nI’ll split India into cities and villages, because both the share of people and the amount differ. About 35% live in cities, that’s 51 crore. In villages it’s 94 crore. In cities, I’d say 90% use toothpaste. In villages maybe 60%, because others use powder or a twig from a neem tree."],
    ["i", "Fine. How much do they use?"],
    ["c", "In cities, 46 crore people use it. If a family of four needs a tube of 150 grams a month, that’s about 4.5 tubes of 100 grams for each person in a year. So 207 crore tubes.\n\nIn villages, 56 crore people use it, but less, because many brush once a day. I’ll say 2.5 tubes. So 140 crore tubes.\n\nTogether about 350 crore tubes."],
    ["n", "Nobody knows how many grams they use on a brush. But everyone knows how long a tube lasts at home. Look for the number you’ve seen with your own eyes."],
    ["i", "And in rupees?"],
    ["c", "A tube of 100 grams costs between ₹40 and ₹100. Most people buy the cheaper ones, so I’ll take ₹50. 350 crore × ₹50 = ₹17,500 crore a year."],
    ["i", "Does that sound right to you?"],
    ["c", "₹17,500 crore ÷ 145 crore people is about ₹120 a year for each, or ₹10 a month. For a family of five that’s ₹50 a month, one tube. That sounds right for an average family in India."],
    ["i", "If you sold toothpaste, where would you look for growth?"],
    ["c", "There are two places. In villages, about 38 crore people don’t use toothpaste yet. If they used 2.5 tubes each, that’s 95 crore more tubes. In cities, nearly everyone uses it. There it’s about brushing twice a day, which would be good for teeth as well.\n\nSo: about ₹17,500 crore a year, in a range of ₹13,000 to ₹22,000 crore. I’m least sure about how much people in villages use."]
  ],
  takeaways: [
    "Use numbers from your own life, like how long a tube lasts at home.",
    "Split where behaviour differs. Here, that’s cities and villages.",
    "Check a huge number by breaking it down to one family and one month."
  ]
},

{
  id: "weddings",
  prompt: "Estimate how many weddings take place in Delhi on one of the most popular days of the wedding season.",
  exhibits: {},
  flow: [
    ["c", "Delhi itself, without Gurugram and Noida? And do small weddings count as well, or only those with a large party?"],
    ["i", "Delhi itself, and all weddings."],
    ["c", "I’ll go in two steps. First, how many weddings there are in a year. That follows from how many people reach the age when they marry. Then, how they’re spread over the year, because most families choose a day that’s considered lucky."],
    ["i", "Then start with a year."],
    ["c", "In a young city, about 1.8% of the people are in any one year of age around 25. That’s 3.6 lakh people. Nearly everyone marries, and mostly once. So about 3.6 lakh people marry each year. It takes two for a wedding, so 1.8 lakh weddings."],
    ["n", "“It takes two for a wedding” sounds obvious, but it’s the step most people forget."],
    ["i", "And on one popular day?"],
    ["c", "There are maybe 60 lucky days a year, mostly in winter. If 80% of all weddings are on these days, that’s 1.44 lakh, or 2,400 on an average lucky day.\n\nBut these days aren’t all equal. When one falls on a weekend and the weather is good, everyone wants it. I’d say three times as many, so about 7,000."],
    ["i", "Is there enough space for 7,000 weddings?"],
    ["c", "Delhi may have 2,000 halls, hotels and large gardens. The others are in tents, in parks, in temples or in front of the house. Let me check it another way. 7,000 weddings in a city of 2 crore is one for every 2,900 people. So in an area with 30,000 people, about ten bands are playing on the same evening. Anyone who’s been in Delhi on such a night will believe that."],
    ["i", "I rent out white horses for grooms. How many should I buy?"],
    ["c", "Not enough for that one evening. Let’s say 40% of the grooms come on a horse, and you have 10% of that business. Then you’d need 280 horses on a day with 7,000 weddings, but only 96 on an average lucky day, and none for most of the year. A horse eats every day.\n\nSo I’d buy about 90 and rent more for the ten best evenings, from people who use horses for something else. And my answer to your first question is about 7,000 weddings, in a range of 4,000 to 12,000."]
  ],
  takeaways: [
    "When one day is hard to guess, estimate the year first and then spread it.",
    "Check a number by looking at one neighbourhood.",
    "A business for the busiest day has to survive all the others."
  ]
},

{
  id: "screen",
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
},

{
  id: "acs",
  prompt: "Estimate how many air conditioners are sold in Delhi in a year.",
  exhibits: {},
  flow: [
    ["c", "Do we count split and window units together, and both homes and businesses? And is it Delhi itself, or the whole capital region?"],
    ["i", "Both types, homes and businesses, Delhi only. Leave out Gurugram and Noida."],
    ["c", "I’ll build it from homes and then add businesses. Yearly sales are replacements of old ACs plus newly added ones. So I need three things: how many ACs there are today, how long one lasts, and how fast the total is growing.\n\nDelhi has about 2 crore people. At four to a household, that is 50 lakh households."],
    ["i", "Go on. How many ACs do they own?"],
    ["c", "I’ll split households by income.\n\nUpper, 15%: 7.5 lakh homes with about 2.5 ACs each, so 19 lakh.\nMiddle, 45%: 22.5 lakh homes. Half have ACs, 1.2 each on average, so 13.5 lakh.\nLower, 40%: 20 lakh homes, and 5% have one, so 1 lakh.\n\nThat is about 33 lakh ACs in homes."],
    ["n", "Three income groups are enough. Seven would only add arithmetic, not accuracy."],
    ["i", "And how many are bought in a year?"],
    ["c", "An AC lasts about 10 years, so about 3.3 lakh are replaced each year. Hotter summers and rising incomes push the total up by perhaps 8% a year, which adds another 2.7 lakh. So homes buy about 6 lakh.\n\nBusinesses are shops, clinics, restaurants and small offices. Large buildings use central cooling, so I’ll leave those out. If businesses buy one AC for every four that homes buy, that is 1.5 lakh. Total: about 7.5 lakh a year."],
    ["i", "Does that number make sense?"],
    ["c", "Two checks. India now buys more than 1 crore room ACs a year. Delhi has about 1.5% of the people but is hotter and richer than average, so a share of 5% to 7% is plausible. And 7.5 lakh across 50 lakh households is one AC for every seven homes each year, which fits with better-off homes buying one every few years.\n\nI’d say 7.5 lakh, in a range of 6 to 9 lakh. The number that moves it most is how many middle-income homes own one."],
    ["i", "Good."]
  ],
  takeaways: [
    "For anything that lasts years: sales = replacements + growth in the number owned.",
    "Split by the one thing that drives ownership. Here that is income.",
    "Leave out what doesn’t belong, and say so: large buildings use central cooling.",
    "End with a range and the assumption that moves it most."
  ]
},

{
  id: "cabrides",
  prompt: "Estimate how many cab rides are booked through apps in Bengaluru on a normal working day.",
  exhibits: {},
  flow: [
    ["c", "Only cars, or also autos and motorbikes? And does the ride to the airport count, although it’s outside the city?"],
    ["i", "Only cars. And yes, the airport counts."],
    ["c", "I’ll group rides by reason, because each has its own logic. People go to work and back. They go to the airport and from there into the city. And they go everywhere else: to a doctor, to friends, home after dinner. Then I’ll check the total with the number of cabs.\n\nBengaluru has about 1.4 crore people."],
    ["i", "Please go on."],
    ["c", "Work: about 20 lakh people could afford a cab to the office. On a given day, maybe 5% take one, there and back. That’s 2 lakh rides.\nAirport: about 1.1 lakh passengers a day. Half of them take a cab, with 1.5 people in a car. That’s about 37,000 rides.\nEverything else: 40% of the people can afford it, so 56 lakh. If each takes a cab once in 20 days, that’s 2.8 lakh rides.\n\nTogether about 5.2 lakh rides a day."],
    ["n", "The airport is what everyone thinks of first, and it’s only 7% of the rides. Without the sum, you wouldn’t know that."],
    ["i", "Check that with the cabs."],
    ["c", "If there are about 1 lakh cabs in the city and 60% are on the road on a given day, that’s 60,000. In 11 hours with a lot of traffic, one manages about 9 rides. That’s 5.4 lakh rides, close to my 5.2 lakh. Two ways that don’t depend on each other lead to the same place. That gives me some confidence."],
    ["i", "15% of the 5.2 lakh rides are in the busiest hour. When it rains, half as many again want a cab, and each of the 60,000 cars manages only 0.9 rides an hour."],
    ["c", "15% of 5.2 lakh is 78,000 rides. In the rain, it’s half as many again, so 1.17 lakh. The cars can do 60,000 × 0.9 = 54,000 rides. That’s 46%. More than half of the people are standing in the rain with their phone in their hand."],
    ["i", "What would you do about that if you ran the app?"],
    ["c", "More cars won’t come within an hour. So I’d use the ones on the road better. Two people who go in the same direction share a car, for less money each. If a third of all cars take two bookings, 18,000 more people get home. And I’d tell people honestly: “In 40 minutes, it’ll be much easier.” Some will have another coffee.\n\nSo my answer: about 5 lakh rides on a normal day, in a range of 4 to 6.5 lakh. How often people take a cab for everything else is what I’m least sure about."]
  ],
  takeaways: [
    "Group by the reason why people buy. Each reason has its own logic.",
    "Two estimates that don’t depend on each other are worth more than one exact one.",
    "Look at the busiest hour. That’s where a business gets into trouble."
  ]
},

{
  id: "tollplaza",
  prompt: "Estimate how much money a toll plaza on a busy highway between two large Indian cities takes in on one day.",
  exhibits: {},
  flow: [
    ["c", "How many lanes does the highway have, and does the plaza collect in both directions? And is it a normal weekday, not the start of a holiday?"],
    ["i", "Three lanes in each direction, it collects in both, and it’s a normal weekday."],
    ["c", "Vehicles a day × average toll. For the vehicles, I’ll start from what the road can carry in its busiest hour and then go through the day. For the toll, I’ll split them into cars, trucks and the ones in between, because a truck pays several times as much as a car."],
    ["i", "Good. How many vehicles pass in a day?"],
    ["c", "On a full road, a vehicle passes about every 3.6 seconds in each lane, so 1,000 an hour. Six lanes make 6,000 an hour.\n\nIt’s that full for maybe 4 hours a day: 24,000 vehicles.\nFor 12 hours, it’s at 40%: 28,800.\nFor 8 hours at night, it’s at 20%: 9,600.\n\nTogether 62,400 vehicles a day."],
    ["i", "And the money?"],
    ["c", "Cars, 55%: about ₹100.\nTrucks, 30%: about ₹300.\nSmall trucks and buses, 15%: about ₹160.\n\nOn average, that’s ₹55 + ₹90 + ₹24 = ₹169 for a vehicle. 62,400 × ₹169 is about ₹1.05 crore a day."],
    ["n", "Trucks are less than a third of the vehicles but bring more than half of the money. An average of all vehicles would have hidden that."],
    ["i", "Can the plaza handle so many vehicles?"],
    ["c", "With an electronic tag, a vehicle needs about 4 seconds, let’s say 6 to be careful. That’s 600 an hour for each gate. For 6,000 vehicles, it takes 10 gates. A large plaza has 16 or more, so that works, even if two of them are broken. When people paid in cash and needed 30 seconds, it would have taken 50 gates. That’s why there used to be such queues."],
    ["i", "Now the government lets car owners buy a pass for ₹3,000 a year. 40% of the cars here pass almost every day and would buy it. They’d then pay about ₹15 each time instead of ₹100."],
    ["c", "Cars are 55% of 62,400, so 34,320. 40% of them is 13,728. Each pays ₹85 less, so that’s about ₹11.7 lakh a day, or 11% of what the plaza takes in."],
    ["i", "Please sum up."],
    ["c", "About ₹1 crore a day, in a range of ₹70 lakh to ₹1.4 crore. That’s with 62,000 vehicles, each paying about ₹169 on average.\n\nIt depends most on the number of trucks. They bring more than half of the money. So if someone wants to buy the right to run this plaza, I’d tell them not to look at the cars. They should ask which factories and ports are at both ends of the road, and whether there are plans for a new freight railway line next to it."]
  ],
  takeaways: [
    "Start from what a road, a shop or a machine can do in its best hour.",
    "Go through the day hour by hour instead of using one average.",
    "Find out who brings the money. It may not be the largest group."
  ]
},

{
  id: "phonescreens",
  prompt: "Estimate how much people in Pune spend on having broken phone screens repaired in a year.",
  exhibits: {},
  flow: [
    ["c", "Only the screen, not batteries and other things? And if insurance pays for it, does that count?"],
    ["i", "Only screens, no matter who pays."],
    ["c", "How many smartphones are there, how many screens break in a year, how many of those get repaired, and what does a repair cost?\n\nThe last two depend on the phone. Someone with a phone for ₹60,000 has it repaired. Someone with a phone for ₹10,000 often lives with the crack or buys a new one. So I’ll split phones into expensive and cheap ones."],
    ["i", "Good. How many screens are repaired in a year?"],
    ["c", "65% have a smartphone, so about 45 lakh. If one in eight breaks its screen in a year, that’s about 5.6 lakh broken screens.\n\nExpensive phones are 30% of these, 1.7 lakh, and 85% get repaired: 1.4 lakh.\nCheap ones are 70%, 3.9 lakh, and half get repaired: 1.9 lakh.\n\nTogether 3.3 lakh repairs a year, about 900 a day."],
    ["i", "And what do people spend?"],
    ["c", "For an expensive phone, a screen costs about ₹9,000. 1.4 lakh × ₹9,000 = ₹126 crore.\nFor a cheap one, about ₹2,000. 1.9 lakh × ₹2,000 = ₹38 crore.\n\nTogether about ₹164 crore a year."],
    ["n", "The expensive phones are fewer than half of the repairs, but more than three quarters of the money. A single average would have hidden the most useful finding."],
    ["i", "How do you check it?"],
    ["c", "900 repairs a day. If there’s one repair shop for every 7,000 people, Pune has 1,000 shops. So each changes about one screen a day. Screens are only a part of what they do, next to batteries, covers and new phones. One a day sounds right for a small shop. If it had come out at 20 a day, I’d have looked for a mistake."],
    ["i", "I want to open a repair business in Pune. What do you tell me?"],
    ["c", "Don’t compete with the 1,000 small shops for cheap phones. The money is in expensive ones: ₹126 crore of ₹164 crore. Their owners don’t look for the lowest price. They’re afraid that someone will put in a bad screen or look at their photos, and they don’t want to be without their phone for a day.\n\nSo go to offices and repair it there within an hour, while the owner watches. Give a year’s guarantee. If you get 5% of that part, it’s ₹6.3 crore a year. As for my answer: about ₹165 crore, in a range of ₹110 to ₹230 crore. How many screens break in a year is what I’m least sure of."]
  ],
  takeaways: [
    "Follow the product step by step, and ask how many drop out at each step.",
    "Split where price and behaviour differ together.",
    "Turn the result into “how many a day for one shop”. Then you can feel whether it’s right."
  ]
},

{
  id: "evchargers",
  prompt: "Estimate how many public fast chargers for electric cars the city of Mumbai will need in 2030.",
  exhibits: {},
  flow: [
    ["c", "Only cars, including cabs, or also scooters and buses? And what does “need” mean: enough for a normal day, or so many that nobody ever waits? The second can easily double the number."],
    ["i", "Cars and cabs. Enough for a normal day."],
    ["c", "I’ll count electricity. How many electric cars will there be, how much electricity does each use in a day, and how much of that comes from public chargers? Then I divide by what one charger delivers in a day.\n\nI’ll keep private cars and cabs apart. A cab drives about six times as far, and its driver rarely has a garage."],
    ["i", "Start with the cars."],
    ["c", "I’d expect about 16 lakh cars in the city. A car lasts around 12 years, so the total changes slowly, even if one in four new cars is electric by then. I’ll say 8% of all cars, so about 1.3 lakh.\n\nI’ll split them into 1 lakh private cars and 30,000 cabs. Cabs change faster, because someone who drives all day saves the most on petrol."],
    ["i", "Good. A car needs about 0.15 units of electricity for a kilometre."],
    ["c", "Private cars: 25 kilometres a day × 0.15 is 3.75 units. In Mumbai, many people have no parking place of their own, so I’ll say 40% is charged in public. For 1 lakh cars, that’s 1.5 lakh units.\nCabs: 150 kilometres × 0.15 is 22.5 units, and 80% of it in public. For 30,000 cabs, that’s 5.4 lakh units.\n\nTogether 6.9 lakh units a day."],
    ["n", "Cabs are less than a quarter of the electric cars, but they need more than three quarters of the public electricity. That will decide where the chargers go."],
    ["i", "And how many chargers is that?"],
    ["c", "A fast charger gives about 35 units an hour on average. Nobody comes at four in the morning, and everybody comes in the evening, so I’ll assume it’s in use for 6 hours a day. That’s 210 units.\n\n6.9 lakh ÷ 210 = about 3,300 chargers. That’s one for 40 electric cars, which sounds right, because most private cars charge at home."],
    ["i", "The city wants to put them into shopping malls."],
    ["c", "That’s fine for private cars, but they need only 1.5 of the 6.9 lakh units. Cab drivers don’t go shopping. For them, an hour of charging is an hour without income. So a charger has to be where they’re waiting anyway: at the airport, at the large stations and close to where they sleep. With a toilet and tea, it’s a break and not lost time. I’d put three out of four chargers in such places."],
    ["i", "Your answer, please."],
    ["c", "About 3,300 fast chargers, in a range of 2,000 to 5,000. The number of electric cabs matters most. With 45,000 and not 30,000, it’s already 4,600.\n\nBecause of that, I wouldn’t build all of them now. I’d start with 1,000, mostly for cabs. Then I’d look every six months at how many hours each one is in use. Above eight hours a day, the city needs more in that place. Below three, the charger should move. That’s better than any estimate, mine included."]
  ],
  takeaways: [
    "Count what’s really used up, here electricity, and not the number of customers.",
    "Keep heavy and light users apart. A small group can decide the result.",
    "Nothing is in use all day. Say how many hours you assume, and why.",
    "With an uncertain future, build in steps and measure."
  ]
},

{
  id: "drones",
  prompt: "Estimate how many drones it would take to deliver all small restaurant orders in Gurugram through the air.",
  exhibits: {},
  flow: [
    ["c", "What counts as small, something under two kilos? And should customers get their food as fast as today, even at eight in the evening? Then I have to plan for the busiest hour and not for the average one."],
    ["i", "Under two kilos, and as fast as today, even in the busiest hour."],
    ["c", "Orders in the busiest hour that a drone can bring ÷ trips one drone manages in an hour. Then a few more, because some are always being repaired.\n\nThe busiest hour decides everything. A drone that does nothing at four in the afternoon doesn’t help at eight."],
    ["i", "Then let’s begin with the orders."],
    ["c", "40% order food through an app, so 8 lakh people. Many are young and work in offices, so I’ll say 1.3 times a week. That’s 10.4 lakh orders a week, about 1.5 lakh a day.\n\n90% weigh less than two kilos. But a drone also has to land somewhere: in a garden, on a flat roof, in front of the tower. I’ll guess that works for 60%. So 1.5 lakh × 90% × 60% = 81,000 a day.\n\n15% of these come in the busiest hour, so about 12,150."],
    ["n", "“Where does it land?” The candidate pictured a real delivery to a real house, and found a condition that nobody had mentioned."],
    ["i", "And how many drones?"],
    ["c", "4 kilometres at 40 kilometres an hour is 6 minutes, so 12 minutes there and back. Loading and handing over take 3 minutes, and changing the battery takes 5. That’s 20 minutes for a trip, so 3 trips an hour.\n\n12,150 ÷ 3 = 4,050 drones. If 15% are being repaired, we need about 4,800."],
    ["i", "Is that better than what we have today?"],
    ["c", "A rider brings about two orders an hour. For the same 12,150 orders, that’s about 6,100 riders. So 4,800 drones would replace 6,100 riders. I’d expected a much larger difference.\n\nThe reason is in the 20 minutes. Only 12 of them are flying. On such a short way, it doesn’t help much that a drone is fast."],
    ["i", "So is there anything a drone is good for?"],
    ["c", "It’s much better when the road is long, slow or missing. Across a river, up a hill, or 30 kilometres to a village. And when every minute counts and the load is light, like blood or medicine for a hospital.\n\nIt fails in heavy rain and strong wind. And that’s exactly when most people order dinner at home. On that evening, the drones stay on the ground, and we’d need all 6,100 riders anyway. So we’d pay for both."],
    ["i", "Please finish with your answer and your advice."],
    ["c", "About 4,800 drones, in a range of 3,000 to 8,000. How many homes have a place to land is what I’m least sure of.\n\nAnd I wouldn’t do it. For dinner in the city, a drone is hardly faster than a scooter, and it can’t fly on the evenings with the most orders. I’d start with 20 drones that carry blood samples between hospitals and laboratories. They have fixed routes, light loads, and minutes really matter. After a year, we’ll know what a trip costs and how often the weather stops us. Then we can talk about dinner again."]
  ],
  takeaways: [
    "Plan for the busiest hour if nobody is supposed to wait.",
    "Go through one trip minute by minute. The fast part may be the short one.",
    "Compare a new idea with what people do today, not with nothing.",
    "Ask when it fails. If that’s the moment you need it most, look for another use."
  ]
},

{
  id: "dialysis",
  prompt: "Dialysis machines clean the blood of people whose kidneys have stopped working. Estimate how many machines a state with 8 crore people needs, so that everyone who needs one is treated.",
  exhibits: {},
  flow: [
    ["c", "I know what dialysis does, but not how common it is. How many people need it for the first time each year? And how often does a patient have to come, for how long?"],
    ["i", "About 150 in every 10 lakh people each year. Three times a week, four hours each time."],
    ["c", "What counts is how many people need dialysis at the same time. That’s the new ones each year × the years they live with it.\n\nThen I need the treatments in a week, and how many of them one machine can do in a week. The first divided by the second gives the machines, plus a reserve."],
    ["i", "Good. How many people is that at the same time?"],
    ["c", "8 crore is 80 times 10 lakh, so 80 × 150 = 12,000 new patients a year. With regular treatment, some live for two years and others for fifteen. I’ll take 5 years on average.\n\n12,000 × 5 = 60,000 people."],
    ["n", "New ones per year × years they stay = people at the same time. The same sum works for hotel guests, students or subscribers."],
    ["i", "And how many machines?"],
    ["c", "60,000 people × 3 is 1.8 lakh treatments a week.\n\nOne takes four hours, plus one hour for cleaning and for the next patient. If a hospital is open for 15 hours a day, that’s 3 a day and 18 in a week of six days. 1.8 lakh ÷ 18 = 10,000 machines. I’d add 10% for repairs and emergencies, so 11,000."],
    ["i", "The state has 3,000. The health minister wants to buy the other 8,000 at once, for the ten largest hospitals."],
    ["c", "I’d advise against it. Someone who lives 100 kilometres away would have to travel there three times a week, every week. Many would give up, and without treatment, they’d die. So the distance matters as much as the number. I’d rather have 800 small centres with ten machines each, so that hardly anyone travels for more than an hour.\n\nAnd machines alone treat nobody. One nurse can look after about four patients. For 8,000 machines and two shifts, that’s 4,000 nurses, and they have to be trained first."],
    ["i", "Checks for diabetes and high blood pressure could prevent one in five of the 12,000 new cases a year."],
    ["c", "One in five is 2,400 fewer new patients a year. After five years, that’s 12,000 fewer people who need dialysis. 12,000 × 3 ÷ 18 = 2,000 machines, and with the reserve 2,200.\n\nAnd 2,400 people a year who don’t have to go to a hospital three times a week for the rest of their lives. That’s worth much more than the machines."],
    ["i", "Please sum up for the minister."],
    ["c", "The state needs about 11,000 machines, in a range of 7,000 to 16,000. It has 3,000, so today, only about one in four patients can be treated. I’m least sure about how many years people live with dialysis.\n\nDon’t buy 8,000 machines at once. Open 100 small centres a year, first in the districts that have none, and start training nurses now. That takes longer than ordering a machine. And check the blood sugar and blood pressure of everyone over 40. It costs little, and in the long run, it prevents more suffering than any machine can treat."]
  ],
  takeaways: [
    "Ask for facts that nobody can guess. That’s a strength, not a weakness.",
    "New ones per year × years they stay = how many there are at the same time.",
    "A number for the whole state says nothing about how far one person has to travel.",
    "Look for what makes the need smaller, not only for what covers it."
  ]
},

{
  id: "citycameras",
  prompt: "Estimate how much storage space it takes to keep the recordings of all security cameras in Delhi for 30 days.",
  exhibits: {},
  flow: [
    ["c", "Only those of the city and the police, or also the ones in shops and at people’s homes? And some cameras show a picture but don’t save it. I’d leave those out."],
    ["i", "All cameras that record, public and private."],
    ["c", "Cameras × data one camera fills in a day × 30 days.\n\nFor the cameras, I’ll go by place: streets and stations, shops and offices, homes. For the data, two things matter: how good the picture is, and whether the camera records all day or only when something moves."],
    ["i", "How many cameras are there?"],
    ["c", "Public ones in streets, stations, schools and hospitals: about 3 lakh.\nShops, offices and restaurants: maybe 8 lakh places. 40% have cameras, 4 on average, so about 13 lakh.\nHomes: 50 lakh households, but several live in one building. Say 20 lakh buildings, and 15% of them have 3 cameras. That’s 9 lakh.\n\nTogether about 25 lakh cameras, one for every eight people."],
    ["i", "A film of two hours takes about 1.3 GB. A thousand GB are one terabyte."],
    ["c", "A day has 12 times two hours, so a camera that never stops fills about 16 GB a day.\n\nPublic cameras never stop: 3 lakh × 16 GB = 48 lakh GB a day.\nThe others mostly record when something moves. If that’s a third of the time, it’s 5.3 GB a day. 22 lakh × 5.3 GB = 117 lakh GB.\n\nTogether 165 lakh GB, or 16,500 terabytes a day. For 30 days, that’s about 5 lakh terabytes."],
    ["n", "Hardly anyone knows how much a camera records. But everyone has downloaded a film. Look for something you know that behaves in the same way."],
    ["i", "Can you make that easier to imagine?"],
    ["c", "A large hard disk holds 10 terabytes and costs about ₹20,000. So it takes 50,000 of them, for ₹100 crore. That’s ₹400 for each camera. A camera costs a few thousand rupees, so that’s in the right range. If I’d got ₹20,000 for each, I’d go back and look for a mistake."],
    ["i", "A start-up wants to sell software that watches all these pictures. What do you think?"],
    ["c", "Today, almost nobody does. 25 lakh cameras for 24 hours make 6 crore hours a day. If one person watches ten screens for eight hours, that’s 80 hours. It would take 7.5 lakh people. So there’s a need for software.\n\nBut think of the false alarms. One in 1,000 hours sounds very good. With 6 crore hours, that’s 60,000 false alarms a day, and after two days nobody looks any more. So I’d start with one thing that software sees well, like smoke in a market at night. And many people don’t want to be watched at every corner. The start-up needs an answer to that before the first sale."],
    ["i", "The city asks whether 30 days is the right time to keep them."],
    ["c", "My estimate for 30 days is about 5 lakh terabytes, in a range of 2 to 10 lakh. The number of private cameras is what I’m least sure of.\n\nBut I’d ask how old a recording is when someone needs it. After an accident or a theft, people usually ask within a few days. If that’s true, 7 days are enough. That saves more than three quarters of the space, about ₹77 crore of disks. It’s also better for everyone who’s been filmed, because what’s been deleted can’t be stolen. So look at the last 1,000 requests from the police first. If 950 of them came within a week, keep recordings for a week, and longer only when someone asks for it."]
  ],
  takeaways: [
    "Go from something you know, like the size of a film, to what you don’t know.",
    "Break a huge number down to one unit, and see whether it makes sense.",
    "When there’s very much of something, even rare mistakes add up.",
    "Question the task as well. The best answer to “how much space?” may be “less”."
  ]
},

{
  id: "roofpower",
  prompt: "Estimate whether solar panels on all roofs of Jaipur could supply the city with the electricity it uses.",
  exhibits: {},
  flow: [
    ["c", "Over a whole year, or at every moment, even at night? Those are very different questions. And do we count all roofs, so homes, shops, offices and factories?"],
    ["i", "All roofs. Begin with the whole year. We’ll come to the night."],
    ["c", "What the roofs can deliver in a day, and what the city uses in a day.\n\nFor the first, I need the area of the roofs, the part that’s really free, and what a square metre delivers. For the second, I’d take the people and what each of them uses, including shops, factories and street lights."],
    ["i", "Start with the roofs."],
    ["c", "Homes: with five people in a family, that’s 8 lakh families. Some share a house, so I’ll say 5 lakh buildings with 90 square metres of roof. Water tanks, shade and washing lines need space. If 40% is free, that’s 36 square metres each, so 180 lakh.\nShops, offices, schools and factories: 60,000 buildings with 300 square metres, and half of it is free. That’s 90 lakh.\n\nTogether 270 lakh square metres."],
    ["n", "Water tanks and washing lines! The candidate went up to a real roof in their head. That’s better than multiplying by some factor."],
    ["i", "In Jaipur, ten square metres of panels give about 4.5 units of electricity a day."],
    ["c", "270 lakh square metres are 27 lakh times ten. 27 lakh × 4.5 = 121.5 lakh units a day.\n\nThe city: I’ll take 5 units a day for each person, 1.5 at home and 3.5 for shops, offices, factories and water pumps. 40 lakh × 5 = 200 lakh units a day.\n\n121.5 of 200 is about 60%. So over a year, the roofs could cover more than half."],
    ["i", "And at noon? Then ten square metres give 0.8 units an hour, and the city needs about 10 lakh units an hour."],
    ["c", "At noon, the roofs give 27 lakh × 0.8, almost 22 lakh units an hour. That’s more than twice what the city needs at that time. At eight in the evening, when everyone’s at home, they give nothing.\n\nSo 60% is true for the year and wrong for every single hour. Jaipur has enough roofs. What it doesn’t have is sun at night."],
    ["i", "So how far does it get without batteries?"],
    ["c", "The city needs 10 lakh units an hour at noon. At 0.8 for ten square metres, that takes 12.5 lakh times ten, so 125 lakh square metres. That’s less than half of the free roofs.\n\nThey give 12.5 lakh × 4.5 = 56 lakh units a day. Out of 200 lakh, that’s 28%."],
    ["i", "Your answer?"],
    ["c", "Over a whole year, the roofs could deliver about 60% of the electricity, in a range of 40% to 80%. But not at the right time. Without batteries, it’s a little more than a quarter.\n\nThat’s still a lot. I’d start with the large roofs of schools, offices and factories. They have 90 of the 125 lakh square metres we need, and they use electricity while the sun shines. It’s easier to talk to 60,000 owners than to 5 lakh. And I’d make electricity cheaper at noon, so that people pump water and wash clothes at that time. That costs less than any battery. The number I’m least sure of is how much of a roof is really free. I’d find out with photos from the air."]
  ],
  takeaways: [
    "Ask whether “enough” means over a year or at every moment.",
    "Picture the real thing, with its water tanks and washing lines.",
    "A result can be right for the year and wrong for every single hour.",
    "Changing when people use something can be cheaper than storing it."
  ]
}

], {
"orders": [
  ["clarifying", "Settle the scope before you touch a number."],
  ["structuring", "Lay out your approach, then estimate how many people could order."],
  ["communication", "Defend your assumption, or flag it as one to test."],
  ["math", "How often do they order? Get to orders a day.", { q: "Orders a day, in lakh", v: 4.5, lo: 2, hi: 10 }],
  ["analysis", "Check it a second way."]
],
"haircuts": [
  ["clarifying", "What would you like to settle before you begin?"],
  ["structuring", "How will you get to the number? Name the groups you’d split people into."],
  ["math", "Haircuts for each group, then leave out the ones at home.", { q: "Paid haircuts a year, in crore", v: 8.3, lo: 4, hi: 15 }],
  ["analysis", "Look at it from the other side: who cuts all this hair?"],
  ["synthesis", "Name it, then give your answer with a range."]
],
"autodriver": [
  ["clarifying", "What makes a big difference here? Ask about it."],
  ["structuring", "Lay out the sum before you put in numbers."],
  ["math", "What does a driver take in on one day?", { q: "Taken in on one day, in ₹", v: 1350, lo: 700, hi: 2500 }],
  ["math", "Take off the costs. Then go from a day to a month.", { q: "Left in a month, in ₹", v: 15600, lo: 8000, hi: 30000 }],
  ["analysis", "Compare it with something you know."],
  ["insight", "Which of your numbers has the most room?"]
],
"toothpaste": [
  ["clarifying", "What counts, and how should the answer look?"],
  ["structuring", "How will you split 145 crore people?"],
  ["math", "Count in tubes of 100 grams.", { q: "Tubes of 100 grams a year, in crore", v: 350, lo: 150, hi: 700 }],
  ["math", "Use a price you know from a shop.", { q: "Spent on toothpaste a year, in ₹ crore", v: 17500, lo: 6000, hi: 40000 }],
  ["analysis", "Break it down to one person or one family."],
  ["insight", "Which part of your sum could still get larger?"]
],
"weddings": [
  ["clarifying", "What do you need to pin down?"],
  ["structuring", "It’s hard to guess one day. What’s easier to estimate first?"],
  ["math", "Delhi has about 2 crore people.", { q: "Weddings in Delhi in a year, in lakh", v: 1.8, lo: 0.8, hi: 3 }],
  ["math", "Spread them over the year, but not evenly.", { q: "Weddings on one popular day", v: 7000, lo: 2500, hi: 18000 }],
  ["analysis", "Check it with places, or with one neighbourhood."],
  ["insight", "Think about the day after, too."]
],
"screen": [
  ["clarifying", "Ask what should be included."],
  ["structuring", "Lay out the equation, then start with seats and shows."],
  ["communication", "Explain the assumption in a sentence or two."],
  ["math", "Viewers in a year, then rupees per viewer.", { q: "Revenue a year, in ₹ crore", v: 5.9, lo: 3, hi: 12 }],
  ["analysis", "Which assumption moves the answer most?"]
],
"acs": [
  ["clarifying", "Settle what counts and where."],
  ["structuring", "Lay out the equation before the numbers."],
  ["math", "Split the households, then count the ACs.", { q: "ACs in Delhi homes today, in lakh", v: 33, lo: 15, hi: 65 }],
  ["math", "Replacements plus growth, then add businesses.", { q: "ACs sold in a year, in lakh", v: 7.5, lo: 4, hi: 15 }],
  ["analysis", "Check it another way, and give a range."]
],
"cabrides": [
  ["clarifying", "Which vehicles, which day, which area?"],
  ["structuring", "Why do people take a cab? Build your groups from that."],
  ["math", "Work out the three groups.", { q: "Cab rides a day, in lakh", v: 5.2, lo: 2, hi: 11 }],
  ["analysis", "How many cabs are there, and how many rides does one do in a day?"],
  ["math", "How many of those who want a cab get one?", { q: "Share of people who get a cab in the rain, in %", v: 46, tol: 2 }],
  ["insight", "More cars, fewer trips, or something in between?"]
],
"tollplaza": [
  ["clarifying", "What do you need to know about the road and the day?"],
  ["structuring", "How will you get from the road to the money?"],
  ["math", "Start with one lane in one busy hour.", { q: "Vehicles a day", v: 62400, lo: 25000, hi: 120000 }],
  ["math", "Split the vehicles and give each group a toll.", { q: "Taken in on one day, in ₹ crore", v: 1.05, lo: 0.3, hi: 2.5 }],
  ["analysis", "Check the busiest hour at the gates."],
  ["math", "How much less does the plaza take in on a day?", { q: "Less a day, in ₹ lakh", v: 11.7, tol: 0.4 }],
  ["synthesis", "Give the number, the range, and what it depends on most."]
],
"phonescreens": [
  ["clarifying", "What counts as a repair, and what doesn’t?"],
  ["structuring", "Follow a phone from the shop to the repair. Which steps are there?"],
  ["math", "Pune has about 70 lakh people.", { q: "Screens repaired in a year, in lakh", v: 3.3, lo: 1.2, hi: 8 }],
  ["math", "A price for each of the two groups.", { q: "Spent in a year, in ₹ crore", v: 164, lo: 50, hi: 450 }],
  ["analysis", "Who repairs all these screens?"],
  ["insight", "Where’s the money, and what do these people care about?"]
],
"evchargers": [
  ["clarifying", "What does “need” mean here, and for which vehicles?"],
  ["structuring", "Cars don’t all charge in the same way. What should you count instead of cars?"],
  ["math", "How many electric cars will there be in 2030?", { q: "Electric cars in Mumbai in 2030, in lakh", v: 1.3, lo: 0.4, hi: 4 }],
  ["math", "How much electricity comes from public chargers in a day?", { q: "Units from public chargers a day, in lakh", v: 6.9, lo: 1.5, hi: 22 }],
  ["math", "What does one charger deliver in a day?", { q: "Fast chargers needed", v: 3300, lo: 800, hi: 11000 }],
  ["insight", "Who needs them most, and where are those people during the day?"],
  ["synthesis", "The number, the range, what it depends on, and what the city should do now."]
],
"drones": [
  ["clarifying", "What’s “small”, and how fast must it be?"],
  ["structuring", "What decides the number of drones?"],
  ["math", "Gurugram has about 20 lakh people.", { q: "Orders for drones in the busiest hour", v: 12150, lo: 2500, hi: 45000 }],
  ["math", "Go through one trip, minute by minute.", { q: "Drones needed", v: 4800, lo: 900, hi: 18000 }],
  ["analysis", "Compare it with riders on scooters."],
  ["insight", "When is it much better than a scooter? And when does it fail?"],
  ["synthesis", "The number, the range, and whether you’d do it."]
],
"dialysis": [
  ["clarifying", "There are medical facts you can’t guess. Ask for them."],
  ["structuring", "New patients in a year aren’t all patients. How do you get from one to the other?"],
  ["math", "Say how many years you assume, and why.", { q: "People who need dialysis at the same time", v: 60000, lo: 22000, hi: 130000 }],
  ["math", "Go through the day of one machine.", { q: "Machines needed", v: 11000, lo: 3500, hi: 30000 }],
  ["insight", "Think of one patient who has to come three times a week."],
  ["math", "How many machines does that save in the long run? Use five years and 18 treatments a week.", { q: "Machines saved in the long run", v: 2200, tol: 210 }],
  ["synthesis", "The number, the range, and what to do first."]
],
"citycameras": [
  ["clarifying", "Which cameras count?"],
  ["structuring", "Name the parts of the sum."],
  ["math", "Delhi has about 2 crore people and 50 lakh households.", { q: "Cameras in Delhi, in lakh", v: 25, lo: 7, hi: 75 }],
  ["math", "How much space do 30 days take?", { q: "Space for 30 days, in lakh terabytes", v: 5, lo: 1, hi: 25 }],
  ["analysis", "What would it cost? And does that make sense for one camera?"],
  ["insight", "Who watches them today? And what happens to rare mistakes when there’s so much of it?"],
  ["synthesis", "Give your estimate with a range, and answer that question."]
],
"roofpower": [
  ["clarifying", "“Supply the city” can mean two different things. Which ones?"],
  ["structuring", "Which two numbers do you have to compare, and what do you need for each?"],
  ["math", "Jaipur has about 40 lakh people.", { q: "Usable roof area, in lakh square metres", v: 270, lo: 70, hi: 900 }],
  ["math", "What do the roofs deliver, compared with what the city uses?", { q: "Share of the electricity from roofs, over a year, in %", v: 60, lo: 12, hi: 190 }],
  ["insight", "Compare noon with eight in the evening. What’s the real problem?"],
  ["math", "Cover only as many roofs as the city can use at noon.", { q: "Share of the electricity then, in %", v: 28, tol: 2 }],
  ["synthesis", "Could they or not? Then what the city should do first."]
]
});
