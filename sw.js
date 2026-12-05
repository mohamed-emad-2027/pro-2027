const CACHE_NAME = 'barmajtahalk-pro-2027-v2';
const ASSETS_TO_CACHE = [
  '/pro-2027/',
  '/pro-2027/index.html',
  '/pro-2027/style.css',
  '/pro-2027/script.js',
  '/pro-2027/manifest.json',
  '/pro-2027/icon-192.jpeg',
  '/pro-2027/icon-512.jpeg',
  '/pro-2027/Summary.pdf'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
