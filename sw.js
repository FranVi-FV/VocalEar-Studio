/* VocalEar Studio · FV — service worker
   Estrategia: red primero para el HTML (para recibir actualizaciones),
   caché como respaldo sin conexión. Sube la versión al publicar cambios. */
const CACHE = 'vocalear-fv-v11';
const ASSETS = ['./', './index.html', './manifest.json', './logo-fv.svg','./logo-fv-completo.svg','./franvi-mini.svg','./franvi-presenta.svg','./franvi-idea.svg','./franvi-escucha.svg','./franvi-ok.svg','./franvi-celebra.svg','./franvi-recuerda.svg','./franvi-oreja.svg','./franvi-piensa.svg','./franvi-error.svg','./franvi-estrella.svg','./franvi-animo.svg','./franvi-saluda.svg','./respiracion-inhala.svg','./respiracion-exhala.svg'];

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
