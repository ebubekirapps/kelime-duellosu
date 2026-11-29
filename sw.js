// Konusha: uygulama gibi kurulabilmesi için basit servis çalışanı.
// Önbellek tutmaz; her zaman en güncel sürüm internetten gelir.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request));
});
