(() => {
  const { $, el } = App, host = $('#mb'), R = 8.314; let T = 300, cat = false;
  // f(E) for a gas, with E in kJ per mole. Ea is small here so that the shaded area can be seen.
  const f = (E, T) => { const k = R * T / 1000; return 2 * Math.sqrt(E / Math.PI) * k ** -1.5 * Math.exp(-E / k); };
  const frac = (Ea, T) => { let s = 0; const h = .02; for (let E = Ea; E < 80; E += h) s += f(E + h / 2, T) * h; return s; };
  const pic = el('div'), out = el('div', { 'aria-live': 'polite' }), l = el('label', { class: 'f', for: 'mt' }), r = el('input', { type: 'range', min: 250, max: 600, step: 10, value: T, id: 'mt', oninput: () => { T = +r.value; draw(); } }), c = el('input', { type: 'checkbox', onchange: () => { cat = c.checked; draw(); } });
  host.append(el('div', { class: 'tool see' }, el('div', { class: 'ctl' }, el('div', {}, l, r), el('div', { class: 'inl' }, el('label', {}, c, 'Add a catalyst')), el('p', { class: 'note' }, 'The activation energy here is 12 kJ mol⁻¹, or 8 with a catalyst. Real ones are usually 50 or more. The shaded area would then be too small to see.')), el('div', { class: 'stage' }, pic, out)));
  function draw() {
    const Ea = cat ? 8 : 12, X = E => 50 + E * 22, Y = y => 300 - y * 1050, cur = T => { let d = ''; for (let E = 0; E <= 24; E += .1) d += (d ? 'L' : 'M') + X(E).toFixed(1) + ' ' + Y(f(E, T)).toFixed(1); return d; };
    let a = `M${X(Ea)} 300`; for (let E = Ea; E <= 24; E += .1) a += `L${X(E).toFixed(1)} ${Y(f(E, T)).toFixed(1)}`; a += `L${X(24)} 300Z`;
    pic.innerHTML = `<svg viewBox="0 0 620 350" width="620" role="img" aria-label="Maxwell–Boltzmann curve at ${T} kelvin"><path d="${a}" class="area"/><path d="M50 15V300H600" class="b"/><path d="${cur(300)}" class="dash"/><path d="${cur(T)}" class="acc"/><line x1="${X(Ea)}" x2="${X(Ea)}" y1="300" y2="100" class="b"/><text x="${X(Ea)}" y="90" text-anchor="middle">Ea${cat ? ' with catalyst' : ''}</text><text x="325" y="330" text-anchor="middle" font-size="14">Energy</text><text x="24" y="160" text-anchor="middle" font-size="14" transform="rotate(-90 24 160)">Number of molecules</text><text x="595" y="34" text-anchor="end" font-size="14" class="mut">Dashed line: 300 K for comparison</text></svg>`;
    l.textContent = `Temperature: ${T} K`; const p = frac(Ea, T), b = frac(12, 300); out.textContent = '';
    out.append(el('p', { class: 'read' }, el('strong', {}, `${(p * 100).toFixed(1)}% of molecules have enough energy to react.`)), el('p', {}, T === 300 && !cat ? 'Move the slider and watch the peak and the shaded area.' : `That is ${(p / b).toFixed(1)} times as many as at 300 K without a catalyst. `, T > 300 ? 'At a higher temperature the peak is lower and further right, but the total area is the same. ' : T < 300 ? 'At a lower temperature the peak is higher and further left, but the total area is the same. ' : '', cat ? 'The catalyst doesn’t change the curve. It gives a route with a lower activation energy.' : ''));
  }
  draw();
})();
