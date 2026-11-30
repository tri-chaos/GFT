const CACHE_NAME = 'fretboard-master-v1';
const urlsToCache = [
  './',
  './index.html',
  'icon-192.png'
  'icon-512.png'
];

// インストール時に自分自身（HTMLとアイコン）をキャッシュに保存
self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(urlsToCache))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

// キャッシュを優先して返す
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
