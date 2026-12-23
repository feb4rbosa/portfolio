const prefix = "felipe-portfolio-";
const cacheName = prefix + "2026-12-22-mochi-1";
const shell = [
  "./",
  "./index.html",
  "./scenes.js",
  "./certificates.js",
  "./scenes.css",
  "./motion.css",
  "./manifest.webmanifest",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/maskable.png",
];
const urls = new Set(
  shell.map((path) => new URL(path, self.registration.scope).href),
);
self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(cacheName).then((cache) => cache.addAll(shell)));
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) {
        if (key.startsWith(prefix) && key !== cacheName)
          await caches.delete(key);
      }
      await self.clients.claim();
    })(),
  );
});
self.addEventListener("fetch", (event) => {
  const req = event.request,
    url = new URL(req.url);
  if (req.method !== "GET" || !url.href.startsWith(self.registration.scope))
    return;
  const key =
    req.mode === "navigate"
      ? new URL("./", self.registration.scope).href
      : req.url;
  if (!urls.has(key) && !url.pathname.endsWith(".webp")) return;
  event.respondWith(
    (async () => {
      const cache = await caches.open(cacheName);
      const cached = await cache.match(key);
      if (cached) return cached;
      const res = await fetch(req);
      if (res.ok && res.type === "basic" && res.status === 200)
        await cache.put(key, res.clone()).catch(() => {});
      return res;
    })(),
  );
});

// During the first visit images may load before the service worker takes control.
self.addEventListener("message", event => {
  if (event.data?.type !== "loaded-images") return;
  const urls = event.data.urls.filter(url =>
    url.startsWith(self.registration.scope + "assets/") && url.endsWith(".webp"));
  event.waitUntil(caches.open(cacheName).then(cache =>
    Promise.allSettled(urls.map(async url => {
      if (!(await cache.match(url))) await cache.add(url);
    }))));
});
