/* mellodii service worker: offline-first app shell.
   Bump CACHE_VERSION on every release so users get the update. */
const CACHE_VERSION = "v13";
const PREFIX = "mellodii-";
const CACHE = PREFIX + CACHE_VERSION;
const SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/maskable-512.png",
  "./icons/apple-touch-icon.png"
];
const NAV_TIMEOUT = 4000; // on a weak/hanging connection, open from cache instead of waiting forever

// Only keep good, same-origin, non-redirected responses (never a 404 / error page / redirect).
const cacheable = (res) => res && res.ok && res.type === "basic" && !res.redirected;

self.addEventListener("install", (e) => {
  // cache:"reload" skips the browser's HTTP cache so a new version never precaches stale files
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: "reload" })))));
  // Do not skipWaiting here: the page asks for it so an update never swaps mid-session.
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys
        .filter((k) => (k.startsWith(PREFIX) || k.startsWith("hobbiva-")) && k !== CACHE)
        .map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("message", (e) => {
  if (e.data === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // leave cross-origin calls alone

  // Page navigations: network first (fresh) but with a timeout, falling back to the cached shell.
  if (req.mode === "navigate") {
    const fromCache = () =>
      caches.match("./index.html", { ignoreSearch: true }).then((r) => r || caches.match("./", { ignoreSearch: true }));
    const net = fetch(req).then((res) => {
      if (res.status >= 500 && res.status < 600) throw new Error("server " + res.status);
      if (cacheable(res)) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put("./index.html", copy)); }
      return res;
    });
    net.catch(() => {}); // avoid an unhandled rejection if the timeout wins the race
    const timeout = new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), NAV_TIMEOUT));
    e.respondWith(
      Promise.race([net, timeout]).catch(() => fromCache().then((r) => r || net))
    );
    return;
  }

  // Static assets: cache first, then network, and store what we fetched.
  e.respondWith(
    caches.match(req).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (cacheable(res)) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
        return res;
      });
    })
  );
});
