(() => {
  const { $, el, shuffle } = App, host = $('#lab'), c = s => s.replace(/\^(\d*[+−])/g, '<sup>$1</sup>').replace(/([A-Za-z)\]])(\d+)/g, '$1<sub>$2</sub>');
  // sol: colour of the starting solution. Each result: [solution colour, precipitate colour or 0, gas?, what you see, product, equation]
  const clear = '#dfeaee', ION = {
    'Iron(II), Fe^2+': { sol: '#b9dcb4', d: 'Green solution', g: 'Metal ions', r: {
      'NaOH, a few drops': [clear, '#5f9a68', 0, 'Green precipitate', 'Fe(H2O)4(OH)2', '[Fe(H2O)6]^2+ + 2OH^− → Fe(H2O)4(OH)2 + 2H2O'],
      'NaOH, excess': [clear, '#5f9a68', 0, 'Green precipitate that doesn’t dissolve. It turns brown at the top as air oxidises it.', 'Fe(H2O)4(OH)2', ''],
      'NH3, a few drops': [clear, '#5f9a68', 0, 'Green precipitate', 'Fe(H2O)4(OH)2', '[Fe(H2O)6]^2+ + 2NH3 → Fe(H2O)4(OH)2 + 2NH4^+'],
      'NH3, excess': [clear, '#5f9a68', 0, 'Green precipitate that doesn’t dissolve', 'Fe(H2O)4(OH)2', ''],
      'Na2CO3': [clear, '#6d9f74', 0, 'Green precipitate, no bubbles', 'FeCO3', '[Fe(H2O)6]^2+ + CO3^2− → FeCO3 + 6H2O'] } },
    'Copper(II), Cu^2+': { sol: '#8cc9ee', d: 'Blue solution', g: 'Metal ions', r: {
      'NaOH, a few drops': [clear, '#5aa9dd', 0, 'Pale blue precipitate', 'Cu(H2O)4(OH)2', '[Cu(H2O)6]^2+ + 2OH^− → Cu(H2O)4(OH)2 + 2H2O'],
      'NaOH, excess': [clear, '#5aa9dd', 0, 'Pale blue precipitate that doesn’t dissolve', 'Cu(H2O)4(OH)2', ''],
      'NH3, a few drops': [clear, '#5aa9dd', 0, 'Pale blue precipitate', 'Cu(H2O)4(OH)2', '[Cu(H2O)6]^2+ + 2NH3 → Cu(H2O)4(OH)2 + 2NH4^+'],
      'NH3, excess': ['#1f3fa8', 0, 0, 'The precipitate dissolves to give a deep blue solution', '[Cu(NH3)4(H2O)2]^2+', 'Cu(H2O)4(OH)2 + 4NH3 → [Cu(NH3)4(H2O)2]^2+ + 2OH^− + 2H2O'],
      'Na2CO3': [clear, '#4fb0a5', 0, 'Blue-green precipitate, no bubbles', 'CuCO3', '[Cu(H2O)6]^2+ + CO3^2− → CuCO3 + 6H2O'],
      'Concentrated HCl': ['#b5cf4a', 0, 0, 'Yellow-green solution', '[CuCl4]^2−', '[Cu(H2O)6]^2+ + 4Cl^− ⇌ [CuCl4]^2− + 6H2O'] } },
    'Aluminium, Al^3+': { sol: clear, d: 'Colourless solution', g: 'Metal ions', r: {
      'NaOH, a few drops': [clear, '#ffffff', 0, 'White precipitate', 'Al(H2O)3(OH)3', '[Al(H2O)6]^3+ + 3OH^− → Al(H2O)3(OH)3 + 3H2O'],
      'NaOH, excess': [clear, 0, 0, 'The precipitate dissolves to give a colourless solution', '[Al(OH)4]^−', 'Al(H2O)3(OH)3 + OH^− → [Al(OH)4]^− + 3H2O'],
      'NH3, a few drops': [clear, '#ffffff', 0, 'White precipitate', 'Al(H2O)3(OH)3', '[Al(H2O)6]^3+ + 3NH3 → Al(H2O)3(OH)3 + 3NH4^+'],
      'NH3, excess': [clear, '#ffffff', 0, 'White precipitate that doesn’t dissolve', 'Al(H2O)3(OH)3', ''],
      'Na2CO3': [clear, '#ffffff', 1, 'White precipitate and bubbles', 'Al(H2O)3(OH)3 and CO2', '2[Al(H2O)6]^3+ + 3CO3^2− → 2Al(H2O)3(OH)3 + 3CO2 + 3H2O'] } },
    'Iron(III), Fe^3+': { sol: '#e0b04e', d: 'Yellow-brown solution', g: 'Metal ions', r: {
      'NaOH, a few drops': [clear, '#9a4a1c', 0, 'Brown precipitate', 'Fe(H2O)3(OH)3', '[Fe(H2O)6]^3+ + 3OH^− → Fe(H2O)3(OH)3 + 3H2O'],
      'NaOH, excess': [clear, '#9a4a1c', 0, 'Brown precipitate that doesn’t dissolve', 'Fe(H2O)3(OH)3', ''],
      'NH3, a few drops': [clear, '#9a4a1c', 0, 'Brown precipitate', 'Fe(H2O)3(OH)3', '[Fe(H2O)6]^3+ + 3NH3 → Fe(H2O)3(OH)3 + 3NH4^+'],
      'NH3, excess': [clear, '#9a4a1c', 0, 'Brown precipitate that doesn’t dissolve', 'Fe(H2O)3(OH)3', ''],
      'Na2CO3': [clear, '#9a4a1c', 1, 'Brown precipitate and bubbles', 'Fe(H2O)3(OH)3 and CO2', '2[Fe(H2O)6]^3+ + 3CO3^2− → 2Fe(H2O)3(OH)3 + 3CO2 + 3H2O'] } },
    'Chloride, Cl^−': hal('#ffffff', 'White', 'AgCl', [1, 1], 'Cl^−'), 'Bromide, Br^−': hal('#f3e6b8', 'Cream', 'AgBr', [0, 1], 'Br^−'), 'Iodide, I^−': hal('#ecd94a', 'Yellow', 'AgI', [0, 0], 'I^−'),
    'Sulfate, SO4^2−': { sol: clear, d: 'Colourless solution', g: 'Other ions', r: { 'HCl, then BaCl2': [clear, '#ffffff', 0, 'White precipitate', 'BaSO4', 'Ba^2+ + SO4^2− → BaSO4'], 'Dilute HCl': [clear, 0, 0, 'No visible change', '', ''], 'HNO3, then AgNO3': [clear, 0, 0, 'No precipitate in dilute solution', '', ''] } },
    'Carbonate, CO3^2−': { sol: clear, d: 'Colourless solution', g: 'Other ions', r: { 'Dilute HCl': [clear, 0, 1, 'Bubbles. The gas turns limewater cloudy.', 'CO2', 'CO3^2− + 2H^+ → CO2 + H2O'], 'HCl, then BaCl2': [clear, 0, 1, 'Bubbles, and no precipitate because the acid removed the carbonate', 'CO2', 'CO3^2− + 2H^+ → CO2 + H2O'], 'HNO3, then AgNO3': [clear, 0, 1, 'Bubbles, and no precipitate because the acid removed the carbonate', 'CO2', 'CO3^2− + 2H^+ → CO2 + H2O'] } },
  };
  function hal(col, n, f, am, x) { return { sol: clear, d: 'Colourless solution', g: 'Other ions', r: { 'HNO3, then AgNO3': [clear, col, 0, `${n} precipitate`, f, `Ag^+ + ${x} → ${f}`], '…then dilute NH3': [clear, am[0] ? 0 : col, 0, am[0] ? 'The precipitate dissolves to give a colourless solution' : `${n} precipitate that doesn’t dissolve`, am[0] ? '[Ag(NH3)2]^+' : f, am[0] ? `${f} + 2NH3 → [Ag(NH3)2]^+ + ${x}` : ''], '…then concentrated NH3': [clear, am[1] ? 0 : col, 0, am[1] ? 'The precipitate dissolves to give a colourless solution' : `${n} precipitate that doesn’t dissolve`, am[1] ? '[Ag(NH3)2]^+' : f, am[1] ? `${f} + 2NH3 → [Ag(NH3)2]^+ + ${x}` : ''], 'HCl, then BaCl2': [clear, 0, 0, 'No visible change', '', ''], 'Dilute HCl': [clear, 0, 0, 'No visible change', '', ''] } }; }
  let ion = Object.keys(ION)[1], re = 'NH3, excess', quiz = null;
  const ctl = el('div', { class: 'ctl' }), st = el('div', { class: 'stage' }); host.append(el('div', { class: 'tool see' }, ctl, st));
  const tube = (sol, ppt, gas, x) => `<g transform="translate(${x} 10)"><clipPath id="t${x}"><path d="M2 0V178a33 33 0 0 0 66 0V0z"/></clipPath><g clip-path="url(#t${x})"><rect y="70" width="70" height="150" fill="${sol}"/>${ppt ? `<path d="M0 160q9-9 18 0t18-2 18 2 18-2V220H0z" fill="${ppt}" stroke="#7b8b92" stroke-width=".8"/>${[14, 27, 45, 56, 35, 20, 50].map((a, i) => `<circle cx="${a}" cy="${150 - i * 9}" r="2.6" fill="${ppt}" stroke="#7b8b92" stroke-width=".6"/>`).join('')}` : ''}${gas ? [18, 34, 50, 26, 42, 58, 12].map((a, i) => `<circle cx="${a}" cy="${142 - i * 10}" r="${3 + i % 3}" fill="none" stroke="#55707c" stroke-width="1.4"/>`).join('') : ''}</g><path d="M-3 0H73M2 0V178a33 33 0 0 0 66 0V0" fill="none" stroke="var(--ln2)" stroke-width="3" stroke-linecap="round"/></g>`;
  const pic = (r, base) => `<svg viewBox="0 0 330 262" width="330" role="img" aria-label="Test tubes before and after">${tube(base, 0, 0, 45)}<path d="M145 130h36m-9-8 9 8-9 8" fill="none" stroke="var(--ink)" stroke-width="2.4"/>${tube(r[0], r[1], r[2], 215)}<text x="80" y="252" text-anchor="middle" font-size="14">before</text><text x="250" y="252" text-anchor="middle" font-size="14">after</text></svg>`;
  function controls() {
    ctl.textContent = '';
    if (quiz) { ctl.append(el('p', { class: 'read' }, el('strong', {}, 'Unknown solution')), el('p', {}, ION[quiz.ion].d + '. Add reagents to work out which ion it contains.'));
      const rs = quiz.metal ? ['NaOH, a few drops', 'NaOH, excess', 'NH3, a few drops', 'NH3, excess', 'Na2CO3'] : ['Dilute HCl', 'HCl, then BaCl2', 'HNO3, then AgNO3', ...(ION[quiz.ion].r['…then dilute NH3'] ? ['…then dilute NH3', '…then concentrated NH3'] : [])];
      ctl.append(seg(rs, re, r => { re = r; quiz.used.add(r); draw(); }), el('p', { class: 'fl' }, 'Your answer'), seg(Object.keys(ION).filter(k => (ION[k].g === 'Metal ions') === quiz.metal), quiz.guess, k => { quiz.guess = k; quiz.end = true; draw(); }), el('button', { class: 'btn quiet', onclick: () => { quiz = null; draw(); } }, 'Leave the test')); return; }
    ['Metal ions', 'Other ions'].forEach(g => ctl.append(el('p', { class: 'fl' }, g), seg(Object.keys(ION).filter(k => ION[k].g === g), ion, k => { ion = k; if (!ION[ion].r[re]) re = Object.keys(ION[ion].r)[0]; draw(); })));
    ctl.append(el('p', { class: 'fl' }, 'Add'), seg(Object.keys(ION[ion].r), re, r => { re = r; draw(); }), el('button', { class: 'btn', onclick: test }, 'Identify an unknown'));
  }
  const seg = (ks, on, f) => el('div', { class: 'seg' }, ...ks.map(k => el('button', { 'aria-pressed': String(k === on), html: c(k), onclick: () => f(k) })));
  function test() { const k = Object.keys(ION), i = k[Math.random() * k.length | 0]; quiz = { ion: i, metal: ION[i].g === 'Metal ions', used: new Set() }; re = null; draw(); }
  function draw() {
    controls(); st.textContent = ''; const I = ION[quiz ? quiz.ion : ion], r = I.r[re];
    if (quiz?.end) { const ok = quiz.guess === quiz.ion; st.append(el('div', { class: 'fb ' + (ok ? 'ok' : 'no'), role: 'status' }, el('p', { class: 'v' }, ok ? 'Correct' : 'Not quite'), el('p', { html: `The solution contained ${c(quiz.ion)}. You used ${App.plural(quiz.used.size, 'test')}.` })), el('div', { class: 'acts' }, el('button', { class: 'btn', onclick: test }, 'Try another'))); return; }
    if (!r) { st.append(el('div', { html: pic([I.sol, 0, 0], I.sol) }), el('p', { class: 'read' }, I.d + '. Choose a reagent to add.')); return; }
    st.append(el('div', { html: pic(r, I.sol) }), el('p', { class: 'read', 'aria-live': 'polite' }, el('strong', {}, r[3].replace(/\.$/, '') + '.')));
    if (!quiz) { if (r[4]) st.append(el('p', { html: 'Product: ' + c(r[4]) })); if (r[5]) st.append(el('p', { class: 'eqn', html: c(r[5]) })); }
  }
  App._ion = ION; draw();
})();
