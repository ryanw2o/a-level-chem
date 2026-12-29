(() => {
  const { $, el, shuffle } = App, host = $('#shapes'), s3 = Math.sqrt(3) / 2;
  const tet = [[0, 1, 0], [.943, -.333, 0], [-.471, -.333, .816], [-.471, -.333, -.816]];
  const tilt = (a, n, up) => { const t = Math.acos(Math.sqrt((1 + 2 * Math.cos(a * Math.PI / 180)) / 3)), r = []; for (let i = 0; i < n; i++) { const p = i * 2 * Math.PI / n; r.push([Math.sin(t) * Math.cos(p), -Math.cos(t), Math.sin(t) * Math.sin(p)]); } return r; };
  const bent = a => { const h = a * Math.PI / 360; return [[Math.sin(h), -Math.cos(h), 0], [-Math.sin(h), -Math.cos(h), 0]]; };
  const eq = [[1, 0, 0], [-.5, 0, s3], [-.5, 0, -s3]], oct = [[1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1], [0, 1, 0], [0, -1, 0]];
  const col = { H: '#c9d3d6', C: '#3d4a51', N: '#2f64c8', O: '#c8352b', F: '#5aa02c', Cl: '#2b8a3e', P: '#d9771a', S: '#c9a400', B: '#c98a7a', Be: '#7fae3c', Xe: '#3a8f9c', Al: '#8d9aa1', I: '#6a2a8a', Pt: '#7d8790', Ag: '#8f979c' };
  const M = [
    { f: 'BeCl₂', c: 'Be', l: 'Cl', b: [[1, 0, 0], [-1, 0, 0]], n: 'Linear', a: '180°', bp: 2, lp: 0, w: 'Two bonding pairs repel to opposite sides.' },
    { f: 'BF₃', c: 'B', l: 'F', b: eq, n: 'Trigonal planar', a: '120°', bp: 3, lp: 0, w: 'Three bonding pairs repel equally and lie in one plane.' },
    { f: 'CH₄', c: 'C', l: 'H', b: tet, n: 'Tetrahedral', a: '109.5°', bp: 4, lp: 0, w: 'Four bonding pairs repel equally.' },
    { f: 'NH₃', c: 'N', l: 'H', b: tilt(107, 3), e: [[0, 1, 0]], n: 'Trigonal pyramidal', a: '107°', bp: 3, lp: 1, w: 'One lone pair repels more than the bonding pairs, so the angle falls from 109.5° to 107°.' },
    { f: 'H₂O', c: 'O', l: 'H', b: bent(104.5), e: [[0, .577, .816], [0, .577, -.816]], n: 'Bent (V-shaped)', a: '104.5°', bp: 2, lp: 2, w: 'Two lone pairs repel the bonding pairs strongly, so the angle falls to 104.5°.' },
    { f: 'PCl₅', c: 'P', l: 'Cl', b: [...eq, [0, 1, 0], [0, -1, 0]], n: 'Trigonal bipyramidal', a: '90° and 120°', bp: 5, lp: 0, w: 'Three bonds lie in a plane at 120°, with one above and one below at 90° to the plane.' },
    { f: 'SF₄', c: 'S', l: 'F', b: [eq[1], eq[2], [0, 1, 0], [0, -1, 0]], e: [eq[0]], n: 'See-saw', a: 'about 87° and 102°', bp: 4, lp: 1, w: 'The lone pair takes a place in the plane, where it has more room, and pushes the bonds closer together.' },
    { f: 'ClF₃', c: 'Cl', l: 'F', b: [eq[0], [0, 1, 0], [0, -1, 0]], e: [eq[1], eq[2]], n: 'T-shaped', a: 'about 88°', bp: 3, lp: 2, w: 'Both lone pairs take places in the plane, which leaves a T shape.' },
    { f: 'SF₆', c: 'S', l: 'F', b: oct, n: 'Octahedral', a: '90°', bp: 6, lp: 0, w: 'Six bonding pairs repel equally.' },
    { f: 'XeF₄', c: 'Xe', l: 'F', b: oct.slice(0, 4), e: [[0, 1, 0], [0, -1, 0]], n: 'Square planar', a: '90°', bp: 4, lp: 2, w: 'The two lone pairs sit on opposite sides, as far apart as possible.' },
    { f: 'NH₄⁺', c: 'N', l: 'H', b: tet, n: 'Tetrahedral', a: '109.5°', bp: 4, lp: 0, w: 'The lone pair on ammonia has become a bonding pair, so there are four equal bonds.' },
    { f: 'H₃O⁺', c: 'O', l: 'H', b: tilt(107, 3), e: [[0, 1, 0]], n: 'Trigonal pyramidal', a: '107°', bp: 3, lp: 1, w: 'It has the same number of electron pairs as ammonia.' },
    { f: 'ICl₄⁻', c: 'I', l: 'Cl', b: oct.slice(0, 4), e: [[0, 1, 0], [0, -1, 0]], n: 'Square planar', a: '90°', bp: 4, lp: 2, w: 'Iodine has 7 outer electrons, plus 4 from chlorine and 1 from the charge. That makes 6 pairs.' },
  ];
  let cur = 2, hide = false, rx = -.35, ry = .95, drag = null, spin = !matchMedia('(prefers-reduced-motion:reduce)').matches;
  const seg = el('div', { class: 'seg', role: 'group', 'aria-label': 'Molecule' }), cv = el('canvas', { role: 'img', tabindex: 0 }), info = el('div', { 'aria-live': 'polite' });
  const lps = el('input', { type: 'checkbox', onchange: draw }); lps.checked = true; const hd = el('input', { type: 'checkbox', onchange: () => { hide = hd.checked; text(); } });
  host.append(el('div', { class: 'tool see' }, el('div', { class: 'ctl' }, seg, el('div', { class: 'inl' }, el('label', {}, lps, 'Show lone pairs'), el('label', {}, hd, 'Hide the answer')), el('button', { class: 'btn quiet', onclick: () => { hd.checked = hide = true; let n; do n = Math.random() * M.length | 0; while (n === cur); pick(n); } }, 'Test me on one')), el('div', { class: 'stage' }, cv, info)));
  M.forEach((m, i) => seg.append(el('button', { onclick: () => pick(i) }, m.f)));
  function pick(i) { cur = i; [...seg.children].forEach((b, k) => b.setAttribute('aria-pressed', String(k === i))); text(); draw(); }
  function text() { const m = M[cur]; info.textContent = ''; cv.setAttribute('aria-label', hide ? `3D model of ${m.f}` : `3D model of ${m.f}, ${m.n}, bond angle ${m.a}`); info.append(el('p', { class: 'read' }, el('strong', {}, m.f)), hide ? el('div', {}, el('p', {}, 'What is the shape, and what is the bond angle?'), el('button', { class: 'btn', onclick: () => { hide = hd.checked = false; text(); } }, 'Show the answer')) : el('p', {}, `${m.n}, ${m.a}. ${m.bp} bonding pairs, ${m.lp} lone pair${m.lp === 1 ? '' : 's'}. ${m.w}`)); }
  function draw() {
    const W = cv.clientWidth || 500, H = Math.min(380, W * .8), D = devicePixelRatio || 1; cv.width = W * D; cv.height = H * D; cv.style.height = H + 'px'; const g = cv.getContext('2d'); g.scale(D, D); g.clearRect(0, 0, W, H);
    const m = M[cur], S = Math.min(W, H) * .3, rot = ([x, y, z]) => { const a = x * Math.cos(ry) + z * Math.sin(ry), b = -x * Math.sin(ry) + z * Math.cos(ry); return [a, y * Math.cos(rx) - b * Math.sin(rx), y * Math.sin(rx) + b * Math.cos(rx)]; }, pr = p => { const k = 4 / (4 - p[2]); return [W / 2 + p[0] * S * k, H / 2 - p[1] * S * k, k]; };
    const it = [{ z: 0, r: .27, c: m.c, p: [0, 0, 0] }]; m.b.forEach(b => { const p = rot(b); it.push({ z: p[2], r: m.l === 'H' ? .17 : .23, c: m.l, p, bond: 1 }); }); if (lps.checked) (m.e || []).forEach(e => { const p = rot(e.map(v => v * .55)); it.push({ z: p[2], lp: 1, p }); });
    const o = pr([0, 0, 0]), ln = getComputedStyle(document.body).getPropertyValue('--ln2');
    const bond = i => { const q = pr(i.p); g.strokeStyle = ln; g.lineWidth = 9 * q[2]; g.lineCap = 'round'; g.beginPath(); g.moveTo(o[0], o[1]); g.lineTo(q[0], q[1]); g.stroke(); };
    it.sort((a, b) => a.z - b.z).forEach(i => { if (i.bond && i.z < 0) bond(i); if (i.lp) { const q = pr(i.p), a = Math.atan2(q[1] - o[1], q[0] - o[0]); g.save(); g.translate(q[0], q[1]); g.rotate(a); g.fillStyle = 'rgba(150,90,170,.38)'; g.beginPath(); g.ellipse(0, 0, S * .4 * q[2], S * .22 * q[2], 0, 0, 7); g.fill(); g.fillStyle = getComputedStyle(document.body).color; [-6, 6].forEach(d => { g.beginPath(); g.arc(S * .12, d, 3.2, 0, 7); g.fill(); }); g.restore(); return; } if (i.bond && i.z >= 0) bond(i); const q = pr(i.p), r = i.r * S * q[2], gr = g.createRadialGradient(q[0] - r * .35, q[1] - r * .4, r * .1, q[0], q[1], r); gr.addColorStop(0, '#fff'); gr.addColorStop(.35, col[i.c]); gr.addColorStop(1, col[i.c]); g.fillStyle = gr; g.beginPath(); g.arc(q[0], q[1], r, 0, 7); g.fill(); g.fillStyle = i.c === 'H' ? '#14222b' : '#fff'; g.font = `700 ${Math.max(11, r * .7)}px Hyper,sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(i.c, q[0], q[1] + 1); });
  }
  cv.onpointerdown = e => { drag = [e.clientX, e.clientY]; spin = false; cv.setPointerCapture(e.pointerId); }; cv.onpointermove = e => { if (!drag) return; ry += (e.clientX - drag[0]) * .01; rx += (e.clientY - drag[1]) * .01; drag = [e.clientX, e.clientY]; draw(); }; cv.onpointerup = cv.onpointercancel = () => drag = null;
  cv.onkeydown = e => { const k = { ArrowLeft: [0, -.15], ArrowRight: [0, .15], ArrowUp: [-.15, 0], ArrowDown: [.15, 0] }[e.key]; if (k) { e.preventDefault(); spin = false; rx += k[0]; ry += k[1]; draw(); } };
  addEventListener('resize', draw); addEventListener('themechange', draw); (function loop() { if (spin) { ry += .006; draw(); } requestAnimationFrame(loop); })(); pick(2);
})();
