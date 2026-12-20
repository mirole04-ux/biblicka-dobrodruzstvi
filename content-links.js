'use strict';
// V273: one relationship layer over the existing story, timeline, book and atlas data.
function bdNorm(value){return String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();}
function bdStoryPage(id){return id==='elisa'?'elisha':'story';}
function bdEventsForStory(id){return typeof bdHistoryEvents==='undefined'?[]:bdHistoryEvents.filter(e=>e.story===id);}
function bdBookIdsForStory(s){
 const ref=bdNorm(s.ref), names=bibleBooks.map((b,i)=>[i,bdNorm(b.name)]);
 const ids=names.filter(([i,n])=>ref.includes(n+' ')||(n==='skutky apostolu'&&/\bskutky\s+\d/.test(ref))).map(([i])=>i);
 for(const e of bdEventsForStory(s.id)){const i=bdHistoryBookIndex(e);if(i>=0)ids.push(i);}
 return [...new Set(ids)];
}
function bdStorySort(a,b){const events=typeof bdHistoryEvents==='undefined'?[]:bdHistoryEvents;const rank=s=>{const i=events.findIndex(e=>e.story===s.id);return i<0?Number.MAX_SAFE_INTEGER:i;};return rank(a)-rank(b)||a.name.localeCompare(b.name,'cs');}
function bdStoriesForBook(i){return stories.filter(s=>bdBookIdsForStory(s).includes(Number(i))).sort(bdStorySort);}
function bdEntriesForStory(id){return encyclopediaEntries.filter(e=>e.stories.includes(id));}
function bdBooksForEntry(e){const ids=new Set();const i=bdHistoryBookCodes.indexOf(String(e.chapter||'').split('.')[0]);if(i>=0)ids.add(i);for(const [,ref] of e.sources||[]){const j=bdHistoryBookCodes.indexOf(String(ref).split('.')[0]);if(j>=0)ids.add(j);}for(const s of stories.filter(s=>e.stories.includes(s.id)))for(const i of bdBookIdsForStory(s))ids.add(i);return [...ids];}
function bdLink(page,id,label,desc=''){return '<button type="button" class="bd-link-card" data-page="'+escapeHtml(page)+'"'+(id==null?'':' data-id="'+escapeHtml(id)+'"')+'><strong>'+escapeHtml(label)+'</strong>'+(desc?'<small>'+escapeHtml(desc)+'</small>':'')+'<span aria-hidden="true">›</span></button>';}
function bdSection(title,links,extra=''){return links.length||extra?'<section class="detail-box bd-related"><h2>'+escapeHtml(title)+'</h2><div class="bd-link-grid">'+links.join('')+'</div>'+extra+'</section>':'';}
function bdBookExtras(i){
 const b=bibleBooks[i];if(!b)return '';
 const mapped=atlasEntries().filter(m=>m.index===i), related=bdStoriesForBook(i);
 const events=bdHistoryEvents.filter(e=>bdHistoryBookIndex(e)===i);
 // Existing chapter guides sometimes already contain story links, so only add missing links.
 const shown=new Set([...app.querySelectorAll('[data-page="story"],[data-page="elisha"]')].map(e=>e.dataset.id));
 const links=related.filter(s=>!shown.has(s.id)).map(s=>bdLink(bdStoryPage(s.id),s.id,'📖 '+s.name,s.ref));
 const others=[...mapped.map(m=>bdLink('atlas-map',m.id,'🗺️ '+m.title)),...events.map(e=>bdLink('history-event',e.id,'⏳ '+e.title,e.ref))];

 const people=encyclopediaEntries.filter(e=>e.category==='people'&&bdBooksForEntry(e).includes(i));
 const ppl=people.map(e=>{const thumb=encPersonThumb(e,e.id==='david'&&bdHistoryBookCodes[i]==='1SA'?'young':undefined);return thumb?'<button type="button" class="bd-link-card bd-person-link" data-page="encyclopedia-entry" data-id="'+escapeHtml(e.id)+'">'+thumb+'<strong>'+escapeHtml(e.name)+'</strong><span aria-hidden="true">›</span></button>':bdLink('encyclopedia-entry',e.id,'👤 '+e.name);});
 const world=encyclopediaEntries.filter(e=>['places','life'].includes(e.category)&&(bdBooksForEntry(e).includes(i)||e.sources?.some(([,ref])=>String(ref).split('.')[0]===bdHistoryBookCodes[i]))).map(e=>bdLink('encyclopedia-entry',e.id,encCategoryInfo(e.category)[1]+' '+e.name));
 return bdSection('Dobrodružství z této knihy',links)+bdSection('Mapy a biblické dějiny',others)+bdSection('Biblické postavy',ppl)+bdSection('Místa a každodenní život',world)+(app.querySelector('a[href*="bible.com"]')?'':'<p class="bd-source"><a class="btn alt" target="_blank" rel="noopener noreferrer" href="https://www.bible.com/cs/bible/15/'+bdHistoryBookCodes[i]+'.1.BIBLE21">📖 Otevřít '+escapeHtml(b.name)+' v Bibli21 ↗</a></p>');
}
function bdStoryExtras(id){
 const s=stories.find(x=>x.id===id);if(!s)return '';
 const entries=bdEntriesForStory(id), people=entries.filter(e=>e.category==='people').map(e=>e.id);
 const trees=typeof encTrees==='undefined'?[]:encTrees.filter(t=>t.branches.some(b=>encTreePeople(b.roots).some(p=>people.includes(p.id))));
 const relatedTrees=trees.map(t=>encyclopediaEntries.find(e=>e.tree===t||e.id===t.id||e.id==='rod-'+t.id)).filter(Boolean);
 const links=[...bdBookIdsForStory(s).map(i=>bdLink('book-detail',i,'📚 '+bibleBooks[i].name)),...atlasEntries().filter(m=>m.id===id).map(m=>bdLink('atlas-map',m.id,'🗺️ '+m.title)),...bdEventsForStory(id).map(e=>bdLink('history-event',e.id,'⏳ '+e.title)),...relatedTrees.map(e=>bdLink('encyclopedia-entry',e.id,'🌳 '+e.name))];
 const favorite=(state.favoriteStories||[]).includes(id);
 return bdSection('Objevuj souvislosti',links,'<div class="bd-actions"><button type="button" class="btn alt" data-bd-favorite="'+escapeHtml(id)+'" aria-pressed="'+favorite+'">'+(favorite?'★ V oblíbených':'☆ Přidat do oblíbených')+'</button><button type="button" class="btn alt" data-bd-games>🎲 Hry k příběhu</button></div>');
}
function bdEntryExtras(id){const e=encyclopediaEntries.find(x=>x.id===id);if(!e)return '';const events=bdHistoryEvents.filter(x=>x.people.includes(id)||e.stories.includes(x.story));return bdSection('Knihy a časová osa',[...bdBooksForEntry(e).map(i=>bdLink('book-detail',i,'📚 '+bibleBooks[i].name)),...events.map(x=>bdLink('history-event',x.id,'⏳ '+x.title,x.ref))]);}
function bdAtlasExtras(id){const m=atlasEntries().find(m=>m.id===id);if(!m)return '';let events=bdHistoryEvents.filter(e=>m.kind==='story'?e.story===id:bdHistoryBookIndex(e)===m.index);const entries=encyclopediaEntries.filter(e=>['places','life'].includes(e.category)&&e.atlas.includes(id));return bdSection('Související události',events.map(e=>bdLink('history-event',e.id,'⏳ '+e.title,e.ref)))+bdSection('Objev místa a život v biblické době',entries.map(e=>bdLink('encyclopedia-entry',e.id,encCategoryInfo(e.category)[1]+' '+e.name)));}
function bdRecentStory(){const s=stories.find(s=>s.id===state.lastStoryId);return s||stories.find(s=>state.chapterBookmarks?.[s.id]!==undefined&&state.completed?.[s.id]===undefined);}
function bdContinueCard(){const s=bdRecentStory();if(!s)return '';return '<section class="bd-continue"><button type="button" class="bd-link-card" data-page="'+bdStoryPage(s.id)+'" data-id="'+escapeHtml(s.id)+'"><strong>▶ Pokračovat: '+escapeHtml(s.name)+'</strong><small>'+escapeHtml(s.ref)+'</small><span aria-hidden="true">›</span></button></section>';}
function bdProgressPanel(){
 const read=stories.filter(s=>state.adventureProgress?.[s.id]?.read).length, comics=stories.filter(s=>state.adventureProgress?.[s.id]?.comic).length;
 const fav=stories.filter(s=>(state.favoriteStories||[]).includes(s.id));
 const periods=bdHistoryPeriods.map(p=>{const ss=stories.filter(s=>bdEventsForStory(s.id).some(e=>e.period===p.id));return {p,ss,done:ss.filter(s=>state.completed?.[s.id]!==undefined).length};}).filter(x=>x.ss.length);
 return bdContinueCard()+bdSection('Oblíbené příběhy',fav.map(s=>bdLink(bdStoryPage(s.id),s.id,'★ '+s.name)),fav.length?'':'<p class="muted">Přidej si oblíbené příběhy pomocí hvězdičky u příběhu.</p>')+
 '<section class="detail-box bd-related"><h2>Moje objevy</h2><div class="bd-link-grid"><p>📖 Přečtené příběhy: <strong>'+read+'</strong></p><p>💬 Prohlédnuté komiksy: <strong>'+comics+'</strong></p></div><div class="bd-actions">'+bdLink('verses',null,'📜 Pokladnice veršů')+bdLink('play-category','records','🏆 Moje rekordy')+'</div><h3>Postup biblickými dějinami</h3>'+periods.map(({p,ss,done})=>'<div class="bd-progress-row"><button type="button" data-page="history-timeline" data-id="'+p.id+'" class="btn ghost">'+escapeHtml(p.title)+'</button><progress value="'+done+'" max="'+ss.length+'" aria-label="'+escapeHtml(p.title)+'"></progress><span>'+done+' / '+ss.length+'</span></div>').join('')+'</section>'+
 '<section class="detail-box bd-related"><h2>Záloha postupu</h2><p>Ulož si postup do souboru, který můžeš přenést i na jiné zařízení.</p><div class="bd-actions"><button type="button" class="btn alt" data-bd-export>Stáhnout zálohu</button><button type="button" class="btn alt" data-bd-import>Obnovit ze zálohy</button><input type="file" id="bd-import-file" accept=".json,application/json" hidden></div><p id="bd-backup-status" role="status"></p></section>';
}
function bdSearchGroups(query){
 const words=bdNorm(query).split(/\s+/).filter(Boolean);if(!words.length)return [];
 const match=x=>words.every(w=>bdNorm(x).includes(w));
 const groups=[
 ['Příběhy',stories.filter(s=>match([s.name,s.ref,(storyTags[s.id]||[]).join(' '),bdEntriesForStory(s.id).map(e=>e.name).join(' ')].join(' '))).sort(bdStorySort).map(s=>[bdStoryPage(s.id),s.id,s.name,s.ref])],
 ['Knihy Bible',bibleBooks.map((b,i)=>({b,i})).filter(({b})=>match(b.name+' '+b.summary)).map(({b,i})=>['book-detail',i,b.name,b.group])],
 ['Encyklopedie',encyclopediaEntries.filter(e=>match([e.name,e.aliases,e.short,e.ref].join(' '))).map(e=>['encyclopedia-entry',e.id,e.name,e.ref])],
 ['Mapy',atlasEntries().filter(m=>match(m.title+' '+m.book+' '+(stories.find(s=>s.id===m.id)?.name||''))).map(m=>['atlas-map',m.id,m.title,m.book])],
 ['Časová osa',bdHistoryEvents.filter(e=>match([e.title,e.ref,e.description,e.people.join(' ')].join(' '))).map(e=>['history-event',e.id,e.title,e.ref])]];
 return groups.filter(([,a])=>a.length);
}
let bdSearchQuery='';
function bdRenderSearch(){
 app.innerHTML='<section class="detail-box bd-related"><h1>Hledat v celé Bibli</h1><label for="bd-search">Příběh, jméno, místo nebo biblický odkaz</label><input id="bd-search" type="search" autocomplete="off" placeholder="Např. Jákob, Daniel, Genesis 28" value="'+escapeHtml(bdSearchQuery)+'"><p><button class="btn alt" data-page="library" data-story-search="all">Procházet všechny příběhy</button></p><div id="bd-search-results" aria-live="polite"></div></section>';
 const input=app.querySelector('#bd-search'),result=app.querySelector('#bd-search-results');
 const update=()=>{bdSearchQuery=input.value;const groups=bdSearchGroups(bdSearchQuery);result.innerHTML=groups.length?groups.map(([label,rows])=>'<section class="bd-search-group"><h2>'+label+' ('+rows.length+')</h2><div class="bd-link-grid">'+rows.map(([p,i,t,d])=>bdLink(p,i,t,d)).join('')+'</div></section>').join(''):'<p class="muted">'+(bdSearchQuery.trim()?'Nic jsme nenašli. Zkus jiné slovo.':'Napiš, co chceš najít.')+'</p>';};input.addEventListener('input',update);update();
}
function bdDecorateScreen(){
 if(BIBLE_TRIAL_ONLY)return;
 const page=current.page,id=current.id;
 if(page==='global-search')return;
 let html='';
 if(page==='book-detail')html=bdBookExtras(Number(id));
 if(page==='encyclopedia-entry')html=bdEntryExtras(id);
 if(page==='atlas-map')html=bdAtlasExtras(id);
 if(page==='home')html=bdContinueCard();
 if(page==='profile')html=bdProgressPanel()+(typeof bdOfflineHtml==='function'?bdOfflineHtml():'');
 if(!html||app.querySelector('[data-bd-screen-extra]'))return;
 const section=document.createElement('div');section.dataset.bdScreenExtra='';section.innerHTML=html;
 if(page==='home')app.prepend(section);else app.append(section);
 if(page==='profile'&&typeof bdOfflineSetup==='function')bdOfflineSetup();
}
function bdDecorateStory(id){
 if(!id||BIBLE_TRIAL_ONLY||app.querySelector('[data-bd-story-extra]'))return;
 const section=document.createElement('div');section.dataset.bdStoryExtra='';section.innerHTML=bdStoryExtras(id);app.append(section);
}
function bdValidateBackup(raw){
 if(!raw||raw.format!=='biblicka-dobrodruzstvi-progress'||raw.version!==1||!raw.progress||typeof raw.progress!=='object'||Array.isArray(raw.progress))throw Error('Toto není platná záloha aplikace.');
 const allowed=new Set('adventureProgress bookClassifyHistory bookGames bookJourneyProgress bookLastOrderLevel bookNeighborHistory bookPairSize bookRandomHistory bookShelfHistory builderProgress builderRecords chapterBookmarks completed miniDecisionProgress miniNextRound name playBest questionHistory readingProgress readingRate rewardsMigratedV15 seekTimeRecords starAwards favoriteStories lastStoryId'.split(' '));
 const clean=(v,depth=0)=>{if(depth>12)throw Error('Příliš složitá záloha.');if(v===null||typeof v==='boolean'||typeof v==='string'||typeof v==='number'&&Number.isFinite(v))return v;if(Array.isArray(v))return v.map(x=>clean(x,depth+1));if(v&&typeof v==='object')return Object.fromEntries(Object.entries(v).filter(([k])=>!['__proto__','constructor','prototype'].includes(k)).map(([k,x])=>[k,clean(x,depth+1)]));throw Error('Neplatná data.');};
 const p=Object.fromEntries(Object.entries(raw.progress).filter(([k])=>allowed.has(k)).map(([k,v])=>[k,clean(v)]));
 for(const k of ['completed','starAwards','bookGames','chapterBookmarks','adventureProgress','readingProgress','questionHistory'])if(p[k]!=null&&(typeof p[k]!=='object'||Array.isArray(p[k])))throw Error('Neplatný postup.');
 if(typeof p.name!=='string'||!p.completed||Object.values(p.completed).some(n=>typeof n!=='number'||n<0)||p.favoriteStories&&!Array.isArray(p.favoriteStories))throw Error('Záloha nemá platný profil.');
 return {...p,bookGames:p.bookGames||{},starAwards:p.starAwards||{},questionHistory:p.questionHistory||{}};
}
document.addEventListener('click',e=>{
 const b=e.target.closest?.('[data-bd-favorite],[data-bd-export],[data-bd-import],[data-bd-games]');if(!b||typeof state==='undefined')return;
 if(b.hasAttribute('data-bd-games')){const target=app.querySelector('.story-unlocks');if(target)target.scrollIntoView({block:'start',behavior:'smooth'});else{currentQuestion=0;quizCorrect=0;navigate('quiz',readingStoryId());}}
 if(b.hasAttribute('data-bd-favorite')){const id=b.dataset.bdFavorite;const f=new Set(state.favoriteStories||[]);if(f.has(id))f.delete(id);else f.add(id);state.favoriteStories=[...f];save();b.setAttribute('aria-pressed',String(f.has(id)));b.textContent=f.has(id)?'★ V oblíbených':'☆ Přidat do oblíbených';}
 if(b.hasAttribute('data-bd-export')){const blob=new Blob([JSON.stringify({format:'biblicka-dobrodruzstvi-progress',version:1,progress:state},null,2)],{type:'application/json'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='biblicka-dobrodruzstvi-zaloha.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);}
 if(b.hasAttribute('data-bd-import'))document.getElementById('bd-import-file')?.click();
});
document.addEventListener('change',async e=>{if(e.target.id!=='bd-import-file')return;const file=e.target.files?.[0],status=document.getElementById('bd-backup-status');if(!file)return;try{if(file.size>5*1024*1024)throw Error('Soubor je příliš velký.');const p=bdValidateBackup(JSON.parse(await file.text()));if(!confirm('Obnovit tuto zálohu? Současný postup na tomto zařízení bude nahrazen.'))return;localStorage.setItem(storageKey,JSON.stringify(p));state=p;render();}catch(err){if(status)status.textContent=err.message;}finally{e.target.value='';}});
// Add the missing participants using the already published story material.
if(typeof encyclopediaEntries!=='undefined'){
 const additions=[
 ['josias','Jošijáš','Joziáš král reformátor','Král Judska, který se rozhodl obnovit věrnost Bohu.','Za jeho vlády byla při opravě chrámu nalezena kniha Zákona. Jošijáš její slova vyslechl a svolal lid k obnově smlouvy.','2. Královská 22–23','2KI.22','royal-josias-chapter-2.webp',['josias'],['josias']],
 ['ehud','Ehúd','Ehud soudce','Levoruký soudce, který vysvobodil Izrael z moábské nadvlády.','Příběh ukazuje období soudců, kdy Izraelité potřebovali vysvobození. Ehúd svolal Izraelity a pomohl jim získat svobodu.','Soudců 3,12–30','JDG.3','ehud-cover.webp',['ehud'],['ehud']],
 ['ebed-melech','Ebed-melech','Ebed-melek Ebedmelech','Muž, který pomohl zachránit proroka Jeremjáše.','Když byl Jeremjáš v cisterně, Ebed-melech se za něj přimluvil u krále a pomohl jej vytáhnout. Použil i staré hadry, aby lana proroka nezranila.','Jeremjáš 38,7–13','JER.38','ebed-chapter-1.webp',['ebed-melech'],['ebed-melech']],
 ['jeremias','Jeremjáš','Jeremias prorok','Prorok, který předával Boží poselství Judsku.','Jeremjáš varoval lid před důsledky jeho jednání. Když jej hodili do cisterny, Ebed-melech se ho zastal.','Jeremjáš 38','JER.38','ebed-chapter-1.webp',['ebed-melech'],['ebed-melech']],
 ['eutychos','Eutychos','Eutych Eutychus','Mladík, kterého Pavel potkal v Troadě.','Při dlouhém setkání usnul v okně a spadl dolů. Pavel sestoupil k němu a mladík byl živý.','Skutky 20,7–12','ACT.20','eutych-chapter-1.webp',['eutychos'],['eutychos']]
 ];
 for(const [id,name,aliases,short,detail,ref,chapter,art,stories,atlas] of additions)if(!encyclopediaEntries.some(e=>e.id===id))encyclopediaEntries.push({id,category:'people',name,aliases,short,detail,ref,chapter,art,stories,atlas,related:[]});
}
