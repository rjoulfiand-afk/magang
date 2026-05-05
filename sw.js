const CACHE_NAME = 'jurnal-cache-v1';
const urlsToCache = [
  './',
  './index.html',
  './manifest.json'
];

// Proses Install
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(urlsToCache);
      })
  );
});

// Proses Tarik Data (Offline Support)
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Balikin data dari cache kalau ada (offline), kalau gak ada baru ambil dari internet
        return response || fetch(event.request);
      })
  );
});