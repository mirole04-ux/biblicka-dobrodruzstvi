const CACHE='biblicka-dobrodruzstvi-v15';
const FILES=['./','./index.html','./style.css','./app.js','./adventure.js','./books.js','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png','./assets/elisha-council.webp','./assets/elisha-siege.webp','./assets/elisha-chariots.webp','./assets/elisha-feast.webp'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const url=new URL(event.request.url);
 if(url.origin!==self.location.origin)return;
 // HTML a program kontrolujeme online při každém otevření. Offline se použije kopie.
 const dynamic=url.pathname.endsWith('/')||/\.(html|js|css|webmanifest)$/.test(url.pathname);
 if(dynamic){event.respondWith(fetch(event.request).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE).then(c=>c.put(event.request,copy));}return response;}).catch(()=>caches.match(event.request)));}
 else {event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE).then(c=>c.put(event.request,copy));}return response;})));}
});
