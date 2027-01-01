// Offline-Betrieb: sofort aus dem Speicher antworten, im Hintergrund aktualisieren.
// Die Haken liegen in localStorage und sind davon nicht betroffen.
const CACHE = "leseplan-2";
const DATEIEN = ["./", "index.html", "plan.js", "quiz-01.js", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(DATEIEN)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith("leseplan-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const alt = await c.match(e.request, { ignoreSearch: true });
    const neu = fetch(e.request, { cache: "no-cache" }).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; });
    if (alt) { e.waitUntil(neu.catch(() => {})); return alt; }
    return neu;
  }));
});
