(() => {
  const { $, $$, el, shuffle, quiz, plural } = App, host = $('#pr');
  const M = App.MATHS, PAPERS = M ? {
    1: { n: 'Paper 1', d: 'Pure maths, from any topic.', full: [100, 120], short: [33, 40] },
    2: { n: 'Paper 2', d: 'Pure maths again. The real Papers 1 and 2 share the same topics.', full: [100, 120], short: [33, 40] },
    3: { n: 'Paper 3', d: 'Half statistics, then half mechanics.', full: [100, 120], short: [34, 40] },
  } : {
    1: { n: 'Paper 1', d: 'Physical (not kinetics or rate equations), inorganic and practical skills.', full: [105, 120], short: [35, 40] },
    2: { n: 'Paper 2', d: 'Organic, amount of substance, bonding, energetics, kinetics, equilibria, rate equations and practical skills.', full: [105, 120], short: [35, 40] },
    3: { n: 'Paper 3', d: 'Everything. The full version has 60 marks of longer questions and then 30 multiple choice.', full: [90, 120], short: [30, 40] },
  };
  const sum = q => q.reduce((s, x) => s + x.n, 0);
  // Fill to an exact number of marks, spreading questions over as many topics as possible.
  function fill(pool, marks) {
    const by = {}; shuffle(pool).forEach(q => (by[q.t] ??= []).push(q));
    let out = [], left = marks;
    for (let round = 0; round < 40 && left > 0; round++) for (const t of shuffle(Object.keys(by))) { const k = by[t].findIndex(q => q.n <= left); if (k >= 0) { const [q] = by[t].splice(k, 1); out.push(q); left -= q.n; } if (!left) break; }
    return out;
  }
  const order = qs => { const o = DB.topics.map(t => t.id); return qs.sort((a, b) => o.indexOf(a.t) - o.indexOf(b.t) || a.n - b.n); };
  function paper(n, size, y1) {
    const pool = DB.topics.filter(t => t.p.includes(String(n)) && (!y1 || t.y === 'Year 1')).flatMap(t => t.q), [marks, mins] = PAPERS[n][size];
    let qs;
    if (M) { const long = pool.filter(q => q.k !== 'm'), of = s => long.filter(q => App.topic(q.t).sec === s); qs = n === 3 ? [...order(fill(of('stats'), marks / 2)), ...order(fill(of('mech'), marks / 2))] : fill(long, marks).sort((a, b) => a.n - b.n); return [qs, mins * sum(qs) / marks]; }
    if (n === 3) { const m = Math.round(marks / 3); const long = order(fill(pool.filter(q => q.k !== 'm'), marks - m)); qs = [...long, ...shuffle(fill(pool.filter(q => q.k === 'm'), m))]; }
    else { const long = fill(pool.filter(q => q.k !== 'm'), Math.round(marks * .8)); qs = order([...long, ...fill(pool.filter(q => q.k === 'm'), marks - sum(long))]); }
    return [qs, mins * sum(qs) / marks];
  }
  const start = (mk, title, opt) => { const run = () => { const [qs, mins] = mk(); host.textContent = ''; const b = el('div'); host.append(b); quiz(b, qs, { title, mins, ...opt, again: run, onEnd: home }); scrollTo({ top: 0 }); }; run(); };
  const leave = e => { if (host.querySelector('.clock')) e.preventDefault(); }; addEventListener('beforeunload', leave);
  function home() {
    host.textContent = '';
    const y1 = el('input', { type: 'checkbox', id: 'y1' });
    const intro = (n, size) => { const [m, t] = PAPERS[n][size]; host.textContent = ''; const only = y1.checked; host.append(el('div', { class: 'panel' }, el('h2', {}, `${PAPERS[n].n} style, ${size === 'full' ? 'full length' : 'short'}`), el('ul', {}, el('li', {}, `About ${m} marks in ${t} minutes. The real paper gives you the same time for each mark.`), el('li', {}, M ? 'You’ll need a calculator, the formula booklet and some paper.' : 'You’ll need a calculator, a Periodic Table and some paper.'), el('li', {}, 'You can move between questions. The test ends when the time runs out.'), el('li', {}, 'At the end you mark your written answers against the mark scheme.')), el('div', { class: 'acts' }, el('button', { class: 'btn', onclick: () => start(() => paper(n, size, only), `${PAPERS[n].n} style${only ? ', Year 1' : ''}`, { mode: 'exam' }) }, 'Start the clock'), el('button', { class: 'btn quiet', onclick: home }, 'Back')))); };
    host.append(App.pastPapers(), el('h2', {}, 'Timed practice papers'), el('p', {}, 'These are put together from this site’s own questions, so you get a different one each time.'), el('div', { class: 'inl' }, el('label', {}, y1, 'Only use Year 1 topics')),
      el('ul', { class: 'papers' }, ...[1, 2, 3].map(n => el('li', {}, el('div', {}, el('strong', {}, PAPERS[n].n + ' style'), el('p', {}, PAPERS[n].d)), el('div', { class: 'bs' }, el('button', { class: 'btn', onclick: () => intro(n, 'short') }, 'Short, 40 min'), el('button', { class: 'btn quiet', onclick: () => intro(n, 'full') }, 'Full, 2 hours'))))));
    const wrong = Object.entries(App.S.qs).filter(([id, s]) => s < 1 && App.qIndex[id]).map(([id]) => App.qIndex[id]);
    host.append(el('h2', {}, 'Questions you got wrong'), wrong.length ? el('p', {}, `You haven’t got full marks yet on ${plural(wrong.length, 'question')}. `, el('button', { class: 'btn', onclick: () => start(() => [shuffle(wrong).slice(0, 15), 0], 'Questions you got wrong', {}) }, wrong.length > 15 ? 'Try 15 of them again' : 'Try again')) : el('p', {}, 'When you drop marks on a question, it’s saved here so you can try it again.'));
    /* builder */
    const box = el('div', { class: 'pick' }), kinds = [['m', 'Multiple choice'], ['n', M ? 'Numbers and algebra' : 'Calculations'], ['w', M ? 'Show that, prove and explain' : 'Written answers']];
    DB.secs.forEach((s, i) => { const ts = DB.topics.filter(t => t.sec === s.id); const cks = ts.map(t => el('label', {}, el('input', { type: 'checkbox', value: t.id, onchange: upd }), t.s)); box.append(el('details', { open: i === 1 }, el('summary', {}, s.long), el('button', { class: 'lnk', onclick: () => { const b = cks.map(c => c.firstChild), v = !b.every(x => x.checked); b.forEach(x => x.checked = v); upd(); } }, 'Select or clear all'), el('div', { class: 'ck' }, ...cks))); });
    const ks = el('fieldset', { class: 'inl' }, el('legend', {}, 'Question types'), ...kinds.map(([v, l]) => { const c = el('input', { type: 'checkbox', value: v, onchange: upd }); c.checked = true; return el('label', {}, c, l); }));
    const len = el('select', { id: 'len', onchange: upd }, ...[10, 20, 30, 50].map(n => el('option', { value: n }, `${n} marks`))); len.value = 20;
    const md = el('select', { id: 'md' }, el('option', { value: 'learn' }, 'Mark each question as I go'), el('option', { value: 'exam' }, 'Timed, marked at the end'));
    const info = el('p', { class: 'note', 'aria-live': 'polite' }), go = el('button', { class: 'btn', onclick: () => { const p = pool(), m = +len.value, ex = md.value === 'exam'; start(() => { const qs = order(fill(p, m)); return [qs, ex ? Math.ceil(sum(qs) * 120 / (M ? 100 : 105)) : 0]; }, 'Your own test', { mode: md.value }); } }, 'Start test');
    const pool = () => { const t = $$('input:checked', box).map(x => x.value), k = $$('input:checked', ks).map(x => x.value); return DB.topics.filter(x => t.includes(x.id)).flatMap(x => x.q).filter(q => k.includes(q.k === 'e' ? 'n' : q.k)); };
    function upd() { const p = pool(), m = sum(p); go.disabled = !p.length; info.textContent = !p.length ? 'Choose at least one topic and one question type.' : m < +len.value ? `Only ${plural(m, 'mark')} match, so the test will be shorter. Add topics to make it longer.` : `${plural(p.length, 'question')} to choose from.`; }
    host.append(el('h2', {}, 'Build your own test'), box, ks, el('div', { class: 'inl' }, el('div', {}, el('label', { class: 'fl', for: 'len' }, 'Length'), len), el('div', {}, el('label', { class: 'fl', for: 'md' }, 'Marking'), md)), info, go); upd();
    const ts = App.S.tests.filter(t => (t.u === 'm') === M); if (ts.length) host.append(el('h2', {}, 'Recent scores'), el('div', { class: 'tw' }, el('table', {}, el('tbody', {}, ...ts.slice(0, 10).map(t => el('tr', {}, el('th', { scope: 'row' }, t.t), el('td', {}, `${t.s} / ${t.n}`), el('td', {}, new Date(t.d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }))))))));
  }
  App._fill = fill; App._paper = paper; App.home = home; home();
})();
