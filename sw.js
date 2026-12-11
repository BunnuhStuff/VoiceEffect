// Always try the newest version first; use the saved copy when offline.
const CACHE='voice-v1';
const FILES=['./','index.html','manifest.json','icon192.png','icon512.png','icon180.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||!r.url.startsWith('http'))return;
 e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{if(res.ok||res.type=='opaque'){const copy=res.clone();caches.open(CACHE).then(c=>c.put(r,copy))}return res})
  .catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||Response.error())))});
