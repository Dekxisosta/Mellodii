/* Loaded by the generated service worker (workbox.importScripts in vite.config.js).
   Deletes the caches the old hand-written sw.js made ("hobbiva-v12", "mellodii-v13", ...). */
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => /^(hobbiva|mellodii)-v\d+$/.test(k)).map((k) => caches.delete(k)))
    )
  );
});
