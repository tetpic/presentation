// Retire old development workers without touching IndexedDB or unrelated caches.
self.addEventListener("install", (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    await self.clients.claim();
    await Promise.all([
      caches.delete("html-cache-v3"),
      caches.delete("static-assets-v2"),
    ]);
    await self.registration.unregister();
  })());
});
