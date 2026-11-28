const CACHE='biblicka-dobrodruzstvi-v17';
const FILES=['./','./index.html','./style.css','./app.js','./adventure.js','./books.js','./extras.js','./stories-extra.js','./book-descriptions.js','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png','./assets/elisha-council.webp','./assets/elisha-siege.webp','./assets/elisha-chariots.webp','./assets/elisha-feast.webp','./assets/book-creation.webp','./assets/book-exodus.webp','./assets/book-ruth.webp','./assets/book-wisdom.webp','./assets/book-jesus.webp','./assets/book-apostles.webp','./assets/story-josias.svg','./assets/story-mefiboset.svg','./assets/memory-01.webp','./assets/memory-02.webp','./assets/memory-03.webp','./assets/memory-04.webp','./assets/memory-05.webp','./assets/memory-06.webp','./assets/memory-07.webp','./assets/memory-08.webp','./assets/memory-09.webp','./assets/memory-10.webp','./assets/memory-11.webp','./assets/memory-12.webp','./assets/memory-13.webp','./assets/memory-14.webp','./assets/memory-15.webp','./assets/memory-16.webp','./assets/memory-17.webp','./assets/memory-18.webp'];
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
