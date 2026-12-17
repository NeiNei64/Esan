const C='erran-v14',F=['./','index.html','data.js','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>/^erran-v\d+$/.test(k)&&k!=C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;
const img=u.pathname.includes('/img/'),net=()=>fetch(e.request).then(r=>{const k=r.clone();if(r.ok)caches.open(img?'esan-img':C).then(c=>c.put(e.request,k));return r});
e.respondWith(img?caches.match(e.request).then(r=>r||net()):net().catch(()=>caches.match(e.request)))});
