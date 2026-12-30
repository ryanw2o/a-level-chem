// What an answer check in a maths content file can use, after the ;; on a line starting "= ".
const erf = z => { // integral of the Normal curve by Simpson's rule, good to about 1e-10
  const n = 400, h = z / n; let s = 0; for (let i = 0; i <= n; i++) s += (i === 0 || i === n ? 1 : i % 2 ? 4 : 2) * Math.exp(-((i * h) ** 2) / 2); return s * h / 3 / Math.sqrt(2 * Math.PI);
};
const Phi = z => z > 9 ? 1 : z < -9 ? 0 : .5 + erf(z);
const R = (f, a, b) => { let l = f(a); if (l * f(b) > 0) throw new Error('R: no change of sign'); for (let i = 0; i < 200; i++) { const m = (a + b) / 2, v = f(m); if (v === 0) return m; if (l * v < 0) b = m; else { a = m; l = v; } } return (a + b) / 2; };
const ncr = (n, r) => { let x = 1; for (let i = 0; i < r; i++) x = x * (n - i) / (i + 1); return x; };
const bin = (n, p, k) => ncr(n, k) * p ** k * (1 - p) ** (n - k);
export const HELP = {
  sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan, atan2: Math.atan2, ln: Math.log, log: Math.log10, exp: Math.exp, sqrt: Math.sqrt, abs: Math.abs, hyp: Math.hypot, PI: Math.PI, deg: Math.PI / 180,
  ncr, bin, binc: (n, p, k) => { let s = 0; for (let i = 0; i <= k; i++) s += bin(n, p, i); return s; }, // P(X = k) and P(X <= k)
  Phi, Zinv: p => R(z => Phi(z) - p, -8, 8), R, // R(f, a, b) is a root between a and b
  I: (f, a, b, n = 4000) => { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; }, // definite integral
  D: (f, x) => (f(x - 2e-3) - 8 * f(x - 1e-3) + 8 * f(x + 1e-3) - f(x + 2e-3)) / 12e-3, // derivative at x
  S: (f, a, b) => { let s = 0; for (let i = a; i <= b; i++) s += f(i); return s; }, // sum
  sum: a => a.reduce((x, y) => x + y, 0),
};
