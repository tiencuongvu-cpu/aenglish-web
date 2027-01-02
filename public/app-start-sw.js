/* Keeps the app's opening screen (src/app/start/route.ts) on the device, so the installed app shows something at once.
   It is registered with the scope /start, so it never touches any other page or file. Raise V after changing that screen. */
const V = "app-start-1";
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(V).then((c) => c.add(new Request("/start", { cache: "no-cache" }))));
  self.skipWaiting();
});
self.addEventListener("activate", (e) =>
  e.waitUntil(caches.keys().then((all) => Promise.all(all.filter((k) => k.startsWith("app-start-") && k !== V).map((k) => caches.delete(k))))),
);
self.addEventListener("fetch", (e) => {
  if (e.request.mode !== "navigate" || new URL(e.request.url).pathname !== "/start") return;
  e.respondWith(caches.match("/start", { cacheName: V }).then((r) => r || fetch(e.request)));
});
