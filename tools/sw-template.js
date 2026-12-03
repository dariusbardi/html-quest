/* HTML-Quest – Service Worker (wird von tools/make-pwa.js erzeugt, nicht von Hand ändern)
 * Speichert die ganze App im Browser, damit sie auch ohne Internet startet.
 */
const VERSION = '__VERSION__';
const CACHE = 'html-quest-' + VERSION;
const FILES = __FILES__;

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('html-quest-') === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }));
});

self.addEventListener('message', function (e) {
  if (e.data === 'skipWaiting') self.skipWaiting();
});

self.addEventListener('fetch', function (e) {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // Bilder aus dem Internet: ganz normal laden
  if (req.mode === 'navigate') {
    e.respondWith(caches.match('./', { cacheName: CACHE }).then(function (r) { return r || fetch(req); }).catch(function () { return fetch(req); }));
    return;
  }
  e.respondWith(caches.match(req, { cacheName: CACHE, ignoreSearch: true }).then(function (r) { return r || fetch(req); }));
});
