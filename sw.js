'use strict';
// V273: the application shell is mandatory, large media is optional and downloaded explicitly.
const CACHE='biblicka-dobrodruzstvi-v296-shell';
const MEDIA='biblicka-dobrodruzstvi-v273-media';
const LEGACY='biblicka-dobrodruzstvi-v272';
const CORE=[
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./offline-manifest.json",
  "./style.css?v=197",
  "./history-timeline.css?v=2",
  "./content-links.css?v=4",
  "./kufr-game.css?v=3",
  "./ebed-adventure.css?v=2",
  "./adventure.js?v=49",
  "./books.js?v=38",
  "./stories-extra.js?v=37",
  "./stories-v20.js?v=37",
  "./comic.js?v=38",
  "./book-descriptions.js?v=37",
  "./extras.js?v=98",
  "./malomocni-adventure.js?v=51",
  "./sekera-adventure.js?v=50",
  "./eutych-adventure.js?v=50",
  "./ehud-adventure.js?v=50",
  "./creation-adventure.js?v=49",
  "./jericho-questions.js?v=40",
  "./jericho-kids.js?v=46",
  "./jericho-bank.js?v=47",
  "./jericho.js?v=50",
  "./book-shelf.js?v=55",
  "./eden-adventure.js?v=49",
  "./eden-memory.js?v=71",
  "./book-extra-games.js?v=72",
  "./royal-adventure.js?v=49",
  "./royal-games.js?v=1",
  "./mini-choices.js?v=1",
  "./mini-fill-questions.js?v=1",
  "./mini-games.js?v=29",
  "./leviticus.js?v=3",
  "./pentateuch-guides.js?v=19",
  "./historical-book-guides.js?v=5",
  "./kings-guides.js?v=3",
  "./chronicles-guides.js?v=2",
  "./exile-guides.js?v=3",
  "./wisdom-guides.js?v=1",
  "./psalms-guide.js?v=1",
  "./proverbs-guide.js?v=1",
  "./ecclesiastes-guide.js?v=1",
  "./song-of-songs-guide.js?v=1",
  "./prophet-guides.js?v=3",
  "./fall-adventure.js?v=50",
  "./ladder-adventure.js?v=49",
  "./jabbok-adventure.js?v=49",
  "./reunion-adventure.js?v=49",
  "./rachel-adventure.js?v=3",
  "./wedding-adventure.js?v=5",
  "./family-adventure.js?v=4",
  "./flight-adventure.js?v=3",
  "./ebed-adventure.js?v=3",
  "./pavel-adventure.js?v=2",
  "./daniel-adventure.js?v=1",
  "./noe-adventure.js?v=2",
  "./kain-adventure.js?v=1",
  "./adam-adventure.js?v=1",
  "./babel-adventure.js?v=2",
  "./abram-adventure.js?v=2",
  "./kufr-cards.js?v=3",
  "./kufr-game.js?v=6",
  "./encyclopedia.js?v=12",
  "./encyclopedia-animals.js?v=4",
  "./encyclopedia-plants.js?v=2",
  "./encyclopedia-genesis-people.js?v=1",
  "./encyclopedia-trees.js?v=6",
  "./history-timeline.js?v=6",
  "./content-links.js?v=4",
  "./offline-panel.js?v=2",
  "./archaeology.js?v=1",
  "./encyclopedia-world.js?v=1",
  "./encyclopedia-ot-people.js?v=3",
  "./encyclopedia-nature.js?v=2",
  "./encyclopedia-learning.js?v=5",
  "./app.js?v=201"
];
const absolute=p=>new URL(p,self.registration.scope);
const canonical=u=>{const x=new URL(u);x.search='';x.hash='';return x.href;};
// Two public paths use the same illustration. Share a fresh cache entry and keep old offline copies as fallback.
const mediaKey=url=>{const key=canonical(url);return key===absolute('assets/creation-cover.webp').href||key===absolute('assets/creation-chapter-6.webp').href?absolute('assets/creation-cover.webp?v=280').href:key;};
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE.map(p=>new Request(absolute(p),{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 // Keep the immediate previous media cache as an offline fallback; never delete unrelated caches.
 const keys=await caches.keys();
 await Promise.all(keys.filter(k=>k.startsWith('biblicka-dobrodruzstvi-')&&k!==CACHE&&k!==MEDIA&&k!==LEGACY).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
let revisionInventory;
async function mediaRevisions(){
 if(!revisionInventory) revisionInventory=(async()=>{const c=await caches.open(CACHE);const r=await c.match(absolute('offline-manifest.json').href);if(!r)throw Error('Missing offline inventory');const m=await r.json();return new Map(m.files.map(x=>[canonical(absolute(x.path).href),x.revision]));})().catch(e=>{revisionInventory=null;throw e;});
 return revisionInventory;
}
async function revisionKey(url){
 const key=canonical(url), rev=(await mediaRevisions()).get(canonical(url));
 if(!rev)return mediaKey(url);
 const u=new URL(key);u.searchParams.set('bdrev',rev);return u.href;
}
async function previousMedia(c,url){
 const path=canonical(url);
 const keys=await c.keys();
 const previous=keys.reverse().find(k=>canonical(k.url)===path);
 return previous?c.match(previous):undefined;
}
async function mediaResponse(request){
 const c=await caches.open(MEDIA),key=await revisionKey(request.url).catch(()=>mediaKey(request.url)),revised=key!==canonical(request.url);
 // Versioned images are revalidated online; downloaded media is available without its query string.
 if(revised||!new URL(request.url).search){const hit=await c.match(key);if(hit)return hit;}
 try{const response=await fetch(revised?key:request);if(response.ok)await c.put(key,response.clone()).catch(()=>{});else{const hit=await c.match(key)||await c.match(mediaKey(request.url))||await c.match(canonical(request.url))||await previousMedia(c,request.url);if(hit)return hit;}return response;}
 catch(err){const hit=await c.match(key)||await c.match(mediaKey(request.url))||await c.match(canonical(request.url))||await previousMedia(c,request.url)||await caches.match(request,{cacheName:LEGACY})||await caches.match(key,{cacheName:LEGACY,ignoreSearch:true});if(hit)return hit;return Response.error();}
}
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const u=new URL(event.request.url),scope=absolute('./');
 if(u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname)||/\/nahled-[a-z0-9]+(?:\/|$)/.test(u.pathname))return;
 // Keep the displayed estimate and the download on the same installed inventory.
 if(u.pathname===absolute('offline-manifest.json').pathname){event.respondWith((async()=>{const c=await caches.open(CACHE);return await c.match(absolute('offline-manifest.json').href)||fetch(event.request);})());return;}
 if(/\/(?:assets|questions)\//.test(u.pathname)||/\/icon[-.]/.test(u.pathname)){event.respondWith(mediaResponse(event.request));return;}
 if(event.request.mode==='navigate'||/\.(html|js|css|webmanifest|json)$/.test(u.pathname)||u.pathname.endsWith('/')){
  event.respondWith((async()=>{const c=await caches.open(CACHE);try{const r=await fetch(event.request);if(r.ok)await c.put(event.request,r.clone()).catch(()=>{});return r;}catch(e){const hit=await c.match(event.request);if(hit)return hit;if(event.request.mode==='navigate'&&(u.pathname===scope.pathname||u.pathname===absolute('index.html').pathname))return await c.match(absolute('index.html').href)||Response.error();return Response.error();}})());
 }
});
let activeJob=null;
self.addEventListener('message',event=>{
 const d=event.data||{},port=event.ports?.[0];if(!port)return;
 if(d.type==='BD_OFFLINE_STATUS'){event.waitUntil((async()=>{const c=await caches.open(MEDIA),keys=await c.keys();port.postMessage({type:'status',cached:keys.length});})());return;}
 if(d.type==='BD_OFFLINE_CANCEL'){if(activeJob)activeJob.abort();port.postMessage({type:'cancelled'});return;}
 if(d.type!=='BD_OFFLINE_DOWNLOAD')return;
 if(activeJob){port.postMessage({type:'error',message:'Stahování již probíhá.'});return;}
 const controller=new AbortController();activeJob=controller;
 event.waitUntil((async()=>{try{
 const manifest=await (await (await caches.open(CACHE)).match(absolute('offline-manifest.json').href)).json();
 const group=d.group||'all';const items=manifest.files.filter(x=>group==='all'||group===x.group||x.also?.includes(group));
 const c=await caches.open(MEDIA);let done=0,bytes=0,failed=[],cached=0;
 const queue=items.slice();
 async function work(){while(queue.length&&!controller.signal.aborted){const item=queue.shift(),u=absolute(item.path);if(u.origin!==self.location.origin||!u.pathname.startsWith(absolute('./').pathname))continue;
 try{const key=await revisionKey(u.href);const hit=await c.match(key);if(hit){cached++;}else{const r=await fetch(key,{signal:controller.signal,cache:'no-cache'});if(!r.ok)throw Error(String(r.status));const blob=await r.clone().blob();await c.put(key,r);bytes+=blob.size;}}catch(e){if(!controller.signal.aborted)failed.push(item.path);}finally{done++;port.postMessage({type:'progress',done,total:items.length,bytes,failed:failed.length,cached});}}}
 await Promise.all(Array.from({length:3},work));port.postMessage({type:'complete',done,total:items.length,bytes,failed,cached,cancelled:controller.signal.aborted});
 }catch(e){port.postMessage({type:'error',message:controller.signal.aborted?'Stahování zastaveno.':String(e.message||e)});}finally{activeJob=null;}})());
});
