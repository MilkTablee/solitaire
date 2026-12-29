// CACHE and FILES are added by vite.config.js when the app is built.

async function saveFiles() {
    const cache = await caches.open(CACHE)
    await cache.addAll(FILES.map((file) => new Request(file, { cache: 'reload' })))
}

async function removeOldVersions() {
    for (const name of await caches.keys()) {
        if (name.startsWith('solitaire-') && name !== CACHE) await caches.delete(name)
    }
    await self.clients.claim()
}

async function findFile(request) {
    const cache = await caches.open(CACHE)
    return (await cache.match(request)) ?? fetch(request)
}

self.addEventListener('install', (event) => event.waitUntil(saveFiles()))
self.addEventListener('activate', (event) => event.waitUntil(removeOldVersions()))
self.addEventListener('fetch', (event) => event.respondWith(findFile(event.request)))
