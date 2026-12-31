/* WishBox Service Worker — v5 (Cloudflare Pages Redirect-Safe + Offline Cache)
 * Bump CACHE on every deployment.
 */
const CACHE = 'wishbox-v7';

const PAGE_URLS = ['/', '/w'];

const STATIC_ASSETS = [
  '/css/style.css',
  '/lib/qrcode.js',
  '/js/templates.js',
  '/js/codec.js',
  '/js/qrcard.js',
  '/js/effects.js',
  '/js/envelope.js',
  '/js/receiver.js',
  '/js/app.js',
  '/manifest.json',
  '/img/ui/hero.webp',
  '/img/ui/icon-192.png',
  '/img/ui/icon-512.png',
  '/img/ui/favicon.png',
  '/img/parts/envelope-back.svg',
  '/img/parts/envelope-pocket.svg',
  '/img/parts/envelope-flap.svg',
  '/img/parts/wax-seal.svg',
  '/img/parts/giftbox-base.svg',
  '/img/parts/giftbox-lid.svg'
];

const clean = async (r) =>
  r.redirected
    ? new Response(await r.blob(), {
        status: r.status,
        statusText: r.statusText,
        headers: r.headers
      })
    : r;

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    for (const url of PAGE_URLS) {
      try {
        const r = await fetch(url, { cache: 'reload' });
        if (r.ok) await c.put(url, await clean(r));
      } catch (_) {}
    }
    for (const url of STATIC_ASSETS) {
      try {
        const r = await fetch(url, { cache: 'reload' });
        if (r.ok) await c.put(url, await clean(r));
      } catch (_) {}
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) {
      if (k !== CACHE) await caches.delete(k);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;

  // Navigation requests: network-first with redirect cleaning, offline fallback
  if (e.request.mode === 'navigate') {
    e.respondWith((async () => {
      try {
        const r = await fetch(e.request);
        return await clean(r);
      } catch (_) {
        let path = url.pathname;
        if (path === '/index.html') path = '/';
        if (path === '/w.html') path = '/w';
        return (
          (await caches.match(path, { ignoreSearch: true })) ||
          (await caches.match('/')) ||
          Response.error()
        );
      }
    })());
    return;
  }

  // Static assets (CSS, JS, fonts, images): stale-while-revalidate
  e.respondWith((async () => {
    const cached = await caches.match(e.request);
    const fetchPromise = fetch(e.request)
      .then(async (r) => {
        if (r && r.ok && r.type === 'basic') {
          const cleaned = await clean(r.clone());
          const c = await caches.open(CACHE);
          c.put(e.request, cleaned).catch(() => {});
        }
        return r;
      })
      .catch(() => cached);
    return cached || fetchPromise;
  })());
});
