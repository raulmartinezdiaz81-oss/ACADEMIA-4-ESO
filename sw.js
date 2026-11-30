const CACHE_NAME = 'academia-4eso';
const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './city-builder.js',
  './manifest.webmanifest',
  './asignaturas/matematicas.js',
  './asignaturas/lengua.js',
  './asignaturas/valenciano.js',
  './asignaturas/ingles.js',
  './asignaturas/ingles-oral.js',
  './asignaturas/biologia.js',
  './asignaturas/historia.js',
  './asignaturas/fopp.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
