/* Industry & Espionage — the players' phone, offline.
   Keeps a copy of the phone app after the first visit, so that without a connection the Codex chapters a player
   has earned and their private notes still open. Calls, alerts and the link to the Port clock need a connection.
   Sealed Codex chapters are never fetched ahead: only the pages the phone has earned are kept. */
const VERSION = 'ie-phone-v89';
const SHELL = ['./', './index.html', './codex-reader.js', './herald-text.js?v=7', '../shared/link.js?v=2', '../shared/bench.js', '../shared/awake.js', '../shared/jsQR.js', '../shared/sfx.js?v=1', '../shared/gate-sound.js?v=2', '../shared/sfx/iron-gate.mp3', '../shared/sfx/flyover.mp3', '../shared/sfx/ship-clank.mp3', '../shared/sfx/call-next.mp3', '../shared/sfx/thirty.mp3', '../shared/sfx/leave.mp3', '../shared/sfx/title.mp3', '../shared/sfx/telex.mp3', '../shared/sfx/open-horn.mp3', '../shared/sfx/card-move.mp3', '../shared/sfx/inhand.mp3', '../shared/sfx/thirty-voice.mp3', '../shared/sfx/key-turn.mp3', '../shared/sfx/bolt-slide.mp3', '../shared/sfx/door-swing.mp3', '../shared/iron-gate.js', '../shared/awake.mp4', '../shared/leather.jpg', '../shared/dusk.jpg', '../shared/vgame.js?v=5', './virtual.js?v=25'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL).catch(() => {})).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

const isRelay = u => /ntfy|\/v1\/|\/json|\/sse|\/raw/.test(u.href) && u.origin !== self.location.origin || u.hostname.endsWith('.workers.dev');
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (isRelay(u)) return;                                         // the relay: always live, never kept
  if (/\/fly\/fly-\d+\.mp4$/.test(u.pathname)) return;           // the fly-over films stream straight from the site (they need range requests)
  const fresh = req.mode === 'navigate' || /\.(html|js)$/.test(u.pathname) || u.pathname.endsWith('/');
  if (fresh && !u.search.includes('v=')) {
    // the app itself: the newest when online, the kept copy when not
    e.respondWith(fetch(req).then(r => { if (r.ok) { const c = r.clone(); caches.open(VERSION).then(k => k.put(req, c)); } return r; })
      .catch(() => caches.match(req, { ignoreSearch: req.mode === 'navigate' }).then(r => r || caches.match('./index.html'))));
    return;
  }
  // Codex pages, pictures, cards and fonts: a kept copy if there is one, otherwise fetch and keep it
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok || r.type === 'opaque') { const c = r.clone(); caches.open(VERSION).then(k => k.put(req, c)); }
    return r;
  })));
});
