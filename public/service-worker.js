const CACHE_NAME = "cleanmih-v1";

const FILES_TO_CACHE = [
  "/",
  "/style.css",
  "/app.js",
  "/manifest.json",
  "/icons/cleanmih-192.png",
  "/icons/cleanmih-512.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(FILES_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then(cached => {
      return cached || fetch(event.request);
    })
  );
});