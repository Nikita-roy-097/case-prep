// Gets the texts of the written cases. mocks.js has the list; what is said in a case, its tables and your questions sit in the play-….js files,
// one for each type of case. They come a moment after the page, or at once when you open a case. Each of them calls CK_PLAY(cases, cues).
// CUES: what to do at each of the candidate’s turns, in order: [skill, instruction, check?].
(() => {
'use strict';
const stamp = (document.currentScript?.src || '').split('?')[1], list = window.MOCKS || [], by = new Map(list.map(m => [m.id, m])), asked = new Map();
window.CUES = {};
window.CK_PLAY = (cases, cues) => { for (const c of cases) if (by.has(c.id)) Object.assign(by.get(c.id), c); Object.assign(window.CUES, cues); };
// Asking twice gets you the same file. If it doesn’t come, for example without a connection, you can ask again.
window.CK_TEXT = topic => {
  if (!asked.has(topic)) asked.set(topic, new Promise((ok, no) => {
    const s = document.createElement('script'), lost = () => { s.remove(); asked.delete(topic); no(new Error('The cases of this type did not load: ' + topic)); };
    s.src = 'play-' + topic + '.js' + (stamp ? '?' + stamp : '');
    s.onerror = lost; s.onload = () => list.some(m => m.topic === topic && !m.flow) ? lost() : ok();
    document.head.append(s);
  }));
  return asked.get(topic);
};
})();
