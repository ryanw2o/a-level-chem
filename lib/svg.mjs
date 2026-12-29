// Drawing helpers for molecules, mechanisms and graphs. Everything uses CSS classes so it follows the theme.
const r1 = n => Math.round(n * 10) / 10;
const escT = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
// text with H_2O / Cl^- notation
export function rich(t) {
  let out = '', dy = 0;
  for (const m of t.matchAll(/([_^])(\{[^}]*\}|.)|([^_^]+)/g)) {
    if (m[3]) { out += `<tspan${dy ? ` dy="${-dy}"` : ''}>${escT(m[3])}</tspan>`; dy = 0; }
    else {
      const d = m[1] === '_' ? 4 : -6; const v = m[2].replace(/[{}]/g, '').replace(/-/g, '\u2212');
      out += `<tspan font-size=".72em" dy="${d - dy}">${escT(v)}</tspan>`; dy = d;
    }
  }
  return out;
}
const plainLen = t => { const p = t.replace(/[_^](\{[^}]*\}|.)/g, (_, a) => '\u0001'.repeat(a.replace(/[{}]/g, '').length)); return [...p].reduce((s, c) => s + (c === '\u0001' ? .43 : /[il.,: ]/.test(c) ? .3 : .62), 0); };
export const T = (x, y, t, o = {}) => `<text x="${r1(x)}" y="${r1(y)}" class="${o.c || ''}" text-anchor="${o.a || 'middle'}"${o.s ? ` font-size="${o.s}"` : ''}${o.r ? ` transform="rotate(${o.r} ${x} ${y})"` : ''}>${rich(t)}</text>`;
export const line = (x1, y1, x2, y2, c = 'b') => `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" class="${c}"/>`;
export const path = (d, c = 'b') => `<path d="${d}" class="${c}"/>`;
export const circ = (x, y, r, c = 'b') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" class="${c}"/>`;
export const rect = (x, y, w, h, c = 'b', rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" class="${c}"/>`;
export const svg = (w, h, body, label, x = 0, y = 0) => `<svg viewBox="${x} ${y} ${w} ${h}" width="${w}" role="img" aria-label="${escT(label).replace(/"/g, '&quot;')}">${body}</svg>`;

const FS = 17;
// atoms: {id:[x,y,label,{ch,d,anchor}]}  bonds: [a,b,order|'w'|'h'|'d']
export function mol(atoms, bonds) {
  let o = '';
  const trim = (a, dx, dy) => {
    const lab = a[2]; if (!lab) return 0;
    const an = a[3]?.anchor, L = Math.hypot(dx, dy), ux = Math.abs(dx / L), uy = Math.abs(dy / L);
    const hw = an ? 7 : plainLen(lab) * FS / 2 + 2, hh = 9.5;
    return Math.min(ux > .01 ? hw / ux : 1e9, uy > .01 ? hh / uy : 1e9) + 1;
  };
  for (const [p, q, n = 1] of bonds) {
    const A = atoms[p], B = atoms[q]; if (!A || !B) throw new Error('mol: ' + p + q);
    const dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
    const ta = trim(A, dx, dy), tb = trim(B, dx, dy);
    const x1 = A[0] + ux * ta, y1 = A[1] + uy * ta, x2 = B[0] - ux * tb, y2 = B[1] - uy * tb;
    const off = k => line(x1 - uy * k, y1 + ux * k, x2 - uy * k, y2 + ux * k);
    if (n === 1) o += off(0);
    if (n === 2) o += off(3) + off(-3);
    if (n === 3) o += off(0) + off(4.5) + off(-4.5);
    if (n === 'w') o += `<path class="fill" d="M${r1(x1)} ${r1(y1)}L${r1(x2 - uy * 5)} ${r1(y2 + ux * 5)}L${r1(x2 + uy * 5)} ${r1(y2 - ux * 5)}Z"/>`;
    if (n === 'h') for (let i = 1; i <= 6; i++) { const f = i / 6, k = 5 * f; const x = x1 + (x2 - x1) * f, y = y1 + (y2 - y1) * f; o += line(x - uy * k, y + ux * k, x + uy * k, y - ux * k); }
    if (n === 'd') o += line(x1, y1, x2, y2, 'dash');
    if (n === '>') o += line(x1, y1, x2, y2) + head(x2, y2, ux, uy, 'fill', 8);
  }
  for (const k in atoms) {
    const [x, y, lab, q = {}] = atoms[k]; if (!lab) continue;
    const an = q.anchor;
    o += T(an === 'end' ? x + 6 : an === 'start' ? x - 6 : x, y + 6, lab, { a: an, c: q.c });
    if (q.d) o += T(x + (q.dx ?? 15), y + (q.dy ?? -9), q.d === '+' ? 'δ+' : 'δ−', { s: 12, c: 'mut' });
    if (q.ch) o += T(x + (q.dx ?? 13), y + (q.dy ?? -7), q.ch === '+' ? '+' : '−', { s: 17, c: 'bold' });
  }
  return o;
}
function head(x, y, ux, uy, c, s = 9) { return `<path class="${c}" d="M${r1(x)} ${r1(y)}L${r1(x - ux * s - uy * s * .45)} ${r1(y - uy * s + ux * s * .45)}L${r1(x - ux * s + uy * s * .45)} ${r1(y - uy * s - ux * s * .45)}Z"/>`; }
export const lp = (x, y, ang = 0) => { const a = ang * Math.PI / 180, dx = Math.cos(a) * 3.4, dy = Math.sin(a) * 3.4; return circ(x - dx, y - dy, 1.9, 'lp') + circ(x + dx, y + dy, 1.9, 'lp'); };
// curly arrow. bend>0 curves to the left of travel
export function curl(x1, y1, x2, y2, bend = 20) {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), cx = (x1 + x2) / 2 + dy / L * bend * 1.6, cy = (y1 + y2) / 2 - dx / L * bend * 1.6;
  const tx = x2 - cx, ty = y2 - cy, l = Math.hypot(tx, ty);
  return `<path class="curl" d="M${r1(x1)} ${r1(y1)}Q${r1(cx)} ${r1(cy)} ${r1(x2 - tx / l * 6)} ${r1(y2 - ty / l * 6)}"/>` + head(x2, y2, tx / l, ty / l, 'curlh', 9);
}
export const arrow = (x1, y1, x2, y2, c = 'b') => { const L = Math.hypot(x2 - x1, y2 - y1); return line(x1, y1, x2, y2, c) + head(x2, y2, (x2 - x1) / L, (y2 - y1) / L, c.includes('acc') ? 'accf' : 'fill', 9); };
export const hex = (cx, cy, r = 38) => Array.from({ length: 6 }, (_, i) => { const a = (i * 60 - 90) * Math.PI / 180; return [r1(cx + r * Math.cos(a)), r1(cy + r * Math.sin(a))]; });
export const benzene = (cx, cy, r = 38) => path('M' + hex(cx, cy, r).map(p => p.join(' ')).join('L') + 'Z') + circ(cx, cy, r * .6);
// simple axes with optional curve(s)
export function axes(x, y, w, h, xl, yl) {
  return arrow(x, y + h, x, y) + arrow(x, y + h, x + w, y + h) + T(x + w / 2, y + h + 22, xl, { s: 14 }) + T(x - 14, y + h / 2, yl, { s: 14, r: -90 });
}
export const curve = (fn, x0, x1, n = 60, c = 'acc') => { let d = ''; for (let i = 0; i <= n; i++) { const t = x0 + (x1 - x0) * i / n, [x, y] = fn(t); d += (i ? 'L' : 'M') + r1(x) + ' ' + r1(y); } return path(d, c); };
