const C='v26',A=['./','./logo.svg','./index.html','./style.css','./app.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.map(n=>n!==C&&caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request)
  .then(r=>r||fetch(e.request).catch(err=>new Response("Offline", {
    status: 503,
    statusText: "Service Unavailable",
  })))));