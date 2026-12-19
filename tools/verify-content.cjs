const vm=require('vm'),fs=require('fs'),assert=require('node:assert/strict'); process.chdir(require('path').resolve(__dirname,'..'));
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script[^>]+src="([^"?]+)/g)].map(m=>m[1]);
const noop=()=>{};function elem(){return {innerHTML:'',textContent:'',value:'',checked:false,hidden:false,disabled:false,dataset:{},style:{setProperty:noop,removeProperty:noop},classList:{add:noop,remove:noop,toggle:noop,contains:()=>false},addEventListener:noop,removeEventListener:noop,setAttribute:noop,removeAttribute:noop,querySelector:()=>elem(),querySelectorAll:()=>[],appendChild:noop,append:noop,prepend:noop,after:noop,replaceChildren:noop,insertAdjacentHTML(pos,s){this.innerHTML=pos==='afterbegin'?s+this.innerHTML:this.innerHTML+s},focus:noop,blur:noop,scrollIntoView:noop,scrollTo:noop,closest:()=>elem(),matches:()=>false,getBoundingClientRect:()=>({width:800,height:600}),getContext:()=>({})}}
const elements=new Map();const get=id=>{if(!elements.has(id))elements.set(id,elem());return elements.get(id)};
const document={getElementById:get,querySelector:s=>get(s),querySelectorAll:()=>[],createElement:elem,addEventListener:noop,removeEventListener:noop,body:elem(),documentElement:elem(),visibilityState:'visible'};
const ctx={console:{...console,warn:noop},AbortController,document,localStorage:{getItem:()=>null,setItem:noop,removeItem:noop},sessionStorage:{getItem:()=>null,setItem:noop},location:{hash:'',protocol:'http:',hostname:'localhost',href:'http://localhost/'},history:{state:null,replaceState:noop,pushState:noop},navigator:{},URL,URLSearchParams,Math,Date,setTimeout:()=>0,clearTimeout:noop,setInterval:()=>0,clearInterval:noop,requestAnimationFrame:noop,addEventListener:noop,removeEventListener:noop,scrollTo:noop,innerWidth:1000,innerHeight:800,matchMedia:()=>({matches:false,addEventListener:noop}),fetch:async()=>({ok:false}),Image:function(){return elem()},MutationObserver:function(){this.observe=noop;this.disconnect=noop},ResizeObserver:function(){this.observe=noop;this.disconnect=noop},alert:noop,confirm:()=>true};ctx.assert=assert;ctx.window=ctx;ctx.self=ctx;vm.createContext(ctx);
for(const file of files){try{vm.runInContext(fs.readFileSync(file,'utf8'),ctx,{filename:file})}catch(e){throw new Error('INIT ERROR '+file+': '+e.stack)}}
const run=(s)=>{try{return vm.runInContext(s,ctx)}catch(e){return String(e)}};

vm.runInContext(`
const verifyUnique=(a,label)=>assert.equal(new Set(a.map(x=>x.id)).size,a.length,label+' duplicate ID');
verifyUnique(stories,'Story');verifyUnique(encyclopediaEntries,'Encyclopedia');verifyUnique(bdHistoryEvents,'Timeline');verifyUnique(atlasEntries(),'Atlas');
assert.equal(bibleBooks.length,66);
for(const s of stories){
 assert(bdBookIdsForStory(s).length,'Book: '+s.id);
 assert(bdEventsForStory(s.id).length,'Timeline: '+s.id);
 assert(bdEntriesForStory(s.id).length,'Encyclopedia: '+s.id);
 assert(Object.values(themeSections).flat().some(r=>r[3].includes(s.id)),'Category: '+s.id);
 assert(s.questions?.length,'Questions: '+s.id);
 for(const q of s.questions){assert(Array.isArray(q.a)&&Number.isInteger(q.correct)&&q.correct>=0&&q.correct<q.a.length,'Answer: '+s.id);}
}
for(const e of encyclopediaEntries){for(const id of e.stories)assert(stories.some(s=>s.id===id),'Entry story: '+id);for(const id of e.atlas)assert(atlasEntries().some(m=>m.id===id),'Entry map: '+id);for(const id of e.related)assert(encyclopediaEntries.some(x=>x.id===id),'Entry relation: '+id);}
for(const e of bdHistoryEvents){if(e.story)assert(stories.some(s=>s.id===e.story),'Timeline story: '+e.story);for(const id of e.people)assert(encyclopediaEntries.some(x=>x.id===id),'Timeline person: '+id);}
assert(bdStoriesForBook(26).some(s=>s.id==='daniel'));assert(bdStoriesForBook(43).some(s=>s.id==='pavel'));assert(bdStoriesForBook(6).some(s=>s.id==='ehud'));assert(bdStoriesForBook(13).some(s=>s.id==='josias'));
assert(bdSearchGroups('Jakob').some(([g,a])=>g==='Příběhy'&&a.some(v=>v[1]==='ladder')));
assert(bdSearchGroups('Daniel').some(([g,a])=>g==='Encyklopedie'&&a.some(v=>v[1]==='daniel')));
bdHistoryState.onlyReady=true;assert.equal(new Set(bdHistoryFiltered().map(e=>e.story)).size,stories.length);bdHistoryState.onlyReady=false;
assert(bdHistoryEventPeople(bdHistoryEvents.find(e=>e.id==='lions')).includes('daniel'));
assert(bdStoryExtras('ladder').includes('history-event'));assert(bdStoryExtras('ladder').includes('book-detail'));assert(bdStoryExtras('ladder').includes('atlas-map'));
assert(bdStoryExtras('family').includes('rod-jakob'));
assert(bdEntryExtras('daniel').includes('history-event'));
assert(bdValidateBackup({format:'biblicka-dobrodruzstvi-progress',version:1,progress:{name:'Test',completed:{ladder:3},starAwards:{},favoriteStories:['ladder']}}).completed.ladder===3);
assert.throws(()=>bdValidateBackup({format:'invalid'}));
assert.throws(()=>bdValidateBackup({format:'biblicka-dobrodruzstvi-progress',version:1,progress:{name:'Test',completed:{ladder:-3}}}));
for(let i=0;i<bibleBooks.length;i++){renderBookDetail(String(i));assert(app.innerHTML.includes(bibleBooks[i].name));}
for(const e of bdHistoryEvents){renderHistoryEvent(e.id);assert(app.innerHTML.includes(e.title));}
console.log('PASS:',stories.length,'stories,',bibleBooks.length,'books,',encyclopediaEntries.length,'entries,',bdHistoryEvents.length,'events,',atlasEntries().length,'maps, links, quizzes, search, backup');
`,ctx);
// Check all primary HTML core references locally.
const html=fs.readFileSync('index.html','utf8');
for(const m of html.matchAll(/(?:src|href)="([^"]+\.(?:js|css))(?:\?[^"]*)?"/g))if(!m[1].startsWith('http'))assert(fs.existsSync(m[1]),m[1]);
const manifest=JSON.parse(fs.readFileSync('offline-manifest.json','utf8'));assert(manifest.files.length>0);assert.equal(new Set(manifest.files.map(x=>x.path)).size,manifest.files.length);
{
 const imageRefs=vm.runInContext(`[...encyclopediaEntries.map(e=>e.art),...bdHistoryEvents.map(e=>e.art),...bdHistoryPeriods.map(e=>e.art),...atlasEntries().map(e=>e.file),...stories.map(e=>e.image?.startsWith('assets/')?e.image.slice(7):e.image)].filter(Boolean).map(s=>s.split('?')[0])`,ctx);
 const known=new Set(manifest.files.map(f=>f.path));if(fs.existsSync('assets'))for(const item of manifest.files)assert(fs.existsSync(item.path),item.path+' missing');const missing=[...new Set(imageRefs)].filter(p=>!known.has('assets/'+p));if(missing.length)throw Error('Missing referenced illustrations: '+missing.join(', '));
}
console.log('PASS: core files and offline manifest');
