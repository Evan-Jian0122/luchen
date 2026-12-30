const root=self.registration.scope,cacheId='lc-pet-'+root+'-1'
const urls=['index.html','app.webmanifest','icon-180.png','icon-192.png','icon-512.png'].map(p=>new URL(p,root).href)
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheId).then(c=>c.addAll(urls)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const req=e.request
 if(req.method!=='GET'||!req.url.startsWith(root))return
 const clean=req.url.split('?')[0],key=clean===root?urls[0]:clean
 if(!urls.includes(key))return
 e.respondWith(caches.open(cacheId).then(async c=>{
 const saved=await c.match(key)
 if(saved)return saved
 return fetch(req)
 }))
})
