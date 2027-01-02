const scope = self.registration.scope;
const prefix = 'ibadah-tracker:' + scope + ':';
const cacheName = prefix + 'v11';
const shell = [
  './', './manifest.webmanifest?v=2', './favicon.png',
  './apple-touch-icon.png?v=2', './icon-192.png?v=2', './icon-512.png?v=2',
].map(path => new URL(path, scope).href);

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll(shell);
    const html = await (await cache.match(scope)).text();
    const files = [...html.matchAll(/(?:src|href)="([^"]*assets\/[^"]+\.(?:js|css))"/g)]
      .map(match => new URL(match[1], scope).href).filter(url => url.startsWith(scope));
    await cache.addAll(files);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => (key.startsWith(prefix) && key !== cacheName) ||
      (key === 'ibadah-tracker-v1' && new URL(scope).pathname === '/')).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const { request } = event;
  // Only the app shell and its own static resources belong here. The timetable
  // has a separate, zone- and date-aware cache. Never return HTML for API errors.
  if (request.method !== 'GET' || !request.url.startsWith(scope)) return;
  const navigation = request.mode === 'navigate';
  if (!navigation && !shell.includes(request.url) && !request.url.startsWith(scope + 'assets/')) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    try {
      const response = await fetch(request);
      if (response.ok) await cache.put(request, response.clone()).catch(() => {});
      return response;
    } catch {
      return (await cache.match(request)) || (navigation && await cache.match(scope)) || Response.error();
    }
  })());
});
