/* Makes ADSAT open fast and work without internet. Only the static site's own files; never the signed-in pages (/andsat/teacher…).
   Every js and css file has its own version in its address (scripts/andsat/stamp.js), so a saved copy is always the right one and is
   used at once. index.html names the versions: it is asked for first, and the saved copy opens if the network is slow or gone. */
const N = 'adsat-v2', BASE = new URL('./', self.location).pathname, HOME = BASE + 'index.html', ICONS = ['icon.svg', 'icon-light.svg'].map(f => BASE + f);
const filesOf = html => [...html.matchAll(/(?:src|href)="((?:js|css|vendor)\/[^"]+\?v=\w+)"/g)].map(m => BASE + m[1]);
/* saves a new index.html, but only after all the files it names are here; then drops the files of older versions */
const keep = async r => {
  const c = await caches.open(N), html = await r.clone().text(), want = filesOf(html); if (!want.length) return;
  await Promise.all([...want, ...ICONS].map(async u => { if (!await c.match(u)) { const x = await fetch(u); if (!x.ok) throw new Error(u); await c.put(u, x); } }));
  await c.put(HOME, r); for (const q of await c.keys()) { const u = new URL(q.url); if (/^\/andsat\/(js|css|vendor)\//.test(u.pathname) && !want.includes(u.pathname + u.search)) await c.delete(q); }
};
const BANK = /^bank\/\w+\.json$/, DATA = /\.(json|md)$/;
self.addEventListener('install', e => { e.waitUntil(fetch(HOME, { cache: 'no-cache' }).then(r => r.ok && keep(r)).catch(() => {})); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('adsat-') && x !== N && x !== 'adsat-list').map(x => caches.delete(x)))).then(() => self.clients.claim())));
const first = (e, key) => caches.open(N).then(c => c.match(key).then(r => r || fetch(e.request).then(x => { if (x.ok && x.status === 200) { const y = x.clone(); e.waitUntil(c.put(key, y)); } return x; })));
const home = e => {
  const saved = () => caches.open(N).then(c => c.match(HOME));
  const net = fetch(HOME, { cache: 'no-cache' }).then(r => { if (r.ok) e.waitUntil(keep(r.clone()).catch(() => {})); return r; });
  const slow = new Promise(k => setTimeout(k, 1200)).then(saved);
  return Promise.race([net, slow.then(r => r || net)]).catch(() => saved().then(r => r || Response.error()));
};
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (u.pathname === '/api/andsat/file') {
    const p = u.searchParams.get('p') || '', k = u.pathname + u.search; if (!DATA.test(p) || p === 'bank.json') return;
    /* a part of the question bank with its version never changes; book chapters: newest from the server, the saved copy only without internet */
    if (BANK.test(p) && u.searchParams.get('v')) { const nov = s => s.replace(/&v=.*/, ''); e.respondWith(caches.open(N).then(c => c.match(k).then(r => r || fetch(e.request).then(x => { if (x.ok && !/no-store/.test(x.headers.get('cache-control') || '')) { const y = x.clone(); e.waitUntil(c.keys().then(a => Promise.all(a.filter(q => nov(q.url) === nov(u.href)).map(q => c.delete(q)))).then(() => c.put(k, y))); } return x; })))); return; }
    e.respondWith(fetch(e.request).then(r => { if (r.ok) { const y = r.clone(); e.waitUntil(caches.open(N).then(c => c.put(k, y))); } return r; }).catch(() => caches.match(k).then(r => r || Response.error()))); return;
  }
  if (!u.pathname.startsWith(BASE)) return; const f = u.pathname.slice(BASE.length);
  if (f === 'index.html') { e.respondWith(home(e)); return; }
  /* the installed app opens at app?mo=app; without internet it still opens the saved front page */
  if (f === 'app' && e.request.mode === 'navigate') { e.respondWith(fetch(e.request).catch(() => caches.match(HOME).then(r => r || Response.error()))); return; }
  if (/^(js|css|vendor|data)\/.+\.(css|js|json)$/.test(f) && u.searchParams.get('v')) e.respondWith(first(e, u.pathname + u.search));
  else if (/^(vendor|fonts)\/.+\.(css|js|woff2)$/.test(f)) e.respondWith(first(e, u.pathname));
  else if (/^(icon(-light)?\.svg|icons\/.+)$/.test(f)) e.respondWith(first(e, u.pathname));
});
