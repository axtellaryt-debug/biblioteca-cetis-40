// Trabaja sin conexión: primero intenta la red y, si no hay, muestra lo último que vio.
const CACHE = "biblioteca-v1";
self.addEventListener("install", function (e) { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(["./"]); }).catch(function () {})); });
self.addEventListener("activate", function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  var u = new URL(e.request.url), clave = u.origin + u.pathname;   // sin los números de ?v= (así no se acumulan copias)
  e.respondWith(fetch(e.request).then(function (r) { var copia = r.clone(); caches.open(CACHE).then(function (c) { c.put(clave, copia); }); return r; })
    .catch(function () { return caches.match(clave); }));
});
