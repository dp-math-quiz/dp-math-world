/* DP MATH WORLD service worker (GitHub Pages, static site).
 *
 * Bump VERSION on every deploy that changes cached shell/assets.
 * Bumping it creates fresh caches; `activate` deletes the old ones.
 * (Content files below are network-first anyway, so a forgotten bump
 * delays only style/image refreshes, never questions or login logic.)
 */
'use strict';

/* Bump this on each release: 'v2', 'v3', ... */
const VERSION = '20261227-sbgafix1';
const STATIC_CACHE = 'dp-math-world-static-' + VERSION;
const RUNTIME_CACHE = 'dp-math-world-runtime-' + VERSION;
const CURRENT_CACHES = [STATIC_CACHE, RUNTIME_CACHE];

/* App shell only. Deliberately NOT precached:
 * - questions.js (large bank; network-first below, cached after first load)
 * - images/*.svg Legends photos (compressed WebP in SVG, ~1.2 MB total; cached on first view)
 */
const PRECACHE_URLS = [
  './',
  './index.html',
  './style.css',
  './polish.css',
  './polish.js',
  './sbg-hd.js',
  './sbg-audio.js',
  './sbg-battle.js',
  './lang-banks.js',
  './i18n.js',
  './manifest.webmanifest',
  './icon.svg',
  './icon-192.svg',
  './icon-512.svg',
  './icon-maskable.svg',
  './images/dp-logo.svg',
  './images/strong-base-maths.svg',
  './fonts/manjari-400-ml.woff2',
  './fonts/manjari-400-latin.woff2',
  './fonts/manjari-700-ml.woff2',
  './fonts/manjari-700-latin.woff2',
  './kerala-psc-questions.js',
  './kerala-psc-extra.js',
  './kerala-psc-extra2.js',
  './kerala-psc-extra3.js',
  './kerala-psc-extra4.js',
  './kerala-psc-extra5.js',
  './kerala-psc-subtopics.js',
  './kerala-psc-mock.js',
  './kerala-gen.js',
  './kerala-notes.js',
  './study-guides.js',
  './study-guides-c10-a.js',
  './study-guides-c10-b.js',
  './study-guides-cbse.js',
  './study-guides-exams.js',
  './study-guides-sslc-a.js',
  './study-guides-sslc-b.js',
  './study-guides-c9.js',
  './study-guides-kerala.js',
  './study-guides-psc.js',
  './portal-notes.js',
  './kerala-scert-questions.js',
  './kerala-scert-ml.js',
  './kerala-hub.js'
];

/* Network-first: fresh content/logic wins; cache is the offline fallback.
 * Query strings (?v= cache-busts) are ignored when matching/storing, so
 * questions.js?v=123 and questions.js share one cache entry. */
const NETWORK_FIRST_PATHS = [
  /\/$/,
  /\/index\.html$/,
  /\/questions\.js$/,
  /\/class5-questions\.js$/,
  /\/class6-questions\.js$/,
  /\/ssc-questions\.js$/,
  /\/ssc-reasoning-questions\.js$/,
  /\/ssc-english-questions\.js$/,
  /\/ssc-ga-questions\.js$/,
  /\/polish\.css$/,
  /\/polish\.js$/,
  /\/sbg-audio\.js$/,
  /\/sbg-battle\.js$/,
  /\/sbg-hd\.js$/,
  /\/audio\/voice\//,
  /\/study-guides\.js$/,
  /\/study-guides-c10-a\.js$/,
  /\/study-guides-c10-b\.js$/,
  /\/study-guides-cbse\.js$/,
  /\/study-guides-exams\.js$/,
  /\/study-guides-sslc-a\.js$/,
  /\/study-guides-sslc-b\.js$/,
  /\/study-guides-c9\.js$/,
  /\/study-guides-kerala\.js$/,
  /\/study-guides-psc\.js$/,
  /\/portal-notes\.js$/,
  /\/kerala-notes\.js$/,
  /\/kerala-hub\.js$/,
  /\/kerala-psc-subtopics\.js$/,
  /\/kerala-psc-mock\.js$/,
  /\/lang-banks\.js$/,
  /\/lang\//,
  /\/i18n\.js$/,
  /\/config\.js$/,
  /\/manifest\.webmanifest$/
];

/* Cache-first + stale-while-revalidate: style and images. */
const CACHE_FIRST_PATHS = [
  /\/style\.css$/,
  /\/images\//,
  /\.(?:jpe?g|png|webp|avif|gif|svg|ico)$/i
];

/* Never cache cross-origin API / auth / messaging responses:
 * Firebase Auth + Firestore, Google Sheets/Apps Script score endpoint,
 * Google sign-in, and wa.me WhatsApp links. The origin check in the
 * fetch handler already excludes ALL cross-origin requests; this list
 * is defence-in-depth and documents the intent. */
const NEVER_CACHE_HOSTS = [
  'firebaseio.com',
  'firestore.googleapis.com',
  'identitytoolkit.googleapis.com',
  'securetoken.googleapis.com',
  'script.google.com',
  'script.googleusercontent.com',
  'docs.google.com',
  'accounts.google.com',
  'wa.me',
  'api.whatsapp.com'
];

function isNeverCacheHost(hostname) {
  return NEVER_CACHE_HOSTS.some(
    (host) => hostname === host || hostname.endsWith('.' + host)
  );
}

function matchesAny(patterns, pathname) {
  return patterns.some((pattern) => pattern.test(pathname));
}

/* Cache key with the ?v= cache-bust query stripped. */
function cleanKey(url) {
  return url.origin + url.pathname;
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(STATIC_CACHE)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      /* No skipWaiting() here: a new worker waits until the page calls
       * DPMathWorldPWA.applyUpdate() (see register-snippet.js), so a test
       * in progress is never swapped mid-attempt. First install has no
       * previous controller and activates immediately. */
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) =>
        Promise.all(
          names
            .filter((name) => !CURRENT_CACHES.includes(name))
            .map((name) => caches.delete(name))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

async function networkFirst(event, request, url) {
  const cache = await caches.open(RUNTIME_CACHE);
  try {
    const response = await fetch(request);
    if (response && response.ok) {
      /* Store under the query-free key for offline use. */
      event.waitUntil(cache.put(cleanKey(url), response.clone()));
    }
    return response;
  } catch (error) {
    const cached =
      (await cache.match(cleanKey(url), { ignoreSearch: true })) ||
      (await caches.match(request, { ignoreSearch: true }));
    if (cached) return cached;
    if (request.mode === 'navigate') {
      /* Offline fallback: serve the cached app shell. */
      const shell =
        (await caches.match('./index.html', { ignoreSearch: true })) ||
        (await caches.match('./', { ignoreSearch: true }));
      if (shell) return shell;
    }
    throw error;
  }
}

async function cacheFirstStaleWhileRevalidate(event, request, url) {
  const cache = await caches.open(RUNTIME_CACHE);
  const cached = await cache.match(cleanKey(url), { ignoreSearch: true });
  const network = fetch(request)
    .then((response) => {
      if (response && response.ok) {
        return cache.put(cleanKey(url), response.clone()).then(() => response);
      }
      return response;
    })
    .catch(() => null);
  if (cached) {
    /* Serve stale instantly, refresh in the background. */
    event.waitUntil(network);
    return cached;
  }
  const response = await network;
  if (response) return response;
  throw new Error('Offline and not cached: ' + url.pathname);
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  /* Cross-origin (Firebase, Google Sheet, wa.me, CDNs): network only,
   * never intercepted, never cached. */
  if (url.origin !== self.location.origin) return;
  if (isNeverCacheHost(url.hostname)) return;

  if (request.mode === 'navigate' || matchesAny(NETWORK_FIRST_PATHS, url.pathname)) {
    event.respondWith(networkFirst(event, request, url));
    return;
  }

  if (
    request.destination === 'style' ||
    request.destination === 'image' ||
    matchesAny(CACHE_FIRST_PATHS, url.pathname)
  ) {
    event.respondWith(cacheFirstStaleWhileRevalidate(event, request, url));
    return;
  }

  /* Any other same-origin GET (e.g. extra JS): stale-while-revalidate. */
  event.respondWith(cacheFirstStaleWhileRevalidate(event, request, url));
});
