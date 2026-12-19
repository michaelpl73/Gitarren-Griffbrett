const CACHE = 'griffbrett-v3';
const FILES = ['./', './index.html', './app.css?v=3', './app.js?v=3', './manifest.json', './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
     // Offene Seiten der alten Version einmal neu laden, damit sofort die neue App erscheint
     .then(() => self.clients.matchAll({ type: 'window' }))
     .then(cs => Promise.all(cs.map(c => c.navigate(c.url).catch(() => {})))));
});
// Netzwerk zuerst (für Updates), bei Offline aus dem Cache
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      if (res.ok && new URL(e.request.url).origin === location.origin) caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
  );
});
