/* AGRILINK — Service Worker
   Stratégie : cache-first pour les ressources statiques, network-first pour les pages.
   Permet le mode hors ligne annoncé dans l'interface. */

const VERSION = 'agrilink-v3.1.1';
const CORE_CACHE = `${VERSION}-core`;
const IMG_CACHE = `${VERSION}-images`;

const CORE_ASSETS = [
  './',
  './index.html',
  './404.html',
  './manifest.webmanifest',
  './assets/css/styles.css',
  './assets/js/app.js',
  './assets/images/logo-mark.png',
  './assets/images/logo-full.png',
  './assets/images/logo-192.png',
  './assets/images/logo-512.png',
  './assets/images/icon-maskable-512.png',
  './assets/images/hero-field.jpg',
  './assets/images/hero-field-960.jpg',
  './assets/images/field-sunrise.jpg',
  './assets/images/og-image.jpg',
  './assets/images/products/tomates.jpg',
  './assets/images/products/riz.jpg',
  './assets/images/products/plantains.jpg',
  './assets/images/products/piment.jpg',
  './assets/images/products/cacao.jpg',
  './assets/images/products/manioc.jpg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CORE_CACHE)
      .then(cache => Promise.all(
        CORE_ASSETS.map(url => cache.add(url).catch(() => null))
      ))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(key => !key.startsWith(VERSION)).map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Les tuiles de carte et scripts tiers restent hors du cache applicatif.
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then(response => {
          const copy = response.clone();
          caches.open(CORE_CACHE).then(cache => cache.put('./index.html', copy)).catch(() => {});
          return response;
        })
        .catch(() => caches.match('./index.html').then(hit => hit || caches.match('./')))
    );
    return;
  }

  const isImage = request.destination === 'image';
  const cacheName = isImage ? IMG_CACHE : CORE_CACHE;

  event.respondWith(
    caches.match(request).then(hit => {
      if (hit) return hit;
      return fetch(request).then(response => {
        if (response && response.status === 200 && response.type === 'basic') {
          const copy = response.clone();
          caches.open(cacheName).then(cache => cache.put(request, copy)).catch(() => {});
        }
        return response;
      }).catch(() => hit);
    })
  );
});
