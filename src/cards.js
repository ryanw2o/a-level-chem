(() => {
  const { $, el, shuffle, deck, due, plural } = App, host = $('#fc');
  const home = () => {
    host.textContent = '';
    const all = Object.keys(App.cIndex), d = due(all), known = all.filter(id => (App.S.cards[id]?.b || 0) >= 2).length;
    const run = (ids, title) => { host.textContent = ''; const b = el('div'); host.append(el('h2', {}, title), b); deck(b, ids, { onEnd: home }); };
    host.append(el('div', { class: 'panel' }, el('h2', {}, d.length ? `${plural(d.length, 'card')} due` : 'Nothing due right now'), el('p', {}, d.length ? 'These are ready to review. It works best to do a few every day.' : 'Pick a deck below to learn new cards. They will appear here when it’s time to review them.'), el('p', { class: 'note' }, `You know ${known} of ${all.length} cards.`), d.length ? el('button', { class: 'btn', onclick: () => run(shuffle(d).slice(0, 40), 'Review') }, d.length > 40 ? 'Review 40 cards' : 'Review now') : null));
    DB.secs.forEach(s => {
      const ts = DB.topics.filter(t => t.sec === s.id);
      host.append(el('section', { class: 's-' + s.id }, el('h2', { class: 'sh' }, s.long), el('p', {}, el('button', { class: 'lnk', onclick: () => run(shuffle(ts.flatMap(t => t.c.map(c => c.id))).slice(0, 30), `${s.name}: 30 mixed cards`) }, '30 mixed cards from this section')),
        el('ul', { class: 'rows' }, ...ts.map(t => { const k = t.c.filter(c => (App.S.cards[c.id]?.b || 0) >= 2).length; const bar = el('span', { class: 'r-p', style: `--p:${k / t.c.length}` }); return el('li', {}, el('a', { class: 'row', href: '#' + t.id, style: 'grid-template-columns:1fr 74px', onclick: e => { e.preventDefault(); run(t.c.map(c => c.id), t.t); scrollTo({ top: 0 }); } }, el('span', { class: 'r-t' }, el('strong', {}, t.s), el('span', {}, `${t.c.length} cards, ${k} known`)), bar)); }))));
    });
  };
  home();
})();
