// Bei jeder neuen Version VERSION erhöhen (gleich wie APP_VERSION in app.js und version.json)
const VERSION = '1.4';
const CACHE = 'griffbrett-' + VERSION;
const FILES = ['./', './index.html', './app.css?v=' + VERSION, './app.js?v=' + VERSION, './manifest.json', './version.json', './fonts/instrument-sans.woff2',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png'];

self.addEventListener('install', e => {
  // Dateien am Browser-Cache vorbei frisch vom Server holen
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  const done = (async () => {
    const old = (await caches.keys()).filter(k => k !== CACHE);
    await Promise.all(old.map(k => caches.delete(k)));
    await self.clients.claim();
    return old.length > 0;
  })();
  e.waitUntil(done);
  // Erst NACH der Aktivierung offene Fenster einer älteren Version neu laden
  // (nicht in waitUntil, sonst wartet die Navigation auf die Aktivierung und alles hängt)
  done.then(wasUpdate => {
    if (!wasUpdate) return;
    setTimeout(async () => {
      const cs = await self.clients.matchAll({ type: 'window' });
      cs.forEach(c => c.navigate(c.url).catch(() => {}));
    }, 50);
  });
});

self.addEventListener('message', e => { if (e.data === 'skipWaiting') self.skipWaiting(); });

// Immer zuerst das Netz (mit Prüfung beim Server), nur offline aus dem Speicher
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  e.respondWith((async () => {
    try {
      const res = await fetch(req, { cache: 'no-cache' });
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    } catch {
      return (await caches.match(req, { ignoreSearch: true })) ||
             (req.mode === 'navigate' ? await caches.match('./index.html') : Response.error());
    }
  })());
});
