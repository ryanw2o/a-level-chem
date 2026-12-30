/* Today's plan. Exam dates are S.set['exam-c1'] and so on (c chemistry, m maths). The list is made once a day and kept in S.set['plan-c']. */
(() => {
  const { $, el, plural, conf, misses, day, DAY } = App, host = $('#ex'), sub = App.MATHS ? 'm' : 'c', S = () => App.S, set = (k, v) => { v === '' || v == null ? delete S().set[k] : S().set[k] = v; App.save(); };
  const PAPERS = { c: ['Paper 1', 'Paper 2', 'Paper 3'], m: ['Paper 1', 'Paper 2', 'Paper 3'] }, SUB = { c: 'Chemistry', m: 'Maths' };
  const iso = d => { const x = new Date(d); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; }, at = s => { const [y, m, d] = s.split('-'); return +new Date(y, m - 1, d); }, until = s => Math.round((at(s) - day()) / DAY);
  const today = iso(day()), T = id => App.topic(id), mins = () => S().set.mins || 30, scope = () => S().set['yr-' + sub] || '1';
  const inScope = t => scope() === '2' || t.sec === 'bridge' || t.sec === 'gcse' || t.y === 'Year 1';
  const dates = s => PAPERS[s].map((p, i) => ({ s, p, d: S().set[`exam-${s}${i + 1}`] })).filter(x => x.d);

  // Reviews first, then weak topics and new lessons in turn, until the time is used up
  function make() {
    const items = []; let left = mins(); const add = (o, m) => { items.push(o); left -= m; };
    const cards = App.due(Object.keys(App.cIndex)).length, ms = misses().due.length;
    if (cards) { const n = Math.min(cards, Math.max(10, Math.round(mins() / 3 * 6))); add({ k: 'cards', n }, Math.ceil(n / 6)); }
    if (ms) { const n = Math.min(ms, Math.max(3, Math.round(mins() / 8))); add({ k: 'miss', n }, n * 2); }
    const ts = DB.topics.filter(inScope), weak = ts.filter(t => [1, 2].includes(conf(t).c)).sort((a, b) => conf(a).p - conf(b).p), half = ts.filter(t => S().read[t.id] && conf(t).c === 0), fresh = ts.filter(t => !S().read[t.id] && conf(t).c === 0), ok = ts.filter(t => conf(t).c === 3).sort((a, b) => conf(a).p - conf(b).p);
    const A = [...weak, ...half], B = [...fresh]; let turn = 0;
    while (items.length < 6 && (left >= 8 || !items.length) && (A.length || B.length)) { const useA = A.length && (turn++ % 2 === 0 || !B.length); if (useA) { const t = A.shift(); add({ k: 'quiz', t: t.id }, 10); } else if (B.length) { if (left < 12 && items.length) break; add({ k: 'learn', t: B.shift().id }, 15); } }
    if (!items.length || (left >= 10 && !A.length && !B.length)) { if (ok[0]) add({ k: 'quiz', t: ok[0].id }, 10); add({ k: 'test' }, 15); }
    return { d: today, i: items, x: [] };
  }
  const plan = () => { let p = S().set['plan-' + sub]; if (p?.d !== today || p.i.some(i => i.t && !T(i.t))) { p = make(); set('plan-' + sub, p); } return p; };
  // Ticks itself off when the work has been done today
  const fresh = (part, ids) => ids.filter(id => (S().m[part + ':' + id] || 0) >= day()).length;
  const done = (i, n, p) => p.x.includes(n) || (i.k === 'cards' ? !App.due(Object.keys(App.cIndex)).length || fresh('cards', Object.keys(App.cIndex)) >= i.n : i.k === 'miss' ? !misses().due.length : i.k === 'learn' ? !!S().read[i.t] : i.k === 'quiz' ? fresh('qs', T(i.t).q.map(q => q.id)) >= Math.min(5, T(i.t).q.length) : false);
  const text = i => ({ cards: () => [`Review ${plural(i.n, 'flashcard')}`, 'flashcards.html', 'You’re about to forget these.'], miss: () => [`Try ${plural(i.n, 'question')} you got wrong`, 'mistakes.html', 'They’ve come back after a few days.'], learn: () => [`Learn: ${T(i.t).t}`, `t/${i.t}.html`, 'Read the lesson, then mark it as done at the bottom.'], quiz: () => { const c = conf(T(i.t)); return [`Practise: ${T(i.t).t}`, `t/${i.t}.html#quiz`, c.c ? `You’re on ${Math.round(c.p * 100)}% here. Do five questions.` : 'You’ve read this one. Do five questions.']; }, test: () => ['Do a short test on mixed topics', 'practice.html', 'Nothing is weak or new, so keep it all fresh.'] })[i.k]();
  function draw() {
    const p = plan(), n = p.i.filter((i, k) => done(i, k, p)).length; host.textContent = '';
    const ex = ['c', 'm'].flatMap(dates).filter(x => until(x.d) >= 0).sort((a, b) => a.d < b.d ? -1 : 1);
    if (ex.length) host.append(el('ul', { class: 'cd' }, ...ex.map(x => { const n = until(x.d); return el('li', { class: x.s === sub ? 'me' : '' }, el('strong', {}, n ? String(n) : 'Today'), el('span', {}, n ? (n === 1 ? 'day' : 'days') : ''), el('b', {}, `${SUB[x.s]} ${x.p}`), el('small', {}, new Date(at(x.d)).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long' }))); })));
    host.append(el('section', { class: 'panel' }, el('h2', {}, n === p.i.length ? 'All done for today' : `${SUB[sub]} for today`), el('ul', { class: 'td' }, ...p.i.map((i, k) => { const [t, u, w] = text(i), d = done(i, k, p), c = el('input', { type: 'checkbox', 'aria-label': 'Done: ' + t, onchange: () => { p.x = c.checked ? [...p.x, k] : p.x.filter(y => y !== k); set('plan-' + sub, { ...p }); draw(); } }); c.checked = d; if (d && !p.x.includes(k)) c.disabled = true; return el('li', { class: d ? 'dn' : '' }, c, el('div', {}, el('a', { href: u }, t), el('span', {}, w))); })), el('div', { class: 'acts' }, el('button', { class: 'btn quiet', onclick: () => { set('plan-' + sub, make()); draw(); } }, n === p.i.length ? 'Give me some more' : 'Make a new list'))));
    const mine = dates(sub).filter(x => until(x.d) > 0).sort((a, b) => a.d < b.d ? -1 : 1)[0], ts = DB.topics.filter(inScope), todo = ts.filter(t => !S().read[t.id]).length;
    if (mine) { const w = Math.max(1, Math.floor(until(mine.d) / 7) - 3); host.append(el('p', {}, todo ? `You have ${plural(todo, 'lesson')} left to read${scope() === '1' ? ' in Year 1' : ''}. ${Math.ceil(todo / w) === 1 ? 'One a week' : `About ${Math.ceil(todo / w)} a week`} would finish them ${until(mine.d) > 35 ? 'three weeks before your first exam, which leaves time for past papers' : 'in time'}.` : 'You’ve read every lesson. Spend the rest of the time on questions and past papers.')); }
    const inp = (s, i) => { const k = `exam-${s}${i + 1}`, f = el('input', { type: 'date', value: S().set[k] || '', onchange: () => { set(k, f.value); draw(); } }); return el('label', { class: 'fld' }, el('span', {}, PAPERS[s][i]), f); };
    const pick = (label, v, o, on) => { const e = el('select', { onchange: () => { on(e.value); set('plan-' + sub, make()); draw(); } }, ...o.map(([k, t]) => el('option', { value: k }, t))); e.value = v; return el('label', { class: 'fld' }, el('span', {}, label), e); };
    host.append(el('h2', { class: 'sh' }, 'Your plan'), el('div', { class: 'flds' }, pick(`Time for ${SUB[sub].toLowerCase()} each day`, String(mins()), [['15', '15 minutes'], ['30', '30 minutes'], ['45', '45 minutes'], ['60', '1 hour']], v => set('mins', +v)), pick('Topics to include', scope(), [['1', 'Year 1 only'], ['2', 'Year 1 and Year 2']], v => set('yr-' + sub, v))), el('h2', { class: 'sh' }, 'Exam dates'), el('p', {}, 'Your school will give you these. They’re saved with your progress.'), ...['c', 'm'].map(s => el('div', {}, el('h3', {}, SUB[s]), el('div', { class: 'flds' }, ...PAPERS[s].map((_, i) => inp(s, i))))));
  }
  window.PLAN = { make, done, plan }; draw(); addEventListener('syncchange', draw);
})();
