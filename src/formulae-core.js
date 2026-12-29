/* One graph per molecule, drawn as a displayed or skeletal formula. Also used by test/check.mjs. */
(() => {
  // name, family, SMILES (main chain last at each branch), structural formula split where the SMILES atoms split
  const M = `ethane|Alkanes|CC|CH3 CH3
propane|Alkanes|CCC|CH3 CH2 CH3
butane|Alkanes|CCCC|CH3 CH2 CH2 CH3
methylpropane|Alkanes|CC(C)C|CH3 CH(CH3) CH3
pentane|Alkanes|CCCCC|CH3 CH2 CH2 CH2 CH3
2-methylbutane|Alkanes|CC(C)CC|CH3 CH(CH3) CH2 CH3
2,2-dimethylpropane|Alkanes|CC(C)(C)C|C(CH3)4
cyclohexane|Alkanes|C1CCCCC1|C6H12
ethene|Alkenes|C=C|CH2= CH2
propene|Alkenes|C=CC|CH2= CH CH3
but-1-ene|Alkenes|C=CCC|CH2= CH CH2 CH3
E-but-2-ene|Alkenes|CC=CC|CH3 CH= CH CH3
Z-but-2-ene|Alkenes|CC=CC|CH3 CH= CH CH3|Z
methylpropene|Alkenes|C=C(C)C|CH2= C(CH3) CH3
cyclohexene|Alkenes|C1=CCCCC1|C6H10
bromoethane|Halogenoalkanes|CCBr|CH3 CH2 Br
1-chloropropane|Halogenoalkanes|CCCCl|CH3 CH2 CH2 Cl
2-bromopropane|Halogenoalkanes|CC(Br)C|CH3 CHBr CH3
1,2-dibromoethane|Halogenoalkanes|BrCCBr|CH2Br CH2 Br
2-chloro-2-methylpropane|Halogenoalkanes|CC(C)(C)Cl|(CH3)3C Cl
ethanol|Alcohols|CCO|CH3 CH2 OH
propan-1-ol|Alcohols|CCCO|CH3 CH2 CH2 OH
propan-2-ol|Alcohols|CC(O)C|CH3 CH(OH) CH3
butan-2-ol|Alcohols|CC(O)CC|CH3 CH(OH) CH2 CH3
2-methylpropan-2-ol|Alcohols|CC(C)(C)O|(CH3)3C OH
ethane-1,2-diol|Alcohols|OCCO|HO CH2 CH2 OH
cyclohexanol|Alcohols|C1(CCCCC1)O|C6H11 OH
ethanal|Aldehydes and ketones|CC=O|CH3 CHO
propanal|Aldehydes and ketones|CCC=O|CH3 CH2 CHO
propanone|Aldehydes and ketones|CC(=O)C|CH3 CO CH3
butanone|Aldehydes and ketones|CC(=O)CC|CH3 CO CH2 CH3
ethanoic acid|Carboxylic acids|CC(=O)O|CH3 COOH
propanoic acid|Carboxylic acids|CCC(=O)O|CH3 CH2 COOH
2-methylpropanoic acid|Carboxylic acids|CC(C)C(=O)O|CH3 CH(CH3) COOH
2-hydroxypropanoic acid|Carboxylic acids|CC(O)C(=O)O|CH3 CH(OH) COOH
ethyl methanoate|Esters|O=COCC|HCOO CH2 CH3
methyl ethanoate|Esters|CC(=O)OC|CH3 COO CH3
ethyl ethanoate|Esters|CC(=O)OCC|CH3 COO CH2 CH3
methyl propanoate|Esters|CCC(=O)OC|CH3 CH2 COO CH3
ethanoyl chloride|Acid derivatives|CC(=O)Cl|CH3 COCl
ethanoic anhydride|Acid derivatives|CC(=O)OC(=O)C|CH3 COO CO CH3
ethanamide|Acid derivatives|CC(=O)N|CH3 CONH2
N-methylethanamide|Acid derivatives|CC(=O)NC|CH3 CONH CH3
ethylamine|Amines and nitriles|CCN|CH3 CH2 NH2
dimethylamine|Amines and nitriles|CNC|CH3 NH CH3
trimethylamine|Amines and nitriles|CN(C)C|CH3 N(CH3) CH3
propanenitrile|Amines and nitriles|CCC#N|CH3 CH2 CN
2-hydroxypropanenitrile|Amines and nitriles|CC(O)C#N|CH3 CH(OH) CN
glycine|Amino acids|NCC(=O)O|H2N CH2 COOH
alanine|Amino acids|NC(C)C(=O)O|H2N CH(CH3) COOH
benzene|Aromatic compounds|C1=CC=CC=C1|C6H6
methylbenzene|Aromatic compounds|C1(=CC=CC=C1)C|C6H5 CH3
phenol|Aromatic compounds|C1(=CC=CC=C1)O|C6H5 OH
phenylamine|Aromatic compounds|C1(=CC=CC=C1)N|C6H5 NH2
nitrobenzene|Aromatic compounds|C1(=CC=CC=C1)[N+](=O)[O-]|C6H5 NO2
benzoic acid|Aromatic compounds|C1(=CC=CC=C1)C(=O)O|C6H5 COOH
phenylethanone|Aromatic compounds|C1(=CC=CC=C1)C(=O)C|C6H5 CO CH3
benzene-1,4-dicarboxylic acid|Aromatic compounds|C1(=CC=C(C(=O)O)C=C1)C(=O)O|HOOCC6H4COOH`;
  const VAL = { C: 4, N: 3, O: 2, Cl: 1, Br: 1 };
  const count = (s, n = 1, o = {}) => { for (const [, g, gk, e, k] of s.matchAll(/\(([^)]*)\)(\d*)|(Cl|Br|[CHNO])(\d*)/g)) g != null ? count(g, n * (gk || 1), o) : o[e] = (o[e] || 0) + n * (k || 1); return o; };
  const heavy = s => Object.entries(count(s)).reduce((a, [e, n]) => a + (e === 'H' ? 0 : n), 0);
  function parse(sm) {
    const at = [], bd = [], st = [], ring = {}; let prev = -1, ord = 1;
    const bond = (a, b, o) => { bd.push({ a, b, o }); at[a].nb.push(b); at[b].nb.push(a); };
    for (const [t] of sm.matchAll(/\[N\+\]|\[O-\]|Cl|Br|[CNO=#()]|\d/g)) {
      if (t === '(') st.push(prev); else if (t === ')') prev = st.pop(); else if (t === '=') ord = 2; else if (t === '#') ord = 3;
      else if (/\d/.test(t)) { if (ring[t] != null) { bond(ring[t], prev, ord); ord = 1; delete ring[t]; } else ring[t] = prev; }
      else { at.push({ e: t.replace(/[[\]+-]/g, ''), q: t.includes('+') ? 1 : t.includes('-') ? -1 : 0, nb: [] }); if (prev >= 0) bond(prev, at.length - 1, ord); prev = at.length - 1; ord = 1; }
    }
    return finish(at, bd);
  }
  const order = (m, a, b) => m.bd.find(x => x.a === a && x.b === b || x.a === b && x.b === a)?.o || 0;
  function finish(at, bd) {
    at.forEach((a, i) => { a.v = bd.reduce((s, b) => s + (b.a === i || b.b === i ? b.o : 0), 0); a.h = Math.max(0, VAL[a.e] + a.q - a.v); });
    // atoms in the six-membered ring, in order
    let ring = []; const walk = p => { if (ring.length) return; const l = p.at(-1); for (const n of at[l].nb) { if (p.length === 6 && n === p[0]) { ring = p; return; } if (!p.includes(n) && p.length < 6) walk([...p, n]); } }; at.forEach((_, i) => walk([i]));
    return { at, bd, ring };
  }
  const R = Math.PI / 180, go = ([x, y], d, l) => [x + l * Math.cos(d * R), y + l * Math.sin(d * R)];

  /* positions: y points up, bond length about 1 */
  function layout(m, full, Z, ez) {
    const P = [], H = [], seen = new Set(), dir = [];
    const place = (i, p, d, turn, from) => {
      P[i] = p; seen.add(i); dir[i] = d; const a = m.at[i], kids = a.nb.filter(n => n !== from && !seen.has(n)), hs = full ? a.h : 0, n = kids.length + hs;
      const dbl = a.nb.some(b => order(m, i, b) === 2 && m.at[b].e === 'C' && a.e === 'C'), lin = a.nb.some(b => order(m, i, b) === 3);
      const put = (k, g, t, main) => { const cc = full && !main && (m.at[k].nb.length > 1 || m.at[k].e === 'C' || m.at[k].e === 'N'); place(k, go(p, g, cc ? 2 : full && Z && order(m, i, k) === 1 ? 1.7 : 1), g, t, i); };
      if (from == null && n) { // first atom of a chain
        const s = full ? ez ? 60 : 0 : 30; if (full) { const side = hs === 3 ? [180, 90, -90] : dbl || a.e === 'N' ? [120, -120] : hs === 2 ? [90, -90] : [180, 90]; if (a.e === 'O' || hs === 1) side[0] = 180; for (let k = 0; k < hs; k++) H.push([i, go(p, side[k] + s, 1)]); }
        kids.forEach(k => put(k, s, -1, true)); return;
      }
      if (full) {
        const slots = lin || n === 1 && !dbl ? [d] : dbl || (a.e === 'N' && !kids.length) ? [d - 60, d + 60] : n === 2 ? [d, d + 90] : [d, d + 90, d - 90];
        if (dbl && ez && !Z && order(m, i, from) === 2) slots.reverse();
        const main = kids.pop(); const free = [...slots]; if (main != null) { put(main, free.shift(), turn, true); }
        kids.forEach(k => put(k, free.shift(), turn)); for (let k = 0; k < hs; k++) H.push([i, go(p, free.shift(), 1)]);
      } else {
        const t = Z && order(m, i, from) === 2 ? -turn : turn, main = kids.pop(); if (main == null) return;
        if (lin) return put(main, d, turn, true);
        put(main, d + 60 * t, -t, true); if (kids.length === 1) put(kids[0], d - 60 * t, t); else kids.forEach((k, j) => put(k, d - 60 * t + (j ? 30 : -30), t));
      }
    };
    if (m.ring.length) {
      const L = full ? 1.45 : 1, s0 = full ? 0 : 30, ch = m.ring.map((r, k) => s0 + 60 * k); m.ring.forEach((r, k) => { P[r] = go([0, 0], ch[k], L); seen.add(r); });
      m.ring.forEach((r, k) => { const out = m.at[r].nb.filter(n => !m.ring.includes(n)), hs = full ? m.at[r].h : 0, n = out.length + hs; let j = 0; const ang = () => ch[k] + (n === 2 ? (j++ ? 32 : -32) : 0); out.forEach(o => place(o, go(P[r], ang(), full ? 1.15 : 1), ch[k], full ? 1 : -1, r)); for (let q = 0; q < hs; q++) H.push([r, go(P[r], ang(), 1)]); });
    } else place(0, [0, 0], full ? 0 : 30, -1);
    return { P, H };
  }

  const esc = t => t; let uid = 0;
  const NUM = s => s.replace(/(\d+)/g, '<tspan dy="4" font-size=".72em">$1</tspan><tspan dy="-4">\u200b</tspan>');
  /* m: molecule, L: layout, full: displayed */
  function draw(m, L, full, { grp, label = '', pad, scale } = {}) {
    const S = scale || (full ? 40 : 46), { P, H } = L, hide = new Set(), pts = [...P, ...H.map(h => h[1])], f = p => [p[0] * S, -p[1] * S];
    if (!full) m.at.forEach((a, i) => { if (a.q > 0) a.nb.forEach(n => { if (m.at[n].e === 'O') hide.add(n); }); });
    const vis = pts.filter((_, i) => !hide.has(i)), xs = vis.map(p => p[0] * S), ys = vis.map(p => -p[1] * S), pd = pad ?? (full ? 16 : 34), x0 = Math.min(...xs) - pd, y0 = Math.min(...ys) - (full ? 16 : 24), w = Math.max(...xs) + pd - x0, h = Math.max(...ys) + (full ? 16 : 24) - y0;
    const cen = m.ring.length ? m.ring.reduce((s, r) => [s[0] + P[r][0] / 6, s[1] + P[r][1] / 6], [0, 0]) : null;
    const g = i => grp ? ` data-g="${grp[i]}"` : '', lab = i => full || m.at[i].e !== 'C';
    const line = (p, q, o, cutA, cutB, inner, gi) => { let [a, b] = [f(p), f(q)]; const d = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / d, (b[1] - a[1]) / d], n = [-u[1], u[0]]; a = [a[0] + u[0] * cutA, a[1] + u[1] * cutA]; b = [b[0] - u[0] * cutB, b[1] - u[1] * cutB];
      const one = (s, trim = 0) => `<path d="M${(a[0] + n[0] * s + u[0] * trim).toFixed(1)} ${(a[1] + n[1] * s + u[1] * trim).toFixed(1)}L${(b[0] + n[0] * s - u[0] * trim).toFixed(1)} ${(b[1] + n[1] * s - u[1] * trim).toFixed(1)}"${gi}/>`;
      if (o === 1) return one(0); if (o === 3) return one(0) + one(5) + one(-5); if (inner) { const c = f(inner), sd = (c[0] - a[0]) * n[0] + (c[1] - a[1]) * n[1] > 0 ? 1 : -1; return one(0) + one(6 * sd, full ? 2 : 6); } return one(3) + one(-3); };
    let s = '';
    for (const b of m.bd) { if (hide.has(b.a) || hide.has(b.b)) continue; const inR = cen && m.ring.includes(b.a) && m.ring.includes(b.b); let inner = inR ? cen : null;
      if (!inner && !full && b.o === 2 && m.at[b.a].nb.length + m.at[b.b].nb.length > 2 && !lab(b.a) && !lab(b.b)) { const e = [b.a, b.b].flatMap(i => m.at[i].nb.filter(n => n !== b.a && n !== b.b).map(n => P[n])); inner = e[0]; }
      s += line(P[b.a], P[b.b], b.o, lab(b.a) ? 11 : 0, lab(b.b) ? 11 : 0, inner, g(m.at[b.b].e !== 'C' && m.at[b.a].e === 'C' ? b.b : b.a)); }
    H.forEach(([i, p]) => s += line(P[i], p, 1, 11, 9, null, g(i)));
    const tx = (p, t, a = 'middle', dx = 0, dy = 0, gi = '') => { const [x, y] = f(p); return `<text x="${(x + dx).toFixed(1)}" y="${(y + 5.5 + dy).toFixed(1)}" text-anchor="${a}"${gi}>${t}</text>`; };
    m.at.forEach((a, i) => { if (!lab(i) || hide.has(i)) return; const q = a.q ? `<tspan dy="-6" font-size=".72em">${a.q > 0 ? '+' : '−'}</tspan>` : '';
      if (full) return s += tx(P[i], a.e, 'middle', 0, 0, g(i)) + (q ? tx(P[i], a.q > 0 ? '+' : '−', 'start', 6, -8, g(i)) : '');
      const no2 = a.q > 0 && a.nb.some(n => hide.has(n)), t = no2 ? 'NO2' : a.e + (a.h ? 'H' + (a.h > 1 ? a.h : '') : ''), nb = a.nb.filter(n => !hide.has(n)), mx = nb.reduce((z, n) => z + P[n][0] - P[i][0], 0), my = nb.reduce((z, n) => z + P[n][1] - P[i][1], 0);
      if (a.h && nb.length > 1) return s += tx(P[i], a.e, 'middle', 0, 0, g(i)) + tx(P[i], 'H', 'middle', 0, my > 0 ? 15 : -15, g(i));
      if (t.length > 1 && t !== 'Cl' && t !== 'Br' && mx > .2) return s += tx(P[i], NUM(a.h ? 'H' + (a.h > 1 ? a.h : '') + a.e : 'O2N'), 'end', 6, 0, g(i));
      s += a.h || no2 ? tx(P[i], NUM(t), 'start', -6, 0, g(i)) : tx(P[i], t, 'middle', 0, 0, g(i)); });
    H.forEach(([i, p]) => s += tx(p, 'H', 'middle', 0, 0, g(i)));
    return `<svg class="mol" viewBox="${x0.toFixed(1)} ${y0.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}" style="width:${w.toFixed(0)}px" role="img" aria-label="${label}">${s}</svg>`;
  }
  // Are two heavy-atom graphs the same?
  function same(a, b) {
    if (a.at.length !== b.at.length || a.bd.length !== b.bd.length) return false; const n = a.at.length, map = [], used = new Set();
    const ok = (i, j) => a.at[i].e === b.at[j].e && a.at[i].nb.length === b.at[j].nb.length && a.at[i].nb.every(k => k > i || map[k] == null || order(a, i, k) === order(b, j, map[k]));
    const rec = i => { if (i === n) return true; for (let j = 0; j < n; j++) if (!used.has(j) && ok(i, j)) { map[i] = j; used.add(j); if (rec(i + 1)) return true; used.delete(j); map[i] = null; } return false; }; return rec(0);
  }
  const total = m => { const o = {}; m.at.forEach(a => { o[a.e] = (o[a.e] || 0) + 1; o.H = (o.H || 0) + a.h; }); return o; };
  const hill = o => ['C', 'H', 'Br', 'Cl', 'N', 'O'].filter(e => o[e]).map(e => e + (o[e] > 1 ? o[e] : '')).join('');
  const mols = M.split('\n').map(l => { const [name, fam, sm, st, z] = l.split('|'), g = parse(sm), parts = st.split(' '), grp = []; if (name === '1,2-dibromoethane') grp.push(0, 0, 1, 2); else parts.forEach((p, k) => { for (let i = 0; i < heavy(p); i++) grp.push(k); });
    return { name, fam, sm, parts, z: !!z, g, grp, ez: name[1] === '-' && /[EZ]/.test(name[0]), mf: hill(total(g)), full: layout(g, true, z, name[1] === '-' && /[EZ]/.test(name[0])), sk: layout(g, false, z) }; });
  globalThis.FORM = { mols, parse, finish, draw, same, count, heavy, total, hill, order, svg: (m, kind, link) => draw(m.g, kind === 'full' ? m.full : m.sk, kind === 'full', { grp: link ? m.grp : null, label: link ? `${kind === 'full' ? 'Displayed' : 'Skeletal'} formula of ${m.name}` : `${kind === 'full' ? 'A displayed' : 'A skeletal'} formula` }), text: (m, link) => '<span class="stf">' + m.parts.map((p, k) => `<span${link ? ` data-g="${k}"` : ''}>${p.replace(/(\d+)/g, '<sub>$1</sub>')}</span>`).join('') + '</span>' };
})();
