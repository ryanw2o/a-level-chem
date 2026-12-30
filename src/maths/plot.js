/* A small graph that you can draw on and drag things around in. Used by the maths labs and tools.
   const p = Plot(host, { x: [0, 10], y: [-5, 5] }); p.set(p.fn(f) + p.pt(1, 2)); p.handle({ x: 1, y: 2, name: 'Point P', on: (x, y) => [x, y] }); */
(() => {
  const r = n => Math.round(n * 10) / 10, NS = 'http://www.w3.org/2000/svg', esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const rich = t => esc(t).replace(/_\{?([\w,]+)\}?/g, '<tspan dy="5" font-size=".72em">$1</tspan><tspan dy="-5">​</tspan>').replace(/\^\{?([-−\w]+)\}?/g, '<tspan dy="-7" font-size=".72em">$1</tspan><tspan dy="7">​</tspan>');
  const nice = s => { const p = 10 ** Math.floor(Math.log10(s)), q = s / p; return (q > 5 ? 10 : q > 2 ? 5 : q > 1 ? 2 : 1) * p; };
  let uid = 0;
  window.Plot = (host, o) => {
    const W = 480, H = o.h || 320, id = 'pc' + ++uid, svg = document.createElementNS(NS, 'svg'), pad = o.pad ?? 0; let [x0, x1] = o.x, [y0, y1] = o.y;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('class', 'plot'); svg.setAttribute('role', 'group'); svg.setAttribute('aria-label', o.label || 'Graph');
    svg.innerHTML = `<defs><clipPath id="${id}"><rect width="${W}" height="${H}"/></clipPath></defs><g class="pg"></g><g clip-path="url(#${id})" class="ps"></g><g class="ph"></g>`; host.append(svg);
    const [gG, gS, gH] = ['.pg', '.ps', '.ph'].map(c => svg.querySelector(c)), hs = [];
    const P = {
      svg, W, H, X: x => pad + (x - x0) / (x1 - x0) * (W - 2 * pad), Y: y => H - pad - (y - y0) / (y1 - y0) * (H - 2 * pad), ux: X => x0 + (X - pad) / (W - 2 * pad) * (x1 - x0), uy: Y => y0 + (H - pad - Y) / (H - 2 * pad) * (y1 - y0), get box() { return [x0, x1, y0, y1]; },
      view(a, b, c, d) { x0 = a; x1 = b; y0 = c; y1 = d; P.grid(); hs.forEach(h => h.put()); },
      grid() {
        if (o.bare) return; let g = ''; const f = v => String(+v.toPrecision(6)).replace('-', '−'), sx = o.sx || nice((x1 - x0) / 8), sy = o.sy || nice((y1 - y0) / 7), ax = Math.min(Math.max(0, x0), x1), ay = Math.min(Math.max(0, y0), y1), fx = o.fx || f, fy = o.fy || f;
        const lx = Math.min(H - 4, Math.max(14, P.Y(ay) + 15));
        for (let v = Math.ceil(x0 / sx) * sx; v <= x1 + 1e-9; v += sx) { v = +v.toFixed(9); g += `<line x1="${r(P.X(v))}" x2="${r(P.X(v))}" y1="0" y2="${H}" class="gl"/>`; if (Math.abs(v) > sx / 9 && P.X(v) > 10 && P.X(v) < W - 12) g += `<text x="${r(P.X(v))}" y="${r(lx)}" class="tn" text-anchor="middle">${fx(v)}</text>`; }
        if (!o.noy) for (let v = Math.ceil(y0 / sy) * sy; v <= y1 + 1e-9; v += sy) { v = +v.toFixed(9); g += `<line y1="${r(P.Y(v))}" y2="${r(P.Y(v))}" x1="0" x2="${W}" class="gl"/>`; if (Math.abs(v) > sy / 9 && P.Y(v) > 12 && P.Y(v) < H - 6) { const l = P.X(ax) < 26; g += `<text x="${r(P.X(ax) + (l ? 5 : -5))}" y="${r(P.Y(v) + 4)}" class="tn" text-anchor="${l ? 'start' : 'end'}">${fy(v)}</text>`; } }
        g += `<line x1="0" x2="${W}" y1="${r(P.Y(ay))}" y2="${r(P.Y(ay))}" class="ax"/>`; if (!o.noy) g += `<line y1="0" y2="${H}" x1="${r(P.X(ax))}" x2="${r(P.X(ax))}" class="ax"/>`;
        const n = o.names || ['x', 'y']; g += `<text x="${W - 5}" y="${r(P.Y(ay) - 7)}" text-anchor="end" class="an">${rich(n[0])}</text>`; if (!o.noy) g += `<text x="${r(P.X(ax) + 7)}" y="15" class="an">${rich(n[1])}</text>`; gG.innerHTML = g;
      },
      set(h) { gS.innerHTML = h; },
      fn(f, c = 'acc', a = x0, b = x1, N = 260) { let d = '', on = false, py; const lo = y0 - (y1 - y0) * 3, hi = y1 + (y1 - y0) * 3; for (let i = 0; i <= N; i++) { const x = a + (b - a) * i / N, y = f(x); if (!isFinite(y) || y < lo || y > hi || (on && Math.abs(y - py) > (y1 - y0) * 2.5)) { on = false; if (!isFinite(y) || y < lo || y > hi) continue; } d += (on ? 'L' : 'M') + r(P.X(x)) + ' ' + r(P.Y(y)); on = true; py = y; } return `<path d="${d}" class="${c}"/>`; },
      area(f, a, b, c = 'area', g = () => 0) { const q = [], N = 90; for (let i = 0; i <= N; i++) { const x = a + (b - a) * i / N; q.push([x, f(x)]); } for (let i = N; i >= 0; i--) { const x = a + (b - a) * i / N; q.push([x, g(x)]); } return P.poly(q, c, 1); },
      poly: (q, c = 'b', z) => `<path d="M${q.map(k => r(P.X(k[0])) + ' ' + r(P.Y(k[1]))).join('L')}${z ? 'Z' : ''}" class="${c}"/>`,
      ln: (a, b, c, d, k = 'b') => `<line x1="${r(P.X(a))}" y1="${r(P.Y(b))}" x2="${r(P.X(c))}" y2="${r(P.Y(d))}" class="${k}"/>`,
      pt: (x, y, c = 'dot1', q = 5) => `<circle cx="${r(P.X(x))}" cy="${r(P.Y(y))}" r="${q}" class="${c}"/>`,
      tx: (x, y, t, { dx = 0, dy = 0, a = 'middle', c = '', s = 15 } = {}) => `<text x="${r(P.X(x) + dx)}" y="${r(P.Y(y) + dy)}" text-anchor="${a}" class="${c}" font-size="${s}">${rich(t)}</text>`,
      arrow(a, b, c, d, k = 'acc') { const X = P.X(a), Y = P.Y(b), U = P.X(c), V = P.Y(d), l = Math.hypot(U - X, V - Y); if (l < 3) return ''; const u = (U - X) / l, v = (V - Y) / l, f = k.includes('acc2') ? 'fillacc2' : k.includes('acc') ? 'accf' : 'fill', s = Math.min(11, l); return `<line x1="${r(X)}" y1="${r(Y)}" x2="${r(U - u * 6)}" y2="${r(V - v * 6)}" class="${k}"/><path class="${f}" d="M${r(U)} ${r(V)}L${r(U - u * s - v * s * .45)} ${r(V - v * s + u * s * .45)}L${r(U - u * s + v * s * .45)} ${r(V - v * s - u * s * .45)}Z"/>`; },
      // a point to drag, or to move with the arrow keys. on(x, y) returns where it should really go
      handle({ x, y, name, on, step = [.5, .5], c = '' }) {
        const g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'hd ' + c); g.setAttribute('tabindex', 0); g.setAttribute('role', 'slider'); g.setAttribute('aria-label', name); g.innerHTML = '<circle r="24" class="hd-h"/><circle r="9" class="hd-d"/>'; gH.append(g);
        const h = { x, y, g, put() { g.setAttribute('transform', `translate(${r(P.X(h.x))} ${r(P.Y(h.y))})`); g.setAttribute('aria-valuetext', `${+h.x.toFixed(2)}, ${+h.y.toFixed(2)}`); }, go(a, b) { const q = on?.(a, b) || [a, b]; h.x = q[0]; h.y = q[1]; h.put(); }, set(a, b) { h.x = a; h.y = b; h.put(); }, remove() { g.remove(); hs.splice(hs.indexOf(h), 1); } };
        const at = e => { const m = svg.getScreenCTM(), q = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse()); return [P.ux(q.x), P.uy(q.y)]; };
        g.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); g.setPointerCapture(e.pointerId); g.classList.add('drag'); g.focus({ preventScroll: true }); g.onpointermove = e => h.go(...at(e)); });
        for (const n of ['pointerup', 'pointercancel']) g.addEventListener(n, () => { g.onpointermove = null; g.classList.remove('drag'); });
        g.addEventListener('keydown', e => { const k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (k) { e.preventDefault(); const m = e.shiftKey ? 5 : 1; h.go(h.x + k[0] * step[0] * m, h.y + k[1] * step[1] * m); } });
        hs.push(h); h.put(); return h;
      },
    };
    P.grid(); svg._h = hs; return P;
  };
  /* controls that the labs and tools share */
  const { el } = App;
  window.UI = {
    tex: t => `<span class="tx">${esc(t)}</span>`,
    num: (v, d = 2) => String(+(+v).toFixed(d)).replace('-', '−'),
    slider(label, a, b, step, v, on, fmt = x => UI.num(x)) { const out = el('output', {}, fmt(v)), i = el('input', { type: 'range', min: a, max: b, step, value: v, 'aria-label': label.replace(/<[^>]+>/g, ''), oninput: () => { out.textContent = fmt(+i.value); on(+i.value); } }), w = el('label', { class: 'sl' }, el('span', { html: label }), i, out); w.val = () => +i.value; w.set = x => { i.value = x; out.textContent = fmt(+i.value); }; return w; },
    seg(label, opts, v, on) { const w = el('div', { class: 'seg', role: 'group', 'aria-label': label }, ...opts.map(([k, t]) => el('button', { type: 'button', 'aria-pressed': String(k === v), onclick: e => { w.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget))); on(k); } }, t))); return w; },
    btn: (t, on, quiet) => el('button', { type: 'button', class: 'btn' + (quiet ? ' quiet' : ''), onclick: on }, t),
    row: (...k) => el('div', { class: 'acts' }, ...k),
    Phi: z => { const n = 200, h = z / n; if (Math.abs(z) > 8) return z > 0 ? 1 : 0; let s = 0; for (let i = 0; i <= n; i++) s += (i === 0 || i === n ? 1 : i % 2 ? 4 : 2) * Math.exp(-((i * h) ** 2) / 2); return .5 + s * h / 3 / Math.sqrt(2 * Math.PI); },
    inv: (f, a, b) => { for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if (f(m) < 0) a = m; else b = m; } return (a + b) / 2; },
    pick: a => a[Math.random() * a.length | 0],
  };
})();
