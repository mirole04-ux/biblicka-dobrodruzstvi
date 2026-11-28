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
let state=load();let current={page:'home'};let selected=null;let currentQuestion=0;let quizCorrect=0;let speech=null;
function save(){localStorage.setItem(storageKey,JSON.stringify(state))}
function escapeHtml(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
const app=document.getElementById('app');
function stopSpeech(){if('speechSynthesis' in window)window.speechSynthesis.cancel();speech=null}
// Navigace v0.10: skutečné kroky historie, vlastní tlačítko Zpět,
// bezpečný výchozí bod při spuštění přímo z ikony PWA či z odkazu.
const APP_ROUTE='biblicka-dobrodruzstvi-v10';
let routeDepth=0;
let isRestoring=false;
let exitConfirmed=false;
const exitDialog=document.getElementById('exit-dialog');
function showExitDialog(){
  if(exitDialog.open)return;
  stopSpeech();
  exitDialog.showModal();
}
function hideExitDialog(){if(exitDialog.open)exitDialog.close();}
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
    if(!['home','topic','story','elisha','quiz','finish','profile','verses'].includes(page))return null;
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
    case 'elisha':return {page:'topic',id:'hrdinove'};
    default:return {page:'home'};
  }
}
function goBack(){
  if(routeDepth>0){history.back();return;}
  if(current.page!=='home'){const f=fallbackPage();navigate(f.page,f.id);return;}
  showExitDialog();
}
function updateBackButton(){
  const back=document.getElementById('global-back');
  if(back){back.hidden=current.page==='home';back.setAttribute('aria-label','Zpět na předchozí obrazovku');}
}
// Při spuštění z ikony PWA může být URL hlubší než domovská stránka.
// Vytvoříme nejprve HOME jako počáteční položku a až pak původní stránku.
const initialRoute=routeFromHash();
const homeRoute={app:APP_ROUTE,page:'home',id:null,chapter:0,question:0,correct:0,depth:0};
// Ochranný krok je před hlavní stránkou. Androidí Zpět na HOME vyvolá
// popstate, zobrazíme dotaz a vrátíme historii na HOME.
const exitGuard={...homeRoute,exitGuard:true,depth:-1};
history.replaceState(exitGuard,'','#/exit-guard');
history.pushState(homeRoute,'',routeUrl(homeRoute));
if(initialRoute&&initialRoute.page!=='home'){
  history.pushState({...initialRoute,depth:1},'',routeUrl(initialRoute));
  restoreScreen({...initialRoute,depth:1});
}else restoreScreen(homeRoute);
window.addEventListener('popstate',event=>{
  const route=event.state?.app===APP_ROUTE?event.state:routeFromHash();
  if(!route)return;
  // Odlišená URL #/exit-guard je zásadní: Android nesmí přeskočit
  // ochranný krok jen proto, že má stejnou adresu jako hlavní stránka.
  if(route.exitGuard || (!exitConfirmed && current.page==='home')){
    if(exitConfirmed){
      // Po potvrzení odchodu zkusíme skutečně vystoupit z historie aplikace.
      history.back();
      return;
    }
    history.pushState(homeRoute,'',routeUrl(homeRoute));
    restoreScreen(homeRoute);
    showExitDialog();
    return;
  }
  hideExitDialog();
  restoreScreen({...route,depth:event.state?.app===APP_ROUTE?event.state.depth:0});
});
document.getElementById('stay-app').addEventListener('click',hideExitDialog);
document.getElementById('leave-app').addEventListener('click',()=>{
  exitConfirmed=true;
  hideExitDialog();
  // Prohlížeč může vrátit na předchozí web. Samostatně instalovaná PWA
  // může zavření okna blokovat; chování určuje Android/prohlížeč.
  // Browser skriptem nemusí dovolit okno zavřít; odejdeme historií.
  // Z HOME je pod námi ochranný krok s odlišnou URL.
  history.go(-2);
});
// Hashchange je záloha pro prohlížeče, které vyvolají změnu fragmentu
// bez spolehlivého state objektu.
window.addEventListener('hashchange',()=>{
  if(history.state?.app!==APP_ROUTE){const route=routeFromHash();if(route)restoreScreen(route);}
});
function completedCount(){return Object.keys(state.completed||{}).length}
function render(){document.getElementById('profile-name').textContent=state.name||'Host';updateBackButton();
  if(current.page==='elisha')renderElisha();if(current.page==='verses')renderVerses();if(current.page==='home')renderHome();if(current.page==='topic')renderTopic(current.id);if(current.page==='story')renderStory(current.id);if(current.page==='quiz')renderQuiz(current.id);if(current.page==='finish')renderFinish(current.id);if(current.page==='profile')renderProfile();
}
function renderHome(){app.innerHTML=`<section class="hero"><span class="eyebrow">🌟 Vítej na výpravě</span><h1>Otevři Bibli.<br>Začni dobrodružství.</h1><p>Objevuj příběhy, poslouchej vyprávění a řeš hravé otázky. Každá cesta začíná jedním příběhem.</p><div class="hero-actions"><button class="btn" data-page="topic" data-id="hrdinove">Vyrazit za dobrodružstvím →</button><button class="btn alt" data-page="profile">Můj pokrok (${completedCount()})</button></div></section><div class="featured"><div><span class="eyebrow">NOVÉ VELKÉ DOBRODRUŽSTVÍ</span><h2>Elíša a neviditelné vojsko</h2><p>Čtyři kapitoly, historické souvislosti, mapa, zamyšlení, kvíz a verš do Pokladnice.</p><div class="hero-actions"><button class="btn" data-page="elisha">Začít číst →</button><button class="btn alt" data-page="verses">📜 Moje verše</button></div></div><span class="featured-symbol">🔥</span></div><h2 class="section-title">Vyber si svůj svět</h2><div class="grid">${topics.map(t=>{const n=stories.filter(s=>s.topic===t.id).length;return `<button class="topic ${!n?'empty':''}" data-page="topic" data-id="${t.id}"><span class="emoji">${t.emoji}</span><strong>${escapeHtml(t.name)}</strong><small>${escapeHtml(t.desc)}</small><span class="count">${n?n+' příběhů k objevování':'Připravujeme'}</span></button>`}).join('')}</div><p class="notice" style="margin-top:25px"><strong>Zkušební verze:</strong> Tady se pokrok ukládá pouze do tohoto zařízení. Skutečné účty a přenos výsledků mezi zařízeními přidáme v další fázi.</p>`}
function renderTopic(id){const topic=topics.find(t=>t.id===id);if(!topic)return navigate('home');const items=stories.filter(s=>s.topic===id);app.innerHTML=`<div class="page-head"><button class="back" data-page="home">← Všechna témata</button><h1>${topic.emoji} ${escapeHtml(topic.name)}</h1><p class="muted">${escapeHtml(topic.desc)}</p></div>${items.length?items.map(s=>`<article class="story-card"><span class="emoji">${s.emoji}</span><div class="body"><h3>${escapeHtml(s.name)}</h3><p>${escapeHtml(s.ref)} · ${state.completed?.[s.id]?'✅ Dokončeno':'Nový příběh'}</p></div><button class="btn" data-page="${s.id==='elisa'?'elisha':'story'}" data-id="${s.id}">Otevřít</button></article>`).join(''):'<div class="empty-card">Tady brzy přibudou nová dobrodružství. Prozatím zkus jiné téma.</div>'}`}
function renderStory(id){const s=stories.find(x=>x.id===id);if(!s)return navigate('home');app.innerHTML=`<button class="back" data-page="topic" data-id="${s.topic}">← Zpět k příběhům</button><article class="paper"><div class="story-illustration" aria-hidden="true">${s.emoji}</div><h1 style="text-align:center">${escapeHtml(s.name)}</h1><p class="muted" style="text-align:center">Podle ${escapeHtml(s.ref)} · Zjednodušené vyprávění</p><div class="tools"><button class="btn ghost" id="read-story">🔊 Přečti mi</button><button class="btn ghost" id="stop-reading">⏹ Zastavit čtení</button></div><div class="story-text">${s.text.map(p=>`<p>${escapeHtml(p)}</p>`).join('')}</div><div class="tools"><button class="btn" data-page="quiz" data-id="${s.id}">Vyzkoušet 3 otázky →</button></div></article>`;document.getElementById('read-story').onclick=()=>{if(!('speechSynthesis' in window)){alert('Toto zařízení nepodporuje předčítání.');return}stopSpeech();speech=new SpeechSynthesisUtterance(s.text.join(' '));speech.lang='cs-CZ';speech.rate=.9;const voices=window.speechSynthesis.getVoices();const cz=voices.find(v=>v.lang.toLowerCase().startsWith('cs'));if(cz)speech.voice=cz;window.speechSynthesis.speak(speech)};document.getElementById('stop-reading').onclick=stopSpeech}
function renderQuiz(id){const s=stories.find(x=>x.id===id);if(!s)return navigate('home');const q=s.questions[currentQuestion];app.innerHTML=`<button class="back" data-page="${id==='elisa'?'elisha':'story'}" data-id="${id}">← Zpět k příběhu</button><section class="paper"><span class="pill">Otázka ${currentQuestion+1} z ${s.questions.length}</span><div class="progress"><span style="width:${100*currentQuestion/s.questions.length}%"></span></div><h1 style="font-size:27px">${escapeHtml(s.name)}</h1><p class="question">${escapeHtml(q.q)}</p><div id="answers">${q.a.map((a,i)=>`<button class="answer" data-answer="${i}">${escapeHtml(a)}</button>`).join('')}</div><div id="response"></div></section>`}
function selectAnswer(i){if(selected!==null)return;selected=i;const s=stories.find(x=>x.id===current.id),q=s.questions[currentQuestion];const right=i===q.correct;if(right)quizCorrect++;document.querySelectorAll('[data-answer]').forEach(el=>{el.disabled=true;if(Number(el.dataset.answer)===i)el.classList.add('selected')});document.getElementById('response').innerHTML=`<div class="feedback ${right?'':'wrong'}">${right?'✅ Správně!':'💡 Tentokrát ne.'} ${escapeHtml(q.why)}</div><button class="btn" id="next-q">${currentQuestion+1<s.questions.length?'Další otázka →':'Zobrazit výsledek →'}</button>`;document.getElementById('next-q').onclick=()=>{if(currentQuestion+1<s.questions.length){currentQuestion++;selected=null;rememberScreen();renderQuiz(current.id)}else{const old=state.completed?.[s.id]??0;state.completed[s.id]=Math.max(old,quizCorrect);save();navigate('finish',s.id)}}}
function renderFinish(id){const s=stories.find(x=>x.id===id);app.innerHTML=`<section class="paper" style="text-align:center"><div class="story-illustration">🎉</div><h1>Dobrodružství dokončeno!</h1><p class="muted">${escapeHtml(s.name)}</p><h2>Správných odpovědí: ${state.completed[id]} / ${s.questions.length}</h2><p>Úkol si můžeš kdykoliv zopakovat. ${s.verse?'📜 Verš z příběhu je nyní v tvé Pokladnici!':''}</p><div class="tools"><button class="btn" data-page="topic" data-id="${s.topic}">Další dobrodružství</button><button class="btn alt" data-page="verses">Pokladnice veršů</button></div></section>`}
function renderProfile(){const name=escapeHtml(state.name||'Dobrodruh');app.innerHTML=`<button class="back" data-page="home">← Na hlavní stránku</button><section class="paper"><h1>👤 Můj profil</h1><p class="muted">V této první verzi jde jen o přezdívku na tomto zařízení – nikoli o online účet.</p><label class="field">Moje přezdívka<input id="name-input" value="${name}" maxlength="30" autocomplete="nickname" placeholder="Např. Ester"></label><button class="btn" id="save-name">Uložit přezdívku</button><div class="profile-stats"><div class="stat">Splněné příběhy<strong>${completedCount()}</strong></div><div class="stat">Správné odpovědi (nejlepší výsledky)<strong>${Object.values(state.completed||{}).reduce((a,b)=>a+b,0)}</strong></div></div><button class="btn alt" data-page="verses">📜 Moje pokladnice veršů</button><h2>Moje dokončená dobrodružství</h2>${stories.filter(s=>state.completed?.[s.id]!==undefined).map(s=>`<p>✅ ${s.emoji} ${escapeHtml(s.name)} (${state.completed[s.id]}/${s.questions.length})</p>`).join('')||'<p class="muted">Zatím žádné. Vydej se na první dobrodružství!</p>'}<p class="notice"><strong>Pozor:</strong> Údaje zůstávají jen v tomto prohlížeči. Vymazáním jeho dat o ně můžeš přijít. Synchronizaci účtů teprve připravujeme.</p></section>`;document.getElementById('save-name').onclick=()=>{state.name=document.getElementById('name-input').value.trim().slice(0,30);save();render()}}
app.addEventListener('click',e=>{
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
