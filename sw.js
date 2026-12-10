const CACHE='biblicka-dobrodruzstvi-v177';
const FILES=[
 "./assets/elisha-map.webp",
 "./assets/malo-map.webp",
 "./assets/ehud-map.webp",
 "./assets/eutych-map.webp",
 "./assets/sekera-map.webp",
 './assets/book-leviticus.webp',
 './assets/book-second-samuel.webp',
 './assets/map-first-samuel.webp',
 './assets/map-second-samuel.webp',
 './assets/map-genesis.webp',
 './assets/map-exodus.webp',
 './assets/map-numeri.webp',
 './assets/map-jozue.webp',
 './assets/map-rut.webp',
 './assets/book-numeri.webp',
 './assets/book-deuteronomium.webp',
 './assets/leviticus-sanctuary.webp',
 './style.css?v=137',
 './adventure.js?v=49',
 './books.js?v=37',
 './stories-extra.js?v=37',
 './stories-v20.js?v=37',
 './comic.js?v=37',
 './book-descriptions.js?v=37',
 './extras.js?v=80',
 './malomocni-adventure.js?v=50',
 './sekera-adventure.js?v=50',
 './eutych-adventure.js?v=50',
 './ehud-adventure.js?v=50',
 './creation-adventure.js?v=49',
 './jericho-questions.js?v=40',
 './jericho-kids.js?v=46',
 './jericho-bank.js?v=46',
 './jericho.js?v=47',
 './book-shelf.js?v=55',
 './eden-adventure.js?v=49',
 './eden-memory.js?v=71',
 './book-extra-games.js?v=72',
 './royal-adventure.js?v=49',
 './royal-games.js?v=1',
 './mini-choices.js?v=1',
 './mini-fill-questions.js?v=1',
 './mini-games.js?v=10',
 './leviticus.js?v=2',
 './pentateuch-guides.js?v=7',
 './historical-book-guides.js?v=5',
 './fall-adventure.js?v=49',
 './ladder-adventure.js?v=49',
 './jabbok-adventure.js?v=49',
 './reunion-adventure.js?v=49',
 './rachel-adventure.js?v=1',
 './app.js?v=140',
 './assets/eden-comic-v66-2.webp','./assets/eden-comic-v66-3.webp','./assets/eden-comic-v66-4.webp','./assets/eden-comic-v66-5.webp','./assets/eden-comic-v66-6.webp','./assets/eden-comic-v66-7.webp','./assets/eden-chapter-1-safe.svg','./assets/eden-comic-safe-1.svg','./assets/eden-comic-safe-2.svg','./assets/eden-comic-safe-3.svg','./assets/eden-comic-safe-4.svg','./assets/eden-chapter-1.webp','./assets/eden-chapter-2.webp','./assets/eden-chapter-3.webp','./assets/eden-chapter-4.webp','./assets/eden-comic-1.webp','./assets/eden-comic-2.webp','./assets/eden-comic-3.webp','./assets/eden-comic-4.webp','./assets/eden-comic-5.webp','./assets/eden-comic-6.webp','./assets/eden-comic-7.webp','./assets/eden-comic-8.webp','./assets/eden-detective.webp','./assets/eden-hero.webp','./assets/eden-memory.webp','./assets/eden-puzzle.webp','./eden-memory.js','./eden-adventure.js','./royal-adventure.js','./royal-games.js','./mini-games.js','./book-extra-games.js','./ochutnavka.html','./book-shelf.js','./assets/card-old-testament.svg','./assets/card-new-testament.svg','./assets/card-whole-bible.svg','./assets/jericho-land-1.webp','./assets/jericho-land-2.webp','./assets/jericho-land-3.webp','./assets/jericho-land-4.webp','./jericho-questions.js','./jericho.js','./jericho-kids.js','./jericho-bank.js','./questions/jericho-easy.json','./questions/jericho-medium.json','./questions/jericho-hard.json','./assets/jericho-ruins.svg',"./", "./README-AKTUALIZACE-v32.md", "./README.md", "./adventure.js", "./app.js", "./assets/book-apostles.webp", "./assets/book-creation.webp", "./assets/book-exodus.webp", "./assets/book-jesus.webp", "./assets/book-ruth.webp", "./assets/book-wisdom.webp", "./assets/comic-1-1.webp", "./assets/comic-1-2.webp", "./assets/comic-1-3.webp", "./assets/comic-1-4.webp", "./assets/comic-2-1.webp", "./assets/comic-2-2.webp", "./assets/comic-2-3.webp", "./assets/comic-2-4.webp", "./assets/comic-3-1.webp", "./assets/comic-3-2.webp", "./assets/comic-3-3.webp", "./assets/comic-3-4.webp", "./assets/comic-4-1.webp", "./assets/comic-4-2.webp", "./assets/comic-4-3.webp", "./assets/comic-4-4.webp", "./assets/comic-bubble-01.webp", "./assets/comic-bubble-02.webp", "./assets/comic-bubble-03.webp", "./assets/comic-bubble-04.webp", "./assets/comic-bubble-05.webp", "./assets/comic-bubble-06.webp", "./assets/comic-bubble-07.webp", "./assets/comic-bubble-08.webp", "./assets/comic-bubble-09.webp", "./assets/comic-bubble-10.webp", "./assets/comic-bubble-11.webp", "./assets/comic-bubble-12.webp", "./assets/comic-bubble-13.webp", "./assets/comic-bubble-14.webp", "./assets/comic-bubble-15.webp", "./assets/comic-bubble-16.webp", "./assets/comic-page-1.webp", "./assets/comic-page-2.webp", "./assets/comic-page-3.webp", "./assets/comic-page-4.webp", "./assets/creation-chapter-1.webp", "./assets/creation-chapter-2.webp", "./assets/creation-chapter-3.webp", "./assets/creation-chapter-4.webp", "./assets/creation-chapter-5.webp", "./assets/creation-chapter-6.webp", "./assets/creation-chapter-7.webp", "./assets/creation-cover.webp", "./assets/ehud-chapter-1.webp", "./assets/ehud-chapter-2.webp", "./assets/ehud-chapter-3.webp", "./assets/ehud-chapter-4.webp", "./assets/ehud-comic-01.webp", "./assets/ehud-comic-02.webp", "./assets/ehud-comic-03.webp", "./assets/ehud-comic-04.webp", "./assets/ehud-comic-05.webp", "./assets/ehud-comic-06.webp", "./assets/ehud-comic-07.webp", "./assets/ehud-comic-08.webp", "./assets/ehud-comic-09.webp", "./assets/ehud-comic-10.webp", "./assets/ehud-comic-11.webp", "./assets/ehud-comic-12.webp", "./assets/ehud-cover.webp", "./assets/elisha-chariots.webp", "./assets/elisha-council.webp", "./assets/elisha-feast.webp", "./assets/elisha-siege.webp", "./assets/eutych-chapter-1.webp", "./assets/eutych-chapter-2.webp", "./assets/eutych-chapter-3.webp", "./assets/eutych-comic-01.webp", "./assets/eutych-comic-02.webp", "./assets/eutych-comic-03.webp", "./assets/eutych-comic-04.webp", "./assets/eutych-comic-05.webp", "./assets/eutych-comic-06.webp", "./assets/eutych-comic-07.webp", "./assets/eutych-comic-08.webp", "./assets/eutych-comic-09.webp", "./assets/eutych-cover.webp", "./assets/malo-chapter-1.webp", "./assets/malo-chapter-2.webp", "./assets/malo-chapter-3.webp", "./assets/malo-chapter-4.webp", "./assets/malo-comic-01.webp", "./assets/malo-comic-02.webp", "./assets/malo-comic-03.webp", "./assets/malo-comic-04.webp", "./assets/malo-comic-05.webp", "./assets/malo-comic-06.webp", "./assets/malo-comic-07.webp", "./assets/malo-comic-08.webp", "./assets/malo-comic-09.webp", "./assets/malo-comic-10.webp", "./assets/malo-comic-11.webp", "./assets/malo-comic-12.webp", "./assets/malo-cover.webp", "./assets/memory-01.webp", "./assets/memory-02.webp", "./assets/memory-03.webp", "./assets/memory-04.webp", "./assets/memory-05.webp", "./assets/memory-06.webp", "./assets/memory-07.webp", "./assets/memory-08.webp", "./assets/memory-09.webp", "./assets/memory-10.webp", "./assets/memory-11.webp", "./assets/memory-12.webp", "./assets/memory-13.webp", "./assets/memory-14.webp", "./assets/memory-15.webp", "./assets/memory-16.webp", "./assets/memory-17.webp", "./assets/memory-18.webp", "./assets/sekera-chapter-1.webp", "./assets/sekera-chapter-2.webp", "./assets/sekera-chapter-3.webp", "./assets/sekera-comic-01.webp", "./assets/sekera-comic-02.webp", "./assets/sekera-comic-03.webp", "./assets/sekera-comic-04.webp", "./assets/sekera-comic-05.webp", "./assets/sekera-comic-06.webp", "./assets/sekera-comic-07.webp", "./assets/sekera-comic-08.webp", "./assets/sekera-comic-09.webp", "./assets/story-eutychos.webp", "./assets/story-josias.svg", "./assets/story-malomocni.webp", "./assets/story-mefiboset.svg", "./assets/story-sekera.webp", "./assets/tile-books.webp", "./assets/tile-challenge.webp", "./assets/tile-detective.webp", "./assets/tile-find.webp", "./assets/tile-games.webp", "./assets/tile-journey.webp", "./assets/tile-maze.webp", "./assets/tile-memory.webp", "./assets/tile-puzzle.webp", "./assets/tile-quiz.webp", "./assets/tile-stories.webp", "./assets/tile-timeline.webp", "./assets/tile-truefalse.webp", "./book-descriptions.js", "./books.js", "./comic.js", "./creation-adventure.js", "./ehud-adventure.js", "./eutych-adventure.js", "./extras.js", "./icon-192.png", "./icon-512.png", "./icon.svg", "./index.html", "./malomocni-adventure.js", "./manifest.webmanifest", "./sekera-adventure.js", "./stories-extra.js", "./stories-v20.js", "./style.css", "./sw.js"];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const url=new URL(event.request.url);
 if(url.origin!==self.location.origin)return;
 const dynamic=url.pathname.endsWith('/')||/\.(html|js|css|webmanifest)$/.test(url.pathname)||/\/assets\/(?:fall-|pad-cloveka-comic-|ladder-|jabbok-|reunion-|rachel-)/.test(url.pathname);
 if(dynamic){event.respondWith(fetch(event.request).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE).then(c=>c.put(event.request,copy));}return response;}).catch(()=>caches.match(event.request)));}
 else {event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE).then(c=>c.put(event.request,copy));}return response;})));}
});
