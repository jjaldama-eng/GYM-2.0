// Cambia el número de versión cada vez que actualices la app.
const V = 'gimnasio-v8';
const A = ['./', './index.html', './manifest.webmanifest',
  './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];

// 'reload' obliga a descargar de verdad los archivos, sin usar la copia temporal del navegador.
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V)
    .then(c => c.addAll(A.map(u => new Request(u, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(n => n !== V).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const same = url.origin === location.origin;

  // La página: primero la red (siempre la última versión); sin conexión, la copia guardada.
  if (req.mode === 'navigate' || (same && url.pathname.endsWith('/index.html'))) {
    e.respondWith(
      fetch(req, { cache: 'no-cache' }).then(r => {
        if (r && r.ok) { const cp = r.clone(); caches.open(V).then(c => c.put('./index.html', cp)); }
        return r;
      }).catch(() => caches.match('./index.html').then(h => h || caches.match('./')))
    );
    return;
  }

  // Resto (iconos, fuentes): copia guardada al instante y se actualiza en segundo plano.
  e.respondWith(caches.match(req).then(hit => {
    const net = fetch(req, same ? { cache: 'no-cache' } : undefined).then(r => {
      if (r && (r.ok || r.type === 'opaque')) { const cp = r.clone(); caches.open(V).then(c => c.put(req, cp)); }
      return r;
    }).catch(() => hit);
    return hit || net;
  }));
});
