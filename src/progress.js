(() => {
  const { $, el, progress } = App, host = $('#pg'), sy = App.sync, box = $('#sync');

  /* ---- sync code ---- */
  const nice = c => c.length === 16 && /\d/.test(c) ? c.match(/.{4}/g).join('-') : c;
  const drawSync = (msg, typed = '') => {
    box.textContent = ''; const say = el('p', { role: 'status' }, msg || '');
    if (sy.code) {
      const copy = (label, text) => el('button', { class: 'btn quiet', onclick: async e => { const b = e.currentTarget; try { await navigator.clipboard.writeText(text()); b.textContent = 'Copied'; } catch { b.textContent = 'Copy didn’t work'; } setTimeout(() => b.textContent = label, 2000); } }, label);
      const st = el('p', { role: 'status', id: 'sync-st' }, sy.status);
      box.append(el('h2', {}, 'Your sync code'), msg ? say : '', el('p', { class: 'code' }, nice(sy.code)), st, el('p', {}, 'This code saves both your chemistry and your maths. On your other device, open this page and enter the code. Keep a note of it, because it can’t be recovered if you lose it. Anyone who has it can see and change your progress.'),
        el('div', { class: 'acts' }, copy('Copy the code', () => nice(sy.code)), copy('Copy a link for my other device', () => location.origin + location.pathname + '#code=' + sy.code), el('button', { class: 'btn quiet', onclick: () => { sy.stop(); drawSync('This device has stopped syncing. Your progress is still saved here.'); } }, 'Stop syncing this device')));
      return;
    }
    const field = (id, value) => el('input', { type: 'text', id, autocomplete: 'off', autocapitalize: 'characters', spellcheck: 'false', value });
    const own = field('sync-n', ''), inp = field('sync-i', typed);
    const busy = on => { box.querySelectorAll('button').forEach(b => b.disabled = on); if (on) say.textContent = 'Connecting…'; };
    const go = async f => { busy(true); try { await f(); drawSync(); draw(); } catch (e) { busy(false); say.textContent = e.message; } };
    box.append(el('h2', {}, 'Use your progress on another device'), el('p', {}, 'Create a private code here, then enter it on your other device. Your progress stays the same on both. One code covers chemistry and maths. You don’t need to give a name or an email address.'),
      el('form', { onsubmit: e => { e.preventDefault(); go(() => sy.start(own.value)); } }, el('label', { class: 'fl', for: 'sync-n' }, 'Choose a new code'), el('div', { class: 'join' }, own, el('button', { class: 'btn' }, 'Create')), el('small', {}, 'Use at least 8 letters or numbers. Capitals and spaces don’t matter. Pick something nobody would guess, so not just your name. A few unrelated words work well. ', el('button', { type: 'button', class: 'lk', onclick: () => go(() => sy.start()) }, 'Make a random code for me'))),
      el('form', { onsubmit: e => { e.preventDefault(); go(() => sy.join(inp.value)); } }, el('label', { class: 'fl', for: 'sync-i' }, 'Or enter a code you already have'), el('div', { class: 'join' }, inp, el('button', { class: 'btn quiet' }, 'Connect')), el('small', {}, 'Progress on this device will be added to the progress saved under the code.')), say);
  };
  const draw = msg => {
    host.textContent = '';
    if (msg) host.append(el('p', { role: 'status', class: 'panel' }, msg));
    DB.secs.forEach(s => { const ts = DB.topics.filter(t => t.sec === s.id), av = ts.reduce((a, t) => a + progress(t), 0) / ts.length; host.append(el('section', { class: 's-' + s.id }, el('h2', { class: 'sh' }, `${s.long}: ${Math.round(av * 100)}%`), el('div', { class: 'tw' }, el('table', {}, el('thead', {}, el('tr', {}, ...['Topic', 'Lesson', 'Cards known', 'Marks'].map(h => el('th', { scope: 'col' }, h)))), el('tbody', {}, ...ts.map(t => { const all = t.q.reduce((a, q) => a + q.n, 0), got = t.q.reduce((a, q) => a + (App.S.qs[q.id] || 0) * q.n, 0); return el('tr', {}, el('th', { scope: 'row' }, el('a', { href: `t/${t.id}.html` }, t.s)), el('td', {}, App.S.read[t.id] ? 'Done' : '–'), el('td', {}, `${t.c.filter(c => (App.S.cards[c.id]?.b || 0) >= 2).length} / ${t.c.length}`), el('td', {}, `${Math.round(got)} / ${all}`)); })))))); });
    const f = el('input', { type: 'file', accept: '.json', hidden: true, onchange: async () => { try { const o = JSON.parse(await f.files[0].text()); if (o?.app !== 'titre' || typeof o.data !== 'object') throw 0; App.load(o.data); draw('Your backup has been restored.'); } catch { draw('That file isn’t a backup from this site. Nothing was changed.'); } } });
    host.append(el('h2', {}, 'Move or reset your progress'), el('p', {}, 'This covers chemistry and maths together.'), el('div', { class: 'acts' }, el('button', { class: 'btn', onclick: () => { const a = el('a', { href: URL.createObjectURL(new Blob([JSON.stringify({ app: 'titre', data: App.S })], { type: 'application/json' })), download: 'titre-progress.json' }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); } }, 'Save a backup file'), el('button', { class: 'btn quiet', onclick: () => f.click() }, 'Open a backup file'), el('button', { class: 'btn quiet', onclick: e => { const b = e.currentTarget; if (b.dataset.sure) { App.reset(); draw('Your progress has been deleted.'); } else { b.dataset.sure = 1; b.textContent = sy?.code ? 'Press again to delete it on all your devices' : 'Press again to delete everything'; } } }, 'Delete my progress')), f);
  };
  draw();
  if (sy) {
    const m = location.hash.match(/^#code=(\w+)$/); if (m) history.replaceState(null, '', location.pathname);
    drawSync(m && !sy.code ? 'Press Connect to use this code on this device.' : m && m[1] !== sy.code ? 'This device already uses a different code. Stop syncing first if you want to change it.' : '', m && !sy.code ? m[1] : '');
    addEventListener('syncstatus', () => { const s = $('#sync-st'); if (s) s.textContent = sy.status; });
    addEventListener('syncchange', () => draw());
  }
})();
