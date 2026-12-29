(() => {
  const { el, shuffle } = App, F = FORM, host = document.getElementById('fm'), fams = [...new Set(F.mols.map(m => m.fam))], $h = (t, html, a = {}) => el(t, { html, ...a });
  const sub = s => s.replace(/(\d+)/g, '<sub>$1</sub>'), cap = s => s[0].toUpperCase() + s.slice(1), KIND = { text: 'structural', full: 'displayed', sk: 'skeletal' };
  const show = (m, k, link) => k === 'text' ? F.text(m, link) : k === 'name' ? `<strong>${cap(m.name)}</strong>` : F.svg(m, k, link);
  const body = el('div'), seg = el('div', { class: 'seg', role: 'group', 'aria-label': 'What to do' }); host.append(seg, body);
  const modes = [['Learn', learn], ['Match', match], ['Draw', drawMode]], bs = modes.map(([t, f]) => { const b = el('button', { type: 'button', onclick: () => { bs.forEach(x => x.setAttribute('aria-pressed', x === b)); body.textContent = ''; f(); } }, t); seg.append(b); return b; });
  const famSel = (on, val = '') => { const s = el('select', { id: 'fam', onchange: () => on(s.value) }, el('option', { value: '' }, 'All molecules'), ...fams.map(f => el('option', {}, f))); s.value = val; return s; };
  let fam = '', cur = F.mols.find(m => m.name === 'propan-2-ol');

  const TIP = {
    Alkanes: 'In a skeletal formula, each corner and each end of a line is a carbon atom. You don’t draw C or the H atoms joined to it. Each carbon has enough hydrogens to make four bonds.',
    Alkenes: 'Show C=C in the structural formula too. A skeletal or displayed formula can show E and Z isomers. A plain structural formula can’t.',
    Halogenoalkanes: 'Halogen atoms are always written in a skeletal formula.',
    Alcohols: 'In a displayed formula, show the O–H bond as well. Writing OH as one group can lose the mark. In a skeletal formula you write OH.',
    'Aldehydes and ketones': 'An aldehyde is CHO in a structural formula, never COH. The H on the CHO isn’t drawn in a skeletal formula.',
    'Carboxylic acids': 'COOH means the carbon has a double bond to one O and a single bond to the other. Show both, and the O–H bond, in a displayed formula.',
    Esters: 'The part with C=O comes from the acid. The part joined to the single-bonded O comes from the alcohol, and it comes first in the name.',
    'Acid derivatives': 'All of these have C=O joined to an electronegative atom: Cl, O or N.',
    'Amines and nitriles': 'Hydrogens on nitrogen are always shown. In a nitrile, the C of C≡N counts as part of the carbon chain.',
    'Amino acids': 'A 2-amino acid has {NH2} and COOH on the same carbon.'.replace('{NH2}', 'NH₂'),
    'Aromatic compounds': 'The ring can be drawn with three double bonds, as here, or with a circle. In a mechanism, use the version the question gives you.',
  };

  function learn() {
    const list = () => F.mols.filter(m => !fam || m.fam === fam), pick = el('select', { id: 'mol', onchange: () => { cur = F.mols[pick.value]; draw(); } }), out = el('div', { class: 'fm-l' });
    const fill = () => { pick.textContent = ''; list().forEach(m => pick.append(el('option', { value: F.mols.indexOf(m) }, cap(m.name)))); if (!list().includes(cur)) cur = list()[0]; };
    const step = d => { const l = list(); cur = l[(l.indexOf(cur) + d + l.length) % l.length]; draw(); };
    const draw = () => {
      pick.value = F.mols.indexOf(cur); out.textContent = '';
      out.append(el('h2', {}, cap(cur.name)), $h('p', `Molecular formula ${sub(cur.mf)}`), el('div', { class: 'fm-3' }, ...[['text', 'Structural', 'Groups of atoms in order, with few or no bonds drawn.'], ['full', 'Displayed', 'Every atom and every bond.'], ['sk', 'Skeletal', 'Lines for the carbon chain. No C, and no H on carbon.']].map(([k, t, d]) => el('section', { class: 'fm-' + k }, el('h3', {}, t), el('p', { class: 'note' }, d), $h('div', show(cur, k, true), { class: 'fm-d' })))), el('p', { class: 'note' }, cur.parts.length > 1 ? 'Tap a part of any formula to find the same part in the others.' : ''), el('p', {}, TIP[cur.fam]));
      const mark = g => out.querySelectorAll('[data-g]').forEach(e => e.classList.toggle('hi', g != null && e.dataset.g === g)), at = e => e.target.closest('[data-g]')?.dataset.g;
      if (cur.parts.length > 1) { const box = out.querySelector('.fm-3'); box.onclick = e => mark(at(e)); box.onmouseover = e => { const g = at(e); if (g != null) mark(g); }; }
    };
    body.append(el('div', { class: 'fm-c' }, el('label', { class: 'fl' }, 'Family', famSel(v => { fam = v; fill(); draw(); }, fam)), el('label', { class: 'fl' }, 'Molecule', pick), el('div', { class: 'acts' }, el('button', { class: 'btn quiet', onclick: () => step(-1) }, 'Previous'), el('button', { class: 'btn', onclick: () => step(1) }, 'Next'))), out); fill(); draw();
  }

  function match() {
    let right = 0, n = 0, last; const out = el('div'), sc = el('p', { class: 'note', role: 'status' });
    const next = () => {
      const pool = F.mols.filter(m => (!fam || m.fam === fam) && m !== last), m = last = pool[Math.random() * pool.length | 0];
      // E and Z isomers share a structural formula, so never ask from or for it
      const [a, b] = shuffle(m.ez ? [['full', 'sk'], ['sk', 'full'], ['name', 'sk'], ['name', 'full']] : [['text', 'full'], ['text', 'sk'], ['full', 'text'], ['full', 'sk'], ['sk', 'text'], ['sk', 'full'], ['name', 'sk'], ['name', 'text']])[0];
      const seen = new Set([m.parts.join('')]), wrong = []; for (const o of [...shuffle(F.mols.filter(x => x.mf === m.mf)), ...shuffle(F.mols.filter(x => x.fam === m.fam)), ...shuffle(F.mols.filter(x => Math.abs(x.g.at.length - m.g.at.length) < 2)), ...shuffle(F.mols)]) { const k = o.parts.join(''); if (o === m || wrong.includes(o) || seen.has(k) && !(m.ez && o.ez)) continue; seen.add(k); wrong.push(o); if (wrong.length === 3) break; }
      out.textContent = ''; const fb = el('div', { role: 'status' }), nx = el('button', { class: 'btn', hidden: true, onclick: next }, 'Next');
      const os = shuffle([m, ...wrong]).map(o => { const x = $h('button', show(o, b), { type: 'button', class: 'opt fm-o', 'aria-label': b === 'text' ? o.parts.join('') : `Drawing with ${o.g.at.length} atoms other than hydrogen`, onclick: () => {
        os.forEach(y => { y.disabled = true; if (y._m === m) y.classList.add('ok'); y.append(el('small', {}, y._m.name)); }); n++; const ok = o === m; if (ok) right++; else x.classList.add('no');
        fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.innerHTML = ok ? `<p><span class="v">Correct.</span> It’s ${m.name}.</p>` : `<p><span class="v">Not quite.</span> It’s ${m.name}. You picked ${o.name}${o.mf === m.mf ? ', which has the same molecular formula but a different structure' : ` (${sub(o.mf)}, not ${sub(m.mf)})`}.</p>`; sc.textContent = `${right} right out of ${n}`; nx.hidden = false; nx.focus({ preventScroll: true });
      } }); x._m = o; return x; });
      out.append(el('p', { class: 'q' }, `Which is the ${KIND[b]} formula of ${a === 'name' ? 'this molecule' : 'the molecule below'}?`), $h('div', show(m, a), { class: 'stage fm-q' }), el('div', { class: 'opts fm-os' }, ...os), fb, el('div', { class: 'acts' }, nx));
    };
    body.append(el('div', { class: 'fm-c' }, el('label', { class: 'fl' }, 'Family', famSel(v => { fam = v; next(); }, fam)), sc), out); next();
  }

  function drawMode() {
    const S = 34, cx = S * Math.cos(Math.PI / 6), COL = 11, ROW = 9, W = (COL - 1) * cx + 30, H = (ROW - .5) * S + 26, pos = k => { const [c, r] = k.split(',').map(Number); return [15 + c * cx, 18 + r * S + (c % 2 ? S / 2 : 0)]; };
    const near = (a, b) => { const p = pos(a), q = pos(b), d = Math.hypot(p[0] - q[0], p[1] - q[1]); return d > 1 && d < S * 1.1; };
    let m, st, hist = [], last; const out = el('div'), svg = el('div', { class: 'stage fm-e' }), fb = el('div', { role: 'status' }), task = el('div'), bar = el('div', { class: 'seg' }), acts = el('div', { class: 'acts' });
    const save = () => hist.push(JSON.stringify(st)), nm = (a, b) => a < b ? a + '|' + b : b + '|' + a;
    const mol = () => { const ks = Object.keys(st.at); return F.finish(ks.map((k, i) => ({ e: st.at[k], q: 0, nb: ks.flatMap((x, j) => st.bd[nm(k, x)] ? [j] : []) })), Object.entries(st.bd).map(([b, o]) => { const [x, y] = b.split('|'); return { a: ks.indexOf(x), b: ks.indexOf(y), o }; })); };
    const paint = () => {
      let s = ''; for (let c = 0; c < COL; c++) for (let r = 0; r < ROW; r++) { const k = c + ',' + r, [x, y] = pos(k), nb = st.sel && near(st.sel, k); if (!st.at[k]) s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${nb ? 5 : 2}" class="${nb ? 'nb' : 'gd'}"/>`; }
      const ks = Object.keys(st.at); if (st.sel) { const [x, y] = pos(st.sel); s += `<circle cx="${x}" cy="${y}" r="13" class="sel"/>`; }
      if (ks.length) { const g = mol(), p = ks.map(pos), L = { P: p.map(([x, y]) => [x / S, -y / S]), H: [] }; s += F.draw(g, L, false, { scale: S }).replace(/^<svg[^>]*>|<\/svg>$/g, ''); ks.forEach((k, i) => { if (st.at[k] === 'C' && !g.at[i].nb.length) s += `<circle cx="${p[i][0]}" cy="${p[i][1]}" r="4" class="c1"/>`; }); }
      for (let c = 0; c < COL; c++) for (let r = 0; r < ROW; r++) { const [x, y] = pos(c + ',' + r); s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="16" fill="transparent" data-k="${c},${r}"/>`; }
      svg.innerHTML = `<svg class="mol" viewBox="0 0 ${W.toFixed(0)} ${H.toFixed(0)}" role="application" aria-label="Drawing grid">${s}</svg>`;
      bar.querySelectorAll('button').forEach(b => { b.disabled = b.dataset.e && !st.sel; b.setAttribute('aria-pressed', !!st.sel && st.at[st.sel] === b.dataset.e); });
    };
    svg.onclick = e => { const k = e.target.dataset?.k; if (!k) return; fb.textContent = ''; fb.className = ''; const s = st.sel;
      if (k === s) st.sel = null; else if (s && near(s, k)) { save(); const b = nm(s, k); st.at[k] ??= 'C'; if (st.bd[b]) { st.bd[b] = st.bd[b] % 3 + 1; } else { st.bd[b] = 1; st.sel = k; } } else if (st.at[k]) st.sel = k; else if (!Object.keys(st.at).length) { save(); st.at[k] = 'C'; st.sel = k; } else { st.sel = null; } paint(); };
    const set = e => { save(); st.at[st.sel] = e; paint(); };
    bar.append(...['C', 'O', 'N', 'Cl', 'Br'].map(e => el('button', { type: 'button', 'data-e': e, onclick: () => set(e) }, e)),
      el('button', { type: 'button', 'data-e': 'x', onclick: () => { save(); delete st.at[st.sel]; Object.keys(st.bd).forEach(b => b.split('|').includes(st.sel) && delete st.bd[b]); st.sel = null; paint(); } }, 'Delete atom'), el('button', { type: 'button', onclick: () => { if (hist.length) { st = JSON.parse(hist.pop()); paint(); } } }, 'Undo'), el('button', { type: 'button', onclick: () => { save(); st = { at: {}, bd: {}, sel: null }; paint(); } }, 'Clear'));
    const say = (ok, t) => { fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.innerHTML = `<p><span class="v">${ok ? 'Correct.' : 'Not yet.'}</span> ${t}</p>`; };
    const NAME = { C: 'carbon', O: 'oxygen', N: 'nitrogen', Cl: 'chlorine', Br: 'bromine' };
    const check = () => {
      const ks = Object.keys(st.at); if (!ks.length) return say(false, 'Tap a dot to start your drawing.'); const g = mol();
      const over = g.at.find(a => a.v > { C: 4, N: 3, O: 2, Cl: 1, Br: 1 }[a.e]); if (over) return say(false, `One ${NAME[over.e]} atom has ${over.v} bonds. It can have ${{ C: 4, N: 3, O: 2, Cl: 1, Br: 1 }[over.e]}.`);
      if (F.same(g, m.g)) return say(true, `That’s ${m.name}, ${F.text(m)}.`);
      const link = new Set([0]); for (let i = 0; i < g.at.length; i++) g.bd.forEach(b => { if (link.has(b.a) || link.has(b.b)) { link.add(b.a); link.add(b.b); } }); if (link.size < g.at.length) return say(false, 'Your drawing is in separate pieces. Join them, or delete the extra atoms.');
      const o = F.total(g), w = F.total(m.g); for (const e of ['C', 'O', 'N', 'Cl', 'Br']) if ((o[e] || 0) !== (w[e] || 0)) return say(false, `You’ve drawn ${o[e] || 0} ${NAME[e]} atom${o[e] === 1 ? '' : 's'}. This molecule has ${w[e] || 0}.${e === 'C' ? ' Count every corner and every end of a line.' : ''}`);
      const like = F.mols.find(x => F.same(g, x.g)); if (o.H !== w.H) return say(false, `Your drawing has ${o.H} hydrogen${o.H === 1 ? '' : 's'}. It should have ${w.H}. Check for a double or triple bond.`);
      say(false, `You have the right atoms, joined in a different order.${like ? ` You’ve drawn ${like.name}, which is an isomer.` : ' It’s an isomer.'}`);
    };
    const next = () => { const pool = F.mols.filter(x => (!fam || x.fam === fam) && !x.ez && x.name !== 'nitrobenzene' && x !== last); m = last = pool[Math.random() * pool.length | 0]; const k = Math.random() < .5 ? 'text' : 'full'; st = { at: {}, bd: {}, sel: null }; hist = []; fb.className = ''; fb.textContent = ''; task.innerHTML = `<p class="q">Draw the skeletal formula of <strong>${m.name}</strong>.</p><div class="fm-q">${show(m, k)}</div>`; paint(); };
    acts.append(el('button', { class: 'btn', onclick: check }, 'Check'), el('button', { class: 'btn quiet', onclick: () => { fb.className = 'fb'; fb.innerHTML = `<p>${cap(m.name)} looks like this. Yours can be turned or flipped.</p>${show(m, 'sk')}`; } }, 'Show me'), el('button', { class: 'btn quiet', onclick: () => next() }, 'New molecule'));
    out.append(el('div', { class: 'fm-w' }, el('div', {}, task, el('p', { class: 'note' }, 'Tap a dot to start, then tap a highlighted dot to draw a bond. For a double bond, tap one end and then the other. Do it again for a triple bond. To change an atom, tap it and choose an element. Hydrogens are filled in for you.')), el('div', {}, svg, bar, acts, fb)));
    body.append(el('div', { class: 'fm-c' }, el('label', { class: 'fl' }, 'Family', famSel(v => { fam = v; next(); }, fam))), out); next();
    window.FMDRAW = { get m() { return m; } };
  }
  bs[0].click();
})();
