/* Lets ADSAT open without internet: newest file first, the last saved copy when there is no connection.
   Only the static site's own files; never the signed-in pages (/andsat/teacher…) or /api. */
const N = 'adsat-31', BASE = new URL('./', self.location).pathname;
const CORE = ['index.html', 'css/site.css', 'vendor/katex.min.css', 'vendor/katex.min.js', 'js/mathgen.js', 'js/mathpath.js', 'js/long.js', 'js/content.js', 'js/engine.js', 'js/calc.js', 'js/exam.js', 'js/sync.js', 'js/books.js', 'js/file-view.js', 'css/books.css', 'css/videos.css', 'js/videos-data.js', 'js/videos.js', 'js/app.js', '/api/andsat/file?p=rw.json', 'icon.svg', 'icon-light.svg'];
const OURS = /^(index\.html|app\.webmanifest|icon(-light)?\.svg|(css|js|data|vendor|fonts|icons)\/.+\.(css|js|json|svg|png|woff2))$/;
self.addEventListener('install', e => { e.waitUntil(caches.open(N).then(c => Promise.all(CORE.map(f => c.add(new Request(f, { cache: 'reload' })).catch(() => {}))))); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('adsat-') && x !== N).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  /* question bank and book chapters: newest from the server, which decides what this account may open; the saved copy only without internet */
  if (u.pathname === '/api/andsat/file') { if (!/\.(json|md)$/.test(u.searchParams.get('p') || '')) return; const k = u.pathname + u.search; e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(N).then(x => x.put(k, c)); } return r; }).catch(() => caches.match(k).then(r => r || Response.error()))); return; }
  if (!u.pathname.startsWith(BASE)) return;
  const f = u.pathname.slice(BASE.length);
  /* the installed app opens at app?mo=app; without internet it still opens the saved front page */
  if (f === 'app' && e.request.mode === 'navigate') { e.respondWith(fetch(e.request).catch(() => caches.match(BASE + 'index.html').then(r => r || Response.error()))); return; }
  if (!OURS.test(f)) return; const key = BASE + f;
  /* the host lets browsers keep js and css for 7 days: always ask whether there is a newer file */
  const net = () => fetch(u.href, { cache: 'no-cache' }).then(r => { if (r.ok) { const c = r.clone(); caches.open(N).then(x => x.put(key, c)); } return r; });
  e.respondWith(/^(fonts|vendor)\//.test(f) ? caches.match(key).then(r => r || net()) : net().catch(() => caches.match(key).then(r => r || Response.error())));
});
