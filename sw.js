// Offline-Betrieb: zuerst das Netz, damit Änderungen sofort ankommen. Ohne Netz oder bei
// langsamer Verbindung kommt die gespeicherte Version. Die Daten der App (Haken, Quiz, Notizen)
// liegen in localStorage und sind davon nicht betroffen.
const CACHE = "leseplan-3";
const DATEIEN = ["./", "index.html", "plan.js", "quiz-01.js", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
const WARTEN = 3000;

self.addEventListener("install", e => {
  // „reload“ umgeht den Zwischenspeicher des Browsers, sonst könnte hier eine alte Datei landen.
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(DATEIEN.map(d => new Request(d, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    const alte = (await caches.keys()).filter(k => k.startsWith("leseplan-") && k !== CACHE);
    await Promise.all(alte.map(k => caches.delete(k)));
    await self.clients.claim();
    // Nach einem Update offene Fenster neu laden, damit niemand auf der alten Version bleibt.
    if (alte.length) for (const w of await self.clients.matchAll({ type: "window" })) w.navigate(w.url).catch(() => {});
  })());
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  const netz = fetch(e.request.url, { cache: "no-cache" }).then(async r => {
    if (r.ok) await (await caches.open(CACHE)).put(e.request.url.split("?")[0], r.clone());
    return r;
  });
  e.waitUntil(netz.catch(() => {}));
  e.respondWith((async () => {
    const alt = await (await caches.open(CACHE)).match(e.request, { ignoreSearch: true });
    if (!alt) return netz;
    const frist = new Promise(r => setTimeout(r, WARTEN, alt));
    return Promise.race([netz.then(r => r.ok ? r : alt, () => alt), frist]);
  })());
});
