// Nabd service worker: caches the app shell so the app opens on a weak connection. Data always comes from the network.
const V = 'nabd-v3';
const SHELL = ['/', '/app.css', '/app.js', '/config.js', '/i18n.js', '/icons.js', '/icon.svg', '/manifest.json'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (u.origin === location.origin) {            // app shell: network first, cache as fallback
    e.respondWith(fetch(e.request).then(r => { if (r.ok) caches.open(V).then(c => c.put(e.request, r.clone())); return r; }).catch(() => caches.match(e.request).then(r => r || caches.match('/'))));
  } else if (/unpkg\.com|fonts\.(googleapis|gstatic)\.com|jsdelivr\.net/.test(u.host)) {   // libraries and fonts: cache first
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(r => { if (r.ok) caches.open(V).then(c => c.put(e.request, r.clone())); return r; })));
  }
});
