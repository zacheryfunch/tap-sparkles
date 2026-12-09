// Keeps Tap Sparkles working offline after the first visit.
// It always asks GitHub for the newest files first (skipping the phone's 10-minute copy),
// and only uses the saved copy when there's no internet.
const VERSION = 'tap-sparkles-v12';
const FILES = ['./', './index.html', './version.txt', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png',
  ...['G3', 'A3', 'B3', 'C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'C5'].map(n => './piano/' + n + '.mp3')];

self.addEventListener('install', e => {
  // cache: 'reload' = get the true newest files from GitHub, not the phone's 10-minute copy
  e.waitUntil(caches.open(VERSION)
    .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    const oldOnes = keys.filter(k => k !== VERSION);
    await Promise.all(oldOnes.map(k => caches.delete(k)));
    await self.clients.claim();
    // This is an update (an older version was saved): reload any open game so it shows the new version
    if (oldOnes.length) {
      const wins = await self.clients.matchAll({ type: 'window' });
      wins.forEach(w => { try { w.navigate(w.url).catch(() => {}); } catch (err) {} });
    }
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const isVersionCheck = new URL(req.url).pathname.endsWith('version.txt');
  e.respondWith(
    fetch(req.url, { cache: 'no-store', credentials: 'same-origin' })
      .then(res => {
        if (res.ok && !isVersionCheck) {
          const copy = res.clone();
          caches.open(VERSION).then(c => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true })
        .then(r => r || (req.mode === 'navigate' ? caches.match('./index.html') : undefined))
        .then(r => r || new Response('', { status: 504 })))
  );
});
