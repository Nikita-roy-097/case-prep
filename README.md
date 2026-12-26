# CaseKraft

A free case interview prep website for MBA students: **https://nikita-roy-123.github.io/case-prep/**

It is plain HTML, CSS and JavaScript: there is nothing to install or build.

What is on it:

- 54 short lessons with quick checks, and a 14-day plan
- 23 written cases you play turn by turn, out loud or by typing. After each of your answers you hear or read a strong one, and every case ends with a scorecard and a recap. The list shows which ones you’ve completed
- live interviews with a new case every time. The interviewer speaks and you answer out loud, or you both type. Once a question is settled, you can ask for a strong answer to it. The cases follow 27 kinds that come up in the casebooks of 38 of the schools listed here, with companies, stories and numbers made up on the spot. On the public site the interviewer is built into the page and needs no AI. In the Claude version, Claude writes the case and plays the interviewer
- drills: maths sprints, 15 guesstimates, 8 structures, 8 charts
- a list of casebooks from 48 business schools, and a finder for 435 cases in 12 Indian casebooks
- “Ask a doubt”, a chat that keeps the whole conversation on screen
- a progress page that works like a game: every session is a match against your own last one of the same kind, skill by skill

## Run it on your computer

Download these files, open a terminal in their folder and run:

```
python -m http.server 8123 --bind 127.0.0.1
```

Then open http://127.0.0.1:8123.

## Files

| File | What it holds |
| --- | --- |
| `index.html` | the page and its fixed parts |
| `style.css` | all styles, light and dark |
| `app.js` | navigation, live interviews, scoring, recaps, saving |
| `gen.js`, `gen-entry-pricing.js`, `gen-growth-deals.js`, `gen-ops-estimates.js` | the case writer: 27 kinds of case, the schools whose books have them, and the made-up companies and numbers |
| `sim.js` | the built-in interviewer: it answers, checks sums, listens for the points that matter, and scores by fixed rules |
| `voice.js` | the interviewer’s voice and the microphone |
| `fair.js` | the checks that keep the interviewer and the scorecard fair |
| `versus.js` | the Progress page: you versus you |
| `views.js` | home page, played cases, drills, casebooks, case finder |
| `chat.js` | “Ask a doubt” |
| `learn.js` | the lessons |
| `mocks.js`, `cues.js` | the written cases, and the questions you answer in them |
| `drills.js` | plan, quick checks, structures, charts, guesstimates, maths |
| `books.js` | the casebook list and its links |
| `cases.js` | the index behind the case finder |
| `og.png`, `favicon.svg` | link preview and browser icon |

## Common changes

- **Add or fix a casebook link:** edit `SCHOOLS` in `books.js`. The comment at the top explains each field.
- **Link to the Claude version:** share the artifact first, then put its address in `CLAUDE_URL` near the top of `app.js`. Until then the public site doesn’t show the link.
- **Add a kind of case:** copy one of the entries in a `gen-…js` file. Give its source schools exactly as they are named in `books.js`, and write the logic in your own words.
- **Move the site to another address:** change the two `og:` addresses in `index.html`.
- **After any change to a script or to the styles:** change the text after `?v=` in `index.html`, for all files at once. Browsers keep old files for a while, and this makes them load the new ones.

## Your voice

You can talk in the live interviews and in the written cases. The voices and the speech recognition are the ones in your browser. In Chrome, Edge and Safari the browser usually sends what you say to its maker’s own speech service to turn it into text. CaseKraft only gets the text, and it keeps no recording. Firefox can read out loud but can’t listen, so you type there. The microphone needs an `https://` address or your own computer (`127.0.0.1`).

## Where the content comes from

The lessons, cases and drills were written for this site, and the companies in them are made up. Where an idea comes from a consulting club’s casebook, the lesson says so. The live cases use the logic of cases in those books, never their text, and the scorecard names the books after the interview. The casebooks belong to the clubs that wrote them. This site links to public copies and doesn’t host any of them, so please don’t add the PDFs to this repository.

CaseKraft is independent. No school or firm named here runs it or has approved it.
