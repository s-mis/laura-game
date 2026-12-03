// Keeps the game playable offline once it has been opened from a web server.
const CACHE = 'poskladaj-pribeh-v3';
const FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/img/1-fairy-finds-egg.jpg',
  './assets/img/2-egg-cracking.jpg',
  './assets/img/3-dragon-hatches.jpg',
  './assets/img/4-baby-dragon-flying.jpg',
  './assets/img/5-dragon-and-fairy.jpg',
  './assets/fonts/fredoka-latin-400-normal.woff2',
  './assets/fonts/fredoka-latin-500-normal.woff2',
  './assets/fonts/fredoka-latin-600-normal.woff2',
  './assets/fonts/fredoka-latin-ext-400-normal.woff2',
  './assets/fonts/fredoka-latin-ext-500-normal.woff2',
  './assets/fonts/fredoka-latin-ext-600-normal.woff2',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/apple-touch-icon.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request)));
});
