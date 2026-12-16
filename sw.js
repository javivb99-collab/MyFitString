/* Service worker: guarda la app en el móvil para que funcione sin conexión.
   Cuando cambies algún archivo, sube el número de VERSION para que los
   móviles descarguen la versión nueva. */
const VERSION = 'mfs-v0.4.0';
const FILES = [
  './', './index.html', './manifest.webmanifest',
  './css/styles.css',
  './js/data.js', './js/catalog.js', './js/illustrations.js', './js/store.js', './js/charts.js', './js/nutrition.js', './js/app.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* Red primero (para recibir cambios al momento si hay cobertura) y,
   si no hay conexión, se usa la copia guardada. */
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return res; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
  );
});
