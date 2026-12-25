# CaseKraft

A free case interview prep website for MBA students: **https://nikita-roy-123.github.io/case-prep/**

It is plain HTML, CSS and JavaScript: there is nothing to install or build.

What is on it:

- 54 short lessons with quick checks, and a 14-day plan
- 23 written cases you play turn by turn, each ending with a scorecard and a recap
- live mock interviews with Claude (in the Claude version), or a prompt to paste into any AI chat (everywhere else)
- drills: maths sprints, 15 guesstimates, 8 structures, 8 charts
- a list of casebooks from 48 business schools, and a finder for 435 cases in 12 Indian casebooks
- “Ask a doubt”, a chat that keeps the whole conversation on screen
- a progress page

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
| `app.js` | navigation, live interviews, scoring, recaps, progress, saving |
| `fair.js` | the checks that keep the interviewer and the scorecard fair |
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
- **Move the site to another address:** change the two `og:` addresses in `index.html`.

## Where the content comes from

The lessons, cases and drills were written for this site, and the companies in them are made up. Where an idea comes from a consulting club’s casebook, the lesson says so. The casebooks belong to the clubs that wrote them. This site links to public copies and doesn’t host any of them, so please don’t add the PDFs to this repository.

CaseKraft is independent. No school or firm named here runs it or has approved it.
