const scope = self.registration.scope
const prefix = 'ant-post:' + scope + ':static:'
const key = prefix + '2'
const assets = [
  "./index.html",
  "./style.css",
  "./game.js",
  "./onestore.js",
  "./art-ant-bg.webp",
  "./art-ant-crew.webp",
  "./art-ant-hero.webp",
  "./art-ant-fx.webp",
  "./art-ant-ui.webp",
  "./theme-pack.json",
  "./manifest.webmanifest",
  "./icon.svg",
  "./og-card.svg"
]
const shell = new Set(assets.map(path => new URL(path, scope).href))
const index = scope + 'index.html'
self.addEventListener('install', event => {
  event.waitUntil(caches.open(key).then(cache => cache.addAll(assets)))
})

async function retirePrevious() {
  // Only the first scoped cache included a file outside the game folder.
  const oldSdk = new URL('../onestore-h5-sdk-1.2.0.min.js', scope).href
  for (const old of await caches.keys()) {
    if (old !== 'ant-post-793ce2933ba76cda' && old !== prefix + '1') continue
    const entries = await (await caches.open(old)).keys()
    if (entries.some(r => r.url === index) &&
        entries.every(r => shell.has(r.url) || (old === prefix + '1' && r.url === oldSdk))) {
      await caches.delete(old)
    }
  }
}
self.addEventListener('activate', event => event.waitUntil(retirePrevious().catch(() => {})))

self.addEventListener('fetch', event => {
  const request = event.request
  if (request.method !== 'GET' || request.headers?.has('range')) return
  const path = request.url.split('?', 1)[0]
  const home = request.mode === 'navigate' && (path === scope || path === index)
  const url = home ? index : request.url
  if (!shell.has(url)) return
  event.respondWith(caches.open(key).then(cache => cache.match(url)).catch(() => undefined)
    .then(hit => hit || fetch(request)))
})
