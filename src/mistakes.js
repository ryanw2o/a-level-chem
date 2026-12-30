/* Your mistakes: questions that were wrong, and when each one comes back */
(() => {
  const { $, el, quiz, plural, shuffle, topic, qIndex, misses } = App, host = $('#ex');
  const when = d => { const n = Math.round((new Date(d).setHours(0, 0, 0, 0) - App.day()) / App.DAY); return n <= 0 ? 'Ready now' : n === 1 ? 'Back tomorrow' : 'Back on ' + new Date(d).toLocaleDateString('en-GB', n < 7 ? { weekday: 'long' } : { day: 'numeric', month: 'short' }); };
  const run = ids => { host.textContent = ''; const b = el('div'); host.append(b); quiz(b, ids.map(id => qIndex[id]), { title: 'Your mistakes', onEnd: home }); scrollTo({ top: 0 }); };
  function home() {
    const { due, later } = misses(), all = [...due, ...later]; host.textContent = '';
    if (!all.length) return host.append(el('div', { class: 'panel' }, el('h2', {}, 'Nothing here'), el('p', {}, 'When you drop marks on a question, it’s saved here and comes back three days later. You have to get it right then for it to leave the list.'), el('a', { class: 'btn', href: 'practice.html' }, 'Start a test')));
    host.append(el('div', { class: 'panel' }, el('h2', {}, due.length ? `${plural(due.length, 'question')} ready to try again` : 'Nothing to do today'), el('p', {}, due.length ? 'Get one right and it leaves the list. Get it wrong and it comes back in three days.' : `${plural(later.length, 'question')} will come back in the next few days.`), due.length ? el('button', { class: 'btn', onclick: () => run(shuffle(due).slice(0, 10)) }, due.length > 10 ? 'Try 10 of them' : 'Try again') : ''));
    const by = {}; all.forEach(id => (by[qIndex[id].t] ??= []).push(id));
    DB.topics.filter(t => by[t.id]).forEach(t => host.append(el('section', { class: 's-' + t.sec }, el('h2', { class: 'sh' }, t.t), el('ul', { class: 'mk-l' }, ...by[t.id].sort((a, b) => (App.S.miss[a] || 0) - (App.S.miss[b] || 0)).map(id => el('li', {}, el('div', { html: qIndex[id].q }), el('small', {}, when(App.S.miss[id] || 0))))), el('p', {}, el('a', { href: `t/${t.id}.html` }, 'Open the lesson')))));
  }
  home(); addEventListener('syncchange', () => { if (!$('.q', host)) home(); });
})();
