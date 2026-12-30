/* suvat solver: any three give the other two, with the equations used */
(() => {
  const { el, tx } = App, host = document.getElementById('mt'), T = t => `<span class="tx">${t}</span>`, NAME = { s: 'displacement', u: 'starting velocity', v: 'final velocity', a: 'acceleration', t: 'time' }, U = { s: 'm', u: 'm s⁻¹', v: 'm s⁻¹', a: 'm s⁻²', t: 's' }, EQ = { s: 'v=u+at', u: 's=vt-\\tfrac12at^2', v: 's=ut+\\tfrac12at^2', a: 's=\\tfrac12(u+v)t', t: 'v^2=u^2+2as' };
  const sq = (a, b, c) => { if (Math.abs(a) < 1e-12) return Math.abs(b) < 1e-12 ? [] : [-c / b]; const d = b * b - 4 * a * c; if (d < -1e-9) return []; const r = Math.sqrt(Math.max(0, d)); return r < 1e-9 ? [-b / 2 / a] : [(-b - r) / 2 / a, (-b + r) / 2 / a]; }, div = (a, b) => Math.abs(b) < 1e-12 ? [] : [a / b];
  // values of x, from an equation without y
  const find = (x, y, { s, u, v, a, t }) => ({
    s: { a: () => [(u + v) * t / 2], u: () => [v * t - a * t * t / 2], v: () => [u * t + a * t * t / 2], t: () => div(v * v - u * u, 2 * a) },
    u: { s: () => [v - a * t], v: () => div(s - a * t * t / 2, t), a: () => div(2 * s - v * t, t), t: () => sq(1, 0, -(v * v - 2 * a * s)) },
    v: { s: () => [u + a * t], u: () => div(s + a * t * t / 2, t), a: () => div(2 * s - u * t, t), t: () => sq(1, 0, -(u * u + 2 * a * s)) },
    a: { s: () => div(v - u, t), u: () => div(2 * (v * t - s), t * t), v: () => div(2 * (s - u * t), t * t), t: () => div(v * v - u * u, 2 * s) },
    t: { s: () => div(v - u, a), a: () => div(2 * s, u + v), v: () => sq(a / 2, u, -s), u: () => sq(a / 2, -v, s) } })[x][y]();
  const ok = o => Math.abs(o.v - o.u - o.a * o.t) < 1e-6 * (1 + Math.abs(o.v) + Math.abs(o.u)) && Math.abs(o.s - (o.u + o.v) * o.t / 2) < 1e-6 * (1 + Math.abs(o.s)) && o.t >= -1e-9;
  const n = v => String(+(+v).toPrecision(4)), uq = r => r.filter((o, i) => r.findIndex(p => 'suvat'.split('').every(k => Math.abs(p[k] - o[k]) < 1e-6)) === i);
  const solve = k => { const un = 'suvat'.split('').filter(c => !(c in k)), [x, y] = un, res = []; for (const [p, q] of [[x, y], [y, x]]) for (const pv of find(p, q, { ...k })) { if (!isFinite(pv)) continue; const k2 = { ...k, [p]: pv }; for (const other of 'suvat') { if (other === q) continue; for (const qv of find(q, other, k2)) { const o = { ...k2, [q]: qv }; if (isFinite(qv) && ok(o)) res.push(o); } } } return { un, res: uq(res) }; };
  window.SUVAT = { solve, find, ok }; if (!host) return;
  const V = {}, out = el('div', { class: 'panel', 'aria-live': 'polite' }), F = {}, EG = [['Dropped from 20 m', { s: 20, u: 0, a: 9.8 }], ['Car braking', { u: 25, v: 0, s: 50 }], ['Thrown upwards', { s: 5, u: 14, a: -9.8 }]];
  host.append(el('div', { class: 'flds' }, ...'suvat'.split('').map(k => { const i = F[k] = el('input', { type: 'text', autocomplete: 'off', oninput: go }); return el('label', { class: 'fld' }, el('span', { html: tx(`${T(k)} ${NAME[k]}`) }), el('span', { class: 'num' }, i, el('span', {}, U[k]))); })), el('div', { class: 'acts' }, el('button', { class: 'btn quiet', onclick: () => { for (const k in F) F[k].value = ''; go(); F.s.focus(); } }, 'Clear'), ...EG.map(([t, o]) => el('button', { class: 'btn quiet', onclick: () => { for (const k in F) F[k].value = o[k] ?? ''; go(); } }, t))), out, el('p', { class: 'note' }, 'Choose a positive direction first. Anything that acts the other way is negative, such as −9.8 for gravity when up is positive. These equations only work when the acceleration is constant.'));
  function go() {
    const k = {}; let bad; for (const c in F) { const s = F[c].value.trim(); if (!s) continue; const v = App.val(s); if (isNaN(v)) bad = c; else k[c] = v; } const m = Object.keys(k).length, say = h => out.innerHTML = tx(h);
    if (bad) return say(`<p>The value for ${T(bad)} isn’t a number.</p>`); if (m < 3) return say(`<p>${m ? `Enter ${3 - m} more.` : 'Enter any three values.'}</p>`); if (m > 3) return say('<p>Leave exactly two boxes empty.</p>'); if (k.t < 0) return say('<p>Time can’t be negative.</p>');
    const { un: [x, y], res } = solve(k); if (!res.length) return say('<p>Those three values don’t give one clear answer. Either they can’t all be true, so check the signs, or they fit more than one motion, so you need a different value.</p>');
    say((res.length > 1 ? `<p>There are ${res.length} answers. The question usually tells you which one makes sense.</p>` : '') + res.map((o, i) => `${res.length > 1 ? `<h3>Answer ${i + 1}</h3>` : ''}<p class="big">${T(x)} = <strong>${n(o[x]).replace('-', '−')}</strong> ${U[x]} &nbsp; ${T(y)} = <strong>${n(o[y]).replace('-', '−')}</strong> ${U[y]}</p>`).join('') + `<h3>Which equations to use</h3><p>For ${T(x)}, use the one without ${T(y)}: ${T(EQ[y])}</p><p>For ${T(y)}, use the one without ${T(x)}: ${T(EQ[x])}</p>`);
  }
  for (const k in EG[0][1]) F[k].value = EG[0][1][k]; go();
})();
