const CACHE_NAME = "ulaanbaatar-app-v2";
const FILES = [
  "./",
  "./index.html",
  "./style.css",
  "./app.js",
  "./manifest.json",
  "./icon.svg",
  "./hero.jpg",
  "./buuz.jpg",
  "./hoitsai.jpg",
  "./chansanmah.jpg"
];
self.addEventListener("install", function(event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function(cache) {
        return cache.addAll(FILES);
      })
      .then(function() {
        return self.skipWaiting();
      })
  );
});
self.addEventListener("activate", function(event) {
  event.waitUntil(
    caches.keys()
      .then(function(keys) {
        return Promise.all(
          keys.map(function(key) {
            if (
              key.startsWith("ulaanbaatar-app-") &&
              key !== CACHE_NAME
            ) {
              return caches.delete(key);
            }
          })
        );
      })
      .then(function() {
        return self.clients.claim();
      })
  );
});
self.addEventListener("fetch", function(event) {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    fetch(event.request)
      .then(async function(response) {
        if (response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(event.request, response.clone());
        }
        return response;
      })
      .catch(async function() {
        const cached = await caches.match(event.request);
        if (cached) {
          return cached;
        }
        if (event.request.mode === "navigate") {
          const page = await caches.match("./index.html");
          if (page) return page;
        }
        return new Response("Offline", {
          status: 503
        });
      })
  );
});
