/* Plays the derivations: shows one step at a time, moves the picture between steps, and slides coloured terms from one line to the next. Without this file every step is simply listed. */
(() => {
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches, ease = t => t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
  document.querySelectorAll('.dv').forEach(host => {
    const steps = [...host.querySelectorAll('.dv-s>li')], stage = host.querySelector('.dv-p svg'), draw = stage && DVS[stage.dataset.s], N = steps.length;
    let k = 0, raf, timer, playing = false, all = false; const list = host.querySelector('.dv-s'); const states = []; let cur = {};
    if (draw) { let s = {}; for (const l of steps) states.push(s = { ...s, ...JSON.parse(l.dataset.p || '{}') }); const all = {}; states.forEach(s => Object.keys(s).forEach(x => all[x] = 0)); states.forEach(s => Object.keys(all).forEach(x => s[x] ??= 0)); cur = { ...states[0] }; }
    const b = (t, l, f) => { const e = document.createElement('button'); e.type = 'button'; e.innerHTML = t; if (l) e.setAttribute('aria-label', l); e.onclick = f; return e; };
    const bar = document.createElement('div'), back = b('Back', 'Previous step', () => { stop(); go(k - 1); }), next = b('Next step', '', () => { stop(); go(k + 1); }), play = b('Play', '', () => playing ? stop() : start()), n = document.createElement('span'), more = b('Show every step', '', () => { all = !all; stop(); more.textContent = all ? 'One step at a time' : 'Show every step'; host.classList.toggle('all', all); list.style.minHeight = all ? '' : room; paint(); });
    bar.className = 'dv-b'; more.className = 'more'; bar.append(back, play, next, n); next.className = 'main'; n.setAttribute('aria-live', 'polite'); host.append(bar, more); host.classList.add('on');
    const tween = to => { cancelAnimationFrame(raf); if (!draw) return; const from = { ...cur }, t0 = performance.now(), D = still ? 1 : 1300; const f = now => { const t = Math.min(1, (now - t0) / D), q = ease(t); for (const x in to) cur[x] = from[x] + (to[x] - from[x]) * q; stage.innerHTML = draw(cur); if (t < 1) raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f); };
    // each coloured term flies in from where it was on an earlier line
    const fly = li => { if (still || !li.animate) return; li.querySelectorAll('.katex-html .dv-f').forEach(e => { const c = [...e.classList].find(x => /^f-/.test(x)); let from; for (let i = k - 1; i >= 0 && !from; i--) { const a = steps[i].querySelectorAll('.katex-html .' + c); from = a[a.length - 1]; } if (!from) return; const p = from.getBoundingClientRect(), q = e.getBoundingClientRect(); if (!p.width) return; e.animate([{ transform: `translate(${p.left - q.left}px,${p.top - q.top}px)` }, { transform: 'none' }], { duration: 900, easing: 'cubic-bezier(.4,0,.2,1)' }); }); };
    // the current step and the one before it are on show, and the list keeps the height of its tallest pair so that the buttons stay still
    const paint = () => steps.forEach((l, i) => { l.hidden = !all && (i > k || i < k - 1); l.classList.toggle('now', !all && i === k); });
    let room = ''; const measure = () => { const was = k; let h = 0; list.style.minHeight = ''; steps.forEach(l => { l.hidden = false; l.querySelectorAll('.math').forEach(m => { m.style.fontSize = ''; const r = m.clientWidth / m.scrollWidth; if (r < 1) m.style.fontSize = Math.max(.7, r * .98) + 'em'; }); }); for (k = 0; k < N; k++) { paint(); h = Math.max(h, list.offsetHeight); } k = was; paint(); room = h + 'px'; if (!all) list.style.minHeight = room; };
    const go = (to, first) => { if (to < 0 || to >= N) return; const fwd = to > k; if (all && !first) more.click(); k = to; paint(); n.textContent = `${k + 1} of ${N}`; back.disabled = k === 0; next.disabled = k === N - 1; if (k === N - 1 && !playing) play.textContent = 'Replay'; if (!first) { tween(states[k]); if (fwd) fly(steps[k]);  } };
    const stop = () => { playing = false; clearTimeout(timer); play.textContent = k === N - 1 ? 'Replay' : 'Play'; };
    const tick = () => { const l = steps[k]; timer = setTimeout(() => { if (k < N - 1) { go(k + 1); tick(); } else stop(); }, 2200 + (l.querySelector('p')?.textContent.length || 0) * 45 + l.querySelectorAll('.math').length * 900); };
    const start = () => { if (k === N - 1) go(0); playing = true; play.textContent = 'Pause'; tick(); };
    go(0, true); measure(); document.fonts?.ready.then(measure); let w = innerWidth; addEventListener('resize', () => { if (innerWidth !== w) { w = innerWidth; measure(); } });
  });
})();
