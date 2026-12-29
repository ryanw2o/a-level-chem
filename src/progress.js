(() => {
  const { $, el, progress } = App, host = $('#pg');
  const draw = msg => {
    host.textContent = '';
    if (msg) host.append(el('p', { role: 'status', class: 'panel' }, msg));
    DB.secs.forEach(s => { const ts = DB.topics.filter(t => t.sec === s.id), av = ts.reduce((a, t) => a + progress(t), 0) / ts.length; host.append(el('section', { class: 's-' + s.id }, el('h2', { class: 'sh' }, `${s.long}: ${Math.round(av * 100)}%`), el('div', { class: 'tw' }, el('table', {}, el('thead', {}, el('tr', {}, ...['Topic', 'Lesson', 'Cards known', 'Marks'].map(h => el('th', { scope: 'col' }, h)))), el('tbody', {}, ...ts.map(t => { const all = t.q.reduce((a, q) => a + q.n, 0), got = t.q.reduce((a, q) => a + (App.S.qs[q.id] || 0) * q.n, 0); return el('tr', {}, el('th', { scope: 'row' }, el('a', { href: `t/${t.id}.html` }, t.s)), el('td', {}, App.S.read[t.id] ? 'Done' : '–'), el('td', {}, `${t.c.filter(c => (App.S.cards[c.id]?.b || 0) >= 2).length} / ${t.c.length}`), el('td', {}, `${Math.round(got)} / ${all}`)); })))))); });
    const f = el('input', { type: 'file', accept: '.json', hidden: true, onchange: async () => { try { const o = JSON.parse(await f.files[0].text()); if (o?.app !== 'titre' || typeof o.data !== 'object') throw 0; App.load(o.data); draw('Your backup has been restored.'); } catch { draw('That file isn’t a backup from this site. Nothing was changed.'); } } });
    host.append(el('h2', {}, 'Move or reset your progress'), el('div', { class: 'acts' }, el('button', { class: 'btn', onclick: () => { const a = el('a', { href: URL.createObjectURL(new Blob([JSON.stringify({ app: 'titre', data: App.S })], { type: 'application/json' })), download: 'chemistry-progress.json' }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); } }, 'Save a backup file'), el('button', { class: 'btn quiet', onclick: () => f.click() }, 'Open a backup file'), el('button', { class: 'btn quiet', onclick: e => { const b = e.currentTarget; if (b.dataset.sure) { App.reset(); draw('Your progress has been deleted.'); } else { b.dataset.sure = 1; b.textContent = 'Press again to delete everything'; } } }, 'Delete my progress')), f);
  };
  draw();
})();
