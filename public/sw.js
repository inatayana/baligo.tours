const CACHE_NAME = 'baligo-pwa-v1';
const STATIC_ASSETS = [
  '/',
  '/tours',
  '/tours/ubud-rice-terrace-tour',
  '/tours/culinary-food-tour',
  '/tours/retreat-yoga-tour',
  '/manifest.json',
  '/favicon.ico',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS);
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  // Navigation requests: return cached index.html or fetch
  if (event.request.method === 'GET' && event.request.headers.get('Accept').includes('text/html')) {
    if (event.request.url.endsWith('/') || event.request.url === 'https://baligo.tours') {
      event.respondWith(
        caches.match('/index.html').then((resp) => resp || fetch(event.request))
      );
      return;
    }
    if (event.request.url.startsWith('https://baligo.tours/tours/')) {
      // Try to match known tour slugs, otherwise fall back to fetch
      var slug = event.request.url.replace('https://baligo.tours/tours/', '').replace(/\/$/, '');
      var known = ['ubud-rice-terrace-tour', 'culinary-food-tour', 'retreat-yoga-tour'];
      if (known.includes(slug)) {
        event.respondWith(
          caches.match(`/tours/${slug}/index.html`).then((resp) => resp || fetch(event.request))
        );
        return;
      }
    }
  }

  // For all other requests, network-first with cache fallback for static assets
  event.respondWith(
    fetch(event.request).then((networkResp) => {
      var cacheCopy = networkResp.clone();
      caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, cacheCopy);
      });
      return networkResp;
    }).catch(() => {
      // Fallback to cached response if available
      return caches.match(event.request).then((cached) => cached || fetch(event.request));
    })
  );
});