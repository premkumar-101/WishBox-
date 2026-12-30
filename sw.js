/* WishBox Service Worker — Step 3 Live Build (Cache v2)
 * Bump CACHE_VERSION on every deployment.
 */
const CACHE_VERSION = 'wishbox-v2';
const APP_SHELL = [
  './',
  './index.html',
  './w.html',
  './privacy.html',
  './terms.html',
  './css/style.css',
  './lib/qrcode.js',
  './js/templates.js',
  './js/codec.js',
  './js/qrcard.js',
  './js/receiver.js',
  './js/app.js',
  './manifest.json',
  './img/ui/hero.webp',
  './img/ui/icon-192.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => cache.addAll(APP_SHELL)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      const fetchPromise = fetch(event.request)
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const clone = response.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => cached);
      return cached || fetchPromise;
    })
  );
});
