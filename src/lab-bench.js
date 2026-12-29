/* The lab bench: an SVG scene, 360 units wide, with equipment you pick up and drop on places.
   Works by dragging, by tapping an item and then a place, or by keyboard (Enter to pick up, Tab to a place, Enter to put down). */
(() => {
  const NS = 'http://www.w3.org/2000/svg', still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const G = (cls, html = '') => { const g = document.createElementNS(NS, 'g'); if (cls) g.setAttribute('class', cls); g.innerHTML = html; return g; };
  LAB.ext.push((L, host, show) => {
    const { el } = App, { h, ch, svg } = L;
    L.bench = (H, label) => {
      const task = h('p', '', { class: 'bn-t', role: 'status' }), box = el('div', { class: 'lb-a bn' }), msg = h('p', '', { class: 'lb-m', role: 'status' }), hint = L.btn('Hint', () => { if (step && !step.miss) { step.miss = true; } B.msg(hint._t); }, true); hint.hidden = true;
      box.innerHTML = svg(360, H, '', label); const s = box.querySelector('svg'); s.setAttribute('role', 'group'); s.style.maxWidth = '620px';
      const bg = G(), its = G(), fx = G('bn-fx'), zs = G('bn-z'); s.append(bg, its, fx, zs); L.add(task, box, el('div', { class: 'bn-b' }, msg, hint));
      const items = {}, zones = {}; let sel = null, step = null, busy = 0;
      const at = e => { const m = s.getScreenCTM().inverse(); return [e.clientX * m.a + m.e, e.clientY * m.d + m.f]; };
      const tf = i => i.g.setAttribute('transform', `translate(${i.x.toFixed(2)} ${i.y.toFixed(2)}) rotate(${i.r || 0})`);
      const pick = id => { if (sel) items[sel]?.g.classList.remove('sel'); sel = id; s.classList.toggle('on', !!id); if (id) items[id].g.classList.add('sel'); Object.values(zones).forEach(z => z.g.setAttribute('tabindex', id ? 0 : -1)); };
      const drop = async (id, zid) => {
        pick(null); const it = items[id], z = zones[zid]; if (!it) return; if (!z || !step || busy) return B.move(id, it.hx, it.hy, 0, 180);
        const a = step.f(id, zid); if (a === true || a === 'more') { it.x = z.at[0]; it.y = z.at[1]; tf(it); const st = step; if (a === true) { L.g.mark(!st.miss); step = null; hint.hidden = true; B._want = null; B.msg(''); st.done(id, zid); } return; }
        if (!step.miss) { step.miss = true; L.g.miss(); } B.msg(typeof a === 'string' ? a : `The ${it.name} doesn’t go there.`); box.classList.remove('no'); void box.offsetWidth; box.classList.add('no'); await B.move(id, it.hx, it.hy, 0, 220);
      };
      const B = {
        s, items, zones, el: box,
        task(t, hi) { task.innerHTML = ch(t); hint.hidden = !hi; hint._t = hi; B.msg(''); },
        msg(t) { msg.innerHTML = ch(t || ''); },
        bg: t => { bg.innerHTML = t; }, fx: t => { fx.innerHTML = t; },
        /* o.free(x, y) -> [x, y]: slides freely. o.hold(on): a control you press and hold. o.fix: can't be moved */
        put(id, x, y, html, name, o = {}) {
          let it = items[id]; if (it) it.g.remove(); const g = G('it' + (o.fix ? ' fix' : ''), html); it = items[id] = { id, g, x, y, hx: x, hy: y, name, ...o }; (o.under ? its.prepend(g) : its.append(g)); tf(it); B.hit(id);
          if (o.fix) return it; g.setAttribute('tabindex', 0); g.setAttribute('role', o.free ? 'slider' : 'button'); g.setAttribute('aria-label', name);
          let p0, off, moved; const mv = e => { const p = at(e); if (!moved && Math.hypot(p[0] - p0[0], p[1] - p0[1]) < 5) return; if (!moved) { moved = true; s.classList.add('on'); } it.x = p[0] - off[0]; it.y = p[1] - off[1]; if (o.free) { [it.x, it.y] = o.free(it.x, it.y); o.move?.(it.x, it.y); } tf(it); };
          const end = e => { g.removeEventListener('pointermove', mv); g.removeEventListener('pointerup', end); g.removeEventListener('pointercancel', end); g.classList.remove('drag'); if (o.hold) return o.hold(false); s.classList.toggle('on', !!sel); if (o.free) { it.hx = it.x; it.hy = it.y; if (moved) o.drop?.(it.x, it.y); return; }
            if (!moved) return pick(sel === id ? null : id); if (e.type === 'pointercancel') return B.move(id, it.hx, it.hy, 0, 150);
            const p = at(e), c = [[p[0], p[1]], [it.x + (o.tip?.[0] || 0), it.y + (o.tip?.[1] || 0)]]; let best = null, bd = 1e9; for (const [k, z] of Object.entries(zones)) for (const q of c) { const dx = Math.max(z.x - q[0], 0, q[0] - z.x - z.w), dy = Math.max(z.y - q[1], 0, q[1] - z.y - z.h), d = Math.hypot(dx, dy) * 100 + Math.hypot(z.x + z.w / 2 - q[0], z.y + z.h / 2 - q[1]); if (Math.hypot(dx, dy) < 12 && d < bd) { bd = d; best = k; } } drop(id, best); };
          g.addEventListener('pointerdown', e => { if (e.button || busy || it.off) return; e.preventDefault(); if (its.lastChild !== g) its.append(g); g.focus({ preventScroll: true }); g.setPointerCapture(e.pointerId); p0 = at(e); off = [p0[0] - it.x, p0[1] - it.y]; moved = false; g.classList.add('drag'); if (o.hold) o.hold(true); else g.addEventListener('pointermove', mv); g.addEventListener('pointerup', end); g.addEventListener('pointercancel', end); });
          let down = false; g.addEventListener('keydown', e => { if (busy || it.off) return; const go = e.key === 'Enter' || e.key === ' '; if (o.hold && go) { e.preventDefault(); if (!down) { down = true; o.hold(true); } } else if (o.free) { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!d) return; e.preventDefault(); const k = e.shiftKey ? 10 : 1; [it.x, it.y] = o.free(it.x + d[0] * k, it.y + d[1] * k); it.hx = it.x; it.hy = it.y; tf(it); o.move?.(it.x, it.y); o.drop?.(it.x, it.y); } else if (go) { e.preventDefault(); pick(sel === id ? null : id); if (sel) Object.values(zones)[0]?.g.focus({ preventScroll: true }); } else if (e.key === 'Escape') pick(null); });
          g.addEventListener('keyup', e => { if (down && (e.key === 'Enter' || e.key === ' ')) { down = false; o.hold(false); } }); g.addEventListener('blur', () => { if (down) { down = false; o.hold(false); } });
          return it;
        },
        hit(id) { const g = items[id].g; g.querySelector(':scope>.hit')?.remove(); const b = g.getBBox(), w = Math.max(40, b.width + 8), hh = Math.max(40, b.height + 8), r = document.createElementNS(NS, 'rect'); for (const [k, v] of Object.entries({ class: 'hit', x: b.x + b.width / 2 - w / 2, y: b.y + b.height / 2 - hh / 2, width: w, height: hh, rx: 6 })) r.setAttribute(k, v); g.prepend(r); },
        html(id, t) { items[id].g.innerHTML = t; B.hit(id); },
        rm: (...ids) => ids.forEach(id => { items[id]?.g.remove(); delete items[id]; }),
        set(id, x, y, r = 0) { const i = items[id]; i.x = i.hx = x; i.y = i.hy = y; i.r = r; tf(i); },
        front: id => its.append(items[id].g),
        async move(id, x, y, r = 0, ms = 420) { const i = items[id]; if (!i) return; if (still) ms = 1; const a = [i.x, i.y, i.r || 0], n = B.tok = {}; busy++; await L.loop(box, t => { const k = Math.min(1, t * 1000 / ms), q = k * (2 - k); i.x = a[0] + (x - a[0]) * q; i.y = a[1] + (y - a[1]) * q; i.r = a[2] + (r - a[2]) * q; tf(i); return k >= 1; }); busy--; },
        // tip an item over a place, run f(0 to 1) while it pours, then send it back
        async pour(id, x, y, r = -65, f, back = true, ms = 650) { const i = items[id]; await B.move(id, x, y, r, 260); busy++; await L.loop(box, t => { const k = Math.min(1, t * 1000 / (still ? 1 : ms)); f?.(k); return k >= 1; }); busy--; if (back && items[id]) await B.move(id, i.hx, i.hy, 0, 260); },
        async wait(ms, f) { busy++; await L.loop(box, t => { const k = Math.min(1, t * 1000 / ms); f?.(k); return k >= 1; }); busy--; },
        zone(id, x, y, w, hh, name, to) { zones[id]?.g.remove(); const g = G('', `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="8"/>`); g.setAttribute('role', 'button'); g.setAttribute('aria-label', 'Put it here: ' + name); g.setAttribute('tabindex', -1); let pd = false; g.addEventListener('pointerdown', () => pd = !!sel); g.addEventListener('click', () => { if (pd && sel) drop(sel, id); pd = false; }); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); const k = sel; if (k) { drop(k, id); items[k]?.g.focus({ preventScroll: true }); } } else if (e.key === 'Escape') { const k = sel; pick(null); items[k]?.g.focus(); } }); zs.append(g); zones[id] = { g, x, y, w, h: hh, at: to || [x + w / 2, y + hh / 2] }; },
        nozone: (...ids) => ids.forEach(id => { zones[id]?.g.remove(); delete zones[id]; }),
        // wait for a drop. f(item, place) returns true (right), 'more' (fine, keep going) or a message (wrong)
        on: (f, want) => new Promise(done => { step = { f, done: (a, b) => done([a, b]) }; B._want = want; }),
        // one right move. wrong: { 'item>place' | 'item' | '>place': message }
        async need(t, right, wrong = {}, hi) { B.task(t, hi); show(task); const ok = [].concat(right); return B.on((i, z) => ok.includes(i + '>' + z) || wrong[i + '>' + z] || wrong[i] || wrong['>' + z] || wrong['*'], ok[0]); },
        end() { Object.values(items).forEach(i => { i.off = true; i.g.setAttribute('tabindex', -1); i.g.classList.add('fix'); }); pick(null); step = null; hint.hidden = true; },
        // press-and-hold flow. f(amount) gets a drop at first, then a faster and faster stream
        flow(f, { drop = .05, max = 3, up = 1.2, wait = .3 } = {}) { let on = false; return v => { on = v; if (!v) return f(0, true); f(drop); let last = 0; L.loop(box, t => { if (!on) return true; const d = Math.min(.1, t - last); last = t; if (t > wait) f(Math.min(max, (t - wait) * up + .15) * d); return false; }); }; },
      };
      LAB.B = B; return B;
    };
    // a click-to-type reading taken from the scene
    L.read = (q, v, tol, unit, work = '') => L.ask(q, v, { tol, unit, work: work || `It reads ${v} ${unit}.` });

    /* ---- equipment. (0, 0) is where it stands on the bench ---- */
    const F = s => ch(s).replace(/<\/?span[^>]*>/g, '').replace(/<sub>(.*?)<\/sub>/g, '<tspan dy="3" font-size=".75em">$1</tspan><tspan dy="-3">\u200b</tspan>').replace(/<sup>(.*?)<\/sup>/g, '<tspan dy="-4" font-size=".75em">$1</tspan><tspan dy="4">\u200b</tspan>');
    const T = (x, y, s, c = '') => `<text x="${x}" y="${y}" text-anchor="middle" class="${c}">${F(String(s))}</text>`;
    let uid = 0;
    L.A = {
      F, T,
      table: y => `<path d="M0 ${y}H360" class="bt"/>`,
      balance: (x, y, v) => `<g transform="translate(${x} ${y})"><path d="M-52 0l6-34h92l6 34z" class="pn2"/><rect x="-34" y="-27" width="68" height="20" rx="3" fill="#cfe0c4"/><text x="0" y="-12" text-anchor="middle" class="dk mono">${v} g</text><path d="M0-34v-8" class="wr"/><path d="M-40-44h80" stroke="var(--ln2)" stroke-width="5" stroke-linecap="round"/></g>`,
      beaker: (w, hh, col, lv = 0, x = '') => `${lv ? `<rect x="${-w / 2 + 1}" y="${-lv}" width="${w - 2}" height="${lv}" rx="4" fill="${col}"/>` : ''}<path d="M${-w / 2 - 3} ${-hh}h3v${hh - 6}q0 6 6 6h${w - 12}q6 0 6-6v${-hh + 6}h3" class="gs"/>${x}`,
      flask: (col, lv = .4, x = '') => { const id = 'fk' + uid++; return `<clipPath id="${id}"><path d="M-8-80v24l-24 48q-4 8 5 8h54q9 0 5-8l-24-48v-24z"/></clipPath>${lv ? `<rect x="-36" y="${-58 * lv}" width="72" height="${58 * lv + 1}" fill="${col}" clip-path="url(#${id})"/>` : ''}<path d="M-11-80h3v24l-24 48q-4 8 5 8h54q9 0 5-8l-24-48v-24h3" class="gs"/>${x}`; },
      vol: (col, lv) => { const id = 'vf' + uid++, y = lv <= 1 ? -lv * 50 : -50 - (lv - 1) * 70; return `<clipPath id="${id}"><path d="M-5-124v72a28 27 0 1 0 10 0v-72z"/></clipPath><rect x="-34" y="${y}" width="68" height="${-y + 2}" fill="${col}" clip-path="url(#${id})"/><path d="M-8-124h3v72a28 27 0 1 0 10 0v-72h3" class="gs"/><path d="M-9-92H9" stroke="var(--bad)" stroke-width="1.500"/>`; },
      bottle: (lab, col = '#e3edf1', cap = 'var(--ink2)') => `<rect x="-14" y="-32" width="28" height="32" rx="4" fill="${col}" stroke="var(--ln2)" stroke-width="1.500"/><rect x="-7" y="-43" width="14" height="11" rx="2" fill="${cap}"/>` + T(0, 13, lab, 'sm'),
      jar: (lab, col = '#fff') => `<rect x="-20" y="-34" width="40" height="34" rx="5" class="th"/><path d="M-18-20q9-5 18 0t18 0v16q0 3-3 3h-30q-3 0-3-3z" fill="${col}" stroke="var(--ln2)" stroke-width=".6"/>` + T(0, 13, lab, 'sm'),
      spatula: (col = '#fff') => `<path d="M0 0L26-34" stroke="var(--ln2)" stroke-width="4" stroke-linecap="round"/><ellipse cx="-3" cy="3" rx="10" ry="4.500" class="mt2"/><path d="M-11 1q8-8 16 0z" fill="${col}" stroke="var(--ln2)" stroke-width=".7"/>`,
      wash: () => `<rect x="-15" y="-46" width="30" height="46" rx="6" fill="#d8e9f1" stroke="var(--ln2)" stroke-width="1.500"/><path d="M0-46v-10q0-6-6-6h-14l-6 6" class="wr" style="stroke:var(--ln2)"/>` + T(0, -18, '{H2O}', 'dk sm'),
      cyl: (col, lv = .7, lab = '') => `<rect x="-10" y="${-58 * lv - 3}" width="20" height="${58 * lv}" fill="${col}"/><path d="M-13-70h3v66h20v-66h3M-16 0h32l-6-4h-20z" class="gs"/>` + (lab ? T(0, 13, lab, 'sm') : ''),
      funnel: () => '<path d="M-22-30h44L4-6v24h-8v-24z" class="gs" fill="var(--sf)"/>',
      rod: () => '<path d="M0 0L14-74" stroke="var(--glass)" stroke-width="5" stroke-linecap="round"/><path d="M0 0L14-74" stroke="var(--ln2)" stroke-width="1"/>',
      paper: (col, lab) => `<rect x="-7" y="-34" width="14" height="34" fill="${col}" stroke="var(--ln2)"/>` + (lab ? T(0, 13, lab, 'sm') : ''),
      bath: (t, w = 84) => `<rect x="${-w / 2}" y="-50" width="${w}" height="50" rx="6" class="pn2"/><path d="M${-w / 2 + 5}-42h${w - 10}v22h${-w + 10}z" fill="#a9d4e8"/>` + T(0, -6, t, 'sm'),
      boat: (n = 0, col = '#fff') => `${n ? `<path d="M${-6 - n * 4} -8q${6 + n * 4} ${-6 - n * 9} ${12 + n * 8} 0z" fill="${col}" stroke="var(--ln2)" stroke-width=".6"/>` : ''}<path d="M-24-10h48l-7 10h-34z" class="th"/>`,
      thermo: (t, lo = 10, hi = 60, H = 120) => { let s = `<rect x="-6" y="${-H - 14}" width="12" height="${H + 14}" rx="6" class="th"/><circle cx="0" cy="-6" r="6" fill="#c33"/>`; const y = v => -14 - (v - lo) / (hi - lo) * (H - 14); for (let v = lo; v <= hi; v++) s += `<path d="M6 ${y(v).toFixed(1)}h${v % 10 ? v % 5 ? 3 : 5 : 8}" class="tk" stroke-width=".8"/>` + (v % 10 ? '' : `<text x="16" y="${y(v) + 4}" class="sm">${v}</text>`); return s + `<path d="M0-6V${y(t).toFixed(1)}" stroke="#c33" stroke-width="4"/>`; },
      knob: (col = 'var(--acc)') => `<circle r="12" fill="${col}"/><path d="M-4-4v8M0-4v8M4-4v8" stroke="var(--on)" stroke-width="1.500"/>`,
      tap: open => `<rect x="-22" y="-9" width="44" height="18" rx="9" fill="var(--acc)"/><path d="${open ? 'M0-7v14' : 'M-14 0h28'}" stroke="var(--on)" stroke-width="4" stroke-linecap="round"/>`,
      watch: (t, lab = 'Press') => `<rect x="-5" y="-40" width="10" height="10" rx="2" class="mt2"/><circle r="31" class="pn2"/><text y="6" text-anchor="middle" class="big">${t}</text>` + T(0, 21, lab, 'sm'),
      // two close-up scales share this: value read at the bottom of the curve
      close: (x, y, w, hh, read, col = '#bcd9e6', down = true, k = 95) => { const id = 'zc' + uid++, c = y + hh / 2, Z = r => c + (r - read) * k * (down ? 1 : -1); let s = `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="9" class="pn2"/><clipPath id="${id}"><rect x="${x + 1}" y="${y + 1}" width="${w - 2}" height="${hh - 2}" rx="8"/></clipPath><g clip-path="url(#${id})"><rect x="${x + 10}" y="${c}" width="${w * .5}" height="${hh}" fill="${col}"/><path d="M${x + 10} ${c - 6}q${w * .25} 12 ${w * .5} 0" class="gs"/>`; const n = Math.ceil(hh / 2 / k * 10) + 1, b = Math.round(read * 10); for (let i = b - n; i <= b + n; i++) { if (i < 0) continue; const r = i / 10, big = i % 10 === 0, mid = i % 5 === 0; s += `<path d="M${x + w * .5 + 10} ${Z(r)}h${big ? -26 : mid ? -18 : -11}" class="tk"/>` + (mid ? `<text x="${x + w * .5 + 15}" y="${Z(r) + 5}">${r.toFixed(1)}</text>` : ''); } return s + '</g>'; },
      ruler: (len, u) => { let s = `<rect x="0" y="${-len * u - 6}" width="46" height="${len * u + 12}" rx="2" fill="#f2e3b6" fill-opacity=".93" stroke="#8a7a45"/>`; for (let i = 0; i <= len * 10; i++) s += `<path d="M46 ${(-i * u / 10).toFixed(2)}h${i % 10 ? i % 5 ? -7 : -11 : -17}" stroke="#4d4425" stroke-width="${i % 10 ? .7 : 1.300}"/>` + (i % 10 ? '' : `<text x="14" y="${-i * u / 10 + 4}" text-anchor="middle" class="dk">${i / 10}</text>`); return s; },
    };
    // a burette you run by holding the tap. returns { v, start }
    L.burette = (B, { x = 60, top = 14, col = '#bcd9e6', closeAt = [150, 40, 110, 150] } = {}) => ({ draw: r => { const y = q => top + 10 + q * 3.6; let s = `<rect x="${x - 9}" y="${y(r)}" width="18" height="${y(52) - y(r)}" fill="${col}"/><path d="M${x - 10} ${top}V${y(52)}l7 8M${x + 10} ${top}V${y(52)}l-7 8" class="gs"/>`; for (let i = 0; i <= 50; i += 5) s += `<path d="M${x + 10} ${y(i)}h${i % 10 ? -6 : -10}" class="tk"/>` + (i % 10 ? '' : `<text x="${x + 15}" y="${y(i) + 4}" class="sm">${i}</text>`); return s + L.A.close(...closeAt, r, col); }, tapY: top + 10 + 52 * 3.6 + 14 });
  });
})();
