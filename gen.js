// CaseKraft: the case writer for live interviews.
// Each pattern below is a kind of case that keeps coming back in the schools' casebooks, described in our own words.
// The story, the names and the numbers are made fresh each time, and every figure is worked out here, so a case always adds up.
// from: real cases of that kind that we found in the books, as [school, year of the book, name of the case]. No casebook text is used.
(() => {
'use strict';

/* ------------------------------ chance, money and counts ------------------------------ */
function dice(seed) {   // the same seed always gives the same case
  let a = seed >>> 0;
  const f = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  return { f, of: l => l[Math.floor(f() * l.length)] };
}
const WEST = [[1e9, ' billion'], [1e6, ' million']];
const west = (c, L) => ({ c, L, big: WEST, U: 1e6, w: 'million' });
const PLACE = {
  in: { c: '₹', L: 'en-IN', big: [[1e7, ' crore'], [1e5, ' lakh']], U: 1e7, w: 'crore' },
  us: west('$', 'en-US'), ca: west('C$', 'en-CA'), uk: west('£', 'en-GB'), eu: west('€', 'en-GB'), sg: west('S$', 'en-SG'), hk: west('HK$', 'en-HK'), au: west('A$', 'en-AU')
};
const AREA = { in: 'in', us: 'na', ca: 'na', uk: 'eu', eu: 'eu', sg: 'ap', hk: 'ap', au: 'ap' };
const cap = s => s.charAt(0).toUpperCase() + s.slice(1), low = s => s.charAt(0).toLowerCase() + s.slice(1);
const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
// The kit a pattern works with. U is a crore in India and a million elsewhere. m = money, n = a count, b = money in U without its unit (for tables).
function kit(pl, d) {
  const p = PLACE[pl], f = x => new Intl.NumberFormat(p.L, { maximumFractionDigits: Math.abs(x) >= 1000 ? 0 : 2 }).format(Math.round(x * 100) / 100).replace('-', '−');
  const n = x => { for (const [v, w] of p.big) if (Math.abs(x) >= v * .99999) return f(x / v) + w; return f(x); };
  const m = x => (x < 0 ? '−' : '') + p.c + (a => a < 1000 && Math.abs(a - Math.round(a)) > .004 ? a.toFixed(2) : n(a))(Math.abs(x));   // $7.50, not $7.5
  return { pl, U: p.U, B: p.c + ' ' + p.w, f, n, m, b: x => f(x / p.U), pc: x => f(Math.abs(x * 100 - Math.round(x * 100)) < 1e-6 ? x : Math.round(x * 10) / 10) + '%', of: d.of, chance: d.f };
}

/* ------------------------------ the parts of a case ------------------------------ */
// num: a sum with one answer. u: m money, n a count, % a percentage, x a plain number (years, times). near: wrong turns we recognise.
const num = (k, u, v, ask, how, x = {}) => ({ t: 'num', sk: 'math', u, v, ask, how, show: u === 'm' ? k.m(v) : u === 'n' ? k.n(v) : u === '%' ? k.pc(v) : k.f(v) + (x.w ? ' ' + x.w : ''), ...x });
// The other questions listen for points: [what a strong answer says, the words that show it, a number it has to contain (optional)].
// The first point is the one that matters most. min: how many are enough to go on without a nudge.
const see = (ask, pts, strong, x = {}) => ({ t: 'see', sk: 'analysis', ask, pts, strong, min: 1, ...x });
const ideas = (ask, min, pts, strong, x = {}) => ({ t: 'ideas', sk: 'insight', ask, min, pts, strong, ...x });
const call = (ask, pts, strong, x = {}) => ({ t: 'call', sk: 'insight', ask, pts, strong, min: 1, ...x });
const ex = (title, head, rows, note) => ({ title, head, rows, ...(note ? { note } : {}) });
const SAME = 'same|flat|unchanged|constant|steady|stable|not (?:moved|changed|move|change)|hasnt|havent|didnt|no change|held|identical';
const RISK = ['A risk, or what it depends on', 'risk|unless|depend|watch|careful|danger|concern|worry|might|could (?:lose|hurt|fail|leave)|if (?:the|they|it|we|that)|provided|downside|without (?:it|that|them)|hangs on|on condition|go wrong'];
const NEXT = ['A next step', 'next|pilot|trial|test|first (?:month|week|step|thing)|start|begin|within|by (?:the end|next)|immediately|month|week|then (?:i|we|they)'];
// easy: the model answer for an easy case, which leaves out some of the sums.
const reco = (pts, strong, ask, easy) => ({ t: 'reco', sk: 'synthesis', ask: ask || 'The CEO has just walked in and has one minute. What do you tell them?', pts: [...pts, RISK, NEXT], strong, ...(easy ? { easy } : {}), min: 3 });

// What a strong structure covers, by type of case.
const TREES = {
  profit: [['Revenue: price, volume and mix', 'revenue|sales|pric|volume|top ?line|mix'], ['Costs: fixed and variable', 'cost|expens|overhead'], ['The market and rivals', 'market|compet|rival|industr|external|outside|regulat|demand'], ['What to do about it', 'recommend|solution|fix(?!ed)|lever|improve|turn ?around|what to do|address|options']],
  entry: [['The market: size and growth', 'market|size|growth|growing|demand'], ['Rivals and barriers', 'compet|rival|barrier|incumbent|players'], ['Can they win: their strengths', 'capab|strength|fit|advantage|brand|experience|right to win|resource|expertise|able to win'], ['The money: revenue, cost, payback', 'profit|revenue|cost|invest|break ?even|pa(?:y|ys|id|ying) ?back|return|financ|econom|margin'], ['How to enter, and the risks', 'how (?:to|we|they|would)|mode|partner|acqui|joint|build|risk|organic|franchis|regulat']],
  pricing: [['What it costs the client', 'cost'], ['What rivals and substitutes charge', 'compet|rival|substitut|alternativ|benchmark|next best|other (?:product|option)'], ['What it is worth to the customer', 'value|willing|worth|benefit|sav(?:e|ing)|customer'], ['The goal, and how buyers will react', 'objective|goal|volume|demand|elastic|share|segment|profit|react|revenue']],
  growth: [['The gap: the target against today’s path', 'target|gap|goal|current|today|baseline|as is|market grow'], ['The business they have: more customers, more from each', 'existing|retain|retention|churn|customer|basket|frequen|same|upsell|cross ?sell|penetrat|share|pric'], ['What could be new: products, places, channels', 'new|expan|channel|online|product|segment|geograph|diversif'], ['Cost, risk, and can they do it', 'cost|invest|risk|feasib|capab|profit|budget|return|margin']],
  ma: [['The market the target is in', 'market|industr|growth|compet'], ['The target itself', 'target|financ|revenue|profit|customer|manage|perform|stand ?alone|company'], ['Value and price', 'valu|price|worth|multiple|return|exit|irr|ebitda|pay'], ['Fit and synergies', 'synerg|fit|saving|cross ?sell|overlap|culture|strateg|improve'], ['Risks, and getting it done', 'risk|integrat|regulat|diligence|alternativ|execut|debt|legal']],
  launch: [['Demand: who wants it, and how many', 'demand|market|customer|size|segment|need|target'], ['The money: price, margin, launch cost', 'price|margin|cost|profit|revenue|break ?even|econom|invest|financ'], ['The effect on what they sell today', 'cannibal|existing|current product|other product|portfolio|overlap|own product|today'], ['Getting it to people: channel, marketing, making it', 'channel|distribut|marketing|promot|produc|capacity|capab|operat|supply|retail|sell it'], ['Rivals and risks', 'compet|rival|risk|regulat|react']]
};
// Facts every case can answer when asked. Each pattern fills them in.
const ASKS = {
  goal: ['What is the goal?', 'goal|objective|aim|target|trying to achieve|success|want(?:s|ing)? to (?:achieve|reach)|looking to achieve|priorit|metric|main (?:concern|thing)'],
  when: ['What is the time frame?', 'since when|when did|how long|time ?frame|time ?line|by when|deadline|over what (?:period|time)|how (?:soon|fast|quickly)|what period|how many years|recent|start(?:ed)?\\b'],
  rivals: ['What about rivals?', 'compet|rival|industr|other (?:players|companies|firms)|peers|market as a whole|rest of the market'],
  where: ['Where does it operate?', 'where|which (?:city|cities|country|countries|region|state|market)|geograph|locat|region|based'],
  model: ['How does the business work?', 'business model|make(?:s)? (?:its )?money|revenue (?:stream|source|model)|(?:do|does|are) (?:they|it|the client|the company|we) (?:sell|do|make|offer|earn|selling|making)|what (?:products?|services?)|products?|customers?|segments?|who (?:buys|are|is)|tell me (?:more )?about|value chain']
};

const P = [];

/* ================================================================ profitability */
P.push({
  id: 'p-mix', topic: 'profitability', name: 'A quiet shift in what customers buy',
  shape: 'Sales grow, prices and unit costs stay the same, and still profit falls, because buyers have moved from the product that earns a lot to the one that earns a little. One exhibit gives units, price and unit cost for both products in both years. The sums: contribution in both years, then what it would have been with last year’s split. The shift itself needs a cause that changed, such as a sales bonus now paid on units.',
  from: [['Kellogg', '2012', 'Bell Computer'], ['Queen’s Smith', '2019', 'Unprofitable Potash'], ['Wharton', '2009', 'EasyNav'], ['Berkeley Haas', '2019', 'FlyMe.com']],
  skins: [
    { pl: 'in', ind: 'Restaurants and food delivery', t: 'a café chain', co: ['Kapi Corner', 'Third Tumbler'], what: 'a chain of 140 cafés in southern India', a: 'filter coffees', b: 'bottled drinks', pa: 200, ca: 80, pb: 120, cb: 80, q: 15e6, shop: 'cafés' },
    { pl: 'us', ind: 'Manufacturing and industrials', t: 'an office chair maker', co: ['Larkin Seating', 'Upright Works'], what: 'an American maker of office chairs that sells through its own sales team', a: 'ergonomic chairs', b: 'basic chairs', pa: 300, ca: 180, pb: 120, cb: 80, q: 5e5, shop: 'sales regions' },
    { pl: 'eu', ind: 'Retail', t: 'an outdoor clothing retailer', co: ['Bergluft', 'Alpenrand'], what: 'an outdoor clothing retailer with 60 shops in Austria and Germany', a: 'its own-brand jackets', b: 'jackets from other brands', pa: 150, ca: 90, pb: 140, cb: 120, q: 1e6, shop: 'shops' },
    { pl: 'sg', ind: 'Technology and SaaS', t: 'a laptop maker', co: ['Orchid Computing', 'Straits Devices'], what: 'a Singapore laptop maker that sells across South-East Asia', a: 'business laptops', b: 'home laptops', pa: 1500, ca: 1200, pb: 800, cb: 700, q: 4e5, shop: 'markets' }
  ],
  make(k, s) {
    const [a0, a1, g] = k.of([[60, 40, 10], [70, 50, 10], [65, 40, 10], [70, 45, 20], [60, 40, 5]]), N = s.q, N1 = N * (1 + g / 100), ma = s.pa - s.ca, mb = s.pb - s.cb;
    const A0 = N * a0 / 100, B0 = N - A0, A1 = N1 * a1 / 100, B1 = N1 - A1, C0 = A0 * ma + B0 * mb, C1 = A1 * ma + B1 * mb, hold = N1 * (a0 * ma + (100 - a0) * mb) / 100;
    const R0 = A0 * s.pa + B0 * s.pb, R1 = A1 * s.pa + B1 * s.pb;
    const why = k.of([
      { tell: `It turns out that a year ago the sales bonus was switched from profit to the number of items sold. ${cap(s.b)} are easier to sell, so that is what the teams push.`, fix: 'pay the bonus on profit again, not on units', re: 'bonus|incentive|commission|target|reward' },
      { tell: `It turns out that a year ago ${s.b} got the best display spot in all the ${s.shop}, because the supplier asked for it. ${cap(s.a)} moved to the back.`, fix: `give ${s.a} the best spot again`, re: 'display|spot|place|shelf|position|promin|front' },
      { tell: `It turns out that ${s.a} have been out of stock about one day in five since the factory changed its schedule a year ago. Buyers take ${s.b} instead.`, fix: `get ${s.a} back in stock every day`, re: 'stock|availab|supply|schedule|factory' }]);
    const E = ex('What they sell, last year and this year', ['', 'Last year', 'This year'], [[cap(s.a) + ' sold', k.n(A0), k.n(A1)], [cap(s.b) + ' sold', k.n(B0), k.n(B1)], ['Price, ' + s.a, k.m(s.pa), k.m(s.pa)], ['Price, ' + s.b, k.m(s.pb), k.m(s.pb)], ['Unit cost, ' + s.a, k.m(s.ca), k.m(s.ca)], ['Unit cost, ' + s.b, k.m(s.cb), k.m(s.cb)]]);
    return {
      title: 'Falling profits at ' + s.t,
      prompt: `Our client, ${s.name}, is ${s.what}. It sells ${s.a} and ${s.b}. It sold more this year than last year, and still its profit went down. Nobody in the company can say why. They want to know what is going on, and what to do about it.`,
      goal: 'They want profit back to last year’s level within a year.', when: 'It started about a year ago.', rivals: 'Rivals haven’t had the same problem, so it looks like something inside the company.', where: `It is ${s.what}.`, model: `Two kinds of product, ${s.a} and ${s.b}, sold through its own ${s.shop}. Rent and salaries are fixed.`,
      more: [['Have costs gone up?', 'cost|expens', 'Unit costs are the same as last year, and so are rent and salaries.'], ['Have prices changed?', 'pric|discount', 'Prices are the same as last year.'], ['How have volumes moved?', 'volume|units|how many|sales', `In total they sold ${g}% more items than last year.`]],
      tree: 'profit', start: ['revenue|sales|mix|product|pric|volume|contribut|margin', [['cost|expens|overhead', 'Unit costs are the same as last year, and rent and salaries haven’t moved either.'], ['market|compet|rival|external', 'Rivals haven’t had the same problem, so I’d look inside the company.']], 'the products they sell'],
      steps: [
        see('Here is what they sold in the two years. What do you notice?', [[`Buyers moved from ${s.a} to ${s.b}`, 'mix|shift|moved|move|switch|more .{0,30}less|less .{0,30}more|fewer|proportion|split'], ['Prices and unit costs have not changed', SAME], [`${cap(s.a)} earn far more per item`, 'margin|earn|profitab|contribut|per (?:item|unit|jacket|chair|laptop|cup)']],
          `Prices and unit costs are the same in both years, so neither explains the fall. What changed is the mix: ${s.a} went from ${a0}% to ${a1}% of what they sell. Those earn ${k.m(ma)} each, against ${k.m(mb)} for ${s.b}.`, { ex: E, push: 'Look at each line across the two years. Which ones moved, and which ones didn’t?', hint: 'Compare what one item of each kind earns, and then how many of each they sell.' }),
        num(k, 'm', C0 - C1, 'So let’s put a number on it. By how much did the total contribution fall, across both products? By contribution I mean price less unit cost, times the number sold.', `Last year: ${k.n(A0)} × ${k.m(ma)} + ${k.n(B0)} × ${k.m(mb)} = ${k.m(C0)}. This year: ${k.n(A1)} × ${k.m(ma)} + ${k.n(B1)} × ${k.m(mb)} = ${k.m(C1)}. The fall is ${k.m(C0 - C1)}.`,
          { near: [[R1 - R0, 'That looks like the change in sales. I’m after what is left once unit costs are paid.'], [C1, 'That’s this year’s contribution. How far is it below last year’s?'], [C0, 'That’s last year’s contribution. How far has it fallen since?']], hint: `Start with what one item earns: ${k.m(ma)} for ${s.a} and ${k.m(mb)} for ${s.b}. Then multiply by the numbers sold, for each year.`, so: `So they sold ${g}% more and kept less.` }),
        num(k, 'm', hold, 'Suppose buyers had kept last year’s split between the two. What would the contribution be this year?', `${k.n(N1)} items at last year’s split of ${a0} to ${100 - a0}: ${k.n(N1 * a0 / 100)} × ${k.m(ma)} + ${k.n(N1 * (100 - a0) / 100)} × ${k.m(mb)} = ${k.m(hold)}. So the shift costs ${k.m(hold - C1)} a year.`,
          { lv: 2, near: [[C0, 'That’s last year’s figure. This year they sold more items in total.']], hint: `Take this year’s total number of items, and split it ${a0} to ${100 - a0}.`, so: `So the shift alone costs them ${k.m(hold - C1)} a year.` }),
        ideas(`What could make buyers move from ${s.a} to ${s.b}?`, 3, [['The sales team is paid or told to push it', 'bonus|incentive|sales (?:team|staff|people|force)|commission|push|staff'], ['It is easier to see or on promotion', 'promot|display|market|advert|shelf|place|visib|offer'], [`${cap(s.a)} are out of stock, or worse than before`, 'stock|availab|quality|supply|out of|service|defect'], ['A rival’s offer, or prices', 'rival|compet|cheaper|price|discount'], ['Different customers, or different needs', 'taste|trend|need|prefer|new customer|segment|budget|income|convenien|health']],
          `I’d split it into three. First, us: what the sales team is paid for, what gets the best display, and whether ${s.a} are in stock. Second, rivals: a cheaper offer that pulls buyers away. Third, the customers: new kinds of buyers, or a change in taste.`, { push: 'Think about the company, its rivals and its customers. Anything else?', so: why.tell }),
        ideas('So what would you do about it?', 2, [[`Fix the cause: ${why.fix}`, why.re], [`Make ${s.a} easier to choose`, 'bundle|promot|train|market|recommend|combo|offer|display|push|sell more'], [`Earn more on ${s.b}`, `price|cost|supplier|negotiat|margin on|raise|charge`]],
          `First I’d fix the cause: ${why.fix}. Then I’d help ${s.a} sell, with training, bundles or offers. And I’d try to earn more on ${s.b}, through a slightly higher price or a better deal with suppliers.`, { push: 'And is there anything you could do about how little the other product earns?' }),
        reco([[`The answer: the mix has shifted to ${s.b}`, 'mix|shift|moved|move to|low(?:er)? margin|less profitable|switch'], ['The number behind it', '', [C0 - C1, hold - C1]], [`What to do: ${why.fix}`, why.re]],
          `Your profit is falling because buyers have moved from ${s.a} to ${s.b}, which earn only a third as much each. That took ${k.m(C0 - C1)} off your contribution this year, although you sold more. So ${why.fix}, starting next month, and track the split every week. The risk is that total sales dip at first, so I’d test it in a few ${s.shop} first.`)
      ],
      answer: `Prices, unit costs and fixed costs are the same in both years, and volume grew. What changed is the mix: ${s.a} fell from ${a0}% to ${a1}% of items sold, and they earn ${k.m(ma)} each against ${k.m(mb)}. The cause of the shift: ${why.tell.replace(/^It turns out that /, '')}`
    };
  }
});

P.push({
  id: 'p-cost', topic: 'profitability', name: 'One cost line breaks away',
  shape: 'Sales are flat and profit drops. A table of cost lines shows that a single one has jumped. The candidate has to break that line into its drivers (how much work there is, how much each trip or shift gets done, and what a trip or shift costs) and find the one driver that moved. Something the client itself changed, such as a faster delivery promise, explains it. The follow-up weighs the saving from undoing it against the customers it might lose.',
  from: [['IIM Calcutta', '2022-23', 'High-end restaurant'], ['McGill Desautels', '2013-14', 'Bicycle Manufacturer'], ['Western Ivey', '2005', 'Food Manufacturer'], ['Cornell Johnson', '2020-21', 'Discount Retailer'], ['Columbia', '2006', 'Health Insurance']],
  skins: [
    { pl: 'in', ind: 'E-commerce', t: 'an online grocer', co: ['Tokri', 'Sabzi Express'], what: 'an online grocer that delivers in four Indian cities', V: 4.8e6, rate: 500, aov: 450, slot: ['four hours', 'two hours'] },
    { pl: 'us', ind: 'Logistics', t: 'a linen service', co: ['Fairfield Linen', 'Laurel Linen'], what: 'a company that washes linen and delivers it to restaurants in the American Midwest', V: 1.2e6, rate: 150, aov: 60, slot: ['a whole morning', 'two hours'], model: 'Restaurants pay for each load of clean linen. Delivery is included, and the company runs its own vans and drivers.' },
    { pl: 'uk', ind: 'Retail', t: 'a flower delivery company', co: ['Harbour Blooms', 'Petal Post'], what: 'a British company that delivers flowers ordered online', V: 2.4e6, rate: 60, aov: 30, slot: ['a whole day', 'three hours'] },
    { pl: 'hk', ind: 'Pharma and healthcare', t: 'a medicine delivery company', co: ['Kowloon Care', 'Jade Pharmacy Direct'], what: 'a Hong Kong company that delivers prescriptions to homes', V: 1.2e6, rate: 400, aov: 300, slot: ['four hours', 'one hour'] }
  ],
  make(k, s) {
    const [p0, p1] = k.of([[25, 20], [30, 24], [20, 16], [30, 20], [24, 16]]), V = s.V, D0 = V / p0 * s.rate, D1 = V / p1 * s.rate, inc = D1 - D0, fall = k.of([25, 40]), P0 = inc * 100 / fall, R = V * s.aov;
    const G = R * .5, W = R * .12, O = R - G - W - D0 - P0, c0 = s.rate / p0, c1 = s.rate / p1, x = k.of([50, 60, 80]);
    const E = ex(`Profit and loss, ${k.B}`, ['', 'Last year', 'This year'], [['Sales', k.b(R), k.b(R)], ['Goods and materials', k.b(G), k.b(G)], ['Warehouse', k.b(W), k.b(W)], ['Delivery', k.b(D0), k.b(D1)], ['Office and marketing', k.b(O), k.b(O)], ['Profit', k.b(P0), k.b(P0 - inc)]]);
    const E2 = ex('Behind the delivery cost', ['', 'Last year', 'This year'], [['Orders delivered', k.n(V), k.n(V)], ['Delivery rounds', k.n(V / p0), k.n(V / p1)], ['Orders per round', k.f(p0), k.f(p1)], ['Cost of one round (driver, van, fuel)', k.m(s.rate), k.m(s.rate)]]);
    return {
      title: 'A profit problem at ' + s.t,
      prompt: `Our client, ${s.name}, is ${s.what}. Sales have been flat for a year, but profit has dropped by ${fall}%. The CEO wants to know what has gone wrong, and how to put it right.`,
      goal: 'To get profit back to last year’s level within twelve months, without losing customers.', when: 'Profit has slipped over the past year. Before that it was steady.', rivals: 'Rivals’ profits have held up. One of them promises very fast delivery.', where: `It is ${s.what}.`, model: s.model || 'Customers order online and pay for the goods. Delivery is free, and the company runs its own vans and drivers.',
      more: [['How have sales moved?', 'sales|revenue|volume|orders|pric', 'Sales are flat. The number of orders and the prices are the same as last year.'], ['How have costs moved?', 'cost|expens', 'Costs have gone up in total. I can show you the lines when we get there.']],
      tree: 'profit', start: ['cost|expens|deliver|overhead|p and l|breakdown', [['revenue|sales|pric|volume|mix', 'Sales are flat: the same number of orders, at the same prices.'], ['market|compet|rival|external', 'Rivals’ profits have held up, so I’d look inside the company.']], 'the costs'],
      steps: [
        see('Here are their accounts for the two years. What stands out?', [['Delivery is the line that jumped', 'deliver'], ['Sales and the other costs have not moved', SAME + '|only'], ['It explains the whole fall in profit', 'whole|all (?:of )?the|entire|explain|fully|account|exactly|equal|same amount']],
          `Sales and every other cost are flat. Delivery went from ${k.m(D0)} to ${k.m(D1)}, and that increase of ${k.m(inc)} is the whole fall in profit. So I’d look only at delivery.`, { ex: E, push: 'Which lines moved, and by how much?', hint: 'Go line by line and look for the one that is different this year.' }),
        ideas('Let’s stay with delivery, then. How would you break that cost down?', 2, [['How many orders each round carries', 'per (?:trip|round|van|truck|route|driver)|each (?:trip|round|van|truck)|load|full|utili|drops|density|batch|rounds|trips'], ['How many orders there are', 'orders|volume|number of deliver|how many'], ['What one round costs: driver, van, fuel', 'fuel|driver|wage|salar|pay|vehicle|van|petrol|diesel|mainten|cost (?:per|of)'], ['Distance and routes', 'distance|route|km|mile|far|area']],
          'Delivery cost is the number of rounds times the cost of one round. The number of rounds depends on how many orders there are and how many fit in one round. The cost of a round is the driver, the van and the fuel, which depend on time and distance.', { push: 'What decides how many times a van goes out?' }),
        see('Good. This is what the team found. What do you make of it?', [['Each round carries fewer orders than before', 'fewer|less|per round|per trip|each (?:round|trip|van)|emptier|not full|half empty|productiv|load'], ['Orders and the cost of a round are the same', SAME]],
          `The number of orders and the cost of a round are the same. But each round now carries ${p1} orders instead of ${p0}, so they need ${k.pc((p0 / p1 - 1) * 100)} more rounds for the same work.`, { ex: E2, push: 'Which of these four lines moved, and which one is behind the others?', hint: 'Orders are the same but rounds are up. What does that say about each round?' }),
        num(k, 'm', c1 - c0, 'How much more does it cost them to deliver one order, compared with last year?', `Last year ${k.m(s.rate)} ÷ ${p0} = ${k.m(c0)} an order, this year ${k.m(s.rate)} ÷ ${p1} = ${k.m(c1)}. That is ${k.m(c1 - c0)} more.`, { near: [[c1, 'That’s what an order costs now. How much higher is it than last year?'], [c0, 'That’s last year’s cost per order. And how much higher is it now?']], hint: 'Divide the cost of one round by the number of orders in it, for each year.' }),
        ideas('Why might a round carry fewer orders than before?', 2, [['Shorter delivery slots, so vans leave before they are full', 'slot|window|fast|quick|same day|hour|promise|speed|express|time'], ['Customers further apart', 'area|region|expan|spread|distance|far|suburb|density|new (?:cit|customer)|further|apart|geograph|remote|location'], ['Routes planned badly', 'route|plan|software|schedul|dispatch|optimi'], ['Smaller vans, breakdowns or failed deliveries', 'small|vehicle|van|bike|break ?down|fail|return|absent|not (?:at )?home']],
          'It could be the promise: shorter slots mean that vans leave before they’re full. It could be geography: customers further apart. Or it could be how they work: badly planned routes, smaller vans, or failed deliveries that have to be repeated.', { push: 'Think about what the company promises, where the customers are, and how the rounds are planned.', so: `Good. Eight months ago they cut the delivery slot from ${s.slot[0]} to ${s.slot[1]}, to keep up with a rival. Vans now leave before they’re full.` }),
        num(k, 'm', inc * x / 100, `A survey says that ${x}% of orders could go back to the longer slot without any complaints, and ride as full as before. How much would that save in a year?`, `${x}% of ${k.n(V)} orders × ${k.m(c1 - c0)} = ${k.m(inc * x / 100)}.`, { lv: 2, near: [[inc, 'That’s the saving if every order went back. How much is it for part of them?']], hint: `Use the extra cost per order, ${k.m(c1 - c0)}, and the number of orders that would move.` }),
        call('Marketing is afraid that customers will leave if the fast slot goes. How would you settle that?', [['Let customers choose, and charge for speed', 'charge|fee|pay|premium|option|choice|choose|optional|both'], ['Compare the saving with the profit on lost orders', 'compare|against|versus|lost|lose|weigh|trade ?off|profit (?:on|from)'], ['Try it in one place first', 'test|pilot|trial|one (?:city|area|region)|experiment|small']],
          'I’d not make it all or nothing. Keep the fast slot, but charge for it, and make the longer slot the free default. Then test it in one area first, and compare the saving with the profit on any orders you lose.', { lv: 2, push: 'Does it have to be all or nothing?' }),
        reco([['The answer: emptier delivery rounds, caused by the short slot', 'slot|round|deliver|window|van'], ['The number behind it', '', [inc, inc * x / 100, c1 - c0]], ['What to do: bring back the longer slot, charge for the fast one', 'longer|charge|bring back|go back|return to|fee|option|default|extend']],
          `Profit is down because delivery costs you ${k.m(inc)} more than last year for the same orders. Since the slot was cut to ${s.slot[1]}, vans leave before they’re full. I’d make the longer slot the free default and charge for the fast one. For ${x}% of orders that alone saves ${k.m(inc * x / 100)} a year. The risk is that some customers leave, so I’d start with a trial in one area next month.`, '',
          `Profit is down because delivery costs you ${k.m(inc)} more than last year for the same orders. Since the slot was cut to ${s.slot[1]}, vans leave before they’re full. I’d make the longer slot the free default and charge for the fast one. The risk is that some customers leave, so I’d start with a trial in one area next month.`)
      ],
      answer: `Sales and all other costs are flat. Delivery cost rose by ${k.m(inc)}, the whole fall in profit. Orders and the cost of a round are unchanged, but each round carries ${p1} orders instead of ${p0}, because the delivery slot was cut from ${s.slot[0]} to ${s.slot[1]} eight months ago.`
    };
  }
});

P.push({
  id: 'p-volume', topic: 'profitability', name: 'They come in, but they don’t buy',
  shape: 'Profit falls because sales fall, but only in one kind of store. There, as many people walk in as before and the average bill is unchanged, yet fewer of them buy. The sums turn lost sales into lost profit over a year. The reason is something that changed in those stores, such as empty shelves after a move to one warehouse, and the fix has a cost to weigh against its gain.',
  from: [['Yale', '2013', 'Gas Station'], ['IIM Bangalore', '2020-21', 'Pharmacy'], ['IIM Calcutta', '2022-23', 'Insurance provider'], ['IIM Ahmedabad', '2021-22', 'Beverage manufacturer']],
  skins: [
    { pl: 'in', ind: 'Pharma and healthcare', t: 'a pharmacy chain', co: ['Arogya Plus', 'Sanjeevan Chemists'], what: 'a chain of 180 pharmacies in western India', kinds: ['stores in city centres', 'stores in small towns', 'stores next to hospitals'], V: 2e5, bill: 500 },
    { pl: 'us', ind: 'Retail', t: 'a convenience store chain', co: ['Prairie Pantry', 'Corner Lantern'], what: 'a chain of 300 convenience stores across the American Midwest', kinds: ['stores in towns', 'stores on college campuses', 'stores at petrol stations'], V: 1.5e6, bill: 12 },
    { pl: 'uk', ind: 'Retail', t: 'an optician chain', co: ['Clearwater Eyecare', 'Bright & Bell'], what: 'a chain of 150 opticians in Britain', kinds: ['high-street shops', 'shops in hospitals', 'shops in shopping centres'], V: 6e4, bill: 120 },
    { pl: 'sg', ind: 'Retail', t: 'a pet supplies chain', co: ['Paws & Tails', 'Happy Hound'], what: 'a chain of 80 pet supplies shops in Singapore and Malaysia', kinds: ['neighbourhood shops', 'shops at vets', 'shops in malls'], V: 1e5, bill: 60 }
  ],
  make(k, s) {
    const [c0, c1, c2] = k.of([[80, 60, 75], [75, 60, 70], [60, 45, 55], [50, 40, 48]]), gm = 25, V = s.V, bad = s.kinds[2], S0 = V * c0 / 100 * s.bill, S1 = V * c1 / 100 * s.bill, lost = S0 - S1, yr = lost * gm / 100 * 12, gain = V * (c2 - c1) / 100 * s.bill * gm / 100 * 12, cost = gain / 3;
    const [f1, f2] = k.of([[2.5, 1.5], [3, 1.25], [2, 1.75]]);
    const why = k.of([
      { tell: 'Eight months ago the client moved to one central warehouse. Since then these stores have run out of what people ask for on about one visit in five. Before, it was one in twenty.', what: 'the shelves are empty too often since the move to one central warehouse', fix: 'keep more stock in these stores and send it more often', re: 'stock|warehouse|deliver|supply|replenish|shelf|shelves|invent|cause|missing|how often|how long people wait' },
      { tell: 'Eight months ago a new till system went into these stores first. The wait to pay has gone from three minutes to eleven.', what: 'the new till system has made the queues too long', fix: 'fix the till system and open more tills at busy times', re: 'till|queue|wait|system|counter|checkout|billing|staff' }]);
    const E = ex(`Sales in a month, ${k.B}`, ['', 'Last year', 'This year'], [[cap(s.kinds[0]), k.b(S0 * f1), k.b(S0 * f1)], [cap(s.kinds[1]), k.b(S0 * f2), k.b(S0 * f2)], [cap(bad), k.b(S0), k.b(S1)]]);
    const E2 = ex(cap(bad) + ', in a month', ['', 'Last year', 'This year'], [['People who walk in', k.n(V), k.n(V)], ['Share of them who buy', k.pc(c0), k.pc(c1)], ['Average bill', k.m(s.bill), k.m(s.bill)]]);
    return {
      title: 'Lower profits at ' + s.t,
      prompt: `Our client, ${s.name}, is ${s.what}. Profit has fallen for the first time in ten years. The family that owns the company wants to know why, and how to fix it.`,
      goal: 'They want to be back at last year’s profit within a year. They don’t want to close stores.', when: 'It began about eight months ago.', rivals: 'Rivals are doing fine, and the market as a whole is growing slowly.', where: `It has three kinds: ${list(s.kinds)}.`, model: 'It buys goods from makers and sells them in its own stores. About a quarter of each sale is left as gross margin.',
      more: [['Have costs changed?', 'cost|expens', 'No. Rent, staff and the margin on goods are all as they were.'], ['Have prices changed?', 'pric|discount', 'Prices are the same as last year.'], ['Have they opened or closed stores?', 'open|clos|number of (?:stores|shops)', 'The number of stores hasn’t changed.']],
      tree: 'profit', start: ['revenue|sales|volume|customer|store|shop|footfall|segment|region', [['cost|expens|overhead', 'Costs are as they were: rent, staff and the margin on goods.'], ['market|compet|rival|external', 'Rivals are doing fine, so I’d look inside the company.']], 'sales'],
      steps: [
        see('Here are sales by kind of store. What do you see?', [[`Only ${bad} have fallen`, 'only|just|third|last|' + bad.split(' ').pop()], ['The other two have not moved', SAME + '|others?|rest|fine']],
          `The whole problem sits in one place: ${bad} are down by ${k.m(lost)} a month, which is ${k.pc((c0 - c1) / c0 * 100)}. The other two are flat. So I’d ask what is different there.`, { ex: E, push: 'Take the three kinds of store one at a time.', hint: 'Which row is different between the two years?' }),
        num(k, 'm', yr, `The gross margin is ${gm}% of sales. What do those lost sales cost them in profit over a year?`, `${k.m(lost)} a month × ${gm}% = ${k.m(lost * gm / 100)} a month. Over twelve months that is ${k.m(yr)}.`, { near: [[lost * gm / 100, 'That’s for one month. What is it over a year?'], [lost * 12, `That’s a year of lost sales. How much of it is profit, at ${gm}%?`]], hint: 'Take the lost sales in a month, then the margin on them, then twelve months.' }),
        ideas('What would you want to know about those stores to find the reason?', 2, [['How many of the people who come in buy something', 'conver|buy|purchase|leave without|share of|empty handed'], ['How many people come in', 'footfall|walk|traffic|visit|how many (?:people|customer)|number of (?:people|customer)|come in'], ['How much each one spends', 'bill|basket|spend|ticket|average|per customer|how much'], ['What is on the shelf, and the service', 'stock|shelf|range|service|queue|wait|staff|availab']],
          'Sales in a store are three numbers multiplied: how many people come in, what share of them buys, and how much each one spends. I’d want all three for both years. Then I’d look at stock and service.', { push: 'Think of what has to happen between someone passing the door and money in the till.' }),
        see('We have that. What does it tell you?', [['Fewer of the people who come in buy', 'buy|conver|share|leave|walk out|empty hand|purchase'], ['Visitors and the average bill are the same', SAME]],
          `Just as many people come in, and they spend the same when they buy. But only ${c1}% of them buy, down from ${c0}%. So something puts people off once they are inside.`, { ex: E2, push: 'Which of the three moved?', hint: 'Two of these three lines are the same in both years.' }),
        ideas('Why would people walk in and leave without buying?', 3, [['What they want is out of stock', 'stock|availab|range|empty|shelf|shelves|out of'], ['Long queues', 'queue|wait|line|slow|till|checkout|time'], ['Staff: too few, or not helpful', 'staff|service|help|advice|rude|train|employee'], ['Cheaper elsewhere', 'price|cheaper|expens|online|compet|rival|discount'], ['Hard to find things, or to pay', 'layout|find|payment|card|sign|clean|display']],
          'Either they can’t get what they want, because it’s out of stock or hard to find. Or buying is a pain, because of queues, too few staff or payment trouble. Or they see it and find it too expensive, compared with a rival or online.', { push: 'Put yourself in the store. What could go wrong between the door and the till?', so: why.tell }),
        num(k, 'm', gain - cost, `The client could fix this for ${k.m(cost)} a year. That would bring the share who buy back up to ${c2}%. What would it add to profit in a year, after its cost?`, `${k.n(V)} people × ${c2 - c1} more out of every 100 = ${k.n(V * (c2 - c1) / 100)} more sales a month. × ${k.m(s.bill)} × ${gm}% × 12 months = ${k.m(gain)}. Less ${k.m(cost)}, that is ${k.m(gain - cost)}.`, { lv: 2, near: [[gain, 'That’s before the cost of the fix. What is left after it?'], [V * (c2 - c1) / 100 * s.bill * 12 - cost, `That treats all the extra sales as profit. The margin is ${gm}%.`], [gain / 12 - cost / 12, 'That’s for a month. And over a year?']], hint: `The share who buy goes from ${c1}% to ${c2}%. Work out the extra sales, then the margin, then take off the cost.` }),
        ideas('How would you know that the fix is working?', 2, [['Follow the share who buy, every week', 'share|conver|buy|weekly|every week|track|measure|monitor'], ['Compare with stores that don’t have it yet', 'compare|control|other stores|before and after|pilot|some stores|half'], ['Follow the cause itself', why.re], ['Ask customers', 'ask|survey|feedback|complain|satisf|talk to']],
          'I’d start in some of these stores and compare them with the rest, so that I know it’s the fix and not the season. Every week I’d look at the share who buy, and at the cause itself: how often something is missing, or how long people wait.', { lv: 3, push: 'And how could you be sure it was the fix, and not just a good month?' }),
        reco([[`The answer: in ${bad}, fewer visitors buy`, 'buy|conver|leave|walk out'], ['The number behind it', '', [yr, gain - cost, gain, lost]], [`What to do: ${why.fix}`, why.re]],
          `The fall comes from one place, your ${bad}. As many people walk in as before, but only ${c1}% buy instead of ${c0}%, because ${why.what}. That costs you ${k.m(yr)} a year. I’d ${why.fix}. It should add about ${k.m(gain - cost)} a year after its cost. The risk is that it doesn’t win everyone back, so start with ten stores next month and compare.`, 'The owners have just joined us. Can you sum up for them?',
          `The fall comes from one place, your ${bad}. As many people walk in as before, but only ${c1}% buy instead of ${c0}%, because ${why.what}. That costs you ${k.m(yr)} a year. I’d ${why.fix}. The risk is that it doesn’t win everyone back, so start with ten stores next month and compare.`)
      ],
      answer: `Costs, prices and the other stores are unchanged. In ${bad} the number of visitors and the average bill are the same, but the share who buy fell from ${c0}% to ${c1}%. The cause: ${why.what}. It costs ${k.m(yr)} of profit a year.`
    };
  }
});

P.push({
  id: 'p-tail', topic: 'profitability', name: 'Customers who cost more than they bring',
  shape: 'A distributor or supplier serves large, medium and small customers. Serving an order costs almost the same whatever its size, so orders from the many small customers lose money. The sums: profit on one order, then on all of them in a year. The twist: part of the cost to serve is fixed and stays if those customers go, so dropping them at once makes things worse, and changing the terms is better.',
  from: [['Chicago Booth', '2024-25', 'Project Gargoyle'], ['Cornell Johnson', '2020-21', 'Munder-Difflin'], ['USC Marshall', '2022-23', 'Chris’ Clothes'], ['NYU Stern', '2023-24', 'Men’s Extra Comfortable Essentials'], ['Dartmouth Tuck', '1999-2000', 'Case Seven']],
  skins: [
    { pl: 'in', ind: 'Logistics', t: 'a food distributor', co: ['Annadata Supply', 'Godavari Foods'], what: 'a distributor that supplies food to hotels, restaurants and shops around Pune', kinds: ['hotels', 'restaurants', 'corner shops'], n: [60, 800, 4000], o: [50, 24, 24], val: [60000, 10000, 2000], gm: [12, 18, 20], c: [1200, 500, 500], v2: 3500 },
    { pl: 'us', ind: 'Pharma and healthcare', t: 'a medical supplies distributor', co: ['Northgate Medical', 'Bluebird Supply'], what: 'a distributor of medical supplies in the American South', kinds: ['hospitals', 'group practices', 'single-doctor practices'], n: [80, 1200, 5000], o: [50, 24, 20], val: [9000, 1500, 250], gm: [12, 18, 20], c: [200, 60, 60], v2: 400 },
    { pl: 'eu', ind: 'Manufacturing and industrials', t: 'a packaging wholesaler', co: ['Rheinkarton', 'Verpak'], what: 'a wholesaler of boxes and packaging in the Netherlands', kinds: ['factories', 'online shops', 'market traders'], n: [100, 900, 3000], o: [40, 24, 25], val: [8000, 1200, 200], gm: [10, 18, 25], c: [160, 65, 65], v2: 320 }
  ],
  make(k, s) {
    const N = s.n[2] * k.of([.75, 1, 1.25]), O = s.o[2], g = s.val[2] * s.gm[2] / 100, c = s.c[2], per = g - c, tot = per * N * O, stay = k.of([50, 60]), out = c * (100 - stay) / 100, keepv = g - out, per2 = s.v2 * s.gm[2] / 100 - c, sm = s.kinds[2];
    const E = ex('Customers, for one year', ['', ...s.kinds.map(cap)], [['Number of customers', k.f(s.n[0]), k.f(s.n[1]), k.f(N)], ['Orders per customer', k.f(s.o[0]), k.f(s.o[1]), k.f(O)], ['Average order', k.m(s.val[0]), k.m(s.val[1]), k.m(s.val[2])], ['Gross margin', k.pc(s.gm[0]), k.pc(s.gm[1]), k.pc(s.gm[2])], ['Cost to pick, pack and deliver one order', k.m(s.c[0]), k.m(s.c[1]), k.m(c)]]);
    return {
      title: 'Thin profits at ' + s.t,
      prompt: `Our client, ${s.name}, is ${s.what}. Its sales have grown for five years, mostly by adding new customers, but profit hasn’t grown at all. The owner asks you where the money goes.`,
      goal: 'To raise profit in the next year. Sales may stay as they are.', when: 'Profit has been flat for five years while sales grew.', rivals: 'Two larger rivals mostly serve big customers. Their margins are better.', where: `It is ${s.what}.`, model: `It buys in bulk and delivers to three kinds of customers: ${list(s.kinds)}.`,
      more: [['Which customers have been added?', 'which customer|added|new customer|growth', `Mostly ${sm}.`], ['Have purchase prices changed?', 'purchase|suppl|buying|cost of goods', 'No, the margin on goods has been steady.']],
      tree: [['Profit by type of customer', 'customer|segment|type|size|who'], ['What an order brings in: size and margin', 'revenue|order|margin|price|sales|basket'], ['What it costs to serve: picking, delivery, credit', 'cost|serve|deliver|pick|logist|overhead'], ['What to do about it', 'recommend|solution|fix(?!ed)|lever|improve|what to do|terms|options|address']],
      start: ['customer|segment|cost|margin|serve|order|profitab', [['market|compet|rival|external', 'The market is healthy and rivals earn more. I’d look at who the client serves.']], 'the customers'],
      steps: [
        see('Here are the three kinds of customer. What strikes you?', [[`An order from ${sm} may not pay for its own delivery`, 'order|small|' + sm + '|serve|deliver'], ['It costs about the same to serve an order, whatever its size', 'same|regardless|whatever|similar|fixed|no matter|whether it(?:s| is) worth|either way|to serve'], ['Most customers are small ones', 'most|majority|many|number|bulk|lot of']],
          `Most customers are ${sm}, but their orders are tiny. An order costs ${k.m(c)} to serve whether it is worth ${k.m(s.val[1])} or ${k.m(s.val[2])}. So I’d check whether an order from ${sm} makes money at all.`, { ex: E, push: 'Compare what one order brings in with what it costs to serve.', hint: 'Work out the margin on one small order, and put the cost of serving it next to that.' }),
        num(k, 'm', -per, `What does the client make or lose on one order from ${sm}?`, `${k.m(s.val[2])} × ${s.gm[2]}% = ${k.m(g)} of margin, less ${k.m(c)} to serve it. That is a loss of ${k.m(-per)} an order.`, { near: [[g, 'That’s the margin on the goods. Now take off what it costs to serve the order.']], hint: 'Take the average order, then the margin on it, then the cost of serving it.', so: 'So they pay to serve these customers.' }),
        num(k, 'm', -tot, 'And over a year, for all of them?', `${k.f(N)} customers × ${O} orders × ${k.m(-per)} = ${k.m(-tot)} lost in a year.`, { near: [[-per * N, 'That’s one order from each of them. How many orders do they place in a year?'], [-per * O, 'That’s for one customer. How many are there?']], hint: `There are ${k.f(N)} of them, with ${O} orders each.` }),
        ideas('What could the client do about them?', 3, [['Ask for bigger or fewer orders', 'minimum|fewer|less often|combine|bigger|larger|consolidat|frequen|once a'], ['Charge for delivery, or raise prices', 'charge|fee|price|surcharge'], ['Find a cheaper way to serve them', 'online|app|pick ?up|collect|wholesal|partner|third party|agent|self|route|cheaper'], ['Let some of them go', 'drop|stop (?:serving|supplying)|let .{0,15}go|exit|give up|leave|letting|cut (?:them|some)|get rid|say no']],
          `There are three ways. Change the order: a minimum size, or fewer deliveries. Change the price: a delivery fee, or a higher price for small orders. Change how we serve them: online ordering, pick-up, or through a partner. Letting some of them go comes last.`, { push: 'You can change the order, the price, or the way you serve them. What else?' }),
        num(k, 'm', per2, `Say they set a minimum order of ${k.m(s.v2)}, with the same margin. What would one order bring in then?`, `${k.m(s.v2)} × ${s.gm[2]}% = ${k.m(s.v2 * s.gm[2] / 100)}, less ${k.m(c)} = ${k.m(per2)}.`, { lv: 2, near: [[s.v2 * s.gm[2] / 100, 'That’s the margin on the goods. Don’t forget the cost of serving the order.']], hint: 'The same sum as before, with a larger order.' }),
        call(`The finance director wants to drop all the ${sm} tomorrow. But of the ${k.m(c)} it costs to serve an order, ${k.m(c - out)} is for vans and the warehouse, which stay either way. Does that change your view?`, [['Only the part that goes away counts', 'only|fixed|stay|sunk|avoid|variable|either way|remain|short (?:run|term)|still have to pay|go away'], [`Then an order still brings in ${k.m(keepv)} more than it costs on top`, 'still|contribut|positive|cover|more than|helps? pay|' + k.f(keepv)], ['So change the terms first, and drop them only as a last resort', 'first|last resort|rather|instead|dont drop|not drop|shouldnt|keep|before']],
          `Yes. If they go, only ${k.m(out)} an order is saved, and we lose ${k.m(g)} of margin. So each order still brings in ${k.m(keepv)} towards the vans and the warehouse. Dropping them now would make things worse. I’d change the terms first, and drop them only if we can also give up vans or space.`, { lv: 2, push: 'If these customers go, which costs really go with them?', hint: 'Compare the margin that is lost with the costs that are really saved.' }),
        reco([[`The answer: orders from ${sm} lose money`, 'small|' + sm + '|lose|loss'], ['The number behind it', '', [-tot, -per]], ['What to do: change the terms, with a minimum order or a fee', 'minimum|fee|charge|terms|bigger|fewer|larger|price']],
          `Your growth has come from ${sm}, and you lose ${k.m(-per)} on each order they place, ${k.m(-tot)} in a year. Don’t drop them, because the vans and the warehouse would still be there. Set a minimum order of ${k.m(s.v2)} instead, with a delivery fee below that. The risk is that some leave, so start with new customers next month and see how many accept.`, 'The owner is here. What do you tell them?',
          `Your growth has come from ${sm}, and you lose ${k.m(-per)} on each order they place, ${k.m(-tot)} in a year. An order has to be bigger, or pay for its own delivery. So set a minimum order, and charge a fee below it. The risk is that some leave, so start with new customers next month and see how many accept.`)
      ],
      answer: `An order costs ${k.m(c)} to serve whatever its size, and one from ${sm} brings in only ${k.m(g)} of margin. That is ${k.m(-per)} lost on each of ${k.n(N * O)} orders, or ${k.m(-tot)} a year. Because ${stay}% of the cost to serve is fixed, dropping them at once would make profit worse, so the terms have to change first.`
    };
  }
});

P.push({
  id: 'p-capacity', topic: 'profitability', name: 'Too much space, too few customers',
  shape: 'A business with high fixed costs (rooms, seats, scanners, courts) is losing money because it is not full enough. The sums: how full it must be to break even, then the loss at today’s level. An exhibit by type of customer shows that only one group has gone. The judgement question: should it accept a big contract at a low rate that still covers the cost of each extra customer, and under which conditions.',
  from: [['IIM Ahmedabad', '2021-22', 'Low-cost airline burning cash'], ['Kellogg', '2020', 'Orrington Office Supplies'], ['Duke Fuqua', '2014-15', 'Steel Works'], ['IESE', '2021', 'Green Airlines']],
  skins: [
    { pl: 'in', ind: 'Hotels and hospitality', t: 'a hotel group', co: ['Saffron Stays', 'Hotel Nandan'], what: 'a group of business hotels in Pune and Hyderabad, with 1,000 rooms in all', slot: 'room night', slots: 'room nights', Q: 360000, p: 4000, v: 1000, p2: 2800, who: ['company travellers', 'tourists', 'wedding guests'], rival: 'a new hotel nearby' },
    { pl: 'us', ind: 'Hospitals and diagnostics', t: 'a scanning centre', co: ['Clearview Imaging', 'Redwood Scans'], what: 'a company with 20 body scanners in centres around Denver', slot: 'scan', slots: 'scans', Q: 120000, p: 400, v: 100, p2: 260, who: ['patients sent by doctors’ groups', 'patients from hospitals', 'people who pay themselves'], rival: 'a hospital that bought its own scanner' },
    { pl: 'uk', ind: 'Sports', t: 'a racket sports company', co: ['Baseline Clubs', 'Court & Co'], what: 'a company that rents out indoor tennis and padel courts in northern England', slot: 'court hour', slots: 'court hours', Q: 400000, p: 20, v: 4, p2: 13, who: ['company leagues', 'club members', 'schools'], rival: 'a new club in the same towns' }
  ],
  make(k, s) {
    const [be, u0, u1] = k.of([[60, 70, 52], [50, 62, 44], [65, 72, 55], [55, 64, 45]]), Q = s.Q, cm = s.p - s.v, F = be / 100 * Q * cm, loss = (be - u1) / 100 * Q * cm, x2 = .2 * Q, x3 = .1 * Q, big0 = u0 / 100 * Q - x2 - x3, big1 = u1 / 100 * Q - x2 - x3, d = .05 * Q, add = d * (s.p2 - s.v), who = s.who[0];
    const E = ex('One year in numbers', ['', ''], [[cap(s.slots) + ' they could sell', k.n(Q)], ['Price of one ' + s.slot, k.m(s.p)], ['Cost of serving one ' + s.slot, k.m(s.v)], ['Fixed costs (building, staff, loans)', k.m(F)]]);
    const E2 = ex(cap(s.slots) + ' sold in a year', ['', 'Two years ago', 'Now'], [[cap(who), k.n(big0), k.n(big1)], [cap(s.who[1]), k.n(x2), k.n(x2)], [cap(s.who[2]), k.n(x3), k.n(x3)]]);
    return {
      title: 'Losses at ' + s.t,
      prompt: `Our client, ${s.name}, is ${s.what}. It made good money until two years ago, and now it makes a loss. The bank is getting nervous. The CEO wants a plan to get back to profit.`,
      goal: 'To stop the losses within a year. Closing sites is possible, but they’d rather not.', when: 'Two years ago it was still profitable.', rivals: `The market is steady. ${cap(s.rival)} has appeared in that time.`, where: `It is ${s.what}.`, model: `It sells ${s.slots}. Most of its costs are fixed, whether it is full or empty.`,
      more: [['How full are they?', 'full|occupan|utili|capacity|empty|how busy', `Right now ${u1}% of what they could sell is sold.`], ['Have prices changed?', 'pric|rate|discount', 'The average price hasn’t moved.'], ['Have costs changed?', 'cost|expens', 'Costs are about the same as two years ago.']],
      tree: [['Revenue: how full they are, and the price', 'revenue|occupan|utili|capacity|full|price|volume|sales|customer'], ['Costs: mostly fixed', 'cost|expens|fixed|overhead'], ['The level at which they break even', 'break ?even|cover'], ['The market and rivals', 'market|compet|rival|demand|external'], ['What to do about it', 'recommend|solution|fix(?!ed)|lever|improve|fill|options|address']],
      start: ['revenue|occupan|utili|capacity|full|volume|customer|demand|break|sales', [['cost|expens|overhead', 'Costs are about the same as two years ago, and most of them are fixed.'], ['market|compet|rival|external', `The market is steady. ${cap(s.rival)} has appeared.`]], 'how full they are'],
      steps: [
        num(k, '%', be, 'Let’s start with the basics. Here is one year. How full do they have to be to break even?', `Each ${s.slot} brings in ${k.m(s.p)} − ${k.m(s.v)} = ${k.m(cm)}. ${k.m(F)} ÷ ${k.m(cm)} = ${k.n(F / cm)} ${s.slots}, which is ${k.pc(be)} of ${k.n(Q)}.`, { ex: E, near: [[F / (s.p * Q) * 100, `That uses the full price. Each ${s.slot} also costs something to serve.`], [F / cm, 'That’s how many they have to sell. What share is it of what they could sell?', 'n']], hint: `First work out what one ${s.slot} leaves after its own cost. Then see how many it takes to cover the fixed costs.` }),
        num(k, 'm', loss, `Right now they are ${u1}% full. What is the loss over a year?`, `They are ${be - u1} points short: ${k.pc(be - u1)} of ${k.n(Q)} is ${k.n((be - u1) / 100 * Q)} ${s.slots} × ${k.m(cm)} = ${k.m(loss)}.`, { near: [[(be - u1) / 100 * Q * s.p, `You’ve used the full price. What does each ${s.slot} leave after its own cost?`]], hint: 'How many more would they have to sell to break even? What does each one bring in?' }),
        see('So we need to know who stopped coming. What does this show?', [[`${cap(who)} are the ones who left`, who.split(' ')[0] + '|first|corporate|business|league|doctor'], ['The other two groups have not moved', SAME + '|others?|rest']],
          `The other two groups are steady. All of the fall is in one group: ${who} went from ${k.n(big0)} to ${k.n(big1)}. So I’d want to know why they left, not how to please everyone.`, { ex: E2, push: 'Compare the three groups.', hint: 'Two of the three rows are the same.' }),
        ideas(`Why might ${who} have gone?`, 2, [['A better price elsewhere', 'price|rate|cheaper|rival|compet|undercut|discount|offer'], ['They need less than before', 'less|cut|budget|video|remote|moved|own|need|fewer'], ['Service, quality or location', 'service|quality|locat|old|facilit|experience|book|wait|convenien'], ['A contract ended and nobody renewed it', 'contract|renew|relation|account|sales']],
          'Either someone offered them a better rate, or they need less than before, for example because budgets were cut. Or something put them off: service, old facilities or booking trouble. I’d also ask whether a few big contracts simply ended.', { push: 'Think about price, their own needs, and the service.', so: `Here’s what we know. Two large customers made up most of it. When their contracts ended, ${s.rival} offered less.` }),
        num(k, 'm', add, `One of them would come back for ${k.n(d)} ${s.slots} a year, at ${k.m(s.p2)} each. What would that add in a year?`, `${k.m(s.p2)} − ${k.m(s.v)} = ${k.m(s.p2 - s.v)} each. × ${k.n(d)} = ${k.m(add)}.`, { near: [[d * s.p2, `That’s the sales. Each ${s.slot} also costs ${k.m(s.v)} to serve.`]], hint: 'What is left of the lower price after the cost of serving one?' }),
        call(`The head of sales says that ${k.m(s.p2)} is far below the normal price, and that it will spoil the market. What do you say?`, [['Empty space earns nothing, so anything above the cost of serving helps', 'empty|nothing|variable|marginal|above|cover|extra|contribut|otherwise|unsold'], ['Only while there is space, not at busy times', 'busy|peak|weekend|while|only (?:if|when|for .{0,12}(?:time|day|hour|night|slot))|when .{0,18}(?:space|room|empty|free|quiet)|space left|full|capacity|displac|limit|spare'], ['Tie it to volume, and keep it apart from the normal price', 'contract|volume|commit|private|confidential|separate|condition|quiet|only (?:for|to)|guarantee']],
          `An unsold ${s.slot} earns nothing, and this price still leaves ${k.m(s.p2 - s.v)} each after costs. So I’d take it, with two conditions. It’s only for times when we have space, and the low price is tied to a yearly volume, so that other customers can’t ask for it.`, { lv: 2, push: 'What does an unsold one earn? And when would the deal be a bad idea?' }),
        ideas('That deal isn’t enough by itself. How else could they fill the quiet times?', 2, [['Win other groups for the quiet times', 'student|local|event|school|team|group|new (?:customer|segment)|compan|partner|hospital|insur'], ['Lower prices when it is quiet', 'off ?peak|quiet|dynamic|discount|price|deal|package|weekday'], ['Use the space for something else', 'rent|lease|other use|convert|co ?work|sublet|class|storage'], ['Cut the fixed costs: close or sell a site', 'close|sell|reduce|cut|shrink|shut|fixed']],
          'I’d look for groups that don’t mind quiet times, and offer them lower prices for those hours only. Then I’d look at other uses for part of the space. If all that isn’t enough, I’d close or sell the weakest site, because the fixed costs are the real burden.', { lv: 3, push: 'You can add customers, use the space differently, or have less of it.' }),
        reco([[`The answer: too empty since ${who} left`, 'empty|full|occupan|utili|capacity|left|lost'], ['The number behind it', '', [be, loss, add, u1]], ['What to do: win back large customers with volume deals', 'win back|contract|deal|back|large|volume|rate|corporate|offer']],
          `You need to be ${be}% full to break even, and you’re at ${u1}%. That costs you ${k.m(loss)} a year. The gap is almost all ${who}, who left when their contracts ended. Take the offer at ${k.m(s.p2)}: it adds ${k.m(add)}. Then go after two or three more like it for the quiet times. The risk is that others ask for the same price, so tie it to volume. I’d start those talks this month.`)
      ],
      answer: `Costs are mostly fixed. They break even at ${be}% and are at ${u1}%, which costs ${k.m(loss)} a year. Two groups of customers are unchanged. All of the fall is ${who}, who left for a lower rate when their contracts ended. A deal at ${k.m(s.p2)} still leaves ${k.m(s.p2 - s.v)} each and adds ${k.m(add)} a year.`
    };
  }
});

/* ------------------------------ choosing and building a case ------------------------------ */
const LEVEL = { Easy: 1, Moderate: 2, Challenging: 3 };
// Every kind of case and setting that fits the choices, as [pattern id, setting].
function fits({ topic, industry, school, area } = {}) {
  const out = [];
  for (const p of P) if ((!topic || topic === 'mixed' || p.topic === topic) && (!school || p.from.some(f => f[0] === school)))
    p.skins.forEach((s, i) => { if ((!industry || s.ind === industry) && (!area || AREA[s.pl] === area)) out.push([p.id, i]); });
  return out;
}
// Picks one, away from the ones in recent (the ids of cases written lately, newest last). A case is fully described by its id: pattern, setting and seed.
function choose(o = {}, recent = []) {
  const all = fits(o); if (!all.length) return '';
  const pick = l => l[Math.floor(Math.random() * l.length)], best = (l, ...tests) => tests.map(f => l.filter(f)).find(x => x.length) || l;
  const last = recent.slice(-12).map(x => String(x).split('.')), used = new Set(last.map(x => x[0])), seen = new Set(last.map(x => x[0] + '.' + x[1])), prev = last[last.length - 1]?.[0];
  const kind = pick(best([...new Set(all.map(x => x[0]))], x => !used.has(x), x => x !== prev));
  return [...pick(best(all.filter(x => x[0] === kind), x => !seen.has(x.join('.')))), Math.floor(Math.random() * 1e9)].join('.');
}
function write(id, difficulty) {
  const [pid, i, seed] = String(id).split('.'), p = P.find(x => x.id === pid), skin = p?.skins[+i]; if (!skin || !/^\d+$/.test(seed || '')) return null;
  const d = dice(+seed), s = { ...skin, name: d.of(skin.co) }, k = kit(skin.pl, d), c = p.make(k, s), lv = LEVEL[difficulty] || 2, guess = p.topic === 'guesstimate';
  const steps = c.steps.filter(x => (x.lv || 1) <= lv).map(x => x.easy && lv === 1 ? { ...x, strong: x.easy } : x);
  return { ...c, id, k, steps, topic: p.topic, kind: guess ? 'guess' : 'case', ind: skin.ind, pl: skin.pl, name: s.name, client: guess ? '' : `${cap(s.name)}: ${s.what || skin.t}`, tree: typeof c.tree === 'string' ? TREES[c.tree] : c.tree, pattern: p.name, shape: p.shape, from: p.from };
}
const plain = e => [[...e.head], ...e.rows].map(r => r.filter(x => x !== '').join(' | ')).filter(Boolean).join('\n') + (e.note ? '\n' + e.note : '');
const facts = c => [...Object.entries(ASKS).filter(([f]) => c[f]).map(([f, [q]]) => [q, c[f]]), ...c.more.map(m => [m[0], m[2]])];
// The case as a brief on paper: for reading it out yourself, or for Claude to run.
function brief(c, difficulty, style) {
  const val = (x, e) => typeof x === 'function' ? x(e) : x, e = c.steps.find(s => s.t === 'est')?.v, r = c.steps.find(s => s.t === 'reco'), shows = c.steps.filter(s => s.ex);
  return {
    v: 2, topic: c.topic, kind: c.kind, difficulty, style, title: c.title, industry: c.ind, client: c.client, prompt: c.prompt, objective: c.goal,
    background: ['when', 'rivals', 'where', 'model'].map(f => c[f]).filter(Boolean), clarifications: facts(c).map(([q, a]) => ({ q, a })),
    structure: c.tree.map(t => '- ' + t[0]).join('\n'), answerLogic: c.kind === 'guess' ? '' : c.answer,
    exhibits: shows.map((s, i) => ({ title: `Exhibit ${i + 1}: ${s.ex.title}`, when: 'before you ask: ' + s.ask, content: plain(s.ex) })),
    maths: c.steps.filter(s => s.t === 'num' || s.t === 'est').map(s => `Q: ${s.ask}\nA: ${val(s.how, e)}`).join('\n\n'),
    insights: c.steps.filter(s => /see|ideas|call/.test(s.t)).map(s => `Q: ${s.ask} A strong answer: ${s.strong}`), recommendation: r ? val(r.strong, e) : '', gen: c.id, from: c.from
  };
}
window.CK_GEN = { P, PLACE, AREA, TREES, ASKS, SAME, RISK, NEXT, LEVEL, kit, dice, cap, low, list, num, see, ideas, call, ex, reco, fits, choose, write, brief, facts, plain };
})();
