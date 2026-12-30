/* Sync codes. Progress is kept in one Firestore document, named after the person's private code. */
(() => {
  const KEY = 'titre-sync', AB = '23456789ABCDEFGHJKMNPQRSTVWXYZ', { project, host } = window.SYNC;
  const docs = `projects/${project}/databases/(default)/documents`, url = c => `${host}/v1/${docs}/progress/${c}`;
  let code = null, dirty = false, seen = null, timer, timerSet = false, running = null, status = '', last = 0;
  try { code = localStorage.getItem(KEY); } catch { /* storage is blocked */ }
  const tell = s => { status = s; dispatchEvent(new Event('syncstatus')); };
  const tidy = t => t.toUpperCase().replace(/[^0-9A-Z]/g, '');
  const say = m => Object.assign(new Error(m), { plain: true });

  async function read(c) {
    const r = await fetch(url(c), { cache: 'no-store' });
    if (r.status === 404) return null;
    if (!r.ok) throw Error('read ' + r.status);
    const d = await r.json(); return { at: d.updateTime, data: JSON.parse(d.fields.data.stringValue) };
  }
  // The condition stops a device from overwriting a change that it hasn't seen
  const put = async (c, at, extra) => {
    const update = { name: `${docs}/progress/${c}`, fields: { v: { integerValue: '1' }, data: { stringValue: JSON.stringify(App.S) } } };
    const r = await fetch(`${host}/v1/${docs}:commit`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ writes: [{ update, currentDocument: at ? { updateTime: at } : { exists: false } }] }), ...extra });
    if (r.ok) return (await r.json()).writeResults[0].updateTime;
    const e = await r.json().catch(() => ({}));
    if (/FAILED_PRECONDITION|ALREADY_EXISTS|ABORTED/.test(e.error?.status)) return null; // someone else saved first
    throw Error('write ' + r.status);
  };

  async function pass(c, got) {
    for (let i = 0; i < 4; i++) {
      const doc = got || await read(c); got = null;
      dirty = false;
      if (doc && App.merge(doc.data)) { App.paint(); dispatchEvent(new Event('syncchange')); }
      seen = doc?.at || null;
      if (doc && App.canon({ ...App.blank(), ...doc.data }) === App.canon(App.S)) return;
      const at = await put(c, seen);
      if (at) { seen = at; return; }
      await new Promise(f => setTimeout(f, 200 + Math.random() * 400));
    }
    throw Error('busy');
  }
  function sync() {
    if (!code) return Promise.resolve();
    clearTimeout(timer); timerSet = false;
    if (running) { dirty = true; return running; }
    tell('Syncing…');
    return running = pass(code).then(() => { last = Date.now(); tell('Synced just now.'); }, () => { dirty = true; tell('Couldn’t sync. Your progress is safe on this device, and it will try again.'); later(60000); }).finally(() => { running = null; if (dirty && !timerSet) later(1000); });
  }
  const later = ms => { clearTimeout(timer); timerSet = true; timer = setTimeout(() => { timerSet = false; sync(); }, ms); };
  const remember = c => { code = c; badge(); try { c ? localStorage.setItem(KEY, c) : localStorage.removeItem(KEY); } catch { /* lasts for this page only */ } };
  const net = f => async (...a) => { try { await f(...a); last = Date.now(); tell('Synced just now.'); } catch (e) { throw e.plain ? e : say('Couldn’t connect. Check your internet connection and try again.'); } };

  // The button beside the subject switch says whether this device has a code
  const badge = () => { const b = document.getElementById('save-b'); if (!b) return; b.classList.toggle('on', !!code); b.querySelector('span').textContent = code ? 'Saved' : 'Save'; b.setAttribute('aria-label', code ? 'Saving to your code. See your code and progress' : 'Save your progress with a code'); };
  App.sync = {
    get code() { return code; }, get status() { return status; },
    // With no argument it makes a random code. Otherwise it uses the one the person chose, unless it's taken.
    start: net(async typed => {
      let c = '';
      if (typed == null) while (c.length < 16) { for (const b of crypto.getRandomValues(new Uint8Array(24))) if (b < 240 && c.length < 16) c += AB[b % 30]; }
      else {
        c = tidy(typed);
        if (c.length < 8) throw say('Use at least 8 letters or numbers.');
        if (c.length > 40) throw say('That’s too long. Use 40 letters or numbers at most.');
        if (new Set(c).size < 4 || /^(0?123456789?0?|ABCDEFGH.*|PASSWORD\d*|CHEMISTRY\d*|MATHS*\d*|MATHEMATICS\d*|QWERTY.*)$/.test(c)) throw say('That one is too easy to guess. Try a few unrelated words.');
        if (await read(c)) throw say('That code can’t be used. Choose a different one.');
      }
      await pass(c); remember(c);
    }),
    join: net(async typed => {
      const c = tidy(typed);
      if (c.length < 8) throw say('That code isn’t complete. Codes have at least 8 letters or numbers.');
      const doc = c.length > 40 ? null : await read(c); if (!doc) throw say('No progress is saved under that code. Check it for a typing mistake.');
      await pass(c, doc); remember(c);
    }),
    stop() { remember(null); clearTimeout(timer); timerSet = false; dirty = false; },
  };
  App.onsave = () => { if (code) { dirty = true; later(4000); } };
  addEventListener('visibilitychange', () => {
    if (!code) return;
    // Leaving: send what we have. If it fails, the next visit sends it.
    if (document.hidden) { if (dirty && !running && seen) put(code, seen, { keepalive: true }).then(at => { seen = at || seen; }).catch(() => {}); }
    else if (Date.now() - last > 20000) sync();
  });
  addEventListener('online', () => sync());
  badge(); sync();
})();
