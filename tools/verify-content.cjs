const vm=require('vm'),fs=require('fs'),assert=require('node:assert/strict'); process.chdir(require('path').resolve(__dirname,'..'));
const ctx=require('./load-content.cjs')();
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
assert.equal(bdPlannedGames.length,15);
assert.equal(new Set(bdPlannedGames.map(g=>g[0])).size,bdPlannedGames.length);
const plannedHtml=bdPlannedGamesHtml();assert.equal((plannedHtml.match(/<article class="bd-planned-card"/g)||[]).length,15);
assert(!plannedHtml.includes('data-page=')&&!plannedHtml.includes('data-mini-start=')&&!plannedHtml.includes('data-extra-game='));
// Exercise the catalog filters with lightweight DOM fixtures.
const gameCards=[{dataset:{gamePlayers:'solo',gameKind:'image',gameSearch:'obrazkove puzzle'},hidden:false}];
const draftCards=bdPlannedGames.map(([id,emoji,title,desc,players,kind])=>({dataset:{gamePlayers:players,gameKind:kind,gameSearch:gameSearchText(title+' '+desc)},hidden:false}));
const gameFilterFields=['bd-game-players','bd-game-kind','bd-game-search'].map(id=>document.getElementById(id));
const draftSection=document.getElementById('bd-planned-games');
const listeners=[];
for(const field of gameFilterFields)field.addEventListener=(event,callback)=>listeners.push(callback);
app.querySelectorAll=()=>gameCards;
draftSection.querySelectorAll=()=>draftCards;
renderExpandedPlayHub();
assert(app.innerHTML.includes('15 her'));
assert(app.innerHTML.includes('Připravujeme další hry'));
gameFilterFields[0].value='all';gameFilterFields[1].value='all';gameFilterFields[2].value='botanik';listeners[0]();
assert(gameCards[0].hidden);assert.equal(draftCards.filter(c=>!c.hidden).length,1);assert(draftSection.open);
gameFilterFields[2].value='';gameFilterFields[0].value='team';listeners[0]();
assert.equal(draftCards.filter(c=>!c.hidden).length,3);
gameFilterFields[2].value='nonexistent';listeners[0]();assert(draftSection.hidden);

assert.equal(bdArchItems.length,30);
assert.equal(new Set(bdArchItems.map(a=>a.id)).size,30);
for(const a of bdArchItems)assert(encyclopediaEntries.some(e=>e.id===a.enc));
for(const level of Object.keys(bdArchLevels)){
 bdArchStart(level);assert.equal(bdArchRound.questions.length,10);
 assert.equal(new Set(bdArchRound.questions.map(q=>q.a.id)).size,10);
 for(const q of bdArchRound.questions){assert(q.options.includes(q.correct));assert.equal(new Set(q.options).size,q.options.length);assert.equal(q.options.length,bdArchLevels[level][3]);}
 while(bdArchView==='game'){const q=bdArchRound.questions[bdArchRound.index];bdArchAnswer(q.options.indexOf(q.correct));bdArchAnswer(q.options.indexOf(q.correct));bdArchNext();}
 assert.equal(bdArchRound.score,10);assert.equal(state.playBest['archaeology-'+level],10);
}
bdArchView='museum';renderArchaeology();assert(app.innerHTML.includes('Moje muzeum'));assert.equal(bdArchItems.filter(bdArchFound).length,30);assert.equal(Object.keys(state.starAwards).filter(k=>k.startsWith('archaeology:')).length,30);bdArchStart('easy');let testWrong=bdArchRound.questions[0];bdArchAnswer(testWrong.options.findIndex(x=>x!==testWrong.correct));assert.equal(bdArchRound.score,0);bdArchNext();assert.equal(bdArchRound.index,1);
assert.equal(encWorldRows.length,24);
assert.equal(encWorldRows.filter(r=>r[1]==='places').length,16);
assert.equal(encWorldRows.filter(r=>r[1]==='life').length,8);
for(const [id,category,group] of encWorldRows){
 const e=encyclopediaEntries.find(x=>x.id===id);
 assert(e&&e.category===category&&e.illustratedGroup===group&&e.art&&e.sources.length===2);
 assert(encIllustratedCatalogues[category].groups.some(g=>g[0]===group));
 assert(encFiltered(e.name).some(x=>x.id===id));
 assert(bdBooksForEntry(e).length);
 for(const otherId of e.related)assert(encyclopediaEntries.find(x=>x.id===otherId).related.includes(id));
 renderEncyclopediaEntry(id);assert(app.innerHTML.includes(e.name)&&app.innerHTML.includes('bible.com')&&app.innerHTML.includes(e.art), id+' '+app.innerHTML.slice(0,200));
}
assert(bdAtlasExtras('genesis').includes('data-id="ur"'));
assert(bdBookExtras(0).includes('data-id="ur"'));
assert(encFiltered('Kafarnaum').some(e=>e.id==='kafarnaum'));
assert(encFiltered('hrncir').some(e=>e.id==='hrncirstvi'));
assert.equal(encLaterPeopleRows.length,65);
assert.equal(Object.keys(encLaterPeoplePortraits).length,65);
assert.equal(Object.values(encLaterPeoplePortraits).filter(p=>p.kind==='existing-art').length,12);
for(const [id,,group] of encLaterPeopleRows){
 const e=encyclopediaEntries.find(x=>x.id===id);
 assert(e&&e.category==='people'&&e.illustratedGroup===group&&e.art===e.portraitSource.file&&e.sources.length>=2,id);
 assert(encIllustratedCatalogues.people.groups.some(g=>g[0]===group));
 assert(encFiltered(e.name).some(x=>x.id===id));
 assert(bdBooksForEntry(e).length);
 assert(encPersonThumb(e).includes(e.art));
 for(const otherId of e.related)assert(encyclopediaEntries.find(x=>x.id===otherId).related.includes(id));
 renderEncyclopediaEntry(id);assert(app.innerHTML.includes(e.name)&&app.innerHTML.includes(e.art)&&app.innerHTML.includes('bible.com'));
}
assert(bdBookExtras(bdHistoryBookCodes.indexOf('RUT')).includes('encyclopedia-people/rut.webp'));
assert(encStoryPanel('mefiboset').includes('encyclopedia-people/david.webp'));
assert(encStoryPanel('ehud').includes('encyclopedia-people/eglon.webp'));
assert(bdHistoryEventPeople(bdHistoryEvents.find(e=>e.id==='spies')).includes('kaleb'));
renderHistoryEvent('goliath');assert(app.innerHTML.includes('encyclopedia-people/golias.webp'));assert(app.innerHTML.includes('memory-08.webp'));
renderHistoryEvent('moses-birth');assert(app.innerHTML.includes('memory-11.webp'));
assert(bdBookExtras(bdHistoryBookCodes.indexOf('1SA')).includes('memory-08.webp'));
assert(encFiltered('Ciba').some(e=>e.id==='siba'));
assert(encFiltered('Hana').some(e=>e.id==='anna-samuel'));
for(const tree of encTrees){
 for(const branch of tree.branches){
  const summary=encTreeSummary(branch.roots);
  for(const person of encTreePeople(branch.roots)){
   assert(summary.includes(escapeHtml(person.name)),tree.id+' missing '+person.name);
   if(person.id)assert(encyclopediaEntries.some(e=>e.id===person.id&&e.category==='people'),person.id);
  }
 }
}
assert(encTreeLinks('jochebed').includes('rod-mojzis'));
assert(encTreeLinks('mefiboset').includes('rod-saul'));
assert(encTreeLinks('laban').includes('rod-rebeka'));
assert(encTreeSummary(encKinTree('rod-rut').branches[0].roots).includes('Orpa'));
assert(encTreeWholeFamily(encKinTree('rod-jakob').branches).includes('encyclopedia-people/rachel.webp'));
console.log('PASS:',stories.length,'stories,',bibleBooks.length,'books,',encyclopediaEntries.length,'entries,',bdHistoryEvents.length,'events,',atlasEntries().length,'maps, links, quizzes, search, backup');
`,ctx);
// Check all primary HTML core references locally.
const html=fs.readFileSync('index.html','utf8');
for(const m of html.matchAll(/(?:src|href)="([^"]+\.(?:js|css))(?:\?[^"]*)?"/g))if(!m[1].startsWith('http'))assert(fs.existsSync(m[1]),m[1]);
const manifest=JSON.parse(fs.readFileSync('offline-manifest.json','utf8'));assert(manifest.files.length>0);assert.equal(new Set(manifest.files.map(x=>x.path)).size,manifest.files.length);
{
 const imageRefs=vm.runInContext(`[...encyclopediaEntries.map(e=>e.art),...bdHistoryEvents.map(e=>e.art),...bdHistoryPeriods.map(e=>e.art),...atlasEntries().map(e=>e.file),...stories.map(e=>e.image?.startsWith('assets/')?e.image.slice(7):e.image)].filter(Boolean).map(s=>s.split('?')[0])`,ctx);
 const known=new Set(manifest.files.map(f=>f.path));for(const id of vm.runInContext('bdPlannedGames.map(g=>g[0])',ctx))assert(known.has('assets/planned-game-'+id+'.webp'),'Planned game artwork missing: '+id);if(fs.existsSync('assets/tile-games.webp'))for(const item of manifest.files)assert(fs.existsSync(item.path),item.path+' missing');const missing=[...new Set(imageRefs)].filter(p=>!known.has('assets/'+p));if(missing.length)throw Error('Missing referenced illustrations: '+missing.join(', '));
}
const encyclopediaPack=new Set(manifest.files.filter(f=>f.group==='encyclopedia'||f.also?.includes('encyclopedia')).map(f=>f.path));
const encyclopediaRefs=vm.runInContext("encyclopediaEntries.flatMap(e=>[e.art,...Object.values(e.portraitSource?.ageVariants||{})]).filter(Boolean).map(s=>'assets/'+s.split('?')[0])",ctx);
for(const p of encyclopediaRefs)assert(encyclopediaPack.has(p),p+' missing from standalone Encyclopedia offline package');
for(const [p,original] of [['assets/noe-chapter-2.webp','stories'],['assets/daniel-chapter-3.webp','stories'],['assets/ladder-map.webp','atlas']]){
 assert.equal(manifest.files.find(f=>f.path===p)?.group,original,p+' lost original package');
}
console.log('PASS: core files and offline manifest, including standalone Encyclopedia illustrations');
vm.runInContext(`
for(const id of ['rod-mojzis','rod-rut','rod-saul']){
 for(const b of encKinTree(id).branches)for(const p of encTreePeople(b.roots)){
  const e=encyclopediaEntries.find(x=>x.id===p.id);
  assert(e?.art&&e.category==='people',p.name);
  assert(encTreeLinks(p.id).includes(id));
 }
}
assert(!encTreeLinks('eleazar-aron').includes('rod-jezis'));
assert(encTreeLinks('obed').includes('rod-jezis'));
`,ctx);
vm.runInContext(`
for(const [id,name,cat,group] of encNatureRows){
 const e=encyclopediaEntries.find(x=>x.id===id);
 assert(encFiltered(name).includes(e)&&bdBooksForEntry(e).length,id);
 if(cat!=='objects')assert(encIllustratedCatalogues[cat].groups.some(g=>g[0]===group));
 for(const k of e.related)assert(encyclopediaEntries.find(x=>x.id===k).related.includes(id));
 renderEncyclopediaEntry(id);assert(app.innerHTML.includes(e.art)&&app.innerHTML.includes('bible.com')&&!app.innerHTML.includes('undefined'),id);
}
`,ctx);
vm.runInContext(`
for(const [id] of encLearningRows){
 const e=encyclopediaEntries.find(x=>x.id===id);
 assert(bdBooksForEntry(e).length&&e.art&&e.sources.length>=2,id);
 renderEncyclopediaEntry(id);assert.equal((app.innerHTML.match(/data-enc-answer=/g)||[]).length,3,id);
 assert(!app.innerHTML.includes('undefined'),id);
}
assert(encConvert('loket',300).includes('135 m'));
assert(encConvert('sekel',400).includes('4,4 kg'));
`,ctx);
vm.runInContext(`
assert.equal(encSounds.length,13);
assert(encConvert("stadion",15).replace(/[^0-9]/g,"")==="2775");assert(encConvert("hin",2).includes("7 l"));assert(encConvert("bat",2).includes("44 l"));assert(encConvert("pid",2).includes("44 cm"));assert(encClips.harfa.length>50000);
assert.equal(encAudioPanel({id:'loket'}),'');
const fingerprints=new Set();
for(const id of encSounds){
 renderEncyclopediaEntry(id);
 assert(app.innerHTML.includes('data-enc-sound="'+id+'"'),id);
 assert(encClips[id].startsWith('SUQz')&&encClips[id].length>20000,id);
 fingerprints.add(encClips[id]);
}
assert.equal(fingerprints.size,encSounds.length);
`,ctx);

// Regression checks for V288+ offline revisions and encyclopedia references.
const crypto=require('node:crypto');
assert.equal(manifest.version,2);
for(const item of manifest.files){
 assert(/^[a-f0-9]{40}$/.test(item.revision),item.path+' missing revision');
 const data=fs.readFileSync(item.path);
 assert.equal(item.revision,crypto.createHash('sha1').update('blob '+data.length+String.fromCharCode(0)).update(data).digest('hex'),item.path+' stale revision');
}
const worker=fs.readFileSync('sw.js','utf8');
for(const [,src] of html.matchAll(/<script[^>]+src="([^"]+)"/g))assert(worker.includes(JSON.stringify('./'+src)),src+' missing from PWA shell');
vm.runInContext(`
const validRef = ref => typeof ref==='string' && /^[1-3]?[A-Z]{2,3}[.][1-9][0-9]*(?:[.][1-9][0-9]*(?:-[1-9][0-9]*)?)?$/.test(ref) && bdHistoryBookCodes.includes(ref.split('.')[0]);
for(const e of encyclopediaEntries){
 if(e.tree)continue;
 assert(validRef(e.chapter),e.id+' invalid chapter '+e.chapter);
 for(const [,ref] of e.sources||[])assert(validRef(ref),e.id+' invalid source '+ref);
 for(const id of e.atlas)assert(bdAtlasExtras(id).includes('data-id="'+e.id+'"'),e.id+' missing atlas backlink '+id);
}
`,ctx);
console.log('PASS: offline revisions, shell versions and encyclopedia references');
vm.runInContext(`
for(const [code,n] of [['ISA',66],['JER',52],['LAM',5],['EZK',48],['DAN',12],['HOS',14],['JOL',4],['AMO',9],['OBA',1],['JON',4]]){
 const i=bdHistoryBookCodes.indexOf(code), b=bibleBooks[i], g=detailedBookGuide(b.name);
 assert.equal(g.code,code);
 renderBookDetail(i);
 const html=app.innerHTML;
 assert(!html.includes('undefined'));
 const chapters=g.chapters.flatMap(x=>x[1]);
 assert.equal(chapters.length,n);
 assert.equal((html.match(/class="genesis-chapter-row"/g)||[]).length,n);
 chapters.forEach(([title,summary,question],j)=>{
  assert(title&&summary&&question.endsWith('?'));
  assert(html.includes('https://www.bible.com/cs/bible/15/'+code+'.'+(j+1)+'.B21"'));
 });
 assert(html.includes('proroci-a-kralove.pdf#page='));
 if(code==='DAN'){
  assert(html.includes('data-id="daniel"')&&html.includes('book-daniel-statue.webp'));
  assert.equal((html.match(/data-dan-pin=/g)||[]).length,12);
  for(let j=0;j<6;j++)assert(danielKey(j).includes('DAN.7.'));
  assert(html.includes('data-art-zoom="statue"'));
 }
 if(code==='OBA')assert(html.includes('1 kapitola s odkazy')&&!html.includes('(1–1)'));
 if(code==='JER')assert(html.includes('data-id="ebed-melech"'));
}
`,ctx);
console.log('PASS: Isaiah through Jonah – 215 chapters');

vm.runInContext(`
for(let i=0;i<bibleBooks.length;i++){
 renderBookDetail(i);
 const html=app.innerHTML;
 assert(!/data-enc-answer|data-dan-a=|Vyzkoušej se/.test(html),bibleBooks[i].name);
 assert(html.includes('data-art-zoom="cover"')&&html.includes('data-src="assets/'+bookArtFile(bibleBooks[i])+'"'));
}
`,ctx);
