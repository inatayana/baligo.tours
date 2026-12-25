// BaliGO service worker — cache-first with offline HTML fallback (Sprint 4 PWA foundation).
// CACHE_VERSION must be bumped whenever the precache list or site content changes:
// the activate handler purges older caches, so returning clients get fresh pages.
const CACHE_NAME = 'baligo-pwa-v5';

// Precache list must match actual dist/ output (Astro static build).
// When a new page or tour slug is added, add it here AND bump CACHE_NAME
// (BGO-S5-CONTENT-SEO-03 added /about, /faq, /privacy, /terms and /categories/*;
//  BGO-S5-PERF-04 bumped v4 -> v5 for the site-wide a11y/contrast content changes).
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/about/index.html',
  '/contact/index.html',
  '/tours/index.html',
  '/tours/ubud-rice-terrace-tour/index.html',
  '/tours/culinary-food-tour/index.html',
  '/tours/retreat-yoga-tour/index.html',
  '/categories/tours/index.html',
  '/categories/culinary/index.html',
  '/categories/retreats/index.html',
  '/faq/index.html',
  '/privacy/index.html',
  '/terms/index.html',
  '/manifest.json',
  '/offline/index.html',
  '/offline/offline.css',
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
    caches
      .keys()
      .then((keys) => {
        return Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)));
      })
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const acceptHeader = event.request.headers.get('Accept') || '';
  const isHTML = acceptHeader.includes('text/html');

  // Precache keys use the .../index.html file form, but canonical navigations use
  // the directory form (/tours/). Without normalization, caches.match('/tours/')
  // misses the precached '/tours/index.html' and every non-home page falls back
  // to the generic offline page instead of its precached content (BGO-S6 fix).
  // Directory URLs are looked up under their file form; the bare request is
  // still matched first so runtime-cached entries keep working unchanged.
  function cacheLookup(request) {
    const url = new URL(request.url);
    if (url.pathname.endsWith('/')) {
      return caches.match(url.origin + url.pathname + 'index.html');
    }
    return caches.match(request);
  }

  event.respondWith(
    cacheLookup(event.request).then((cached) => {
      if (cached) return cached;

      return fetch(event.request)
        .then((response) => {
          // Runtime-cache only successful same-origin (basic) responses.
          if (response.ok && response.type === 'basic') {
            const clone = response.clone();
            caches
              .open(CACHE_NAME)
              .then((cache) => cache.put(event.request, clone))
              .catch(() => {});
          }
          return response;
        })
        .catch(() => {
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
