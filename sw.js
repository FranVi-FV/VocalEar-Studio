/* VocalEar Studio · FV — service worker
   Estrategia: red primero para el HTML (para recibir actualizaciones),
   caché como respaldo sin conexión. Sube la versión al publicar cambios. */
const CACHE = 'vocalear-fv-v17';
const ASSETS = ['./', './index.html', './manifest.json', './logo-fv.svg','./logo-fv-completo.svg','./franvi-anim-presenta.svg','./franvi-anim-celebra.svg','./franvi-anim-piensa.svg','./franvi-anim-idea.svg','./franvi-anim-ok.svg','./franvi-anim-canta.svg','./franvi-anim-recuerda.svg','./franvi-anim-saluda.svg','./franvi-anim-error.svg','./franvi-anim-oreja.svg','./franvi-anim-animo.svg','./franvi-anim-escucha.svg'];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then(response => {
        const copy = response.clone();
        caches.open(CACHE).then(cache => cache.put(event.request, copy)).catch(() => {});
        return response;
      })
      .catch(() => caches.match(event.request).then(cached => cached || caches.match('./index.html')))
  );
});
