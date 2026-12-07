const CACHE_NAME = 'sky-studio-v5';
const APP_FILES = [
  './', './index.html', './styles.css', './app.js',
  './data/exercises.js', './data/program.js',
  './manifest.json', './assets/icon.svg',
  './assets/exercises/cable-face-pull.svg',
  './assets/exercises/cable-lat-pulldown.svg',
  './assets/exercises/cable-triceps-pressdown.svg',
  './assets/exercises/cat-cow-mobility.svg',
  './assets/exercises/chest-supported-dumbbell-row.svg',
  './assets/exercises/dumbbell-floor-press.svg',
  './assets/exercises/dumbbell-romanian-deadlift.svg',
  './assets/exercises/goblet-squat.svg',
  './assets/exercises/reformer-footwork.svg',
  './assets/exercises/reformer-glute-bridge.svg',
  './assets/exercises/reformer-knee-folds.svg',
  './assets/exercises/reformer-mermaid-stretch.svg',
  './assets/exercises/reformer-supine-arms.svg',
  './assets/exercises/standing-hip-abduction.svg',
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_FILES)));
  self.skipWaiting();
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith('sky-studio-') && key !== CACHE_NAME).map(key => caches.delete(key))
  )));
  self.clients.claim();
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    if (response.ok && new URL(event.request.url).origin === self.location.origin) {
      const copy = response.clone(); caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
    }
    return response;
  }).catch(() => caches.match('./index.html'))));
});
