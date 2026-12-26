// CaseKraft: voice. The interviewer reads its lines out loud, and you answer by talking.
// In Claude it uses Claude's voice and dictation. Everywhere else it uses the voice and the speech recognition built into your browser.
// CaseKraft never records you: it only gets the text. In Chrome, Edge and Safari, the browser's own speech service turns your voice into that text.
window.CK_VOICE = (() => {
'use strict';
const wait = ms => new Promise(r => setTimeout(r, ms));
const fail = code => Object.assign(new Error(code), { code });

/* ------------------------------ how a line sounds ------------------------------ */
const MONEY = { '₹': ['rupee', 'rupees'], $: ['dollar', 'dollars'], US$: ['dollar', 'dollars'], C$: ['Canadian dollar', 'Canadian dollars'], S$: ['Singapore dollar', 'Singapore dollars'], HK$: ['Hong Kong dollar', 'Hong Kong dollars'], A$: ['Australian dollar', 'Australian dollars'], '£': ['pound', 'pounds'], '€': ['euro', 'euros'] };
const LONG = { cr: 'crore', bn: 'billion', mn: 'million', m: 'million', k: 'thousand', b: 'billion' };
const isRow = l => /\|/.test(l) || /\t/.test(l) || /^\s*[-=+_]{4,}\s*$/.test(l) || (/\S\s{3,}\S/.test(l) && /\d/.test(l));
// Money, signs and symbols in words. Tables are not read out: they are on the screen.
function spoken(text) {
  const out = []; let told = false;
  for (const l of String(text).split('\n')) if (isRow(l)) { if (!told) out.push('The numbers are on your screen.'); told = true; } else out.push(l);
  return out.join('\n')
    .replace(/[*#`_]/g, '').replace(/(\d),(?=\d)/g, '$1')
    .replace(/([−-]\s?)?(US\$|C\$|S\$|HK\$|A\$|[₹$£€])\s?(\d+(?:\.\d+)?)(?:\s?(crore|lakh|million|billion|trillion|thousand|cr|bn|mn|k|m|b)\b)?/gi, (all, neg, c, n, big) => {
      const [one, many] = MONEY[c.toUpperCase()] || MONEY[c] || ['', ''], w = big ? LONG[big.toLowerCase()] || big.toLowerCase() : '';
      const sum = !w && /^\d+\.\d\d$/.test(n) ? `${n.split('.')[0]} ${n.startsWith('1.') ? one : many} ${+n.split('.')[1] || ''}` : `${n}${w ? ' ' + w : ''} ${n === '1' && !w ? one : many}`;
      return (neg ? 'minus ' : '') + sum.trim();
    })
    .replace(/(\d)\s?%/g, '$1 percent').replace(/(\d)\s?x\b(?!\s?\d)/g, '$1 times')
    .replace(/(^|[\s(])[−-](?=\d)/g, '$1minus ').replace(/(\d)\s?[–-]\s?(?=\d)/g, '$1 to ')
    .replace(/\s?×\s?/g, ' times ').replace(/\s?÷\s?/g, ' divided by ').replace(/\s−\s/g, ' minus ').replace(/\s?≈\s?/g, ' about ').replace(/\s=\s/g, ' equals ').replace(/\s\+\s/g, ' plus ').replace(/\s?→\s?/g, ' to ')
    .replace(/\bM&A\b/g, 'M and A').replace(/\bP&L\b/g, 'P and L').replace(/\s&\s/g, ' and ').replace(/\be\.g\./gi, 'for example').replace(/\bi\.e\./gi, 'that is').replace(/\bvs\.?(?=\s)/gi, 'versus').replace(/\bn\/a\b/gi, 'not available')
    .replace(/[“”"]/g, '').replace(/\s?[–—]\s/g, ', ').replace(/[()[\]]/g, ', ').replace(/ ,/g, ',').replace(/,{2,}/g, ',').replace(/,([.?!])/g, '$1').replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim();
}
// Whole sentences where possible, in pieces a voice can take.
function pieces(text, max) {
  const out = [];
  for (let s of text.split(/(?<=[.!?:])\s+|\n+/).map(x => x.trim()).filter(Boolean)) {
    while (s.length > max) { let i = s.lastIndexOf(', ', max); if (i < max * .4) i = s.lastIndexOf(' ', max); if (i < 1) i = max; out.push(s.slice(0, i + 1).trim()); s = s.slice(i + 1).trim(); }
    if (out.length && max > 400 && out[out.length - 1].length + s.length < max) out[out.length - 1] += ' ' + s; else if (s) out.push(s);
  }
  return out;
}

/* ------------------------------ the browser's own voice ------------------------------ */
const REGION = { IN: 'India', GB: 'Britain', US: 'America', AU: 'Australia', CA: 'Canada', IE: 'Ireland', NZ: 'New Zealand', ZA: 'South Africa', SG: 'Singapore', HK: 'Hong Kong', KE: 'Kenya', NG: 'Nigeria', PH: 'the Philippines', TZ: 'Tanzania' };
const ODD = /desktop|espeak|compact|eloquence|albert|bad news|bahh|bells|boing|bubbles|cellos|\bfred\b|good news|jester|junior|kathy|organ|ralph|superstar|trinoids|whisper|wobble|zarvox|grandma|grandpa|\bflo\b|eddy|\breed\b|rocko|sandy|shelley/i;
const home = () => { let z = ''; try { z = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch { /* unknown */ } return /Kolkata|Calcutta/.test(z) ? 'en-IN' : /^en-/i.test(navigator.language || '') ? navigator.language : 'en-IN'; };
function browserMouth() {
  const syn = window.speechSynthesis, U = window.SpeechSynthesisUtterance; if (!syn || !U) return null;
  let all = [], turn = 0; const alive = new Set();   // a voice can fall silent halfway if nothing holds on to its line
  const load = () => { try { all = syn.getVoices() || []; } catch { all = []; } };
  const region = v => (v.lang || '').replace('_', '-').split('-')[1]?.toUpperCase() || '';
  const rank = v => { const r = region(v); return ({ IN: 40, GB: 30, US: 26, AU: 22, IE: 20 }[r] || 10) + (/natural|neural|premium|enhanced|siri/i.test(v.name) ? 50 : 0) + (/google/i.test(v.name) ? 25 : 0) - (ODD.test(v.name) ? 60 : 0) + (r && home().endsWith(r) ? 6 : 0); };
  const english = () => all.filter(v => /^en\b/i.test(v.lang || '')).sort((a, b) => rank(b) - rank(a));
  const M = {
    kind: 'browser', onVoices: null,
    list: () => english().slice(0, 14).map(v => ({ id: v.voiceURI, name: v.name.replace(/^(?:Microsoft|Google) /, '').replace(/ Online| \(Natural\)| - English.*$| \(English.*\)$/g, '').trim() + (REGION[region(v)] ? ', ' + REGION[region(v)] : '') })),
    // A second voice for the strong answers, so that you can hear who is talking. With only one voice here, it gets a lower pitch.
    other(id) {
      const l = english(), me = l.find(v => v.voiceURI === id) || l[0], rest = l.filter(v => v !== me && !ODD.test(v.name)), o = rest.find(v => region(v) === region(me)) || rest[0];
      return o ? { voice: o.voiceURI } : { pitch: .75 };
    },
    // Phones let a page speak only once it has made a sound during a tap. This is that sound, and it is silent.
    unlock() { try { const u = new U(' '); u.volume = 0; syn.speak(u); } catch { /* it will say so when it speaks */ } },
    async speak(text, { voice, rate = 1, pitch = 1 } = {}) {
      const my = ++turn; if (syn.speaking || syn.pending) { syn.cancel(); await wait(90); }
      for (let i = 0; !all.length && i < 12; i++) { load(); if (!all.length) await wait(120); }
      const list = english(), v = all.find(x => x.voiceURI === voice) || list[0] || null;
      for (const p of pieces(spoken(text), 180)) { if (my !== turn) return 'stopped'; if (await line(p, v, rate, pitch) === 'stopped') return 'stopped'; }
      return my === turn ? 'done' : 'stopped';
    },
    stop() { turn++; try { syn.cancel(); } catch { /* nothing to stop */ } }
  };
  function line(t, v, rate, pitch) {
    return new Promise((res, rej) => {
      const u = new U(t); alive.add(u); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = home(); u.rate = rate; u.pitch = pitch;
      let w = 0; const end = (f, x) => { clearTimeout(w); alive.delete(u); u.onstart = u.onend = u.onerror = null; f(x); };
      // Some voices never start, or never say that they have finished. Don't wait for those.
      w = setTimeout(() => { syn.cancel(); end(rej, fail('unavailable')); }, 6000);
      u.onstart = () => { clearTimeout(w); w = setTimeout(() => { syn.cancel(); end(res, 'done'); }, 5000 + t.length * 170 / rate); };
      u.onend = () => end(res, 'done');
      u.onerror = e => /interrupted|cancell?ed/.test(e.error) ? end(res, 'stopped') : end(rej, fail(e.error === 'not-allowed' ? 'no_gesture' : 'unavailable'));
      try { syn.resume(); syn.speak(u); } catch { end(rej, fail('unavailable')); }
    });
  }
  load(); try { syn.addEventListener('voiceschanged', () => { load(); M.onVoices?.(); }); } catch { /* old browser: the list loads on the first line */ }
  addEventListener('pagehide', () => M.stop());
  return M;
}

/* ------------------------------ Claude's voice ------------------------------ */
async function claudeMouth(claude) {
  let t = null; try { t = await claude.use('tts'); } catch { t = null; }
  if (!t) return null;
  return {
    kind: 'claude', onVoices: null, unlock() {},
    list: () => [['buttery', 'Warm'], ['airy', 'Light'], ['glassy', 'Clear'], ['rounded', 'Full']].map(([id, name]) => ({ id, name })),
    other: id => ({ voice: id === 'glassy' ? 'buttery' : 'glassy' }),
    async speak(text, { voice, rate = 1 } = {}) {
      const parts = pieces(spoken(text), 1900); if (!parts.length) return 'done';
      try { await t.speak(parts.length > 1 ? parts.map(x => ({ text: x })) : parts[0], { voice: voice || 'buttery', rate, language: 'en' }); return 'done'; }
      catch (e) { if (e?.code === 'stopped') return 'stopped'; throw e; }
    },
    stop() { try { t.stop(); } catch { /* nothing to stop */ } }
  };
}

/* ------------------------------ the browser's speech recognition ------------------------------ */
// It looks just like Claude's dictation from the outside (start, stop, onPartial, onFinal, onState), so every microphone button works with either.
function browserEar() {
  const R = window.SpeechRecognition || window.webkitSpeechRecognition; if (!R) return null;
  const android = /Android/i.test(navigator.userAgent), subs = { partial: [], final: [], state: [] }, emit = (k, x) => { for (const f of subs[k]) f(x); };
  let rec = null, want = false, live = false, tail = '', why = '', quick = 0, began = 0, ended = null;
  const CODE = { 'not-allowed': 'not_granted', 'service-not-allowed': 'not_granted', 'audio-capture': 'no_mic', network: 'offline', 'language-not-supported': 'language' };
  const E = {
    kind: 'browser', lang: '',
    onPartial(f) { subs.partial.push(f); }, onFinal(f) { subs.final.push(f); }, onState(f) { subs.state.push(f); },
    start({ language } = {}) {
      if (live) return Promise.resolve();
      want = live = true; why = ''; tail = ''; quick = 0;
      return new Promise((res, rej) => { let open = false; listen(language || E.lang || home(), () => { if (!open) { open = true; emit('state', { state: 'listening' }); res(); } }, code => { if (!open) rej(fail(code)); }); });
    },
    stop() {
      if (!live) return Promise.resolve();
      want = false;
      return new Promise(res => { const t = setTimeout(() => { over(); res(); }, 3000); ended = () => { clearTimeout(t); res(); }; try { rec.stop(); } catch { over(); } });
    }
  };
  function over() {
    if (!live) return;
    if (tail) { const t = tail; tail = ''; emit('final', { text: t }); }   // words it was still working out
    live = want = false; emit('state', { state: 'idle', ...(why ? { reason: why } : {}) });
    const f = ended; ended = null; f?.();
  }
  function listen(lang, opened, refused) {
    const me = rec = new R(); let lastFinal = -1;
    me.lang = lang; me.interimResults = true; me.continuous = !android; me.maxAlternatives = 1;
    me.onstart = () => { if (me === rec) opened(); };
    me.onresult = e => {
      if (me !== rec || !live) return; let mid = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i], t = (r[0]?.transcript || '').trim(); if (!t || i <= lastFinal) continue;
        // Android reports the same words several times as final, with no confidence, before the real result.
        if (r.isFinal && !(android && r[0].confidence === 0)) { lastFinal = i; tail = ''; emit('final', { text: t }); } else mid += (mid ? ' ' : '') + t;
      }
      if (mid) { tail = mid; emit('partial', { text: mid }); }
    };
    me.onerror = e => { if (me === rec && CODE[e.error]) { why = CODE[e.error]; want = false; refused(why); } };
    me.onend = () => {
      if (me !== rec || !live) return;
      // It stops by itself after a pause. Go on listening until you say you're done.
      if (want) { quick = Date.now() - began < 700 ? quick + 1 : 0; if (quick < 8) { if (tail) { const t = tail; tail = ''; emit('final', { text: t }); } setTimeout(() => { if (want && live && me === rec) try { listen(lang, opened, refused); } catch { why = 'unavailable'; over(); } }, 120); return; } why = 'unavailable'; refused(why); }
      over();
    };
    began = Date.now();
    try { me.start(); } catch { why = 'unavailable'; refused(why); over(); }
  }
  return E;
}
return { spoken, pieces, browserMouth, claudeMouth, browserEar, home };
})();
