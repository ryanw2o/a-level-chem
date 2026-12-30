/* Labs 1 to 4: graph transformations, gradients, areas and the unit circle */
(() => {
  const { el, tx } = App, { slider, seg, btn, tex, num, pick } = UI;
  /* 1. y = a f(x − p) + q. Drag the marked point to move it, and use the slider to stretch or flip it */
  const base = { sq: [x => x * x, 'x^2', '(x', ')^2'], mod: [Math.abs, '\\lvert x\\rvert', '\\lvert x', '\\rvert'], cu: [x => x ** 3, 'x^3', '(x', ')^3'], rt: [x => x < 0 ? NaN : Math.sqrt(x), '\\sqrt x', '\\sqrt{x', '}'] };
  const eq = (k, a, p, q) => { const b = base[k], A = a === 1 ? '' : a === -1 ? '-' : String(a).replace('-', '-'); return `y=${A}${p ? b[2] + (p > 0 ? '-' : '+') + Math.abs(p) + b[3] : b[1]}${q ? (q > 0 ? '+' : '-') + Math.abs(q) : ''}`; };
  const match = (box, k, t) => { // t: the target, or nothing in free play
    const s = { a: 1, p: 0, q: 0 }, w = el('p', { class: 'ml-e', 'aria-live': 'off' }); box.append(w); const P = Plot(box, { x: [-7, 7], y: [-6, 6], sx: 1, sy: 1, h: 400, label: 'Graph to move' });
    const f = (o => x => o.a * base[k][0](x - o.p) + o.q), draw = () => { P.set((t ? P.fn(f(t), 'dash tgt') : P.fn(base[k][0], 'dash')) + P.fn(f(s))); w.innerHTML = tx(tex(eq(k, s.a, s.p, s.q))); };
    P.handle({ x: 0, y: 0, name: 'Move the graph', step: [1, 1], on: (x, y) => { s.p = Math.max(-6, Math.min(6, Math.round(x))); s.q = Math.max(-5, Math.min(5, Math.round(y))); draw(); return [s.p, s.q]; } });
    const sl = slider('Stretch', -3, 3, .5, 1, v => { s.a = v; draw(); }); box.append(sl); draw(); return s;
  };
  ML.add('mlab1', {
    how: 'Drag the round handle to slide the graph. Use the slider to stretch it or turn it upside down. The dashed curve shows where it started. Watch what happens to the equation.',
    free(box) { const go = k => { box.textContent = ''; box.append(seg('Graph', [['sq', 'x²'], ['mod', '|x|'], ['cu', 'x³'], ['rt', '√x']], k, go)); match(box, k); }; go('sq'); },
    round(n, R) {
      const k = pick([['sq', 'mod'], ['sq', 'cu'], ['mod', 'rt'], ['sq', 'rt'], ['cu', 'mod', 'sq']][n]), I = () => pick([-4, -3, -2, 2, 3, 4]), J = () => pick([-3, -2, 2, 3]), t = [{ a: 1, p: I(), q: 0 }, { a: 1, p: I(), q: J() }, { a: pick([2, .5, 3]), p: 0, q: J() }, { a: -1, p: I(), q: J() }, { a: pick([-2, -.5]), p: I(), q: J() }][n];
      const words = n === 3 || n === 4; R.task(words ? `Make the graph of ${tex(eq(k, t.a, t.p, t.q))}. There’s no dashed curve to copy this time.` : 'Move the graph until it lies on the dashed curve.');
      const s = match(R.box, k, words ? null : t);
      R.why = `The equation is ${tex(eq(k, t.a, t.p, t.q))}.${t.p ? ` Taking ${t.p < 0 ? 'away −' + -t.p + ', which is adding ' + -t.p + ',' : t.p} inside the function slides the graph ${Math.abs(t.p)} to the ${t.p > 0 ? 'right' : 'left'}.` : ''}`;
      R.show = () => { R.task(`You need a stretch of ${num(t.a)}, a move of ${num(t.p)} across and ${num(t.q)} up.`); };
      R.check('Check', () => s.a === t.a && s.p === t.p && s.q === t.q ? true : s.p === -t.p && t.p ? 'It’s on the wrong side. A minus inside the bracket moves the graph to the right.' : s.a !== t.a ? (Math.sign(s.a) !== Math.sign(t.a) ? 'It’s the wrong way up.' : 'The stretch isn’t right. Look at how steep it is.') : 'The shape is right but it’s in the wrong place.');
    },
  });

  /* 2. a chord that turns into a tangent */
  const curves = [[x => x * x / 2, 'y=\\frac12x^2', x => x], [x => x ** 3 / 6 - x, 'y=\\frac16x^3-x', x => x * x / 2 - 1], [x => 4 - x * x / 3, 'y=4-\\frac13x^2', x => -2 * x / 3], [x => 3 * Math.sin(x), 'y=3\\sin x', x => 3 * Math.cos(x)]];
  const chord = (box, [f, name, d], a, { moveP = true, moveQ = true, h = 2 } = {}) => {
    const s = { a, h }, w = el('p', { class: 'ml-e' }); box.append(w); const P = Plot(box, { x: [-5, 5], y: [-6, 6], h: 380, sx: 1, sy: 1, label: 'Curve with a chord' }); let p, q;
    const draw = () => { const m = Math.abs(s.h) < .001 ? d(s.a) : (f(s.a + s.h) - f(s.a)) / s.h; s.m = m; P.set(P.fn(f, 'acc2') + P.ln(-6, f(s.a) + m * (-6 - s.a), 6, f(s.a) + m * (6 - s.a), 'acc') + P.tx(s.a, f(s.a), 'P', { dx: -14, dy: -12, c: 'bold' }) + (moveQ && Math.abs(s.h) > .15 ? P.tx(s.a + s.h, f(s.a + s.h), 'Q', { dx: 14, dy: -12, c: 'bold' }) : '')); w.innerHTML = tx(`${tex(name)} &nbsp; ${moveQ ? `h = ${num(s.h)} &nbsp; ` : `x = ${num(s.a)} &nbsp; `}gradient = <strong>${num(m, 2)}</strong>`); q?.set(s.a + s.h, f(s.a + s.h)); };
    if (moveQ) q = P.handle({ x: a + h, y: f(a + h), name: 'Point Q', step: [.1, 0], on: x => { s.h = Math.round((x - s.a) * 20) / 20; s.h = Math.max(-4, Math.min(4, s.h)); draw(); return [s.a + s.h, f(s.a + s.h)]; } });
    if (moveP) p = P.handle({ x: a, y: f(a), name: 'Point P', c: 'two', step: [.1, 0], on: x => { s.a = Math.max(-4.5, Math.min(4.5, Math.round(x * 20) / 20)); draw(); return [s.a, f(s.a)]; } });
    draw(); return s;
  };
  ML.add('mlab2', {
    how: 'Drag Q along the curve towards P and watch the gradient of the line. When they meet, the line is the tangent. You can move P as well.',
    free(box) { const go = i => { box.textContent = ''; box.append(seg('Curve', [[0, 'Parabola'], [1, 'Cubic'], [2, 'Upside down'], [3, 'Sine wave']], i, go)); chord(box, curves[i], 1); }; go(0); },
    round(n, R) {
      if (n < 2) { const c = curves[n ? 1 : 0], a = n ? pick([-3, 3]) : pick([-3, -2, 2, 3]); R.task(`Move Q to find the gradient of the curve at P, where ${tex('x=' + a)}.`); chord(R.box, c, a, { moveP: false, h: a > 0 ? -2 : 2 }); R.why = `The gradients of the chords settle on ${num(c[2](a))} as ${tex('h')} gets close to 0. Differentiating gives the same answer.`; R.ask(c[2](a), .06, '', 'Bring Q right up to P and read the gradient there.'); }
      else { const c = n === 2 ? curves[1] : n === 3 ? curves[2] : curves[3], g = n === 2 ? 0 : n === 3 ? pick([2, -2, 1]) : 3; R.task(n === 2 ? 'Move P to a point where the gradient is 0.' : n === 3 ? `Move P to the point where the gradient is ${num(g)}.` : 'Move P to a point where the gradient is as big as it can be.'); const s = chord(R.box, c, n === 4 ? 1.5 : .5, { moveQ: false, h: 0 });
        R.why = n === 2 ? 'The curve is flat here. It’s a stationary point, and there are two of them on this cubic.' : n === 3 ? `Setting ${tex('-\\frac23x=' + g)} gives ${tex('x=' + num(-1.5 * g).replace('−', '-'))}.` : 'A sine wave is steepest where it crosses the x-axis going up. The gradient is a cosine, and that’s where the cosine is at its highest.';
        R.check('Check', () => Math.abs(c[2](s.a) - g) < (n === 2 ? .12 : .07) ? true : `The gradient here is ${num(c[2](s.a))}. ${n === 4 ? 'You can find somewhere steeper.' : c[2](s.a) > g ? 'You need a smaller gradient.' : 'You need a bigger gradient.'}`); }
    },
  });

  /* 3. the trapezium rule */
  const F = [[x => .25 * x * x + 1, '\\frac14x^2+1', 0, 4, 28 / 3 , 1], [x => 2.2 * Math.sqrt(x), '2.2\\sqrt x', 0, 4, 2.2 * 16 / 3, -1], [x => 5 * Math.exp(-x / 2), '5e^{-x/2}', 0, 4, 10 * (1 - Math.exp(-2)), 1], [x => 5 - .3 * x * x, '5-0.3x^2', 0, 4, 20 - 6.4, -1], [x => 2.5 + 1.8 * Math.sin(x * 1.5), '2.5+1.8\\sin1.5x', 0, 4, 10 + 1.2 * (1 - Math.cos(6)), 0]];
  const trap = (f, n, a, b) => { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += 2 * f(a + i * h); return s * h / 2; };
  const area = (box, i, { n = 2, show = true, fix } = {}) => { const [f, name, a, b, ex] = F[i], s = { n }, w = el('p', { class: 'ml-e' }); box.append(w); const P = Plot(box, { x: [-.4, 4.6], y: [-.5, 6], h: 330, sx: 1, sy: 1, label: 'Trapezia under a curve' });
    const draw = () => { const h = (b - a) / s.n; let o = ''; for (let k = 0; k < s.n; k++) o += P.poly([[a + k * h, 0], [a + k * h, f(a + k * h)], [a + k * h + h, f(a + k * h + h)], [a + k * h + h, 0]], 'area ed', 1); P.set(o + P.fn(f, 'acc', 0, 4.6)); const t = trap(f, s.n, a, b); w.innerHTML = tx(show ? `Estimate <strong>${num(t, 3)}</strong> &nbsp; exact ${num(ex, 3)} &nbsp; error ${num(Math.abs(t - ex) / ex * 100, 2)}%` : tex('y=' + name)); }; if (!fix) box.append(slider('Strips', 1, 24, 1, n, v => { s.n = v; draw(); }, String)); draw(); return s; };
  ML.add('mlab3', {
    how: 'Use the slider to change the number of strips. The trapezia have straight tops, so they don’t fit the curve exactly. See how quickly the error drops.',
    free(box) { const go = i => { box.textContent = ''; box.append(seg('Curve', [[0, 'Bends up'], [1, 'Bends down'], [2, 'Decay'], [4, 'Wave']], i, go)); area(box, i); }; go(0); },
    round(n, R) {
      if (n === 0 || n === 2) { const i = n ? pick([1, 2]) : pick([0, 3]); R.task(`Without working it out: will the trapezium rule give too much or too little for this curve?`); area(R.box, i, { n: 2, show: false, fix: true }); R.why = F[i][5] > 0 ? 'The curve bends upwards (it’s convex), so the straight tops lie above it and the answer is too big.' : 'The curve bends downwards (it’s concave), so the straight tops lie below it and the answer is too small.'; R.choose(['Too much', 'Too little', 'Exactly right'], F[i][5] > 0 ? 0 : 1, 'Look at the gap between the straight tops and the curve. Which one is higher?'); }
      else if (n === 1 || n === 4) { const i = n === 1 ? 2 : 1, lim = n === 1 ? 1 : 2, f = F[i]; let need = 1; while (Math.abs(trap(f[0], need, f[2], f[3]) - f[4]) / f[4] * 100 >= lim) need++; R.task(`Find the smallest number of strips that gives an error of less than ${lim}%.`); const s = area(R.box, i, { n: 1 }); R.why = `${need} strips is the first number that works. Doubling the number of strips cuts the error to about a quarter${n === 4 ? ', though less quickly here because the curve is vertical at the start' : ''}.`; R.check('Check', () => s.n === need ? true : s.n > need ? 'That’s accurate enough, but you can do it with fewer strips.' : 'The error is still too big.'); }
      else { const c = pick([0, 3]), [f, name, a, b] = F[c]; R.task(`Work out the trapezium rule estimate for ${tex('\\int_0^4\\left(' + name + '\\right)dx')} with 2 strips.`); area(R.box, c, { n: 2, show: false, fix: true }); const y = [0, 2, 4].map(f); R.why = `The heights are ${y.map(v => num(v, 2)).join(', ')} and the strips are 2 wide: ${tex(`\\frac22\\left[${y[0]}+${+y[2].toFixed(2)}+2(${+y[1].toFixed(2)})\\right]=${+trap(f, 2, a, b).toFixed(2)}`)}.`; R.ask(trap(f, 2, a, b), .02, '', 'Find the heights at x = 0, 2 and 4. The middle one counts twice, and the strips are 2 wide.'); }
    },
  });

  /* 4. the unit circle beside its graph */
  const TR = { sin: [d => Math.sin(d * Math.PI / 180), 'sin'], cos: [d => Math.cos(d * Math.PI / 180), 'cos'], tan: [d => Math.tan(d * Math.PI / 180), 'tan'] };
  const circle = (box, fn, level, marks) => {
    const s = { d: 30 }, w = el('p', { class: 'ml-e' }); box.append(w); const f = TR[fn][0], two = el('div', { class: 'ml-2' }); box.append(two); const C = Plot(two, { x: [-1.5, 1.5], y: [-1.5, 1.5], h: 480, bare: true, label: 'Unit circle' }), g = Plot(two, { x: [-20, 380], y: fn === 'tan' ? [-4, 4] : [-1.5, 1.5], h: 330, sx: 90, sy: fn === 'tan' ? 1 : .5, names: ['θ°', fn + ' θ'], label: 'Graph' });
    const draw = () => { const a = s.d * Math.PI / 180, x = Math.cos(a), y = Math.sin(a), v = f(s.d), ok = Math.abs(v) < 99; let q = ''; for (let i = 0; i <= 40; i++) { const t = a * i / 40; q += (i ? 'L' : 'M') + C.X(.22 * Math.cos(t)) + ' ' + C.Y(.22 * Math.sin(t)); }
      C.set(C.ln(-1.45, 0, 1.45, 0, 'dash') + C.ln(0, -1.45, 0, 1.45, 'dash') + `<circle cx="${C.X(0)}" cy="${C.Y(0)}" r="${C.X(1) - C.X(0)}" class="b"/><path d="${q}" class="b"/>` + (level != null ? (fn === 'sin' ? C.ln(-1.45, level, 1.45, level, 'guide') : fn === 'cos' ? C.ln(level, -1.45, level, 1.45, 'guide') : C.ln(-1.4, -1.4 * level, 1.4, 1.4 * level, 'guide')) : '') + C.ln(0, 0, x, y, 'b') + (fn !== 'sin' ? C.ln(0, 0, x, 0, 'thickacc') : '') + (fn !== 'cos' ? C.ln(x, 0, x, y, 'thickacc') : '') + (marks || []).map(d => C.pt(Math.cos(d * Math.PI / 180), Math.sin(d * Math.PI / 180), 'dot2', 9)).join(''));
      g.set(g.fn(f, 'acc2', 0, 360, 720) + (level != null ? g.ln(-20, level, 380, level, 'guide') : '') + (ok ? g.ln(s.d, 0, s.d, v, 'thickacc') + g.pt(s.d, v, 'dot1', 6) : '') + (marks || []).map(d => g.pt(d, f(d), 'dot2', 9)).join('')); w.innerHTML = `θ = <strong>${s.d}°</strong> &nbsp; ${fn} θ = <strong>${ok ? num(v, 3) : 'not defined'}</strong>`; };
    const h = C.handle({ x: Math.cos(Math.PI / 6), y: .5, name: 'Angle', on: (x, y) => { let d = Math.round(Math.atan2(y, x) * 180 / Math.PI / 5) * 5; if (d < 0) d += 360; if (d === 360) d = 0; s.d = d; draw(); return [Math.cos(d * Math.PI / 180), Math.sin(d * Math.PI / 180)]; } });
    h.g.addEventListener('keydown', e => { const k = { ArrowLeft: 5, ArrowUp: 5, ArrowRight: -5, ArrowDown: -5 }[e.key]; if (k) { e.stopImmediatePropagation(); e.preventDefault(); s.d = (s.d + k + 360) % 360; draw(); h.set(Math.cos(s.d * Math.PI / 180), Math.sin(s.d * Math.PI / 180)); } }, true); s.draw = draw; draw(); return s;
  };
  ML.add('mlab4', {
    how: 'Drag the point round the circle. The thick line is the value of the function, and the graph shows the same value at the same angle.',
    free(box) { const go = k => { box.textContent = ''; box.append(seg('Function', [['sin', 'sin'], ['cos', 'cos'], ['tan', 'tan']], k, go)); circle(box, k); }; go('sin'); },
    round(n, R) {
      const [fn, v, t] = pick([[['sin', .5, '\\frac12'], ['sin', Math.SQRT1_2, '\\frac{\\sqrt2}{2}']], [['cos', .5, '\\frac12'], ['cos', -.5, '-\\frac12']], [['tan', 1, '1'], ['tan', -1, '-1']], [['sin', -Math.sqrt(3) / 2, '-\\frac{\\sqrt3}{2}'], ['cos', -Math.sqrt(3) / 2, '-\\frac{\\sqrt3}{2}']], [['tan', Math.sqrt(3), '\\sqrt3'], ['tan', -Math.sqrt(3), '-\\sqrt3']]][n]);
      const sol = []; for (let d = 0; d < 360; d += 5) if (Math.abs(TR[fn][0](d) - v) < 1e-6) sol.push(d); const marks = [];
      R.task(`Find every solution of ${tex(`\\${fn}\\theta=${t}`)} for ${tex('0\\le\\theta<360^\\circ')}. Move to each one and press Mark this angle.`); const s = circle(R.box, fn, n < 2 ? v : null, marks), li = el('p', { class: 'ml-e' }, 'Nothing marked yet'); R.box.append(li);
      const up = () => { li.textContent = marks.length ? 'Marked: ' + marks.map(d => d + '°').join(', ') : 'Nothing marked yet'; s.draw(); };
      R.act.append(btn('Mark this angle', () => { const i = marks.indexOf(s.d); i < 0 ? marks.push(s.d) : marks.splice(i, 1); up(); }, true)); R.show = () => { marks.splice(0, 9, ...sol); up(); };
      R.why = `The solutions are ${sol.map(d => d + '°').join(' and ')}. ${fn === 'sin' ? 'For sine, take the first angle away from 180°.' : fn === 'cos' ? 'For cosine, take the first angle away from 360°.' : 'For tangent, add 180°.'}`;
      R.check('Check', () => { const bad = marks.filter(d => !sol.includes(d)); return bad.length ? `${bad[0]}° isn’t a solution: ${fn} ${bad[0]}° = ${num(TR[fn][0](bad[0]), 3)}. Press Mark again on it to take it off.` : marks.length < sol.length ? marks.length ? 'That’s right, but there’s another one.' : 'Mark at least one angle first.' : true; });
    },
  });
})();
