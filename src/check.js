/* Starting check for students who took Combined Science */
(() => {
  const { $, el, shuffle, quiz, topic } = App, host = $('#diag');
  const start = () => {
    const ts = DB.topics.filter(t => t.sec === 'bridge');
    const qs = ts.flatMap(t => shuffle(t.q.filter(q => q.k === 'm')).slice(0, 2));
    const before = { ...App.S.qs };
    quiz(host, qs, { title: '', record: true, again: start, onEnd: null });
    const mo = new MutationObserver(() => {
      if (!$('.score', host)) return; mo.disconnect();
      const by = ts.map(t => ({ t, s: qs.filter(q => q.t === t.id).reduce((s, q) => s + (App.S.qs[q.id] || 0), 0) }));
      const list = x => el('ul', {}, ...x.map(({ t }) => el('li', {}, el('a', { href: `t/${t.id}.html` }, t.t))));
      const go = by.filter(b => b.s === 0), half = by.filter(b => b.s === 1), ok = by.filter(b => b.s === 2);
      [...host.querySelectorAll('h2,.tw')].slice(1).forEach(e => e.remove());
      if (go.length) host.append(el('h3', {}, 'Read these first'), list(go));
      if (half.length) host.append(el('h3', {}, 'Skim these'), list(half));
      if (ok.length) host.append(el('h3', {}, 'You can probably skip these'), list(ok));
      host.append(el('p', { class: 'note' }, 'Two questions can’t test a whole lesson, so look through the headings before you skip one.'));
    });
    mo.observe(host, { childList: true });
  };
  $('#diag-go').onclick = start;
})();
