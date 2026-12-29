/* Answer boxes for past-paper questions. A question can have several parts, each with its own kind of answer.
   Answers are plain objects: { p: part label, t: type, v: value, u: unit, g: squared paper }. They stay on this device. */
(() => {
  const { el, $$, plural } = App;
  const TYPES = { short: 'Short answer', long: 'Long answer', num: 'Number', pick: 'A, B, C or D', draw: 'Draw it', photo: 'Photo', paper: 'It’s on paper' };

  // Everything typed, drawn or photographed is kept in IndexedDB, because pictures are too big for localStorage
  const mem = {};
  const db = new Promise(f => { try { const r = indexedDB.open('titre-answers', 1); r.onupgradeneeded = () => r.result.createObjectStore('a'); r.onsuccess = () => f(r.result); r.onerror = () => f(null); } catch { f(null); } });
  const ask = async (mode, fn) => { const d = await db; if (!d) return; return new Promise(f => { try { const r = fn(d.transaction('a', mode).objectStore('a')); r.onsuccess = () => f(r.result); r.onerror = () => f(); } catch { f(); } }); };
  const store = {
    get: async k => await ask('readonly', s => s.get(k)) ?? mem[k],
    set: (k, v) => { mem[k] = v; return ask('readwrite', s => s.put(JSON.parse(JSON.stringify(v)), k)); },
    del: k => { delete mem[k]; return ask('readwrite', s => s.delete(k)); },
  };

  // A drawing is a list of pen strokes, with points from 0 to 1000 across the page
  function paint(cv, a) {
    const c = cv.getContext('2d'), w = cv.width, k = w / 1000; c.fillStyle = '#fff'; c.fillRect(0, 0, w, cv.height);
    if (a.g) { for (let i = 0; i <= 50; i++) { c.strokeStyle = i % 5 ? '#dbe7ea' : '#a9c4cb'; c.lineWidth = k; c.beginPath(); c.moveTo(i * 20 * k, 0); c.lineTo(i * 20 * k, cv.height); c.moveTo(0, i * 20 * k); c.lineTo(w, i * 20 * k); c.stroke(); } }
    c.lineCap = c.lineJoin = 'round'; c.strokeStyle = c.fillStyle = '#14222b'; c.lineWidth = 4 * k;
    for (const s of a.v || []) { c.beginPath(); c.moveTo(s[0] * k, s[1] * k); if (s.length < 4) c.lineTo(s[0] * k + .1, s[1] * k); for (let i = 2; i < s.length; i += 2) c.lineTo(s[i] * k, s[i + 1] * k); c.stroke(); }
  }
  const sheet = () => el('canvas', { width: 1000, height: 800, class: 'dr', role: 'img', 'aria-label': 'Your drawing' });
  function pad(a, save) {
    const cv = sheet(); let cur = null, rub = false; a.v ||= [];
    const at = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 1000, (e.clientY - r.top) / r.height * 800].map(Math.round); };
    // The rubber removes a whole line when it touches it
    const wipe = ([x, y]) => { const n = a.v.length; a.v = a.v.filter(s => { for (let i = 0; i < s.length; i += 2) { const px = s[i], py = s[i + 1], qx = s[i + 2] ?? px, qy = s[i + 3] ?? py, l = (qx - px) ** 2 + (qy - py) ** 2, t = l ? Math.max(0, Math.min(1, ((x - px) * (qx - px) + (y - py) * (qy - py)) / l)) : 0; if (Math.hypot(px + t * (qx - px) - x, py + t * (qy - py) - y) < 18) return false; } return true; }); if (a.v.length !== n) paint(cv, a); };
    cv.addEventListener('pointerdown', e => { e.preventDefault(); cv.setPointerCapture(e.pointerId); cur = at(e); if (rub) wipe(cur); else { a.v.push(cur); paint(cv, a); } });
    cv.addEventListener('pointermove', e => { if (!cur) return; const p = at(e); if (rub) return wipe(p); if (Math.hypot(p[0] - cur.at(-2), p[1] - cur.at(-1)) < 3) return; cur.push(...p); paint(cv, a); });
    for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, () => { if (cur) { cur = null; save(); } });
    const pen = el('button', { class: 'btn quiet', onclick: () => { rub = false; lit(); } }, 'Pen'), er = el('button', { class: 'btn quiet', onclick: () => { rub = true; lit(); } }, 'Rubber'), gr = el('button', { class: 'btn quiet', onclick: () => { a.g = !a.g; lit(); paint(cv, a); save(); } }, 'Squared paper');
    const lit = () => { pen.setAttribute('aria-pressed', !rub); er.setAttribute('aria-pressed', rub); gr.setAttribute('aria-pressed', !!a.g); }; lit(); paint(cv, a);
    return el('div', {}, cv, el('div', { class: 'an-b' }, pen, er, el('button', { class: 'btn quiet', onclick: () => { a.v.pop(); paint(cv, a); save(); } }, 'Undo'), gr));
  }
  // Photos are shrunk so that a whole paper of them fits
  const shrink = async f => { const b = await createImageBitmap(f), k = Math.min(1, 1600 / Math.max(b.width, b.height)), c = el('canvas', { width: Math.round(b.width * k), height: Math.round(b.height * k) }); c.getContext('2d').drawImage(b, 0, 0, c.width, c.height); return c.toDataURL('image/jpeg', .75); };
  let uid = 0;
  function photo(a, save) {
    const id = 'ph' + ++uid, pic = el('div'), msg = el('p', { class: 'note', role: 'status' }), show = () => { pic.textContent = ''; if (a.v) pic.append(el('img', { src: a.v, alt: 'Your photo', class: 'ph-i' })); }; show();
    const f = el('input', { type: 'file', accept: 'image/*', id, class: 'vh', onchange: async () => { if (!f.files[0]) return; msg.textContent = 'Adding…'; try { a.v = await shrink(f.files[0]); msg.textContent = ''; show(); save(); } catch { msg.textContent = 'That photo didn’t open. Try a JPEG or PNG.'; } f.value = ''; } });
    return el('div', {}, pic, el('label', { class: 'btn quiet', for: id }, 'Take or choose a photo'), f, msg);
  }
  const field = (a, save) => {
    const L = `Answer to part ${a.p}`;
    if (a.t === 'draw') return pad(a, save);
    if (a.t === 'photo') return photo(a, save);
    if (a.t === 'pick') { const bs = [...'ABCD'].map(x => el('button', { class: 'btn quiet', onclick: () => { a.v = a.v === x ? '' : x; lit(); save(); } }, x)), lit = () => bs.forEach(b => b.setAttribute('aria-pressed', b.textContent === a.v)); lit(); return el('div', { class: 'an-b', role: 'group', 'aria-label': L }, ...bs); }
    const i = a.t === 'long' ? el('textarea', { 'aria-label': L }) : el('input', { type: 'text', autocomplete: 'off', 'aria-label': L, placeholder: a.t === 'paper' ? 'Where is it? For example, page 3' : a.t === 'num' ? 'For example 1.2 × 10^-5' : '' });
    i.value = a.v || ''; i.addEventListener('input', () => { a.v = i.value; save(); });
    if (a.t !== 'num') return i;
    const u = el('input', { type: 'text', autocomplete: 'off', 'aria-label': 'Unit', placeholder: 'Unit' }); u.value = a.u || ''; u.addEventListener('input', () => { a.u = u.value; save(); });
    return el('div', { class: 'an-n' }, i, u);
  };

  // The editor for one question. `list` is changed in place.
  function edit(list, name, save) {
    const box = el('div', { class: 'an' });
    const draw = focus => {
      box.textContent = '';
      list.forEach((a, n) => { const p = el('input', { type: 'text', class: 'an-p', 'aria-label': 'Part of the question' }); p.value = a.p; p.addEventListener('input', () => { a.p = p.value; save(); });
        box.append(el('div', { class: 'an-r' }, el('div', { class: 'an-h' }, p, el('span', {}, TYPES[a.t]), el('button', { class: 'lnk', 'aria-label': `Remove answer ${a.p}`, onclick: () => { if ((a.t === 'draw' ? a.v?.length : a.v) && !a.sure) { a.sure = 1; box.children[n].querySelector('.lnk').textContent = 'Press again to remove'; return; } list.splice(n, 1); draw(); save(); } }, 'Remove')), field(a, save))); });
      box.append(el('div', { class: 'an-b', role: 'group', 'aria-label': 'Add an answer' }, el('span', {}, list.length ? 'Add another part:' : 'How do you want to answer?'), ...Object.entries(TYPES).map(([t, l]) => el('button', { class: 'btn quiet', onclick: () => { const m = String(list.at(-1)?.p || '').match(/^(.*?)(\d+)$/); list.push({ p: list.length && m ? m[1] + (+m[2] + 1) : `${name}.1`, t, v: t === 'draw' ? [] : '' }); draw(true); save(); } }, l))));
      if (focus) $$('.an-r', box).at(-1).querySelector('input:not(.an-p):not(.vh),textarea,canvas,button:not(.lnk)')?.focus();
    };
    draw(); return box;
  }
  const has = a => a.t === 'draw' ? a.v?.length : a.t === 'paper' ? true : !!a.v;
  // Read-only, for marking
  const view = list => el('div', { class: 'an-v' }, ...list.filter(has).map(a => { let x; if (a.t === 'draw') { x = sheet(); paint(x, a); } else if (a.t === 'photo') x = el('img', { src: a.v, alt: 'Your photo', class: 'ph-i' }); else x = el('p', { class: 'mine' }, a.t === 'paper' ? 'On paper' + (a.v ? ': ' + a.v : '') : [a.v, a.u].filter(Boolean).join(' ')); return el('div', {}, el('strong', {}, a.p), x); }));
  App.answers = { edit, view, store, count: l => (l || []).filter(has).length, plural };
})();
