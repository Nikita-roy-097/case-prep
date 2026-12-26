// CaseKraft written cases: unconventional. Original examples written for this site, in the style of consulting-club casebooks.
// None of the text comes from a casebook, and the companies are made up. mocks.js has the title, level and length of each case.
// flow lines: ["i", text] interviewer, ["c", text] a strong answer, ["n", text] coach’s note; a third item names an exhibit shown after the line.
// Below the cases: what to ask the student at each turn, in order: [skill, instruction, check?]. 0 marks a turn that needs no answer.
// check: { q: what to enter, v: the answer, tol: how far off is still right } or { q, v, lo, hi } for an open estimate.
window.CK_PLAY([

{
  id: "metro",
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
  id: "feast",
  prompt: "A caterer in Jaipur cooks for large weddings. A family orders food for 700 guests, but sometimes 600 come and sometimes 800. So either food is thrown away or there isn’t enough. How much should the caterer cook?",
  exhibits: {
    e1: { title: "Exhibit 1: Ten weddings, each planned for 700 guests", head: ["Guests who came", "Weddings"], rows: [["600", "1"], ["650", "2"], ["700", "4"], ["750", "2"], ["800", "1"]] },
    e2: { title: "Exhibit 2: What it costs (₹)", head: ["Item", "Amount"], rows: [["Cooking one meal", "600"], ["One guest without a proper meal", "1,500"]], note: "The 1,500 covers food ordered at the last minute and money given back to the family." }
  },
  flow: [
    ["c", "How much does the number of guests change from wedding to wedding, and can the caterer find out earlier who’s coming?\n\nAnd what does a mistake cost in each direction? A meal too many is thrown away. A meal too few means an unhappy family. If one is much worse than the other, we shouldn’t aim for the middle."],
    ["i", "Here are the last ten weddings.", "e1"],
    ["c", "On average, exactly 700 guests came. So families don’t guess badly. But only four weddings out of ten were right at 700. Three times fewer people came, and three times more. So if the caterer always cooks 700 meals, there isn’t enough food at three weddings out of ten. What does that cost?"],
    ["i", "This much.", "e2"],
    ["c", "Cooking: 700 × ₹600 = ₹4.2 lakh.\nMissing meals: 50 at two weddings and 100 at one, so 200 at ten weddings, or 20 on average. 20 × ₹1,500 = ₹30,000.\n\nTogether ₹4.5 lakh for a wedding."],
    ["i", "And if the caterer cooks more, or less?"],
    ["c", "750 meals cost ₹4.5 lakh. Food runs out only once in ten weddings, when 50 meals are missing. That’s 5 on average, or ₹7,500. Together ₹4.575 lakh.\n\n800 meals cost ₹4.8 lakh, and nobody ever goes hungry. With 650 meals, 55 are missing on average, and it comes to ₹4.725 lakh. So 700 is the cheapest, but 750 costs only ₹7,500 more."],
    ["n", "The two best choices are almost equal. That’s the moment to think about what the numbers leave out."],
    ["i", "So, 700?"],
    ["c", "I’d cook 750. It costs ₹7,500 more for each wedding, and in return, food runs out once in ten weddings and not three times. Hundreds of guests sit at those tables, and some of them will soon plan a wedding of their own. One evening with empty dishes can cost the caterer the next three orders. That’s worth more than ₹7,500."],
    ["i", "Can the caterer do better than guess?"],
    ["c", "Yes, by deciding later. Not everything has to be cooked in the afternoon. Rice, bread and lentils are ready within half an hour. So I’d cook 650 full meals and keep ingredients for another 150 next to the stove. What isn’t needed goes back into the store.\n\nAnd someone should count at the entrance. After the first hour, the caterer knows much more than the family knew three weeks ago."],
    ["i", "Please sum up."],
    ["c", "If the family says 700, cook 750. It costs ₹7,500 more on average than the cheapest choice, but food runs out at one wedding in ten and not at three.\n\nThen get better at it. Cook 650 meals beforehand, keep ingredients for 150 more, and count the guests in the first hour. Agree with a charity that it picks up what’s left the same night. And write down how many guests came to each wedding, with the month and the day of the week. After 50 weddings, the caterer will know better than the families how many will come."]
  ],
  takeaways: [
    "If too little costs more than too much, aim above the average.",
    "When two choices cost nearly the same, look at what the numbers leave out.",
    "Deciding later is often better than guessing better.",
    "Write down what really happened. The next guess will be a better one."
  ]
},

{
  id: "slowlifts",
  prompt: "An office tower in Gurugram has 20 floors and four lifts. Between nine and ten in the morning, people wait up to half an hour in front of them. The owner has an offer for a fifth lift for ₹2 crore. What would you do?",
  exhibits: {
    e1: { title: "Exhibit 1: The morning", head: ["Item", "Number"], rows: [["People who arrive between 9 and 10", "1,500"], ["People in a full lift", "12"], ["One trip up and back", "3 minutes"]] },
    e2: { title: "Exhibit 2: What a trip of 3 minutes is made of", head: ["Part", "Time"], rows: [["Driving up and down", "63 seconds"], ["Each stop", "9 seconds, and there are 9 stops on average"], ["Getting in on the ground floor", "36 seconds"]] }
  },
  flow: [
    ["i", "Where would you begin?"],
    ["c", "I’d compare how many people arrive with how many the lifts can carry. If more arrive, there are three ways out: carry more people, have fewer arrive at the same time, or make the wait less annoying. A new lift is only one idea of the first kind, and it’s the most expensive one. So I’d look at the others first."],
    ["i", "Here’s the morning.", "e1"],
    ["c", "A trip takes three minutes, so a lift makes 20 trips an hour. 4 lifts × 20 trips × 12 people = 960 people. But 1,500 arrive. At ten o’clock, 540 are still waiting, and the last one waits another 34 minutes.\n\nA fifth lift would bring the total to 1,200. That’s still less than 1,500. So for ₹2 crore, there’d still be a queue."],
    ["n", "The candidate checked the expensive idea first, with numbers that were already on the table."],
    ["i", "Here’s what a lift does with its three minutes.", "e2"],
    ["c", "The stops do: nine times nine seconds is 81 seconds. It stops that often because twelve people want to go to almost as many different floors.\n\nWhat if each lift serves only five floors? The first one goes to floors 1 to 5, the second to 6 to 10, and so on. Then twelve people can’t choose more than five floors, so there are at most five stops."],
    ["i", "How many people would that carry?"],
    ["c", "63 + 5 × 9 + 36 = 144 seconds. That’s 25 trips an hour. 4 lifts × 25 trips × 12 people = 1,200 people an hour. That’s as much as with a fifth lift, for the price of four signs."],
    ["i", "1,500 people arrive. There’s still a queue."],
    ["c", "Yes, 300 people at ten o’clock, and the last one waits 15 minutes. Better, but not good. So now fewer people have to arrive at the same time. The tower has several companies. If one with 400 people starts work 45 minutes later, only 1,100 arrive between nine and ten. That’s less than the lifts can carry, and then there’s hardly any queue."],
    ["i", "Its manager says: “My people are used to nine o’clock.”"],
    ["c", "I’d count for them: “Your people stand in front of a lift for about 20 minutes every morning. That’s more than an hour and a half a week for each of them. If they start at 9:45, they walk straight in.” Then I’d ask for a test of two weeks and let the people themselves say which they like better. If one company says no, I’d ask the next. We only need one."],
    ["i", "What do you tell the owner?"],
    ["c", "Don’t buy it. Even with five lifts, only 1,200 people get up in an hour, and 1,500 arrive.\n\nGive each lift five floors. That takes four signs and a new setting, and it brings the same 1,200. Then ask one company with about 400 people to start 45 minutes later. The wait falls from half an hour to a few minutes. Start on Monday, with someone at the entrance who shows people the right lift. Count at 9:30 and at 10 how many are waiting. If it isn’t better after two weeks, you’ve lost nothing, and the lift company will still be there."]
  ],
  takeaways: [
    "Compare how many arrive with how many you can serve before you buy anything.",
    "Look inside the process. Here the stops took the time, not the driving.",
    "You can also spread the demand instead of serving all of it at once.",
    "Try the quick and cheap ideas first. They may be enough."
  ]
},

{
  id: "exampapers",
  prompt: "After the class 12 exams, a state’s school board has 12 lakh papers to mark. It takes 30 working days, and by then many colleges have closed their admissions. The board wants results in 18 days with the same teachers. How?",
  exhibits: {
    e1: { title: "Exhibit 1: How papers are marked today", head: ["Item", "Number"], rows: [["Teachers who mark", "2,000"], ["Papers one teacher marks in a day", "40"], ["Every paper is marked", "twice, by two different teachers"]] },
    e2: { title: "Exhibit 2: How far apart two teachers were last year", head: ["Difference, out of 100 marks", "Share of papers"], rows: [["Less than 5", "82%"], ["5 to 10", "13%"], ["More than 10", "5%"]] }
  },
  flow: [
    ["c", "Is 18 days fixed because the colleges close then? And I take it that the marks have to be as fair as today, because these results decide what happens in a young person’s life. Are there really no more teachers, and can they work longer hours?"],
    ["i", "Yes, the colleges close then. The marks must stay fair, and there are no more teachers and no longer days. This is how it works today.", "e1"],
    ["c", "2,000 teachers × 40 papers = 80,000 a day. 12 lakh papers, each marked twice, are 24 lakh markings. 24 lakh ÷ 80,000 = 30 days.\n\nSo the teachers aren’t slow. Half of the time goes into marking everything a second time."],
    ["i", "There’s a reason for the second marking."],
    ["c", "Sure, it’s there to find mistakes. I see three ways. Teachers could mark faster, but that leads to more mistakes, so I don’t want it. They could lose less time on other things, like carrying papers and adding up marks. Or we do the second marking only where it finds something.\n\nI’d look at the third first, because that’s where half of the time goes. How often do two teachers disagree?"],
    ["i", "Here’s last year.", "e2"],
    ["c", "For 82% of the papers, hardly anything. Two teachers are less than five marks apart. Only for 5% is the difference really large. So we mark 12 lakh papers a second time to find 60,000. That’s a lot of work for few mistakes. The difficulty is that nobody knows in advance which 60,000 they are."],
    ["i", "Exactly. So how would you choose?"],
    ["c", "By two rules. First, papers where a few marks decide something: those close to the pass mark and those close to the top. Second, papers of a teacher who marks differently from the others. To find out, I’d mix ten papers into everyone’s pile that experienced teachers have already marked. Whoever is far off gets help, and all of that day’s papers are marked again.\n\nThat might be one paper in five. And everyone who’s unhappy with a result can ask for a second marking."],
    ["n", "The second marking doesn’t disappear. It goes to where it finds something."],
    ["i", "How long does it take then?"],
    ["c", "12 lakh + 2.4 lakh = 14.4 lakh markings. At 80,000 a day, that’s 18 days. It fits, but without a single spare day.\n\nSo I’d also hire helpers who carry papers and add up marks. If each teacher then marks 44 papers a day and not 40, it’s done in a little over 16 days. That’s our reserve."],
    ["i", "Please give the board your recommendation."],
    ["c", "Mark every paper once and only one in five a second time. That takes 18 days instead of 30. The second marking goes to papers close to the pass mark or the top, and to teachers who mark differently from the others. With helpers for carrying and adding up, you’ll have almost two days to spare.\n\nBefore you do it, test it on last year’s papers. You already have both marks for each of them. Look whether our two rules would have found the 5% where teachers were far apart. If they find most of them, use the rules in March. If not, change them while there’s still time. And tell pupils early that anyone can ask for a second marking, for free."]
  ],
  takeaways: [
    "Ask where the time goes before you ask people to work faster.",
    "Checking costs time too. Do it where it finds something.",
    "Test a new rule on last year’s data, when you already know the right answer.",
    "A plan that needs every single day has no reserve. Build one in."
  ]
},

{
  id: "trees",
  prompt: "Last year, a state spent ₹30 crore on planting 20 lakh trees along roads and in villages. It was in every newspaper. A year later, most of the trees are dead. How should the next ₹30 crore be spent?",
  exhibits: {
    e1: { title: "Exhibit 1: Last year’s programme", head: ["Item", "Number"], rows: [["Young trees planted", "20 lakh"], ["Cost of planting one", "₹150"], ["Still alive after a year", "20%"]] },
    e2: { title: "Exhibit 2: Why the others died", head: ["Reason", "Share"], rows: [["No water in the first summer", "55%"], ["Eaten by goats and cows", "30%"], ["Wrong kind of tree for the place", "15%"]] }
  },
  flow: [
    ["i", "Here’s what we know about last year. The report calls it a success: ₹150 for a tree.", "e1"],
    ["c", "20% of 20 lakh is 4 lakh trees alive. ₹30 crore ÷ 4 lakh = ₹750 for each living tree. That’s five times what the report says."],
    ["i", "How could it come to that?"],
    ["c", "It counted the trees that were planted, and planting is the easy part. If people are asked for 20 lakh holes with a tree in them, they’ll dig 20 lakh holes. Nobody was asked whether the tree was still there a year later.\n\nSo before we talk about money, I’d change the number we count: trees that are alive after two summers."],
    ["i", "Here’s why they died.", "e2"],
    ["c", "Water first, that’s more than half. In the first two summers, somebody has to water the trees twice a week. That has to be someone who lives nearby.\nAnimals: a simple fence around each tree, from thorny branches or bamboo.\nThe wrong kind of tree: ask the people who live there. They know what grows by itself.\n\nNone of this is difficult. But it costs money, and somebody has to feel responsible."],
    ["i", "With water, a fence and the right kind of tree, one tree costs ₹300, and 75% survive."],
    ["c", "₹30 crore ÷ ₹300 = 10 lakh trees. 75% of them survive, so 7.5 lakh. That’s ₹400 for each living tree and not ₹750.\n\nWe plant half as many and end up with almost twice as many."],
    ["n", "“Plant half, get twice as many” is the whole case in five words. A sentence like that is worth looking for."],
    ["i", "The minister isn’t happy. “Last year 20 lakh, this year only 10 lakh? What will the newspapers write?”"],
    ["c", "I’d say: “Last year’s trees are dead, and one day a newspaper will print a photo of that. This year, you can be the first minister who counts living trees.” I’d offer a new number, 7.5 lakh trees alive after two summers. And a photo of the same row of trees every year, so that everyone can see them grow. That’s a story that gets better with time."],
    ["i", "Who waters the trees?"],
    ["c", "The people who live next to them. I’d pay a village group ₹90 for each tree: ₹30 at the start and ₹30 after each summer, but only for trees that are alive. A group that looks after 1,000 trees can earn ₹90,000.\n\nAnd I’d let them choose trees that give something back, like mango or tamarind. Then they still have a reason to look after them when our money has ended."],
    ["i", "Your advice in one minute?"],
    ["c", "Plant 10 lakh trees and not 20 lakh, and look after them for two summers. You’ll have 7.5 lakh living trees instead of 4 lakh, for the same money.\n\nPay the villages for trees that are alive, not for holes in the ground, and let them choose what grows there. Plant in June, when the rain does the watering for the first weeks. Every summer, someone from outside counts one row in a hundred. Report that number, even in a bad year. If fewer than half are alive in a village, find out why before you plant there again."]
  ],
  takeaways: [
    "Count what you want to have in the end, not what’s easy to count.",
    "Divide the cost by what lasts, not by what you started with.",
    "Doing less, but properly, can bring more.",
    "Pay for the result, and people will take care of it."
  ]
},

{
  id: "vaccines",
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
  id: "bloodbank",
  prompt: "A state has 40 blood banks, and each keeps its own stock. Every year, 36,000 bags of blood are thrown away because they’ve become too old. At the same time, hospitals often can’t get the blood group they need. How would you solve this?",
  exhibits: {
    e1: { title: "Exhibit 1: The 40 blood banks", head: ["Size", "Number", "Bags collected a year", "Thrown away"], rows: [["Large, in the cities", "10", "2,00,000", "5%"], ["Small, in the districts", "30", "1,00,000", "26%"]], note: "Blood keeps for 35 days." },
    e2: { title: "Exhibit 2: One small blood bank", head: ["Blood group", "Bags in stock", "Needed"], rows: [["Common groups", "60", "8 a day"], ["Rare groups", "10", "1 every ten days"]] }
  },
  flow: [
    ["c", "Is there too little blood in the state as a whole, or is it in the wrong place? That makes all the difference. In the first case, we need more donors. In the second, we need a better way to share. I’d also like to know how long blood keeps, and what a hospital does today when a group is missing."],
    ["i", "On the whole, there’s enough. When a group is missing, the family drives from one blood bank to the next. Here’s where blood is thrown away.", "e1"],
    ["c", "Large: 5% of 2,00,000 is 10,000 bags. Small: 26% of 1,00,000 is 26,000 bags. So 26,000 of 36,000, or 72%, come from the small ones, although they collect only a third of the blood.\n\nI don’t think people there are careless. I’d guess it’s because in a small place, you never know what tomorrow brings."],
    ["i", "Let’s look at one of them.", "e2"],
    ["c", "One is needed every ten days, so 3.5 are used in 35 days. 6.5 of the ten become too old.\n\nAnd still, the blood bank is right to keep them. If someone with a rare group has an accident tomorrow, the blood has to be there. So 30 small blood banks each keep ten bags for the same fear. That’s 300 rare bags in 30 fridges, for about three patients a day in all districts together."],
    ["i", "So what do you suggest?"],
    ["c", "Keep the rare groups together. In one town, chance decides whether somebody needs a rare bag this week. In 30 towns together, it’s quite steady, about three a day. A shared stock of 45 bags would last for 15 days, long before anything gets too old. So 45 bags do the work of 300, and patients are more likely to get what they need.\n\nI’d keep them in the ten large blood banks, with one list that all 40 can see."],
    ["n", "One shared reserve can be much smaller than many separate ones. The same idea works for spare parts, hospital beds and cash."],
    ["i", "And if somebody’s bleeding right now, 80 kilometres away?"],
    ["c", "Then two hours can be too long. So every small blood bank keeps a few bags of O negative, which doctors can give to almost anyone in an emergency. That covers the first hours. Meanwhile, a motorbike brings the right group. I’d draw a circle around every large blood bank: whoever is more than two hours away keeps more of its own."],
    ["i", "Suppose the small ones then throw away 8% and not 26%. A bag costs ₹1,500 to collect and test. Riders and the list cost ₹70 lakh a year."],
    ["c", "18% of 1,00,000 bags is 18,000 bags a year. At ₹1,500, that’s ₹2.7 crore. After ₹70 lakh for riders and the list, ₹2 crore is left. And 18,000 people didn’t give their blood for nothing."],
    ["i", "The head of a large blood bank says: “Why should I send my blood away? If I run out, I’m the one to blame.”"],
    ["c", "I’d say: “You’re right to worry, so let’s make it a rule and not a favour.” Whoever sends a bag gets ₹1,500 for it the same day. Whoever sends often is served first when they need something. And because everyone sees the same list, nobody is alone with the blame. If a bag is missing, it’s missing for the whole state, and we all see it early enough to call donors."],
    ["i", "Please sum up."],
    ["c", "The state has enough blood, but it’s in the wrong place. Thirty small blood banks each keep rare groups just in case, and two thirds of those bags become too old.\n\nKeep the rare groups in the ten large blood banks, with one list for all 40 and riders who reach every district within two hours. The small ones keep the common groups and some O negative for emergencies. That saves about 18,000 bags a year and ₹2 crore. Start with one large blood bank and the three districts around it for three months. Look at two numbers: bags thrown away, and how long a patient waits for a rare group. The second one matters more."]
  ],
  takeaways: [
    "Too much and too little at the same time often means that things are in the wrong place.",
    "One shared reserve needs much less than many separate ones.",
    "Keep close by only what’s needed at once.",
    "Fear of being blamed makes people hold on to things. Change the rules, not the people."
  ]
},

{
  id: "waterloss",
  prompt: "An Indian city pumps 500 million litres of water into its pipes every day, but only 300 million are paid for. Some areas have water for two hours a day. The mayor wants to build a new waterworks for ₹500 crore. Is that the best answer?",
  exhibits: {
    e1: { title: "Exhibit 1: Where the other 200 million litres a day go", head: ["Reason", "Million litres a day"], rows: [["Leaks in the pipes", "120"], ["Taken without paying", "50"], ["Old meters that show too little", "30"]] },
    e2: { title: "Exhibit 2: Three ways to bring more water", head: ["Measure", "Cost", "Million litres a day"], rows: [["New waterworks", "₹500 crore", "100"], ["New pipes in the old town", "₹90 crore", "50"], ["New pipes in the rest of the city", "₹600 crore", "40"]] }
  },
  flow: [
    ["i", "Where would you begin?"],
    ["c", "Two very different things. Some water really disappears, through holes in the pipes. And some reaches people who don’t pay for it, because they take it or because the meter is wrong. In the first case, we’re missing water. In the second, we’re missing money.\n\nSo I’d split the 200 million first. Then I’d compare every solution by one number: what does it cost to bring one more litre to someone’s tap?"],
    ["i", "Good. Here’s the split.", "e1"],
    ["c", "120 million litres really are lost. That’s more than the new waterworks would bring.\n\nThe other 80 million are used by someone. That’s 80,000 times 1,000 litres a day. At ₹10, it’s ₹8 lakh a day, or ₹29.2 crore a year. That’s money we could use for repairs."],
    ["i", "Now the measures.", "e2"],
    ["c", "Waterworks: ₹500 crore ÷ 100 = ₹5 crore.\nOld town: ₹90 crore ÷ 50 = ₹1.8 crore.\nRest of the city: ₹600 crore ÷ 40 = ₹15 crore.\n\nSo “repair the pipes” isn’t one answer. In the old town, it’s by far the cheapest way to get water. Everywhere else, it’s the most expensive."],
    ["n", "The candidate kept the two pipe projects apart. Together they’d cost ₹690 crore for 90 million litres, and the good one would have gone down with the bad one."],
    ["i", "The new waterworks still brings the most water."],
    ["c", "Does it? It flows through the same old pipes. Today, 120 of 500 million litres leak out on the way, which is 24%. So of 100 million new litres, only 76 million arrive. That makes it ₹6.6 crore for each million, not ₹5 crore.\n\nIt’s like filling a bucket with a hole. First close the hole, then pour in more."],
    ["i", "The mayor says: “Nobody comes to a ceremony for a pipe under the road.”"],
    ["c", "True. But everybody comes when the water stays on. 50 million litres a day are enough for 5 lakh people at 100 litres each. I’d suggest: “Promise the old town water for eight hours a day by next summer. Then turn on a tap there yourself.” People who’ve carried buckets for twenty years will remember that longer than a waterworks outside the city."],
    ["i", "Who pays for the pipes?"],
    ["c", "Not all of it, but perhaps two thirds, so about ₹19.5 crore a year. Then the ₹90 crore is paid back in less than five years.\n\nI’d be careful about how. Many of those who take water without paying are poor and never got a connection. Cutting them off helps nobody. I’d offer them a legal connection for little money. And I’d go to the large users first: hotels, factories and people who fill tankers and sell the water."],
    ["i", "What do you tell the mayor?"],
    ["c", "Not now. Repair the pipes in the old town first. For ₹90 crore, you get 50 million litres a day, at ₹1.8 crore for each million. The new waterworks costs ₹5 crore for each, and ₹6.6 crore if you count what leaks out on the way.\n\nAt the same time, replace old meters and offer cheap legal connections. That could pay for the pipes within five years. Look at the waterworks again in two years. You may need only half of it. The first step costs almost nothing: measure the water in the old town between two and four at night, street by street. Hardly anyone uses water at that time, so what flows then is a leak."]
  ],
  takeaways: [
    "Separate what’s really lost from what just isn’t paid for.",
    "Compare solutions by what one unit costs where it’s needed.",
    "Don’t pour more into something that leaks.",
    "Give the person who decides a result that people can see."
  ]
},

{
  id: "nurses",
  prompt: "A hospital in Coimbatore has 800 nurses, and 280 of them leave every year. New ones have to be found and trained, and patients complain. The director wants to raise all salaries by 10%. Would that solve the problem?",
  exhibits: {
    e1: { title: "Exhibit 1: The 280 nurses who left last year", head: ["How long they’d been there", "Left", "Reason they gave most often"], rows: [["Less than a year", "168", "“Nobody helped me. I was alone with twelve patients.”"], ["One to three years", "70", "“I never know when I’ll work next week.”"], ["More than three years", "42", "“Better pay somewhere else, often abroad.”"]] },
    e2: { title: "Exhibit 2: What it costs", head: ["Item", "Amount"], rows: [["Finding and training one nurse", "₹1.2 lakh"], ["Salary of a nurse", "₹30,000 a month"]] }
  },
  flow: [
    ["c", "Who leaves, and when. Someone who goes after two months has other reasons than someone who goes after five years. I’d look at three things: the first months, so how new nurses are taught and helped. Everyday work, so shifts, the number of patients and how people treat each other. And what others offer, so pay and jobs abroad.\n\nThen I’d compare what each solution costs with how many nurses it could keep."],
    ["i", "Good. We asked everyone who left.", "e1"],
    ["c", "168 of 280, so 60%, leave in their first year. They knew the salary when they started. They leave because they’re left alone. The next 70 leave because they can’t plan their lives. Only the last 42, 15% of all, talk about pay.\n\nSo a raise for everyone would be an answer for the smallest group."],
    ["i", "Let’s put money on it.", "e2"],
    ["c", "800 nurses × ₹30,000 × 12 months is ₹28.8 crore a year. 10% of that is ₹2.88 crore.\n\nA nurse who stays saves us ₹1.2 lakh. ₹2.88 crore ÷ ₹1.2 lakh = 240 nurses. So the raise would have to keep 240 of the 280 who leave. Only 42 talk about pay. It can’t work."],
    ["n", "Nobody knows how many a raise would keep. But you can work out how many it would need to keep, and see that it’s out of reach."],
    ["i", "So what would you do for the new ones?"],
    ["c", "Give each of them an experienced nurse as a partner for the first three months, on the same shift. Someone to ask, before a small question becomes a big mistake. And let them start with six patients, not with twelve.\n\nThe partner gets ₹3,000 a month extra. With 280 new nurses a year and three months each, that’s about ₹25 lakh."],
    ["i", "And for those who can’t plan?"],
    ["c", "A plan that’s ready four weeks ahead. Then you can go to a wedding, or to your child’s school on Friday. Nurses can swap shifts among themselves on the phone. The plan breaks down today when someone’s ill, so I’d hire ten extra nurses who step in. That costs ₹36 lakh a year."],
    ["i", "Suppose half of both groups stay because of that."],
    ["c", "Half of 168 and half of 70 is 119 nurses. 119 × ₹1.2 lakh = ₹1.43 crore. Partners and extra nurses cost ₹61 lakh. So about ₹82 lakh is left. And 119 nurses who know their patients are still there."],
    ["i", "The director asks: “So pay doesn’t matter?”"],
    ["c", "I’d say: “It does, for those who’ve been here longest.” They’re only 42, but they’re the ones who teach the others. I wouldn’t raise everyone’s pay. I’d pay for what they can do. After three years, nurses who lead a team or guide new ones get ₹4,000 a month more. We can’t pay what a hospital abroad pays. But we can make sure that no good nurse leaves because a hospital in the next street pays a little more."],
    ["i", "Your recommendation?"],
    ["c", "No. A raise of 10% costs ₹2.88 crore a year and would have to keep 240 nurses. 60% of those who leave do so in their first year, because they’re left alone and not because of the money.\n\nDo two things first. Every new nurse gets an experienced partner for three months. And shift plans are ready four weeks ahead, with ten extra nurses for sick days. That costs ₹61 lakh. If half of those two groups stay, you save about ₹82 lakh a year after costs. Start in two wards next month. After 30 days, ask every new nurse one question: “Would you tell a friend to work here?” Then you’ll know long before anyone leaves."]
  ],
  takeaways: [
    "Ask who leaves and when, before you ask how to keep them.",
    "Work out what a measure would have to achieve to pay for itself.",
    "People tell you why they leave. Take the answer seriously.",
    "Look for an early sign, so that you don’t have to wait a year for the result."
  ]
},

{
  id: "middaymeal",
  prompt: "A charity cooks lunch for 50,000 school children in one large kitchen. The state asks it to feed 50,000 more, some of them in villages far away. Should it build a second large kitchen or many small ones?",
  exhibits: {
    e1: { title: "Exhibit 1: Making one meal, without delivery (₹)", head: ["Item", "Large kitchen", "Small kitchen in a village"], rows: [["Food", "8", "9"], ["Cooking", "2", "4"]] },
    e2: { title: "Exhibit 2: The 50,000 new children", head: ["Distance from the new large kitchen", "Children", "Delivery of one meal", "Time on the road"], rows: [["Less than 30 km", "30,000", "₹1", "up to 1 hour"], ["30 to 60 km", "12,000", "₹4", "up to 2 hours"], ["More than 60 km", "8,000", "₹7", "3 hours or more"]], note: "Cooked food must be eaten within four hours. Loading and serving take an hour and a half." }
  },
  flow: [
    ["i", "What matters most in this decision?"],
    ["c", "Three things, in this order. Is the food fresh and safe when a child eats it? Does it come every day, even when it rains? And what does it cost, because every rupee we save feeds someone else?\n\nAnd it doesn’t have to be one or the other. Schools nearby and schools far away may need different answers."],
    ["i", "Let’s start with the cost of making a meal.", "e1"],
    ["c", "₹10 in the large kitchen and ₹13 in a small one. That’s no surprise, because the large one buys in bulk and has machines. But these numbers don’t include the way to the school. Where do the children live?"],
    ["i", "Here.", "e2"],
    ["c", "Near: 30,000 × ₹11 = ₹3.3 lakh a day.\nMiddle: 12,000 × ₹14 = ₹1.68 lakh.\nFar: 8,000 × ₹17 = ₹1.36 lakh.\n\nTogether ₹6.34 lakh for 50,000 meals, so ₹12.68 a meal. Small kitchens everywhere would cost ₹13."],
    ["i", "Then the large kitchen wins."],
    ["c", "Only on average. Near the kitchen, it’s much cheaper, ₹11 against ₹13. But for the middle group, a small kitchen is ₹1 cheaper, and for the children far away, it’s ₹4 cheaper.\n\nAnd something else matters more than money. The food has to be eaten within four hours, and loading and serving take an hour and a half. So it can be on the road for two and a half hours at most. Beyond 60 kilometres, that isn’t possible, whatever it costs."],
    ["n", "The time limit decides before the cost does. A meal that isn’t safe any more isn’t cheap."],
    ["i", "So you’d split it. Count 220 school days."],
    ["c", "The large kitchen serves the 30,000 children nearby: ₹3.3 lakh a day. Small ones serve the other 20,000 at ₹13: ₹2.6 lakh. Together ₹5.9 lakh a day instead of ₹6.34 lakh.\n\nThat’s ₹44,000 a day, or ₹96.8 lakh a year."],
    ["i", "A large kitchen for 50,000 children costs ₹6 crore to build, one for 30,000 costs ₹4 crore. A small one for 500 children costs ₹8 lakh."],
    ["c", "20,000 children need 40 small kitchens, so 40 × ₹8 lakh = ₹3.2 crore. With ₹4 crore for the large one, that’s ₹7.2 crore. It’s ₹1.2 crore more than one large kitchen for everyone, and at ₹96.8 lakh a year, we get that back in about 15 months."],
    ["i", "One kitchen is easy to watch. Forty aren’t."],
    ["c", "That’s the real weakness. If a cook is ill, 500 children have no lunch. If someone waters down the lentils, we may never hear of it.\n\nSo I’d have two cooks for each kitchen, best of all mothers from the village, whose own children eat there. The same simple menu for each weekday everywhere. A photo of the meal and the number of plates every day on the phone. And visits that nobody knows about beforehand."],
    ["i", "Your recommendation?"],
    ["c", "Both. Build a large kitchen for the 30,000 children within 30 kilometres and 40 small ones for the 20,000 who live further away. A meal then costs ₹11.80 on average and not ₹12.68. More importantly, food arrives fresh everywhere. Trucks can’t reach the 8,000 children beyond 60 kilometres in time.\n\nIt costs ₹1.2 crore more to build, and you have that back in about 15 months. Start with the large kitchen and five small ones in the villages that are farthest away. Before you build the other 35, look at two numbers for one term: days without lunch, and plates that come back half full. Children tell you honestly whether the food is good."]
  ],
  takeaways: [
    "An average can hide that two groups need different answers.",
    "Look for limits that decide before the cost does, like time or safety.",
    "It’s often not “one or the other”, but “which one for whom”.",
    "Many small places are harder to watch. Plan for that from the start."
  ]
},

{
  id: "highway",
  prompt: "A state government wants to halve the number of deaths on a 200-km highway within two years. Last year 240 people died on it. How would you help?",
  exhibits: {
    e1: { title: "Exhibit 1: Deaths last year, by cause", head: ["Cause", "Deaths"], rows: [["People crossing the road at 12 villages", "100"], ["Hitting parked or slow trucks, mostly at night", "60"], ["Speeding, and gaps in the divider", "50"], ["Other", "30"], ["Total", "240"]] },
    e2: { title: "Exhibit 2: What can be done", head: ["Option", "Cost", "Effect"], rows: [["Safe crossing: underpass, lights, speed tables", "₹3 crore a village", "70% fewer deaths at that village"], ["Truck lay-bys, night patrols, reflectors", "₹8 crore", "60% fewer truck deaths"], ["Speed cameras, closed divider gaps", "₹8 crore", "50% fewer speeding deaths"], ["Four trauma ambulances", "₹6 crore", "15% fewer of the deaths that would still happen"]] }
  },
  flow: [
    ["c", "The goal is to halve deaths on a 200-km highway, from 240 to 120 a year, within two years. Is the aim only deaths, or injuries too? Is there a budget? And has the number been rising?"],
    ["i", "Deaths only. The budget is ₹40 crore. The number has been creeping up along with the traffic."],
    ["c", "No standard framework fits, so I’d build a formula. Deaths = accidents × deaths per accident.\n\nAccidents depend on traffic, the road, the vehicles and how people drive. Deaths per accident depend on speed, on helmets and seat belts, and on how fast help arrives.\n\nTraffic will keep growing, so I’d set that aside and look for the places and causes where deaths bunch together. Do we know where and how people die on this road?"],
    ["n", "A formula turns a sad, shapeless problem into parts you can act on, and it shows which part to leave alone."],
    ["i", "We do. What do you notice?", "e1"],
    ["c", "Crossing the road is the biggest cause: 100 of 240 deaths, about 42%, at only 12 places. Trucks are another 25% and speeding about 21%. So three causes explain almost 90% of deaths.\n\nMost of these are problems with the road, not only with behaviour. People have no safe way to cross, and trucks have nowhere to stop. So I’d fix the road before running a campaign that tells people to be careful. Are some of the 12 villages worse than others?"],
    ["i", "Yes. Six of them account for 70 of the 100 deaths. Here are the options. Can you halve deaths within ₹40 crore?", "e2"],
    ["c", "Everything would cost ₹36 crore for 12 villages plus ₹22 crore for the rest, so ₹58 crore. Too much. I’d take the six worst villages and everything else: ₹18 + 8 + 8 + 6 = ₹40 crore.\n\nVillages: 70 deaths × 70% = 49 saved.\nTrucks: 60 × 60% = 36.\nSpeeding: 50 × 50% = 25.\nThat is 110, leaving 130. The ambulances save 15% of those, about 20 more.\n\nIn total about 130 fewer deaths, a fall of 54%. So yes, the target fits the budget."],
    ["n", "The ambulances come last, applied to the deaths that remain. Taking 15% of all 240 would count some lives twice."],
    ["i", "Why not fix all 12 villages and drop something else?"],
    ["c", "The other six villages would cost another ₹18 crore and save 30 × 70%, about 21 lives. The truck and speeding measures together cost ₹16 crore and save 61. So the money does far more there. I’d fix the remaining villages next, as soon as there is more budget."],
    ["i", "The public works department says the underpasses will take three years. What now?"],
    ["c", "Then I’d split the crossings into two parts. Speed tables, lights, painted crossings and a guard at school hours can go in within weeks and bring part of the benefit. The underpasses follow. I’d also bring the truck and speeding measures forward, and count deaths every month, so that we know early whether we are on the way to 120."],
    ["i", "Summarise for the minister."],
    ["c", "We can cut deaths from 240 to about 110 a year within the ₹40 crore budget. Three causes explain almost 90% of deaths, so spend there: safe crossings at the six worst villages, places for trucks to stop with patrols at night, and speed cameras with closed divider gaps. Four trauma ambulances save more of the people who are still hurt. The main risk is slow construction, so put in speed tables and lights this month and build the underpasses behind them."]
  ],
  takeaways: [
    "When no framework fits, write the problem as a formula or a process.",
    "Find where the problem bunches together: six villages held 70 of the 240 deaths.",
    "Apply overlapping measures one after another, or you will count the same benefit twice.",
    "Compare options by what each crore buys, not by which cause is biggest."
  ]
},

{
  id: "deposit",
  prompt: "A state wants its plastic bottles back, before they end up in rivers. Buyers would pay a small deposit for each bottle and get it back when they return it. How high should the deposit be, and what could go wrong?",
  exhibits: {
    e1: { title: "Exhibit 1: Tests in three cities", head: ["Deposit", "Bottles that came back"], rows: [["₹2", "60%"], ["₹5", "80%"], ["₹10", "92%"]], note: "100 crore bottles are sold a year, and the state wants 90% of them back. Collecting and sorting costs ₹0.80 for each bottle that’s returned." },
    e2: { title: "Exhibit 2: Who brought the bottles back, with a deposit of ₹5", head: ["Who", "Share of returned bottles"], rows: [["People who collect bottles for a living", "55%"], ["Buyers themselves", "45%"]] }
  },
  flow: [
    ["c", "Buyers must find it worth the trouble. Shops or collection points have to take the bottles, which costs space and time. Drinks makers have to pay something. The people who live from collecting bottles today mustn’t lose their income. And the state doesn’t want to lose money.\n\nThe deposit works on all of them at once. If it’s too low, bottles stay in the street. If it’s too high, someone will find a way to cheat."],
    ["i", "Good. This is what we’ve tested.", "e1"],
    ["c", "₹5: 20 crore bottles don’t come back, so 20 × ₹5 = ₹100 crore stays. 80 crore come back and cost ₹64 crore. ₹36 crore is left.\n₹2: ₹80 crore stays, ₹48 crore goes. ₹32 crore is left.\n₹10: ₹80 crore stays, ₹73.6 crore goes. ₹6.4 crore is left.\n\nAll three pay for themselves, and ₹5 leaves the most."],
    ["i", "So ₹5?"],
    ["c", "No. The state doesn’t want to earn money, it wants 90% of the bottles, and only ₹10 gets there.\n\nThere’s something odd here. The system earns when it fails. Every bottle that stays in the river leaves a deposit in the account. So I’d be careful about who runs it. If it’s the drinks makers and they may keep the money, they’ll be glad about each bottle that never returns. They should be paid for bottles that come back."],
    ["n", "Asking who earns when the goal is missed is worth more than the sum itself. Many good ideas fail on exactly this point."],
    ["i", "Let’s take ₹10, then. What could go wrong?"],
    ["c", "With bottles from the state next door. There’s no deposit there. A bottle bought on that side never cost anyone ₹10, but on our side, it’s worth ₹10. Someone with a truck will notice that in the first week."],
    ["i", "Experts think it could be 5 crore bottles a year."],
    ["c", "5 crore × ₹10 is ₹50 crore, plus ₹4 crore for collecting them. ₹54 crore. We only had ₹6.4 crore left, so the system would lose ₹47.6 crore a year.\n\nThat has to be solved before we start: each bottle gets a printed code that works once. If a code costs 10 paise, that’s ₹10 crore for 100 crore bottles. Then ₹3.6 crore a year is missing, less than 4 paise a bottle. The drinks makers can pay that."],
    ["i", "Now look at who brings the bottles back.", "e2"],
    ["c", "More than half of the bottles come back through people who collect them for a living. At ₹5, that’s 44 crore bottles and ₹220 crore a year. For them, this is the best news in years, but only if we don’t shut them out.\n\nMachines in supermarkets that take one bottle at a time would do exactly that. So we need places where someone can hand in a whole sack and is paid at once, in cash or on the phone. I’d plan those places together with them. They know better than we do where the bottles are."],
    ["i", "A shopkeeper says: “My shop has ten square metres. Where should I put 300 empty bottles?”"],
    ["c", "I’d say: “You don’t have to take any.” Only large shops and collection points must take bottles back. A small shop may, and then it gets 30 paise for each out of the 80 paise we’ve planned for collecting. 300 bottles are ₹90 a day, and the people who bring them buy something as well. Those who don’t want that put up a sign that shows where the next collection point is."],
    ["i", "Your recommendation?"],
    ["c", "Take ₹10. Only that brings back more than 90%. With ₹5 the system would earn more, but one bottle in five would still end up outside.\n\nThree things have to be ready first. A code on each bottle, so that it’s paid for only once. Without it, bottles from next door could cost ₹54 crore a year. Collection points that take whole sacks and pay at once. And a rule that whoever runs the system is paid for bottles that come back. Start in a city far from the border for six months. If 85% come back there and hardly any code shows up twice, go to the whole state, and ask the neighbour to join."]
  ],
  takeaways: [
    "Set the price by the goal, not by what earns the most.",
    "Ask who earns money if the plan fails. Then change that.",
    "Think like someone who wants to cheat, before they do.",
    "Find the people who already do the work, and build the plan with them."
  ]
},

{
  id: "ambulances",
  prompt: "In an Indian city of 30 lakh people, it takes 22 minutes on average until an ambulance arrives. The health minister wants 12 minutes and plans to buy 40 more ambulances for ₹12 crore. Is that the right way?",
  exhibits: {
    e1: { title: "Exhibit 1: Where the 22 minutes go", head: ["Step", "Minutes"], rows: [["Answering the call and choosing an ambulance", "3"], ["Crew gets ready and leaves", "4"], ["Drive to the patient", "15"]] },
    e2: { title: "Exhibit 2: The city’s ambulances today", head: ["Item", "Number"], rows: [["Ambulances", "40"], ["Places where they wait", "2, both at large hospitals"], ["Calls in the busiest hour", "24"], ["Time one call keeps an ambulance busy", "70 minutes"]] }
  },
  flow: [
    ["i", "What would you like to know before anyone buys anything?"],
    ["c", "From the call to the arrival, there are three parts: someone answers and decides, the crew leaves, and then comes the drive. I’d like to see how long each one takes.\n\nAnd I’d ask one question about the plan. Does it happen that no ambulance is free? Then we need more of them. If there’s always one free, but it’s far away or slow to start, more ambulances won’t help much."],
    ["i", "Here are the three parts.", "e1"],
    ["c", "The drive takes 15 of 22 minutes, about two thirds. Even if the first two steps took no time at all, we’d still be above 12. So we can’t get there without a shorter drive. That depends on traffic, and on where the ambulances start from. Where do they wait?"],
    ["i", "At the two large hospitals. Here’s more about them.", "e2"],
    ["c", "24 calls × 70 minutes is 1,680 minutes of work in one hour, so 1,680 ÷ 60 = 28 ambulances. Even then, 12 of 40 are standing at the hospital.\n\nSo nobody waits because there’s no ambulance. With 40 more, 52 would be standing there, at the same two places. We’d spend ₹12 crore, and hardly anyone would be reached sooner."],
    ["i", "Then why does the drive take so long?"],
    ["c", "The ambulances stand where patients are taken to, not where people fall ill. From two points, you have to cross half the city.\n\nI’d spread them out: at petrol stations, fire stations and police stations. There’s a simple way to see what that does. Divide a square city into nine equal squares, and each side is a third as long. So with nine times as many places, the way to the nearest one is about a third."],
    ["i", "Try it with 18 places instead of 2."],
    ["c", "18 places are nine times as many as 2. So the drive falls to a third, from 15 minutes to about 5. With 3 minutes for the call and 4 for leaving, that’s 12 minutes. That’s exactly the goal, without a single new ambulance."],
    ["i", "Careful. In the busiest hour, 28 are on the road."],
    ["c", "You’re right, I’d missed that. 28 on the road and 18 waiting makes 46, and we have 40. So we need 6 more, not 40. At ₹30 lakh each, that’s ₹1.8 crore instead of ₹12 crore.\n\nUntil they arrive, 12 places are covered in the busiest hour. Whenever an ambulance leaves, the next one should move to where the gap is largest."],
    ["n", "Admitting a gap and fixing it within a minute is a strong moment. The answer gets better, and the interviewer sees how you work with others."],
    ["i", "And the other seven minutes?"],
    ["c", "An ambulance can leave while the caller is still talking. All it needs is the address. The rest comes by radio on the way. That saves a minute or two.\n\nAnd at a small place, the crew sits right next to the ambulance and not on the third floor of a hospital. They can leave after two minutes instead of four. So we’d have about three minutes to spare, and on a rainy evening, we’ll need them."],
    ["i", "The crews don’t like the idea. At the hospital, they have a room, tea and a toilet."],
    ["c", "I’d say: “You’re right, and that has to be solved first.” Someone who waits for hours needs a toilet, shade, a socket and tea. Fire stations and most petrol stations have all of that. I’d show the crews 30 possible places and let them choose 18. And once a month, they should see what they’ve achieved: “From this place, you reached 40 people in under ten minutes.” That’s why most of them took this job."],
    ["i", "What do you tell the minister?"],
    ["c", "Don’t buy 40. Even in the busiest hour, 12 ambulances are free. They’re just in the wrong place.\n\nSpread them over 18 places in the city. The drive falls from 15 minutes to about 5, and the total from 22 to 12. Buy 6 more for the busy hours, for ₹1.8 crore. Use part of the money you save for good places to wait, and send the ambulance while the caller is still talking. Start in one half of the city for two months and compare it with the other half. And don’t only watch the average. Ask how many people are reached within 12 minutes. An average of 12 can still mean half an hour for someone at the edge of the city."]
  ],
  takeaways: [
    "Before you buy more, check whether you’re using what you have.",
    "Place help where it’s needed, not where it comes from.",
    "Check a plan at the busiest hour, not only on average.",
    "Watch the share of people you reach in time. An average hides the worst cases."
  ]
},

{
  id: "pilgrims",
  prompt: "On one holy day each year, 2.4 lakh people walk to a temple on an island in a river. Only one bridge leads there. Last year, the crowd in front of it became so dense that people fainted. How do you make sure that nobody gets hurt this year?",
  exhibits: {
    e1: { title: "Exhibit 1: The morning of the holy day", head: ["Item", "Number"], rows: [["People who arrive between 5 and 9 am", "60,000 an hour"], ["Width of the bridge", "10 metres"], ["People who can cross safely", "50 a minute for each metre of width"], ["Open space in front of the bridge", "10,000 square metres"]], note: "More than 4 people on a square metre is dangerous." },
    e2: { title: "Exhibit 2: What could be ready in three months", head: ["Measure", "What it does", "Cost"], rows: [["A floating bridge for the way back", "The old bridge is used in one direction only", "₹8 crore"], ["Time slots", "People come between 4 am and 4 pm, not all at once", "₹1 crore"], ["Waiting areas with shade and water", "45,000 square metres, one kilometre before the bridge", "₹3 crore"]] }
  },
  flow: [
    ["c", "First the goal. I take it that nobody gets hurt, and that everything else comes after that, even if people have to wait longer.\n\nThen I’d ask where it gets dangerous: on the bridge, in front of it or on the island. How many people come at what time. And how they get back, because everyone who goes there has to return."],
    ["i", "Yes, that’s the goal. It got dangerous in front of the bridge. Here’s the morning.", "e1"],
    ["c", "The bridge: 10 metres × 50 people × 60 minutes = 30,000 people an hour. 60,000 arrive. So every hour, 30,000 more are waiting. After four hours, that’s 1,20,000."],
    ["i", "Is there room for them?"],
    ["c", "At nine, it would be 12 people on each square metre. That can’t be survived, so the disaster would come much earlier.\n\nAt 4 people on a square metre, there’s room for 40,000. 30,000 more come every hour, so the space is full after 80 minutes, at 6:20. From then on, every minute is dangerous."],
    ["n", "“When does it get dangerous?” helps more than “How bad is it at the end?”. The police can plan with 6:20."],
    ["i", "What can one do?"],
    ["c", "Three kinds. More people can cross, fewer arrive at the same time, or people wait somewhere safe.\n\nAnd I wouldn’t choose just one. If a single measure fails here, people die. So I want at least two that work without each other. If people ignore the time slots, there must be something else that holds."],
    ["i", "These could be ready in time.", "e2"],
    ["c", "That it isn’t true. From about eight o’clock, the first people come back while tens of thousands still want to get in. On one bridge, that means half the width for each direction. And where the two streams meet, it gets really dangerous.\n\nSo the floating bridge isn’t a luxury. Without it, we can’t count on 30,000 an hour. That’s the first thing I’d pay for."],
    ["i", "Good. Now the time slots. Suppose 60% keep to theirs, evenly between 4 am and 4 pm. The others come between 5 and 9, as always."],
    ["c", "60% is 1.44 lakh people in twelve hours, so 12,000 an hour. The other 96,000 come in four hours, 24,000 an hour. Together 36,000 an hour, and 30,000 can cross.\n\nSo 6,000 more are waiting every hour, 24,000 at nine o’clock. That’s 2.4 on a square metre. It’s crowded, but not dangerous. So it works even if four out of ten ignore their slot."],
    ["i", "At eight o’clock, someone falls on the bridge, and it has to close for an hour."],
    ["c", "Then 30,000 people who should have crossed are still there. 54,000 at nine o’clock, more than 5 on a square metre. That’s too many.\n\nThat’s what the waiting areas are for. 45,000 square metres have room for 1.8 lakh people. From there, they walk on in groups, and only when there’s space in front of the bridge. The rule is simple: as soon as 30,000 people are in front of the bridge, nobody else gets through. This protects them even if everything else goes wrong."],
    ["i", "The head priest says: “You can’t give people an appointment with God.”"],
    ["c", "I’d say: “We want everyone who comes to pray to get home again.” Then I’d ask for help. “People don’t listen to an app, but they listen to you. Could you tell them that the blessing is the same at five in the morning and at three in the afternoon?”\n\nThat one sentence may do more than all the slots. And for those without a phone, there should be slots at railway stations and in the villages, on paper."],
    ["i", "What’s your recommendation?"],
    ["c", "Do all three, for ₹12 crore. They protect each other. The floating bridge comes first, because without a separate way back, not even 30,000 people an hour can cross. The time slots bring the busiest hour from 60,000 down to 36,000 people, even if many ignore them. The waiting areas help when something happens that nobody planned for.\n\nAnd one person must be allowed to stop everyone, without asking anybody, as soon as 30,000 people are in front of the bridge. Someone has to count them every five minutes. Last year, the space was full at about 6:20, and nobody knew. Practise all of this on a smaller holy day before."]
  ],
  takeaways: [
    "When lives are at stake, safety comes first and everything else after it.",
    "Work out when it gets dangerous, not only whether.",
    "Don’t forget the way back.",
    "Ask what happens when your best measure fails. Have a second one that works without it."
  ]
},

{
  id: "medals",
  prompt: "A country with many people won only seven medals at the last Olympic Games. The sports minister has ₹500 crore for the four years until the next ones and wants as many medals as possible. What would you advise?",
  exhibits: {
    e1: { title: "Exhibit 1: The country’s athletes", head: ["Level", "Athletes", "Chance of a medal today", "Chance with full support"], rows: [["Among the best 8 in the world", "20", "25%", "35%"], ["Among the best 30", "60", "3%", "8%"]], note: "Full support means a coach, a doctor, good equipment and competitions abroad. It costs ₹4 crore for each athlete over four years." },
    e2: { title: "Exhibit 2: Other ideas in the ministry", head: ["Idea", "Cost", "Medals at the next Games"], rows: [["A new national stadium", "₹350 crore", "None"], ["A prize of ₹5 crore for each gold medal", "₹15 crore", "Hardly any more than today"], ["Looking for talent in 5,000 schools", "₹100 crore", "None, but perhaps ten in twelve years"]] }
  },
  flow: [
    ["i", "What’s the first thing you’d ask?"],
    ["c", "Why medals? If it’s about pride, one gold medal in a sport everyone watches may count more than three bronze medals in sports nobody knows. If it’s about children who move more, medals are only a way to get there.\n\nAnd is it about the next Games only? A girl who’s ten today can’t win in four years, but she can in twelve."],
    ["i", "The next Games come first. But the minister doesn’t want to stand there with nothing after that."],
    ["c", "A medal takes talent, about ten years of training, and the last few percent on the day itself. In four years, we can’t change much about the first two. We can change the last few percent. So I’d ask who’s already close, and how much support raises their chance.\n\nI’d compare all ideas by one number: what does one more medal cost? And I’d keep a part of the money for the time after."],
    ["i", "Here are the athletes who might win something.", "e1"],
    ["c", "First a check. 20 × 25% = 5 medals, and 60 × 3% = 1.8. That’s about seven, so the table fits.\n\nThe best 20: support costs 20 × ₹4 crore = ₹80 crore. Their chance rises by 10 points, so 2 more medals. That’s ₹40 crore for one more medal.\nThe next 60: ₹240 crore, 5 points more, so 3 more medals. ₹80 crore for each."],
    ["i", "Some say we should give all ₹500 crore to the best 20. They’re our best."],
    ["c", "Very little. They should come first, because there a medal costs the least. But once an athlete has a good coach, a doctor and good equipment, more money changes nothing. Nobody runs faster with a second doctor.\n\nSo after the first ₹80 crore, the next rupee does more for the other 60. The question isn’t who’s best. It’s where the next rupee does the most."],
    ["n", "“Where does the next rupee do the most?” is an idea you can use in many cases: advertising, salespeople, hospitals."],
    ["i", "The hockey association asks for ₹72 crore for its 18 players. Their chance of a medal would also rise from 25% to 35%."],
    ["c", "18 players win one medal together. So ₹72 crore brings 10% of one medal more. That’s ₹720 crore for one more medal, 18 times as much as for the best 20.\n\nIf only the number counts, the answer is no. But ask people in the street: one hockey medal might make them happier than ten others. That’s for the minister to decide. I’d just say openly that it’s a decision for hockey and not a cheap way to more medals."],
    ["i", "And these ideas?", "e2"],
    ["c", "The stadium takes ₹350 crore and brings no medal. Athletes need a good place to train, but it doesn’t have to be new or have 60,000 seats.\n\nThe prize comes after the win, when it can’t help any more. Someone who’s trained for twelve years doesn’t lack the will to win. They lack a coach.\n\nLooking for talent in schools brings nothing at the next Games. But it’s the only idea here that helps after that."],
    ["i", "So how would you divide the ₹500 crore?"],
    ["c", "₹80 crore for the best 20, ₹240 crore for the next 60 and ₹100 crore for the schools. That’s ₹420 crore. I’d keep ₹80 crore for athletes who are suddenly much better in two years, and nobody knows their names yet.\n\nMedals: 7 as last time, plus 2, plus 3. So about 12."],
    ["i", "Can I promise that to the newspapers?"],
    ["c", "Please don’t. It’s 80 people who each have a small chance. With bad luck, it’s 9, and with good luck 15, and in both cases we’ve done the same work.\n\nI’d promise something that depends less on luck: “Last time, 20 of our athletes were among the best eight in the world. Next time, it’ll be 35.” You can see that every year, and not only on two evenings in August."],
    ["i", "Please sum up for the minister."],
    ["c", "Give the money to athletes and not to buildings. ₹80 crore for the 20 best and ₹240 crore for the next 60 should bring about 12 medals instead of 7. ₹100 crore goes to the search in schools, for the Games after that. Keep ₹80 crore for surprises.\n\nNo stadium and no prize: one brings no medals, and the other comes too late. If you want to support hockey, do it because people love it. After two years, look at each athlete again. Those who haven’t come closer get less, and others get their place. And promise more athletes among the best eight, not a number of medals."]
  ],
  takeaways: [
    "Compare ideas by what one more unit of the goal costs.",
    "Ask where the next rupee does the most, not who’s the best.",
    "Support helps before the win. A prize comes after it.",
    "When luck plays a part, give a range and promise what you can influence."
  ]
}

], {
"metro": [
  ["clarifying", "Recap, then ask where and when the queues form."],
  ["structuring", "Follow one passenger from the street to the platform. What do you compare at each step?"],
  ["math", "Find the bottleneck.", { q: "People an hour who can’t get through security", v: 1200, tol: 0 }],
  ["insight", "Fix it within three months, without construction."],
  ["insight", "Two more ideas, cheaper ones."],
  ["synthesis", "Summarise."]
],
"feast": [
  ["clarifying", "What do you need to know about the guests, and about a mistake?"],
  ["analysis", "What do you see?"],
  ["math", "What does cooking 700 meals cost on average, with the missing meals?", { q: "Average cost with 700 meals, in ₹ lakh", v: 4.5, tol: 0.02 }],
  ["math", "Try 750 and compare.", { q: "Average cost with 750 meals, in ₹ lakh", v: 4.575, tol: 0.01 }],
  ["insight", "What isn’t in the table?"],
  ["insight", "Change the problem instead of the number."],
  ["synthesis", "How much to cook, why, and what to change next."]
],
"slowlifts": [
  ["structuring", "What are the different ways to get rid of a queue?"],
  ["math", "How many people can the four lifts carry in an hour?", { q: "People an hour", v: 960, tol: 0 }],
  ["insight", "What takes the most time? And why does a lift stop so often?"],
  ["math", "A trip with five stops.", { q: "People an hour then", v: 1200, tol: 0 }],
  ["insight", "You’ve carried more people. What about the second way?"],
  ["communication", "You can’t order it. What would make them want it?"],
  ["synthesis", "Buy the fifth lift or not? What instead, and when?"]
],
"exampapers": [
  ["clarifying", "What’s fixed, and what mustn’t get worse?"],
  ["math", "Where do the 30 days come from? Work it out.", { q: "Papers marked in a day, by all teachers together", v: 80000, tol: 0 }],
  ["structuring", "What are the ways to get to 18 days? Which one would you look at first?"],
  ["insight", "What does the second marking bring?"],
  ["insight", "Which papers deserve a second look? Think of where a mistake hurts most."],
  ["math", "All papers once, and a fifth of them twice.", { q: "Working days", v: 18, tol: 0 }],
  ["synthesis", "How do they get to 18 days, and how do they make sure it’s still fair?"]
],
"trees": [
  ["math", "What did a living tree cost?", { q: "Cost of one living tree, in ₹", v: 750, tol: 0 }],
  ["insight", "Nobody wanted dead trees. So what did the programme reward?"],
  ["structuring", "Take the reasons one by one. What helps, and who has to do it?"],
  ["math", "How many living trees do you get for ₹30 crore now?", { q: "Living trees, in lakh", v: 7.5, tol: 0 }],
  ["communication", "The worry is real. Offer something better to show."],
  ["insight", "Who’s there every day, and why should they care?"],
  ["synthesis", "How should the ₹30 crore be spent? Include the number you’d report."]
],
"vaccines": [
  ["structuring", "Why might coverage be low? Sort the reasons into groups."],
  ["analysis", "What stands out in the survey?"],
  ["math", "Work out the gap.", { q: "More children to vaccinate each year", v: 11200, tol: 0 }],
  ["math", "Apply each fix to the children it reaches, then add up.", { q: "Extra children vaccinated", v: 9200, tol: 200 }],
  ["insight", "You are still short. How would you close the rest of the gap?"],
  ["synthesis", "Summarise your plan."]
],
"bloodbank": [
  ["clarifying", "Too much and too little at the same time. What do you ask first?"],
  ["math", "What share of the wasted bags comes from the small blood banks?", { q: "Share from small blood banks, in %", v: 72, tol: 1 }],
  ["math", "Of ten rare bags in the fridge, how many become too old?", { q: "Bags out of ten", v: 6.5, tol: 0.5 }],
  ["insight", "Thirty separate reserves. What happens if they become one?"],
  ["analysis", "What has to stay in the districts?"],
  ["math", "Is it worth it in money, too?", { q: "Saved a year after costs, in ₹ crore", v: 2, tol: 0.05 }],
  ["communication", "That fear is what created the problem. How do you take it away?"],
  ["synthesis", "What’s the real problem, what do you change, and how do you start?"]
],
"waterloss": [
  ["structuring", "40% of the water isn’t paid for. What can be behind that?"],
  ["math", "Water for homes costs ₹10 for 1,000 litres. What’s the part worth that people use but don’t pay for?", { q: "Not paid in a year, in ₹ crore", v: 29.2, tol: 0.4 }],
  ["math", "Compare what one million litres a day costs with each.", { q: "Cost for one million litres a day in the old town, in ₹ crore", v: 1.8, tol: 0 }],
  ["insight", "Follow the new water on its way to the tap."],
  ["communication", "The mayor needs something people can see. What could it be?"],
  ["analysis", "Use the ₹29.2 crore. How much of it is realistic, and from whom?"],
  ["synthesis", "New waterworks, yes or no? Give the order of things to do."]
],
"nurses": [
  ["structuring", "What would you find out before you talk about money?"],
  ["analysis", "What do you see?"],
  ["math", "What does the raise cost in a year, and how many nurses must it keep to pay for itself?", { q: "Nurses it must keep each year", v: 240, tol: 2 }],
  ["insight", "Listen to what they said."],
  ["insight", "What would you want in their place?"],
  ["math", "What’s left in a year after the costs?", { q: "Saved a year after costs, in ₹ lakh", v: 82, tol: 1.5 }],
  ["communication", "Be fair: for whom does it matter?"],
  ["synthesis", "Is the raise the answer? What instead, and how will you know that it works?"]
],
"middaymeal": [
  ["structuring", "Start with the child who gets the meal."],
  0,
  ["math", "What does a meal cost on average if the large kitchen serves everyone?", { q: "Average cost of a meal, in ₹", v: 12.68, tol: 0.05 }],
  ["insight", "Look at the three groups one by one. And at the clock."],
  ["math", "What does the best split save in a year compared with one large kitchen?", { q: "Saved a year, in ₹ lakh", v: 96.8, tol: 1 }],
  ["math", "What does the split cost to build? Is it worth it?", { q: "Cost to build the split, in ₹ crore", v: 7.2, tol: 0 }],
  ["analysis", "What could go wrong, and what would you do about it?"],
  ["synthesis", "One large kitchen, many small ones, or both? Say how you’d start."]
],
"highway": [
  ["clarifying", "Restate the target as a number, then ask what limits you."],
  ["structuring", "No framework fits this one. Build a formula, or follow the process."],
  ["analysis", "What stands out, and what kind of problem is this really?"],
  ["math", "Choose what to fund, then add up the lives saved.", { q: "Deaths avoided in a year", v: 130, tol: 3 }],
  ["analysis", "Compare what each crore buys."],
  ["insight", "Keep the goal and change the route. What can start now?"],
  ["synthesis", "Summarise for the minister."]
],
"deposit": [
  ["structuring", "Who has to take part, and what does each of them want?"],
  ["math", "The deposit for bottles that never come back stays in the system. What’s left with ₹5, after collecting?", { q: "Left a year with ₹5, in ₹ crore", v: 36, tol: 0 }],
  ["insight", "What was the goal? And who’s glad when a bottle doesn’t come back?"],
  ["insight", "Someone gets ₹10 back without ever having paid it. How?"],
  ["math", "What would that cost, including collecting?", { q: "Lost through these bottles a year, in ₹ crore", v: 54, tol: 0.1 }],
  ["analysis", "What does this mean for how you set it up?"],
  ["communication", "They have a point. What do you offer?"],
  ["synthesis", "How high, what must be ready before the start, and where do you begin?"]
],
"ambulances": [
  ["structuring", "Take the 22 minutes apart. When would more ambulances help, and when wouldn’t they?"],
  ["analysis", "What does this tell you about the goal of 12 minutes?"],
  ["math", "How many ambulances are busy in the busiest hour?", { q: "Ambulances busy in the busiest hour", v: 28, tol: 0 }],
  ["insight", "Where are the ambulances, and where are the patients?"],
  ["math", "How long does it take on average from the call to the arrival?", { q: "Minutes from call to arrival", v: 12, tol: 0.5 }],
  ["math", "How many more do you need so that all 18 places are covered even then?", { q: "More ambulances needed", v: 6, tol: 0 }],
  ["analysis", "Three for the call, four to leave. What could be shorter?"],
  ["communication", "Without them, nothing works. What do you say?"],
  ["synthesis", "Buy 40 or not? Say what to do, what it costs, and which number to watch."]
],
"pilgrims": [
  ["clarifying", "What comes first here? And what do you need to know about the place?"],
  ["math", "How many people are waiting in front of the bridge at nine?", { q: "People waiting at 9 am", v: 120000, tol: 0 }],
  ["math", "When does it get dangerous? The bridge opens at 5 am.", { q: "Minutes after 5 am", v: 80, tol: 1 }],
  ["structuring", "Name the kinds of solutions. And how many of them do you want?"],
  ["insight", "You asked about the way back. What does it mean for your number of 30,000 an hour?"],
  ["math", "How many arrive in the busiest hour? Is that safe?", { q: "People arriving in the busiest hour", v: 36000, tol: 0 }],
  ["insight", "Which of the measures helps then?"],
  ["communication", "Don’t argue about faith. What do you both want?"],
  ["synthesis", "Which measures, in which order, and who decides on the day?"]
],
"medals": [
  ["clarifying", "A goal like “medals” hides a few questions. Which?"],
  ["structuring", "Where can more medals come from within four years?"],
  ["math", "Do the seven medals fit with this table? Then: what does one more medal cost if you support the best 20?", { q: "Cost of one more medal, in ₹ crore", v: 40, tol: 0 }],
  ["insight", "What does the second crore do for someone who already has everything?"],
  ["math", "What does one more medal cost here?", { q: "Cost of one more medal in hockey, in ₹ crore", v: 720, tol: 0 }],
  ["analysis", "Go through them. What does each really do?"],
  ["math", "How many medals do you expect at the next Games?", { q: "Medals to expect", v: 12, tol: 0.5 }],
  ["communication", "How sure are you? What could the minister promise instead?"],
  ["synthesis", "How to divide the money, what to expect, and what you’d check on the way."]
]
});
