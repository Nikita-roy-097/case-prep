// CaseKraft and your own Claude. The public site has no AI of its own. These links open the visitor's Claude with everything written
// already: a whole interview, a quiz, a doubt, a second look at a scorecard, a coach's note. Nothing is sent until they press send there.
// What is too long for a link is copied, and they paste it. Inside Claude none of this shows, because there the page asks Claude itself.
// app.js calls this once with its helpers.
window.CK_OWN = api => {
'use strict';
const { $, esc, IN_CLAUDE, copyText } = api;
const on = !IN_CLAUDE, CHAT = 'https://claude.ai/new';
// The address of the shared Claude version, from config.js. Visitors make their own copy of it. While it is empty, the site doesn't mention one.
const HOME = on && /^https:\/\/claude\.ai\/\S+$/.test(window.CK_CONFIG?.claude || '') ? window.CK_CONFIG.claude : '';

/* ---- links */
const plain = t => t.replace(/[‘’]/g, "'").replace(/[“”]/g, '"');   // a curly quote takes nine characters in a link
const size = t => encodeURIComponent(plain(t)).length;
const room = () => matchMedia('(pointer: coarse)').matches ? 2000 : 7000;   // on phones, only short links are known to arrive whole
const url = t => t ? `${CHAT}?q=${encodeURIComponent(plain(t))}` : CHAT;
const fit = p => [p.full, p.short].find(t => t && size(t) <= room()) || '';
// Each kind of link and what it asks: { full, short }. short is for when the full text doesn't fit into a link.
const asks = {};
const aim = a => { const p = asks[a.dataset.own](a), t = fit(p); a.href = url(t); return { p, ready: !!t }; };

// Copies in the click itself. A slower way comes too late: the new tab has the focus by then, and the browser says no.
function copyNow(t, by) {
  const a = document.createElement('textarea'), was = document.activeElement; let ok = false;
  a.value = t; a.readOnly = true; a.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;font-size:16px';
  (by?.parentElement || document.body).append(a); a.select(); a.setSelectionRange(0, t.length);
  try { ok = document.execCommand('copy'); } catch { /* the browser said no */ }
  a.remove(); was?.focus?.({ preventScroll: true });
  return ok;
}
const told = (ready, copied, what) => ready
  ? `Claude has opened in a new tab. Press send there to start.${copied ? ` If the box is empty, paste: ${what} is also copied.` : ''}`
  : `Claude has opened in a new tab. Paste there and press send: ${what} is copied.`;
// A press on one of the links. The browser follows the address that is set here.
function go(a) {
  const { p, ready } = aim(a), copied = copyNow(p.full, a), say = a.closest('.ownp')?.querySelector('[data-own-say]');
  if (say && (ready || copied)) say.textContent = told(ready, copied, p.what || 'the prompt');
  if (!ready && !copied) copyText(p.full);
}
const link = (kind, text, cls = 'btn small dark', more = '') => `<a class="${cls}" href="${CHAT}" target="_blank" rel="noopener" data-act="own" data-own="${kind}"${more}>${esc(text)}</a>`;
// Opening the link another way (the middle button, a long press) finds the right address too.
if (on) for (const ev of ['pointerdown', 'focusin']) document.addEventListener(ev, e => { const a = e.target.closest?.('a[data-own]'); if (a) aim(a); }, true);

/* ---- the set-up page */
function box(quiz) {
  const el = $('#own-box'); el.classList.toggle('hide', !on); if (!on) return;
  const k = (quiz ? 'q' : 'i') + (HOME ? 1 : 0); if (el.dataset.k === k) return; el.dataset.k = k;
  el.innerHTML = `<div class="ownp"><h2 tabindex="-1">${quiz ? 'This quiz runs in your own Claude' : 'Or do it with your own Claude'}</h2>
  <p>${quiz ? 'Claude asks you six questions, one at a time. After each, it tells you what was right and what you missed.' : 'Claude plays the interviewer in a chat. It can follow any idea you bring up, and it ends with a scorecard. What you chose above goes with it.'}</p>
  <div class="row">${link('interview', quiz ? 'Open the quiz in Claude' : 'Open this interview in Claude', quiz ? 'btn primary' : 'btn dark')}<button class="btn ghost" type="button" data-act="own-copy" data-own="interview">Copy the prompt</button></div>
  <p class="muted" data-own-say role="status">It opens in a new tab with everything written, ready to send. You need a Claude account. A free one works, within its message limit.</p></div>
  ${HOME ? `<div><h2>Or get all of CaseKraft inside Claude</h2><p>There, Claude writes the cases, speaks with you, marks your answers and answers your doubts, on these same pages.</p>
  <ol><li>Open the Claude version and sign in.</li><li>Choose <b>Duplicate</b> on that page. If you don’t see it, look in the menu next to the page’s name.</li><li>Practise in your copy. It’s private, and it keeps your progress.</li></ol>
  <div class="row"><a class="btn" href="${esc(HOME)}" target="_blank" rel="noopener">Open the Claude version</a></div></div>` : ''}`;
}
function show() { const h = $('#own-box h2'); if (!h?.offsetParent) return false; $('#own-box').scrollIntoView({ block: 'start' }); h.focus({ preventScroll: true }); return true; }

/* ---- doubts */
// The notes of a long page don't fit into a link. This keeps the first line and the lines that share the most words with the question, in their order.
function trim(notes, q, left) {
  if (size(notes) <= left) return notes;
  const words = t => t.toLowerCase().match(/[a-z\d%]{4,}/g) || [], ask = new Set(words(q)), out = new Set([0]);
  const lines = notes.split('\n').flatMap(l => l.length > 320 ? l.match(/.{1,320}(?:\s|$)|.{1,320}/g) : [l]).map(l => l.trim()).filter(Boolean);
  const best = lines.map((l, i) => [i, words(l).filter(w => ask.has(w)).length / Math.sqrt(l.length + 60)]).slice(1).sort((a, b) => b[1] - a[1] || a[0] - b[0]);
  let used = size(lines[0]) + 12; if (used > left) return '';
  for (const [i] of best) { const n = size(lines[i]) + 12; if (used + n > left) continue; used += n; out.add(i); }
  return [...out].sort((a, b) => a - b).map((i, k, a) => (k && a[k - 1] !== i - 1 ? '… ' : '') + lines[i]).join('\n');
}
function doubt(ask, pc) {
  const text = notes => `I’m an MBA student preparing for consulting case interviews. Please answer my doubt in simple words, in under 150 words, with a small example if it helps. I may ask more after that.\n\nMY DOUBT\n${ask}${notes ? `\n\nNOTES FROM THE PAGE I’M READING (${pc.title})\n${notes}` : ''}`;
  return { full: text(pc.text), short: text(pc.text ? trim(pc.text, ask, room() - size(text('')) - size(pc.title) - 90) : ''), what: 'your question' };
}
// Opens Claude with a doubt. Gives back what to tell the student, and the address in case the tab didn't open.
function askDoubt(ask, pc) {
  const p = doubt(ask, pc), t = fit(p), a = document.createElement('a'), copied = copyNow(p.full, $('#ask-form'));
  a.href = url(t); a.target = '_blank'; a.rel = 'noopener'; document.body.append(a); a.click(); a.remove();
  if (!t && !copied) copyText(p.full);
  return { url: a.href, text: `${told(!!t, copied, 'your question').replace(' to start', '')} Ask your follow-ups there too.` };
}

const acts = {
  own(a) { go(a); },
  'own-copy'(b) { copyText(asks[b.dataset.own](b).full, b); }
};
return { on, HOME, asks, link, box, show, doubt, askDoubt, fit, size, acts };
};
