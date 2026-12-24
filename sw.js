const prefix = "felipe-portfolio-";
const version = prefix + "v1";
const scope = self.registration.scope;
const page = new URL("index.html", scope).href;
const files = [
  "index.html", "manifest.json", "motion.css", "scenes.css",
  "camera.js", "opening.js", "scenes.js", "certificates.js", "register-sw.js",
  "assets/frame0.webp", "assets/frame1.webp", "assets/day0.webp", "assets/day1.webp",
  "assets/felipe.webp", "assets/ccxp.webp", "assets/zipy.webp", "assets/maramaria.webp",
  "assets/cursos/dados.webp", "assets/cursos/python.webp", "assets/cursos/js1.webp",
  "assets/cursos/js2.webp", "assets/cursos/endpoint.webp", "assets/cursos/github.webp",
  "assets/cursos/git.webp", "assets/cursos/ia.webp", "assets/cursos/claude.webp",
  "assets/cursos/sebrae.svg",
  "assets/icons/mochi-192.png", "assets/icons/mochi-512.png", "assets/icons/mochi-maskable.png"
].map(path => new URL(path, scope).href);

self.addEventListener("install", event => {
  event.waitUntil(caches.open(version).then(cache =>
    cache.addAll(files.map(url => new Request(url, { cache: "no-cache" })))
  ));
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith(prefix) && name !== version)
      .map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

// Keep the offline snapshot consistent. Online responses always come from the site.
self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET" || req.headers.has("range") || !req.url.startsWith(scope)) return;

  const url = new URL(req.url);
  const home = req.mode === "navigate" && [scope, page].includes(url.origin + url.pathname);
  const key = home ? page : req.url;
  if (!files.includes(key)) return;

  event.respondWith(fetch(req).catch(async error => {
    const cached = await caches.match(key, { cacheName: version });
    if (cached) return cached;
    throw error;
  }));
});
