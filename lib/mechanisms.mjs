import { mol, lp, curl, T, svg, path, hex, benzene, circ, line } from './svg.mjs';
const S = (cap, body, w = 330, h = 210, label) => ({ cap, svg: svg(w, h, body, label || cap.replace(/[~*$]/g, '')) });

/* ---------- nucleophilic substitution ---------- */
function sn(nu) {
  const hal = { c: [170, 95, 'C', { d: '+', dx: 13, dy: -8 }], me: [105, 95, 'H_3C'], h1: [170, 45, 'H'], h2: [170, 145, 'H'], br: [240, 95, 'Br', { d: '-', dx: 20 }] };
  const bs = [['c', 'me'], ['c', 'h1'], ['c', 'h2'], ['c', 'br']];
  const a = mol(hal, bs) + curl(202, 90, 236, 82, 16);
  const nuDraw = { OH: T(74, 178, 'HO^-') + lp(101, 168, 60), CN: T(68, 178, 'N≡C^-') + lp(101, 168, 60), NH3: T(82, 176, 'H_3N') + lp(105, 170, 90) }[nu];
  const s1 = S({ OH: 'The lone pair on ~OH^-~ attacks the δ+ carbon. As the new C–O bond forms, the C–Br bond breaks and both its electrons go to bromine.', CN: 'The lone pair on the **carbon** of ~CN^-~ attacks the δ+ carbon. The C–Br bond breaks and both electrons go to bromine.', NH3: 'The lone pair on nitrogen attacks the δ+ carbon. The C–Br bond breaks and both electrons go to bromine.' }[nu],
    a + nuDraw + curl(nu === 'NH3' ? 110 : 108, 160, 161, 105, 14));
  if (nu !== 'NH3') {
    const lab = nu === 'OH' ? 'OH' : 'C≡N';
    return [s1, S(nu === 'OH' ? 'The products are ethanol, an alcohol, and a bromide ion.' : 'The products are propanenitrile and a bromide ion. The carbon chain is now one carbon longer.',
      mol({ c: [120, 95, 'C'], me: [55, 95, 'H_3C'], h1: [120, 45, 'H'], h2: [120, 145, 'H'], x: [nu === 'OH' ? 185 : 193, 95, lab] }, [['c', 'me'], ['c', 'h1'], ['c', 'h2'], ['c', 'x']]) + T(240, 101, '+') + T(284, 101, 'Br^-') + lp(284, 84))];
  }
  const nplus = { c: [110, 95, 'C'], me: [45, 95, 'H_3C'], h1: [110, 45, 'H'], h2: [110, 145, 'H'], n: [175, 95, 'N', { ch: '+', dx: 12, dy: -10 }], a: [175, 45, 'H'], b: [175, 145, 'H'], d: [235, 95, 'H'] };
  return [s1, S('Nitrogen now has a positive charge. A second ammonia molecule removes ~H^+~, and the N–H bonding pair returns to nitrogen.',
    mol(nplus, [['c', 'me'], ['c', 'h1'], ['c', 'h2'], ['c', 'n'], ['n', 'a'], ['n', 'b'], ['n', 'd']]) + T(292, 165, 'NH_3') + lp(268, 160, 90) + curl(262, 156, 240, 107, 12) + curl(206, 100, 186, 108, 13)),
  S('The products are ethylamine and ammonium bromide. Excess ammonia is used so that the amine is less likely to react again.',
    mol({ c: [100, 95, 'C'], me: [38, 95, 'H_3C'], h1: [100, 45, 'H'], h2: [100, 145, 'H'], n: [170, 95, 'NH_2'] }, [['c', 'me'], ['c', 'h1'], ['c', 'h2'], ['c', 'n']]) + T(212, 101, '+') + T(268, 101, 'NH_4^+  Br^-'))];
}

/* ---------- elimination from 2-bromopropane ---------- */
const e2 = [S('~OH^-~ acts as a **base** and takes a hydrogen from the carbon next to the C–Br carbon. The C–H pair becomes the second C–C bond, and the C–Br bond breaks. All three arrows go in one step.',
  mol({ c1: [130, 110, 'C'], c2: [200, 110, 'C'], h: [130, 55, 'H'], h2: [78, 110, 'H'], h3: [130, 162, 'H'], br: [200, 170, 'Br'], h4: [200, 55, 'H'], me: [265, 110, 'CH_3'] }, [['c1', 'h'], ['c1', 'h2'], ['c1', 'h3'], ['c1', 'c2'], ['c2', 'br'], ['c2', 'h4'], ['c2', 'me']])
  + T(58, 40, 'HO^-') + lp(82, 32, 90) + curl(88, 31, 120, 47, 12) + curl(134, 82, 164, 104, 14) + curl(205, 138, 216, 160, 14)),
S('The products are propene, water and a bromide ion.',
  mol({ c1: [90, 95, 'C'], c2: [155, 95, 'C'], a: [50, 55, 'H'], b: [50, 135, 'H'], c: [195, 55, 'H'], d: [200, 135, 'CH_3'] }, [['c1', 'c2', 2], ['c1', 'a'], ['c1', 'b'], ['c2', 'c'], ['c2', 'd']]) + T(272, 101, '+ H_2O + Br^-'))];

/* ---------- electrophilic addition ---------- */
function ea(E) {
  const [p, q, me] = { HBr: ['H', 'Br', 1], Br2: ['Br', 'Br', 0], H2SO4: ['H', 'OSO_3H', 0] }[E];
  const L = me ? 'H_3C' : 'H';
  const s1 = S({ HBr: 'The electron pair in the C=C bond attracts the δ+ hydrogen of H–Br and forms a bond to it. The H–Br bond breaks and both electrons go to bromine.', Br2: 'As ~Br2~ approaches, the electron-rich C=C bond repels the Br–Br electrons and **induces a dipole**. The C=C pair attacks the δ+ bromine.', H2SO4: 'The C=C pair attacks the δ+ hydrogen of concentrated sulfuric acid. The O–H bond breaks and both electrons go to oxygen.' }[E],
    mol({ a: [115, 135, 'C'], b: [185, 135, 'C'], l1: [72, 100, L], l2: [75, 172, 'H'], r1: [228, 105, 'H'], r2: [225, 172, 'H'], p: [150, 58, p, { d: '+', dx: -17, dy: -6 }], q: [E === 'H2SO4' ? 236 : 218, 58, q, { d: '-', dx: E === 'H2SO4' ? 40 : 20 }] }, [['a', 'b', 2], ['a', 'l1'], ['a', 'l2'], ['b', 'r1'], ['b', 'r2'], ['p', 'q']])
    + curl(150, 129, 150, 70, 16) + curl(E === 'H2SO4' ? 180 : 182, 52, E === 'H2SO4' ? 206 : 208, 46, 14));
  const cat = { a: [120, 100, 'C', { ch: '+', dx: 13, dy: -9 }], b: [190, 100, 'C'], l1: [60, 100, L], l2: [120, 150, 'H'], r1: [190, 50, p], r2: [190, 150, 'H'], r3: [245, 100, 'H'] };
  const nuL = { HBr: 'Br^-', Br2: 'Br^-', H2SO4: '^-OSO_3H' }[E];
  const s2 = S(me ? 'This leaves a carbocation. The **secondary** carbocation forms in preference to the primary one because it is more stable. The bromide lone pair then attacks the positive carbon.' : `This leaves a carbocation, and the lone pair on ${E === 'Br2' ? '~Br^-~' : '~HSO4^-~'} attacks the positive carbon.`,
    mol(cat, [['a', 'b'], ['a', 'l1'], ['a', 'l2'], ['b', 'r1'], ['b', 'r2'], ['b', 'r3']]) + T(E === 'H2SO4' ? 60 : 62, 40, nuL) + lp(E === 'H2SO4' ? 34 : 84, E === 'H2SO4' ? 54 : 32, E === 'H2SO4' ? 0 : 90) + (E === 'H2SO4' ? curl(38, 60, 110, 92, -4) : curl(90, 34, 117, 87, 14)));
  const pr = { ...cat, a: [120, 100, 'C'], n: [120, 50, E === 'H2SO4' ? 'O' : 'Br'] }; if (E === 'H2SO4') { pr.n = [120, 50, 'OSO_3H']; }
  const s3 = S({ HBr: 'The major product is 2-bromopropane. The minor product, 1-bromopropane, forms through the less stable primary carbocation.', Br2: 'The product is 1,2-dibromoethane. The orange bromine water is decolourised, which is the test for C=C.', H2SO4: 'The product is ethyl hydrogensulfate. Warming it with water gives ethanol and regenerates the sulfuric acid.' }[E],
    mol(pr, [['a', 'b'], ['a', 'l1'], ['a', 'l2'], ['a', 'n'], ['b', 'r1'], ['b', 'r2'], ['b', 'r3']]));
  return [s1, s2, s3];
}

/* ---------- alcohols ---------- */
const dehyd = [S('A lone pair on the oxygen of ethanol accepts ~H^+~ from the acid catalyst.',
  mol({ a: [110, 110, 'C'], b: [180, 110, 'C'], h1: [55, 110, 'H'], h2: [110, 60, 'H'], h3: [110, 160, 'H'], h4: [235, 110, 'H'], h5: [180, 160, 'H'], o: [180, 55, 'O'], ho: [230, 38, 'H'] }, [['a', 'b'], ['a', 'h1'], ['a', 'h2'], ['a', 'h3'], ['b', 'h4'], ['b', 'h5'], ['b', 'o'], ['o', 'ho']]) + lp(180, 39, 0) + T(118, 26, 'H^+') + curl(174, 34, 131, 22, -12)),
S('The C–O bond breaks and both electrons go to the positive oxygen. Water leaves.',
  mol({ a: [110, 110, 'C'], b: [180, 110, 'C'], h1: [55, 110, 'H'], h2: [110, 60, 'H'], h3: [110, 160, 'H'], h4: [235, 110, 'H'], h5: [180, 160, 'H'], o: [180, 52, 'O', { ch: '+', dx: -13, dy: -9 }], ho: [230, 35, 'H'], hp: [180, 14, 'H'] }, [['a', 'b'], ['a', 'h1'], ['a', 'h2'], ['a', 'h3'], ['b', 'h4'], ['b', 'h5'], ['b', 'o'], ['o', 'ho'], ['o', 'hp']]) + curl(185, 82, 192, 62, -14)),
S('The carbocation loses ~H^+~. The C–H bonding pair becomes the second bond of C=C, and the catalyst is regenerated.',
  mol({ a: [110, 110, 'C'], b: [180, 110, 'C', { ch: '+', dx: 13, dy: -9 }], h1: [55, 110, 'H'], h2: [110, 60, 'H'], h3: [110, 160, 'H'], h4: [235, 110, 'H'], h5: [180, 160, 'H'] }, [['a', 'b'], ['a', 'h1'], ['a', 'h2'], ['a', 'h3'], ['b', 'h4'], ['b', 'h5']]) + curl(115, 86, 145, 103, 14)),
S('The products are ethene and water, with ~H^+~ released to react again.',
  mol({ c1: [90, 95, 'C'], c2: [160, 95, 'C'], a: [50, 55, 'H'], b: [50, 135, 'H'], c: [200, 55, 'H'], d: [200, 135, 'H'] }, [['c1', 'c2', 2], ['c1', 'a'], ['c1', 'b'], ['c2', 'c'], ['c2', 'd']]) + T(268, 101, '+ H_2O + H^+'))];
const hydr = [S('The electron pair in the C=C bond of ethene attacks ~H^+~ from the phosphoric acid catalyst.',
  mol({ a: [115, 125, 'C'], b: [185, 125, 'C'], l1: [75, 90, 'H'], l2: [75, 162, 'H'], r1: [225, 90, 'H'], r2: [225, 162, 'H'] }, [['a', 'b', 2], ['a', 'l1'], ['a', 'l2'], ['b', 'r1'], ['b', 'r2']]) + T(152, 45, 'H^+') + curl(150, 119, 148, 54, 16)),
S('A lone pair on the oxygen of a water (steam) molecule attacks the carbocation.',
  mol({ a: [120, 110, 'C', { ch: '+', dx: 13, dy: -9 }], b: [190, 110, 'C'], l1: [65, 110, 'H'], l2: [120, 160, 'H'], r1: [190, 60, 'H'], r2: [190, 160, 'H'], r3: [245, 110, 'H'] }, [['a', 'b'], ['a', 'l1'], ['a', 'l2'], ['b', 'r1'], ['b', 'r2'], ['b', 'r3']]) + T(62, 40, 'H_2O') + lp(86, 35, 90) + curl(92, 36, 117, 97, 14)),
S('The positively charged oxygen loses ~H^+~, which regenerates the catalyst.',
  mol({ a: [120, 110, 'C'], b: [190, 110, 'C'], l1: [65, 110, 'H'], l2: [120, 160, 'H'], r1: [190, 60, 'H'], r2: [190, 160, 'H'], r3: [245, 110, 'H'], o: [120, 55, 'O', { ch: '+', dx: 13, dy: -9 }], h1: [70, 38, 'H'], h2: [120, 14, 'H'] }, [['a', 'b'], ['a', 'l1'], ['a', 'l2'], ['a', 'o'], ['o', 'h1'], ['o', 'h2'], ['b', 'r1'], ['b', 'r2'], ['b', 'r3']]) + curl(95, 50, 110, 64, -16)),
S('The product is ethanol.', mol({ a: [120, 100, 'C'], b: [190, 100, 'C'], l1: [65, 100, 'H'], l2: [120, 150, 'H'], r1: [190, 50, 'H'], r2: [190, 150, 'H'], r3: [245, 100, 'H'], o: [120, 48, 'OH'] }, [['a', 'b'], ['a', 'l1'], ['a', 'l2'], ['a', 'o'], ['b', 'r1'], ['b', 'r2'], ['b', 'r3']]) + T(290, 106, '+ H^+'))];

/* ---------- nucleophilic addition ---------- */
function na(nu) {
  const n = nu === 'CN' ? 'N≡C^-' : 'H^-';
  return [S(nu === 'CN' ? 'The lone pair on the carbon of ~CN^-~ attacks the δ+ carbonyl carbon. The π pair of C=O moves onto oxygen. The C=O group is planar, so attack from above or below is equally likely.' : '~NaBH4~ supplies ~H^-~, the hydride ion. Its lone pair attacks the δ+ carbonyl carbon, and the π pair of C=O moves onto oxygen.',
    mol({ c: [175, 110, 'C', { d: '+', dx: 21, dy: -4 }], me: [110, 145, 'H_3C'], h: [230, 145, 'H'], o: [175, 48, 'O', { d: '-', dx: 17 }] }, [['c', 'me'], ['c', 'h'], ['c', 'o', 2]]) + T(75, 86, n) + lp(nu === 'CN' ? 102 : 92, 78, 90) + curl(nu === 'CN' ? 108 : 98, 78, 164, 104, 16) + curl(181, 80, 187, 60, -16)),
  S('A lone pair on the negative oxygen takes ~H^+~ from the acid or from water.',
    mol({ c: [160, 110, 'C'], me: [95, 110, 'H_3C'], h: [160, 160, 'H'], o: [160, 55, 'O', { ch: '-', dx: 14 }], n: [nu === 'CN' ? 230 : 215, 110, nu === 'CN' ? 'C≡N' : 'H'] }, [['c', 'me'], ['c', 'h'], ['c', 'o'], ['c', 'n']]) + lp(160, 39, 0) + T(82, 30, 'H^+') + curl(154, 34, 96, 26, -12)),
  S(nu === 'CN' ? 'The product is 2-hydroxypropanenitrile. It has a chiral carbon and forms as a **racemic mixture**.' : 'The product is ethanol, a primary alcohol. Ketones give secondary alcohols.',
    mol({ c: [150, 105, 'C'], me: [85, 105, 'H_3C'], h: [150, 155, 'H'], o: [150, 52, 'OH'], n: [nu === 'CN' ? 220 : 205, 105, nu === 'CN' ? 'C≡N' : 'H'] }, [['c', 'me'], ['c', 'h'], ['c', 'o'], ['c', 'n']]))];
}

/* ---------- nucleophilic addition-elimination ---------- */
function ae(k) {
  const N = { H2O: ['O', 'H', 'H', 'water', 'ethanoic acid', 'OH'], ROH: ['O', 'H', 'CH_2CH_3', 'ethanol', 'ethyl ethanoate', 'OCH_2CH_3'], NH3: ['N', 'H', 'H', 'ammonia', 'ethanamide', 'NH_2'], RNH2: ['N', 'H', 'CH_3', 'methylamine', '*N*-methylethanamide', 'NHCH_3'] }[k];
  const hasN = N[0] === 'N';
  const nuA = { x: [175, 180, N[0]], a: [130, 200, 'H'], b: [N[2].length > 1 ? 238 : 220, 200, N[2]] }; const nb = [['x', 'a'], ['x', 'b']];
  if (hasN) { nuA.d = [175, 226, 'H']; nb.push(['x', 'd']); }
  const s1 = S(`A lone pair on the ${hasN ? 'nitrogen' : 'oxygen'} of ${N[3]} attacks the δ+ carbonyl carbon. The π pair of C=O moves onto oxygen. This is the **addition** stage.`,
    mol({ c: [175, 100, 'C', { d: '+', dx: 14, dy: 17 }], o: [175, 38, 'O'], me: [105, 100, 'H_3C'], cl: [245, 100, 'Cl'], ...nuA }, [['c', 'o', 2], ['c', 'me'], ['c', 'cl'], ...nb]) + lp(175, 162, 0) + curl(172, 156, 168, 113, 14) + curl(181, 70, 187, 50, -16), 330, 240);
  const t = { c: [165, 105, 'C'], o: [165, 50, 'O', { ch: '-', dx: -15 }], me: [100, 105, 'H_3C'], cl: [235, 105, 'Cl'], x: [165, 165, N[0], { ch: '+', dx: 13, dy: -9 }], a: [110, 185, 'H'], b: [N[2].length > 1 ? 232 : 212, 185, N[2]] };
  if (hasN) t.d = [165, 216, 'H'];
  const s2 = S(`The C=O bond re-forms and the C–Cl bond breaks, so chloride leaves. This is the **elimination** stage. The positive ${hasN ? 'nitrogen' : 'oxygen'} loses ~H^+~.`,
    mol(t, [['c', 'o'], ['c', 'me'], ['c', 'cl'], ['c', 'x'], ['x', 'a'], ['x', 'b'], ...(hasN ? [['x', 'd']] : [])]) + lp(182, 50, 90) + curl(188, 54, 171, 78, 14) + curl(198, 100, 230, 92, 14) + curl(136, 172, 156, 157, 14), 330, 240);
  const s3 = S(`The products are ${N[4]} and ${hasN ? 'HCl, which reacts with more ' + N[3] + ' to form a salt' : 'HCl, seen as misty white fumes'}.`,
    mol({ c: [135, 105, 'C'], o: [135, 45, 'O'], me: [70, 105, 'H_3C'], x: [N[5].length > 4 ? 222 : 200, 105, N[5]] }, [['c', 'o', 2], ['c', 'me'], ['c', 'x']]) + T(300, 111, '+ HCl', {}), 340, 170);
  return [s1, s2, s3];
}

/* ---------- electrophilic substitution ---------- */
function es(k) {
  const [E, sub, W] = k === 'NO2' ? ['^+NO_2', 'NO_2', 212] : ['CH_3C^+=O', 'COCH_3', 226];
  const c = [130, 120], P = hex(...c, 42);
  const s1 = S(k === 'NO2' ? 'Two of the delocalised electrons in the ring attack the nitronium ion, ~NO2^+~, and form a new C–N bond.' : 'Two of the delocalised electrons in the ring attack the positive carbon of the acylium ion, ~CH3CO^+~.',
    benzene(...c, 42) + T(k === 'NO2' ? 226 : 240, 52, E) + (k === 'NO2' ? curl(145, 100, 200, 56, 16) : curl(145, 100, 238, 62, -14)));
  // horseshoe open towards top vertex
  const arc = (() => { const R = 25, a0 = -90 + 42, a1 = -90 - 42 + 360, p = a => [c[0] + R * Math.cos(a * Math.PI / 180), c[1] + R * Math.sin(a * Math.PI / 180)]; const [x0, y0] = p(a0), [x1, y1] = p(a1); return `M${x0.toFixed(1)} ${y0.toFixed(1)}A${R} ${R} 0 1 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`; })();
  const s2 = S('The intermediate has a broken ring of delocalisation and a positive charge. The C–H bond breaks and its electrons return to the ring, which restores the stable delocalised system.',
    path('M' + P.map(p => p.join(' ')).join('L') + 'Z') + path(arc) + T(c[0], c[1] + 7, '+', { c: 'bold' }) + mol({ v: [P[0][0], P[0][1], ''], h: [95, 42, 'H'], e: [k === 'NO2' ? 172 : 180, 42, sub] }, [['v', 'h'], ['v', 'e']]) + curl(110, 62, 121, 96, -16));
  const s3 = S(k === 'NO2' ? 'The products are nitrobenzene and ~H^+~. The ~H^+~ reacts with ~HSO4^-~ to regenerate the ~H2SO4~ catalyst.' : 'The products are phenylethanone and ~H^+~. The ~H^+~ reacts with ~AlCl4^-~ to give HCl and regenerate ~AlCl3~.',
    benzene(...c, 42) + mol({ v: [P[0][0], P[0][1], ''], e: [130, 38, sub] }, [['v', 'e']]) + T(225, 126, '+ H^+'));
  return [s1, s2, s3];
}

export const MECH = [
  { id: 'sn-oh', t: 'Halogenoalkane + hydroxide', type: 'Nucleophilic substitution', topic: 'halogenoalkanes', eq: '~CH3CH2Br + OH^- -> CH3CH2OH + Br^-~', cond: 'Warm **aqueous** NaOH or KOH, under reflux', steps: sn('OH') },
  { id: 'sn-cn', t: 'Halogenoalkane + cyanide', type: 'Nucleophilic substitution', topic: 'halogenoalkanes', eq: '~CH3CH2Br + CN^- -> CH3CH2CN + Br^-~', cond: 'Warm KCN in aqueous ethanol, under reflux', steps: sn('CN') },
  { id: 'sn-nh3', t: 'Halogenoalkane + ammonia', type: 'Nucleophilic substitution', topic: 'halogenoalkanes', eq: '~CH3CH2Br + 2NH3 -> CH3CH2NH2 + NH4Br~', cond: 'Excess concentrated ammonia in ethanol, heated under pressure', steps: sn('NH3') },
  { id: 'e2', t: 'Halogenoalkane to alkene', type: 'Elimination', topic: 'halogenoalkanes', eq: '~CH3CHBrCH3 + OH^- -> CH3CH=CH2 + H2O + Br^-~', cond: 'Hot KOH in **ethanol**', steps: e2 },
  { id: 'ea-hbr', t: 'Propene + hydrogen bromide', type: 'Electrophilic addition', topic: 'alkenes', eq: '~CH3CH=CH2 + HBr -> CH3CHBrCH3~', cond: 'Room temperature', steps: ea('HBr') },
  { id: 'ea-br2', t: 'Ethene + bromine', type: 'Electrophilic addition', topic: 'alkenes', eq: '~CH2=CH2 + Br2 -> CH2BrCH2Br~', cond: 'Room temperature', steps: ea('Br2') },
  { id: 'ea-h2so4', t: 'Ethene + sulfuric acid', type: 'Electrophilic addition', topic: 'alkenes', eq: '~CH2=CH2 + H2SO4 -> CH3CH2OSO3H~', cond: 'Cold, concentrated ~H2SO4~', steps: ea('H2SO4') },
  { id: 'hydration', t: 'Ethene + steam', type: 'Acid-catalysed hydration', topic: 'alcohols', eq: '~CH2=CH2 + H2O <=> CH3CH2OH~', cond: 'Concentrated ~H3PO4~ catalyst, about 300 °C and 60 atm', steps: hydr },
  { id: 'dehydration', t: 'Alcohol to alkene', type: 'Acid-catalysed elimination', topic: 'alcohols', eq: '~CH3CH2OH -> CH2=CH2 + H2O~', cond: 'Concentrated ~H2SO4~ or ~H3PO4~, heated', steps: dehyd },
  { id: 'na-hcn', t: 'Aldehyde + KCN then acid', type: 'Nucleophilic addition', topic: 'aldehydes-ketones', eq: '~CH3CHO + HCN -> CH3CH(OH)CN~', cond: 'KCN followed by dilute acid', steps: na('CN') },
  { id: 'na-h', t: 'Reducing an aldehyde', type: 'Nucleophilic addition', topic: 'aldehydes-ketones', eq: '~CH3CHO + 2[H] -> CH3CH2OH~', cond: '~NaBH4~ in aqueous solution', steps: na('H') },
  { id: 'ae-h2o', t: 'Acyl chloride + water', type: 'Addition–elimination', topic: 'carboxylic-acids', eq: '~CH3COCl + H2O -> CH3COOH + HCl~', cond: 'Room temperature, vigorous', steps: ae('H2O') },
  { id: 'ae-roh', t: 'Acyl chloride + alcohol', type: 'Addition–elimination', topic: 'carboxylic-acids', eq: '~CH3COCl + C2H5OH -> CH3COOC2H5 + HCl~', cond: 'Room temperature', steps: ae('ROH') },
  { id: 'ae-nh3', t: 'Acyl chloride + ammonia', type: 'Addition–elimination', topic: 'carboxylic-acids', eq: '~CH3COCl + 2NH3 -> CH3CONH2 + NH4Cl~', cond: 'Room temperature', steps: ae('NH3') },
  { id: 'ae-rnh2', t: 'Acyl chloride + primary amine', type: 'Addition–elimination', topic: 'carboxylic-acids', eq: '~CH3COCl + 2CH3NH2 -> CH3CONHCH3 + CH3NH3Cl~', cond: 'Room temperature', steps: ae('RNH2') },
  { id: 'es-no2', t: 'Nitration of benzene', type: 'Electrophilic substitution', topic: 'aromatic', eq: '~C6H6 + HNO3 -> C6H5NO2 + H2O~', cond: 'Concentrated ~HNO3~ and concentrated ~H2SO4~, about 50 °C', pre: '~HNO3 + 2H2SO4 -> NO2^+ + 2HSO4^- + H3O^+~', steps: es('NO2') },
  { id: 'es-acyl', t: 'Friedel–Crafts acylation', type: 'Electrophilic substitution', topic: 'aromatic', eq: '~C6H6 + CH3COCl -> C6H5COCH3 + HCl~', cond: 'Anhydrous ~AlCl3~ catalyst', pre: '~CH3COCl + AlCl3 -> CH3CO^+ + AlCl4^-~', steps: es('acyl') },
];
