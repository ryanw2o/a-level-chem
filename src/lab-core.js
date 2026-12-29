/* Shared parts of the interactive labs. A lab is an async function that adds one section at a time and waits for the student. */
(() => {
  const { el, shuffle, parseNum } = App;
  // {Na2CO3} becomes a formula. ^2+ is raised.
  const ch = s => s.replace(/\{([^}]+)\}/g, (_, f) => '<span class="ch">' + f.replace(/\^([0-9]*[+\-−])/g, (_, c) => `<sup>${c.replace('-', '−')}</sup>`).replace(/([A-Za-z)\]])(\d+)/g, '$1<sub>$2</sub>') + '</span>');
  const h = (t, s, a = {}) => el(t, { html: ch(s), ...a });
  const svg = (w, hh, inner, label) => `<svg viewBox="0 0 ${w} ${hh}" role="img" aria-label="${label}" style="max-width:${w}px">${inner}</svg>`;
  const T = (x, y, s, a = '') => `<text x="${x}" y="${y}" ${a}>${s}</text>`;
  const rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0], jit = s => (Math.random() + Math.random() + Math.random() - 1.5) * s;
  const fx = (v, d) => v.toFixed(d).replace('-', '−'), round = (v, s) => Math.round(v / s) * s, sg = (v, n = 3) => Number(v.toPrecision(n));
  // Runs f(seconds since start) every frame until it returns true or the element leaves the page
  const loop = (node, f) => new Promise(done => { const t0 = performance.now(); const go = t => { if (!node.isConnected) return; f(Math.max(0, t - t0) / 1000) ? done() : requestAnimationFrame(go); }; requestAnimationFrame(go); });

  function kit(host) {
    let sec, n = 0;
    const show = node => { const y = node.getBoundingClientRect(); if (y.top < 70 || y.top > innerHeight - 180) scrollTo({ top: y.top + scrollY - 90, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); };
    const add = (...k) => { sec.append(...k); return k[0]; };
    const L = {
      ch, h, svg, T, rnd, pick, jit, fx, round, sg, loop, add,
      sec(title, intro) { sec = el('section', { class: 'lb-s' }, el('h2', { tabindex: -1 }, el('span', { class: 'lb-n' }, String(++n)), title)); if (intro) sec.append(h('p', intro)); host.append(sec); if (n > 1) { show(sec); sec.querySelector('h2').focus({ preventScroll: true }); } return sec; },
      say: s => add(h('p', s)),
      box(html, cls = '') { const b = el('div', { class: 'lb-a ' + cls, html }); add(b); return b; },
      row: (...k) => add(el('div', { class: 'lb-c' }, ...k)),
      btn: (t, f, q) => el('button', { type: 'button', class: 'btn' + (q ? ' quiet' : ''), onclick: f }, t),
      note(s = '') { const p = h('p', s, { class: 'lb-m', role: 'status' }); add(p); return s => { p.innerHTML = ch(s); p.hidden = !s; }; },
      next: (label = 'Next') => new Promise(r => { const b = L.btn(label, () => { b.parentNode.remove(); r(); }); L.row(b); }),
      slider(label, min, max, step, val, fmt, on) { const o = el('output'), i = el('input', { type: 'range', min, max, step, value: val, 'aria-label': label }); const go = () => { o.textContent = fmt(+i.value); on?.(+i.value); }; i.addEventListener('input', go); o.textContent = fmt(+i.value); const w = el('label', { class: 'lb-r' }, el('span', {}, label + ': ', o), i); w.input = i; return w; },
      // options: [text, right?, why]
      choose(q, options) {
        return new Promise(done => {
          const m = h('p', '', { class: 'lb-m', role: 'status', hidden: true }), box = el('div', { class: 'lb-q' }, h('p', q, { class: 'q' }));
          const bs = shuffle(options).map(([t, ok, why]) => { const b = h('button', t, { type: 'button', class: 'opt', onclick: () => { m.hidden = false; m.innerHTML = ch(why || ''); b.classList.add(ok ? 'ok' : 'no'); b.disabled = true; if (ok) { bs.forEach(x => x.disabled = true); done(t); } } }); b._ok = ok; return b; });
          box.append(el('div', { class: 'opts' }, ...bs), m); add(box); show(box);
        });
      },
      // steps in the right order. extra: [tempting mistake, why it's wrong]
      order(q, steps, extra = []) {
        return new Promise(done => {
          const ol = el('ol', { class: 'lb-ol' }), m = h('p', '', { class: 'lb-m', role: 'status', hidden: true }), os = el('div', { class: 'opts' }), box = el('div', { class: 'lb-q' }, h('p', q, { class: 'q' }), ol, os, m); add(box);
          let i = 0; const left = shuffle(extra);
          const draw = () => {
            os.textContent = ''; if (i === steps.length) { m.hidden = true; return done(); }
            const wrong = shuffle([...steps.slice(i + 1).map(s => [s, 'Not yet. Something else has to happen first.']), ...left.slice(0, 2)]).slice(0, 2);
            shuffle([[steps[i], null], ...wrong]).forEach(([t, why]) => { const b = h('button', t, { type: 'button', class: 'opt', onclick: () => { if (why) { b.classList.add('no'); b.disabled = true; m.hidden = false; m.innerHTML = ch(why); return; } ol.append(h('li', t)); m.hidden = true; i++; draw(); os.querySelector('button')?.focus({ preventScroll: true }); } }); b._ok = !why; os.append(b); });
          };
          draw(); show(box);
        });
      },
      // a: number, or a function that says whether a typed number is right
      ask(q, a, { tol, unit = '', work = '', label = 'Your answer' } = {}) {
        return new Promise(done => {
          const f = el('input', { type: 'text', inputmode: 'text', autocomplete: 'off', 'aria-label': label }), m = h('p', '', { class: 'lb-m', role: 'status', hidden: true }), acts = el('div', { class: 'lb-c' }); let tries = 0;
          const ok = v => typeof a === 'function' ? a(v) : Math.abs(v - a) <= (tol ?? Math.abs(a) * .02) + 1e-12;
          const end = (v, s) => { f.disabled = true; acts.remove(); m.hidden = false; m.innerHTML = ch(s); done(v); };
          const go = () => { const v = parseNum(f.value); if (isNaN(v)) { m.hidden = false; m.textContent = 'Type a number, such as 0.0125 or 1.25e-2.'; return; } if (ok(v)) return end(v, '<strong>Correct.</strong> ' + work); tries++; m.hidden = false; m.innerHTML = Math.abs(v + a) <= Math.abs(a) * .03 ? 'Right size. Check the sign.' : tries > 1 ? 'Not quite. Try again, or see the working.' : 'Not quite. Check your units and try again.'; if (tries > 1 && typeof a === 'number' && acts.children.length < 2) acts.append(L.btn('Show the working', () => end(a, work), true)); };
          const box = el('form', { class: 'lb-q', onsubmit: e => { e.preventDefault(); if (!f.disabled) go(); } }, h('p', q, { class: 'q' }), el('div', { class: 'num' }, f, h('span', unit)), acts, m); acts.append(el('button', { class: 'btn' }, 'Check')); box._a = a; add(box); show(box);
        });
      },
      table(heads) { const b = el('tbody'), w = el('div', { class: 'tw' }, el('table', {}, el('thead', {}, el('tr', {}, ...heads.map(x => h('th', x, { scope: 'col' })))), b)); add(w); return { el: w, rows: () => b.children.length, add(...c) { const r = el('tr', {}, ...c.map(x => h('td', String(x)))); b.append(r); return r; } }; },
      plot({ x: [x0, x1, xs], y: [y0, y1, ys], xl, yl, w = Math.max(280, Math.min(520, host.clientWidth - 34)), hh = 320, label = 'Graph', fmt = v => String(+v.toFixed(3)) }) {
        const l = 58, r = 14, t = 12, b = 48, X = v => l + (v - x0) / (x1 - x0) * (w - l - r), Y = v => hh - b - (v - y0) / (y1 - y0) * (hh - b - t); let g = '';
        for (let v = x0; v <= x1 + 1e-9; v += xs) g += `<path d="M${X(v)} ${t}V${hh - b}" class="gl"/>` + T(X(v), hh - b + 18, fmt(v), 'text-anchor="middle"');
        for (let v = y0; v <= y1 + 1e-9; v += ys) g += `<path d="M${l} ${Y(v)}H${w - r}" class="gl"/>` + T(l - 7, Y(v) + 4, fmt(v), 'text-anchor="end"');
        g += `<path d="M${l} ${t}V${hh - b}H${w - r}" class="ax"/>` + T((l + w - r) / 2, hh - 8, xl, 'text-anchor="middle"') + `<text transform="translate(14 ${(t + hh - b) / 2}) rotate(-90)" text-anchor="middle">${yl}</text>`;
        const box = L.box('', 'gr'), clip = (x, y) => `${X(x).toFixed(1)} ${Math.max(t - 20, Math.min(hh - b + 20, Y(y))).toFixed(1)}`;
        const draw = ({ pts = [], line, curve, marks = '' } = {}) => box.innerHTML = svg(w, hh, g + (curve ? `<path d="M${curve.map(p => clip(...p)).join('L')}" class="cv"/>` : '') + (line ? `<path d="M${clip(...line[0])}L${clip(...line[1])}" class="ln"/>` : '') + pts.map(p => `<path d="M${X(p[0]) - 5} ${Y(p[1]) - 5}l10 10m0-10l-10 10" class="pp"/>`).join('') + (typeof marks === 'function' ? marks(X, Y) : marks), label);
        draw(); return { draw, el: box, X, Y };
      },
      done(id, s) { const read = App.S.read; read[id] = Date.now(); App.save(); L.sec('What to remember', s); L.row(L.btn('Do it again', () => { host.textContent = ''; scrollTo({ top: 0 }); LAB.run(); }), el('a', { class: 'btn quiet', href: 'labs.html' }, 'All labs')); },
    };
    return L;
  }
  const LAB = window.LAB = { all: {}, run() { const host = document.getElementById('lb'); LAB.all[host.dataset.lab](kit(host)); } };
  addEventListener('DOMContentLoaded', () => LAB.run());
})();
