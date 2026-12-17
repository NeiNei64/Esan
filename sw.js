const C='erran-v20',F=['./','index.html','data.js','manifest.json','icon-192.png','icon-512.png','privacidad.html','terminos.html','cookies.html','transparencia.html','licencias.html'],
CDN=/^https:\/\/(cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)\//;
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>/^erran-v\d+$/.test(k)&&k!=C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET')return;
if(e.request.url.indexOf('cloudflareinsights.com')!==-1)return;
if(CDN.test(e.request.url))return e.respondWith(caches.open(/fonts\./.test(u.host)?C:'esan-voces').then(async c=>{const h=await c.match(e.request);if(h)return h;
const r=await fetch(e.request);if(r.ok){let s=r.clone();if(s.redirected)s=new Response(await s.arrayBuffer(),{headers:s.headers});c.put(e.request,s).catch(()=>{})}return r}));
if(u.origin!=location.origin)return;
const img=u.pathname.includes('/img/'),net=()=>fetch(e.request).then(r=>{const k=r.clone();if(r.ok)caches.open(img?'esan-img':C).then(c=>c.put(e.request,k));return r});
e.respondWith(img?caches.match(e.request).then(r=>r||net()):net().catch(()=>caches.match(e.request,{ignoreSearch:true})))});
