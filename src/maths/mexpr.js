/* Reads maths typed on a keyboard, such as 3x^2 sin 2x or sqrt(2)/3. Used by the answer boxes, the graph tools and the build (which checks every answer).
   MX.parse(text) gives a tree, MX.fn(tree) a function of { x: 1, ... }, MX.tex(tree) the LaTeX, and MX.same(a, b) compares two expressions. */
(() => {
  const FN = { sin: Math.sin, cos: Math.cos, tan: Math.tan, sec: x => 1 / Math.cos(x), cosec: x => 1 / Math.sin(x), cot: x => 1 / Math.tan(x), arcsin: Math.asin, arccos: Math.acos, arctan: Math.atan, ln: Math.log, log: Math.log10, exp: Math.exp, sqrt: Math.sqrt, abs: Math.abs };
  const ALIAS = { csc: 'cosec', asin: 'arcsin', acos: 'arccos', atan: 'arctan', lg: 'log' }, INV = { sin: 'arcsin', cos: 'arccos', tan: 'arctan' };
  const NAMES = [...Object.keys(FN), ...Object.keys(ALIAS)].sort((a, b) => b.length - a.length);
  const bad = m => { throw new Error(m); };
  function lex(s) {
    s = s.replace(/[−–]/g, '-').replace(/[×·]/g, '*').replace(/÷/g, '/').replace(/√/g, 'sqrt').replace(/π/g, 'pi').replace(/²/g, '^2').replace(/³/g, '^3').replace(/⁻¹/g, '^-1').replace(/[[{]/g, '(').replace(/[\]}]/g, ')').replace(/θ/g, 't').replace(/\*\*/g, '^');
    const out = []; let i = 0, m;
    while (i < s.length) {
      const r = s.slice(i);
      if ((m = r.match(/^\s+/))) { i += m[0].length; continue; }
      if ((m = r.match(/^(\d+\.?\d*|\.\d+)/))) { out.push({ k: 'n', v: +m[0], s: m[0] }); i += m[0].length; continue; }
      if ((m = r.match(/^[a-zA-Z]+/))) {
        const w = m[0], l = w.toLowerCase(), n = NAMES.find(n => l.startsWith(n));
        if (n) { out.push({ k: 'f', v: ALIAS[n] || n }); i += n.length; } else if (l.startsWith('pi')) { out.push({ k: 'c', v: 'pi' }); i += 2; } else { out.push(w[0] === 'e' ? { k: 'c', v: 'e' } : { k: 'v', v: w[0] }); i++; } continue;
      }
      if ('+-*/^()|'.includes(r[0])) { out.push({ k: r[0] }); i++; continue; }
      bad(`I can’t read “${r[0]}”`);
    }
    return out;
  }
  function parse(str) {
    const T = lex(str); let p = 0, bars = 0; if (!T.length) bad('Nothing typed yet');
    const at = k => T[p]?.k === k, eat = k => at(k) && ++p;
    const sum = () => { let a = term(); for (;;) { if (eat('+')) a = ['+', a, term()]; else if (eat('-')) a = ['-', a, term()]; else return a; } };
    const starts = () => T[p] && ('nvcf('.includes(T[p].k) || (at('|') && !bars));
    const term = () => { let a = unary(); for (;;) { if (eat('*')) a = ['*', a, unary()]; else if (eat('/')) a = ['/', a, unary()]; else if (starts()) a = ['*', a, power(), 1]; else return a; } };
    const unary = () => eat('-') ? ['neg', unary()] : eat('+') ? unary() : power();
    const expo = () => eat('-') ? ['neg', expo()] : at('f') ? atom() : atomPow();
    const atomPow = () => { const a = atom(); return eat('^') ? ['^', a, expo()] : a; };
    const power = atomPow;
    const arg = () => { // what a function without brackets applies to: sin 2x is sin(2x), and sin x cos x is sin(x)cos(x)
      if (eat('-')) return ['neg', arg()];
      if (!T[p] || !'nvc'.includes(T[p].k)) bad('Something is missing after a function');
      let a = atomPow(); while (T[p] && 'nvc'.includes(T[p].k)) a = ['*', a, atomPow(), 1]; return a;
    };
    const atom = () => {
      const t = T[p++]; if (!t) bad('The end is missing');
      if (t.k === 'n') return ['n', t.v, t.s]; if (t.k === 'v') return ['v', t.v]; if (t.k === 'c') return ['c', t.v];
      if (t.k === '(') { const o = bars; bars = 0; const a = sum(); bars = o; eat(')') || p >= T.length || bad('Check your brackets'); return ['()', a]; }
      if (t.k === '|') { bars++; const a = sum(); bars--; eat('|') || bad('Close the modulus with |'); return ['f', 'abs', a]; }
      if (t.k === 'f') { let f = t.v, e = null; if (eat('^')) { e = expo(); if (e[0] === 'neg' && e[1][1] === 1 && INV[f]) { f = INV[f]; e = null; } } let a; if (at('(')) a = atom()[1]; else if (at('|')) a = atom(); else a = arg(); const g = ['f', f, a]; return e ? ['^', g, e] : g; }
      bad(p > 1 ? 'Something is missing before “' + t.k + '”' : 'It can’t start with “' + t.k + '”');
    };
    const a = sum(); if (p < T.length) bad('Check your brackets'); return a;
  }
  const ev = (a, o) => { switch (a[0]) {
    case 'n': return a[1]; case 'v': return a[1] in o ? o[a[1]] : NaN; case 'c': return a[1] === 'pi' ? Math.PI : Math.E; case '()': return ev(a[1], o);
    case '+': return ev(a[1], o) + ev(a[2], o); case '-': return ev(a[1], o) - ev(a[2], o); case '*': return ev(a[1], o) * ev(a[2], o); case '/': return ev(a[1], o) / ev(a[2], o); case 'neg': return -ev(a[1], o);
    case 'f': return FN[a[1]](ev(a[2], o));
    case '^': { const b = ev(a[1], o), e = ev(a[2], o); if (b < 0 && !Number.isInteger(e)) { const x = a[2][0] === '()' ? a[2][1] : a[2]; if (x[0] === '/' && x[2][0] === 'n' && x[2][1] % 2 === 1) { const r = Math.abs(b) ** e; return ev(x[1], o) % 2 ? -r : r; } return NaN; } return b ** e; } } };
  const strip = a => a[0] === '()' ? strip(a[1]) : a;
  const tex = a => { switch (a[0]) {
    case 'n': return a[2] ?? String(a[1]); case 'v': return a[1]; case 'c': return a[1] === 'pi' ? '\\pi ' : 'e';
    case '()': return `\\left(${tex(a[1])}\\right)`; case '+': return `${tex(a[1])}+${tex(a[2])}`; case '-': return `${tex(a[1])}-${tex(a[2])}`; case 'neg': return `-${tex(a[1])}`;
    case '*': return a[3] ? (a[2][0] === 'n' ? `${tex(a[1])}\\times ${tex(a[2])}` : `${tex(a[1])}${tex(a[2])}`) : `${tex(a[1])}\\times ${tex(a[2])}`;
    case '/': return `\\frac{${tex(strip(a[1]))}}{${tex(strip(a[2]))}}`;
    case '^': if (a[1][0] === 'f' && a[1][1] !== 'sqrt' && a[1][1] !== 'abs' && a[1][1] !== 'exp') return `${name(a[1][1])}^{${tex(strip(a[2]))}}${inner(a[1][2])}`; return `${a[1][0] === 'f' ? `\\left(${tex(a[1])}\\right)` : tex(a[1])}^{${tex(strip(a[2]))}}`;
    case 'f': return a[1] === 'sqrt' ? `\\sqrt{${tex(strip(a[2]))}}` : a[1] === 'abs' ? `\\left|${tex(strip(a[2]))}\\right|` : a[1] === 'exp' ? `e^{${tex(strip(a[2]))}}` : name(a[1]) + inner(a[2]); } };
  const name = n => n === 'cosec' ? '\\operatorname{cosec}' : `\\${n}`, inner = a => { a = strip(a); return ['n', 'v', 'c'].includes(a[0]) || (a[0] === '*' && a[3] && !/[+f]/.test(JSON.stringify(a).replace(/"/g, ''))) ? ' ' + tex(a) + ' ' : a[0] === 'f' && a[1] === 'abs' ? tex(a) : `\\left(${tex(a)}\\right)`; };
  const vars = (a, s = new Set()) => { if (a[0] === 'v') s.add(a[1]); else a.slice(1).forEach(x => Array.isArray(x) && vars(x, s)); return s; };
  const PTS = [.37, .81, 1.23, 1.71, 2.31, 2.9, 3.7, -.43, -1.19, -2.07, .13, 5.3];
  // plusC: equal apart from a constant
  function same(a, b, plusC) {
    const vs = [...new Set([...vars(a), ...vars(b)])], d = []; let n = 0;
    for (let i = 0; i < PTS.length; i++) { const o = {}; vs.forEach((v, k) => o[v] = PTS[(i + k * 5) % PTS.length] * (k ? 1.1 : 1)); const x = ev(a, o), y = ev(b, o); if (!isFinite(x) && !isFinite(y)) continue; if (!isFinite(x) || !isFinite(y)) { if (o[vs[0]] > 0) return false; continue; } n++; if (plusC) d.push([x - y, Math.abs(x) + Math.abs(y)]); else if (Math.abs(x - y) > 1e-7 * (1 + Math.abs(x) + Math.abs(y))) return false; }
    if (n < 3) return false; if (!plusC) return true;
    const pos = d.slice(0, Math.min(7, d.length)); return pos.every(z => Math.abs(z[0] - pos[0][0]) < 1e-6 * (1 + z[1]));
  }
  const value = s => { try { const t = parse(s); return vars(t).size ? NaN : ev(t, {}); } catch { return NaN; } };
  globalThis.MX = { parse, fn: a => o => ev(a, o), of: s => { const t = parse(s); return x => ev(t, { x }); }, ev, tex, vars, same, value };
})();
