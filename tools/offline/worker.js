// The service worker. tools/offline/plugin.ts fills in the capitals and writes it as sw.js.
/* global APP_CACHE, MUSIC_CACHE, APP_FILES, MUSIC_FILES */

const absolute = (file) => new URL(file, self.registration.scope).href;
const APP_URLS = APP_FILES.map(absolute);
const MUSIC_URLS = MUSIC_FILES.map(absolute);
const HOME = absolute('./');

self.addEventListener('install', (event) => {
  // "no-cache" asks the server again, so an old index.html is never kept with new files.
  const requests = APP_URLS.map((url) => new Request(url, { cache: 'no-cache' }));
  event.waitUntil(caches.open(APP_CACHE).then((cache) => cache.addAll(requests)));
});

async function tidy() {
  // Other sites can share this origin on GitHub Pages, so touch only our own caches.
  for (const name of await caches.keys()) {
    if (name.startsWith('deck-school-app-') && name !== APP_CACHE) await caches.delete(name);
  }
  const music = await caches.open(MUSIC_CACHE);
  for (const { url } of await music.keys()) {
    if (!MUSIC_URLS.includes(url)) await music.delete(url);
  }
  await self.clients.claim();
}

self.addEventListener('activate', (event) => {
  event.waitUntil(tidy());
});

// A new version waits until the learner agrees, so a page never mixes two versions.
self.addEventListener('message', (event) => {
  if (event.data === 'update') void self.skipWaiting();
});

async function fromCache(cacheName, url, request) {
  const cache = await caches.open(cacheName);
  return (await cache.match(url)) ?? fetch(request);
}

async function playable(url, request) {
  const cache = await caches.open(MUSIC_CACHE);
  const saved = await cache.match(url);
  if (saved) return saved;
  const response = await fetch(request);
  // A full device must not stop the music from playing.
  if (response.status === 200) await cache.put(url, response.clone()).catch(() => undefined);
  return response;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || request.headers.has('range')) return;
  const url = request.url.split(/[?#]/)[0];
  if (request.mode === 'navigate') {
    if (url === HOME || url === absolute('index.html'))
      event.respondWith(fromCache(APP_CACHE, HOME, request));
  } else if (MUSIC_URLS.includes(url)) event.respondWith(playable(url, request));
  else if (APP_URLS.includes(url)) event.respondWith(fromCache(APP_CACHE, url, request));
});
