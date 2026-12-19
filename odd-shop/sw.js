const CACHE = 'odd-shop-static-2'
const shell = [
  './', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png',
  './assets/index-BgWTF39X.js', './assets/index-Cgi1LCJt.css',
]
const urls = new Set(shell.map(path => new URL(path, self.registration.scope).href))

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(shell)).then(() => self.skipWaiting()))
})

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith('odd-shop-') && key !== CACHE).map(key => caches.delete(key))
  )).then(() => self.clients.claim()))
})

self.addEventListener('fetch', event => {
  const request = event.request
  if (request.method !== 'GET' || !urls.has(request.url)) return
  // 새 공지와 정책은 오래된 HTML로 덮지 않는다. 오프라인에서만 저장된 시작 화면을 쓴다.
  event.respondWith(caches.open(CACHE).then(async cache => {
    if (request.mode === 'navigate') {
      try {
        return await fetch(request)
      } catch {
        return (await cache.match(request)) || Response.error()
      }
    }
    return (await cache.match(request)) || fetch(request)
  }))
})
