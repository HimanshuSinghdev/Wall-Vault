/* Stillframe service worker: caches the app shell so it opens instantly and works as an installed app. */
const VERSION = "sf-v5";
const IMG = "sf-img-v1", IMG_MAX = 160;
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== IMG).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // Wallpaper pictures from Cloudinary: keep the ones already seen, so coming back is instant and works on a weak connection
  if (url.hostname === "res.cloudinary.com" && req.destination === "image") {
    e.respondWith(caches.open(IMG).then(async c => {
      const hit = await c.match(req.url);
      if (hit) return hit;
      try {
        const res = await fetch(req.url, { mode: "cors" });
        if (res.ok) { c.put(req.url, res.clone()); c.keys().then(k => { if (k.length > IMG_MAX) c.delete(k[0]); }); }
        return res;
      } catch { return fetch(req); }
    }));
    return;
  }
  if (url.origin !== location.origin) return; // Firebase and everything else goes straight to the network

  // Pages: open instantly from the saved copy, refresh it in the background for next time
  if (req.mode === "navigate") {
    e.respondWith(
      caches.match("./index.html").then(hit => {
        const net = fetch(req).then(res => { if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put("./index.html", copy)); } return res; }).catch(() => hit);
        e.waitUntil(net.catch(() => {}));
        return hit || net;
      })
    );
    return;
  }

  // Own static files: serve cached, refresh in the background
  e.respondWith(
    caches.match(req).then(hit => {
      const net = fetch(req).then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
