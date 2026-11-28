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
const APP_ROUTE='biblicka-dobrodruzstvi-v12';
let routeDepth=0;
let isRestoring=false;
function screenSnapshot(){return {app:APP_ROUTE,page:current.page,id:current.id??null,chapter:elishaChapter,question:currentQuestion,correct:quizCorrect,depth:routeDepth};}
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
    if(!['home','topic','story','elisha','quiz','finish','profile','verses','library','books','book-game'].includes(page))return null;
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
function completedCount(){return Object.keys(state.completed||{}).length}
function render(){document.getElementById('profile-name').textContent=state.name||'Host';updateBackButton();
  if(current.page==='library')renderLibrary();if(current.page==='books')renderBooks();if(current.page==='book-game')renderBookGame();if(current.page==='elisha')renderElisha();if(current.page==='verses')renderVerses();if(current.page==='home')renderHome();if(current.page==='topic')renderTopic(current.id);if(current.page==='story')renderStory(current.id);if(current.page==='quiz')renderQuiz(current.id);if(current.page==='finish')renderFinish(current.id);if(current.page==='profile')renderProfile();
}
function renderHome(){
 const old=stories.filter(s=>s.id!=='pavel').length;
 app.innerHTML=`<section class="hero new-hero"><span class="eyebrow">✦ OTEVŘI, OBJEVUJ, PŘEMÝŠLEJ</span><h1>Biblická dobrodružství</h1><p>Příběhy, které možná ještě neznáš. Podívej se do starověku, prozkoumej mapy, objevuj tajemství a uč se orientovat v Bibli.</p><div class="hero-actions"><button class="btn" data-page="library">📖 Objevovat příběhy</button><button class="btn alt" data-page="books">📚 Poznej knihy Bible</button></div></section>
 <div class="home-tiles"><button class="home-tile" data-page="library"><span>📖</span><strong>Velká knihovna příběhů</strong><small>Starý i Nový zákon, proroci a hrdinové</small></button><button class="home-tile" data-page="books"><span>📚</span><strong>Poznej knihy Bible</strong><small>Skládej správné pořadí 66 knih</small></button><button class="home-tile" data-page="verses"><span>📜</span><strong>Pokladnice veršů</strong><small>Uchovávej si verše z dokončených příběhů</small></button><button class="home-tile" data-page="profile"><span>🧭</span><strong>Moje dobrodružství</strong><small>${completedCount()} dokončených příběhů a vlastní pokrok</small></button></div>
 <div class="featured"><div><span class="eyebrow">PROPRACOVANÉ DOBRODRUŽSTVÍ</span><h2>Elíša a neviditelné vojsko</h2><p>Čtyři ilustrované kapitoly, objevovací hvězdičky, mapa, biblické souvislosti a pět otázek.</p><div class="hero-actions"><button class="btn" data-page="elisha">Otevřít příběh →</button></div></div><span class="featured-symbol">🔥</span></div>
 <section class="welcome-note"><h2>Co se chystá dál?</h2><p>Knihovnu budeme postupně rozšiřovat o další méně známé příběhy. V této verzi jsou dostupné ${stories.length} příběhy; ostatní nápady jsou označené jako připravované.</p><button class="btn alt" data-page="library">Zobrazit katalog →</button></section><div class="tools"><button class="btn alt" id="exit-home" type="button">⏻ Opustit aplikaci</button></div><p class="notice" style="margin-top:22px">Zkušební verze: pokrok se ukládá do tohoto zařízení. Přihlášení a synchronizaci mezi zařízeními zatím připravujeme.</p>`;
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
let bookMode='order',bookTestament='SZ',bookLevel=0,bookPicked=[],bookFeedback='';
function bookGroups(testament){const filtered=bibleBooks.filter(b=>b.testament===testament);const result=[];for(let i=0;i<filtered.length;i+=5)result.push(filtered.slice(i,i+5));return result;}
function gameProgress(){return Object.keys(state.bookGames||{}).filter(k=>state.bookGames[k]).length}
function renderBooks(){
 app.innerHTML=`<div class="page-head"><button class="back" data-page="home">← Na úvod</button><span class="eyebrow dark">HRAVÉ UČENÍ</span><h1>📚 Tajemství biblické knihovny</h1><p>Nauč se postupně pořadí všech 66 knih. Nemusíš je znát hned – začni pěti a pomalu přidávej další.</p></div><div class="book-stat-strip"><strong>39</strong><span>knih Starého zákona</span><strong>27</strong><span>knih Nového zákona</span><strong>${gameProgress()}</strong><span>splněných sad v tomto zařízení</span></div><div class="book-world-grid">${bookTestaments.map(t=>`<button class="book-world" data-book-testament="${t.id}"><span class="book-world-icon">${t.emoji}</span><h2>${t.title}</h2><p>${t.desc}</p><span class="book-world-link">Začít procvičovat →</span></button>`).join('')}</div><div class="detail-box"><h2>Jak si hrát?</h2><p><strong>Seřaď knihy:</strong> klikáním poskládej pět názvů ve správném pořadí. <strong>Kdo je další?:</strong> zkus určit, která kniha následuje po vybrané knize. Za správně dokončené sady se ukládá pokrok.</p><p class="muted">Názvy používají české podoby knih protestantského kánonu. V některých českých překladech Bible se mohou mírně lišit.</p></div>`;
}
function seededShuffle(items,seed){const result=items.slice();let x=(seed+1)*7919;for(let i=result.length-1;i>0;i--){x=(x*48271)%2147483647;const j=x%(i+1);[result[i],result[j]]=[result[j],result[i]];}return result;}
function setupBookGame(testament,mode='order',level=0){bookTestament=testament;bookMode=mode;bookLevel=Math.max(0,Math.min(bookGroups(testament).length-1,level));bookPicked=[];bookFeedback='';navigate('book-game');}
function renderBookGame(){
 const groups=bookGroups(bookTestament),group=groups[bookLevel],names=group.map(b=>b.name),win=bookPicked.length===names.length&&bookPicked.every((n,i)=>n===names[i]);
 const all=bibleBooks.filter(b=>b.testament===bookTestament).map(b=>b.name);
 const qIndex=Math.min(bookPicked.length,Math.max(0,group.length-1));
 const previousBook=bookPicked.length ? names[bookPicked.length-1] : (bookLevel===0 ? null : bibleBooks.filter(b=>b.testament===bookTestament)[bookLevel*5-1].name);
 const list=seededShuffle(names,bookLevel+ (bookTestament==='NZ'?13:4));
 const task=bookMode==='order'?`<p class="game-instruction">Klikej na knihy ve správném pořadí – od první až po poslední.</p><div class="chosen-books">${names.map((_,i)=>`<span class="chosen-book ${bookPicked[i]?'filled':''}">${bookPicked[i]?escapeHtml(bookPicked[i]):`${i+1}. ?`}</span>`).join('')}</div><div class="book-options">${list.map(n=>`<button data-book-pick="${escapeHtml(n)}" ${bookPicked.includes(n)||bookPicked.length===names.length?'disabled':''}>${escapeHtml(n)}</button>`).join('')}</div>`:`<p class="game-instruction">${bookPicked.length<names.length?`${previousBook?'Která kniha následuje po „'+escapeHtml(previousBook)+'“?':'Kterou knihou začíná '+(bookTestament==='SZ'?'Starý':'Nový')+' zákon?'}`:'Všechny knihy jsou vybrané.'}</p><div class="chosen-books">${names.map((_,i)=>`<span class="chosen-book ${bookPicked[i]?'filled':''}">${bookPicked[i]?escapeHtml(bookPicked[i]):`${i+1}. ?`}</span>`).join('')}</div><div class="book-options">${seededShuffle(names,bookLevel+37).map(n=>`<button data-book-pick="${escapeHtml(n)}" ${bookPicked.includes(n)||bookPicked.length===names.length?'disabled':''}>${escapeHtml(n)}</button>`).join('')}</div>`;
 app.innerHTML=`<div class="page-head"><button class="back" data-page="books">← Výběr zákona</button><span class="eyebrow dark">${bookTestament==='SZ'?'STARÝ':'NOVÝ'} ZÁKON · SADA ${bookLevel+1} Z ${groups.length}</span><h1>📚 ${bookTestament==='SZ'?'Starý':'Nový'} zákon</h1><p>Učíme se postupně, po malých krocích.</p></div><section class="paper game-paper"><div class="game-top"><span class="pill">${bookMode==='order'?'Seřaď knihy':'Kdo je další?'}</span><span class="muted">${bookPicked.length} / ${names.length}</span></div><div class="progress"><span style="width:${Math.round(100*bookPicked.length/names.length)}%"></span></div>${task}<div class="game-feedback" role="status" aria-live="polite">${bookFeedback?escapeHtml(bookFeedback):'Zkus to! Při chybě můžeš opravit poslední krok.'}</div>${win?'<p class="game-success">🎉 Výborně! Celá sada je správně.</p>':''}<div class="game-buttons"><button class="btn alt" data-game-undo ${!bookPicked.length?'disabled':''}>↶ Vrátit krok</button><button class="btn alt" data-game-reset>Začít sadu znovu</button><button class="btn" data-game-next ${!win?'disabled':''}>${bookLevel===groups.length-1?'Zopakovat první sadu ↺':'Další sada →'}</button></div></section><div class="detail-box"><h2>Vyber způsob hry</h2><div class="filter-row"><button class="filter-chip ${bookMode==='order'?'active':''}" data-game-mode="order">Seřaď knihy</button><button class="filter-chip ${bookMode==='next'?'active':''}" data-game-mode="next">Kdo je další?</button></div><h3>Další sady</h3><div class="level-row">${groups.map((g,i)=>`<button data-book-level="${i}" class="level-chip ${bookLevel===i?'active':''}" title="${escapeHtml(g[0].name)} až ${escapeHtml(g[g.length-1].name)}">${state.bookGames?.[bookTestament+'-'+i]?'✓ ':''}${i+1}</button>`).join('')}</div><p class="muted">Zelená fajfka znamená, že už jsi sadu správně složil(a). Opravování chyb neodečítá body.</p></div>`;
}
function pickBook(name){
 const names=bookGroups(bookTestament)[bookLevel].map(b=>b.name);
 if(bookPicked.includes(name)||bookPicked.length>=names.length)return;
 const correct=names[bookPicked.length]===name;
 if(correct){bookPicked.push(name);bookFeedback='Správně! Pokračuj.';if(bookPicked.length===names.length){state.bookGames[bookTestament+'-'+bookLevel]=true;save();bookFeedback='Celá sada hotová. Můžeš pokračovat dál!';}}
 else bookFeedback='Ještě ne – zkus najít správnou knihu. Nápověda: '+names[bookPicked.length].slice(0,1)+'…';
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
  const bm=e.target.closest('[data-game-mode]');if(bm){bookMode=bm.dataset.gameMode;bookPicked=[];bookFeedback='';renderBookGame();return;}
  const bl=e.target.closest('[data-book-level]');if(bl){bookLevel=Number(bl.dataset.bookLevel);bookPicked=[];bookFeedback='';renderBookGame();return;}
  if(e.target.closest('[data-game-undo]')){bookPicked.pop();bookFeedback='Poslední krok vrácen.';renderBookGame();return;}
  if(e.target.closest('[data-game-reset]')){bookPicked=[];bookFeedback='';renderBookGame();return;}
  if(e.target.closest('[data-game-next]')){bookLevel=(bookLevel+1)%bookGroups(bookTestament).length;bookPicked=[];bookFeedback='';renderBookGame();return;}
  const answer=e.target.closest('[data-answer]');
  if(answer){selectAnswer(Number(answer.dataset.answer));return}
  const nav=e.target.closest('[data-page]');
  if(!nav)return;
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
render();
if('serviceWorker' in navigator && (location.protocol==='https:'||location.hostname==='localhost'))navigator.serviceWorker.register('./sw.js').catch(()=>{});
