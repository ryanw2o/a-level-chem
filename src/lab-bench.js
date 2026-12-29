/* The lab bench: an SVG scene, 360 units wide, with equipment you pick up and drop on places.
   Works by dragging, by tapping an item and then a place, or by keyboard (Enter to pick up, Tab to a place, Enter to put down). */
(() => {
  const NS = 'http://www.w3.org/2000/svg', still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const G = (cls, html = '') => { const g = document.createElementNS(NS, 'g'); if (cls) g.setAttribute('class', cls); g.innerHTML = html; return g; };
  /* Liquids. A container's art holds <path class="lq" data-p="inside outline" data-l="depth" data-lip="half width of the mouth,height">.
     The surface stays level when the container tips, and the amount of liquid stays the same. */
  const cut = (P, nx, ny, c) => { const o = []; P.forEach((a, i) => { const b = P[(i + 1) % P.length], da = a[0] * nx + a[1] * ny - c, db = b[0] * nx + b[1] * ny - c; if (da >= 0) o.push(a); if (da * db < 0) { const t = da / (da - db); o.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } }); return o; };
  const area = P => Math.abs(P.reduce((s, a, i) => { const b = P[(i + 1) % P.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2;
  const level = (P, A, r) => { const nx = Math.sin(r), ny = Math.cos(r); let lo = 1e9, hi = -1e9; for (const [x, y] of P) { const w = x * nx + y * ny; lo = Math.min(lo, w); hi = Math.max(hi, w); } for (let i = 0; i < 15; i++) { const m = (lo + hi) / 2; area(cut(P, nx, ny, m)) > A ? lo = m : hi = m; } return (lo + hi) / 2; };
  const pts = q => q._p ||= q.dataset.p.split(' ').map(a => a.split(',').map(Number)), amount = q => area(cut(pts(q), 0, 1, -q.dataset.l));
  const draw = (P, A, r) => { const c = A > .5 ? cut(P, Math.sin(r), Math.cos(r), level(P, A, r)) : []; return c.length ? 'M' + c.map(a => a[0].toFixed(1) + ' ' + a[1].toFixed(1)).join('L') + 'z' : ''; };
  const relevel = (g, deg) => g.querySelectorAll('.lq').forEach(q => q.setAttribute('d', draw(pts(q), amount(q), deg * Math.PI / 180)));
  // how far to tip so that the surface just reaches the lip
  const tilt = (q, lip) => { const P = pts(q), A = amount(q); let a = 8, b = 118; for (let i = 0; i < 9; i++) { const m = (a + b) / 2, r = m * Math.PI / 180; level(P, A, r) <= lip[0] * Math.sin(r) - lip[1] * Math.cos(r) ? b = m : a = m; } return Math.max(28, Math.min(112, b + 3)); };
  LAB.ext.push((L, host, show) => {
    const { el } = App, { h, ch, svg } = L;
    L.bench = (H, label) => {
      const task = h('p', '', { class: 'bn-t', role: 'status' }), how = h('p', '', { class: 'bn-h', role: 'status' }), box = el('div', { class: 'lb-a bn' }), msg = h('p', '', { class: 'lb-m', role: 'status' }), hint = L.btn('Hint', () => { if (step && !step.miss) { step.miss = true; } B.msg([hint._t, tell()].filter(Boolean).join(' ')); }, true); hint.hidden = true;
      box.innerHTML = svg(360, H, '', label); const s = box.querySelector('svg'); s.setAttribute('role', 'group'); s.style.maxWidth = '620px';
      const bg = G(), cords = G(), its = G(), st = G('bn-fx'), over = G('bn-fx'), fx = G('bn-fx'), zs = G('bn-z'); s.append(bg, cords, its, st, over, fx, zs); L.add(task, how, box, el('div', { class: 'bn-b' }, msg, hint));
      const items = {}, zones = {}; let sel = null, step = null, busy = 0, want = null;
      const the = n => /^(your|the|both|a|an) /.test(n) ? n : 'the ' + n;
      const tell = () => { const [a, b] = (want || '').split('>'), i = items[a], z = zones[b]; return i && z ? `Move <strong>${the(i.name)}</strong> to <strong>${the(z.name)}</strong>.` : ''; };
      // the guide: says which item goes where, and outlines both
      const guide = () => { const [a, b] = LAB.guide() && !busy && want ? want.split('>') : [], t = LAB.guide() ? tell() : ''; for (const k in items) items[k].g.classList.toggle('gd', k === a && !items[k].fix); for (const k in zones) zones[k].g.classList.toggle('gd', k === b); if (how._t !== t) { how._t = t; how.innerHTML = t; } hint.hidden = LAB.guide() ? !hint._t : !(hint._t || want); };
      const at = e => { const m = s.getScreenCTM().inverse(); return [e.clientX * m.a + m.e, e.clientY * m.d + m.f]; };
      const tf = i => { const r = i.r || 0; i.g.setAttribute('transform', `translate(${i.x.toFixed(2)} ${i.y.toFixed(2)}) rotate(${r.toFixed(2)})`); if (r !== (i.lr || 0)) { i.lr = r; relevel(i.g, r); i.g.classList.toggle('tilt', Math.abs(r) > 4); } if (i.cord) { const [x, y, c, dx = 0, dy = 0, cx = 0, cy = -28] = i.cord, X = i.x + dx, Y = i.y + dy; i.line ||= cords.appendChild(G()); i.line.innerHTML = `<path d="M${x} ${y}C${x + cx} ${y + cy} ${X} ${Math.min(Y, y) - 46} ${X} ${Y}" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`; } };
      // taking the lid off leaves it on the bench
      const uncap = i => { const c = i.g.querySelector('.cap'); if (!c || i.g.classList.contains('open')) return; i.g.classList.add('open'); i.lid = G('', c.outerHTML.replace('class="cap"', '')); i.lid.setAttribute('transform', `translate(${i.hx} ${i.hy + 32})`); its.prepend(i.lid); }, recap = i => { i.g.classList.remove('open'); i.lid?.remove(); i.lid = null; };
      const pick = id => { if (sel) items[sel]?.g.classList.remove('sel'); sel = id; s.classList.toggle('on', !!id); if (id) items[id].g.classList.add('sel'); Object.values(zones).forEach(z => z.g.setAttribute('tabindex', id ? 0 : -1)); };
      const drop = async (id, zid) => {
        pick(null); const it = items[id], z = zones[zid]; if (!it) return; if (!z || !step || busy) return B.home(id, 180);
        const a = step.f(id, zid); if (a === true || a === 'more') { const st = step; if (a === true) { L.g.mark(!st.miss); step = null; B._want = null; hint._t = ''; guide(); B.msg(''); } if (z.to) await B.place(id, z); if (a === true) st.done(id, zid); return; }
        if (!step.miss) { step.miss = true; L.g.miss(); } B.msg(typeof a === 'string' ? a : `The ${it.name} doesn’t go there.`); box.classList.remove('no'); void box.offsetWidth; box.classList.add('no'); await B.home(id, 220); guide();
      };
      const B = {
        s, items, zones, el: box,
        get _want() { return want; }, set _want(v) { want = v; guide(); },
        task(t, hi) { task.innerHTML = ch(t); hint._t = hi ? ch(hi) : ''; want = null; guide(); B.msg(''); }, guide,
        over: t => { over.innerHTML = t; },
        msg(t) { msg.innerHTML = ch(t || ''); },
        bg: t => { bg.innerHTML = t; }, fx: t => { fx.innerHTML = t; },
        /* o.free(x, y) -> [x, y]: slides freely. o.hold(on): a control you press and hold. o.fix: can't be moved */
        put(id, x, y, html, name, o = {}) {
          let it = items[id]; if (it) { it.g.remove(); it.line?.remove(); it.lid?.remove(); } const g = G('it' + (o.fix ? ' fix' : ''), html); it = items[id] = { id, g, x, y, hx: x, hy: y, name, ...o }; (o.under ? its.prepend(g) : its.append(g)); if (o.r) { it.hr = o.r; } tf(it); B.hit(id); guide();
          if (o.fix) return it; g.setAttribute('tabindex', 0); g.setAttribute('role', o.free ? 'slider' : 'button'); g.setAttribute('aria-label', name);
          let p0, off, moved; const mv = e => { const p = at(e); if (!moved && Math.hypot(p[0] - p0[0], p[1] - p0[1]) < 5) return; if (!moved) { moved = true; s.classList.add('on'); if (!o.free) uncap(it); if (it.r) { it.r = 0; } } it.x = p[0] - off[0]; it.y = p[1] - off[1]; if (o.free) { [it.x, it.y] = o.free(it.x, it.y); o.move?.(it.x, it.y); } tf(it); };
          const end = e => { g.removeEventListener('pointermove', mv); g.removeEventListener('pointerup', end); g.removeEventListener('pointercancel', end); g.classList.remove('drag'); if (o.hold) return o.hold(false); s.classList.toggle('on', !!sel); if (o.free) { it.hx = it.x; it.hy = it.y; if (moved) o.drop?.(it.x, it.y); return; }
            if (!moved) return pick(sel === id ? null : id); if (e.type === 'pointercancel') return B.home(id, 150);
            const p = at(e), c = [[p[0], p[1]], [it.x + (o.tip?.[0] || 0), it.y + (o.tip?.[1] || 0)]]; let best = null, bd = 1e9; for (const [k, z] of Object.entries(zones)) for (const q of c) { const dx = Math.max(z.x - q[0], 0, q[0] - z.x - z.w), dy = Math.max(z.y - q[1], 0, q[1] - z.y - z.h), d = Math.hypot(dx, dy) * 100 + Math.hypot(z.x + z.w / 2 - q[0], z.y + z.h / 2 - q[1]); if (Math.hypot(dx, dy) < 12 && d < bd) { bd = d; best = k; } } drop(id, best); };
          g.addEventListener('pointerdown', e => { if (e.button || busy || it.off) return; e.preventDefault(); if (its.lastChild !== g) its.append(g); g.focus({ preventScroll: true }); g.setPointerCapture(e.pointerId); p0 = at(e); off = [p0[0] - it.x, p0[1] - it.y]; moved = false; g.classList.add('drag'); if (o.hold) o.hold(true); else g.addEventListener('pointermove', mv); g.addEventListener('pointerup', end); g.addEventListener('pointercancel', end); });
          let down = false; g.addEventListener('keydown', e => { if (busy || it.off) return; const go = e.key === 'Enter' || e.key === ' '; if (o.hold && go) { e.preventDefault(); if (!down) { down = true; o.hold(true); } } else if (o.free) { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!d) return; e.preventDefault(); const k = e.shiftKey ? 10 : 1; [it.x, it.y] = o.free(it.x + d[0] * k, it.y + d[1] * k); it.hx = it.x; it.hy = it.y; tf(it); o.move?.(it.x, it.y); o.drop?.(it.x, it.y); } else if (go) { e.preventDefault(); pick(sel === id ? null : id); if (sel) Object.values(zones)[0]?.g.focus({ preventScroll: true }); } else if (e.key === 'Escape') pick(null); });
          g.addEventListener('keyup', e => { if (down && (e.key === 'Enter' || e.key === ' ')) { down = false; o.hold(false); } }); g.addEventListener('blur', () => { if (down) { down = false; o.hold(false); } });
          return it;
        },
        hit(id) { const g = items[id].g; g.querySelector(':scope>.hit')?.remove(); const b = g.getBBox(), w = Math.max(40, b.width + 8), hh = Math.max(40, b.height + 8), r = document.createElementNS(NS, 'rect'); for (const [k, v] of Object.entries({ class: 'hit', x: b.x + b.width / 2 - w / 2, y: b.y + b.height / 2 - hh / 2, width: w, height: hh, rx: 6 })) r.setAttribute(k, v); g.prepend(r); },
        html(id, t) { const i = items[id]; i.g.innerHTML = t; B.hit(id); if (i.r) relevel(i.g, i.r); },
        rm: (...ids) => ids.forEach(id => { const i = items[id]; if (!i) return; i.g.remove(); i.line?.remove(); i.lid?.remove(); delete items[id]; }),
        set(id, x, y, r = 0) { const i = items[id]; i.x = i.hx = x; i.y = i.hy = y; i.r = i.hr = r; recap(i); tf(i); },
        front: id => its.append(items[id].g),
        async move(id, x, y, r = 0, ms = 420) { const i = items[id]; if (!i) return; if (still) ms = 1; const a = [i.x, i.y, i.r || 0], n = B.tok = {}; busy++; await L.loop(box, t => { const k = Math.min(1, t * 1000 / ms), q = k * (2 - k); i.x = a[0] + (x - a[0]) * q; i.y = a[1] + (y - a[1]) * q; i.r = a[2] + (r - a[2]) * q; tf(i); return k >= 1; }); busy--; },
        // several movements in a row. Nothing can be picked up until they finish
        async run(f) { busy++; s.classList.add('busy'); guide(); try { await f(); } finally { if (!--busy) s.classList.remove('busy'); guide(); } },
        idle: () => new Promise(r => { const t = () => busy ? setTimeout(t, 30) : r(); t(); }),
        // lift it clear, go across, then come down. top: the height it must clear
        async go(id, x, y, r = 0, top = null) { const i = items[id]; if (!i) return; const sp = (a, b) => 70 + Math.hypot(a, b) * 1.15; if (top != null && i.y > top && Math.abs(i.x - x) > 3) await B.move(id, i.x, top, i.r || 0, sp(0, i.y - top)); if (top != null && Math.abs(i.x - x) > 3) await B.move(id, x, Math.min(top, i.y), r, sp(i.x - x, 0)); await B.move(id, x, y, r, sp(i.x - x, i.y - y)); },
        async home(id, ms) { const i = items[id]; if (!i) return; await B.run(async () => { if (ms) await B.move(id, i.hx, i.hy, i.hr || 0, ms); else await B.go(id, i.hx, i.hy, i.hr || 0, i.rim ?? Math.min(i.y, i.hy)); }); if (items[id]) recap(i); },
        // put it down in a place. A number for via is the rim it has to go over. A pair is a point to slide in from
        async place(id, z) { const i = items[id], v = z.via; await B.run(async () => { if (typeof v === 'number') await B.go(id, z.at[0], z.at[1], 0, v - 3 - (i.low || 0)); else { if (v) await B.move(id, v[0], v[1], 0, 200); await B.move(id, z.at[0], z.at[1], 0, v ? 260 : 150); } }); },
        // tip it over a mouth [x, y of the rim, y where the stream lands, half width]. f runs from 0 to 1 while it pours
        async pour(id, [mx, my, floor, mw = 6], { f, back = true, ms = 850, col, use = .14, solid, drops, dir, keep } = {}) {
          const i = items[id], q = i.g.querySelector('.lq'), lip = i.noz ? [i.noz[0], -i.noz[1]] : i.lip || q?.dataset.lip.split(',').map(Number) || [10, 30]; uncap(i); if (its.lastChild !== i.g) its.append(i.g);
          if (i.noz) dir = 1; else { dir ||= i.hx <= mx ? 1 : -1; if (dir > 0 && mx < lip[1] + 6) dir = -1; if (dir < 0 && mx > 354 - lip[1]) dir = 1; }
          const tx = mx - dir * Math.max(1, mw - 9), ty = my - (i.noz ? 6 : 9), lx = lip[0] * dir, ly = -lip[1], l0 = q ? +q.dataset.l : 0, lv = l => { if (q && !f?.own) { const n = i.g.querySelector('.lq'); n.dataset.l = l; } };
          const ang = () => { if (i.noz) return 14; const n = i.g.querySelector('.lq'); return n && !solid ? tilt(n, lip) : 104; };
          const pose = (r, up = 0) => { const a = dir * r * Math.PI / 180; return [tx - (lx * Math.cos(a) - ly * Math.sin(a)), ty - up - (lx * Math.sin(a) + ly * Math.cos(a)), dir * r]; }, to = p => { [i.x, i.y, i.r] = p; tf(i); };
          await B.run(async () => {
            const up = i.noz ? 14 : lip[1] * .9, h = pose(0, i.noz ? 14 : 0); h[1] = Math.min(h[1], my - 8); await B.go(id, h[0], i.noz ? h[1] : ty - 4, 0, i.noz ? my - 8 + (lip[1] - 40) * 0 : ty - 4);
            const r0 = ang(), y0 = i.y; const lean = async (a, b, n) => L.loop(box, t => { const k = Math.min(1, t * 1000 / (still ? 1 : n)), e = a + (b - a) * k; const p = pose(r0 * e); const flat = pose(0); to([p[0], p[1] + (y0 - flat[1]) * (1 - e) ** .6 * (e < 1 ? 1 : 0), p[2]]); return k >= 1; });
            await lean(0, 1, 260); const c = col || q?.getAttribute('fill') || '#9fc3d4'; let r1 = r0;
            await L.loop(box, t => { const k = Math.min(1, t * 1000 / (still ? 1 : ms)); if (!keep) lv(l0 * (1 - use * k)); f?.(k); r1 = ang(); to(pose(r1)); const x = tx, y = ty, ph = t * 3; st.innerHTML = solid || drops ? Array.from({ length: drops ? 2 : 7 }, (_, n) => { const e = (ph + n / (drops ? 2 : 7)) % 1; return `<circle cx="${x + dir * 2 + (drops ? 0 : (n % 3 - 1) * 2.4)}" cy="${y + 2 + (floor - y - 3) * e * e}" r="${drops ? 2.4 : 1.9}" fill="${c}" stroke="var(--ln2)" stroke-width=".6"/>`; }).join('') : `<path d="M${x} ${y + 1}q${dir * 3} 1 ${dir * 3.5} 9V${floor}" fill="none" stroke="${c}" stroke-width="3.4" stroke-linecap="round" style="filter:brightness(.86)"/>`; return k >= 1; }); st.innerHTML = '';
            const r2 = r1; await L.loop(box, t => { const k = Math.min(1, t * 1000 / (still ? 1 : 200)), e = 1 - k; const p = pose(r2 * e); to([p[0], p[1] + (y0 - pose(0)[1]) * (1 - e) ** .6, p[2]]); return k >= 1; }); i.r = 0; tf(i); if (back) await B.home(id);
          });
        },
        // lower its tip through a mouth [x, y of the rim, y to reach], wait while f runs, and lift it out
        async dip(id, [mx, my, deep], { f, back = true, ms = 700, stay } = {}) { const i = items[id], t = i.tip || [0, 0]; if (its.lastChild !== i.g) its.append(i.g); await B.run(async () => { await B.go(id, mx - t[0], my - 7 - t[1], 0, my - 7 - t[1]); await B.move(id, mx - t[0], deep - t[1], 0, 80 + (deep - my) * 3); if (f || ms) await L.loop(box, s => { const k = Math.min(1, s * 1000 / (still ? 1 : ms)); f?.(k); return k >= 1; }); if (stay) return; await B.move(id, mx - t[0], my - 7 - t[1], 0, 80 + (deep - my) * 3); if (back) await B.home(id); }); },
        // tap a spatula out over a mouth, then go back to the jar for more
        async sprinkle(id, [mx, my, floor], col, f) { const i = items[id]; await B.run(async () => { await B.go(id, mx + 6, my - 12, 0, my - 12); const heap = i.g.querySelector('.heap'); await L.loop(box, t => { const k = Math.min(1, t * 1000 / (still ? 1 : 480)); i.r = -16 * Math.sin(k * Math.PI) + Math.sin(k * 30) * 3; tf(i); if (heap) heap.style.opacity = 1 - k; st.innerHTML = Array.from({ length: 6 }, (_, n) => { const e = (t * 3 + n / 6) % 1; return `<circle cx="${mx + (n % 3 - 1) * 3}" cy="${my - 8 + (floor - my + 6) * e * e}" r="1.9" fill="${col}" stroke="var(--ln2)" stroke-width=".6"/>`; }).join(''); return k >= 1; }); st.innerHTML = ''; f?.(); await B.home(id); if (heap) heap.style.opacity = 1; }); },
        // a stream from a tap or bottle that stays put. null clears it
        stream(x, y, y2, col) { st.innerHTML = x == null ? '' : `<path d="M${x} ${y}V${y2}" stroke="${col}" stroke-width="3" stroke-linecap="round" style="filter:brightness(.86)"/>`; },
        async wait(ms, f) { await B.run(() => L.loop(box, t => { const k = Math.min(1, t * 1000 / ms); f?.(k); return k >= 1; })); },
        zone(id, x, y, w, hh, name, to, via) { zones[id]?.g.remove(); const g = G('', `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="8"/>`); g.setAttribute('role', 'button'); g.setAttribute('aria-label', 'Put it here: ' + name); g.setAttribute('tabindex', -1); let pd = false; g.addEventListener('pointerdown', () => pd = !!sel); g.addEventListener('click', () => { if (pd && sel) drop(sel, id); pd = false; }); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); const k = sel; if (k) { drop(k, id); items[k]?.g.focus({ preventScroll: true }); } } else if (e.key === 'Escape') { const k = sel; pick(null); items[k]?.g.focus(); } }); zs.append(g); zones[id] = { g, x, y, w, h: hh, name, to, via, at: to || [x + w / 2, y + hh / 2] }; guide(); },
        nozone: (...ids) => ids.forEach(id => { zones[id]?.g.remove(); delete zones[id]; }),
        // wait for a drop. f(item, place) returns true (right), 'more' (fine, keep going) or a message (wrong)
        on: (f, w) => new Promise(done => { step = { f, done: (a, b) => done([a, b]) }; B._want = w; }),
        // one right move. wrong: { 'item>place' | 'item' | '>place': message }
        async need(t, right, wrong = {}, hi) { B.task(t, hi); show(task); const ok = [].concat(right); return B.on((i, z) => ok.includes(i + '>' + z) || wrong[i + '>' + z] || wrong[i] || wrong['>' + z] || wrong['*'], ok[0]); },
        end() { Object.values(items).forEach(i => { i.off = true; i.g.setAttribute('tabindex', -1); i.g.classList.add('fix'); }); pick(null); step = null; want = null; hint._t = ''; guide(); },
        // press-and-hold flow. f(amount) gets a drop at first, then a faster and faster stream
        flow(f, { drop = .05, max = 3, up = 1.2, wait = .3 } = {}) { let on = false; return v => { on = v; if (!v) return f(0, true); f(drop); let last = 0; L.loop(box, t => { if (!on) return true; const d = Math.min(.1, t - last); last = t; if (t > wait) f(Math.min(max, (t - wait) * up + .15) * d); return false; }); }; },
      };
      LAB.B = B; B.stage = () => step; return B;
    };
    // a click-to-type reading taken from the scene
    L.read = (q, v, tol, unit, work = '') => L.ask(q, v, { tol, unit, work: work || `It reads ${v} ${unit}.` });

    /* ---- equipment. (0, 0) is where it stands on the bench ---- */
    const F = s => ch(s).replace(/<\/?span[^>]*>/g, '').replace(/<sub>(.*?)<\/sub>/g, '<tspan dy="3" font-size=".75em">$1</tspan><tspan dy="-3">\u200b</tspan>').replace(/<sup>(.*?)<\/sup>/g, '<tspan dy="-4" font-size=".75em">$1</tspan><tspan dy="4">\u200b</tspan>');
    const T = (x, y, s, c = '') => `<text x="${x}" y="${y}" text-anchor="middle" class="${c}">${F(String(s))}</text>`;
    let uid = 0;
    L.A = {
      F, T,
      // liquid inside an outline. lip: half width of the mouth, height
      lq: (P, lv, col, lip) => { const q = P.map(a => a.join()).join(' '); return `<path class="lq" data-p="${q}" data-l="${lv}" data-lip="${lip}" fill="${col}" d="${draw(P, area(cut(P, 0, 1, -lv)), 0)}"/>`; },
      shelf: (x, x2, y) => `<rect x="${x}" y="${y}" width="${x2 - x}" height="4" rx="1.500" fill="var(--ln2)"/>`,
      // a clamp stand. arms: [height, x of the clamp]
      stand: (x, y, top, arms) => `<path d="M${x} ${y - 4}V${top}" stroke="#6d7a82" stroke-width="5" stroke-linecap="round"/><rect x="${x - 26}" y="${y - 6}" width="52" height="6" rx="2" fill="#6d7a82"/>` + arms.map(([h, X]) => `<path d="M${x} ${h}H${X}" stroke="#6d7a82" stroke-width="4"/><rect x="${x - 5}" y="${h - 5}" width="10" height="10" rx="2" fill="#4d5960"/><rect x="${X - 6}" y="${h - 7}" width="12" height="14" rx="2.500" fill="#4d5960"/>`).join(''),
      rack: (x, y, w = 34) => `<rect x="${x - w / 2}" y="${y - 18}" width="${w}" height="18" rx="3" fill="#b98a55"/><path d="M${x - w / 2} ${y - 18}h${w}" stroke="#8a6334" stroke-width="2"/>`,
      table: y => `<path d="M0 ${y}H360" class="bt"/>`,
      balance: (x, y, v) => `<g transform="translate(${x} ${y})"><path d="M-52 0l6-34h92l6 34z" class="pn2"/><rect x="-34" y="-27" width="68" height="20" rx="3" fill="#cfe0c4"/><text x="0" y="-12" text-anchor="middle" class="dk mono">${v} g</text><path d="M0-34v-8" class="wr"/><path d="M-40-44h80" stroke="var(--ln2)" stroke-width="5" stroke-linecap="round"/></g>`,
      beaker: (w, hh, col, lv = 0, x = '') => `${L.A.lq([[-w / 2 + 1, -hh], [-w / 2 + 1, -4], [-w / 2 + 5, -1], [w / 2 - 5, -1], [w / 2 - 1, -4], [w / 2 - 1, -hh]], lv, col, [w / 2 + 2, hh])}<path d="M${-w / 2 - 3} ${-hh}h3v${hh - 6}q0 6 6 6h${w - 12}q6 0 6-6v${-hh + 6}h3" class="gs"/>${x}`,
      flask: (col, lv = .4, x = '') => L.A.lq([[-7, -80], [-7, -56], [-31, -8], [-27, -1], [27, -1], [31, -8], [7, -56], [7, -80]], 58 * lv, col, [9, 80]) + `<path d="M-11-80h3v24l-24 48q-4 8 5 8h54q9 0 5-8l-24-48v-24h3" class="gs"/>${x}`,
      vol: (col, lv) => L.A.lq([[-4, -124], [-4, -52], ...Array.from({ length: 23 }, (_, i) => { const a = -1.75 - i / 22 * 5.92; return [26.5 * Math.cos(a), -26 + 25.5 * Math.sin(a)]; }), [4, -52], [4, -124]], lv <= 1 ? lv * 50 : 50 + (lv - 1) * 70, col, [6, 124]) + `<path d="M-8-124h3v72a28 27 0 1 0 10 0v-72h3" class="gs"/><path d="M-9-92H9" stroke="var(--bad)" stroke-width="1.500"/>`,
      bottle: (lab, col = '#e3edf1', cap = 'var(--ink2)', glass = 'none') => L.A.lq([[-13, -1], [13, -1], [13, -29], [6, -33], [6, -40], [-6, -40], [-6, -33], [-13, -29]], 24, col, [7, 41]) + `<path d="M-7-41v8q-7 1-7 6v23q0 4 4 4h20q4 0 4-4v-23q0-5-7-6v-8z" fill="${glass}" fill-opacity=".75" stroke="var(--ln2)" stroke-width="1.800" stroke-linejoin="round"/><g class="cap"><rect x="-8" y="-45" width="16" height="10" rx="2" fill="${cap}"/></g>` + T(0, 16, lab, 'sm'),
      jar: (lab, col = '#fff') => `<rect x="-20" y="-34" width="40" height="34" rx="5" class="th"/><path d="M-18-20q9-5 18 0t18 0v16q0 3-3 3h-30q-3 0-3-3z" fill="${col}" stroke="var(--ln2)" stroke-width=".6"/>` + T(0, 16, lab, 'sm'),
      spatula: (col = '#fff') => `<path d="M0 0L26-34" stroke="var(--ln2)" stroke-width="4" stroke-linecap="round"/><ellipse cx="-3" cy="3" rx="10" ry="4.500" class="mt2"/><path class="heap" d="M-12 1q9-11 18 0z" fill="${col}" stroke="var(--ln2)" stroke-width=".7"/>`,
      wash: () => `<rect x="-15" y="-46" width="30" height="46" rx="6" fill="#d8e9f1" stroke="var(--ln2)" stroke-width="1.500"/><path d="M0-46v-10q0-6 6-6h22l5 6" class="wr" style="stroke:var(--ln2)"/>` + T(0, -18, '{H2O}', 'dk sm'),
      cyl: (col, lv = .7, lab = '') => `${L.A.lq([[-9, -70], [-9, -4], [9, -4], [9, -70]], 58 * lv + 4, col, [12, 70])}<path d="M-13-70h3v66h20v-66h3M-16 0h32l-6-4h-20z" class="gs"/>` + (lab ? T(0, 16, lab, 'sm') : ''),
      funnel: () => '<path d="M-22-30h44L4-6v24h-8v-24z" class="gs" fill="var(--sf)"/>',
      rod: () => '<path d="M0 0L14-74" stroke="var(--glass)" stroke-width="5" stroke-linecap="round"/><path d="M0 0L14-74" stroke="var(--ln2)" stroke-width="1"/>',
      paper: (col, lab) => `<rect x="-7" y="-34" width="14" height="34" fill="${col}" stroke="var(--ln2)"/>` + (lab ? T(0, 16, lab, 'sm') : ''),
      // a water bath. bathF is the water in front of whatever stands in it
      bath: (t, w = 84) => `<rect x="${-w / 2}" y="-12" width="${w}" height="12" rx="3" class="pn2"/><path d="M${-w / 2 + 2}-54V-12h${w - 4}V-54" fill="none" class="gs"/><rect x="${-w / 2 + 4}" y="-44" width="${w - 8}" height="32" fill="#a9d4e8" opacity=".6"/>` + T(0, -2, t, 'sm'),
      bathF: (w = 84) => `<rect x="${-w / 2 + 4}" y="-44" width="${w - 8}" height="32" fill="#a9d4e8" opacity=".5"/>`,
      boat: (n = 0, col = '#fff') => `${n ? `<path d="M${-6 - n * 4} -8q${6 + n * 4} ${-6 - n * 9} ${12 + n * 8} 0z" fill="${col}" stroke="var(--ln2)" stroke-width=".6"/>` : ''}<path d="M-24-10h48l-7 10h-34z" class="th"/>`,
      thermo: (t, lo = 10, hi = 60, H = 120) => { let s = `<rect x="-6" y="${-H - 14}" width="12" height="${H + 14}" rx="6" class="th"/><circle cx="0" cy="-6" r="6" fill="#c33"/>`; const y = v => -14 - (v - lo) / (hi - lo) * (H - 14); for (let v = lo; v <= hi; v++) s += `<path d="M6 ${y(v).toFixed(1)}h${v % 10 ? v % 5 ? 3 : 5 : 8}" class="tk" stroke-width=".8"/>` + (v % 10 ? '' : `<text x="16" y="${y(v) + 4}" class="sm">${v}</text>`); return s + `<path d="M0-6V${y(t).toFixed(1)}" stroke="#c33" stroke-width="4"/>`; },
      knob: (col = 'var(--acc)') => `<circle r="12" fill="${col}"/><path d="M-4-4v8M0-4v8M4-4v8" stroke="var(--on)" stroke-width="1.500"/>`,
      tap: open => `<rect x="-22" y="-9" width="44" height="18" rx="9" fill="var(--acc)"/><path d="${open ? 'M0-7v14' : 'M-14 0h28'}" stroke="var(--on)" stroke-width="4" stroke-linecap="round"/>`,
      watch: (t, lab = 'Press') => `<rect x="-5" y="-40" width="10" height="10" rx="2" class="mt2"/><circle r="31" class="pn2"/><text y="6" text-anchor="middle" class="big">${t}</text>` + T(0, 21, lab, 'sm'),
      // two close-up scales share this: value read at the bottom of the curve
      close: (x, y, w, hh, read, col = '#bcd9e6', down = true, k = 95) => { const id = 'zc' + uid++, c = y + hh / 2, Z = r => c + (r - read) * k * (down ? 1 : -1); let s = `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="9" class="pn2"/><clipPath id="${id}"><rect x="${x + 1}" y="${y + 1}" width="${w - 2}" height="${hh - 2}" rx="8"/></clipPath><g clip-path="url(#${id})"><rect x="${x + 10}" y="${c}" width="${w * .5}" height="${hh}" fill="${col}"/><path d="M${x + 10} ${c - 6}q${w * .25} 12 ${w * .5} 0" class="gs"/>`; const n = Math.ceil(hh / 2 / k * 10) + 1, b = Math.round(read * 10); for (let i = b - n; i <= b + n; i++) { if (i < 0) continue; const r = i / 10, big = i % 10 === 0, mid = i % 5 === 0; s += `<path d="M${x + w * .5 + 10} ${Z(r)}h${big ? -26 : mid ? -18 : -11}" class="tk"/>` + (mid ? `<text x="${x + w * .5 + 15}" y="${Z(r) + 5}">${r.toFixed(1)}</text>` : ''); } return s + '</g>'; },
      ruler: (len, u) => { let s = `<rect x="0" y="${-len * u - 6}" width="46" height="${len * u + 12}" rx="2" fill="#f2e3b6" fill-opacity=".93" stroke="#8a7a45"/>`; for (let i = 0; i <= len * 10; i++) s += `<path d="M46 ${(-i * u / 10).toFixed(2)}h${i % 10 ? i % 5 ? -7 : -11 : -17}" stroke="#4d4425" stroke-width="${i % 10 ? .7 : 1.300}"/>` + (i % 10 ? '' : `<text x="14" y="${-i * u / 10 + 4}" text-anchor="middle" class="dk">${i / 10}</text>`); return s; },
    };
    // a burette on a stand, run by holding its tap. draw(reading) gives the picture. A reading of null is empty
    L.burette = (B, { x = 92, top = 66, col = '#bcd9e6', closeAt, stand = x - 50, table = 402 } = {}) => {
      const y = q => top + 10 + q * 3.6, tapY = y(52) + 20, jet = tapY + 24;
      return { draw: (r, live = true) => { let s = L.A.stand(stand, table, top + 6, [[top + 74, x - 9], [top + 150, x - 9]]) + (r == null ? '' : `<path d="M${x - 9} ${y(Math.min(52, r))}H${x + 9}V${y(52)}l-6 8h-6l-6-8z" fill="${col}"/>`) + `<path d="M${x - 10} ${top}V${y(52)}l7 9V${jet - 4}l1.500 4M${x + 10} ${top}V${y(52)}l-7 9V${jet - 4}l-1.500 4" class="gs"/>`; for (let i = 0; i <= 50; i += 5) s += `<path d="M${x + 10} ${y(i)}h${i % 10 ? -6 : -10}" class="tk"/>` + (i % 10 ? '' : `<text x="${x + 15}" y="${y(i) + 4}" class="sm">${i}</text>`); return s + (closeAt && live && r != null ? L.A.close(...closeAt, r, col) : ''); }, tapY, jet, y };
    };
    // a pipette, tip at (0, 0). f: how full
    L.A.pip = (col, f = 0, lab = '') => L.A.lq([[-1.2, -1], [-1.2, -34], [-7, -46], [-7, -62], [-1.2, -74], [-1.2, -92], [1.2, -92], [1.2, -74], [7, -62], [7, -46], [1.2, -34], [1.2, -1]], 90 * f, col, [2, 100]) + '<path d="M-1.500 0V-34q-6.500-6-6.500-12v-16q0-6 6.500-12v-34M1.500 0V-34q6.500-6 6.500-12v-16q0-6-6.500-12v-34" class="gs" style="stroke-width:1.800"/><path d="M-4-90h8" stroke="var(--bad)" stroke-width="1.300"/><circle cy="-116" r="9" fill="#c0432f"/>' + (lab ? T(0, 14, lab, 'sm') : '');
  });
})();
