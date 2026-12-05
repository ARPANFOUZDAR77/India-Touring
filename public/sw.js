const CACHE_NAME = 'india-touring-offline-v3.0';
const TILE_CACHE_NAME = 'india-touring-osm-tiles-v3.0';
const MAX_CACHED_TILES = 250;

const CORE_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/icon.svg'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).catch(() => {})
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.map((key) => {
            if (
              key !== CACHE_NAME &&
              key !== TILE_CACHE_NAME &&
              !key.startsWith('india-touring-user-')
            ) {
              return caches.delete(key);
            }
            return null;
          })
        )
      )
      .then(() => self.clients.claim())
  );
});

async function trimCache(cacheName, maxItems) {
  try {
    const cache = await caches.open(cacheName);
    const keys = await cache.keys();
    if (keys.length > maxItems) {
      await cache.delete(keys[0]);
    }
  } catch {
    // Ignore cache trim errors
  }
}

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  // Never intercept Vite dev server internal module requests
  if (
    url.pathname.startsWith('/@') ||
    url.pathname.startsWith('/node_modules/') ||
    url.pathname.startsWith('/src/') && url.pathname.endsWith('.tsx') ||
    url.pathname.startsWith('/src/') && url.pathname.endsWith('.ts')
  ) {
    return;
  }

  // Cache-First with LRU Trimming for OpenStreetMap Cartography Tiles
  if (url.hostname.includes('tile.openstreetmap.org')) {
    event.respondWith(
      caches.open(TILE_CACHE_NAME).then(async (cache) => {
        const cachedTile = await cache.match(event.request);
        if (cachedTile) return cachedTile;
        try {
          const networkResponse = await fetch(event.request);
          if (networkResponse && networkResponse.status === 200) {
            cache.put(event.request, networkResponse.clone());
            trimCache(TILE_CACHE_NAME, MAX_CACHED_TILES);
          }
          return networkResponse;
        } catch {
          return cachedTile || Response.error();
        }
      })
    );
    return;
  }

  // Network-First with Offline Cache Fallback for HTML, Assets & Images
  // Ensures preview always serves fresh live code when online and falls back to cache when offline
  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        if (
          networkResponse &&
          networkResponse.status === 200 &&
          (networkResponse.type === 'basic' || networkResponse.type === 'cors')
        ) {
          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });
        }
        return networkResponse;
      })
      .catch(() => caches.match(event.request))
  );
});
