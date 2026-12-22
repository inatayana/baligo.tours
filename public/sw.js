const CACHE_NAME = 'baligo-pwa-v1';
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/contact/index.html',
  '/tours/index.html',
  '/tours/ubud-rice-terrace-tour/index.html',
  '/tours/culinary-food-tour/index.html',
  '/tours/retreat-yoga-tour/index.html',
  '/manifest.json',
  '/offline/index.html',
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
  if (event.request.method !== 'GET') return;

  const acceptHeader = event.request.headers.get('Accept') || '';
  const isHTML = acceptHeader.includes('text/html');

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;

      return fetch(event.request).then((response) => {
        // Cache valid GET responses for static assets only
        if (response.ok && response.status === 200) {
          try {
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, response.clone());
            });
          } catch {}
        }
        return response;
      }).catch(() => {
        // Fetch failed (network error / offline). Do NOT retry the same failed request.
        if (isHTML) {
          // Return offline fallback for HTML navigation failures
          return caches.match('/offline/index.html').then((fallback) => fallback || caches.match('/index.html'));
        }
        // For non-HTML assets, return cached copy if available, else best effort
        return caches.match(event.request);
      });
    })
  );
});