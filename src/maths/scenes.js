/* The pictures behind the derivations. Each scene is a function of some numbers (p) that returns SVG, so the player can move smoothly from one step's
   numbers to the next. No DOM here: the build also runs this file to draw the first picture. Every picture is 480 × 270. */
(() => {
  const r = n => Math.round(n * 10) / 10, e = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const rich = t => { let o = '', dy = 0; for (const m of String(t).matchAll(/([_^])(\{[^}]*\}|.)|([^_^]+)/g)) { if (m[3]) { o += `<tspan${dy ? ` dy="${-dy}"` : ''}>${e(m[3])}</tspan>`; dy = 0; } else { const d = m[1] === '_' ? 5 : -7; o += `<tspan font-size=".72em" dy="${d - dy}">${e(m[2].replace(/[{}]/g, ''))}</tspan>`; dy = d; } } return o; };
  const T = (x, y, t, a = 'middle', c = '', s = 18) => `<text x="${r(x)}" y="${r(y)}" text-anchor="${a}" class="${c}" font-size="${s}">${rich(t)}</text>`;
  const L = (a, b, c, d, k = 'b') => `<line x1="${r(a)}" y1="${r(b)}" x2="${r(c)}" y2="${r(d)}" class="${k}"/>`;
  const P = (pts, k = 'b', z) => `<path d="M${pts.map(q => r(q[0]) + ' ' + r(q[1])).join('L')}${z ? 'Z' : ''}" class="${k}"/>`;
  const C = (x, y, q, k = 'dot1') => `<circle cx="${r(x)}" cy="${r(y)}" r="${r(q)}" class="${k}"/>`;
  const Q = (x, y, w, h, k = 'b') => `<rect x="${r(x)}" y="${r(y)}" width="${r(Math.max(0, w))}" height="${r(Math.max(0, h))}" class="${k}"/>`;
  const A = (a, b, c, d, k = 'b') => { const l = Math.hypot(c - a, d - b); if (l < 2) return ''; const u = (c - a) / l, v = (d - b) / l, f = k.includes('acc2') ? 'fillacc2' : k.includes('acc') ? 'accf' : 'fill', s = Math.min(10, l); return L(a, b, c - u * 5, d - v * 5, k) + `<path class="${f}" d="M${r(c)} ${r(d)}L${r(c - u * s - v * s * .45)} ${r(d - v * s + u * s * .45)}L${r(c - u * s + v * s * .45)} ${r(d - v * s - u * s * .45)}Z"/>`; };
  const G = (o, s) => !(o > .01) ? '' : o > .99 ? s : `<g opacity="${o.toFixed(2)}">${s}</g>`;
  const F = (f, a, b, X, Y, k = 'acc', n = 80) => { const q = []; for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; q.push([X(x), Y(f(x))]); } return P(q, k); };
  const arc = (x, y, q, a, b, k = 'b') => { const o = []; for (let i = 0; i <= 24; i++) { const t = a + (b - a) * i / 24; o.push([x + q * Math.cos(t), y - q * Math.sin(t)]); } return P(o, k); };
  const sq = (x, y, u, v, s = 11) => P([[x + u[0] * s, y + u[1] * s], [x + (u[0] + v[0]) * s, y + (u[1] + v[1]) * s], [x + v[0] * s, y + v[1] * s]]); // right-angle mark
  const axes = (ox, oy, a, b, x = 'x', y = 'y') => A(20, oy, a, oy) + A(ox, 262, ox, b) + T(a - 2, oy - 9, x, 'end', '', 16) + T(ox + 10, b + 12, y, 'start', '', 16);
  const mix = (a, b, t) => a + (b - a) * t, { sin, cos, tan, PI, sqrt, max, min } = Math;

  const chord = (f, d, o) => p => { // a chord PQ that closes in on the tangent at P. h: the gap
    const X = o.X, Y = o.Y, a = o.a, h = max(p.h, .001), m = (f(a + h) - f(a)) / h, px = X(a), py = Y(f(a)), qx = X(a + h), qy = Y(f(a + h)), far = h > .12;
    const ln = (k, x0, x1, c) => P([[X(x0), Y(f(a) + k * (x0 - a))], [X(x1), Y(f(a) + k * (x1 - a))]], c);
    return axes(o.ox, o.oy, 465, 10) + F(f, o.x0, o.x1, X, Y, 'b') + G(p.g, F(d, o.x0, o.x1, X, Y, 'acc2') + T(o.gt[0], o.gt[1], o.gt[2], 'start', 'mut', 16)) + G(p.q, ln(m, a - o.w, a + h + o.w, 'acc')) + G(p.tri * (far ? 1 : max(0, (h - .04) / .08)), L(px, py, qx, py, 'dash') + L(qx, py, qx, qy, 'dash') + T((px + qx) / 2, py + 19, 'h', 'middle', 'bold') + T(qx + 8, (py + qy) / 2 + 6, o.up, 'start', '', 16)) + G(p.q * (far ? 1 : max(0, h / .12)), C(qx, qy, 6) + T(qx - 9, qy - 9, 'Q', 'end', 'bold')) + C(px, py, 6) + T(px - 9, py - (m < 0 ? -20 : 9), 'P', 'end', 'bold');
  };
  const base = { ox: 60, oy: 235, X: x => 60 + x * 130, x0: -.25, w: .45 };
  const venn = (p, k) => { // A and B, with separate shading for each part
    const a = [185, 135], b = [295, 135], R = 88, dx = 55, y = sqrt(R * R - dx * dx), id = k;
    const lens = `M240 ${r(135 - y)}A${R} ${R} 0 0 1 240 ${r(135 + y)}A${R} ${R} 0 0 1 240 ${r(135 - y)}Z`, Ao = `M240 ${r(135 - y)}A${R} ${R} 0 1 0 240 ${r(135 + y)}A${R} ${R} 0 0 1 240 ${r(135 - y)}Z`, Bo = `M240 ${r(135 - y)}A${R} ${R} 0 1 1 240 ${r(135 + y)}A${R} ${R} 0 0 0 240 ${r(135 - y)}Z`;
    return { lens, Ao, Bo, a, b, R };
  };
  const proj = p => { // a ball in flight. t: how far through the flight it is (0 to 1)
    const X = x => 50 + x * 380, Y = y => 220 - y * 4 * 150, y = x => x * (1 - x), t = p.t, bx = X(t), by = Y(y(t)), th = Math.atan2(4 * 150 * 1, 380), vy = (1 - 2 * t) * 70, vx = 48;
    return L(20, 220, 465, 220) + F(y, 0, max(t, .001), X, Y, 'acc') + G(p.all, F(y, 0, 1, X, Y, 'dash')) + G(p.u, A(50, 220, 50 + vx, 220, 'acc2') + A(50, 220, 50, 150, 'acc2') + A(50, 220, 50 + vx, 150) + T(56 + vx, 212, 'U cos θ', 'start', '', 16) + T(58, 142, 'U sin θ', 'start', '', 16)) + G(p.v, A(bx, by, bx + vx, by, 'acc2') + A(bx, by, bx, by - vy, 'acc2')) + G(p.g, A(bx, by, bx, by + 42) + T(bx + 8, by + 40, 'g', 'start', 'bold'))
      + G(p.r, A(54, 243, X(1), 243) + T(240, 262, 'R', 'middle', 'bold')) + G(p.hh, L(X(.5), Y(.25), X(.5), 220, 'dash') + T(X(.5) + 9, 160, 'H', 'start', 'bold') + T(X(.5), 48, 'vertical velocity = 0', 'middle', '', 16)) + G(p.xy, L(bx, by, bx, 220, 'dash') + L(50, by, bx, by, 'dash') + T((50 + bx) / 2, by - 8, 'x', 'middle', 'bold') + T(bx + 9, (by + 220) / 2, 'y', 'start', 'bold')) + C(bx, by, 8);
  };
  const slope = p => { // a block on a slope at angle th. s: how far it has slid
    const th = max(p.th, .001), l = 330, x0 = 60, y0 = 212, X = x0 + l * cos(th), Y = y0 - l * sin(th), u = [-cos(th), sin(th)], n = [-sin(th), -cos(th)], d = .52 - (p.s || 0) * .33, bx = x0 + l * cos(th) * d + n[0] * 17, by = y0 - l * sin(th) * d + n[1] * 17, W = 74, cn = [-n[0], -n[1]];
    const v = (q, k, c = 'acc') => A(bx, by, bx + q[0] * k, by + q[1] * k, c), rot = `<rect x="-26" y="-17" width="52" height="34" class="soft" transform="translate(${r(bx)} ${r(by)}) rotate(${r(-th * 180 / PI)})"/>`;
    return P([[x0, y0], [X, Y], [X, y0]], 'b', 1) + arc(x0, y0, 48, 0, th) + T(x0 + 64 * cos(th / 2), y0 - 64 * sin(th / 2) + 7, 'θ') + rot + G(p.w, v([0, 1], W) + T(bx + 10, by + W, 'mg', 'start', 'bold'))
      + G(p.c, v(u, W * sin(th), 'acc2') + v(cn, W * cos(th), 'acc2') + P([[bx + u[0] * W * sin(th), by + u[1] * W * sin(th)], [bx, by + W], [bx + cn[0] * W * cos(th), by + cn[1] * W * cos(th)]], 'dash') + G(min(1, max(0, th * 8 - 1)), T(bx + u[0] * W * sin(th) - 6, by + u[1] * W * sin(th) - 8, 'mg sin θ', 'end', '', 16) + T(bx + cn[0] * W * cos(th) + 12, by + cn[1] * W * cos(th) - 4, 'mg cos θ', 'start', '', 16))) + G(p.k * min(1, max(0, th * 8 - 1)), arc(bx, by, 32, -PI / 2, -PI / 2 + th) + T(bx + 50 * sin(th / 2), by + 50 * cos(th / 2) + 4, 'θ', 'middle', '', 15))
      + G(p.n, v(n, 80) + T(bx + n[0] * 80 - 10, by + n[1] * 80 - 2, 'R', 'end', 'bold')) + G(p.f, v([-u[0], -u[1]], W * sin(th)) + T(bx - u[0] * W * sin(th) + 8, by - u[1] * W * sin(th) - 8, 'F', 'start', 'bold'));
  };

  globalThis.DVS = {
    x2: chord(x => x * x, x => 2 * x, { ...base, Y: y => 235 - y * 42, a: .8, x1: 2.3, up: '(x + h)² − x²', gt: [0, 0, ''] }),
    x3: chord(x => x ** 3, x => 3 * x * x, { ...base, Y: y => 235 - y * 21, a: .9, x1: 2.2, up: '(x + h)³ − x³', gt: [0, 0, ''] }),
    sinc: chord(sin, cos, { ...base, oy: 140, X: x => 60 + x * 62, Y: y => 140 - y * 88, a: .55, x0: -.4, x1: 6.3, w: .6, up: 'sin(x + h) − sin x', gt: [270, 42, 'gradient = cos x'] }),
    cosc: chord(cos, x => -sin(x), { ...base, oy: 140, X: x => 60 + x * 62, Y: y => 140 - y * 88, a: .7, x0: -.4, x1: 6.3, w: .6, up: 'cos(x + h) − cos x', gt: [225, 245, 'gradient = −sin x'] }),
    product: p => { // a rectangle u by v that grows a little
      const x = 90, y = 235, w = 210, h = 130, du = p.du * 60, dv = p.dv * 45;
      return Q(x, y - h, w, h, 'soft') + T(x + w / 2, y - h / 2 + 6, 'uv', 'middle', 'bold') + T(x + w / 2, y + 22, 'u') + T(x - 14, y - h / 2 + 6, 'v', 'end') + G(p.a, Q(x + w, y - h, du, h, 'fillacc') + T(x + w + du + 8, y - h / 2 + 6, 'v δu', 'start', 'bold') + T(x + w + du / 2, y + 22, 'δu', 'middle', '', 15)) + G(p.b, Q(x, y - h - dv, w, dv, 'fillacc2') + T(x + w / 2, y - h - dv - 9, 'u δv', 'middle', 'bold') + T(x - 14, y - h - dv / 2 + 5, 'δv', 'end', '', 15)) + G(p.c, Q(x + w, y - h - dv, du, dv, 'dot4') + T(x + w + du + 8, y - h - dv / 2 - 4, 'δu δv', 'start', '', 16));
    },
    parts: p => { // v against u: the box is split into two areas by a curve
      const X = u => 70 + u * 260, Y = v => 235 - v * 180, f = u => u ** 1.8, q = [], s = [];
      for (let i = 0; i <= 40; i++) { q.push([X(i / 40), Y(f(i / 40))]); s.push([X(i / 40), Y(f(i / 40))]); }
      return axes(70, 235, 460, 14, 'u', 'v') + G(p.r, Q(70, Y(1), 260, 180, 'soft')) + G(p.b, P([...q, [X(1), 235]], 'area', 1) + T(X(.73), 215, '∫ v du', 'middle', 'bold')) + G(p.a, P([...s, [70, Y(1)]], 'fillacc op', 1) + T(X(.28), Y(.68), '∫ u dv', 'middle', 'bold')) + P(q, 'acc') + G(p.r, T(X(1) + 12, Y(.5), 'whole box = uv', 'start', '', 16));
    },
    circle: p => { // unit circle. th: angle
      const R = 105, x = 200, y = 140, a = p.th, X = x + R * cos(a), Y = y - R * sin(a);
      return C(x, y, R, 'b') + L(75, y, 330, y, 'dash') + L(x, 262, x, 16, 'dash') + G(p.t, P([[x, y], [X, y], [X, Y]], 'soft', 1)) + L(x, y, X, Y, 'acc') + G(p.t, L(x, y, X, y, 'acc2') + L(X, y, X, Y, 'acc2') + sq(X, y, [-Math.sign(cos(a)), 0], [0, -Math.sign(sin(a))]) + T((x + X) / 2, y + 21, 'cos θ', 'middle', '', 16) + T(x + (R + 9) * Math.sign(cos(a)), (y + Y) / 2 + 6, 'sin θ', cos(a) > 0 ? 'start' : 'end', '', 16)) + arc(x, y, 26, 0, a) + T((x + X) / 2 - 10, (y + Y) / 2 - 9, '1', 'middle', 'bold') + C(X, Y, 6);
    },
    sectan: p => { // the same triangle divided by cos θ. k: 0 to 1
      const th = .62, s = mix(1, 1 / cos(th), p.k), R = 235, x = 90, y = 225, X = x + R * cos(th) * s, Y = y - R * sin(th) * s, l = (a, b, u, v, an = 'middle') => G(1 - p.k * 2, T(u, v, a, an, 'bold')) + G(p.k * 2 - 1, T(u, v, b, an, 'bold'));
      return P([[x, y], [X, y], [X, Y]], 'soft', 1) + P([[x, y], [X, y], [X, Y]], 'b', 1) + sq(X, y, [-1, 0], [0, -1]) + arc(x, y, 40, 0, th) + T(x + 55, y - 12, 'θ') + l('cos θ', '1', (x + X) / 2, y + 24) + l('sin θ', 'tan θ', X + 12, (y + Y) / 2 + 6, 'start') + l('1', 'sec θ', (x + X) / 2 - 14, (y + Y) / 2 - 12, 'end');
    },
    cosine: p => { // a triangle cut in two by its height
      const a = [70, 225], b = [410, 225], c = [205, 55];
      return G(p.l, P([a, [c[0], 225], c], 'area', 1)) + G(p.rr, P([[c[0], 225], b, c], 'fillacc op', 1)) + P([a, b, c], 'b', 1) + T(a[0] - 14, 232, 'A', 'middle', 'bold') + T(b[0] + 14, 232, 'B', 'middle', 'bold') + T(c[0], 42, 'C', 'middle', 'bold') + T(120, 138, 'b', 'end') + T(322, 132, 'a', 'start') + G(1 - p.h, T(240, 250, 'c')) + G(p.h, L(c[0], 55, c[0], 225, 'dash') + sq(c[0], 225, [1, 0], [0, -1]) + T(c[0] + 8, 150, 'h', 'start', 'bold') + T((a[0] + c[0]) / 2, 250, 'x', 'middle', 'bold') + T((b[0] + c[0]) / 2, 250, 'c − x', 'middle', 'bold')) + G(p.an, arc(a[0], 225, 36, 0, .9) + T(116, 212, 'A', 'middle', '', 15));
    },
    riemann: p => { // n rectangles under a curve
      const f = x => .5 + .32 * x + .5 * sin(x * 1.25), X = x => 60 + x * 95, Y = y => 235 - y * 95, n = max(1, Math.round(p.n)), a = .3, b = 3.8, w = (b - a) / n; let o = '';
      for (let i = 0; i < n; i++) o += Q(X(a + i * w), Y(f(a + i * w)), 95 * w, 235 - Y(f(a + i * w)), n > 25 ? 'area' : 'area ed');
      const q = []; for (let i = 0; i <= 60; i++) { const x = a + (b - a) * i / 60; q.push([X(x), Y(f(x))]); }
      return axes(60, 235, 465, 12) + G(p.o, o) + G(p.full, P([[X(a), 235], ...q, [X(b), 235]], 'fillacc op', 1)) + F(f, 0, 4.1, X, Y) + T(X(a), 254, 'a', 'middle', '', 16) + T(X(b), 254, 'b', 'middle', '', 16) + G(p.one, T(X(a + 2.5 * w), 254, 'δx', 'middle', '', 16) + Q(X(a + 2 * w), Y(f(a + 2 * w)), 95 * w, 235 - Y(f(a + 2 * w)), 'fillacc op') + T(X(a + 2.5 * w), Y(f(a + 2 * w)) + 32, 'y', 'middle', 'bold'));
    },
    trap: p => { // n trapezia, with one picked out
      const f = x => .45 + .13 * x * x, X = x => 50 + x * 95, Y = y => 230 - y * 78, n = 4; let o = '';
      for (let i = 0; i < n; i++) o += G(max(0, min(1, p.k - i)), P([[X(i), 230], [X(i), Y(f(i))], [X(i + 1), Y(f(i + 1))], [X(i + 1), 230]], 'area ed', 1));
      let t = ''; for (let i = 0; i <= n; i++) t += T(X(i) + 4, Y(f(i)) - 9, 'y_' + i, 'end', '', 15);
      return L(20, 230, 465, 230) + o + G(p.one, T(X(.5), 250, 'h') + L(X(0), 230, X(0), Y(f(0)), 'acc') + L(X(1), 230, X(1), Y(f(1)), 'acc')) + F(f, 0, 4.15, X, Y, 'acc') + G(p.lab, t);
    },
    blocks: p => { // 6 + 6 columns. s: how far the upside-down copy has slid into place
      const n = 6, w = 34, u = 24, x = 40, y = 240, off = (1 - p.s) * 216, H = 7; let a = '', b = '';
      for (let i = 0; i < n; i++) { a += Q(x + i * w, y - (i + 1) * u, w - 3, (i + 1) * u, 'fillacc'); b += Q(x + i * w + off, y - H * u, w - 3, (H - i - 1) * u, 'fillacc2'); }
      return a + G(p.o, b) + T(x + 16, y + 20, 'a', 'middle', '', 16) + T(x + 5 * w + 16, y + 20, 'l', 'middle', '', 16) + G(p.d, A(x + n * w + 12, y, x + n * w + 12, y - H * u) + T(x + n * w + 22, y - 80, 'a + l', 'start', 'bold') + T(x + n * w / 2, 60, 'n columns', 'middle', 'bold'));
    },
    sector: p => { const x = 205, y = 138, R = 108, a = p.th, q = [[x, y]]; for (let i = 0; i <= 40; i++) q.push([x + R * cos(a * i / 40), y - R * sin(a * i / 40)]);
      return C(x, y, R, 'soft') + P(q, p.f > .5 ? 'fillacc op' : 'area', 1) + G(p.ar, arc(x, y, R, 0, a, 'thickacc')) + L(x, y, x + R, y) + L(x, y, q[41][0], q[41][1]) + arc(x, y, 26, 0, a) + T(x + 42 * cos(a / 2), y - 42 * sin(a / 2) + 6, 'θ', 'middle', 'bold') + T(x + 58, y + 20, 'r') + G(p.ar, T(x + 122 * cos(a / 2) + 4, y - 122 * sin(a / 2), 'arc', 'start', 'bold')); },
    small: p => { // unit circle seen closer and closer as the angle shrinks
      const a = p.th, R = 175 / tan(a), x = 400 - R, y = 225, X = x + R * cos(a), Y = y - R * sin(a), t = y - R * tan(a), k = 1 / sin(a) * 1;
      return L(max(10, x), y, 455, y) + L(max(10, x), y - (max(10, x) - x) * tan(a), 400 + 18, y - (R + 18) * tan(a)) + G(p.tn, L(400, y, 400, t, 'dash') + T(408, (y + t) / 2 - 8, 'tan θ', 'start', '', 16)) + arc(x, y, R, 0, a, 'thickacc') + L(X, y, X, Y, 'acc2') + T(X - 8, y - 40, 'sin θ', 'end', '', 16) + T(408, y - 26, 'arc = θ', 'start', 'bold', 16) + (x > 0 ? arc(x, y, 34, 0, a) + T(x + 50, y - 50 * tan(a / 2) + 5, 'θ') : T(40, 40, 'θ = ' + a.toFixed(2), 'start', '', 16));
    },
    compound: p => { // a unit line at angle A + B, built from two right-angled triangles
      const a = .52, b = .6, k = 225, x = 90, y = 246, O = [x, y], q = [x + k * cos(b) * cos(a), y - k * cos(b) * sin(a)], z = [q[0] - k * sin(b) * sin(a), q[1] - k * sin(b) * cos(a)], u = [cos(a), -sin(a)], v = [-sin(a), -cos(a)];
      return G(p.low, P([O, [q[0], y], q], 'area', 1) + sq(q[0], y, [-1, 0], [0, -1])) + G(p.top, P([z, [z[0], q[1]], q], 'fillacc op', 1) + arc(q[0], q[1], 0, 0, 0)) + L(30, y, 450, y) + P([O, z], 'acc') + P([O, q, z], 'b') + sq(q[0], q[1], [-u[0], -u[1]], v) + T((x + z[0]) / 2 - 10, (y + z[1]) / 2 - 4, '1', 'end', 'bold') + arc(x, y, 58, 0, a) + T(x + 74 * cos(a / 2), y - 74 * sin(a / 2) + 6, 'A') + arc(x, y, 46, a, a + b) + T(x + 62 * cos(a + b / 2), y - 62 * sin(a + b / 2) + 5, 'B')
        + G(p.s, T((x + q[0]) / 2 + 26, (y + q[1]) / 2 - 2, 'cos B', 'start', '', 16) + T((q[0] + z[0]) / 2 + 8, (q[1] + z[1]) / 2 - 4, 'sin B', 'start', '', 16)) + G(p.low, L(q[0], y, q[0], q[1]) + T(q[0] + 10, (y + q[1]) / 2 + 6, 'cos B sin A', 'start', 'bold', 16)) + G(p.top, L(z[0], q[1], z[0], z[1], 'dash') + L(z[0], q[1], q[0], q[1], 'dash') + arc(z[0], z[1], 30, -PI / 2, -PI / 2 + a) + T(z[0] + 12, z[1] + 46, 'A', 'start', '', 15) + T((q[0] + z[0]) / 2 + 12, (q[1] + z[1]) / 2, 'sin B cos A', 'start', 'bold', 16)) + G(p.all, L(z[0], y, z[0], z[1], 'thickacc') + T(z[0] + 6, z[1] - 10, 'height = sin(A + B)', 'start', 'bold', 16));
    },
    rform: p => { const x = 110, y = 215, X = 360, Y = 75; return P([[x, y], [X, y], [X, Y]], 'soft', 1) + P([[x, y], [X, y], [X, Y]], 'b', 1) + sq(X, y, [-1, 0], [0, -1]) + T(235, 240, 'a', 'middle', 'bold') + T(X + 12, 150, 'b', 'start', 'bold') + G(p.r, T(225, 132, 'R', 'end', 'bold')) + G(p.r, arc(x, y, 50, 0, .51) + T(x + 68, y - 12, 'α')) + G(p.l, T(235, 262, '= R cos α', 'middle', '', 15) + T(X + 12, 172, '= R sin α', 'start', '', 15)); },
    newton: p => { // slide down the tangent, twice
      const f = x => .5 * x * x - .9, d = x => x, X = x => 50 + x * 118, Y = y => 185 - y * 38, x0 = 3.05, n = x => x - f(x) / d(x), x1 = n(x0), x2 = n(x1), tan1 = (a, k) => P([[X(a), Y(f(a))], [mix(X(a), X(n(a)), k), mix(Y(f(a)), 185, k)]], 'acc');
      return L(20, 185, 465, 185) + F(f, 0, 3.3, X, Y, 'b') + G(p.up, L(X(x0), 185, X(x0), Y(f(x0)), 'dash') + T(X(x0) + 9, 95, 'f(x_0)', 'start', '', 16)) + C(X(x0), 185, 5) + T(X(x0), 208, 'x_0', 'middle', 'bold') + G(p.up, C(X(x0), Y(f(x0)), 5)) + G(p.t > 0 ? 1 : 0, tan1(x0, p.t)) + G(p.a, C(X(x1), 185, 5) + T(X(x1), 208, 'x_1', 'middle', 'bold')) + G(p.b, A(X(x1), 226, X(x0), 226) + A(X(x0), 226, X(x1), 226) + T((X(x0) + X(x1)) / 2, 248, 'x_0 − x_1', 'middle', '', 16)) + G(p.u > 0 ? 1 : 0, L(X(x1), 185, X(x1), Y(f(x1)), 'dash') + tan1(x1, p.u)) + G(p.u >= 1 ? 1 : 0, C(X(x2), 185, 5) + T(X(x2) - 4, 208, 'x_2', 'end', 'bold'));
    },
    box: p => { // diagonal of a box, by Pythagoras twice
      const o = [120, 175], a = [330, 175], c = [395, 125], t = [395, 35], s = (x, y) => [x[0] + y[0], x[1] + y[1]], up = [0, -90], bk = [65, -50];
      return P([o, a, s(a, up), s(o, up)], 'dash', 1) + P([a, c, t, s(a, up)], 'dash', 1) + P([s(o, up), s(s(o, up), bk), t], 'dash') + P([o, s(o, bk), c], 'dash') + L(s(o, bk)[0], s(o, bk)[1], s(o, bk)[0], s(o, bk)[1] - 90, 'dash') + G(p.f, P([o, a, c], 'area', 1)) + G(p.v, P([o, c, t], 'fillacc op', 1)) + P([o, a, c], 'acc2') + L(c[0], c[1], t[0], t[1], 'acc2') + T(225, 198, 'x', 'middle', 'bold') + T(372, 164, 'y', 'start', 'bold') + T(404, 86, 'z', 'start', 'bold') + G(p.f, L(o[0], o[1], c[0], c[1], 'acc') + T(262, 142, 'd', 'middle', 'bold')) + G(p.v, L(o[0], o[1], t[0], t[1], 'thickacc') + T(238, 92, 'AB', 'middle', 'bold')) + C(o[0], o[1], 5) + C(t[0], t[1], 5) + T(o[0] - 14, 190, 'A', 'middle', 'bold') + T(t[0] + 14, 32, 'B', 'middle', 'bold');
    },
    addrule: p => { const v = venn(p); return Q(60, 22, 360, 226) + G(p.a, `<path d="${v.Ao}" class="area"/><path d="${v.lens}" class="area"/>`) + G(p.b, `<path d="${v.Bo}" class="area"/><path d="${v.lens}" class="area"/>`) + G(p.l, `<path d="${v.lens}" class="fillacc op"/>`) + C(...v.a, v.R, 'b') + C(...v.b, v.R, 'b') + T(120, 56, 'A', 'middle', 'bold') + T(360, 56, 'B', 'middle', 'bold') + G(p.n, T(240, 141, p.n2 > .5 ? '1' : '2', 'middle', 'bold') + T(145, 141, '1') + T(335, 141, '1')); },
    cond: p => { const v = venn(p); return G(1 - p.k, Q(60, 22, 360, 226) + `<path d="${v.Ao}" class="soft"/>` + C(...v.a, v.R, 'b')) + C(...v.b, v.R, 'soft') + G(p.b, `<path d="${v.Bo}" class="area"/><path d="${v.lens}" class="area"/>`) + G(p.l, `<path d="${v.lens}" class="fillacc op"/>`) + C(...v.b, v.R, 'b') + G(1 - p.k, T(120, 56, 'A', 'middle', 'bold')) + T(360, 56, 'B', 'middle', 'bold') + G(p.l, T(240, 141, 'A∩B', 'middle', 'bold', 16)); },
    orders: p => { // every order of 3 successes in 5 tries. n: how many are showing
      const all = []; for (let a = 0; a < 5; a++) for (let b = a + 1; b < 5; b++) for (let c = b + 1; c < 5; c++) all.push([a, b, c]); let o = ''; const n = Math.round(p.n);
      if (n <= 1) for (let i = 0; i < 5; i++) { const s = all[0].includes(i); o += Q(55 + i * 76, 95, 66, 66, s ? 'fillacc2' : 'soft') + T(88 + i * 76, 135, s ? 'S' : 'F', 'middle', s ? 'inv' : '', 24) + G(p.pr, T(88 + i * 76, 190, s ? 'p' : '1 − p', 'middle', '', 17)); }
      else for (let j = 0; j < n; j++) for (let i = 0; i < 5; i++) { const s = all[j].includes(i), x = 45 + (j / 5 | 0) * 215 + i * 34, y = 22 + (j % 5) * 47; o += Q(x, y, 30, 34, s ? 'fillacc2' : 'soft') + T(x + 15, y + 23, s ? 'S' : 'F', 'middle', s ? 'inv' : '', 16); } return o;
    },
    vt: p => { // velocity–time graph with the area split up
      const x = 80, y = 225, X = 380, u = 80, v = 175; return A(50, y, 460, y) + A(x, 255, x, 15) + T(455, y - 9, 'time', 'end', '', 15) + T(x + 9, 26, 'velocity', 'start', '', 15) + G(p.all, P([[x, y], [x, y - u], [X, y - v], [X, y]], 'area', 1)) + G(p.r, Q(x, y - u, X - x, u, 'area') + T(230, y - 34, 'ut', 'middle', 'bold')) + G(p.t, P([[x, y - u], [X, y - v], [X, y - u]], 'fillacc op', 1) + T(300, y - u - 16, '½ × t × at', 'middle', 'bold', 16)) + L(x, y - u, X, y - v, 'acc') + T(x - 9, y - u + 6, 'u', 'end', 'bold') + L(X, y, X, y - v, 'dash') + T(X, y + 20, 't', 'middle', 'bold') + T(X + 8, y - v + 2, 'v', 'start', 'bold') + G(p.g, L(x, y - u, X, y - u, 'dash') + T(X + 9, y - u - 38, 'at', 'start', 'bold')); },
    proj, slope,
    pulley: p => { const d = p.d * 45, x = 240, a = 95 + d, b = 150 - d, w = (cx, y, h, l) => Q(cx - 26, y, 52, h, 'soft') + T(cx, y + h / 2 + 6, l, 'middle', 'bold'); return C(x, 48, 34, 'soft') + C(x, 48, 4) + L(x, 48, x, 8) + L(x - 34, 48, x - 34, a) + L(x + 34, 48, x + 34, b) + w(x - 34, a, 50, 'M') + w(x + 34, b, 36, 'm') + G(p.f, A(x - 34, a, x - 34, a - 40, 'acc') + A(x + 34, b, x + 34, b - 40, 'acc') + T(x - 44, a - 22, 'T', 'end', 'bold') + T(x + 44, b - 22, 'T', 'start', 'bold') + A(x - 34, a + 50, x - 34, a + 86, 'acc') + A(x + 34, b + 36, x + 34, b + 64, 'acc') + T(x - 44, a + 78, 'Mg', 'end', 'bold') + T(x + 44, b + 60, 'mg', 'start', 'bold')) + G(p.a, A(x - 120, 100, x - 120, 150, 'acc2') + T(x - 130, 130, 'a', 'end', 'bold') + A(x + 120, 150, x + 120, 100, 'acc2') + T(x + 130, 130, 'a', 'start', 'bold')); },
    moment: p => { const x = 70, y = 112, X = 340, th = .85, f = 105, u = [cos(th), -sin(th)], q = ((x - X) * u[0]) , fx = X + q * u[0], fy = y + q * u[1]; return L(x, y, X + 60, y, 'thick') + C(x, y, 7, 'fill') + T(x - 2, y + 28, 'pivot', 'end', '', 16) + A(X, y, X + f * u[0], y + f * u[1], 'acc') + T(X + f * u[0] + 10, y + f * u[1] + 8, 'F', 'start', 'bold') + arc(X, y, 32, 0, th) + T(X + 48, y - 14, 'θ') + A(x + 6, y - 22, X, y - 22) + T((x + X) / 2, y - 32, 'x', 'middle', 'bold') + G(p.l, L(X, y, fx, fy, 'dash')) + G(p.d, L(x, y, fx, fy, 'acc2') + sq(fx, fy, [u[0], u[1]], [(x - fx) / Math.hypot(x - fx, y - fy), (y - fy) / Math.hypot(x - fx, y - fy)]) + T((x + fx) / 2 + 12, (y + fy) / 2 + 4, 'd', 'start', 'bold') + arc(X, y, 30, Math.PI, Math.PI + th) + T(X - 46, y + 25, 'θ', 'middle', '', 16)); },
    ladder: p => { const a = [130, 240], b = [330, 45]; return L(330, 12, 330, 240) + L(40, 240, 370, 240) + L(...a, ...b, 'thick') + G(p.w, A(230, 142.5, 230, 212, 'acc') + T(240, 208, 'W', 'start', 'bold')) + G(p.r, A(...a, 130, 160, 'acc') + T(120, 170, 'R', 'end', 'bold')) + G(p.n, A(...b, 250, 45, 'acc') + T(262, 34, 'N', 'middle', 'bold')) + G(p.f, A(...a, 200, 240, 'acc') + T(196, 260, 'F', 'middle', 'bold')) + arc(130, 240, 34, 0, .77) + T(178, 226, 'θ', 'middle', '', 16) + G(p.m, C(...a, 9, 'dot2') + L(230, 212, 230, 240, 'dash') + T(110, 262, 'pivot', 'middle', '', 15) + L(345, 45, 345, 240, 'dash') + T(352, 150, 'l sin θ', 'start', '', 15) + T(262, 260, '½l cos θ', 'start', '', 15)); },
  };
})();
