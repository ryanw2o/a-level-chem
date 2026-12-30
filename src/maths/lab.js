/* The frame for the maths labs: free play first, then a five-round challenge that gives stars and badges.
   ML.add('mlab1', { how, free(box), round(n, R) }). In a round, use R.task(html), R.box, R.check(label, () => true or a message) or R.ask(answer, tolerance, unit), and R.why (shown when right). */
(() => {
  const { el } = App, G = LabGame, S = () => App.S, host = document.getElementById('ml'), id = host.dataset.lab, n0 = +id.slice(4), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const award = (b, out) => { if (S().read['badge-' + b]) return; S().read['badge-' + b] = Date.now(); out.push(b); };
  window.ML = {
    still, add(k, L) {
      if (k !== id) return;
      const menu = () => {
        host.textContent = ''; const box = el('div', { class: 'ml-b' }), best = S().qs[id];
        host.append(el('section', {}, el('h2', {}, 'Try it out'), el('p', { html: L.how }), box),
          el('section', { class: 'panel ml-go' }, el('h2', {}, 'Challenge'), el('p', { html: best != null ? `Your best: ${G.starHtml(G.stars(best))}` : 'Five rounds. You get up to three stars for being right first time.' }), UI.btn(best != null ? 'Play again' : 'Start the challenge', play)));
        L.free(box);
      };
      const play = () => { let first = 0, i = 0; const next = () => i < 5 ? round(i++) : end(); const round = n => {
        host.textContent = ''; let miss = 0, done = false; const box = el('div', { class: 'ml-b' }), task = el('p', { class: 'ml-t' }), fb = el('div', { 'aria-live': 'polite' }), act = el('div', { class: 'acts' });
        const dots = el('p', { class: 'ml-r', html: `<strong>Round ${n + 1} of 5</strong><span>${first} right first time</span>` });
        host.append(dots, el('div', { class: 'qbar' }, el('i', { style: `width:${n * 20}%` })), task, box, act, fb);
        const say = (ok, h) => { fb.textContent = ''; fb.append(el('div', { class: 'fb ' + (ok ? 'ok' : 'no'), html: `<p class="v">${ok ? 'That’s right' : 'Not yet'}</p><p>${h}</p>` })); };
        const win = () => { if (done) return; done = true; if (miss <= (R.spare || 0)) first++; say(true, R.why || ''); act.textContent = ''; const b = UI.btn(n === 4 ? 'See how you did' : 'Next round', next); act.append(b); b.focus({ preventScroll: true }); fb.scrollIntoView({ block: 'nearest', behavior: still ? 'auto' : 'smooth' }); };
        const lose = m => { miss++; say(false, m); if (miss >= 3 && R.show && !act.querySelector('.sh')) act.append(el('button', { type: 'button', class: 'btn quiet sh', onclick: () => { R.show(); } }, 'Show me')); fb.scrollIntoView({ block: 'nearest', behavior: still ? 'auto' : 'smooth' }); };
        const R = { box, act, win, lose, spare: 0, task: h => { task.innerHTML = App.tx(h); }, check(label, test) { act.append(UI.btn(label, () => { if (done) return; const r = test(); r === true ? win() : lose(r); })); },
          ask(ans, tol, unit = '', msg = 'Check your working and try again.') { const f = el('input', { type: 'text', inputmode: 'text', autocomplete: 'off', 'aria-label': 'Your answer' }), go = () => { if (done) return; const v = App.val(f.value); if (isNaN(v)) return say(false, 'Type a number.'); Math.abs(v - ans) <= tol ? win() : lose(typeof msg === 'function' ? msg(v) : msg); }; f.onkeydown = e => { if (e.key === 'Enter') go(); }; box.append(el('div', { class: 'num' }, f, el('span', {}, unit))); act.append(UI.btn('Check', go)); R.show ??= () => { f.value = UI.num(ans, 3).replace('−', '-'); }; },
          choose(opts, right, msg) { box.append(el('div', { class: 'opts' }, ...opts.map((t, i) => [t, i]).sort(() => opts.length > 3 ? Math.random() - .5 : 0).map(([t, i]) => { const b = el('button', { type: 'button', class: 'opt', html: t, onclick: () => { if (done) return; if (i === right) { b.classList.add('ok'); win(); } else { b.classList.add('no'); b.disabled = true; lose(msg); } } }); return b; }))); } };
        L.round(n, R); if (n) host.scrollIntoView({ block: 'start', behavior: 'auto' });
      };
      const end = () => {
        const f = first / 5, was = S().qs[id], xp0 = G.xp(), k = G.stars(f), got = []; S().read[id] = Date.now(); if (!(was >= f)) S().qs[id] = f; award('mfirst', got); if (f === 1) award('mclean', got); if (k === 3) award('m' + n0, got); if (GAME.ids.every(i => S().read[i])) award('mall', got); App.save();
        const up = G.rank(xp0).name !== G.rank(G.xp()).name; host.textContent = '';
        host.append(el('div', { class: 'panel fin', html: `${G.starHtml(k, 52)}<p class="score">${first} of 5</p><p>right first time.${was != null && f > was ? ' <strong>That’s a new best.</strong>' : ''}${up ? ` <strong>You’ve reached a new rank: ${G.rank(G.xp()).name}.</strong>` : ''}</p>${k < 3 ? '<p>Get all five right first time for three stars.</p>' : ''}${G.bar(G.xp())}${got.length ? `<h3>New badge${got.length > 1 ? 's' : ''}</h3><div class="bdgs">${got.map(b => G.badge(b, true)).join('')}</div>` : ''}` }), el('div', { class: 'acts' }, UI.btn('Play again', play), UI.btn('Back to free play', menu, true), el('a', { class: 'btn quiet', href: 'labs.html' }, 'All labs')));
        host.scrollIntoView({ block: 'start' });
      };
      next(); };
      menu();
    },
  };
})();
