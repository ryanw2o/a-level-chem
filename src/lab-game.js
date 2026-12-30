/* Points, streaks, stars, badges and ranks. The best score for a lab is saved as qs.lab1 (0 to 1) and a badge as read['badge-b1'], so both sync. */
(() => {
  const { el } = App, G = window.GAME, S = () => App.S, IDS = G.ids || Array.from({ length: 12 }, (_, i) => 'lab' + (i + 1));
  const star = (on, big) => `<svg viewBox="0 0 24 24" class="star${on ? ' on' : ''}" width="${big || 20}" height="${big || 20}" aria-hidden="true"><path d="M12 2l3 6.700 7.300.8-5.500 4.900 1.600 7.200L12 17.900 5.600 21.600l1.600-7.200L1.700 9.500 9 8.700z"/></svg>`;
  const Game = window.LabGame = {
    stars: f => f == null ? 0 : f >= .9 ? 3 : f >= .7 ? 2 : 1, starHtml: (n, big) => `<span class="stars" role="img" aria-label="${n} of 3 stars">${[1, 2, 3].map(i => star(i <= n, big)).join('')}</span>`,
    xp: () => IDS.reduce((a, i) => a + Math.round((S().qs[i] || 0) * 100), 0), rank: xp => { const i = G.ranks.findLastIndex(r => xp >= r[0]); return { name: G.ranks[i][1], from: G.ranks[i][0], next: G.ranks[i + 1] }; },
    has: b => !!S().read['badge-' + b], badge: (b, on = Game.has(b)) => `<span class="bdg${on ? ' on' : ''}"><svg viewBox="0 0 40 46" width="40" height="46" aria-hidden="true"><path d="M20 2l16 9v18l-16 15L4 29V11z"/><text x="20" y="27" text-anchor="middle">${G.badges[b][0] || '★'}</text></svg><span><strong>${G.badges[b][1]}</strong><small>${G.badges[b][2]}</small></span></span>`,
    bar: xp => { const r = Game.rank(xp), p = r.next ? (xp - r.from) / (r.next[0] - r.from) : 1; return `<div class="rank"><p><strong>${r.name}</strong> <span>${xp} XP${r.next ? `, ${r.next[0] - xp} more to reach ${r.next[1]}` : '. That’s the top rank'}</span></p><div class="qbar"><i style="width:${(p * 100).toFixed(0)}%"></i></div></div>`; },
  };
  if (!window.LAB) return;
  LAB.guide = () => localStorage.getItem('titre-guide') !== 'off';
  // the instructions from the top of the page, in a window, with the current part marked
  LAB.how = () => { let d = document.getElementById('how-d'); if (!d) { d = el('dialog', { id: 'how-d', 'aria-label': 'Instructions' }); document.body.append(d); d.addEventListener('click', e => { if (e.target === d) d.close(); }); } d.innerHTML = '<form method="dialog"><h2>Instructions</h2><button class="btn quiet">Close</button></form>' + document.getElementById('how-b').innerHTML; const n = document.querySelectorAll('#lb .lb-s').length, x = d.querySelector(`[data-part="${n}"]`); d.showModal(); if (x) { x.classList.add('now'); x.scrollIntoView({ block: 'center' }); } };
  LAB.ext.push((L, host) => {
    document.querySelector('.hud')?.remove(); let over = false, pts = 0, run = 0, best = 0, n = 0, ok = 0; const got = [], still = matchMedia('(prefers-reduced-motion:reduce)').matches;
    const p = el('b', {}, '0'), s = el('span', {}), st = el('span'), score = el('span', { class: 'hud-s', 'aria-hidden': 'true' }, el('span', {}, p, ' points'), s, st), gb = el('button', { type: 'button', onclick: () => { localStorage.setItem('titre-guide', LAB.guide() ? 'off' : 'on'); set(); LAB.B?.guide(); } }), hud = el('div', { class: 'hud' }, score, el('button', { type: 'button', onclick: () => LAB.how?.() }, 'Instructions'), gb); host.append(hud);
    const set = () => { gb.textContent = LAB.guide() ? 'Guide on' : 'Guide off'; gb.setAttribute('aria-pressed', LAB.guide()); gb.title = 'With the guide off you get half as many points again'; }; set();
    const paint = () => { p.textContent = pts; s.textContent = run > 1 ? `${run} in a row` : ''; s.className = run >= 5 ? 'hot' : ''; st.innerHTML = Game.starHtml(n ? Game.stars(ok / n) : 3); };
    const pop = (t, bad) => { const e = el('span', { class: 'pop' + (bad ? ' bad' : '') }, t); hud.append(e); setTimeout(() => e.remove(), 1100); };
    const award = b => { if (got.includes(b)) return; const fresh = !Game.has(b); got.push(b); if (!fresh) return; S().read['badge-' + b] = Date.now(); App.save(); if (over) return; document.querySelector('.toast')?.remove(); const t = el('div', { class: 'toast', role: 'status' }, 'New badge: ', el('strong', {}, G.badges[b][1])); hud.append(t); setTimeout(() => t.remove(), 3500); };
    L.g = {
      award, miss() { if (run > 1) pop('Streak lost', true); run = 0; paint(); },
      // one scored step. first: right with no mistakes or hints
      mark(first) { n++; if (first) { ok++; run++; best = Math.max(best, run); const a = Math.round((100 + Math.min(run - 1, 10) * 10) * (LAB.guide() ? 1 : 1.5)); pts += a; pop('+' + a); if (run === 10) award('roll'); } else { run = 0; pts += 30; pop('+30'); } paint(); },
      bonus(t, a) { pts += a; pop(`${t} +${a}`); paint(); },
    };
    paint();
    // a button that checks something. test() returns true or a message
    L.gate = (label, test, say) => new Promise(res => { let miss = false; const b = L.btn(label, () => { const r = test(); if (r !== true) { if (!miss) L.g.miss(); miss = true; return say(r); } b.parentNode.remove(); L.g.mark(!miss); res(); }); L.row(b); });
    L.done = (id, text) => {
      over = true; document.querySelector('.toast')?.remove();
      const f = n ? ok / n : 1, was = S().qs[id], xp0 = Game.xp(), r0 = Game.rank(xp0).name; S().read[id] = Date.now(); if (!(was >= f)) S().qs[id] = f; App.save(); if (f === 1) award('clean'); if (IDS.every(i => S().read[i])) award('all');
      const xp = Game.xp(), k = Game.stars(f), rk = Game.rank(xp).name; hud.remove(); L.sec('Lab complete');
      const card = L.box(`<div class="fin">${Game.starHtml(k, 52)}<p class="score">${pts.toLocaleString('en-GB')} points</p><p>${ok} of ${n} steps right first time. Longest streak ${best}.${was != null && f > was ? ' <strong>That’s a new best.</strong>' : ''}</p>${k < 3 ? `<p>${k === 2 ? 'Get 90% right first time for three stars.' : 'Get 70% right first time for two stars, or 90% for three.'}</p>` : ''}${Game.bar(xp)}${rk !== r0 ? `<p><strong>You’ve been promoted to ${rk}.</strong></p>` : ''}${got.length ? `<div class="bdgs">${got.map(b => Game.badge(b, true)).join('')}</div>` : ''}</div>`); card.classList.add('done-c');
      L.sec('What to remember', text); L.row(L.btn('Play again', () => { host.textContent = ''; scrollTo({ top: 0 }); LAB.run(); }), el('a', { class: 'btn quiet', href: 'labs.html' }, 'All labs')); setTimeout(() => card.scrollIntoView({ block: 'center', behavior: still ? 'auto' : 'smooth' }), 60);
    };
  });
})();
