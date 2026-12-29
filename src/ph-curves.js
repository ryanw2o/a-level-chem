(() => {
  const { $, el } = App, host = $('#ph');
  const IND = { 'Methyl orange': [3.1, 4.4, '#d6362b', '#e8b51d'], 'Bromothymol blue': [6.0, 7.6, '#e3c42a', '#2b62c4'], 'Phenolphthalein': [8.3, 10.0, '#e9eef0', '#d63a90'] };
  const KA = 1.74e-5, KB = 1.78e-5; let v = 12;
  const S = (id, l, o) => { const s = el('select', { id, onchange: draw }, ...o.map(([a, b]) => el('option', { value: a }, b))); return [el('div', {}, el('label', { class: 'f', for: id }, l), s), s]; };
  const [a1, acid] = S('pa', 'Acid in the flask', [['1', 'Strong, such as HCl'], ['0', 'Weak, such as ethanoic acid']]), [b1, base] = S('pb', 'Base in the burette', [['1', 'Strong, such as NaOH'], ['0', 'Weak, such as ammonia']]), [i1, ind] = S('pi', 'Indicator', Object.keys(IND).map(k => [k, k]));
  const rg = el('input', { type: 'range', min: 0, max: 50, step: .1, value: v, id: 'pv', oninput: () => { v = +rg.value; draw(); } }), vl = el('label', { class: 'f', for: 'pv' });
  const pic = el('div'), out = el('div', { 'aria-live': 'polite' });
  host.append(el('div', { class: 'tool see' }, el('div', { class: 'ctl' }, a1, b1, i1, el('div', {}, vl, rg), el('p', { class: 'note' }, 'The flask holds 25.0 cm³ of 0.100 mol dm⁻³ acid. The burette holds 0.100 mol dm⁻³ base.')), el('div', { class: 'stage' }, pic, out)));
  function pH(V, sa, sb) { let lo = 0, hi = 14; const T = 25 + V; for (let i = 0; i < 60; i++) { const p = (lo + hi) / 2, h = 10 ** -p, oh = 1e-14 / h, a = .1 * 25 / T * (sa ? 1 : KA / (KA + h)), b = .1 * V / T * (sb ? 1 : KB / (KB + oh)); h + b - oh - a > 0 ? lo = p : hi = p; } return (lo + hi) / 2; }
  const mix = (a, b, t) => 'rgb(' + [1, 3, 5].map(i => Math.round(parseInt(a.substr(i, 2), 16) * (1 - t) + parseInt(b.substr(i, 2), 16) * t)).join() + ')';
  function draw() {
    const sa = acid.value === '1', sb = base.value === '1', [lo, hi, ca, cb] = IND[ind.value], X = V => 56 + V * 8.2, Y = p => 330 - p * 21.5; let d = '';
    for (let V = 0; V <= 50; V += V > 22 && V < 28 ? .02 : .25) d += (d ? 'L' : 'M') + X(V).toFixed(1) + ' ' + Y(pH(V, sa, sb)).toFixed(1);
    const p = pH(v, sa, sb), t = Math.max(0, Math.min(1, (p - lo) / (hi - lo))), col = mix(ca, cb, t);
    pic.innerHTML = `<svg viewBox="0 0 620 385" width="620" role="img" aria-label="pH curve. At ${v.toFixed(1)} cubic centimetres the pH is ${p.toFixed(2)}"><rect x="56" y="${Y(hi)}" width="410" height="${Y(lo) - Y(hi)}" fill="${cb}" opacity=".22"/><text x="462" y="${Y(hi) - 5}" text-anchor="end" font-size="13" class="mut">${ind.value} changes colour here</text>${[0, 2, 4, 6, 8, 10, 12, 14].map(q => `<text x="46" y="${Y(q) + 5}" text-anchor="end" font-size="13">${q}</text><line x1="56" x2="466" y1="${Y(q)}" y2="${Y(q)}" stroke="var(--ln)"/>`).join('')}${[0, 10, 20, 30, 40, 50].map(q => `<text x="${X(q)}" y="350" text-anchor="middle" font-size="13">${q}</text>`).join('')}<path d="M56 29V330H466" class="b"/><text x="260" y="374" text-anchor="middle" font-size="14">Volume of base added / cm³</text><text x="16" y="180" text-anchor="middle" font-size="14" transform="rotate(-90 16 180)">pH</text><path d="${d}" class="acc"/><circle cx="${X(v)}" cy="${Y(p)}" r="6" class="dot1"/><path d="M528 200v44l-34 74a8 8 0 0 0 8 12h84a8 8 0 0 0 8-12l-34-74v-44" fill="none" stroke="var(--ln2)" stroke-width="3"/><path d="M514 282l-17 37a5 5 0 0 0 5 8h84a5 5 0 0 0 5-8l-17-37z" fill="${col}"/></svg>`;
    vl.textContent = `Base added: ${v.toFixed(1)} cm³`;
    const e = pH(25, sa, sb), before = pH(24.8, sa, sb), after = pH(25.2, sa, sb), good = !(!sa && !sb) && lo >= before - .4 && hi <= after + .4;
    const where = v < 24.95 ? 'before the equivalence point' : v > 25.05 ? 'past the equivalence point' : 'at the equivalence point';
    out.textContent = ''; out.append(el('p', { class: 'read' }, el('strong', {}, `pH ${p.toFixed(2)}`), `, ${where}.`), el('p', {}, !sa && !sb ? 'There is no steep section, so no indicator gives a sharp colour change. Use a pH meter.' : good ? `${ind.value} works. Its whole colour change happens in the steep section, so one drop takes it from one colour to the other.` : `${ind.value} doesn’t work here. It changes colour outside the steep section, so the change is gradual and in the wrong place.`), el('p', {}, `The pH at the equivalence point is ${e.toFixed(1)}.${!sa ? ` At half-neutralisation (12.5 cm³), the pH is ${pH(12.5, sa, sb).toFixed(2)}, which equals the pKa of the acid.` : ''}`));
  }
  App._pH = pH; draw();
})();
