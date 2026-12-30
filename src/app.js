/* Shared code: storage, progress, search, theme, flashcard deck and quiz. No tracking. Only sync.js talks to a server, and only for people who use a sync code. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.body.dataset.root || '', assets = document.body.dataset.assets || root, MATHS = DB.sub === 'm'; // root: top of this subject. assets: top of the site
  // Draws the LaTeX in maths questions and flashcards
  const tx = h => window.katex && typeof h === 'string' ? h.replace(/<span class="tx">([\s\S]*?)<\/span>/g, (_, t) => katex.renderToString(t.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&'), { throwOnError: false })) : h;
  const el = (t, a = {}, ...k) => { const e = document.createElement(t); for (const [n, v] of Object.entries(a)) n === 'html' ? e.innerHTML = tx(v) : n.startsWith('on') ? e.addEventListener(n.slice(2), v) : v === true ? e.setAttribute(n, '') : v !== false && v != null && e.setAttribute(n, v); e.append(...k.filter(x => x != null && x !== false)); return e; };
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ---- storage ---- */
  // S.m holds the time each item last changed and S.r the time of the last reset, so that two devices can be merged item by item.
  const KEY = 'titre-v1', PARTS = ['read', 'cards', 'qs', 'know', 'miss', 'set'], blank = () => ({ read: {}, cards: {}, qs: {}, know: {}, miss: {}, set: {}, tests: [], m: {}, r: 0 });
  let S; try { S = { ...blank(), ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { S = blank(); }
  const write = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* private mode: progress lasts for this page only */ } };
  const flat = o => { const f = {}; for (const p of PARTS) for (const id in o[p]) f[p + ':' + id] = JSON.stringify(o[p][id]); return f; };
  let snap = flat(S);
  const save = () => { const f = flat(S), now = Date.now(); for (const k in { ...snap, ...f }) if (snap[k] !== f[k]) S.m[k] = now; snap = f; write(); App.onsave?.(); };
  // A fixed order, so that two copies of the same progress always compare as equal
  const canon = o => { const f = flat(o), srt = x => Object.keys(x).sort().map(k => [k, x[k]]); return JSON.stringify([srt(f), srt(o.m), o.r, [...o.tests].sort((a, b) => b.d - a.d).map(t => [t.d, t.t, t.s, t.n])]); };
  // Brings in progress from another device. The newer change to each item wins. Returns true if anything here changed.
  const merge = o => {
    o = { ...blank(), ...o }; const was = canon(S), r = S.r = Math.max(S.r, o.r);
    for (const k of new Set([...Object.keys(flat(S)), ...Object.keys(flat(o)), ...Object.keys(S.m), ...Object.keys(o.m)])) {
      const i = k.indexOf(':'), p = k.slice(0, i), id = k.slice(i + 1); if (!PARTS.includes(p)) continue;
      const a = S.m[k] || 0, b = o.m[k] || 0, x = S[p][id], y = o[p][id], t = Math.max(a, b);
      if (r && t <= r) { delete S[p][id]; delete S.m[k]; continue; }
      const theirs = b > a || (a === b && y !== undefined && (x === undefined || (p === 'cards' && y.b > x.b) || (p === 'qs' && y > x)));
      if (theirs) { if (y === undefined) delete S[p][id]; else S[p][id] = y; }
      if (t) S.m[k] = t;
    }
    for (const t of o.tests) { const mine = S.tests.find(x => x.d === t.d); if (mine) mine.s = Math.max(mine.s, t.s); else S.tests.push(t); }
    S.tests = S.tests.filter(t => t.d > r).sort((a, b) => b.d - a.d).slice(0, 120);
    snap = flat(S); write(); return canon(S) !== was;
  };
  const topic = id => DB.topics.find(t => t.id === id);
  const qIndex = {}, cIndex = {};
  DB.topics.forEach(t => { t.q.forEach(q => { q.t = t.id; qIndex[q.id] = q; }); t.c.forEach(c => { c.t = t.id; cIndex[c.id] = c; }); });
  // Progress: lesson 30%, flashcards 35%, questions 35%
  const progress = t => {
    if (typeof t === 'string') t = topic(t);
    const c = t.c.filter(c => (S.cards[c.id]?.b || 0) >= 2).length / t.c.length;
    const got = t.q.reduce((s, q) => s + Math.min(1, S.qs[q.id] ?? 0) * q.n, 0), all = t.q.reduce((s, q) => s + q.n, 0);
    return (S.read[t.id] ? .3 : 0) + c * .35 + got / all * .35;
  };
  const paint = () => {
    $$('[data-tube]').forEach(e => e.style.setProperty('--p', progress(e.dataset.tube)));
    $$('[data-bar]').forEach(e => { const p = progress(e.dataset.bar); e.style.setProperty('--p', p); e.setAttribute('role', 'img'); e.setAttribute('aria-label', Math.round(p * 100) + '% complete'); });
    $$('[data-prog]').forEach(e => e.classList.toggle('full', progress(e.dataset.prog) > .9));
  };
  const DAY = 864e5, GAP = [0, 1, 3, 7, 16, 35];
  const due = (ids, now = Date.now()) => ids.filter(id => S.cards[id] && S.cards[id].d <= now);

  /* ---- mistakes ---- */
  // S.miss[question] is when a question that was wrong comes back. It leaves the list only when it's answered correctly after that.
  // Getting it right straight away doesn't count, because the answer has just been on the screen.
  const day = (n = 0) => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n); return +d; };
  const mark = (id, s, was) => { const old = was && was.d <= was.now ? undefined : was?.d; if (s < 1) S.miss[id] = day(3); else if (old) S.miss[id] = old; else delete S.miss[id]; };
  const misses = () => { const ids = Object.keys(qIndex).filter(id => S.miss[id] || S.qs[id] < 1), now = Date.now(); return { due: ids.filter(id => (S.miss[id] || 0) <= now), later: ids.filter(id => S.miss[id] > now) }; };
  // How secure a topic is, from the latest answer to each of its questions: 3 green, 2 amber, 1 red, 0 not enough answers yet
  const conf = t => { let got = 0, all = 0, n = 0; for (const q of t.q) if (S.qs[q.id] != null) { got += Math.min(1, S.qs[q.id]) * q.n; all += q.n; n++; } const p = all ? got / all : 0; return { p, n, all, c: n < 3 || all < 4 ? 0 : p >= .8 ? 3 : p >= .5 ? 2 : 1 }; };

  /* ---- theme ---- */
  $('#theme-b').onclick = () => { const h = document.documentElement, dark = h.dataset.theme ? h.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches; h.dataset.theme = dark ? 'light' : 'dark'; try { localStorage.setItem('titre-theme', h.dataset.theme); } catch {} dispatchEvent(new Event('themechange')); };

  /* ---- search ---- */
  const dlg = $('#search'), inp = $('#search-i'), res = $('#search-r');
  const openSearch = () => { if (!window.IDX && !$('#idx')) document.body.append(el('script', { id: 'idx', src: root + 'data/search.js', onload: () => doSearch() })); dlg.showModal(); inp.select(); };
  $('#search-b').onclick = openSearch;
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  addEventListener('keydown', e => { if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) && !dlg.open) { e.preventDefault(); openSearch(); } });
  const E = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function doSearch() {
    const ws = inp.value.toLowerCase().trim().split(/\s+/).filter(Boolean); res.textContent = '';
    if (!ws.length || !window.IDX) return;
    const rx = new RegExp('(' + ws.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'gi');
    const hits = IDX.map(d => { const T = (d.t + ' ' + d.h).toLowerCase(), X = d.x.toLowerCase(); let s = 0; for (const w of ws) { const a = T.includes(w), b = X.includes(w); if (!a && !b) return null; s += (a ? 10 : 0) + (b ? Math.min(4, X.split(w).length - 1) : 0); } return { d, s }; }).filter(Boolean).sort((a, b) => b.s - a.s).slice(0, 14);
    if (!hits.length) { res.append(el('p', {}, 'Nothing matches that. Try a shorter word, such as ' + (MATHS ? '"chain rule" or "friction".' : '"titration" or "buffer".'))); return; }
    for (const { d } of hits) { const i = Math.max(0, d.x.toLowerCase().indexOf(ws[0]) - 50); const mk = s => E(s).replace(rx, '<mark>$1</mark>'); res.append(el('a', { href: root + d.u, role: 'listitem', html: `<strong>${E(d.t)}${d.h ? ': ' + E(d.h) : ''}</strong><span>${i ? '…' : ''}${mk(d.x.slice(i, i + 140))}…</span>`, onclick: () => dlg.close() })); }
  }
  inp.oninput = doSearch;
  $('#search form').addEventListener('submit', e => { if (e.submitter === null || document.activeElement === inp) { const a = $('a', res); if (a) { e.preventDefault(); a.click(); } } });
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); $('a', res)?.click(); } });

  // Link to the plain-language explanations of a topic. Off the topic's own page it opens in a new tab, so a test isn't lost.
  const simpler = id => { const here = $('[data-topic]')?.dataset.topic === id; return el('p', { class: 'ez-l' }, el('a', here ? { href: '#simple' } : { href: `${root}t/${id}.html#simple`, target: '_blank' }, `Explain ${topic(id).s} simply`), here ? null : el('small', {}, ' (opens in a new tab)')); };

  /* ---- flashcards ---- */
  function deck(host, ids, { onEnd, again } = {}) {
    let queue = [...ids], total = ids.length, done = 0, open = false;
    const draw = () => {
      host.textContent = '';
      if (!queue.length) { paint(); host.append(el('div', { class: 'panel' }, el('h2', {}, 'Deck finished'), el('p', {}, `You went through ${total} card${total === 1 ? '' : 's'}. Cards you knew will come back in a few days, when you're about to forget them.`), el('div', { class: 'acts' }, again && el('button', { class: 'btn', onclick: again }, 'Go again'), onEnd && el('button', { class: 'btn quiet', onclick: onEnd }, 'Back to decks')))); return; }
      const c = cIndex[queue[0]];
      const card = el('button', { class: 'card' + (open ? ' open' : ''), 'aria-live': 'polite', onclick: flip }, el('span', { class: 'f', html: c.f }), open ? el('span', { class: 'b2', html: c.b }) : el('small', {}, 'Say the answer, then tap to check'));
      host.append(el('div', { class: 'fc-m' }, el('span', {}, topic(c.t).s), el('span', {}, `${done} of ${total} done`)), card,
        el('div', { class: 'acts' }, ...(open ? [el('button', { class: 'btn quiet', onclick: () => rate(0) }, 'Didn’t know it', el('kbd', {}, '1')), el('button', { class: 'btn', onclick: () => rate(1) }, 'Knew it', el('kbd', {}, '2'))] : [el('button', { class: 'btn', onclick: flip }, 'Show answer', el('kbd', {}, 'Space'))])), open ? simpler(c.t) : '');
      if (host.dataset.live) card.focus({ preventScroll: true });
    };
    const flip = () => { if (!open) { open = true; host.dataset.live = 1; draw(); } };
    const rate = ok => { const id = queue.shift(), s = S.cards[id] || { b: 0 }; if (ok) { const early = s.d > Date.now(); if (!early) s.b = Math.min(5, s.b + (s.miss ? 1 : s.b ? 1 : 2)); delete s.miss; s.d = Date.now() + GAP[s.b] * DAY; done++; } else { s.b = 0; s.miss = 1; s.d = Date.now(); queue.splice(Math.min(3, queue.length), 0, id); } S.cards[id] = s; save(); open = false; draw(); };
    host._key = e => { if (!queue.length || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || dlg.open || !host.offsetParent) return; if (e.key === ' ' && !open) { e.preventDefault(); flip(); } else if (open && e.key === '1') rate(0); else if (open && e.key === '2') rate(1); };
    removeEventListener('keydown', deck.k); deck.k = host._key; addEventListener('keydown', deck.k);
    draw();
  }

  /* ---- questions ---- */
  const parseNum = s => { s = s.replace(/[\s,]/g, '').replace(/[−–]/g, '-').replace(/(?:x|×|\*)10\^?\(?([-+]?\d+)\)?/i, 'e$1').replace(/%$/, ''); return /^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s) ? +s : NaN; };
  const near = (v, a) => Math.abs(v - a) <= Math.max(Math.abs(a) * .015, a === 0 ? 1e-9 : 0);
  // Maths answers can be typed as 2/3, sqrt(3)/2 or 5pi/6, or as algebra (kind 'e')
  const val = t => { const v = parseNum(t); return isNaN(v) && MATHS ? MX.value(t) : v; };
  const read = t => { try { return MX.parse(t.replace(/^\s*(y|f\(x\)|dy\/dx)\s*=/, '').replace(/\+\s*[cC]\s*$/, '')); } catch (e) { return e; } };
  const ready = (q, t) => q.k === 'n' ? !isNaN(val(t || '')) : q.k === 'e' ? !(read(t || '') instanceof Error) : true;
  const right = (q, t) => { if (q.k === 'n') { const v = val(t); return q.z != null ? Math.abs(v - q.a) <= q.z : near(v, q.a); } const a = read(t); return !(a instanceof Error) && MX.same(a, MX.parse(q.a), q.c); };
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  /* mode 'learn' marks each question at once. mode 'exam' marks everything at the end. */
  function quiz(host, qs, { mode = 'learn', mins = 0, title = '', onEnd, again, record = true } = {}) {
    let i = 0, ended = false, tick, endAt = mins ? Date.now() + mins * 6e4 : 0;
    const st = qs.map(q => ({ o: q.k === 'm' ? shuffle(q.o.map((h, n) => ({ h, ok: n === 0 }))) : null, a: null, s: null, shown: false, pts: [], was: S.miss[q.id] && { d: S.miss[q.id], now: Date.now() } }));
    const total = qs.reduce((s, q) => s + q.n, 0);
    const auto = n => { const q = qs[n], a = st[n]; if (q.k === 'm') a.s = a.a != null && a.o[a.a].ok ? 1 : 0; if (q.k === 'n' || q.k === 'e') a.s = a.a && right(q, a.a) ? q.n : 0; };
    const keep = n => { if (!record || st[n].s == null) return; const f = Math.round(st[n].s / qs[n].n * 1000) / 1000; S.qs[qs[n].id] = f; mark(qs[n].id, f, st[n].was); save(); };
    const markList = (n, after) => { const q = qs[n], a = st[n]; const sum = () => a.s = Math.min(q.n, a.pts.filter(Boolean).length); return el('div', {}, el('p', {}, el('strong', {}, `Mark scheme (${plural(q.n, 'mark')}${q.p.length > q.n ? `, any ${q.n} of ${q.p.length} points` : ''})`), el('br'), 'Tick each point that your answer made clearly.'), el('ul', { class: 'ms' }, ...q.p.map((p, k) => { const cb = el('input', { type: 'checkbox', onchange: () => { a.pts[k] = cb.checked; sum(); keep(n); after?.(); } }); cb.checked = !!a.pts[k]; return el('li', {}, el('label', {}, cb, el('span', { html: p }))); })), q.x ? el('p', { class: 'note', html: q.x }) : null); };
    const body = (n, locked, onAns) => {
      const q = qs[n], a = st[n], w = el('div');
      w.append(el('p', { class: 'q', html: q.q + ` <span class="mk">[${plural(q.n, 'mark')}]</span>` }));
      if (q.k === 'm') w.append(el('div', { class: 'opts' }, ...a.o.map((o, k) => el('button', { class: 'opt' + (locked ? o.ok ? ' ok' : a.a === k ? ' no' : '' : a.a === k ? ' sel' : ''), disabled: locked, 'aria-pressed': String(a.a === k), onclick: () => { a.a = k; onAns(true); } }, el('b', {}, 'ABCD'[k]), el('span', { html: o.h }), locked && o.ok ? el('span', { class: 'tag' }, 'Correct') : locked && a.a === k ? el('span', { class: 'tag' }, 'Your answer') : null))));
      if (q.k === 'e' || (q.k === 'n' && MATHS)) {
        const pre = el('p', { class: 'hint pre', 'aria-live': 'polite' }), show = () => { const t = (a.a || '').trim(), r = t && read(t), plain = q.k === 'n' && !isNaN(parseNum(t)); pre.innerHTML = !t ? (q.k === 'n' ? 'Fractions and roots are fine, such as 2/3 or sqrt(3)/2.' : 'Type it like 3x^2, sqrt(x), e^(2x), sin(2x) or (x+1)/2.') : plain ? '' : r instanceof Error ? r.message + '.' : 'Read as ' + tx(`<span class="tx">${E(MX.tex(r))}</span>`); };
        const f = el('input', { type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-label': 'Your answer', class: q.k === 'e' ? 'wide' : '', value: a.a || '', disabled: locked, oninput: () => { a.a = f.value; show(); onAns(false); }, onkeydown: e => { if (e.key === 'Enter') { e.preventDefault(); onAns(false, true); } } });
        w.append(el('div', { class: 'num' }, f, el('span', { html: q.u })), pre); if (!locked || q.k === 'e') show();
      } else if (q.k === 'n') { const f = el('input', { type: 'text', inputmode: 'text', autocomplete: 'off', 'aria-label': 'Your answer', value: a.a || '', disabled: locked, oninput: () => { a.a = f.value; onAns(false); }, onkeydown: e => { if (e.key === 'Enter') { e.preventDefault(); onAns(false, true); } } }); w.append(el('div', { class: 'num' }, f, el('span', { html: q.u })), locked ? '' : el('p', { class: 'hint' }, 'You can type standard form as 1.2e-5 or 1.2x10^-5.')); }
      if (q.k === 'w') { const f = el('textarea', { 'aria-label': 'Your answer', disabled: locked, placeholder: 'Write your answer here, or on paper.', oninput: () => { a.a = f.value; onAns(false); } }); f.value = a.a || ''; w.append(f); }
      return w;
    };
    const feedback = n => { const q = qs[n], a = st[n]; if (q.k === 'w') return el('div', { class: 'fb' }, markList(n), simpler(q.t)); const ok = a.s === q.n; return el('div', { class: 'fb ' + (ok ? 'ok' : 'no'), role: 'status' }, el('p', { class: 'v' }, ok ? 'Correct' : 'Not quite'), 'ne'.includes(q.k) && !ok ? el('p', { html: `The answer is <strong>${fmt(q.s)}${q.k === 'e' || !q.u ? '' : ' ' + q.u}</strong>.` }) : null, el('p', { html: q.x }), ok ? null : simpler(q.t)); };
    const go = n => { i = n; draw(); host.scrollIntoView({ block: 'nearest' }); const h = $('.q', host); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } if (host.getBoundingClientRect().top < 0) scrollTo({ top: host.getBoundingClientRect().top + scrollY - 150 }); };
    const draw = () => {
      if (ended) return results();
      const q = qs[i], a = st[i]; host.textContent = '';
      const nAns = st.filter(x => x.a != null && x.a !== '').length;
      host.append(el('div', { class: 'qh' }, el('span', {}, `Question ${i + 1} of ${qs.length}${title ? ', ' + title : ''}`), endAt ? el('span', { class: 'clock', id: 'clock', 'aria-label': 'Time left' }) : el('span', {}, topic(q.t).s)), el('div', { class: 'qbar' }, el('i', { style: `width:${(mode === 'exam' ? nAns : i + (a.shown ? 1 : 0)) / qs.length * 100}%` })));
      const acts = el('div', { class: 'acts' });
      if (mode === 'learn') {
        const check = () => { if (q.k !== 'w') auto(i); else a.s = 0; if (!ready(q, a.a)) return; a.shown = true; keep(i); draw(); $('.fb', host)?.scrollIntoView({ block: 'nearest' }); $('.acts .btn', host)?.focus({ preventScroll: true }); };
        host.append(body(i, a.shown, (now, enter) => { if (now || enter) check(); else { const b = $('#chk', host); if (b) b.disabled = !ready(q, a.a); } }));
        if (q.h && !a.shown) { const h = el('div', { class: 'qhint', 'aria-live': 'polite' }), open = () => { a.hint = 1; h.textContent = ''; h.append(el('p', { html: '<strong>Hint:</strong> ' + q.h })); }; if (a.hint) open(); else h.append(el('button', { class: 'lnk', onclick: open }, 'Show a hint')); host.append(h); }
        if (a.shown) { host.append(feedback(i)); acts.append(el('button', { class: 'btn', onclick: () => i + 1 < qs.length ? go(i + 1) : finish() }, i + 1 < qs.length ? 'Next question' : 'See your score')); }
        else if (q.k !== 'm') acts.append(el('button', { class: 'btn', id: 'chk', disabled: !ready(q, a.a), onclick: check }, q.k === 'w' ? 'Show mark scheme' : 'Check answer'), el('button', { class: 'btn quiet', onclick: () => { a.s = 0; a.shown = true; keep(i); draw(); } }, 'I don’t know'));
      } else {
        const pal = () => $$('.pal button', host).forEach((b, k) => b.className = (st[k].a != null && st[k].a !== '' ? 'an ' : '') + (k === i ? 'cur' : ''));
        host.append(body(i, false, now => { if (now) draw(); else pal(); }));
        acts.append(el('button', { class: 'btn quiet', disabled: i === 0, onclick: () => go(i - 1) }, 'Previous'), i + 1 < qs.length ? el('button', { class: 'btn', onclick: () => go(i + 1) }, 'Next') : el('button', { class: 'btn', onclick: ask }, 'Finish and mark'));
        host.append(acts, el('div', { class: 'pal', role: 'group', 'aria-label': 'Jump to a question' }, ...qs.map((_, k) => el('button', { onclick: () => go(k), 'aria-label': `Question ${k + 1}` }, String(k + 1)))), i + 1 < qs.length ? el('button', { class: 'lnk', onclick: ask }, 'Finish now') : null); pal(); clock(); return;
      }
      host.append(acts); clock();
    };
    const ask = () => { const left = st.filter(x => x.a == null || x.a === '').length; if (!left) return finish(); host.textContent = ''; host.append(el('div', { class: 'panel' }, el('h2', {}, `${plural(left, 'question')} not answered`), el('p', {}, 'Unanswered questions score zero. You can go back to them, or finish now.'), el('div', { class: 'acts' }, el('button', { class: 'btn', onclick: () => go(st.findIndex(x => x.a == null || x.a === '')) }, 'Go back'), el('button', { class: 'btn quiet', onclick: finish }, 'Finish and mark')))); };
    const clock = () => { const c = $('#clock', host); if (!c) return; const s = Math.max(0, Math.round((endAt - Date.now()) / 1000)); c.textContent = `${s / 60 | 0}:${String(s % 60).padStart(2, '0')} left`; c.classList.toggle('low', s < 300); };
    const finish = () => { if (ended) return; ended = true; clearInterval(tick); qs.forEach((q, n) => { if (mode === 'exam') { if (q.k === 'w') st[n].s = 0; else { auto(n); if (st[n].a != null && st[n].a !== '') keep(n); } } }); log(); results(); host.scrollIntoView({ block: 'start' }); };
    let entry; const log = () => { if (!record || !title) return; entry = { d: Date.now(), t: title, s: 0, n: total, ...(MATHS && { u: 'm' }) }; upd(); S.tests.unshift(entry); S.tests.length = Math.min(S.tests.length, 120); save(); };
    const score = () => st.reduce((s, a) => s + (a.s || 0), 0);
    const upd = () => { if (entry) { entry.s = score(); save(); } };
    const results = () => {
      host.textContent = ''; const sc = el('p', { class: 'score' }), tb = el('tbody');
      const wr = mode === 'exam' && qs.some(q => q.k === 'w');
      const re = () => { upd(); paint(); sc.textContent = `${score()} / ${total}`; tb.textContent = ''; const by = {}; qs.forEach((q, n) => { const b = by[q.t] ??= [0, 0]; b[0] += st[n].s || 0; b[1] += q.n; }); Object.entries(by).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1]).forEach(([t, [g, n]]) => tb.append(el('tr', {}, el('th', { scope: 'row' }, el('a', { href: `${root}t/${t}.html` }, topic(t).t)), el('td', {}, `${g} / ${n}`)))); };
      host.append(el('div', { class: 'panel' }, el('h2', {}, title || 'Your score'), sc, wr ? el('p', {}, 'This score doesn’t include your written answers yet. Mark them below and it will go up.') : null, el('div', { class: 'acts' }, again && el('button', { class: 'btn', onclick: again }, 'Try again'), onEnd && el('button', { class: 'btn quiet', onclick: onEnd }, 'Back'))));
      if (new Set(qs.map(q => q.t)).size > 1) host.append(el('h2', {}, 'By topic, weakest first'), el('div', { class: 'tw' }, el('table', {}, tb)));
      if (mode === 'exam') { host.append(el('h2', {}, 'Your answers')); qs.forEach((q, n) => { const r = el('div', { class: 'rev' }, el('p', { class: 'note' }, `Question ${n + 1}`), body(n, true, () => {})); r.append(q.k === 'w' ? el('div', { class: 'fb' }, markList(n, re)) : feedback(n)); host.append(r); }); }
      re();
    };
    if (endAt) tick = setInterval(() => { if (!host.isConnected) return clearInterval(tick); clock(); if (Date.now() >= endAt) finish(); }, 1000);
    draw();
  }
  const fmt = s => { if (String(s)[0] === '<') return s; const m = String(s).match(/^(-?[\d.]+)e(-?\d+)$/i); return m ? `${m[1].replace('-', '−')} × 10<sup>${m[2].replace('-', '−')}</sup>` : String(s).replace('-', '−'); };

  window.App = { $, $$, el, shuffle, root, assets, MATHS, tx, val, right, ready, read, E, topic, progress, paint, due, deck, quiz, parseNum, near, fmt, plural, qIndex, cIndex, get S() { return S; }, day, misses, conf, DAY, save, merge, canon, blank, reset() { S = { ...blank(), r: Date.now() }; snap = {}; save(); }, load(o) { S = { ...blank(), ...o, m: S.m, r: S.r }; S.tests = S.tests.filter(t => t.d > S.r); save(); } };

  /* ---- background ideas in the simple explanations ---- */
  // An idea marked as known (S.know) is hidden in every panel on the site, behind a button that shows it again.
  const lists = $$('.ids').map(box => {
    const rows = $$('.id', box), name = r => $('summary', r).textContent, more = el('button', { class: 'id-m', onclick: () => { more.on = !more.on; ideas(); } });
    rows.forEach(r => r.append(r.b = el('button', { class: 'id-b', onclick: () => { const k = r.dataset.k; if (S.know[k]) delete S.know[k]; else { S.know[k] = 1; $('details', r).open = false; } save(); ideas(); if (r.hidden) (rows.find(x => !x.hidden)?.b || more).focus(); } })));
    box.append(more); return { box, rows, more, name };
  });
  const ideas = () => lists.forEach(({ box, rows, more, name }) => {
    const n = rows.filter(r => S.know[r.dataset.k]).length; if (!n) more.on = false;
    rows.forEach(r => { const k = !!S.know[r.dataset.k]; r.hidden = k && !more.on; r.classList.toggle('kn', k); r.b.textContent = k ? 'Keep showing' : 'I know this'; r.b.setAttribute('aria-label', `${r.b.textContent}: ${name(r)}`); });
    $('h3', box).hidden = n === rows.length && !more.on; more.hidden = !n; more.textContent = more.on ? 'Hide what I know' : `Show ${plural(n, 'idea')} you know`;
  });
  ideas(); addEventListener('syncchange', ideas);

  /* ---- topic page ---- */
  const art = $('[data-topic]');
  if (art) {
    const t = topic(art.dataset.topic), names = ['learn', 'cards', 'quiz'], started = {};
    const show = (n, focus) => {
      names.forEach(k => { const on = k === n; $('#p-' + k).hidden = !on; const b = $('#tab-' + k); b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; if (on && focus) b.focus(); });
      if (n === 'cards' && !started.cards) { started.cards = 1; const run = () => { const ids = t.c.map(c => c.id), d = ids.filter(id => !S.cards[id] || S.cards[id].d <= Date.now()); deck($('#deck'), d.length ? d : ids, { again: () => deck($('#deck'), shuffle(ids), { again: run }) }); }; run(); }
      if (n === 'quiz' && !started.quiz) { started.quiz = 1; const run = () => quiz($('#quiz'), [...t.q].sort((a, b) => (S.qs[a.id] ?? -1) - (S.qs[b.id] ?? -1)), { title: t.s, again: run }); run(); }
    };
    const pick = (n, f) => { show(n, f); history.replaceState(null, '', n === 'learn' ? location.pathname : '#' + n); const y = $('.tabs').offsetTop - 70; if (scrollY > y) scrollTo({ top: y }); };
    names.forEach((n, k) => { const b = $('#tab-' + n); b.onclick = () => pick(n); b.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) pick(names[(k + d + 3) % 3], true); }; });
    $$('[data-go]').forEach(b => b.onclick = () => pick(b.dataset.go));
    const ez = $$('.prose .ez'), ezb = $('#ez-all'), ezl = () => ezb.textContent = ez.every(d => d.open) ? 'Close them all' : 'Open them all', ezs = o => ez.forEach(d => d.open = o);
    const simple = () => { show('learn'); ezs(true); $('.ez-t').scrollIntoView(); };
    ezb.hidden = false; ezb.onclick = () => ezs(!ez.every(d => d.open)); ez.forEach(d => d.addEventListener('toggle', ezl));
    const h = location.hash.slice(1); show(names.includes(h) ? h : 'learn'); if (h === 'simple') simple();
    addEventListener('hashchange', () => { const h = location.hash.slice(1); if (names.includes(h)) show(h); else if (h === 'simple') simple(); else if (h && document.getElementById(h)) { show('learn'); document.getElementById(h).scrollIntoView(); } });
    const mr = $('#mark-read'), lab = () => mr.textContent = S.read[t.id] ? 'Lesson done. Undo?' : 'Mark lesson as done'; lab();
    mr.onclick = () => { S.read[t.id] ? delete S.read[t.id] : S.read[t.id] = Date.now(); save(); lab(); paint(); };
  }
  $$('.fig svg').forEach(s => s.style.setProperty('--mw', s.getAttribute('width') + 'px'));

  /* ---- home page ---- */
  const td = $('#today');
  if (td) {
    const n = due(Object.keys(S.cards).filter(id => cIndex[id])).length, ms = misses().due.length, last = Object.entries(S.read).filter(e => DB.topics.some(t => t.id === e[0])).sort((a, b) => b[1] - a[1])[0], bits = [];
    // The next exam in this subject, from the plan page
    const ex = [1, 2, 3].map(i => [i, S.set[`exam-${MATHS ? 'm' : 'c'}${i}`]]).filter(x => x[1]).map(([i, d]) => { const [y, m, e] = d.split('-'); return [i, Math.round((+new Date(y, m - 1, e) - day()) / DAY)]; }).filter(x => x[1] >= 0).sort((a, b) => a[1] - b[1])[0];
    if (ex) bits.push(el('p', {}, el('strong', {}, ex[1] ? plural(ex[1], 'day') : 'Today'), ex[1] ? ` until Paper ${ex[0]}.` : `: Paper ${ex[0]}. Good luck.`));
    if (n) bits.push(el('p', {}, el('a', { href: 'flashcards.html' }, `${plural(n, 'flashcard')} to review`)));
    if (ms) bits.push(el('p', {}, el('a', { href: 'mistakes.html' }, `${plural(ms, 'mistake')} to try again`)));
    if (ex || n || ms || last) bits.unshift(el('a', { class: 'btn', href: 'plan.html' }, 'Today’s plan'));
    if (last) { const k = DB.topics.findIndex(t => t.id === last[0]), nx = DB.topics.slice(k + 1).find(t => !S.read[t.id]); if (nx) bits.push(el('p', {}, 'Next lesson: ', el('a', { href: `t/${nx.id}.html` }, nx.t))); }
    if (bits.length) { td.append(...bits); td.hidden = false; }
  }
  paint();

  /* ---- offline copy and home screen ---- */
  addEventListener('beforeinstallprompt', e => { window.installAsk = e; dispatchEvent(new Event('installask')); });
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) addEventListener('load', () => navigator.serviceWorker.register(assets + 'sw.js').catch(() => { /* the site still works online */ }));
})();
