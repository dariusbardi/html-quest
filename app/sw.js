/* HTML-Quest – Service Worker (wird von tools/make-pwa.js erzeugt, nicht von Hand ändern)
 * Speichert die ganze App im Browser, damit sie auch ohne Internet startet.
 */
const VERSION = '7dd9285bc3';
const CACHE = 'html-quest-' + VERSION;
const FILES = [
 "./",
 "bilder/ball.gif",
 "bilder/berg.svg",
 "bilder/herz.gif",
 "bilder/hund-wedelt.gif",
 "bilder/hund.svg",
 "bilder/katze-winkt.gif",
 "bilder/katze.svg",
 "bilder/logo.svg",
 "bilder/pizza.svg",
 "bilder/rakete-fliegt.gif",
 "bilder/rakete.svg",
 "bilder/stern.gif",
 "css/style.css",
 "fonts/atkinson-hyperlegible-next-latin-400-normal.woff2",
 "fonts/atkinson-hyperlegible-next-latin-700-normal.woff2",
 "fonts/atkinson-hyperlegible-next-latin-800-normal.woff2",
 "fonts/atkinson-hyperlegible-next-latin-ext-400-normal.woff2",
 "fonts/atkinson-hyperlegible-next-latin-ext-700-normal.woff2",
 "fonts/atkinson-hyperlegible-next-latin-ext-800-normal.woff2",
 "fonts/jetbrains-mono-latin-400-normal.woff2",
 "fonts/jetbrains-mono-latin-700-normal.woff2",
 "fonts/jetbrains-mono-latin-ext-400-normal.woff2",
 "fonts/jetbrains-mono-latin-ext-700-normal.woff2",
 "img/app-icon.svg",
 "img/logo-dark.svg",
 "img/logo.svg",
 "img/pwa/apple-touch-icon.png",
 "img/pwa/icon-192.png",
 "img/pwa/icon-512.png",
 "img/pwa/maskable-512.png",
 "index.html",
 "js/app.js",
 "js/bilder-data.js",
 "js/checker.js",
 "js/export.js",
 "js/icons.js",
 "js/images.js",
 "js/projectfs.js",
 "js/reference.js",
 "levels/levels-01.js",
 "levels/levels-02.js",
 "levels/levels-03.js",
 "levels/levels-04.js",
 "levels/levels-05.js",
 "levels/levels-06.js",
 "manifest.webmanifest",
 "vendor/codemirror/active-line.js",
 "vendor/codemirror/closebrackets.js",
 "vendor/codemirror/closetag.js",
 "vendor/codemirror/codemirror.css",
 "vendor/codemirror/codemirror.js",
 "vendor/codemirror/comment.js",
 "vendor/codemirror/css.js",
 "vendor/codemirror/htmlmixed.js",
 "vendor/codemirror/javascript.js",
 "vendor/codemirror/matchtags.js",
 "vendor/codemirror/xml-fold.js",
 "vendor/codemirror/xml.js"
];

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
