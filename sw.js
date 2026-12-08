// Lets the BuildTrace page open without internet. It does not hold the app or any project.
const C = "buildtrace-page-1";
self.addEventListener("install", (e) => { self.skipWaiting(); e.waitUntil(caches.open(C).then((c) => c.add(new Request("./", {cache:"reload"}))).catch(() => {})); });
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  if (e.request.mode === "navigate" && u.origin === location.origin) {
    e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const k = r.clone(); caches.open(C).then((c) => c.put("./", k)); } return r; }).catch(() => caches.open(C).then((c) => c.match("./")).then((r) => r || Response.error())));
  } else if (u.hostname === "cdnjs.cloudflare.com") {                     // the PDF viewer
    e.respondWith(caches.open(C).then(async (c) => (await c.match(e.request)) || fetch(e.request).then((r) => { if (r.ok) c.put(e.request, r.clone()); return r; })));
  }
});
