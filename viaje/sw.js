// Guarda solo la página, para abrirla sin señal. Los datos viven en el equipo de quien entró con la clave.
const C = 'viaje-v1';
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.add('./')).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const x = r.clone(); caches.open(C).then(c => c.put('./', x)); } return r; }).catch(() => caches.match('./', { ignoreSearch: true })));
});
