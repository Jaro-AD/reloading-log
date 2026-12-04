const CACHE = 'reload-log-v1.28.0';
const FILES = ['./', './index.html', './app.js', './config.js', './guide.js', './styles.css', './manifest.json', './icon-192.png', './icon-512.png', './icon-180.png', './vendor/html5-qrcode.min.js'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
  self.skipWaiting();
});
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
// App files: always ask the server first (bypassing the browser's HTTP cache) so updates arrive straight away;
// fall back to the saved copy when offline at the range. Other sites (sync, AI) are never cached here.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(fetch(req, { cache: 'no-cache' }).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return r; })
    .catch(() => caches.match(req, { ignoreSearch: true }).then(m => m || caches.match('./index.html'))));
});
