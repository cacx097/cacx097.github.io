const key="ant-post-793ce2933ba76cda",assets=[
  "./index.html",
  "./style.css",
  "./game.js",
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
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(assets))))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(async keys=>{for(const k of keys)if(k.startsWith('ant-post-')&&k!==key)await caches.delete(k)})))
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(caches.open(key).then(async c=>(await c.match(e.request,{ignoreSearch:true}))||(e.request.mode==='navigate'?c.match('./index.html'):fetch(e.request))))})