// Archivo Outlast Â· guarda la app en el mÃ³vil para usarla sin conexiÃ³n
const CACHE = 'archivo-outlast-1.0.3';
const FILES = ['./', 'index.html', 'index.en.html', 'index.ru.html', 'index.pt.html', 'index.de.html', 'index.fr.html', 'index.zh.html',
  'manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// PÃ¡ginas: primero la red (para recibir actualizaciones) y, sin conexiÃ³n, la copia guardada
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(k => k.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
});

