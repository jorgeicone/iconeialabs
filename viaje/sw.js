// Guarda la página y las fotos, para abrirlas sin señal. Los datos viven en el equipo de quien entró con la clave.
const C = 'viaje-v12', F = 'viaje-fotos-v1', A = 'viaje-arte-v1';
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.add('./')).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('viaje-') && k !== C && k !== F && k !== A).map(k => caches.delete(k)))).then(() => clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.destination === 'image' && u.hostname.endsWith('.wikimedia.org')) {
    e.respondWith(caches.open(F).then(c => c.match(u.href).then(g => g || fetch(e.request).then(r => { if (r.ok || r.type === 'opaque') c.put(u.href, r.clone()).catch(() => {}); return r; }))));
    return;
  }
  if (e.request.mode !== 'navigate') return;
  // no-cache: pregunta siempre si hay una versión nueva, así se ve en la primera apertura.
  e.respondWith(fetch(u.href, { cache: 'no-cache' }).then(r => { if (r.ok) { const x = r.clone(); caches.open(C).then(c => c.put('./', x)); } return r; }).catch(() => caches.match('./', { ignoreSearch: true })));
});
