/* Beat the clock: 60 seconds of quick recall, with a best score for each set (S.set['best-…']) */
(() => {
  const { $, el, shuffle, plural } = App, host = $('#ex'), best = d => App.S.set['best-' + d.id] || 0; let tick;
  const home = () => { clearInterval(tick); host.textContent = ''; host.append(el('ul', { class: 'rows' }, ...EXTRA.blitz.map(d => el('li', {}, el('button', { class: 'row bz-r', onclick: () => play(d) }, el('span', { class: 'r-t' }, el('strong', {}, d.title), el('span', {}, `${d.f.length} facts`)), el('span', {}, best(d) ? `Best: ${best(d)}` : 'Not played'))))), el('p', { class: 'note' }, 'A wrong answer costs you two seconds.')); };
  const opts = (d, [, a, g]) => { const o = []; for (const p of [shuffle(d.f.filter(f => f[2] === g)), shuffle(d.f)]) for (const f of p) if (o.length < 3 && f[1] !== a && !o.includes(f[1])) o.push(f[1]); return shuffle([a, ...o]); };
  function play(d) {
    let end = 0, score = 0, n = 0, bag = [], last, over = false; const missed = new Map(), clock = el('span', { class: 'clock' }, '60'), sc = el('span', {}, '0 right'), bar = el('i', { style: 'width:100%' }), box = el('div');
    host.textContent = ''; host.append(el('div', { class: 'qh' }, clock, sc), el('div', { class: 'qbar' }, bar), box);
    const next = () => {
      if (over) return; if (!bag.length) { bag = shuffle(d.f); if (bag[0] === last) bag.push(bag.shift()); } const f = last = bag.shift(); let done = false; n++;
      const b = opts(d, f).map((h, i) => el('button', { class: 'opt', onclick: () => pick(b[i], h) }, el('b', {}, String(i + 1)), el('span', { html: h })));
      const pick = (e, h) => { if (done || over) return; done = true; const ok = h === f[1]; e.classList.add(ok ? 'ok' : 'no'); if (ok) { score++; sc.textContent = `${score} right`; } else { end -= 2000; missed.set(f[0], f); const s = document.createElement('div'); s.innerHTML = App.tx(f[1]); b.forEach(x => x.lastChild.innerHTML === s.innerHTML && x.classList.add('ok')); } setTimeout(next, ok ? 180 : 1100); };
      box.textContent = ''; box.append(el('p', { class: 'note' }, d.title), el('p', { class: 'q bz-q', html: f[0] }), el('div', { class: 'opts bz' }, ...b)); box._b = b;
    };
    const stop = () => {
      over = true; clearInterval(tick); const old = best(d), rec = score > old; if (rec) { App.S.set['best-' + d.id] = score; App.save(); } host.textContent = '';
      host.append(el('div', { class: 'panel fin' }, el('h2', {}, d.title), el('p', { class: 'score' }, String(score)), el('p', {}, rec && old ? `That’s a new best. Your last one was ${old}.` : rec ? 'That’s your first score. Now try to beat it.' : `right. Your best is ${old}.`), el('div', { class: 'acts' }, el('button', { class: 'btn', onclick: () => play(d) }, 'Play again'), el('button', { class: 'btn quiet', onclick: home }, 'Choose another set'))));
      if (missed.size) host.append(el('h2', {}, `${plural(missed.size, 'fact')} to look at again`), el('div', { class: 'tw' }, el('table', {}, el('tbody', {}, ...[...missed.values()].map(f => el('tr', {}, el('th', { scope: 'row', html: f[0] }), el('td', { html: f[1] }))))))); host.append(el('p', {}, el('a', { href: `t/${d.topic}.html` }, 'Open the lesson'))); scrollTo({ top: 0 }); $('.btn', host).focus({ preventScroll: true });
    };
    let c = 3; const go = () => { if (c) { box.textContent = ''; box.append(el('p', { class: 'bz-c' }, String(c--))); return; } clearInterval(tick); end = Date.now() + 60000; next(); tick = setInterval(() => { if (!box.isConnected) return clearInterval(tick); const s = Math.max(0, (end - Date.now()) / 1000); clock.textContent = String(Math.ceil(s)); clock.classList.toggle('low', s < 10); bar.style.width = s / .6 + '%'; if (s <= 0) stop(); }, 100); };
    clearInterval(tick); go(); tick = setInterval(go, 700); play.keys = e => { const k = +e.key; if (k >= 1 && k <= 4 && box._b && !over && !$('#search').open) box._b[k - 1]?.click(); };
  }
  addEventListener('keydown', e => play.keys?.(e)); home();
})();
