/* The graph at the top of the maths home page. A point travels along three curves, and you can drag it. */
(() => {
  const { $, el, tx, progress } = App, host = $('#mh'), box = $('.mh-s', host), tabs = $('.mh-tabs', host), eq = $('.mh-e', host), val = $('.mh-v', host), rng = $('.mh-c input', host), pb = $('.mh-c button', host);
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches, N = 160, T = t => `<span class="tx">${t}</span>`, f1 = (v, d = 2) => v.toFixed(d).replace('-', '−');
  const phi = z => { const h = z / 60; let s = 0; for (let i = 0; i <= 60; i++) s += (i === 0 || i === 60 ? 1 : i % 2 ? 4 : 2) * Math.exp(-((i * h) ** 2) / 2); return .5 + s * h / 3 / Math.sqrt(2 * Math.PI); };
  const U = 14 * Math.SQRT1_2, G = 9.8;
  // x and y: what the picture covers. d: where the curve starts and ends
  const SC = [
    { n: 'Pure', c: '#5cc8ff', x: [-.7, 7], y: [-1.75, 1.75], d: [-.7, 7], f: Math.sin, e: 'y=\\sin x', say: x => `Gradient at x = ${f1(x)}: <strong>${f1(Math.cos(x))}</strong>`, over(P, x) { const m = Math.cos(x), y = Math.sin(x), k = 1.5 / Math.hypot(1, m); return `<line ${P.l(x - k, y - k * m, x + k, y + k * m)} class="t"/>`; } },
    { n: 'Statistics', c: '#5fe0a0', x: [-3.7, 3.7], y: [-.075, .47], d: [-3.7, 3.7], f: x => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI), e: 'Z\\sim N(0,1)', say: x => `P(Z &lt; ${f1(x)}) = <strong>${f1(phi(x), 3)}</strong>`, over(P, x) { let d = `M${P.p(-3.7, 0)}`; for (let i = 0; i <= 80; i++) { const v = -3.7 + (x + 3.7) * i / 80; d += 'L' + P.p(v, this.f(v)); } return `<path d="${d}L${P.p(x, 0)}Z" class="a"/><line ${P.l(x, 0, x, this.f(x))} class="t"/>`; } },
    { n: 'Mechanics', c: '#ffb254', x: [-1.5, 21.5], y: [-1.1, 7], d: [0, 20], f: x => x - G * x * x / (2 * U * U), e: 'u=14\\text{ m s}^{-1}\\text{ at }45^\\circ', say: x => `After ${f1(x / U)} s: <strong>${f1(Math.max(0, x - G * x * x / (2 * U * U)), 1)} m</strong> up, ${f1(x, 1)} m along`, over(P, x) { const y = this.f(x), v = U - G * x / U, k = .3, a = (X, Y) => { const A = P.P(x, y), B = P.P(X, Y), l = Math.hypot(B[0] - A[0], B[1] - A[1]); if (l < 5) return ''; const u = (B[0] - A[0]) / l, w = (B[1] - A[1]) / l; return `<line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" class="t"/><path class="h" d="M${B[0] + u * 5} ${B[1] + w * 5}L${B[0] - u * 6 - w * 5} ${B[1] - w * 6 + u * 5}L${B[0] - u * 6 + w * 5} ${B[1] - w * 6 - u * 5}Z"/>`; }; return a(x + U * k, y) + a(x, y + v * k); } },
  ];
  host.hidden = false; const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('aria-hidden', 'true'); svg.innerHTML = '<g class="ax"></g><path class="gl2"/><path class="gl1"/><g class="ov"></g><circle r="19" class="hh"/><circle r="8" class="hd2"/>'; box.append(svg);
  const [ax, g2, g1, ov, hh, hd] = ['.ax', '.gl2', '.gl1', '.ov', '.hh', '.hd2'].map(s => svg.querySelector(s));
  let W = 0, H = 0, k = 0, from = null, mix = 1, s = .18, auto = !still, dir = 1, seen = true, last = 0, raf = 0;
  const at = c => { const X = x => (x - c.x[0]) / (c.x[1] - c.x[0]) * W, Y = y => H - (y - c.y[0]) / (c.y[1] - c.y[0]) * H, r = v => Math.round(v * 10) / 10; return { X, Y, P: (x, y) => [r(X(x)), r(Y(y))], p: (x, y) => `${r(X(x))} ${r(Y(y))}`, l: (a, b, q, w) => `x1="${r(X(a))}" y1="${r(Y(b))}" x2="${r(X(q))}" y2="${r(Y(w))}"` }; };
  const shape = c => { const P = at(c), o = []; for (let i = 0; i <= N; i++) { const x = c.d[0] + (c.d[1] - c.d[0]) * i / N; o.push([P.X(x), P.Y(c.f(x))]); } o.o = [P.X(0), P.Y(0)]; return o; };
  const draw = () => {
    const c = SC[k], to = shape(c), m = mix < .5 ? 4 * mix ** 3 : 1 - (-2 * mix + 2) ** 3 / 2, go = (a, b) => a + (b - a) * m, q = from && mix < 1 ? to.map((p, i) => [go(from[i][0], p[0]), go(from[i][1], p[1])]) : to; q.o = from && mix < 1 ? [go(from.o[0], to.o[0]), go(from.o[1], to.o[1])] : to.o; draw.q = q;
    const d = 'M' + q.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L'), x = c.d[0] + (c.d[1] - c.d[0]) * s, i = Math.min(N - 1, Math.floor(s * N)), t = s * N - i, h = [0, 1].map(j => q[i][j] + (q[i + 1][j] - q[i][j]) * t);
    g1.setAttribute('d', d); g2.setAttribute('d', d); ax.innerHTML = `<line x1="0" x2="${W}" y1="${q.o[1]}" y2="${q.o[1]}"/><line y1="0" y2="${H}" x1="${q.o[0]}" x2="${q.o[0]}"/>`;
    ov.innerHTML = c.over(at(c), x); ov.style.opacity = Math.max(0, mix * 3 - 2); for (const e of [hh, hd]) { e.setAttribute('cx', h[0]); e.setAttribute('cy', h[1]); } val.innerHTML = c.say(k === 2 ? U * Math.round(x / U * 100) / 100 : Math.round(x * 100) / 100); rng.value = s * 1000;
  };
  const pick = n => { from = draw.q; k = n; mix = still || !from ? 1 : 0; host.style.setProperty('--c', SC[n].c); [...tabs.children].forEach((b, i) => b.setAttribute('aria-pressed', String(i === n))); eq.innerHTML = tx(T(SC[n].e)); };
  const label = () => { pb.textContent = auto ? 'Pause' : 'Play'; };
  const tick = t => { raf = 0; const dt = Math.min(50, t - last); last = t; if (mix < 1) mix = Math.min(1, mix + dt / 900); else if (auto) { s += dt / 7000; if (s >= 1) { s = 0; pick((k + 1) % 3); } } draw(); run(); };
  const run = () => { if (!raf && seen && !document.hidden && (auto || mix < 1)) raf = requestAnimationFrame(tick); }, wake = () => { last = performance.now(); run(); };
  SC.forEach((c, i) => tabs.append(el('button', { type: 'button', onclick: () => { s = .18; pick(i); draw(); wake(); } }, c.n)));
  const hold = () => { auto = false; label(); }; pb.onclick = () => { auto = !auto; label(); if (auto && s > .98) s = 0; wake(); }; rng.oninput = () => { hold(); s = rng.value / 1000; draw(); };
  const drag = e => { const b = svg.getBoundingClientRect(), c = SC[k], x = c.x[0] + (e.clientX - b.left) / b.width * (c.x[1] - c.x[0]); s = Math.max(0, Math.min(1, (x - c.d[0]) / (c.d[1] - c.d[0]))); draw(); };
  svg.addEventListener('pointerdown', e => { hold(); svg.setPointerCapture(e.pointerId); drag(e); svg.onpointermove = drag; }); for (const n of ['pointerup', 'pointercancel']) svg.addEventListener(n, () => svg.onpointermove = null);
  new ResizeObserver(() => { W = box.clientWidth; H = box.clientHeight; svg.setAttribute('viewBox', `0 0 ${W} ${H}`); from = null; draw(); }).observe(box);
  new IntersectionObserver(e => { seen = e[0].isIntersecting; wake(); }).observe(box); document.addEventListener('visibilitychange', wake);
  W = box.clientWidth; H = box.clientHeight; pick(0); label(); draw(); wake();
  const pct = () => document.querySelectorAll('[data-sec]').forEach(e => { const ts = DB.topics.filter(t => t.sec === e.dataset.sec), p = Math.round(ts.reduce((a, t) => a + progress(t), 0) / ts.length * 100); e.textContent = p + '%'; e.setAttribute('aria-label', p + '% complete'); }); pct(); addEventListener('syncchange', pct);
})();
