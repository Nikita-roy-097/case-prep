// Casebook data for CaseKraft.
// BOOKS    the 12 casebooks that cases.js indexes, by the short key used there.
// SCHOOLS  casebooks from top business schools. CaseKraft hosts none of them: it only links.
//   n name · p place · r region (in, na, eu, ap) · b editions, newest first:
//     e edition · t note · u link · h what the link opens · k index keys (the cases in it are in the case finder)
//     s status: o from the school or its club · h a copy on another site · r uploaded by a reader (Scribd and similar)
//               m the club keeps it for members, so no link · x no public link found
//     q 1 when the link could not be opened to check it
// Links were opened on 25 December 2026.
{
const GUIDE = s => 'https://www.hackingthecaseinterview.com/pages/' + s + '-casebook';
const LIST = 'https://hackingthecaseinterview.com/pages/mba-consulting-casebooks';
const STRAT = 'https://strategycase.com/free-mba-casebooks/';
const CI = f => 'https://caseinterview.com/wp-content/uploads/2019/08/' + f;
const OLAF = f => 'https://wp.stolaf.edu/pipercenter/files/2015/06/' + f;
const HTCI = 'Hacking the Case Interview', SCASE = 'StrategyCase', CIC = 'CaseInterview.com', SO = 'St. Olaf College';

window.BOOKS = {
  A22: { n: 'IIM Ahmedabad 2021-22', s: 'IIM A 2021-22', b: 'Consult Prep Book, 8th edition', pp: 280 },
  A21: { n: 'IIM Ahmedabad 2020-21', s: 'IIM A 2020-21', b: 'Consult Prep Book, 7th edition', pp: 214 },
  A19: { n: 'IIM Ahmedabad 2019', s: 'IIM A 2019', b: 'Casebook, 6th edition', pp: 154 },
  B21: { n: 'IIM Bangalore 2020-21', s: 'IIM B 2020-21', b: 'ICON casebook, volume 10(B)', pp: 90 },
  C23: { n: 'IIM Calcutta 2022-23', s: 'IIM C 2022-23', b: 'Consult Club casebook', pp: 147 },
  C22: { n: 'IIM Calcutta 2021-22', s: 'IIM C 2021-22', b: 'Consult Club casebook', pp: 129 },
  L21: { n: 'IIM Lucknow 2021', s: 'IIM L 2021', b: 'Consulting and Strategy Club casebook', pp: 305 },
  S19: { n: 'ISB Class of 2019', s: 'ISB Co’19', b: 'Consulting Club casebook', pp: 364 },
  F22: { n: 'FMS Delhi 2021-22', s: 'FMS 2021-22', b: 'Consulting Club casebook', pp: 200 },
  F21: { n: 'FMS Delhi 2020-21', s: 'FMS 2020-21', b: 'Consulting Club casebook', pp: 168 },
  M23: { n: 'MDI Gurgaon 2022-23', s: 'MDI 2022-23', b: 'Strategist casebook', pp: 163 },
  U21: { n: 'IIM Udaipur 2021', s: 'IIM U 2021', b: 'ConsultU casebook', pp: 59 }
};

window.REGIONS = [['in', 'India'], ['na', 'US and Canada'], ['eu', 'Europe'], ['ap', 'Asia-Pacific']];

window.SCHOOLS = [
/* ---------------------------------------------------------------- India */
{ n: 'IIM Ahmedabad', p: 'Ahmedabad', r: 'in', b: [
  { e: '2022-23', t: '9th edition of the Consult Prep Book.', s: 'r', u: 'https://www.scribd.com/document/600370235/Iima-Cb-2022', h: 'Scribd', q: 1 },
  { e: '2021-22', t: '8th edition: cases with transcripts, guesstimates and 17 industry reports.', s: 'r', u: 'https://www.scribd.com/document/682411179/2-IIMA-Casebook-2021-22', h: 'Scribd', q: 1, k: ['A22'] },
  { e: '2020-21', t: '7th edition.', s: 'r', u: 'https://studylib.net/doc/25852611/iim-a-casebook-2020-21', h: 'Studylib', q: 1, k: ['A21'] },
  { e: '2019', t: '6th edition.', s: 'x', k: ['A19'] }] },
{ n: 'IIM Bangalore', p: 'Bengaluru', r: 'in', b: [
  { e: '2022-23', t: 'ICON club, volume 12A.', s: 'r', u: 'https://www.scribd.com/document/595221533/IIM-B-Casebook', h: 'Scribd', q: 1 },
  { e: '2021-22', t: 'Volume 11: real interview experiences, firm by firm.', s: 'r', u: 'https://www.slideshare.net/slideshow/iimb-casebook-theorypptx/253936561', h: 'SlideShare', q: 1 },
  { e: '2020-21', t: 'Volume 10(B). Every case names the firm that asked it.', s: 'x', k: ['B21'] }] },
{ n: 'IIM Calcutta', p: 'Kolkata', r: 'in', b: [
  { e: 'Club page', t: 'The Consult Club publishes a new book every year. Its page describes the book but has no download.', s: 'o', u: 'https://www.iimcal.ac.in/life-iimc/cultural-bodies/clubs/consulting-club', h: 'Club page' },
  { e: '2023-24', t: '4th edition.', s: 'r', u: 'https://www.slideshare.net/slideshow/iim-calcutta-casebook-202324pdf/262830397', h: 'SlideShare', q: 1 },
  { e: '2022-23 and 2021-22', t: 'Buddy cases and interview experiences.', s: 'x', k: ['C23', 'C22'] }] },
{ n: 'IIM Lucknow', p: 'Lucknow', r: 'in', b: [
  { e: '2022', t: 'Consulting and Strategy Club.', s: 'r', u: 'https://www.scribd.com/document/601746179/IIM-Lucknow-Casebook-2022-1', h: 'Scribd', q: 1 },
  { e: '2021', t: '17 sample cases, then real interview transcripts grouped by firm.', s: 'r', u: 'https://www.scribd.com/document/541451110/IIM-Lucknow-Casebook-2021', h: 'Scribd', q: 1, k: ['L21'] }] },
{ n: 'ISB', p: 'Hyderabad and Mohali', r: 'in', b: [
  { e: 'Class of 2021', t: 'Consulting Club casebook.', s: 'r', u: 'https://www.scribd.com/document/559451230/ISB-Consulting-Casebook-Co21', h: 'Scribd', q: 1 },
  { e: 'Class of 2019', t: 'Over 90 cases from real interviews, grouped by firm.', s: 'x', k: ['S19'] }] },
{ n: 'XLRI', p: 'Jamshedpur', r: 'in', b: [
  { e: 'All recent editions', t: 'The CRUX club’s own site: past casebooks to open, and cases sorted by framework, firm and sector.', s: 'o', u: 'https://sites.google.com/xlri.ac.in/crux/casebooks', h: 'Club site' }] },
{ n: 'FMS Delhi', p: 'Delhi', r: 'in', b: [
  { e: '2020-21 to 2025-26', t: 'The Consulting Club keeps an open archive of its books.', s: 'o', u: 'https://sites.google.com/fms.edu/conclubfms/casebook/casebook-archive', h: 'Club archive', k: ['F22', 'F21'] }] },
{ n: 'IIM Indore', p: 'Indore', r: 'in', b: [
  { e: 'First public edition', t: 'Cases with transcripts, guesstimates and frameworks.', s: 'o', u: 'https://sites.google.com/view/consulting-club-iimi/casebook', h: 'Club page' }] },
{ n: 'IIM Shillong', p: 'Shillong', r: 'in', b: [
  { e: '2022', t: 'Consulting Prep Book, published by the ConQuest club.', s: 'o', u: 'https://issuu.com/conquest.iims/docs/consulting_prep_book', h: 'Club’s Issuu page' },
  { e: '2021', t: 'The previous edition.', s: 'o', u: 'https://issuu.com/conquest.iims/docs/case_book_2021_iim_shillong', h: 'Club’s Issuu page' }] },
{ n: 'SPJIMR', p: 'Mumbai', r: 'in', b: [
  { e: '2020-21', t: '3rd edition.', s: 'r', u: 'https://pdfcoffee.com/case-book-spjimr-2021-edition-pdf-free.html', h: 'pdfcoffee' }] },
{ n: 'MDI Gurgaon', p: 'Gurugram', r: 'in', b: [
  { e: '2022-23', t: 'The Strategist club says a fourth edition is on its way. Its page has no download.', s: 'o', u: 'https://mdi.ac.in/student-clubs/academic-clubs/strategist', h: 'Club page', k: ['M23'] }] },
{ n: 'SJMSOM, IIT Bombay', p: 'Mumbai', r: 'in', b: [
  { e: '2021', t: '2nd edition.', s: 'r', u: 'https://www.scribd.com/document/583146496/Sjmsom-Iitb-Casebook-2021', h: 'Scribd', q: 1 }] },
{ n: 'IIM Mumbai', p: 'Mumbai', r: 'in', b: [
  { e: '1st edition', t: 'From the school’s years as NITIE.', s: 'r', u: 'https://www.scribd.com/document/468576620/NITIE-Casebook-pdf', h: 'Scribd', q: 1 }] },
{ n: 'IIM Udaipur', p: 'Udaipur', r: 'in', b: [
  { e: '2021', t: 'A short book from the ConsultU club: five cases and four guesstimates.', s: 'x', k: ['U21'] }] },

/* ---------------------------------------------------------------- US and Canada */
{ n: 'Harvard Business School', p: 'Boston', r: 'na', b: [
  { e: 'Current edition', t: '24 cases. The club keeps the book for its current members.', s: 'm' }] },
{ n: 'Wharton', p: 'Philadelphia', r: 'na', b: [
  { e: '2024-25', t: '18 cases in 280 pages.', s: 'h', u: GUIDE('wharton'), h: HTCI },
  { e: '2009', t: 'An older edition.', s: 'h', u: CI('wharton_2009.pdf'), h: CIC + ' (PDF)' },
  { e: '2008', t: 'Firms, industries and interview advice.', s: 'h', u: OLAF('wharton-2008a.pdf'), h: SO + ' (PDF)' }] },
{ n: 'Chicago Booth', p: 'Chicago', r: 'na', b: [
  { e: '2024-25', t: 'More than 40 cases, known for heavier maths.', s: 'h', u: GUIDE('booth'), h: HTCI }] },
{ n: 'Kellogg', p: 'Evanston', r: 'na', b: [
  { e: '2020', t: 'About 26 cases, ordered from easy to hard.', s: 'h', u: GUIDE('kellogg'), h: HTCI },
  { e: '2012', t: 'Case book and interview guide.', s: 'h', u: 'https://inside.rotman.utoronto.ca/mca/files/2013/08/Kellogg-2012.pdf', h: 'Rotman consulting club (PDF)' }] },
{ n: 'Columbia', p: 'New York', r: 'na', b: [
  { e: '2020-21', t: 'New cases plus the club’s favourites from earlier years.', s: 'h', u: GUIDE('columbia'), h: HTCI },
  { e: '2006', t: 'An older edition.', s: 'h', u: OLAF('Columbia-2006a.pdf'), h: SO + ' (PDF)' }] },
{ n: 'MIT Sloan', p: 'Cambridge, Massachusetts', r: 'na', b: [
  { e: '2020-21', t: '62 cases in 271 pages. The club asks that the book stays with its members.', s: 'm' }] },
{ n: 'Berkeley Haas', p: 'Berkeley', r: 'na', b: [
  { e: '2019', t: '15 cases in 179 pages, with recruiting advice.', s: 'h', u: GUIDE('haas'), h: HTCI }] },
{ n: 'Yale', p: 'New Haven', r: 'na', b: [
  { e: '2024', t: 'From the Yale Graduate Consulting Club, which covers the whole university.', s: 'h', u: STRAT, h: SCASE },
  { e: '2013', t: 'Each case is tagged with a firm, a type and a difficulty.', s: 'h', u: GUIDE('yale-som'), h: HTCI }] },
{ n: 'Dartmouth Tuck', p: 'Hanover, New Hampshire', r: 'na', b: [
  { e: '2024', t: '12 cases in 142 pages. The club asks that the book isn’t passed on.', s: 'm' },
  { e: '1999-2000', t: 'A very early edition.', s: 'h', u: OLAF('Tuck-2000a.pdf'), h: SO + ' (PDF)' }] },
{ n: 'Michigan Ross', p: 'Ann Arbor', r: 'na', b: [
  { e: '2024-25', t: 'The club asks readers not to share it outside the club.', s: 'm' },
  { e: '2019', t: '14 cases across 10 industries.', s: 'h', u: GUIDE('ross'), h: HTCI },
  { e: '2006', t: 'An early interview guide.', s: 'h', u: OLAF('Michigan_Guide20061.pdf'), h: SO + ' (PDF)' }] },
{ n: 'Duke Fuqua', p: 'Durham, North Carolina', r: 'na', b: [
  { e: '2023-24', t: 'About 16 cases. Newer editions sit behind a Duke login.', s: 'h', u: GUIDE('fuqua'), h: HTCI },
  { e: '2014-15', t: 'An older edition.', s: 'h', u: CI('fuqua_2014.pdf'), h: CIC + ' (PDF)' }] },
{ n: 'Virginia Darden', p: 'Charlottesville', r: 'na', b: [
  { e: '2024-25', t: '15 cases. The club asks that recent editions aren’t passed on.', s: 'm' },
  { e: '2018-19', t: 'Published on the University of Virginia’s own site.', s: 'o', u: 'https://economics.virginia.edu/sites/economics.as.virginia.edu/files/inline-files/Darden-Case-Book-2018-2019.pdf', h: 'University site (PDF)' }] },
{ n: 'NYU Stern', p: 'New York', r: 'na', b: [
  { e: '2023-24', t: 'About 30 cases sorted by difficulty, and 14 industry overviews.', s: 'h', u: GUIDE('stern'), h: HTCI },
  { e: '2015-16', t: 'An older edition.', s: 'h', u: CI('2015-nyu-stern_casebook_nw.pdf'), h: CIC + ' (PDF)' }] },
{ n: 'Cornell Johnson', p: 'Ithaca, New York', r: 'na', b: [
  { e: '2020-21', t: '20 cases, each rated for maths and analysis.', s: 'h', u: GUIDE('cornell-johnson'), h: HTCI }] },
{ n: 'UCLA Anderson', p: 'Los Angeles', r: 'na', b: [
  { e: '2019-20', t: '20 cases and 12 industry primers.', s: 'h', u: GUIDE('ucla-anderson'), h: HTCI }] },
{ n: 'Texas McCombs', p: 'Austin', r: 'na', b: [
  { e: '2017-18', t: '16 cases in 132 pages.', s: 'h', u: GUIDE('mccombs'), h: HTCI }] },
{ n: 'USC Marshall', p: 'Los Angeles', r: 'na', b: [
  { e: '2022 and 2015', t: 'Stronger on case flow and note-taking than on hard cases.', s: 'h', u: GUIDE('marshall'), h: HTCI }] },
{ n: 'Emory Goizueta', p: 'Atlanta', r: 'na', b: [
  { e: '2006', t: 'Old but huge: about 250 short cases in 666 pages.', s: 'h', u: GUIDE('goizueta'), h: HTCI }] },
{ n: 'Georgetown McDonough', p: 'Washington, DC', r: 'na', b: [
  { e: '2015', t: '34 cases.', s: 'h', u: GUIDE('mcdonough'), h: HTCI }] },
{ n: 'Notre Dame Mendoza', p: 'Notre Dame, Indiana', r: 'na', b: [
  { e: '2022', t: 'Opens only with a Notre Dame login.', s: 'm' },
  { e: '2017-18', t: 'The first edition.', s: 'h', u: LIST, h: HTCI }] },
{ n: 'Indiana Kelley', p: 'Bloomington', r: 'na', b: [
  { e: '2018', t: 'One edition found.', s: 'h', u: GUIDE('kelley'), h: HTCI }] },
{ n: 'Washington Foster', p: 'Seattle', r: 'na', b: [
  { e: '2022', t: '29 cases in 198 pages, for club members only.', s: 'm' }] },
{ n: 'Carnegie Mellon Tepper', p: 'Pittsburgh', r: 'na', b: [
  { e: '2008', t: 'Marked as confidential to the club.', s: 'm' }] },
{ n: 'Toronto Rotman', p: 'Toronto', r: 'na', b: [
  { e: 'MBA edition', t: 'The MBA association gives its book to members.', s: 'm' },
  { e: '2025', t: 'From the Rotman Commerce undergraduate club, with Canadian companies.', s: 'h', u: GUIDE('rotman'), h: HTCI }] },
{ n: 'Western Ivey', p: 'London, Ontario', r: 'na', b: [
  { e: '2005', t: 'Short and old. Newer material is for club members.', s: 'h', u: GUIDE('ivey'), h: HTCI }] },
{ n: 'McGill Desautels', p: 'Montreal', r: 'na', b: [
  { e: '2013-14', t: 'From the McGill Management Consulting Association.', s: 'h', u: CI('mcgill_2013.pdf'), h: CIC + ' (PDF)' }] },
{ n: 'Queen’s Smith', p: 'Kingston, Ontario', r: 'na', b: [
  { e: '2019', t: 'One edition found.', s: 'h', u: LIST, h: HTCI }] },

/* ---------------------------------------------------------------- Europe */
{ n: 'INSEAD', p: 'Fontainebleau and Singapore', r: 'eu', b: [
  { e: '2021', t: '13 cases in about 140 pages, set around the world.', s: 'h', u: GUIDE('insead'), h: HTCI }] },
{ n: 'London Business School', p: 'London', r: 'eu', b: [
  { e: '2013', t: '22 cases written by the firms themselves.', s: 'h', u: GUIDE('london-business-school'), h: HTCI },
  { e: '2009', t: 'An older edition.', s: 'h', u: OLAF('LBS-2008a1.pdf'), h: SO + ' (PDF)' }] },
{ n: 'HEC Paris', p: 'Jouy-en-Josas', r: 'eu', b: [
  { e: '2019', t: '12 cases, nine industry primers and 32 case openings to structure.', s: 'h', u: GUIDE('hec-paris'), h: HTCI }] },
{ n: 'IESE', p: 'Barcelona', r: 'eu', b: [
  { e: '2021', t: '12 cases by students, judged by BCG.', s: 'h', u: GUIDE('iese'), h: HTCI }] },
{ n: 'ESADE', p: 'Barcelona', r: 'eu', b: [
  { e: '2024-25', t: 'The newest of several editions.', s: 'h', u: GUIDE('esade'), h: HTCI },
  { e: '2011', t: 'The first edition, made with BCG.', s: 'h', u: CI('doc_300012940_esade_mba_consulting_club_casebook_2011_2381752.pdf'), h: CIC + ' (PDF)' }] },

/* ---------------------------------------------------------------- Asia-Pacific */
{ n: 'HKUST', p: 'Hong Kong', r: 'ap', b: [
  { e: '2024', t: 'Cases with an Asian focus.', s: 'h', u: LIST, h: HTCI }] },
{ n: 'AGSM, UNSW', p: 'Sydney', r: 'ap', b: [
  { e: '2002', t: 'Very old, useful mainly as history.', s: 'h', u: LIST, h: HTCI }] }
];

// Sites that hold many casebooks in one place.
window.COLLECTIONS = [
  { n: 'Hacking the Case Interview', u: LIST, t: '26 books with no sign-up, and a guide page for most schools.' },
  { n: 'StrategyCase', u: STRAT, t: '47 books, ranked by how close they feel to a real interview.' },
  { n: 'Road to Offer', u: 'https://www.roadtooffer.com/resources/free-consulting-case-books', t: '20 books. Older editions open without an account.' },
  { n: 'CaseBasix', u: 'https://www.casebasix.com/dashboard/case-books', t: 'About 40 books, with a free account.' }
];

// Top schools searched for in December 2026 without finding a public casebook.
window.NOT_FOUND = [
  ['US and Canada', 'Stanford GSB, UNC Kenan-Flagler, WashU Olin, Vanderbilt Owen, Rice Jones, Schulich'],
  ['Europe', 'Oxford Saïd, Cambridge Judge, Imperial, Warwick, IMD, IE, Bocconi, St. Gallen, Mannheim, WHU, Rotterdam, ESSEC, ESCP'],
  ['Asia-Pacific', 'NUS, NTU, CEIBS, HKU, CUHK, Tsinghua, Peking, Melbourne'],
  ['India', 'IIM Kozhikode, IIFT, JBIMS, NMIMS, DMS IIT Delhi']
];
}
