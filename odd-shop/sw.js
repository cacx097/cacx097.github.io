const scope = self.registration.scope
const prefix = 'odd-shop:' + scope + ':static:'
const VERSION = 3
const CACHE = prefix + VERSION
// 공개 경로에서 실제로 쓰던 이름만 이전 대상으로 삼는다.
const legacy = new Set(['odd-shop-mx7n25e1', 'odd-shop-static-2'])
const shell = [
  './', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png',
  './assets/index-BgWTF39X.js', './assets/index-Cgi1LCJt.css',
]
const urls = new Set(shell.map(path => new URL(path, self.registration.scope).href))

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(shell)))
})

async function retire(key) {
  if (key.startsWith(prefix)) {
    const version = key.slice(prefix.length)
    if (!/^\d+$/.test(version) || Number(version) >= VERSION) return
  } else if (!legacy.has(key) || scope !== 'https://cacx097.github.io/odd-shop/') {
    return
  }
  // 같은 이름이라도 다른 앱의 주소가 섞였거나 소유를 확인할 수 없으면 남긴다.
  const entries = await (await caches.open(key)).keys()
  if (entries.some(req => req.url === scope + 'index.html') && entries.every(req => urls.has(req.url))) {
    await caches.delete(key)
  }
}

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(async keys => {
    for (const key of keys) await retire(key).catch(() => {})
  }).catch(() => {}).then(() => self.clients.claim()))
})

async function cached(url) {
  try {
    return await (await caches.open(CACHE)).match(url)
  } catch {
    return undefined
  }
}

async function respond(request, url) {
  const navigate = request.mode === 'navigate'
  if (!navigate) {
    const hit = await cached(url)
    if (hit) return hit
  }
  try {
    return await fetch(request)
  } catch {
    return (navigate && await cached(url)) || Response.error()
  }
}

self.addEventListener('fetch', event => {
  const request = event.request
  if (request.method !== 'GET' || request.headers?.has('range')) return
  const path = request.url.split('?', 1)[0]
  const entry = request.mode === 'navigate' && (path === scope || path === scope + 'index.html')
  const url = entry ? path : request.url
  if (!urls.has(url)) return
  event.respondWith(respond(request, url))
})
