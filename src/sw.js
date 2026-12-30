/* Keeps a copy of the site so that it works offline. The build fills in FILES as [path, version of its contents] and VER. */
const VER = '__VER__', FILES = __FILES__, NAME = 'titre-' + VER, BASE = new URL('./', self.location).href;
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(NAME), old = await Promise.all((await caches.keys()).filter(k => k.startsWith('titre-') && k !== NAME).map(k => caches.open(k))), q = [...FILES];
  // Files that haven't changed are copied from the last version instead of being downloaded again
  const one = async ([f, h]) => { const key = `${BASE}${f}?h=${h}`; if (await c.match(key)) return; for (const o of old) { const r = await o.match(key); if (r) return c.put(key, r); } const r = await fetch(`${BASE}${f}?h=${h}`, { cache: 'no-cache' }); if (!r.ok) throw Error(f); await c.put(key, r); };
  await Promise.all(Array.from({ length: 6 }, async () => { while (q.length) await one(q.shift()); })); await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('titre-') && k !== NAME) await caches.delete(k); await self.clients.claim(); })()));
const MAP = new Map(FILES);
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || !u.href.startsWith(BASE)) return;
  let f = u.href.slice(BASE.length).split(/[?#]/)[0]; if (!f || f.endsWith('/')) f += 'index.html'; if (!MAP.has(f)) return;
  const saved = () => caches.open(NAME).then(c => c.match(`${BASE}${f}?h=${MAP.get(f)}`));
  // Pages come from the network when it answers in time, so that changes show straight away. Everything else has a version in its address.
  if (e.request.mode === 'navigate') e.respondWith((async () => { const net = fetch(e.request), slow = new Promise(r => setTimeout(r, 3000)); net.catch(() => {}); const r = await Promise.race([net.catch(() => null), slow]); return r?.ok ? r : await saved() || net; })());
  else if (!u.search || u.search === `?${VER}`) e.respondWith(saved().then(r => r || fetch(e.request)));
});
