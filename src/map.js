/* Topic map: every topic coloured by how well its questions have gone */
(() => {
  const { $, el, conf, plural } = App, host = $('#ex'), N = ['Not enough answers', 'Needs work', 'Getting there', 'Secure'];
  const draw = () => {
    const all = DB.topics.map(t => ({ t, ...conf(t) })), n = k => all.filter(x => x.c === k).length; host.textContent = '';
    host.append(el('ul', { class: 'key' }, ...[3, 2, 1, 0].map(k => el('li', { class: 'cf c' + k }, el('strong', {}, String(n(k))), ' ' + N[k]))), el('p', { class: 'note' }, 'Green means 80% or more of the marks, and amber means 50% or more. It uses your latest answer to each question, and needs at least three answers on a topic.'));
    const weak = all.filter(x => x.c === 1 || x.c === 2).sort((a, b) => a.p - b.p)[0];
    if (weak) host.append(el('p', {}, 'Your weakest topic is ', el('strong', {}, weak.t.t), '. ', el('a', { href: `t/${weak.t.id}.html#quiz` }, 'Practise it'), ' or ', el('a', { href: `t/${weak.t.id}.html` }, 'read the lesson'), '.'));
    DB.secs.forEach(s => host.append(el('section', {}, el('h2', { class: 'sh s-' + s.id }, s.long), el('div', { class: 'cfs' }, ...all.filter(x => x.t.sec === s.id).map(x => el('a', { class: 'cf c' + x.c, href: `t/${x.t.id}.html#quiz` }, el('strong', {}, x.t.s), el('span', {}, x.c ? `${N[x.c]}, ${Math.round(x.p * 100)}%` : x.n ? `${plural(x.n, 'answer')} so far` : 'Not tried yet')))))));
  };
  draw(); addEventListener('syncchange', draw);
})();
