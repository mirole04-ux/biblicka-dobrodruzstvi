'use strict';
// Pilotní verze: obsah je v aplikaci, pokrok pouze v tomto prohlížeči.
// Synchronizované účty přijdou až s bezpečně nakonfigurovaným backendem.
const topics = [
  {id:'pocatky',name:'Od stvoření po potopu',emoji:'🌈',desc:'Stvoření, Noe a první příběhy'},
  {id:'izrael',name:'Velká dobrodružství Izraele',emoji:'🌊',desc:'Mojžíš, Josef a Jozue'},
  {id:'hrdinove',name:'Králové a hrdinové',emoji:'🦁',desc:'Daniel, David a Ester'},
  {id:'jezis',name:'Ježíšův život',emoji:'🐟',desc:'Zázraky, podobenství a učedníci'},
  {id:'apostolove',name:'Apoštolové na cestách',emoji:'⛵',desc:'Pavel, Petr a první křesťané'},
  {id:'zahady',name:'Biblické záhady',emoji:'🔎',desc:'Tajné zprávy, hledání a hádanky'}
];
const stories = [
  {id:'noe',topic:'pocatky',name:'Noe a veliká archa',emoji:'🛶',ref:'Genesis 6–9',text:[
    'Lidé na zemi se často chovali zle. Noe ale chtěl poslouchat Boha. Jednoho dne dostal překvapivý úkol: postavit obrovskou archu! Představ si tu práci. Kladiva bouchala a sousedé nejspíš nechápali, proč staví tak velikou loď daleko od moře.',
    'Noe s rodinou připravili archu a zvířata do ní přicházela podle Božího příkazu. Pak začalo pršet. Pršelo čtyřicet dní a čtyřicet nocí. Archa plula na vodě a všichni uvnitř byli v bezpečí.',
    'Když voda postupně opadla, Noe vypustil ptáky, aby zjistil, zda je už země suchá. Nakonec mohl s rodinou i zvířaty vyjít ven. Bůh dal duhu jako znamení svého zaslíbení.',
    'Co si z toho odnést? Důvěřovat Bohu má smysl, i když ostatní našemu rozhodnutí nerozumějí.'
  ],questions:[
    {q:'Co měl Noe postavit?',a:['Vysokou věž','Velkou archu','Kamenný most'],correct:1,why:'Bůh Noemovi řekl, aby postavil archu.'},
    {q:'Jak dlouho při potopě pršelo?',a:['7 dní','12 dní','40 dní a nocí'],correct:2,why:'Podle biblického příběhu pršelo čtyřicet dní a nocí.'},
    {q:'Co se stalo znamením Božího zaslíbení?',a:['Duha','Hvězda','Zlatá koruna'],correct:0,why:'Bůh dal na oblohu duhu.'}
  ]},
  {id:'daniel',topic:'hrdinove',name:'Daniel ve lví jámě',emoji:'🦁',ref:'Daniel 6',text:[
    'Daniel pracoval u krále a lidé mu důvěřovali. Některým úředníkům to ale vadilo. Vymysleli chytrý, a přitom velmi zlý plán: přesvědčili krále, aby zakázal modlitby ke komukoli jinému než ke králi.',
    'Daniel věděl, že toto nařízení platí. Přesto se dál modlil k Bohu jako dřív. Úředníci ho přistihli a král musel nechat Daniela vhodit do jámy se lvy. Král měl velké starosti a celou noc nemohl spát.',
    'Ráno spěchal k jámě: „Danieli, zachránil tě tvůj Bůh?“ Daniel odpověděl, že Bůh poslal anděla, který lvům zavřel tlamy. Daniel vyšel ven živý a zdravý.',
    'Co si z toho odnést? Je dobré držet se správného jednání, i když to někdy vyžaduje odvahu.'
  ],questions:[
    {q:'Proč Daniela potrestali?',a:['Protože se dál modlil k Bohu','Protože ukradl královu korunu','Protože nešel do školy'],correct:0,why:'Daniel nepřestal s modlitbou ani přes králův zákaz.'},
    {q:'Kdo podle Daniela zavřel lvům tlamy?',a:['Královi vojáci','Boží anděl','Jiní lvi'],correct:1,why:'Daniel řekl, že Bůh poslal svého anděla.'},
    {q:'Co udělal král ráno?',a:['Zapomněl na Daniela','Uspořádal závod','Spěchal k jámě'],correct:2,why:'Král šel za úsvitu rychle zjistit, zda je Daniel v pořádku.'}
  ]},
  {id:'pavel',topic:'apostolove',name:'Pavel a bouře na moři',emoji:'⛵',ref:'Skutky 27',text:[
    'Apoštol Pavel cestoval na lodi do Říma. Na palubě byli vojáci, námořníci a další cestující. Jenže se přihnala obrovská bouře. Vítr hnal loď po moři a námořníci museli odlehčit náklad.',
    'Bouře trvala mnoho dní. Lidé už ztráceli naději. Pavel je však povzbudil: Boží anděl mu oznámil, že se lidé zachrání, přestože loď bude zničena.',
    'Nakonec loď najela na mělčinu a rozpadala se. Někteří lidé doplavali ke břehu, jiní se zachránili na prknech. Všichni se dostali na pevninu živí.',
    'Co si z toho odnést? I ve velkých potížích můžeme druhé povzbudit a neztrácet naději.'
  ],questions:[
    {q:'Kam Pavel na lodi cestoval?',a:['Do Říma','Do Betléma','Do Ninive'],correct:0,why:'Pavel byl na cestě do Říma.'},
    {q:'Co se při plavbě stalo?',a:['Nalezli poklad','Přišla veliká bouře','Loď se proměnila v rybu'],correct:1,why:'Loď zastihla silná a dlouhá bouře.'},
    {q:'Kolik cestujících podle příběhu přežilo?',a:['Jen Pavel','Jen kapitán','Všichni'],correct:2,why:'Přes ztroskotání se všichni dostali na břeh.'}
  ]}
];
stories.push(elishaAdventure);
const storageKey='biblicka-dobrodruzstvi-demo-v1';
function load(){try{return JSON.parse(localStorage.getItem(storageKey))||{name:'',completed:{}}}catch{return{name:'',completed:{}}}}
let state=load();if(!state.bookGames)state.bookGames={};let current={page:'home'};let selected=null;let currentQuestion=0;let quizCorrect=0;let speech=null;
function save(){localStorage.setItem(storageKey,JSON.stringify(state))}
function escapeHtml(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
const app=document.getElementById('app');
function stopSpeech(){if('speechSynthesis' in window)window.speechSynthesis.cancel();speech=null}
// Navigace v0.8: skutečné kroky historie, vlastní tlačítko Zpět,
// bezpečný výchozí bod při spuštění přímo z ikony PWA či z odkazu.
const APP_ROUTE='biblicka-dobrodruzstvi-v13';
let routeDepth=0;
let isRestoring=false;
function screenSnapshot(){return {app:APP_ROUTE,page:current.page,id:current.id??null,chapter:elishaChapter,question:currentQuestion,correct:quizCorrect,bookTestament,bookMode,bookLevel,bookPicked:bookPicked.slice(),bookFeedback,depth:routeDepth};}
function routeUrl(s){
  const params=new URLSearchParams();
  if(s.id)params.set('id',s.id);
  if(s.page==='elisha')params.set('chapter',String(s.chapter||0));
  if(s.page==='quiz')params.set('question',String(s.question||0));
  return '#/'+encodeURIComponent(s.page)+(params.size?'?'+params.toString():'');
}
function routeFromHash(){
  try {
    const raw=location.hash.startsWith('#/')?location.hash.slice(2):'';
    const [pagePart,query='']=raw.split('?');
    const page=decodeURIComponent(pagePart||'home');
    if(!['home','topic','story','elisha','quiz','finish','profile','verses','library','books','book-game','testament','book-list','book-detail','topic-section'].includes(page))return null;
    const params=new URLSearchParams(query);
    return {app:APP_ROUTE,page,id:params.get('id'),chapter:Math.max(0,Math.min(3,Number(params.get('chapter'))||0)),question:Math.max(0,Number(params.get('question'))||0),correct:0};
  } catch {return null}
}
function restoreScreen(route){
  isRestoring=true;
  stopSpeech();selected=null;
  routeDepth=Math.max(0,Number(route.depth)||0);
  current={page:route.page||'home',id:route.id??undefined};
  elishaChapter=Number(route.chapter)||0;
  currentQuestion=Number(route.question)||0;
  quizCorrect=Number(route.correct)||0;
  if(route.bookTestament)bookTestament=route.bookTestament;if(route.bookMode)bookMode=route.bookMode;if(Number.isInteger(route.bookLevel))bookLevel=route.bookLevel;if(Array.isArray(route.bookPicked))bookPicked=route.bookPicked.slice();bookFeedback=route.bookFeedback||'';
  render();window.scrollTo(0,0);
  isRestoring=false;
}
function rememberScreen(replace=false){
  if(!replace)routeDepth++;
  const snapshot=screenSnapshot();
  history[replace?'replaceState':'pushState'](snapshot,'',routeUrl(snapshot));
  updateBackButton();
}
function navigate(page,id,record=true){
  stopSpeech();selected=null;
  current={page,id};
  if(record)rememberScreen();
  render();window.scrollTo(0,0);
}
function switchChapter(next){
  if(next===elishaChapter)return;
  stopSpeech();elishaChapter=next;rememberScreen();renderElisha();window.scrollTo(0,0);
}
function fallbackPage(){
  switch(current.page){
    case 'quiz':return {page:current.id==='elisa'?'elisha':'story',id:current.id};
    case 'story':return {page:'topic',id:stories.find(s=>s.id===current.id)?.topic||'hrdinove'};
    case 'elisha':return {page:'library'};
    case 'book-game':return {page:'books'};
    case 'topic-section':return {page:'testament',id:Object.values(themeSections).flat().find(r=>r[2]===current.id)&&themeSections.SZ.some(r=>r[2]===current.id)?'SZ':'NZ'};
    case 'book-detail':return {page:'book-list',id:bookTestament};
    case 'book-list':return {page:'books'};
    case 'testament':return {page:'home'};
    case 'books':case 'library':return {page:'home'};
    default:return {page:'home'};
  }
}
function goBack(){
  if(routeDepth>0){history.back();return;}
  if(current.page!=='home'){const f=fallbackPage();navigate(f.page,f.id);return;}
  // Otevření modalu z VLASTNÍHO tlačítka funguje spolehlivě.
  showExitDialog();
}
const exitDialog=document.getElementById('exit-dialog');
function showExitDialog(){if(!exitDialog.open){stopSpeech();exitDialog.showModal();}}
function hideExitDialog(){if(exitDialog.open)exitDialog.close();}
document.getElementById('stay-app').addEventListener('click',hideExitDialog);
document.getElementById('leave-app').addEventListener('click',()=>{
  hideExitDialog();
  // Webové aplikace nemohou na všech Androidech zavřít své okno.
  // Zkusíme návrat na předchozí web; pokud to nepůjde, je možné zavřít PWA gestem systému.
  if(history.length>1)history.back(); else window.close();
});
exitDialog.addEventListener('click',e=>{if(e.target===exitDialog)hideExitDialog();});
function updateBackButton(){
  const back=document.getElementById('global-back');
  if(back){back.hidden=current.page==='home';back.setAttribute('aria-label','Zpět na předchozí obrazovku');}
}
// Při spuštění z ikony PWA může být URL hlubší než domovská stránka.
// Vytvoříme nejprve HOME jako počáteční položku a až pak původní stránku.
function completedCount(){return Object.keys(state.completed||{}).length}
function render(){document.getElementById('profile-name').textContent=state.name||'Host';updateBackButton();
  if(current.page==='library')renderLibrary();if(current.page==='books')renderBooks();if(current.page==='book-game')renderBookGame();if(current.page==='testament')renderTestament(current.id);if(current.page==='topic-section')renderTopicSection(current.id);if(current.page==='book-list')renderBookList(current.id);if(current.page==='book-detail')renderBookDetail(current.id);if(current.page==='elisha')renderElisha();if(current.page==='verses')renderVerses();if(current.page==='home')renderHome();if(current.page==='topic')renderTopic(current.id);if(current.page==='story')renderStory(current.id);if(current.page==='quiz')renderQuiz(current.id);if(current.page==='finish')renderFinish(current.id);if(current.page==='profile')renderProfile();
}
const themeSections={
 SZ:[['🌱','Počátky: stvoření až Noe','pocatky',['noe']],['🏕️','Patriarchové a putování','patriarchove',[]],['🌊','Egypt, Mojžíš a exodus','exodus',[]],['⚔️','Jozue a soudci','soudci',[]],['👑','Králové a královny','kralove',[]],['🔥','Proroci a jejich příběhy','proroci',['daniel','elisa']],['🏛️','Zajetí a návrat','zajeti',[]],['🎵','Moudrost, žalmy a poezie','moudrost',[]]],
 NZ:[['🌟','Ježíšovo narození a dětství','narozeni',[]],['💧','Ježíšův život a zázraky','zazraky',[]],['🌾','Podobenství a učení','podobenstvi',[]],['❤️','Poslední týden a vzkříšení','vzkriseni',[]],['🕊️','První křesťané','prvnicirkev',[]],['⛵','Apoštolové a Pavlovy cesty','apostolove',['pavel']],['✉️','Dopisy první církve','dopisy',[]],['🌅','Zaslíbení a naděje','nadeje',[]]]
};
function renderHome(){
 app.innerHTML=`<section class="hero new-hero"><span class="eyebrow">✦ OTEVŘI • OBJEVUJ • PŘEMÝŠLEJ</span><h1>Biblická dobrodružství</h1><p>Prozkoumej příběhy od stvoření až po první křesťany. Každý příběh má své místo a každá otázka otevírá další objev.</p><div class="hero-actions"><button class="btn" data-page="testament" data-id="SZ">🌿 Starý zákon</button><button class="btn alt" data-page="testament" data-id="NZ">🕊️ Nový zákon</button></div></section>
 <div class="testament-cards"><button class="testament-card old" data-page="testament" data-id="SZ"><span class="testament-icon">🌿</span><small>39 knih</small><h2>Starý zákon</h2><p>Stvoření, patriarchové, exodus, soudci, králové a proroci</p><b>Prozkoumat témata →</b></button><button class="testament-card new" data-page="testament" data-id="NZ"><span class="testament-icon">🕊️</span><small>27 knih</small><h2>Nový zákon</h2><p>Ježíšův život, podobenství, apoštolové a zaslíbení</p><b>Prozkoumat témata →</b></button></div>
 <h2 class="section-title">Uč se a objevuj</h2><div class="home-tiles"><button class="home-tile" data-page="books"><span>📚</span><strong>Knihy Bible</strong><small>66 knih, jejich příběhy a čtyři výukové hry</small></button><button class="home-tile" data-page="library"><span>🔎</span><strong>Všechny příběhy</strong><small>Vyhledávání podle názvu a biblického odkazu</small></button><button class="home-tile" data-page="verses"><span>📜</span><strong>Pokladnice veršů</strong><small>Verše z dokončených dobrodružství</small></button><button class="home-tile" data-page="profile"><span>🧭</span><strong>Moje cesta</strong><small>${completedCount()} dokončených příběhů</small></button></div>
 <div class="featured"><div><span class="eyebrow">ILUSTROVANÉ DOBRODRUŽSTVÍ</span><h2>Elíša a neviditelné vojsko</h2><p>Čtyři kapitoly, klikací ilustrace, mapa, souvislosti a otázky.</p><button class="btn" data-page="elisha">Otevřít příběh →</button></div><span class="featured-symbol">🔥</span></div><div class="tools"><button class="btn alt" id="exit-home" type="button">⏻ Opustit aplikaci</button></div><p class="notice">Prozatím jsou připravené ${stories.length} příběhy. Další okruhy ukazují plánované rozšíření. Pokrok se ukládá pouze do tohoto zařízení.</p>`;
}
function renderTestament(id){
 const title=id==='SZ'?'Starý zákon':'Nový zákon', rows=themeSections[id]||[];
 app.innerHTML=`<div class="page-head"><button class="back" data-page="home">← Na úvod</button><span class="eyebrow dark">BIBLICKÁ KNIHOVNA</span><h1>${id==='SZ'?'🌿':'🕊️'} ${title}</h1><p>Vyber si okruh a objev příběhy. Části označené jako připravované se budou postupně plnit.</p></div><div class="section-world-grid">${rows.map(([emoji,name,key,storyIds])=>`<button class="section-world" data-page="topic-section" data-id="${key}"><span class="section-emoji">${emoji}</span><span class="section-name">${name}</span><small>${storyIds.length?storyIds.length+' dostupné dobrodružství'+(storyIds.length===1?'':'í'):'Připravujeme'}</small><span class="section-arrow">→</span></button>`).join('')}</div><div class="booklist-teaser"><div><h2>📚 Knihy ${title.toLowerCase()}</h2><p>Prohlédni si názvy knih, zjisti, o čem jsou, a objev zajímavosti.</p></div><button class="btn" data-page="book-list" data-id="${id}">Seznam knih →</button></div>`;
}
function renderTopicSection(id){
 const found=Object.values(themeSections).flat().find(r=>r[2]===id);if(!found)return navigate('home');
 const [emoji,name,key,ids]=found;
 app.innerHTML=`<div class="page-head"><button class="back" data-page="${themeSections.SZ.includes(found)?'testament':'testament'}" data-id="${themeSections.SZ.includes(found)?'SZ':'NZ'}">← Zpět k tématům</button><span class="eyebrow dark">TEMATICKÁ VÝPRAVA</span><h1>${emoji} ${name}</h1><p>Postupně tu budou přibývat poutavé biblické příběhy a souvislosti.</p></div>${ids.map(id=>{const st=stories.find(s=>s.id===id);return st?`<article class="story-card"><span class="emoji">${st.emoji}</span><div class="body"><h3>${escapeHtml(st.name)}</h3><p>${escapeHtml(st.ref)}</p></div><button class="btn" data-page="${id==='elisa'?'elisha':'story'}" data-id="${id}">Otevřít</button></article>`:''}).join('')||'<div class="empty-card">Tato výprava se připravuje. Příběhy zatím najdeš v ostatních okruzích.</div>'}<button class="btn alt" data-page="library">Prohledat všechny příběhy</button>`;
}
// Katalog příběhů: jedna položka se může objevit ve více tématech, ale obsah je uložen jen jednou.
const storyTags={noe:['Starý zákon','Počátky','Víra a důvěra'],daniel:['Starý zákon','Proroci','Odvaha'],pavel:['Nový zákon','Apoštolové','Dobrodružství'],elisa:['Starý zákon','Proroci','Zázraky']};
const plannedStories=[
 ['Jošijáš a nalezená kniha','2Kr 22–23','Králové'],['Mefíbóšet u králova stolu','2S 9','Králové'],['Čtyři muži za hradbami Samaří','2Kr 7','Proroci'],['Plovoucí sekera','2Kr 6,1–7','Proroci'],['Ehúd a nečekaná záchrana','Sd 3','Soudci'],['Debora a Barak','Sd 4–5','Soudci'],['Eutychos usnul při kázání','Sk 20,7–12','Apoštolové'],['Filip a etiopský dvořan','Sk 8,26–40','Apoštolové']
];
let libraryFilter='Vše', librarySearch='';
function renderLibrary(){
 const filters=['Vše','Starý zákon','Nový zákon','Proroci','Králové','Apoštolové','Zázraky'];
 const norm=x=>x.toLocaleLowerCase('cs');
 const found=stories.filter(s=>(libraryFilter==='Vše'||(storyTags[s.id]||[]).includes(libraryFilter))&&norm(s.name+' '+s.ref+' '+(storyTags[s.id]||[]).join(' ')).includes(norm(librarySearch)));
 const future=plannedStories.filter(([name,ref,group])=>(libraryFilter==='Vše'||libraryFilter===group||libraryFilter==='Starý zákon'&&group!=='Apoštolové'||libraryFilter==='Nový zákon'&&group==='Apoštolové')&&norm(name+' '+ref+' '+group).includes(norm(librarySearch)));
 app.innerHTML=`<div class="page-head"><button class="back" data-page="home">← Na úvod</button><span class="eyebrow dark">KNIHOVNA BIBLICKÝCH PŘÍBĚHŮ</span><h1>Každý příběh je nové dobrodružství</h1><p>Procházej témata, objevuj méně známé události a vracej se ke svým oblíbeným.</p></div><div class="library-toolbar"><label for="story-search">Najít příběh nebo biblický odkaz</label><input id="story-search" type="search" placeholder="Např. Elíša, Daniel, Skutky…" value="${escapeHtml(librarySearch)}" autocomplete="off"/><div class="filter-row" role="group" aria-label="Filtr příběhů">${filters.map(f=>`<button class="filter-chip ${f===libraryFilter?'active':''}" data-filter="${escapeHtml(f)}" aria-pressed="${f===libraryFilter}">${f}</button>`).join('')}</div></div><div id="catalog-results"><h2 class="section-title">📖 K přečtení právě teď <span class="catalog-count">${found.length}</span></h2>${found.length?found.map(s=>`<article class="story-card"><span class="emoji">${s.emoji}</span><div class="body"><h3>${escapeHtml(s.name)}</h3><p>${escapeHtml(s.ref)}</p><p class="tagline">${(storyTags[s.id]||[]).map(t=>`<span class="mini-tag">${t}</span>`).join('')}</p></div><button class="btn" data-page="${s.id==='elisa'?'elisha':'story'}" data-id="${s.id}">${state.completed?.[s.id]!==undefined?'Znovu číst':'Otevřít'}</button></article>`).join(''):'<p class="empty-card">V této kategorii zatím žádný hotový příběh není.</p>'}<h2 class="section-title">🌱 Připravujeme <span class="catalog-count">${future.length}</span></h2><div class="planned-grid">${future.map(([title,ref,group])=>`<article class="planned-story"><span class="pill">Připravujeme</span><h3>${escapeHtml(title)}</h3><p>${escapeHtml(ref)} · ${escapeHtml(group)}</p></article>`).join('')||'<p>Zatím žádné další položky.</p>'}</div></div>`;
 const search=document.getElementById('story-search');
 search.addEventListener('input',()=>{const pos=search.selectionStart;librarySearch=search.value;renderLibrary();const newSearch=document.getElementById('story-search');newSearch.focus();newSearch.setSelectionRange(pos,pos)});
}
const bookTestaments=[{id:'SZ',title:'Starý zákon',desc:'39 knih – od Genesis po Malachiáše',emoji:'🌿'},{id:'NZ',title:'Nový zákon',desc:'27 knih – od Matouše po Zjevení',emoji:'🕊️'}];
let bookMode='order',bookTestament='SZ',bookLevel=0,bookPicked=[],bookFeedback='',gameAnswered=false,gameMistakes=0;
function bookGroups(testament){const a=bibleBooks.filter(b=>b.testament===testament),res=[];for(let i=0;i<a.length;i+=5)res.push(a.slice(i,i+5));return res;}
function gameProgress(){return Object.keys(state.bookGames||{}).filter(k=>state.bookGames[k]).length}
function seededShuffle(items,seed){let x=(seed+1)*7919;const r=items.slice();for(let i=r.length-1;i>0;i--){x=x*48271%2147483647;const j=x%(i+1);[r[i],r[j]]=[r[j],r[i]];}return r;}
function resetGame(){bookPicked=[];bookFeedback='';gameAnswered=false;gameMistakes=0;}
function renderBooks(){
 app.innerHTML=`<div class="page-head"><button class="back" data-page="home">← Na úvod</button><span class="eyebrow dark">HRAVÉ UČENÍ</span><h1>📚 Poznej knihy Bible</h1><p>Nejdřív se můžeš podívat, co která kniha vypráví. Pak si vyber jednu ze čtyř různých her.</p></div><div class="book-stat-strip"><strong>39</strong><span>knih Starého zákona</span><strong>27</strong><span>knih Nového zákona</span><strong>${gameProgress()}</strong><span>dokončených herních sad</span></div><div class="book-world-grid">${bookTestaments.map(t=>`<div class="book-world"><span class="book-world-icon">${t.emoji}</span><h2>${t.title}</h2><p>${t.desc}</p><div class="book-world-actions"><button class="btn" data-page="book-list" data-id="${t.id}">Prozkoumat knihy</button><button class="btn alt" data-book-testament="${t.id}">Hrát hry →</button></div></div>`).join('')}</div><div class="detail-box"><h2>🎲 Čtyři způsoby procvičování</h2><p><strong>Seřaď knihy:</strong> pět knih v pořadí. <strong>Kdo je další?:</strong> jednotlivé otázky se čtyřmi možnostmi. <strong>Starý, nebo Nový?:</strong> poznávej, kam kniha patří. <strong>Kdo je před?:</strong> najdi předcházející knihu.</p></div>`;
}
function renderBookList(id){
 bookTestament=id==='NZ'?'NZ':'SZ';const books=bibleBooks.filter(b=>b.testament===bookTestament), title=bookTestament==='SZ'?'Starý zákon':'Nový zákon';
 const groups=[...new Set(books.map(b=>b.group))];
 app.innerHTML=`<div class="page-head"><button class="back" data-page="books">← Poznej knihy Bible</button><span class="eyebrow dark">BIBLICKÁ ENCYKLOPEDIE</span><h1>${bookTestament==='SZ'?'🌿':'🕊️'} ${title}</h1><p>Klikni na libovolnou knihu a zjisti, o čem je a co je na ní zajímavé.</p></div><div class="book-groups">${groups.map(g=>`<section class="book-group"><h2>${escapeHtml(g)}</h2><div class="book-grid">${books.filter(b=>b.group===g).map(b=>`<button class="book-entry" data-page="book-detail" data-id="${bibleBooks.indexOf(b)}"><span class="book-entry-num">${bibleBooks.indexOf(b)+1}.</span><strong>${escapeHtml(b.name)}</strong><span>→</span></button>`).join('')}</div></section>`).join('')}</div><button class="btn" data-book-testament="${bookTestament}">Vyzkoušet hry →</button>`;
}
const bookBookArt={Pentateuch:'🌄',Historické:'🏺','Poezie a moudrost':'🎼',Proroci:'🔥',Evangelia:'🌿','Dějiny církve':'🕊️',Dopisy:'✉️',Proroctví:'🌅'};
function renderBookDetail(id){
 const idx=Number(id),b=bibleBooks[idx];if(!b)return navigate('books');bookTestament=b.testament;
 const prev=idx>0&&bibleBooks[idx-1].testament===b.testament?idx-1:null,next=idx+1<bibleBooks.length&&bibleBooks[idx+1].testament===b.testament?idx+1:null;
 app.innerHTML=`<div class="page-head"><button class="back" data-page="book-list" data-id="${b.testament}">← Seznam knih</button><span class="eyebrow dark">${b.testament==='SZ'?'STARÝ':'NOVÝ'} ZÁKON · ${idx+1}. KNIHA Z 66</span></div><article class="book-detail-card"><div class="book-detail-art art-${b.testament.toLowerCase()}"><div class="book-art-sun"></div><span>${bookBookArt[b.group]||'📖'}</span><small>${escapeHtml(b.group)}</small></div><div class="book-detail-body"><h1>${escapeHtml(b.name)}</h1><span class="pill">${escapeHtml(b.group)}</span><h2>O čem kniha je?</h2><p>${escapeHtml(b.summary)}</p><div class="fact-note"><strong>💡 Zajímavost</strong><p>${escapeHtml(b.fact)}</p></div><p class="muted">Jde o krátký úvod k biblické knize, nikoli její úplný výklad.</p></div></article><div class="game-buttons"><button class="btn alt" data-page="book-detail" data-id="${prev}" ${prev===null?'disabled':''}>← Předchozí kniha</button><button class="btn" data-page="book-detail" data-id="${next}" ${next===null?'disabled':''}>Další kniha →</button></div>`;
}
function setupBookGame(testament,mode='order',level=0){bookTestament=testament;bookMode=mode;bookLevel=Math.max(0,Math.min(bookGroups(testament).length-1,level));resetGame();navigate('book-game');}
function activeGameGroup(){if(bookMode!=='classify')return bookGroups(bookTestament)[bookLevel];const a=bibleBooks.filter(b=>b.testament===bookTestament),other=bibleBooks.filter(b=>b.testament!==bookTestament);return Array.from({length:5},(_,i)=>i%2===0?a[(bookLevel*5+i)%a.length]:other[(bookLevel*5+i)%other.length]);}
function modeTarget(){
 const books=bibleBooks.filter(b=>b.testament===bookTestament),grp=activeGameGroup(),i=bookPicked.length;
 if(bookMode==='order')return grp[i]?.name;
 if(bookMode==='next')return grp[i]?.name;
 if(bookMode==='previous')return grp[grp.length-1-i]?.name;
 return grp[i]?.testament;
}
function optionsForCurrent(){
 const group=activeGameGroup(),target=modeTarget(),i=bookPicked.length;
 if(bookMode==='classify')return ['SZ','NZ'];
 if(bookMode==='order')return seededShuffle(group.map(b=>b.name),bookLevel+(bookTestament==='SZ'?4:13));
 const all=bibleBooks.filter(b=>b.testament===bookTestament).map(b=>b.name);
 const outside=seededShuffle(all.filter(n=>n!==target),bookLevel*19+i*29+(bookMode==='previous'?17:5));
 return seededShuffle([target,...outside.slice(0,3)],bookLevel*37+i*11);
}
function markGameComplete(){state.bookGames[bookTestament+'-'+bookLevel+'-'+bookMode]=true; if(bookMode==='order')state.bookGames[bookTestament+'-'+bookLevel]=true;save();}
function renderBookGame(){
 const groups=bookGroups(bookTestament),group=activeGameGroup(),names=group.map(b=>b.name),i=bookPicked.length,win=i>=names.length,all=bibleBooks.filter(b=>b.testament===bookTestament);
 let instruction='';
 if(bookMode==='order')instruction='Klikej na knihy ve správném pořadí – od první až po poslední.';
 if(bookMode==='next'){const prev=bookLevel*5+i-1;instruction=prev>=0?'Která kniha následuje po „'+escapeHtml(all[prev].name)+'“?':'Kterou knihou začíná '+(bookTestament==='SZ'?'Starý':'Nový')+' zákon?';}
 if(bookMode==='previous'){const after=bookLevel*5+group.length-i;instruction=after<all.length?'Která kniha je před „'+escapeHtml(all[after].name)+'“?':'Kterou knihou končí '+(bookTestament==='SZ'?'Starý':'Nový')+' zákon?';}
 if(bookMode==='classify')instruction='Kam patří kniha „'+escapeHtml(group[i]?.name||'')+'“?';
 const choices=win?'':optionsForCurrent().filter(n=>bookMode!=='order'||!bookPicked.includes(n)).map(n=>`<button data-book-pick="${escapeHtml(n)}">${n==='SZ'?'Starý zákon':n==='NZ'?'Nový zákon':escapeHtml(n)}</button>`).join('');
 const modeLabel={order:'Seřaď knihy',next:'Kdo je další?',previous:'Kdo je před?',classify:'Starý, nebo Nový zákon?'};
 app.innerHTML=`<div class="page-head"><button class="back" data-page="books">← Poznej knihy Bible</button><span class="eyebrow dark">${bookTestament==='SZ'?'STARÝ':'NOVÝ'} ZÁKON · SADA ${bookLevel+1} Z ${groups.length}</span><h1>🎲 Hry s knihami Bible</h1></div><div class="game-mode-grid">${Object.entries(modeLabel).map(([key,label])=>`<button class="mode-card ${bookMode===key?'active':''}" data-game-mode="${key}">${label}</button>`).join('')}</div><section class="paper game-paper"><div class="game-top"><span class="pill">${modeLabel[bookMode]}</span><span class="muted">${i} / ${names.length}</span></div><div class="progress"><span style="width:${Math.round(100*i/names.length)}%"></span></div>${win?'<h2>🎉 Výborně! Sada dokončena.</h2>':`<p class="game-instruction">${instruction}</p>`}<div class="chosen-books">${bookPicked.map((n,j)=>`<span class="chosen-book filled">${escapeHtml(bookMode==='classify'?group[j].name:n)}</span>`).join('')}</div><div class="book-options">${choices}</div><div class="game-feedback" role="status" aria-live="polite">${escapeHtml(bookFeedback||'Vyber správnou odpověď. Můžeš to zkoušet opakovaně.')}</div><div class="game-buttons"><button class="btn alt" data-game-undo ${!i?'disabled':''}>↶ Vrátit krok</button><button class="btn alt" data-game-reset>Začít znovu</button><button class="btn" data-game-next ${!win?'disabled':''}>${bookLevel===groups.length-1?'První sada ↺':'Další sada →'}</button></div></section><div class="detail-box"><h3>Vyber sadu</h3><div class="level-row">${groups.map((g,j)=>`<button data-book-level="${j}" class="level-chip ${bookLevel===j?'active':''}">${Object.keys(state.bookGames||{}).some(key=>key.startsWith(bookTestament+'-'+j+'-')&&state.bookGames[key])?'✓ ':''}${j+1}</button>`).join('')}</div><p class="muted">Každá hra procvičuje knihy jinak. I při chybě můžeš zkoušet dál.</p></div>`;
}
function pickBook(name){
 const target=modeTarget();if(bookPicked.length>=activeGameGroup().length)return;
 if(name===target){bookPicked.push(name);bookFeedback='✅ Správně! '+(bookPicked.length===activeGameGroup().length?'Celá sada je hotová.':'Pokračuj na další otázku.');if(bookPicked.length===activeGameGroup().length)markGameComplete();}
 else {bookFeedback='💡 To není správná odpověď. Zkus jinou možnost.';gameMistakes++;}
 renderBookGame();
}
function renderTopic(id){const topic=topics.find(t=>t.id===id);if(!topic)return navigate('home');const items=stories.filter(s=>s.topic===id);app.innerHTML=`<div class="page-head"><button class="back" data-page="home">← Všechna témata</button><h1>${topic.emoji} ${escapeHtml(topic.name)}</h1><p class="muted">${escapeHtml(topic.desc)}</p></div>${items.length?items.map(s=>`<article class="story-card"><span class="emoji">${s.emoji}</span><div class="body"><h3>${escapeHtml(s.name)}</h3><p>${escapeHtml(s.ref)} · ${state.completed?.[s.id]?'✅ Dokončeno':'Nový příběh'}</p></div><button class="btn" data-page="${s.id==='elisa'?'elisha':'story'}" data-id="${s.id}">Otevřít</button></article>`).join(''):'<div class="empty-card">Tady brzy přibudou nová dobrodružství. Prozatím zkus jiné téma.</div>'}`}
function renderStory(id){const s=stories.find(x=>x.id===id);if(!s)return navigate('home');app.innerHTML=`<button class="back" data-page="topic" data-id="${s.topic}">← Zpět k příběhům</button><article class="paper"><div class="story-illustration" aria-hidden="true">${s.emoji}</div><h1 style="text-align:center">${escapeHtml(s.name)}</h1><p class="muted" style="text-align:center">Podle ${escapeHtml(s.ref)} · Zjednodušené vyprávění</p><div class="tools"><button class="btn ghost" id="read-story">🔊 Přečti mi</button><button class="btn ghost" id="stop-reading">⏹ Zastavit čtení</button></div><div class="story-text">${s.text.map(p=>`<p>${escapeHtml(p)}</p>`).join('')}</div><div class="tools"><button class="btn" data-page="quiz" data-id="${s.id}">Vyzkoušet 3 otázky →</button></div></article>`;document.getElementById('read-story').onclick=()=>{if(!('speechSynthesis' in window)){alert('Toto zařízení nepodporuje předčítání.');return}stopSpeech();speech=new SpeechSynthesisUtterance(s.text.join(' '));speech.lang='cs-CZ';speech.rate=.9;const voices=window.speechSynthesis.getVoices();const cz=voices.find(v=>v.lang.toLowerCase().startsWith('cs'));if(cz)speech.voice=cz;window.speechSynthesis.speak(speech)};document.getElementById('stop-reading').onclick=stopSpeech}
function renderQuiz(id){const s=stories.find(x=>x.id===id);if(!s)return navigate('home');const q=s.questions[currentQuestion];app.innerHTML=`<button class="back" data-page="${id==='elisa'?'elisha':'story'}" data-id="${id}">← Zpět k příběhu</button><section class="paper"><span class="pill">Otázka ${currentQuestion+1} z ${s.questions.length}</span><div class="progress"><span style="width:${100*currentQuestion/s.questions.length}%"></span></div><h1 style="font-size:27px">${escapeHtml(s.name)}</h1><p class="question">${escapeHtml(q.q)}</p><div id="answers">${q.a.map((a,i)=>`<button class="answer" data-answer="${i}">${escapeHtml(a)}</button>`).join('')}</div><div id="response"></div></section>`}
function selectAnswer(i){if(selected!==null)return;selected=i;const s=stories.find(x=>x.id===current.id),q=s.questions[currentQuestion];const right=i===q.correct;if(right)quizCorrect++;document.querySelectorAll('[data-answer]').forEach(el=>{el.disabled=true;if(Number(el.dataset.answer)===i)el.classList.add('selected')});document.getElementById('response').innerHTML=`<div class="feedback ${right?'':'wrong'}">${right?'✅ Správně!':'💡 Tentokrát ne.'} ${escapeHtml(q.why)}</div><button class="btn" id="next-q">${currentQuestion+1<s.questions.length?'Další otázka →':'Zobrazit výsledek →'}</button>`;document.getElementById('next-q').onclick=()=>{if(currentQuestion+1<s.questions.length){currentQuestion++;selected=null;rememberScreen();renderQuiz(current.id)}else{const old=state.completed?.[s.id]??0;state.completed[s.id]=Math.max(old,quizCorrect);save();navigate('finish',s.id)}}}
function renderFinish(id){const s=stories.find(x=>x.id===id);app.innerHTML=`<section class="paper" style="text-align:center"><div class="story-illustration">🎉</div><h1>Dobrodružství dokončeno!</h1><p class="muted">${escapeHtml(s.name)}</p><h2>Správných odpovědí: ${state.completed[id]} / ${s.questions.length}</h2><p>Úkol si můžeš kdykoliv zopakovat. ${s.verse?'📜 Verš z příběhu je nyní v tvé Pokladnici!':''}</p><div class="tools"><button class="btn" data-page="topic" data-id="${s.topic}">Další dobrodružství</button><button class="btn alt" data-page="verses">Pokladnice veršů</button></div></section>`}
function renderProfile(){const name=escapeHtml(state.name||'Dobrodruh');app.innerHTML=`<button class="back" data-page="home">← Na hlavní stránku</button><section class="paper"><h1>👤 Můj profil</h1><p class="muted">V této první verzi jde jen o přezdívku na tomto zařízení – nikoli o online účet.</p><label class="field">Moje přezdívka<input id="name-input" value="${name}" maxlength="30" autocomplete="nickname" placeholder="Např. Ester"></label><button class="btn" id="save-name">Uložit přezdívku</button><div class="profile-stats"><div class="stat">Splněné příběhy<strong>${completedCount()}</strong></div><div class="stat">Správné odpovědi (nejlepší výsledky)<strong>${Object.values(state.completed||{}).reduce((a,b)=>a+b,0)}</strong></div></div><button class="btn alt" data-page="verses">📜 Moje pokladnice veršů</button><h2>Moje dokončená dobrodružství</h2>${stories.filter(s=>state.completed?.[s.id]!==undefined).map(s=>`<p>✅ ${s.emoji} ${escapeHtml(s.name)} (${state.completed[s.id]}/${s.questions.length})</p>`).join('')||'<p class="muted">Zatím žádné. Vydej se na první dobrodružství!</p>'}<p class="notice"><strong>Pozor:</strong> Údaje zůstávají jen v tomto prohlížeči. Vymazáním jeho dat o ně můžeš přijít. Synchronizaci účtů teprve připravujeme.</p></section>`;document.getElementById('save-name').onclick=()=>{state.name=document.getElementById('name-input').value.trim().slice(0,30);save();render()}}
app.addEventListener('click',e=>{
  if(e.target.closest('#exit-home')){showExitDialog();return;}
  const filter=e.target.closest('[data-filter]');if(filter){libraryFilter=filter.dataset.filter;renderLibrary();return;}
  const btest=e.target.closest('[data-book-testament]');if(btest){setupBookGame(btest.dataset.bookTestament);return;}
  const bp=e.target.closest('[data-book-pick]');if(bp){pickBook(bp.dataset.bookPick);return;}
  const bm=e.target.closest('[data-game-mode]');if(bm){bookMode=bm.dataset.gameMode;resetGame();renderBookGame();return;}
  const bl=e.target.closest('[data-book-level]');if(bl){bookLevel=Number(bl.dataset.bookLevel);resetGame();renderBookGame();return;}
  if(e.target.closest('[data-game-undo]')){bookPicked.pop();bookFeedback='Poslední krok vrácen.';renderBookGame();return;}
  if(e.target.closest('[data-game-reset]')){resetGame();renderBookGame();return;}
  if(e.target.closest('[data-game-next]')){bookLevel=(bookLevel+1)%bookGroups(bookTestament).length;resetGame();renderBookGame();return;}
  const answer=e.target.closest('[data-answer]');
  if(answer){selectAnswer(Number(answer.dataset.answer));return}
  const nav=e.target.closest('[data-page]');
  if(!nav||nav.disabled)return;
  // Šipky „Zpět“ se chovají stejně jako systémové tlačítko Androidu.
  if(nav.classList.contains('back')){goBack();return}
  const p=nav.dataset.page;
  if(p==='elisha')elishaChapter=0;
  currentQuestion=0;quizCorrect=0;
  navigate(p,nav.dataset.id);
});
document.getElementById('home-btn').onclick=()=>{if(current.page!=='home')navigate('home')};
document.getElementById('global-back').onclick=goBack;
document.getElementById('profile-btn').onclick=()=>{if(current.page!=='profile')navigate('profile')};
const initialRoute=routeFromHash();
const homeRoute={app:APP_ROUTE,page:'home',id:null,chapter:0,question:0,correct:0,depth:0};
history.replaceState(homeRoute,'',routeUrl(homeRoute));
if(initialRoute&&initialRoute.page!=='home'){
  history.pushState({...initialRoute,depth:1},'',routeUrl(initialRoute));
  restoreScreen({...initialRoute,depth:1});
}else restoreScreen(homeRoute);
window.addEventListener('popstate',event=>{
  const route=event.state?.app===APP_ROUTE?event.state:routeFromHash();
  if(route)restoreScreen({...route,depth:event.state?.app===APP_ROUTE?event.state.depth:0});
});
// Hashchange je záloha pro prohlížeče, které vyvolají změnu fragmentu
// bez spolehlivého state objektu.
window.addEventListener('hashchange',()=>{
  if(history.state?.app!==APP_ROUTE){const route=routeFromHash();if(route)restoreScreen(route);}
});

if('serviceWorker' in navigator && (location.protocol==='https:'||location.hostname==='localhost'))navigator.serviceWorker.register('./sw.js').catch(()=>{});
