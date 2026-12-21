'use strict';
// Omezená veřejná ochutnávka pro děti se zapíná pouze na samostatné stránce.
const BIBLE_TRIAL_ONLY=window.BD_PUBLIC_TRIAL===true||window.BIBLE_TRIAL_ONLY===true;
window.BIBLE_TRIAL_ONLY=BIBLE_TRIAL_ONLY;
// Do ochutnávky patří pouze příběhy s vyprávěním, komiksem a kvízem.
const trialStoryIds=new Set(["creation","eden","fall","kain","adamovi-potomci","noe","babel","abram","ladder","rachel","wedding","family","flight","jabbok","reunion","elisa","ehud","josias","mefiboset","malomocni","sekera","eutychos"]);
const trialComicStories={'fall-comic':'fall','ladder-comic':'ladder','rachel-comic':'rachel','wedding-comic':'wedding','family-comic':'family','flight-comic':'flight','jabbok-comic':'jabbok','reunion-comic':'reunion','noe-comic':'noe','kain-comic':'kain','adam-comic':'adamovi-potomci','babel-comic':'babel','abram-comic':'abram'};
const trialUpcomingGames=new Set(['build','daily']);
function trialRouteAllowed(page,id){
 if(!BIBLE_TRIAL_ONLY)return true;
 if(Object.hasOwn(trialComicStories,page))return trialStoryIds.has(trialComicStories[page])&&(id==null||id===trialComicStories[page]);
 if(page==='atlas')return id==null||['all','SZ','NZ'].includes(id);
 if(page==='atlas-map')return typeof id==='string'&&atlasEntries().some(m=>m.id===id);
 if(['puzzle','detective'].includes(page)&&id!=null)return trialStoryIds.has(id);
 if(['home','library','play-hub','memory','puzzle','maze','timeline','detective','jericho','books','book-game','book-shelf','verses','profile','elisha','comic','creation-comic','eden-comic','eden-memory','malo-comic','sekera-comic','eutych-comic','ehud-comic'].includes(page))return true;
 if(['book-games','book-list'].includes(page))return id==null||['SZ','NZ','ALL'].includes(id);
 if(page==='testament')return ['SZ','NZ'].includes(id);
 if(page==='topic-section')return Object.values(themeSections).flat().some(([, ,key,ids])=>key===id&&ids.some(storyId=>trialStoryIds.has(storyId)));
 if(page==='topic')return stories.some(story=>story.topic===id);
 if(page==='play-category')return ['quick','stories','quiz','records'].includes(id);
 if(page==='play-quiz')return playModes.some(([key])=>key===id);
 if(page==='mini-game')return Object.hasOwn(miniCatalog,id);
 if(page==='book-extra')return id==null||['sort','journey','pairs','intruder'].includes(id);
 if(page==='book-detail')return id!=null&&Number.isInteger(Number(id))&&Number(id)>=0&&Number(id)<66;
 if(page==='royal-memory')return trialStoryIds.has(id)&&Object.hasOwn(royalGames,id);
 if(['story','quiz','finish'].includes(page))return trialStoryIds.has(id);
 return false;
}
// Pilotní verze: obsah je v aplikaci, pokrok pouze v tomto prohlížeči.
// Synchronizované účty přijdou až s bezpečně nakonfigurovaným backendem.
const topics = [
  {id:'pocatky',name:'Od stvoření po Bábel',emoji:'🌈',desc:'Stvoření, Noe a Babylonská věž'},
  {id:'izrael',name:'Velká dobrodružství Izraele',emoji:'🌊',desc:'Mojžíš, Josef a Jozue'},
  {id:'soudci',name:'Jozue a soudci',emoji:'🛡️',desc:'Odvaha, vysvobození a život v době soudců'},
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
stories.push(elishaAdventure,...additionalStories);
if((!BIBLE_TRIAL_ONLY||trialStoryIds.has('abram'))&&typeof abramAdventure!=='undefined')stories.push(abramAdventure);
if((!BIBLE_TRIAL_ONLY||trialStoryIds.has('babel'))&&typeof babelAdventure!=='undefined')stories.push(babelAdventure);
if((!BIBLE_TRIAL_ONLY||trialStoryIds.has('adamovi-potomci'))&&typeof adamAdventure!=='undefined')stories.push(adamAdventure);
if((!BIBLE_TRIAL_ONLY||trialStoryIds.has('kain'))&&typeof kainAdventure!=='undefined')stories.push(kainAdventure);
if((!BIBLE_TRIAL_ONLY||trialStoryIds.has('noe'))&&typeof noeAdventure!=='undefined')stories[stories.findIndex(s=>s.id==='noe')]=noeAdventure;
if(!BIBLE_TRIAL_ONLY&&typeof danielAdventure!=='undefined')stories[stories.findIndex(s=>s.id==='daniel')]=danielAdventure;
if(!BIBLE_TRIAL_ONLY&&typeof pavelAdventure!=='undefined')stories[stories.findIndex(s=>s.id==='pavel')]=pavelAdventure;
if(!BIBLE_TRIAL_ONLY&&typeof ebedAdventure!=='undefined')stories.push(ebedAdventure);
if(BIBLE_TRIAL_ONLY){
 const finishedStories=stories.filter(story=>trialStoryIds.has(story.id));
 stories.splice(0,stories.length,...finishedStories);
}
const storageKey='biblicka-dobrodruzstvi-demo-v1';
function load(){try{return JSON.parse(localStorage.getItem(storageKey))||{name:'',completed:{}}}catch{return{name:'',completed:{}}}}
let state=load();if(!state.bookGames)state.bookGames={};if(!state.starAwards)state.starAwards={};if(!state.questionHistory)state.questionHistory={};let current={page:'home'};let selected=null;let currentQuestion=0;let quizCorrect=0;let speech=null;
function save(){localStorage.setItem(storageKey,JSON.stringify(state))}
function escapeHtml(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
const app=document.getElementById('app');
let activeVoiceButton=null;
function resetVoiceButton(){if(activeVoiceButton&&activeVoiceButton.isConnected){activeVoiceButton.textContent=activeVoiceButton.matches('[data-verse-speak],[data-detail-speak]')?'🔊':'🔊 Přečíst';activeVoiceButton.setAttribute('aria-pressed','false');}activeVoiceButton=null;}
let readingSequence=0,readingInternal=false,readingResumePrompt=null;
function stopSpeech(){if(typeof readingInternal!=='undefined'&&readingInternal)return;if(typeof readingSequence!=='undefined')readingSequence++;document.querySelectorAll('.reading-now').forEach(el=>el.classList.remove('reading-now'));if('speechSynthesis' in window)window.speechSynthesis.cancel();speech=null;resetVoiceButton();}
function speakCzech(text,button=null,onDone=null,onError=null){
 if(!('speechSynthesis' in window)){alert('Toto zařízení nepodporuje předčítání.');return;}
 if(button&&activeVoiceButton===button){stopSpeech();return;}
 if(!onDone)stopSpeech();const msg=new SpeechSynthesisUtterance(String(text).trim());msg.lang='cs-CZ';msg.rate=Number(state.readingRate)||.88;
 const voice=window.speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith('cs'));if(voice)msg.voice=voice;
 if(button){activeVoiceButton=button;button.textContent=button.matches('[data-verse-speak],[data-detail-speak]')?'⏹':'⏹ Zastavit';button.setAttribute('aria-pressed','true');}
 msg.onend=()=>{if(speech===msg){speech=null;if(onDone)onDone();else resetVoiceButton();}};
 msg.onerror=e=>{if(speech===msg){speech=null;resetVoiceButton();if(onError)onError(e);}};
 speech=msg;window.speechSynthesis.speak(msg);
}
const illustratedAtlasData={family:{"file":"family-map.webp","title":"Jákobova rodina a stáda v okolí Cháranu","ref":"Genesis 29,31–30,43","note":"Názorné schéma, nikoli doložený historický plán. Přesná poloha obydlí, pole, napajedel a pastvin není známá. Tři dny cesty mezi stády jsou biblický údaj, nikoli přesně známá trasa nebo vzdálenost v kilometrech. Schéma není v měřítku.","points":[[240,117,"Cháran a okolí","Oblast severní Mezopotámie, kde Jákob žil u Lábana (Gn 29,4–6)."],[912,243,"Rodinné obydlí","Zde je symbolicky znázorněno místo života Jákobovy rostoucí rodiny; jeho přesná poloha není známá."],[420,414,"Pšeničné pole","Ruben při sklizni našel mandragory (Gn 30,14)."],[360,729,"Pastviny a napajedla","Jákob pásl Lábanova zvířata a připravoval pruhované pruty u napajedel (Gn 30,37–40)."],[984,603,"Oddělené stádo","Lában svěřil vybraná zvířata synům a oddělil je na tři dny cesty (Gn 30,35–36)."]]},"elisa":{"file":"elisha-map.webp","title":"Elíša a neviditelné vojsko","ref":"2. Královská 6,8–23","note":"Dótan a Samaří jsou známá místa. Přesná trasa aramejského vojska není doložena. Malovaná mapa je orientační, nikoli v měřítku; naznačené cesty jsou pouze ilustrační. Poloha Jizreelského údolí je na ilustraci nepřesná; ve skutečnosti leží severně od Dótanu.","points":[[444,387,"Dótan","Tell Dothan leží severně od Samaří. Podle 2Kr 6,13–17 zde aramejští vojáci obklíčili Elíšu.",-27,-20],[564,540,"Samaří","Do Samaří Elíša přivedl vojáky, kterým se otevřely oči. Izraelský král je pohostil a propustil (2Kr 6,19–23).",26,5],[840,495,"Jizreelské údolí","Úrodné údolí důležité pro cesty a spojení oblastí. Pomáhá zasadit Dótan do širší krajiny.",-20,-24],[732,306,"Galilejské jezero","Jezero leží severovýchodně od Dótanu. V tomto příběhu zde žádná událost popsána není.",29,0],[300,756,"Jeruzalém","Jižně od Samaří ležel Jeruzalém, centrum jižního království Juda. Slouží jako orientační bod.",-26,1],[1080,162,"Damašek","Damašek byl hlavním centrem Aramu. Bible ovšem neurčuje přesný pochod vojsk.",26,0],[156,378,"Středozemní moře","Moře ukazuje širší polohu izraelského území v oblasti Levanty.",0,-25]]},"malomocni":{"file":"malo-map.webp","title":"Čtyři malomocní","ref":"2. Královská 6,24–7,20","note":"Výukové schéma: skutečné umístění tábora ani přesnou cestu čtyř mužů neznáme. Malovaná mapa je orientační, nikoli v měřítku; naznačené cesty jsou pouze ilustrační.","points":[[240,405,"Samaří","Opevněné město v izraelském severním království; během obležení zde lidé hladověli.",0,-29],[1032,387,"Tábor Aramejců","Tábor za městem v příběhu zůstal opuštěný. Jeho skutečné umístění neznáme.",0,-29],[660,558,"Cesta čtyř mužů","Čtyři muži za soumraku odešli od brány a našli opuštěný tábor. Přesná cesta není popsána.",0,34]]},"ehud":{"file":"ehud-map.webp","title":"Ehúd – levoruký zachránce","ref":"Soudců 3,12–30","note":"Moáb ležel východně od Mrtvého moře. Přesné místo brodů a průběh cesty nejsou známy. Malovaná mapa je orientační, nikoli v měřítku; naznačené cesty jsou pouze ilustrační.","points":[[1044,639,"Moáb","Moáb byl sousedem Izraele na východní straně Mrtvého moře.",0,-27],[648,513,"Brody Jordánu","V příběhu se zmiňují strategické brody přes Jordán (Sd 3,28). Jejich přesné místo neznáme.",30,-10],[252,315,"Efrajimské pohoří","Ehúd tam zatroubil na polnici a svolal Izraelity (Sd 3,27).",0,-28],[216,468,"Jericho","Město palem je v Sd 3,13 spojováno s Jerichem. Přesné místo Eglónova sídla není jisté.",-25,5]]},"eutychos":{"file":"eutych-map.webp","title":"Eutychos – večer plný překvapení","ref":"Skutky 20,7–12","note":"Troada byla přístavní město. Přesné místo domu, kde se věřící sešli, není známo. Malovaná mapa je orientační, nikoli v měřítku; naznačené cesty jsou pouze ilustrační.","points":[[516,333,"Troada","Přístavní město na severozápadě Malé Asie. Zde se učedníci setkali s Pavlem.",28,-5],[204,477,"Egejské moře","Pavel cestoval mezi městy a přístavy. Přesnou cestu na této mapce nezobrazujeme.",0,-28],[840,711,"Assos","Podle Skutků 20,13–14 pokračoval Pavel po setkání do Assosu pěšky, zatímco jeho druhové pluli lodí.",28,0]]},"sekera":{"file":"sekera-map.webp","title":"Plovoucí sekera","ref":"2. Královská 6,1–7","note":"Bible uvádí řeku Jordán, nikoli konkrétní místo zázraku. Značka řeky neoznačuje místo děje. Malovaná mapa je orientační, nikoli v měřítku; naznačené cesty jsou pouze ilustrační. Ani popisek „místo zázraku (přibl.)“ neoznačuje doloženou lokalitu.","points":[[780,306,"Galilejské jezero","Jezero na horním toku Jordánu slouží na mapě jako zeměpisný orientační bod. Příběh zde žádnou událost nepopisuje.",28,0],[564,513,"Řeka Jordán","Proročtí učedníci šli k Jordánu pro dřevo. Právě do řeky spadla vypůjčená železná sekera. Bible neuvádí přesné místo (2Kr 6,1–7).",28,0],[288,360,"Centrální hornatina","Na západ od Jordánu se rozkládá hornatá krajina. Výchozí místo učedníků Bible v tomto příběhu nepojmenovává.",0,-27],[552,801,"Mrtvé moře","Jordán ústí do Mrtvého moře. Je zde pouze jako orientační bod, nikoli místo popsané události.",29,0],[888,504,"Místo zázraku není známo","Bible uvádí pouze řeku Jordán. Nakreslený úsek je ilustrací, nikoli určením místa zázraku.",0,0]]},"rachel":{"file":"rachel-map.webp","title":"Jákob a Ráchel u studny","ref":"Genesis 29,1–14","note":"Malované orientační schéma okolí Cháranu. Přesná poloha studny a Lábanova domu ani průběh Jákobovy cesty nejsou známé. Obrázek není v měřítku.","points":[[925,294,"Cháran a Lábanův domov","Pastýři byli z Cháranu. Lában přijal Jákoba ve svém domě (Genesis 29,4.13–14). Jeho přesná poloha není známá."],[623,418,"Studna v poli","Jákob přišel ke studni zakryté velikým kamenem. Bible neuvádí její přesnou polohu (Genesis 29,1–3)."],[454,643,"Pastviny a stáda","U studny odpočívala tři stáda. Ráchel přivedla ovce svého otce Lábana (Genesis 29,2.9)."],[809,659,"Setkání u studny","Jákob odvalil kámen, napojil Lábanovo stádo a řekl Ráchel, že je synem Rebeky (Genesis 29,10–12)."]]},"wedding":{"file":"wedding-map.webp","title":"Lábanova usedlost a okolí Cháranu","ref":"Genesis 29,15–30","note":"Orientační schéma, nikoli historický plán. Přesná poloha Lábanova domu, pastvin ani místa svatební hostiny není známá. Červené šipky pouze propojují motivy příběhu; neukazují doloženou trasu. Obrázek není v měřítku.","points":[[408,198,"Cháran","Město v severní Mezopotámii. Odtud pocházeli pastýři, které Jákob potkal u studny (Genesis 29,4–6). V jeho okolí žila Lábanova rodina."],[864,297,"Lábanův domov","Jákob zde žil a sloužil svému strýci. Lában s ním uzavřel dohodu o sedmi letech práce za Ráchel (Genesis 29,15–19). Přesnou podobu ani polohu domu Bible neuvádí."],[612,477,"Pastviny","Jákob pracoval pro Lábana sedm let a potom dalších sedm let. Později připomíná, že se o jeho stáda staral ve dne i v noci (Genesis 29,20.30; 31,38–41)."],[228,477,"Studna a napájení stád","Voda byla pro pastýře důležitá. U studny se Jákob poprvé setkal s Ráchel (Genesis 29,1–12). Není známo, kde přesně tato studna ležela."],[960,720,"Místo svatební hostiny","Lában svolal lidi z okolí a uspořádal hostinu. Večer přivedl k Jákobovi Leu místo Ráchel (Genesis 29,22–25). Po dokončení svatebního týdne s Leou se Jákob oženil také s Ráchel (Genesis 29,27–28)."]]}};
if(typeof abramMap!=='undefined')illustratedAtlasData.abram=abramMap;
if(typeof babelWorkshop!=='undefined')illustratedAtlasData.babel=babelWorkshop;
if(typeof noeAtlas!=='undefined')illustratedAtlasData.noe=noeAtlas;
if(typeof danielAtlas!=='undefined')illustratedAtlasData.daniel=danielAtlas;
if(typeof pavelAtlas!=='undefined')illustratedAtlasData.pavel=pavelAtlas;
if(typeof ebedAtlas!=='undefined')illustratedAtlasData['ebed-melech']=ebedAtlas;
if(typeof flightAtlas!=='undefined')illustratedAtlasData.flight=flightAtlas;
function atlasAspect(data){return Number.isFinite(data?.ratio)&&data.ratio>0?' style="aspect-ratio:'+data.ratio+'"':'';}
function atlasRouteOverlay(route){
 if(!route)return '';
 const d=escapeHtml(route);
 return '<svg class="viewer-map-route" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="viewer-map-route-outline" d="'+d+'"></path><path class="viewer-map-route-line" d="'+d+'"></path></svg>';
}
function renderIllustratedAtlas(id){
 const m=illustratedAtlasData[id];if(!m)return '';
 const atlasLink=atlasEntries().some(entry=>entry.id===id)?'<div class="game-buttons"><button type="button" class="btn alt" data-page="atlas-map" data-id="'+escapeHtml(id)+'">🗺️ Otevřít v Biblickém atlasu</button></div>':'';
 return '<section class="detail-box readable-block" id="'+(id==='elisa'?'map-explore':'story-atlas-'+id)+'"><div class="readable-head"><h2>'+escapeHtml(m.heading||'🗺️ Kde se příběh odehrává?')+'</h2>'+readerButton()+'</div><div class="readable-content"><p>'+escapeHtml(m.note)+'</p><div class="royal-map-interactive story-atlas-map"'+atlasAspect(m)+'><img class="royal-history-map"'+atlasAspect(m)+' src="assets/'+m.file+'" alt="'+escapeHtml(m.alt||m.title+' – orientační mapa')+'" data-map-viewer-title="'+escapeHtml(m.heading?m.title:'')+'" data-map-route="'+escapeHtml(m.route||'')+'" loading="lazy">'+atlasRouteOverlay(m.route)+m.points.map(([x,y,title,description],i)=>'<button type="button" class="royal-map-pin" style="left:'+(x/12)+'%;top:'+(y/9)+'%" data-atlas-point="'+i+'" data-viewer-map-title="'+escapeHtml(title)+'" data-viewer-map-text="'+escapeHtml(description)+'" aria-label="'+escapeHtml(title)+'" aria-expanded="false" aria-controls="story-atlas-detail-'+id+'">✦</button>').join('')+'</div><div class="royal-map-detail" id="story-atlas-detail-'+id+'" hidden aria-live="polite"></div><p>⭐ '+escapeHtml(m.viewerHint||'Klepni na hvězdičku nebo mimo značky pro zvětšení mapy.')+'</p><div class="facts-grid">'+m.points.map(p=>'<div><h3>📍 '+escapeHtml(p[2])+'</h3><p>'+escapeHtml(p[3])+'</p></div>').join('')+'</div>'+atlasLink+'</div></section>';
}
function bindIllustratedAtlas(id){
 const section=app.querySelector(id==='elisa'?'#map-explore':'#story-atlas-'+id),m=illustratedAtlasData[id];if(!section||!m)return;
 const detail=section.querySelector('.royal-map-detail'),buttons=[...section.querySelectorAll('[data-atlas-point]')];
 buttons.forEach(btn=>btn.onclick=()=>{const was=btn.getAttribute('aria-expanded')==='true';buttons.forEach(b=>b.setAttribute('aria-expanded','false'));if(was){detail.hidden=true;return;}const p=m.points[Number(btn.dataset.atlasPoint)];btn.setAttribute('aria-expanded','true');detail.innerHTML='<strong>📍 '+escapeHtml(p[2])+'</strong><p>'+escapeHtml(p[3])+'</p>';detail.hidden=false;});
}
function readerButton(text=''){return `<button type="button" class="read-chip" data-read-block aria-label="Přečíst tento blok" aria-pressed="false">🔊 Přečíst</button>`;}
function readableBlock(title,text,extra=''){return `<section class="readable-block"><div class="readable-head"><h3>${escapeHtml(title)}</h3>${readerButton()}</div><div class="readable-content">${extra||`<p>${escapeHtml(text)}</p>`}</div></section>`;}
function speakButtons(){return '';}
// Starší dokončené příběhy a výukové sady zachováme při prvním otevření nové verze.
function migrateRewards(){
 if(state.rewardsMigratedV15)return;
 for(const [id,score] of Object.entries(state.completed||{})){
   if(stories.some(st=>st.id===id))state.starAwards['story:'+id]=Math.max(state.starAwards['story:'+id]||0,20+2*Number(score||0));
 }
 for(const [key,done] of Object.entries(state.bookGames||{})){
   if(done&&key.split('-').length===3)state.starAwards['books:'+key]=Math.max(state.starAwards['books:'+key]||0,5);
 }
 state.rewardsMigratedV15=true;save();
}
migrateRewards();
if(!BIBLE_TRIAL_ONLY&&state.starAwards['ebed:ebed-detective']){
 state.starAwards['detective:ebed-cloth']=Math.max(Number(state.starAwards['detective:ebed-cloth'])||0,Number(state.starAwards['ebed:ebed-detective'])||0);
 delete state.starAwards['ebed:ebed-detective'];save();
}
function starsTotal(){return Object.values(state.starAwards||{}).reduce((sum,n)=>sum+Number(n||0),0)}
function grantStars(key,amount){
 if(key.startsWith('puzzle:')&&typeof puzzleStoryMode!=='undefined'&&puzzleStoryMode)markAdventure(puzzleStoryMode,'puzzle');
 const previous=state.starAwards[key]||0; if(amount>previous){state.starAwards[key]=amount;save();return amount-previous;}return 0;
}

// Navigace v0.8: skutečné kroky historie, vlastní tlačítko Zpět,
// bezpečný výchozí bod při spuštění přímo z ikony PWA či z odkazu.
const APP_ROUTE='biblicka-dobrodruzstvi-v16';
let routeDepth=0;
let isRestoring=false;
function screenSnapshot(){return {app:APP_ROUTE,page:current.page,id:current.id??null,chapter:elishaChapter,question:currentQuestion,correct:quizCorrect,bookTestament,bookMode,bookLevel,bookPicked:bookPicked.slice(),bookFeedback,depth:routeDepth};}
function routeUrl(s){
  const params=new URLSearchParams();
  if(s.id)params.set('id',s.id);
  if(s.page==='elisha'||s.page==='comic')params.set('chapter',String(s.chapter||0));
  if(s.page==='quiz')params.set('question',String(s.question||0));
  return '#/'+encodeURIComponent(s.page)+(params.size?'?'+params.toString():'');
}
function routeFromHash(){
  try {
    const raw=location.hash.startsWith('#/')?location.hash.slice(2):'';
    const [pagePart,query='']=raw.split('?');
    let page=decodeURIComponent(pagePart||'home');
    if(!['home','atlas','atlas-map','encyclopedia','encyclopedia-entry','history-timeline','history-event','global-search','topic','story','elisha','comic','malo-comic','sekera-comic','eutych-comic','ehud-comic','creation-comic','eden-comic','fall-comic','ladder-comic','jabbok-comic','reunion-comic','rachel-comic','wedding-comic','family-comic','flight-comic','eden-memory','royal-memory','mini-game','quiz','finish','profile','verses','library','books','book-games','book-game','book-shelf','book-extra','testament','book-list','book-detail','topic-section','play-hub','kufr','archaeology','play-category','play-quiz','detective','memory','puzzle','maze','timeline','jericho','ebed-comic','ebed-detective','ebed-gear','pavel-comic','daniel-comic','noe-comic','kain-comic','adam-comic','babel-comic','abram-comic'].includes(page))return null;
    const params=new URLSearchParams(query);
    if(page==='story'&&params.get('id')==='elisa')page='elisha';
    if(!BIBLE_TRIAL_ONLY&&page==='topic'&&params.get('id')==='patriarchove')page='topic-section';
    if(['story','quiz','finish'].includes(page)&&!stories.some(s=>s.id===params.get('id')))return null;
    if(page==='book-detail'&&(!params.has('id')||!/^\d+$/.test(params.get('id'))||Number(params.get('id'))>=bibleBooks.length))return null;
    if(page==='abram-comic'&&params.get('id')!=='abram')return null;
    if(page==='babel-comic'&&params.get('id')!=='babel')return null;
    if(page==='adam-comic'&&params.get('id')!=='adamovi-potomci')return null;
    if(page==='kain-comic'&&params.get('id')!=='kain')return null;
    if(page==='noe-comic'&&params.get('id')!=='noe')return null;
    if(page==='daniel-comic'&&params.get('id')!=='daniel')return null;
    if(page==='pavel-comic'&&params.get('id')!=='pavel')return null;
    if(['ebed-comic','ebed-detective','ebed-gear'].includes(page)&&params.get('id')!=='ebed-melech')return null;
    if(!trialRouteAllowed(page,params.get('id')))return null;
    return {app:APP_ROUTE,page,id:params.get('id'),chapter:Math.max(0,Math.min(3,Number(params.get('chapter'))||0)),question:Math.max(0,Number(params.get('question'))||0),correct:0};
  } catch {return null}
}
function restoreScreen(route){
  if(!trialRouteAllowed(route.page,route.id))route={...route,page:'home',id:null,depth:0};
  isRestoring=true;
  stopSpeech();selected=null;
  routeDepth=Math.max(0,Number(route.depth)||0);
  current={page:route.page==='story'&&route.id==='elisa'?'elisha':route.page||'home',id:route.id??undefined};
  if(trialRouteAllowed('story',current.id)&&['fall','ladder','rachel','wedding','family','flight','jabbok','reunion','ebed-melech','pavel','daniel','noe','kain','adamovi-potomci','babel','abram'].includes(current.id)&&['detective','puzzle','royal-memory'].includes(current.page)){
    if(state.completed?.[current.id]===undefined){current={page:'story',id:current.id};}
    else if(current.page==='detective'){playScope='unlocked';detectiveIndex=Math.max(0,detectiveAvailable().findIndex(c=>c.story===current.id));detectiveHints=1;detectiveGuess=null;}
    else if(current.page==='puzzle'){puzzleStoryMode=current.id;setupPuzzle(3);}
  }
  if(current.page==='play-quiz'&&playModes.some(m=>m[0]===current.id)){playMode=current.id;if(!activePlayQuestions.length)activePlayQuestions=taggedPlaySet();}
  elishaChapter=Math.max(0,Math.min(elishaAdventure.chapters.length-1,Number(route.chapter)||0));
  if(current.page==='story')restoreChapterBookmark(current.id);
  if(!BIBLE_TRIAL_ONLY&&['story','elisha'].includes(current.page)){const sid=current.page==='elisha'?'elisa':current.id;if(stories.some(s=>s.id===sid)){state.lastStoryId=sid;save();}}
  currentQuestion=Math.max(0,Math.min((stories.find(s=>s.id===current.id)?.questions?.length||1)-1,Number(route.question)||0));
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
  if(page==='story'&&id==='elisa')page='elisha';
  if(page==='topic'&&id==='patriarchove')page='topic-section';
  if(!trialRouteAllowed(page,id)){page='home';id=undefined;}
  stopSpeech();selected=null;
  current={page,id};
  if(page==='story'||page==='elisha'){const sid=page==='elisha'?'elisa':id;if(sid==='elisa'&&Number.isInteger(state.chapterBookmarks?.elisa))elishaChapter=Math.max(0,Math.min(elishaAdventure.chapters.length-1,state.chapterBookmarks.elisa));restoreChapterBookmark(sid);if(!BIBLE_TRIAL_ONLY&&stories.some(s=>s.id===sid)){state.lastStoryId=sid;save();}}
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
    case 'story':return {page:['abram','ladder','rachel','wedding','family','flight','jabbok','reunion'].includes(current.id)?'topic-section':'topic',id:stories.find(s=>s.id===current.id)?.topic||'hrdinove'};
    case 'elisha':return {page:'library'};
    case 'comic':return {page:'elisha'};
    case 'abram-comic':return {page:'story',id:'abram'};
    case 'babel-comic':return {page:'story',id:'babel'};
    case 'adam-comic':return {page:'story',id:'adamovi-potomci'};
    case 'kain-comic':return {page:'story',id:'kain'};
    case 'noe-comic':return {page:'story',id:'noe'};
    case 'daniel-comic':return {page:'story',id:'daniel'};
    case 'pavel-comic':return {page:'story',id:'pavel'};
    case 'ebed-comic':return {page:'story',id:'ebed-melech'};
    case 'ebed-detective':case 'ebed-gear':return {page:'finish',id:'ebed-melech'};
    case 'malo-comic':return {page:'story',id:'malomocni'};
    case 'sekera-comic':return {page:'story',id:'sekera'};
    case 'eutych-comic':return {page:'story',id:'eutychos'};
    case 'ehud-comic':return {page:'story',id:'ehud'};
    case 'creation-comic':return {page:'story',id:'creation'};
    case 'eden-comic':return {page:'story',id:'eden'};
    case 'fall-comic':return {page:'story',id:'fall'};
    case 'ladder-comic':return {page:'story',id:'ladder'};
 case 'jabbok-comic':return {page:'story',id:'jabbok'};case 'reunion-comic':return {page:'story',id:'reunion'};case 'rachel-comic':return {page:'story',id:'rachel'};case 'wedding-comic':return {page:'story',id:'wedding'};case 'family-comic':return {page:'story',id:'family'};case 'flight-comic':return {page:'story',id:'flight'};
    case 'eden-memory':return {page:'story',id:'eden'};
    case 'royal-memory':return {page:'story',id:current.id||'josias'};
    case 'book-game':return {page:'book-games',id:bookTestament};
    case 'book-shelf':return {page:'book-games',id:bookTestament};
    case 'book-extra':return {page:'book-games',id:bookTestament};
    case 'book-games':return {page:'books'};
    case 'play-quiz':case 'jericho':return {page:'play-hub'};
    case 'mini-game':case 'kufr':case 'archaeology':return {page:'play-hub'};
    case 'play-category':return {page:'play-hub'};
    case 'play-hub':return {page:'home'};
    case 'detective':case 'puzzle':if(['ebed-melech','pavel','daniel','noe','kain','adamovi-potomci','babel','abram'].includes(current.id))return {page:'story',id:current.id};
    case 'memory':case 'maze':case 'timeline':return {page:'play-hub'};
    case 'topic-section':return {page:'testament',id:Object.values(themeSections).flat().find(r=>r[2]===current.id)&&themeSections.SZ.some(r=>r[2]===current.id)?'SZ':'NZ'};
    case 'book-detail':return {page:'book-list',id:bookTestament};
    case 'book-list':return {page:'books'};
    case 'testament':return {page:'books'};
    case 'encyclopedia-entry':return {page:'encyclopedia'};
    case 'history-event':return {page:'history-timeline'};
    case 'global-search':case 'history-timeline':case 'encyclopedia':return {page:'home'};
    case 'atlas-map':return {page:'atlas',id:'all'};
    case 'atlas':case 'books':case 'library':return {page:'home'};
    default:return {page:'home'};
  }
}
function goBack(){
  if(typeof imageDialog!=='undefined'&&imageDialog){closeImageViewer();return;}
  if(dismissStoryDetail())return;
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
  allowAppExit=true;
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
function completedCount(){return Object.keys(state.completed||{}).filter(id=>!BIBLE_TRIAL_ONLY||trialStoryIds.has(id)).length}
function render(){
  if(!BIBLE_TRIAL_ONLY&&typeof renderKufr==='function'){if(current.page==='kufr')renderKufr();else kufrPause();}
  document.getElementById('profile-name').textContent=state.name||'Host';updateBackButton();
  if(trialRouteAllowed('story','abram')&&typeof renderAbramComic==='function'&&current.id==='abram'&&current.page==='abram-comic')renderAbramComic();
  if(trialRouteAllowed('story','babel')&&typeof renderBabelComic==='function'&&current.id==='babel'&&current.page==='babel-comic')renderBabelComic();
  if(trialRouteAllowed('story','adamovi-potomci')&&typeof renderAdamComic==='function'&&current.id==='adamovi-potomci'&&current.page==='adam-comic')renderAdamComic();
  if(trialRouteAllowed('story','kain')&&typeof renderKainComic==='function'&&current.id==='kain'&&current.page==='kain-comic')renderKainComic();
  if(trialRouteAllowed('story','noe')&&typeof renderNoeComic==='function'&&current.id==='noe'&&current.page==='noe-comic')renderNoeComic();
  if(!BIBLE_TRIAL_ONLY&&typeof renderDanielComic==='function'&&current.id==='daniel'&&current.page==='daniel-comic')renderDanielComic();
  if(!BIBLE_TRIAL_ONLY&&typeof renderPavelComic==='function'&&current.id==='pavel'&&current.page==='pavel-comic')renderPavelComic();
  if(!BIBLE_TRIAL_ONLY&&typeof renderEbedComic==='function'&&current.id==='ebed-melech'&&current.page==='ebed-comic')renderEbedComic();
  if(!BIBLE_TRIAL_ONLY&&typeof renderEbedChallenge==='function'&&current.id==='ebed-melech'&&['ebed-detective','ebed-gear'].includes(current.page))renderEbedChallenge(current.page);
  if(current.page==='atlas')renderAtlas(current.id);if(current.page==='atlas-map')renderAtlasMap(current.id);
  if(current.page==='global-search'&&!BIBLE_TRIAL_ONLY&&typeof bdRenderSearch==='function')bdRenderSearch();
  if(current.page==='history-timeline')renderHistoryTimeline(current.id);if(current.page==='history-event')renderHistoryEvent(current.id);
  if(current.page==='encyclopedia')renderEncyclopedia();if(current.page==='encyclopedia-entry')renderEncyclopediaEntry(current.id);
  if(current.page==='archaeology'&&!BIBLE_TRIAL_ONLY)renderArchaeology();if(current.page==='jericho')renderJericho();if(current.page==='play-hub')renderPlayHub();if(current.page==='play-category')renderPlayCategory(current.id);
  if(current.page==='mini-game'){
    if(BIBLE_TRIAL_ONLY&&trialUpcomingGames.has(current.id)){
     const game=miniCatalog[current.id];
     app.innerHTML=renderBibleBanner(game.title,game.art,{caption:'Připravuje se'})+'<p class="empty-card">Tuhle hru teprve chystáme.</p><button class="btn alt" data-page="play-category" data-id="quick">Zpět k rychlým hrám</button>';
    }else renderMiniGame();
  }
  if(current.page==='detective')renderDetective();if(current.page==='memory')renderMemory();if(current.page==='puzzle')renderPuzzle();if(current.page==='maze')renderMaze();if(current.page==='timeline')renderTimeline();if(current.page==='play-quiz')renderPlayQuiz();if(current.page==='library')renderLibrary();if(current.page==='books')renderBooks();if(current.page==='book-games')renderBookGames(current.id);if(current.page==='book-game')renderBookGame();if(current.page==='book-shelf')renderBookShelf();if(current.page==='book-extra')renderBookExtra();if(current.page==='testament')renderTestament(current.id);if(current.page==='topic-section')renderTopicSection(current.id);if(current.page==='book-list')renderBookList(current.id);if(current.page==='book-detail')renderBookDetail(current.id);if(current.page==='elisha')renderElisha();if(current.page==='comic')renderComic();if(current.page==='malo-comic')renderMaloComic();if(current.page==='sekera-comic')renderSekeraComic();if(current.page==='eutych-comic')renderEutychComic();if(current.page==='ehud-comic')renderEhudComic();if(current.page==='creation-comic')renderCreationComic();if(current.page==='eden-comic')renderEdenComic();if(current.page==='fall-comic')renderFallComic();if(current.page==='ladder-comic'&&trialRouteAllowed('story','ladder'))renderLadderComic();if(current.page==='jabbok-comic'&&trialRouteAllowed('story','jabbok'))renderJabbokComic();if(current.page==='reunion-comic'&&trialRouteAllowed('story','reunion'))renderReunionComic();if(current.page==='rachel-comic'&&trialRouteAllowed('story','rachel'))renderRachelComic();if(current.page==='wedding-comic'&&trialRouteAllowed('story','wedding'))renderWeddingComic();if(current.page==='family-comic'&&trialRouteAllowed('story','family'))renderFamilyComic();if(current.page==='flight-comic'&&trialRouteAllowed('story','flight'))renderFlightComic();if(current.page==='eden-memory')renderEdenMemory();if(current.page==='royal-memory'){if(current.id&&royalGames[current.id]&&royalMemoryId!==current.id){royalMemoryConfigured=false;royalMemoryPrepare(current.id);}renderRoyalMemory();}if(current.page==='verses')renderVerses();if(current.page==='home')renderHome();if(current.page==='topic')renderTopic(current.id);if(current.page==='story')renderStory(current.id);if(current.page==='quiz')renderQuiz(current.id);if(current.page==='finish')renderFinish(current.id);if(current.page==='profile')renderProfile();
  if(typeof bdDecorateScreen==='function')bdDecorateScreen();
  if(['play-hub','play-quiz','books','book-games','book-shelf','book-extra','book-list','book-detail','book-game','testament','topic-section','profile','verses','quiz','finish'].includes(current.page))app.insertAdjacentHTML('afterbegin',speakButtons());
  if(BIBLE_TRIAL_ONLY){
    app.querySelectorAll('[data-page]').forEach(el=>{
      if(!trialRouteAllowed(el.dataset.page,el.dataset.id??null))el.remove();
    });
  }
}
const themeSections={
 SZ:[['🌱','Počátky: stvoření až Bábel','pocatky',['creation','eden','fall','kain','adamovi-potomci','noe','babel']],['🏕️','Patriarchové a putování','patriarchove',['abram','ladder','rachel','wedding','family','flight','jabbok','reunion']],['🌊','Egypt, Mojžíš a exodus','exodus',[]],['⚔️','Jozue a soudci','soudci',['ehud']],['👑','Králové a královny','kralove',['josias','mefiboset']],['🔥','Proroci a jejich příběhy','proroci',['daniel','elisa','josias','mefiboset','malomocni','sekera','ebed-melech']],['🏛️','Zajetí a návrat','zajeti',[]],['🎵','Moudrost, žalmy a poezie','moudrost',[]]],
 NZ:[['🌟','Ježíšovo narození a dětství','narozeni',[]],['💧','Ježíšův život a zázraky','zazraky',[]],['🌾','Podobenství a učení','podobenstvi',[]],['❤️','Poslední týden a vzkříšení','vzkriseni',[]],['🕊️','První křesťané','prvnicirkev',[]],['⛵','Apoštolové a Pavlovy cesty','apostolove',['pavel','eutychos']],['✉️','Dopisy první církve','dopisy',[]],['🌅','Zaslíbení a naděje','nadeje',[]]]
};

/* Biblický atlas – stejná obrazová data jako v příbězích a knihách. */
const atlasRegistry=[["daniel","Daniel","Babylon za Danielových časů","daniel-babylon-map.webp","story",6],["pavel","Skutky apoštolů","Pavlova plavba a ztroskotání","pavel-map.webp","story",27],["ebed-melech","Jeremjáš","Záchrana z bahna: Jeruzalém","ebed-jerusalem-map.webp","story",38],["genesis","Genesis","Abrahamova cesta","map-genesis.webp","book",0],["ladder","Genesis","Jákobova cesta do Cháranu","ladder-map.webp","story",28],["rachel","Genesis","Jákob a Ráchel u studny","rachel-map.webp","story",29],["wedding","Genesis","Lábanova usedlost a okolí Cháranu","wedding-map.webp","story",29],["family","Genesis","Jákobova rodina a stáda","family-map.webp","story",30],["jabbok","Genesis","Jákob u řeky Jabok","jabbok-map.webp","story",32],["reunion","Genesis","Setkání Jákoba s Ezauem","reunion-map.webp","story",33],["exodus","Exodus","Cesta z Egypta","map-exodus.webp","book",0],["leviticus","Leviticus","Stan setkávání a jeho vybavení","leviticus-sanctuary.webp","book",0],["numeri","Numeri","Od Sinaje k Jordánu","map-numeri.webp","book",0],["jozue","Jozue","Mapa Jozuova příběhu","map-jozue.webp","book",0],["ehud","Soudců","Ehúd – levoruký zachránce","ehud-map.webp","story",3],["rut","Rút","Z Moábu do Betléma","map-rut.webp","book",0],["first-samuel","1. Samuelova","Samuel a David","map-first-samuel.webp","book",0],["second-samuel","2. Samuelova","Davidovo království","map-second-samuel.webp","book",0],["mefiboset","2. Samuelova","David a Mefíbóšet","royal-mefiboset-map.webp","story",9],["first-kings","1. Královská","Chrám a rozdělené království","map-first-kings.webp","book",0],["second-kings","2. Královská","Elíšovy příběhy a judští králové","map-second-kings.webp","book",0],["sekera","2. Královská","Plovoucí sekera","sekera-map.webp","story",6],["elisa","2. Královská","Elíša a neviditelné vojsko","elisha-map.webp","story",6],["malomocni","2. Královská","Čtyři malomocní","malo-map.webp","story",6],["josias","2. Královská","Jošijáš a kniha Zákona","royal-josias-map.webp","story",22],["first-chronicles","1. Paralipomenon","Mapa Davidovy vlády","map-first-chronicles.webp","book",0],["second-chronicles","2. Paralipomenon","Mapa chrámu a judských králů","map-second-chronicles.webp","book",0],["ezra","Ezdráš","Návrat z Babylonu","map-ezra.webp","book",0],["nehemiah","Nehemjáš","Hradby Jeruzaléma","map-nehemiah.webp","book",0],["esther","Ester","Palác v Súsách","map-esther.webp","book",0],["job","Jób","Země Úc a okolní krajina","map-job.webp","book",0],["psalms","Žalmy","Místa, o kterých se zpívá v Žalmech","map-psalms.webp","book",0],["proverbs","Přísloví","Kreslený plán města moudrosti","map-proverbs.webp","book",0],["ecclesiastes","Kazatel","Kreslená krajina pod sluncem","map-ecclesiastes.webp","book",0],["song-of-songs","Píseň písní","Místa, o kterých se zpívá v Písni písní","map-song-of-songs.webp","book",0],["eutychos","Skutky apoštolů","Eutychos – večer plný překvapení","eutych-map.webp","story",20]];
const atlasLegacyPoints={"ebed-melech":[[52.5,57.5,"Jeruzalém","Záchrana se odehrála ve městě na strážním nádvoří. Přesné místo jímky zde nevyznačujeme."]],"ladder":[[19,77,"Beer-šeba","Odtud Jákob vyrazil."],[40,51,"Bét-el","Místo snu o žebříku."],[80,14,"Cháran","Cíl jeho putování."]],"jabbok":[[35.3,43.2,"Machanajim","Oblast setkání s Božími posly; poloha nejistá."],[77,48,"Jabok","Řeka, kterou Jákobova rodina překročila."],[62.7,51.7,"Penúel","Místo nočního zápasu, přibližná oblast."],[12,57,"Jordán","Řeka západně od oblasti Jaboku."]],"reunion":[[57.7,26.8,"Penúel / Jabok","Oblast předchozího nočního zápasu."],[37.3,33.6,"Sukót","Jákob tu postavil dům a přístřešky."],[13.8,29.8,"Šekem","Místo zakoupeného pozemku a oltáře."],[85.8,42.4,"Seír","Oblast, kam se vrátil Ezau."]]};
const atlasDescriptions={
  "daniel":"Malovaný pohled na Babylon u Eufratu ukazuje známé stavby, které už tehdy stály ve městě. Přesná poloha lví jámy není známa.",
  "pavel":"Mapa sleduje Pavlovu plavbu z Cesareje přes Sidon, Myru a Krétu až na Maltu. Tečky znázorňují jen přibližný směr, kterým loď unášela bouře. Přesná trasa ani místo ztroskotání nejsou známé.",
  "ebed-melech":"Malovaná mapa Jeruzaléma ukazuje Chrámovou horu, Davidovo město a Kidronské údolí. Přesná poloha cisterny, z níž Ebed-melech pomohl Jeremjáše vytáhnout, není známá.",
  "genesis": "Abrahamova rodina se vydala z Uru do Cháranu, kde nějakou dobu žila. Když Bůh Abrahama povolal, pokračoval se svou rodinou do Kanaánu. Mapa ukazuje Šekem, Bét-el, Hebron i Egypt, kam Abraham odešel v době hladu. Pomáhá představit si, jak daleko se jeho rodina dostala od svého původního domova. Jde o výběr míst, nikoli přesný záznam celé cesty.",
  "ladder": "Jákob opustil svůj domov v Beer-šebě a vydal se za příbuznými do vzdáleného Cháranu. Cestou přenocoval na místě, které pojmenoval Bét-el, a ve snu viděl žebřík sahající k nebi. Mapa spojuje jeho výchozí místo, místo důležitého snu a cíl putování v severní Mezopotámii.",
  "rachel": "Po dlouhé cestě dorazil Jákob do okolí Cháranu, kde u studny potkal pastýře a potom Ráchel s otcovým stádem. Pomohl napojit ovce a dozvěděl se, že našel rodinu své matky. Mapa přibližuje krajinu, v níž se toto setkání odehrálo, i vztah mezi studnou, pastvinami a Lábanovým domovem. Jejich přesné polohy neznáme.",
  "wedding": "Jákob zůstal u Lábana v okolí Cháranu a pracoval pro něj jako pastýř. Právě zde se odehrály události kolem jeho sňatku s Leou a Ráchel a začal nový život jeho rodiny. Mapa ukazuje prostředí usedlosti, pastvin, studny a svatební hostiny. Je to názorná představa tehdejšího života, nikoli plán skutečné vesnice.",
  "family": "V okolí Cháranu se Jákobova rodina rozrůstala a Jákob se staral o Lábanova stáda. Mapa propojuje rodinný domov, pšeničné pole, pastviny a napajedla s místem odděleného stáda. Pomáhá pochopit, proč byl život rodiny tak úzce spojen s chovem zvířat a jakou roli hrála vzdálenost mezi stády. Přesné rozmístění těchto míst není známé.",
  "jabbok": "Při návratu do Kanaánu se Jákob obával setkání se svým bratrem Ezauem. V oblasti Machanajim potkal Boží posly a později nechal rodinu překročit řeku Jabok. U této řeky prožil noční zápas a dostal nové jméno Izrael. Na mapě uvidíš Jabok, oblast Penúelu a jejich polohu vzhledem k Jordánu.",
  "reunion": "Po nočním zápase u Jaboku se Jákob konečně setkal s Ezauem a bratři se smířili. Ezau se vrátil do oblasti Seíru, zatímco Jákob zamířil do Sukótu a později k Šekemu, kde koupil pozemek. Mapa pomáhá rozlišit místa spojená se setkáním a další putování obou bratrů. Přesný průběh jejich cest neznáme.",
  "exodus": "Izraelité žili v Egyptě, kde se dostali do otroctví. Pod Mojžíšovým vedením vyšli z Ramesesu přes Sukót, překročili moře a putovali pouští přes místa jako Mara a Elím až k Sinaji, kde přijali Desatero. Mapa ukazuje hlavní zastávky jejich cesty za svobodou. Přesné umístění přechodu přes moře a některých zastávek zůstává nejisté.",
  "leviticus": "Ilustrovaný řez stanem setkávání ukazuje nádvoří, svatyni a svatyni svatých. Klepnutím na číslo zjistíš, k čemu vybraný předmět sloužil.",
  "numeri": "Po odchodu od hory Sinaj putovali Izraelité přes pouštní oblasti do Kádeše. Po letech putování se přes oblast hory Hor dostali k Moábu a nakonec na Moábské pláně naproti zaslíbené zemi. Mapa ukazuje vybrané zastávky a pomáhá pochopit, že cesta popsaná v knize Numeri nebyla krátkým přímým pochodem.",
  "jozue": "Po Mojžíšově smrti vedl Jozue izraelský lid přes Jordán do Kanaánu. Mapa ukazuje Jericho a Aj, ale také Šílo, kde stál stan setkávání, a Šechem, kde Jozue svolal lid k obnově smlouvy. Díky ní si můžeš představit, jak se příběh posouvá od vstupu do země k životu v ní.",
  "ehud": "Izraelité byli pod nadvládou moábského krále Eglóna. Ehúd přinesl králi poplatek a potom svolal Izraelity v Efrajimském pohoří, aby obsadili brody Jordánu. Mapa ukazuje Moáb na východ od Mrtvého moře, oblast Jericha, Efrajimské pohoří a důležitý přechod přes řeku. Přesné místo králova sídla ani brodů není známo.",
  "rut": "Noemi a Rút se vydaly z Moábu do Betléma, kde Noemi dříve žila. Rút tam sbírala klasy na Boázově poli a u městské brány se později rozhodovalo o budoucnosti jejich rodiny. Mapa propojuje cestu do Betléma s místy, která hrála důležitou roli v jejich novém životě. Přesnou trasu z Moábu Bible nepopisuje.",
  "first-samuel": "Mapa spojuje důležitá místa života Samuela, Saula a Davida. V Šílu Samuel sloužil u kněze Elího, v Betlémě žil mladý David a v údolí Ela se odehrál jeho zápas s Goliášem. En-gedi připomíná Davidův útěk před Saulem a hora Gilboa Saulovu poslední bitvu. Nejde o jedinou cestu, ale o přehled různých událostí.",
  "second-samuel": "David se stal králem nejprve v Hebronu a potom vládl z Jeruzaléma. Mapa ukazuje také jeho rodný Betlém, Machanajim, kam se uchýlil během Abšalómovy vzpoury, a Jordán spojený s jeho útěkem a návratem. Pomáhá sledovat proměny Davidova království i místa jeho těžkých životních zkoušek.",
  "mefiboset": "Mefíbóšet, syn Jónatana, žil v Ló-debáru, v oblasti spojované s Gileádem na východ od Jordánu. Král David pro něj poslal a přijal ho do svého dvora v Jeruzalémě. Mapa přibližuje vzdálenost mezi prostředím, v němž Mefíbóšet žil, a královským městem, kde dostal nové místo u Davidova stolu. Přesnou polohu Ló-debáru neznáme.",
  "first-kings": "Mapa ukazuje místa spojená se Šalomounem a dobou rozděleného království. Jeruzalém připomíná stavbu chrámu, Týr spolupráci při jeho budování a Samaří život severního království. Karmel a Jizreel jsou spojeny s prorokem Eliášem a králem Achabem. Jednotlivá místa patří k různým příběhům a obdobím.",
  "second-kings": "Tato mapa spojuje příběhy proroka Elíši s dějinami izraelských a judských králů. Damašek, Šunem, Samaří a Jericho připomínají události z Elíšovy služby, zatímco Jeruzalém a Lakiš pomáhají porozumět pozdějším dějinám Judy. Místa netvoří jednu společnou trasu, ale ukazují, v jaké krajině se různé události knihy odehrávaly.",
  "sekera": "Elíšovi žáci se vydali k Jordánu, aby si postavili větší obydlí. Při práci jednomu z nich spadla vypůjčená železná sekera do vody. Mapa ukazuje řeku Jordán mezi Galilejským jezerem a Mrtvým mořem a pomáhá zasadit příběh do okolní krajiny. Bible neuvádí přesné místo zázraku.",
  "elisa": "Aramejské vojsko obklíčilo město Dótan, kde pobýval prorok Elíša. Bůh ukázal Elíšovu služebníkovi neviditelné vojsko a Elíša potom přivedl nepřátelské vojáky do Samaří. Mapa ukazuje tato dvě hlavní města i širší krajinu izraelského království a jeho sousedů. Přesný průběh vojenské cesty není známý.",
  "malomocni": "Samaří bylo obleženo aramejským vojskem a jeho obyvatelé trpěli hladem. Čtyři malomocní muži se vydali z města do nepřátelského tábora, který našli opuštěný, a vrátili se oznámit dobrou zprávu. Mapa pomáhá představit si vztah mezi městem, jeho branou a táborem. Přesnou polohu tábora ani cestu mužů neznáme.",
  "josias": "Král Jošijáš vládl v Jeruzalémě, kde byla při opravách chrámu nalezena kniha Zákona. Rozhodl se obnovit službu Bohu a odstranil místa modloslužby, mimo jiné v Bét-elu. Mapa ukazuje hlavní místa jeho vlády a také Megido, spojené s jeho posledním tažením. Přibližuje rozsah událostí od Jeruzaléma na sever.",
  "first-chronicles": "Mapa přibližuje počátky Davidovy vlády, od Saulovy poslední bitvy na hoře Gilboa přes Hebron až k Jeruzalému. Gibeon připomíná tehdejší místo bohoslužby a Týr spolupráci při Davidových stavbách a přípravách. Jednotlivá místa pomáhají porozumět tomu, jak kniha vypráví o království a přípravě chrámu.",
  "second-chronicles": "Pět míst připomíná Šalomounovu modlitbu v Gibeonu, jeruzalémský chrám, Jošafatovu výpravu u Tekoy, asyrské ohrožení z Lachiše a poslední bitvu Jošiáše u Megida.",
  "ezra": "Mapa ukazuje Babylon, odkud se vracely výpravy do Jeruzaléma, a také Samaří a Ekbatanu, které známe z příběhů o královských dopisech. Polohu Ahavy ani přesnou trasu návratu dnes neznáme.",
  "nehemiah": "Plán ukazuje šest bran spojených s opravami hradeb. U Vodní brány Ezdráš veřejně čte Písmo a kolem některých bran vedou děkovné průvody. Rozmístění bran je orientační.",
  "esther": "Kresba přibližuje perský palác v Súsách. Najdeš tu bránu, kde Mordechaj dostával zprávy, vnitřní dvoranu, odkud Ester vstoupila před krále, i místa spojená s hostinami. Rozmístění scén je orientační.",
  "job": "Mapa ukazuje Mrtvé moře, oblast Edomu, možnou širší oblast země Úc a oázu Tema. Přibližuje krajinu, kterou připomínají Jóbovy rozhovory a básně. Přesná poloha Jóbova domova zůstává neznámá.",
  "psalms": "Kreslená mapa spojuje pět míst z různých žalmů. Připomíná vysvobození z Egypta, řeku Jordán, Jeruzalém s horou Sion, rosu z Hermonu a zajetí v Babylonu.",
  "proverbs": "Kreslený plán starověkého města přibližuje obrazy z Přísloví. U brány volá Moudrost, dům připomíná její pozvání, tržiště poctivé závaží, hradby sebeovládání a vinice trpělivou péči.",
  "ecclesiastes": "Ilustrovaná krajina spojuje pět obrazů z Kazatele. Řeka připomíná koloběh přírody, zahrada radost z obyčejných darů, cesta pomoc druhých, pole odvahu zasít a studna křehkost života.",
  "song-of-songs": "Kreslená mapa spojuje pět míst, z nichž si Píseň písní půjčuje obrazy. Ukazuje Libanon s cedry a bystřinami, Karmel u pobřeží, Jeruzalém, oázu En-gedi a Chešbon s nádržemi.",
  "eutychos": "Při své misijní cestě se apoštol Pavel zastavil v přístavním městě Troada. Tam při večerním setkání mladík Eutychos vypadl z okna a byl zachráněn. Mapa ukazuje Troadu u Egejského moře a nedaleký Assos, kam Pavel později pokračoval. Přesné místo domu, v němž se věřící sešli, není známé."
};
// Pouze skutečně dostupné samostatné příběhy související s přehledovou mapou.
const atlasRelatedStories={'second-samuel':['mefiboset'],'second-kings':['sekera','elisa','malomocni','josias']};
function atlasEntries(){
 const entries=new Map(atlasRegistry.map(row=>[row[0],row]));
 // New story maps join the Atlas from their own shared map data, not a second registry entry.
 for(const [id,data] of Object.entries(illustratedAtlasData)){
  if(data.atlas&&data.file)entries.set(id,[id,data.atlas.book,data.title,data.file,'story',data.atlas.chapter]);
 }
 return [...entries.values()].map(([id,book,title,file,kind,chapter])=>{
  const data=kind==='story'?illustratedAtlasData[id]:null;
  const index=bibleBooks.findIndex(b=>b.name===book);
  return {id,book,title,file:data?.file||file,kind,chapter,index,testament:bibleBooks[index]?.testament,illustration:!!data?.atlas?.illustration,alt:data?.alt};
 }).filter(m=>m.index>=0).sort((a,b)=>a.index-b.index||a.chapter-b.chapter);
}
function atlasStoryInfo(m){
 const existing=illustratedAtlasData[m.id];
 if(existing)return {note:existing.note,ref:existing.ref,route:existing.route,ratio:existing.ratio,points:existing.points.map(([x,y,title,text])=>[x/12,y/9,title,text])};
 const royal=typeof royalMapDetails==='undefined'?null:royalMapDetails[m.id];
 const note='Orientační ilustrovaná mapa. Přesná poloha některých míst a průběh cest nejsou jisté; mapa není v měřítku.';
 return {note,ref:stories.find(s=>s.id===m.id)?.ref||m.book+' '+m.chapter,points:royal?royal.map(p=>[p.x,p.y,p.title,p.detail]):atlasLegacyPoints[m.id]||[]};
}

const atlasJourneyPoints={
 genesis:[
  ["ur", "Ur", "Genesis 11,28–31", "Začátek rodinného putování. Umístění biblického Uru není mezi badateli zcela jednoznačné.", 85, 78],
  ["haran", "Cháran", "Genesis 11,31–12,4", "Abraham zde pobýval s rodinou, než se vydal směrem do Kanaánu.", 58, 17],
  ["sichem", "Šekem", "Genesis 12,6–7", "Bůh podle příběhu Abrahamovi zaslíbil zemi a Abraham postavil oltář.", 39, 43],
  ["betel", "Bét-el", "Genesis 12,8", "Abraham si rozložil stan mezi Bét-elem a Ajem a vystavěl oltář.", 38, 59],
  ["hebron", "Hebron", "Genesis 13,18", "V oblasti Mamre Abraham pobýval a postavil oltář.", 34, 77],
  ["egypt", "Egypt", "Genesis 12,10–20", "Abraham sem odešel kvůli hladu v Kanaánu.", 12, 86]
 ],
 exodus:[
  ["gosen", "Gošen", "Exodus 8,22; 9,26", "Oblast v Egyptě spojená s pobytem Izraelitů.", 17, 26],
  ["rameses", "Rameses", "Exodus 12,37", "Biblické výchozí místo při odchodu z Egypta.", 24, 42],
  ["sukot", "Sukót", "Exodus 12,37; 13,20", "Jedna z prvních zastávek na cestě.", 32, 58],
  ["more", "Přechod moře", "Exodus 14", "Přesná lokalita není známa; obrázek je pouze orientační.", 41, 79, "Přechod přes moře"],
  ["mara", "Mara", "Exodus 15,23–25", "Voda zde byla hořká; poloha je historicky nejistá.", 66, 54],
  ["elim", "Elím", "Exodus 15,27", "Bible zmiňuje dvanáct pramenů a sedmdesát palem.", 73, 73],
  ["sinaj", "Sinaj", "Exodus 19–20", "Místo smlouvy a přijetí Desatera; jeho přesná identifikace je sporná.", 79, 30]
 ]
};
const atlasJourneyRoutes={
 genesis:'M85 78 Q82 36 58 17 Q44 22 39 43 L38 59 L34 77 Q24 77 12 86',
 exodus:'M17 26 L24 42 L32 58 Q47 68 41 79 L66 54 L73 73 L79 30'
};

function detailedBookGuide(name){
 return pentateuchGuides[name]||historicalBookGuides[name]||wisdomBookGuides[name]||prophetGuides[name];
}

function atlasBookMapItem(m){
 const src='assets/'+m.file, text=atlasDescriptions[m.id]||'';
 const legacy=atlasJourneyPoints[m.id], guide=detailedBookGuide(m.book);
 let points, route=atlasJourneyRoutes[m.id];
 if(legacy){
  points=legacy.map(([,label,ref,description,x,y,title=label])=>({x,y,title,label,text:ref+' · '+description}));
 }else if(m.id==='leviticus'){
  points=leviticusSanctuary.map(([title,references,passages,text],index)=>{
   const [x,y]=leviticusSanctuaryMarkers[index];
   const labels=references.split(' · ');
   return {x,y,title,text,label:String(index+1),passages:passages.split(' ').map((passage,i)=>[passage,labels[i]])};
  });
 }else{
  const map=guide.interactive;
  points=map.points.map(({x,y,name,text,passages,labelOffset})=>({x,y,title:name,label:name,text,passages,labelOffset}));
  if(map.showRoute!==false)route='M'+points.map(({x,y})=>x+' '+y).join(' L');
 }
 return {src,alt:m.title,title:m.title,text,map:true,bookMap:true,points,route};
}

function atlasGallery(){
 return atlasEntries().map(m=>m.kind==='book'?{...atlasBookMapItem(m),atlas:true}:{
  src:'assets/'+m.file,alt:m.alt||m.title,title:m.title,text:atlasDescriptions[m.id]||atlasStoryInfo(m).note,map:true,atlas:true,route:atlasStoryInfo(m).route,
  points:atlasStoryInfo(m).points.map(([x,y,title,text])=>({x,y,title,text}))
 });
}
function openAtlasGallery(id){
 const all=atlasEntries(),n=all.findIndex(m=>m.id===id);
 if(n>=0)openImageViewer(atlasGallery(),n);
}

function atlasBookMap(m){
 if(m.id==='leviticus')return renderLeviticusSanctuary();
 if(m.id==='genesis'||m.id==='exodus'){
  const t=document.createElement('template');t.innerHTML=m.id==='genesis'?genesisEnrichment():exodusEnrichment();
  return t.content.querySelector('.illustrated-journey-map')?.closest('.genesis-speak-content')?.innerHTML||'';
 }
 const guide=detailedBookGuide(m.book);
 return guide?.interactive?.points?bookJourneyMap(guide):'';
}
function renderAtlas(scope){
 const all=atlasEntries(),filter=['SZ','NZ'].includes(scope)?scope:'all',items=all.filter(m=>filter==='all'||m.testament===filter);
 const groups=[...new Set(items.map(m=>m.book))];
 app.innerHTML=renderBibleBanner('🗺️ Biblický atlas','tile-atlas.webp',{variant:'atlas-banner-art',caption:'Prozkoumej místa biblických příběhů, mapy i názorná schémata. Vše je seřazeno podle knih Bible.'})+
 '<div class="book-filter-chips atlas-filters" role="group" aria-label="Vyber část Bible">'+[['all','Všechny položky'],['SZ','Starý zákon'],['NZ','Nový zákon']].map(([id,label])=>'<button type="button" class="btn alt" data-page="atlas" data-id="'+id+'" aria-pressed="'+(filter===id)+'">'+label+' · '+all.filter(m=>id==='all'||m.testament===id).length+'</button>').join('')+'</div>'+
 '<p class="atlas-count">'+items.length+' položek · '+groups.length+' biblických knih</p>'+
 groups.map(book=>'<section class="atlas-group"><h2>'+escapeHtml(book)+'</h2><div class="atlas-grid">'+items.filter(m=>m.book===book).map(m=>'<button type="button" class="atlas-tile" data-page="atlas-map" data-id="'+m.id+'"><img src="assets/'+m.file+'" loading="lazy" decoding="async" alt=""><span><small>'+ (m.illustration?'Schéma příběhu':m.kind==='book'?'Mapa knihy':'Mapa příběhu')+'</small><strong>'+escapeHtml(m.title)+'</strong></span></button>').join('')+'</div></section>').join('');
}

function atlasInternalLinks(m){
 const ids=m.kind==='story'?[m.id]:(typeof bdStoriesForBook==='function'?bdStoriesForBook(m.index).map(s=>s.id):(atlasRelatedStories[m.id]||[]));
 const related=ids.map(id=>stories.find(s=>s.id===id)).filter(Boolean);
 const storyLinks=related.map(s=>'<button type="button" class="btn" data-page="'+(s.id==='elisa'?'elisha':'story')+'" data-id="'+escapeHtml(s.id)+'">📚 '+(m.kind==='story'?'Otevřít příběh: ':'Související příběh: ')+escapeHtml(s.name)+'</button>').join('');
 return '<div class="atlas-source-links"><button type="button" class="btn alt" data-page="book-detail" data-id="'+m.index+'">📖 Otevřít knihu v knihovně: '+escapeHtml(m.book)+'</button>'+storyLinks+'</div>';
}
function renderAtlasMap(id){
 const all=atlasEntries(),n=all.findIndex(m=>m.id===id);if(n<0){renderAtlas('all');return;}
 const m=all[n],info=m.kind==='story'?atlasStoryInfo(m):null;
 const storyMap=info?'<div class="royal-map-interactive story-atlas-map"'+atlasAspect(info)+'><img class="royal-history-map"'+atlasAspect(info)+' src="assets/'+m.file+'" alt="'+escapeHtml(m.alt||m.title)+'">'+atlasRouteOverlay(info.route)+info.points.map(([x,y,title,text],i)=>'<button type="button" class="royal-map-pin" style="left:'+x+'%;top:'+y+'%" data-atlas-gallery-point="'+i+'" data-viewer-map-title="'+escapeHtml(title)+'" data-viewer-map-text="'+escapeHtml(text)+'" aria-label="'+escapeHtml(title)+'" aria-expanded="false" aria-controls="atlas-place-detail">✦</button>').join('')+'</div><div class="royal-map-detail" id="atlas-place-detail" hidden aria-live="polite"></div><p>⭐ Klepni na hvězdičku nebo na obrázek pro zvětšení.</p>':'';
 const details=info?'<section class="detail-box"><div class="readable-block"><div class="readable-head"><h2>'+ (m.illustration?'🔎 Podrobnosti obrázku':'📍 Místa na mapě')+'</h2>'+readerButton()+'</div><div class="readable-content"><p>'+escapeHtml(info.note)+'</p><div class="facts-grid">'+info.points.map(p=>'<div class="readable-block"><div class="readable-head"><h3>📍 '+escapeHtml(p[2])+'</h3>'+readerButton()+'</div><div class="readable-content"><p>'+escapeHtml(p[3])+'</p></div></div>').join('')+'</div></div></div></section>':'';
 const about='<section class="detail-box readable-block atlas-about"><div class="readable-head"><h2>'+ (m.illustration?'🧭 Co schéma ukazuje?':'🧭 Co tato mapa ukazuje?')+'</h2>'+readerButton()+'</div><div class="readable-content"><p>'+escapeHtml(atlasDescriptions[m.id]||info?.note||'Prozkoumej jednotlivá místa a související biblické události.')+'</p></div></section>';
 app.innerHTML='<div class="page-head"><p class="eyebrow dark">'+escapeHtml(m.book)+' · '+(n+1)+' z '+all.length+' položek</p><h1>'+escapeHtml(m.title)+'</h1></div><section class="detail-box"><div class="readable-head"><h2>'+ (m.illustration?'🔎 Prozkoumej obrázek':'🗺️ Prozkoumej mapu')+'</h2></div>'+ (info?'<p class="muted">'+escapeHtml(info.ref)+'</p>'+storyMap:atlasBookMap(m)) +'<button class="btn alt" type="button" data-atlas-enlarge>⛶ Zvětšit a procházet atlas</button>'+'</section>'+about+atlasInternalLinks(m)+details+
 '<div class="game-buttons atlas-neighbors"><button class="btn alt" data-page="atlas-map" data-id="'+(all[n-1]?.id||'')+'" '+(n===0?'disabled':'')+'>← Předchozí</button><button class="btn" data-page="atlas-map" data-id="'+(all[n+1]?.id||'')+'" '+(n===all.length-1?'disabled':'')+'>Další →</button></div><button class="btn alt" data-page="atlas" data-id="all" >🗺️ Zpět do atlasu</button>';
 if(info){
  const buttons=[...app.querySelectorAll('[data-atlas-gallery-point]')],detail=app.querySelector('#atlas-place-detail');
  buttons.forEach(b=>b.onclick=()=>{const was=b.getAttribute('aria-expanded')==='true';buttons.forEach(p=>p.setAttribute('aria-expanded','false'));detail.hidden=was;if(!was){const p=info.points[Number(b.dataset.atlasGalleryPoint)];b.setAttribute('aria-expanded','true');detail.innerHTML='<div class="readable-block"><div class="readable-head"><h3>📍 '+escapeHtml(p[2])+'</h3>'+readerButton()+'</div><div class="readable-content"><p>'+escapeHtml(p[3])+'</p></div></div>';}});
 }
}

if(window.BD_EXPANDED_GAMES){enableExpandedGameArt();document.addEventListener('change',e=>{if(e.target.id==='memory-theme-select'){document.querySelectorAll('[data-memory-name]').forEach(input=>{const i=Number(input.dataset.memoryName);memoryNames[i]=input.value.trim().slice(0,24)||`Hráč ${i+1}`;});memoryTheme=e.target.value;memoryConfigured=false;setupMemory();renderMemory();}if(e.target.id==='puzzle-theme-select'){puzzleTheme=e.target.value;setupPuzzle();puzzleGallery=true;renderPuzzle();}});}
function renderHome(){
 app.innerHTML=`<div class="home-redesign">
 <div class="home-journey-menu" role="group" aria-label="Hlavní nabídka">
  <div class="home-bible-feature">
   <button class="home-journey-link home-bible-link" type="button" data-page="books">
    <span class="home-bible-heading">
     <strong>Bible</strong>
     <span class="home-bible-motto"><span>Otevři</span> <span aria-hidden="true">·</span> <span>Objevuj</span> <span aria-hidden="true">·</span> <span>Přemýšlej</span></span>
    </span>
    <span class="home-bible-art" aria-hidden="true"><span class="home-entry-arrow">→</span></span>
    <span class="home-bible-caption"><span>KNIHY</span> <span>PŘÍBĚHY</span> <span>UČENÍ KNIH</span></span>
   </button>
   <details class="home-bible-about">
    <summary aria-label="O aplikaci" title="O aplikaci"><span class="home-about-icon" aria-hidden="true">i</span></summary>
    <div class="home-bible-introduction">
     <p>${BIBLE_TRIAL_ONLY?'Prozkoumej souvislou řadu příběhů od stvoření až po setkání Jákoba s Ezauem i další vybraná dobrodružství.':'Prozkoumej příběhy od stvoření až po první křesťany.'} Každý příběh má své místo a každá otázka otevírá další objev.</p>
     <p>Biblická dobrodružství se pořád vyvíjejí a nové úkoly budou postupně přibývat. Narazíš na chybu? Řekni tomu, kdo ti poslal odkaz, co se stalo a kde. Pomůžeš nám aplikaci vylepšit a můžeš mít radost, že jsi něco objevil nebo objevila!</p>
    </div>
   </details>
  </div>
  <button class="home-journey-link home-search-link" type="button" style="--home-art:url(assets/tile-find.webp)" data-page="${BIBLE_TRIAL_ONLY?'library':'global-search'}" ${BIBLE_TRIAL_ONLY?'data-story-search="focus"':''}>
   <span class="home-search-icon" aria-hidden="true"><span></span></span><span class="home-menu-copy"><strong>${BIBLE_TRIAL_ONLY?'Hledat příběh':'Hledat v celé Bibli'}</strong><small>${BIBLE_TRIAL_ONLY?'Podle názvu nebo biblického odkazu':'Příběhy, knihy, postavy, mapy a události'}</small></span>
  </button>
  <button class="home-journey-link" style="--home-art:url(assets/tile-games.webp)" data-page="play-hub"><span class="home-menu-art" aria-hidden="true">🎲</span><span class="home-menu-copy"><strong>Hry a výzvy</strong><small>Detektivky, pexeso, puzzle, bludiště a kvízy</small></span></button>
  <button class="home-journey-link" style="--home-art:url(assets/map-genesis.webp)" data-page="atlas" data-id="all"><span class="home-menu-art" aria-hidden="true">🗺️</span><span class="home-menu-copy"><strong>Biblický atlas</strong><small>Mapy příběhů a knih Bible</small></span></button>
  ${BIBLE_TRIAL_ONLY?'':`<button class="home-journey-link" style="--home-art:url(assets/tile-encyclopedia.webp)" data-page="encyclopedia"><span class="home-menu-art" aria-hidden="true">📚</span><span class="home-menu-copy"><strong>Biblická encyklopedie</strong><small>Postavy, rodokmeny, místa a život v biblické době</small></span></button>`}
  ${BIBLE_TRIAL_ONLY?'':`<button class="home-journey-link" style="--home-art:url(assets/tile-history-timeline.webp);--home-art-focus:0%" data-page="history-timeline"><span class="home-menu-art" aria-hidden="true">⌛</span><span class="home-menu-copy"><strong>Biblická časová osa</strong><small>Od stvoření až po první křesťany</small></span></button>`}
  <button class="home-journey-link" style="--home-art:url(assets/tile-challenge.webp)" data-page="verses"><span class="home-menu-art" aria-hidden="true">📜</span><span class="home-menu-copy"><strong>Pokladnice veršů</strong><small>Verše z dokončených dobrodružství</small></span></button>
  <button class="home-journey-link" style="--home-art:url(assets/tile-journey.webp)" data-page="profile"><span class="home-menu-art" aria-hidden="true">🧭</span><span class="home-menu-copy"><strong>Moje cesta</strong><small>${completedCount()} dokončených příběhů · ${starsTotal()} hvězdiček</small></span></button>
 </div>
 <div class="home-end-scene" aria-hidden="true"></div>
 </div>`;
 const atlasTile=app.querySelector('[data-page="atlas"]');if(atlasTile){const art=new Image();art.onload=()=>atlasTile.style.setProperty('--home-art','url(assets/tile-atlas.webp)');art.src='assets/tile-atlas.webp';}

}
function renderBibleBanner(title, art, {caption='', back='', variant=''}={}){
 return `<header class="book-library-list-intro bible-section-banner">
  ${back}
  <h1 class="book-banner-title">${title}</h1>
  <div class="bible-section-picture ${variant}"><img src="assets/${art}" alt=""${variant==='atlas-banner-art'?' onerror="this.onerror=null;this.src=\'assets/map-genesis.webp\'"':'' }></div>
  ${caption?`<div class="book-banner-footer"><p class="book-banner-description">${caption}</p></div>`:''}
 </header>`;
}
function renderTestament(id){
 const title=id==='SZ'?'Starý zákon':'Nový zákon';
 const sections=themeSections[id]||[];
 const rows=BIBLE_TRIAL_ONLY?sections.map(([emoji,name,key,ids])=>[emoji,name,key,ids.filter(storyId=>trialStoryIds.has(storyId))]).filter(([, , ,ids])=>ids.length):sections;
 const art=id==='SZ'?'creation-cover.webp':'eutych-cover.webp';
 const back='<button class="back" data-page="books">← Zpět k Bibli</button>';
 app.innerHTML=`${renderBibleBanner(title,art,{caption:'Příběhy',back,variant:'bible-story-scene'})}<p class="testament-story-intro">Vyber si okruh a objev příběhy.${BIBLE_TRIAL_ONLY?'':' Části označené jako připravované se budou postupně plnit.'}</p><div class="section-world-grid">${rows.map(([emoji,name,key,storyIds])=>`<button class="section-world" data-page="topic-section" data-id="${key}"><span class="section-emoji">${emoji}</span><span class="section-name">${name}</span><small>${storyIds.length?storyIds.length+' dostupné dobrodružství'+(storyIds.length===1?'':'í'):'Připravujeme'}</small><span class="section-arrow">→</span></button>`).join('')}</div><div class="booklist-teaser"><div><h2>📚 Knihy ${title.toLowerCase()}</h2><p>Prohlédni si názvy knih, zjisti, o čem jsou, a objev zajímavosti.</p></div><button class="btn" data-page="book-list" data-id="${id}">Seznam knih →</button></div>`;
}
function renderTopicSection(id){
 const found=Object.values(themeSections).flat().find(r=>r[2]===id);if(!found)return navigate('home');
 const [emoji,name,key,ids]=found;
 app.innerHTML=`<div class="page-head"><button class="back" data-page="${themeSections.SZ.includes(found)?'testament':'testament'}" data-id="${themeSections.SZ.includes(found)?'SZ':'NZ'}">← Zpět k tématům</button><span class="eyebrow dark">TEMATICKÁ VÝPRAVA</span><h1>${emoji} ${name}</h1><p>Postupně tu budou přibývat poutavé biblické příběhy a souvislosti.</p></div>${ids.filter(id=>!BIBLE_TRIAL_ONLY||trialStoryIds.has(id)).map(id=>{const st=stories.find(s=>s.id===id);return st?`<article class="story-card"><span class="emoji">${st.emoji}</span><div class="body"><h3>${escapeHtml(st.name)}</h3><p>${escapeHtml(st.ref)}</p></div><button class="btn" data-page="${id==='elisa'?'elisha':'story'}" data-id="${id}">Otevřít</button></article>`:''}).join('')||'<div class="empty-card">Tato výprava se připravuje. Příběhy zatím najdeš v ostatních okruzích.</div>'}<button class="btn alt" data-page="library">Prohledat všechny příběhy</button>`;
}
// Katalog příběhů: jedna položka se může objevit ve více tématech, ale obsah je uložen jen jednou.
const storyTags={abram:['Starý zákon','Patriarchové','Víra a důvěra','Putování'],babel:['Starý zákon','Počátky','Mezopotámie','Spolupráce'],'adamovi-potomci':['Starý zákon','Počátky','Rodina','Víra a důvěra'],kain:['Starý zákon','Počátky','Rodina','Odpovědnost'],flight:['Starý zákon','Patriarchové','Jákob','Víra a důvěra','Pokoj'],family:['Starý zákon','Patriarchové','Jákob','Rodina'],wedding:['Starý zákon','Patriarchové','Jákob','Pravdivost'],rachel:['Starý zákon','Patriarchové','Jákob','Laskavost'],reunion:['Starý zákon','Patriarchové','Jákob','Odpuštění'],jabbok:['Starý zákon','Patriarchové','Jákob','Víra a důvěra'],ladder:['Starý zákon','Patriarchové','Jákob','Víra a důvěra'],fall:['Starý zákon','Počátky','První lidé','Naděje'],eden:['Starý zákon','Počátky','První lidé'],creation:['Starý zákon','Počátky','Stvoření'],noe:['Starý zákon','Počátky','Víra a důvěra'],daniel:['Starý zákon','Proroci','Odvaha'],pavel:['Nový zákon','Apoštolové','Dobrodružství'],elisa:['Starý zákon','Proroci','Zázraky'],josias:['Starý zákon','Králové','Věrnost'],mefiboset:['Starý zákon','Králové','Laskavost'],malomocni:['Starý zákon','Proroci','Zázraky'],sekera:['Starý zákon','Proroci','Zázraky'],eutychos:['Nový zákon','Apoštolové','Dobrodružství'],ehud:['Starý zákon','Soudci','Odvaha']};
const plannedStories=[
 ['Debora a Barak','Sd 4–5','Soudci'],['Filip a etiopský dvořan','Sk 8,26–40','Apoštolové']
];
let libraryFilter='Vše', librarySearch='';
function renderLibrary(resultsOnly=false){
 const filters=['Vše','Starý zákon','Nový zákon','Proroci','Králové','Apoštolové','Zázraky'];
 const norm=x=>String(x).toLocaleLowerCase('cs').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/ł/g,'l');
 const found=stories.filter(s=>(libraryFilter==='Vše'||(storyTags[s.id]||[]).includes(libraryFilter))&&norm(s.name+' '+s.ref+' '+(storyTags[s.id]||[]).join(' ')).includes(norm(librarySearch)));
 const future=plannedStories.filter(([name,ref,group])=>(libraryFilter==='Vše'||libraryFilter===group||libraryFilter==='Starý zákon'&&group!=='Apoštolové'||libraryFilter==='Nový zákon'&&group==='Apoštolové')&&norm(name+' '+ref+' '+group).includes(norm(librarySearch)));
 const results=`<h2 class="section-title">📖 Příběhy k objevování <span class="catalog-count">${found.length}</span></h2>${found.length?found.map(s=>`<article class="story-card"><span class="emoji">${s.emoji}</span><div class="body"><h3>${escapeHtml(s.name)}</h3><p>${escapeHtml(s.ref)}</p>${contentCountLabel(contentCount(s.questions.length,'kvízová otázka','kvízové otázky','kvízových otázek'))}<p class="tagline">${(storyTags[s.id]||[]).map(t=>`<span class="mini-tag">${t}</span>`).join('')}</p></div><button class="btn" data-page="${s.id==='elisa'?'elisha':'story'}" data-id="${s.id}">${state.completed?.[s.id]!==undefined?'Znovu číst':'Otevřít'}</button></article>`).join(''):'<p class="empty-card">V této kategorii zatím žádný hotový příběh není.</p>'}${BIBLE_TRIAL_ONLY?'':`<h2 class="section-title">🌱 Připravujeme <span class="catalog-count">${future.length}</span></h2><div class="planned-grid">${future.map(([title,ref,group])=>`<article class="planned-story"><span class="pill">Připravujeme</span><h3>${escapeHtml(title)}</h3><p>${escapeHtml(ref)} · ${escapeHtml(group)}</p></article>`).join('')||'<p>Zatím žádné další položky.</p>'}</div>`}`;
 if(resultsOnly){
  document.getElementById('catalog-results').innerHTML=results;
  return;
 }
 app.innerHTML=`${renderBibleBanner('Hledat příběh','tile-stories.webp',{variant:'bible-story-collage'})}<div class="library-toolbar"><label for="story-search">Najít příběh nebo biblický odkaz</label><input id="story-search" type="search" placeholder="Např. Elíša, Daniel, Ehud…" value="${escapeHtml(librarySearch)}" autocomplete="off"/><div class="filter-row" role="group" aria-label="Filtr příběhů">${filters.map(f=>`<button class="filter-chip ${f===libraryFilter?'active':''}" data-filter="${escapeHtml(f)}" aria-pressed="${f===libraryFilter}">${f}</button>`).join('')}</div></div><div id="catalog-results">${results}</div>`;
 const search=document.getElementById('story-search');
 search.addEventListener('input',()=>{
  librarySearch=search.value;
  renderLibrary(true);
 });
}
const bookTestaments=[{id:'SZ',title:'Starý zákon',desc:'39 knih – od stvoření po Malachiáše',emoji:'🌿'},{id:'NZ',title:'Nový zákon',desc:'27 knih – od Matouše po Zjevení',emoji:'🕊️'},{id:'ALL',title:'Celá Bible',desc:'Všech 66 knih – poznávej oba zákony',emoji:'🌍'}];
let bookMode='order',bookTestament='SZ',bookLevel=0,bookPicked=[],bookFeedback='',gameAnswered=false,gameMistakes=0;
let bookOrderVariant='consecutive',bookOrderRandomIds=[],bookOrderChoices=[],bookEarned=0;
let bookNeighborVariant='consecutive',bookNeighborQuestions=[],bookClassifyQuestions=[],bookWrongAnswers=new Set();
function bookPool(){return bookTestament==='ALL'?bibleBooks:bibleBooks.filter(b=>b.testament===bookTestament);}
function bookScopeLabel(){return bookTestament==='SZ'?'Starého zákona':bookTestament==='NZ'?'Nového zákona':'celé Bible';}
function nextRandomClassifySet(){
 const prev=state.bookClassifyHistory||[],recent=new Set(prev.slice(0,4).flat());
 const old=bibleBooks.map((b,i)=>b.testament==='SZ'?i:null).filter(x=>x!==null),newer=bibleBooks.map((b,i)=>b.testament==='NZ'?i:null).filter(x=>x!==null);
 let selected=[],minRepeat=99;
 for(let k=0;k<100;k++){const trial=[...bookShuffle(old).slice(0,k%2?2:3),...bookShuffle(newer).slice(0,k%2?3:2)];const repeat=trial.filter(x=>recent.has(x)).length;if(repeat<minRepeat){selected=trial;minRepeat=repeat;}if(repeat===0)break;}
 bookClassifyQuestions=bookShuffle(selected).map(i=>bibleBooks[i]);state.bookClassifyHistory=[selected,...prev].slice(0,20);save();
}
function bookGroups(testament){const a=bibleBooks.filter(b=>b.testament===testament),res=[];for(let i=0;i<a.length;i+=5)res.push(a.slice(i,i+5));return res;}
function gameProgress(){return Object.keys(state.bookGames||{}).filter(k=>state.bookGames[k]).length}
function seededShuffle(items,seed){let x=(seed+1)*7919;const r=items.slice();for(let i=r.length-1;i>0;i--){x=x*48271%2147483647;const j=x%(i+1);[r[i],r[j]]=[r[j],r[i]];}return r;}
function bookShuffle(items){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function nextRandomBookSet(){
 const all=bibleBooks.map((b,i)=>({b,i})).filter(x=>x.b.testament===bookTestament).map(x=>x.i);
 const records=state.bookRandomHistory||{};const history=Array.isArray(records[bookTestament])?records[bookTestament]:[];
 const prev=history.length?history[0].split('_').map(Number):[];const prevSet=new Set(prev);
 let chosen=null,key='';
 for(let attempt=0;attempt<220;attempt++){
  const trial=bookShuffle(all).slice(0,5).sort((a,b)=>a-b);const sig=trial.join('_');
  const overlap=trial.filter(id=>prevSet.has(id)).length;
  if(!history.includes(sig)&&overlap<=1){chosen=trial;key=sig;break;}
  if(!chosen&&!history.includes(sig)){chosen=trial;key=sig;}
 }
 if(!chosen){chosen=bookShuffle(all).slice(0,5).sort((a,b)=>a-b);key=chosen.join('_');}
 bookOrderRandomIds=chosen;records[bookTestament]=[key,...history.filter(x=>x!==key)].slice(0,80);state.bookRandomHistory=records;save();
}

function bookIsNeighbor(){return bookMode==='next'||bookMode==='previous';}
function bookScoredMode(){return true;}
function bookNeighborCandidates(){
 const all=bookPool();
 return Array.from({length:all.length-1},(_,i)=>bookMode==='next'?i:i+1);
}
function bookNeighborRound(){
 if(bookTestament==='ALL')bookNeighborVariant='random';
 const all=bookPool();
 const candidates=bookNeighborCandidates();
 let sourceIndices;
 if(bookNeighborVariant==='random'){
  const history=state.bookNeighborHistory||{},key=bookTestament+':'+bookMode;
  const previous=Array.isArray(history[key])?history[key]:[];
  const previousSet=new Set(previous[0]||[]);
  const recentlySeen=new Set(previous.slice(0,5).flat());
  const preferred=candidates.filter(i=>!recentlySeen.has(i));
  const pool=preferred.length>=5?preferred:candidates;
  let best=null,penalty=Infinity;
  for(let n=0;n<160;n++){
   const trial=bookShuffle(pool).slice(0,5);
   const p=trial.filter(i=>previousSet.has(i)).length*5+trial.filter(i=>recentlySeen.has(i)).length;
   if(p<penalty){best=trial;penalty=p;}if(p===0)break;
  }
  sourceIndices=best||bookShuffle(candidates).slice(0,5);
  history[key]=[sourceIndices,...previous].slice(0,15);
  state.bookNeighborHistory=history;save();
 }else sourceIndices=candidates.slice(bookLevel*5,bookLevel*5+5);
 bookNeighborQuestions=sourceIndices.map(index=>{
  const targetIndex=index+(bookMode==='next'?1:-1),target=all[targetIndex];
  const nearby=all.map((b,i)=>({name:b.name,i})).filter(x=>x.i!==targetIndex)
   .sort((a,b)=>Math.abs(a.i-targetIndex)-Math.abs(b.i-targetIndex));
  const distractors=bookShuffle(nearby.slice(0,Math.min(10,nearby.length))).slice(0,3).map(x=>x.name);
  return {source:all[index],sourceIndex:index,target,options:bookShuffle([target.name,...distractors])};
 });
}
function bookNeighborKey(){
 const tag=bookTestament+'-'+bookMode;
 return bookNeighborVariant==='random'?
  tag+'-random-'+bookNeighborQuestions.map(q=>q.sourceIndex).slice().sort((a,b)=>a-b).join('_'):
  tag+'-sequence-'+bookLevel;
}
function bookGameLevelCount(){return bookMode==='classify'?1:bookIsNeighbor()?Math.ceil((bookPool().length-1)/5):bookGroups(bookTestament).length;}
function bookOrderKey(){
 if(bookMode==='classify')return 'ALL-classify-'+bookClassifyQuestions.map(b=>bibleBooks.indexOf(b)).sort((a,b)=>a-b).join('_');
 if(bookIsNeighbor())return bookNeighborKey();
 if(bookMode!=='order')return bookTestament+'-'+bookLevel+'-'+bookMode;
 return bookOrderVariant==='random'?bookTestament+'-random-'+bookOrderRandomIds.join('_')+'-order':bookTestament+'-'+bookLevel+'-order';
}
function bookMaxPoints(){return bookMode==='classify'?5:(bookMode==='order'&&bookOrderVariant==='random')||(bookIsNeighbor()&&bookNeighborVariant==='random')?10:bookMode==='order'?activeGameGroup().length:bookIsNeighbor()?bookNeighborQuestions.length:5;}
function bookPointsNow(){return Math.max(0,bookMaxPoints()-gameMistakes);}
function bookBestScore(){return Number(state.starAwards?.['books:'+bookOrderKey()]||0);}
function bookRoundChoices(){if(bookMode==='order')return bookOrderChoices;if(bookIsNeighbor())return bookNeighborQuestions[bookPicked.length]?.options||[];return optionsForCurrent();}
function resetGame(){bookPicked=[];bookFeedback='';gameAnswered=false;gameMistakes=0;bookEarned=0;bookWrongAnswers=new Set();if(bookMode==='order'){if(bookOrderVariant==='random')nextRandomBookSet();bookOrderChoices=bookShuffle(activeGameGroup().map(b=>b.name));}if(bookIsNeighbor())bookNeighborRound();if(bookMode==='classify')nextRandomClassifySet();}

function renderBooks(){
 const illustrations={SZ:'card-old-storybook.webp',NZ:'card-new-storybook.webp',ALL:'card-all-storybook.webp'};
 const oldIllustrations={SZ:'card-old-testament.svg',NZ:'card-new-testament.svg',ALL:'card-whole-bible.svg'};
 const themes={
  SZ:'Stvoření, patriarchové, exodus, soudci, králové a proroci',
  NZ:'Ježíšův život, podobenství, apoštolové a zaslíbení'
 };
 app.innerHTML=`<div class="page-head book-library-head"><h1>Bible</h1>
 </div>
 <div class="book-world-grid book-world-grid-art">${bookTestaments.map(t=>{
  const all=t.id==='ALL';
  const storiesButton=all
   ? '<button class="btn alt" data-page="library" data-story-search="all">📚 Všechny příběhy</button>'
   : `<button class="btn alt" data-page="testament" data-id="${t.id}">📚 Prozkoumat příběhy</button>`;
  return `<article class="book-world book-world-art book-world-${t.id.toLowerCase()}">
   <header class="book-world-banner">
    <h2 class="book-banner-title">${t.title}</h2>
    <div class="book-world-picture" aria-hidden="true" style="background-image:url('assets/${illustrations[t.id]}'),url('assets/${oldIllustrations[t.id]}')"></div>
    <div class="book-banner-footer">
     <p class="book-banner-description">${t.desc}</p>
     ${!all?`<p class="book-world-themes">${themes[t.id]}</p>`:''}
    </div>
   </header>
   <div class="book-world-body">
    <div class="book-world-actions">
     <button class="btn" data-page="book-list" data-id="${t.id}">📖 ${all?'Všech 66 knih':'Prozkoumat knihy'}</button>
     ${storiesButton}
     <button class="btn alt" data-page="book-games" data-id="${t.id}">🎲 Hry s knihami Bible</button>
    </div>
   </div>
  </article>`;
 }).join('')}</div>`;
}
function renderBookGames(id){
 bookTestament=id==='NZ'?'NZ':id==='ALL'?'ALL':'SZ';
 const scope=bookTestaments.find(t=>t.id===bookTestament);
 const pool=bookPool();
 const booksCount=contentCount(pool.length,'kniha','knihy','knih');
 const neighborCount=contentCount(pool.length-1,'otázka','otázky','otázek');
 const counts={
  classify:booksCount,
  order:contentCount(bookGroups(bookTestament).length,'skupina po sobě jdoucích knih','skupiny po sobě jdoucích knih','skupin po sobě jdoucích knih'),
  next:neighborCount,previous:neighborCount,shelf:booksCount,
  sort:contentCount(new Set(pool.map(bgGroupKey)).size,'skupina','skupiny','skupin')+' · '+booksCount,
  journey:contentCount(Math.ceil(pool.length/5),'zastavení','zastavení','zastavení')+' · '+contentCount(pool.length,'otázka','otázky','otázek'),
  pairs:contentCount(pool.filter(book=>bgPairClues[book.name]).length,'dvojice v zásobě','dvojice v zásobě','dvojic v zásobě'),
  intruder:contentCount(bgIntruderGroups(bookTestament).length,'skupina v zásobě','skupiny v zásobě','skupin v zásobě')
 };
 const modes=bookTestament==='ALL'?
  [{id:'classify',icon:'🌿',title:'Starý, nebo Nový zákon?',desc:'Poznej, kam patří náhodně vybrané knihy.'},{id:'next',icon:'➡️',title:'Kdo je další?',desc:'Následující kniha ze všech 66 knih.'},{id:'previous',icon:'⬅️',title:'Kdo je před?',desc:'Předcházející kniha ze všech 66 knih.'}]:
  [{id:'order',icon:'📚',title:'Seřaď knihy',desc:'Pět knih postupně nebo náhodně.'},{id:'next',icon:'➡️',title:'Kdo je další?',desc:'Najdi následující knihu.'},{id:'previous',icon:'⬅️',title:'Kdo je před?',desc:'Najdi předcházející knihu.'}];
 modes.push({id:'shelf',icon:'📚',title:'Ztracené knihy Bible',desc:'Vrať chybějící knihy na správná místa.'});
 modes.push(
  {id:'sort',icon:'📦',title:'Biblická třídírna',desc:'Přetahuj knihy do správných tematických truhel.'},
  {id:'journey',icon:'🗺️',title:'Cesta knihami Bible',desc:'Postupuj po stezce a odemykej nová zastavení.'},
  {id:'pairs',icon:'🃏',title:'Biblické pexeso knih',desc:'Spojuj názvy knih s jejich příběhy a tématy.'},
  {id:'intruder',icon:'🔎',title:'Vetřelec mezi knihami',desc:'Najdi knihu, která do skupiny nepatří.'}
 );
 app.innerHTML=`${renderBibleBanner(scope.title,'tile-games.webp',{caption:'Hry s knihami Bible'})}<div class="book-games-selection">${modes.map(m=>`<button class="book-mode-choice" data-book-start="${bookTestament}" data-book-mode="${m.id}"><span class="book-mode-choice-icon">${m.icon}</span><span class="book-mode-choice-copy"><strong>${m.title}</strong><small>${m.desc}</small>${contentCountLabel(counts[m.id])}</span><span class="book-mode-choice-arrow">→</span></button>`).join('')}</div>`;
}
let selectedBookGroup='all';
function renderBookList(id,group='all'){
 const scope=bookTestaments.find(t=>t.id===id)||bookTestaments[0];
 bookTestament=scope.id;
 const books=scope.id==='ALL'?bibleBooks:bibleBooks.filter(b=>b.testament===scope.id);
 const title=scope.title;
 const groups=[...new Set(books.map(b=>b.group))];
 selectedBookGroup=groups.includes(group)?group:'all';
 const shown=selectedBookGroup==='all'?books:books.filter(b=>b.group===selectedBookGroup);
 const iconForGroup={'Pentateuch':'📖','Historické':'🏛️','Poezie a moudrost':'🎼','Proroci':'📜','Evangelia':'🐟','Dějiny církve':'⛵','Dopisy':'✉️','Proroctví':'🌟'};
 const chips=[['all','📚','Všechny'],...groups.map(g=>[g,iconForGroup[g]||'📖',g])].map(([value,emoji,label])=>
  '<button class="book-filter-chip'+(selectedBookGroup===value?' is-active':'')+'" type="button" data-book-group="'+escapeHtml(value)+'" aria-pressed="'+(selectedBookGroup===value)+'">'+emoji+' '+escapeHtml(label)+'</button>'
 ).join('');
 const entries=shown.map(b=>{
  const idx=bibleBooks.indexOf(b);
  return '<button class="book-list-row" type="button" data-page="book-detail" data-id="'+idx+'">'+
   '<span class="book-list-art"'+(['Exodus','Jozue','Soudců','Rút','1. Samuelova','1. Královská','2. Královská','1. Paralipomenon','2. Paralipomenon','Ezdráš','Nehemjáš','Ester','Jób','Žalmy','Přísloví','Kazatel','Píseň písní','Izajáš','Ámos'].includes(b.name)?' data-art-focus="'+(b.name==='Jozue'?'procession':'face')+'"':'')+'><img src="assets/'+bookArtFile(b)+'" alt="" loading="lazy"></span>'+
   '<span class="book-list-info"><strong>'+escapeHtml(b.name)+'</strong>'+
   '<small>'+(idx+1)+'. kniha Bible · '+escapeHtml(b.group)+'</small>'+
   '<span class="book-list-summary">'+escapeHtml(b.summary)+'</span></span>'+
   '<span class="book-list-chevron" aria-hidden="true">›</span></button>';
 }).join('');
 app.innerHTML='<section class="book-library-list">'+
  '<header class="book-library-list-intro"><h1 class="book-banner-title">'+title+'</h1>'+
  '<div class="book-library-list-picture" aria-hidden="true"></div>'+
  '<div class="book-banner-footer"><p class="book-banner-description">'+scope.desc+'</p></div></header>'+
  '<div class="book-filter-chips" role="group" aria-label="Skupiny knih '+title+'">'+chips+'</div>'+
  '<div class="book-list-counter">'+(selectedBookGroup==='all'?'Všechny knihy':escapeHtml(selectedBookGroup))+' <span>'+shown.length+' knih</span></div>'+
  '<div class="book-list-rows">'+entries+'</div>'+
  '<button class="btn alt" type="button" data-book-testament="'+bookTestament+'">🎲 Vyzkoušet hry s knihami</button></section>';
}

const bookArtFile=(b)=>{
 const specialArt={'Genesis':'memory-17.webp','Exodus':'memory-06.webp','Leviticus':'book-leviticus.webp','Numeri':'book-numeri.webp','Deuteronomium':'book-deuteronomium.webp','Jozue':'memory-16.webp','Soudců':'memory-10.webp','Rút':'memory-04.webp','1. Samuelova':'memory-08.webp','2. Samuelova':'book-second-samuel.webp','1. Královská':'book-first-kings.webp','2. Královská':'book-second-kings.webp','1. Paralipomenon':'book-first-chronicles.webp','2. Paralipomenon':'book-second-chronicles.webp','Ester':'book-esther.webp','Ezdráš':'book-ezra.webp','Nehemjáš':'book-nehemiah.webp','Jób':'book-job.webp','Žalmy':'book-psalms.webp','Přísloví':'book-proverbs.webp','Kazatel':'book-ecclesiastes.webp','Píseň písní':'book-song-of-songs.webp','Izajáš':'encyclopedia-people/izajas.webp','Jeremjáš':'ebed-chapter-1.webp','Pláč Jeremjášův':'book-lamentations.webp','Ezechiel':'book-ezekiel.webp','Daniel':'daniel-chapter-3.webp','Ozeáš':'book-hosea.webp','Jóel':'book-joel.webp','Ámos':'encyclopedia-people/amos.webp','Abdijáš':'book-obadiah.webp','Jonáš':'memory-07.webp','Matouš':'memory-18.webp','Marek':'memory-12.webp','Lukáš':'memory-13.webp','Jan':'memory-15.webp','Skutky apoštolů':'memory-14.webp','Římanům':'book-apostles.webp','1. Korintským':'book-apostles.webp','2. Korintským':'book-apostles.webp','Galatským':'book-apostles.webp','Efezským':'book-apostles.webp','Filipským':'book-apostles.webp','Koloským':'book-apostles.webp','1. Tesalonickým':'book-apostles.webp','2. Tesalonickým':'book-apostles.webp','Zjevení Janovo':'book-jesus.webp'};
 if(specialArt[b.name])return specialArt[b.name];
 if(['Evangelia'].includes(b.group))return 'book-jesus.webp';
 if(['Dějiny církve','Dopisy'].includes(b.group))return 'book-apostles.webp';
 if(b.name==='Rút'||b.name==='Ester')return 'book-ruth.webp';
 if(['Poezie a moudrost','Proroctví'].includes(b.group))return 'book-wisdom.webp';
 if(b.group==='Pentateuch')return ['Genesis'].includes(b.name)?'book-creation.webp':'book-exodus.webp';
 return b.testament==='SZ'?'book-ruth.webp':'book-apostles.webp';
};
const moreAboutBook=(b,guide)=>{
 if(guide)return guide.cardIntro;
 const details={
 'Genesis':'Kniha začíná stvořením, vypráví o prvních lidech, potopě a Božím povolání Abrahama. Sleduj rodinné příběhy Izáka, Jákoba a Josefa. Postupně uvidíš, jak se z jedné rodiny rodí dějiny celého národa.',
 'Exodus':'Izraelité žijí v Egyptě v otroctví. Bůh povolává Mojžíše, vyvádí je ze země a vede pouští. Na Sinaji přijímají smlouvu i Desatero. Kniha také popisuje stavbu svatyně, kde se měli učit poznávat Boží blízkost.',
 'Leviticus':'Po stavbě stanu setkávání se Izraelité učí, jak ve svatyni sloužit a jak patřit Bohu v každodenním životě. Oběti, odpočinek, svátky i péče o sousedy jim připomínají Boží blízkost. List Židům nám pomáhá spojit službu svatyně s tím, co pro nás dělá Ježíš.',
 'Rút':'Rút ztratí manžela a přesto zůstává po boku své tchyně Noemi. Obě přicházejí do Betléma, kde Rút sbírá klasy na Bóazově poli. Příběh ukazuje věrnost, laskavost a péči o ty, kteří se ocitli v nouzi. Rút se stane prababičkou krále Davida.',
 '2. Královská':'Dozvíš se o službě proroka Elíši, o uzdravení Naamána i o neviditelném vojsku u Dótanu. Zároveň sleduješ složitý osud Izraele a Judy, rozhodování jejich králů a nakonec ztrátu samostatnosti. Kniha připomíná, jak důležité je naslouchat Božímu slovu.',
 'Daniel':'První část sleduje Daniela a jeho přátele v cizí říši, jejich odvahu i důvěru v Boha. Další kapitoly obsahují sny a prorocká vidění o dějinách a naději. Je užitečné rozlišovat mezi příběhy a symbolickým jazykem proroctví.',
 'Žalmy':'Žalmy jsou modlitby a písně lidí, kteří zažívali radost, strach, vděčnost, smutek i naději. Některé chválí Boha, jiné otevřeně volají o pomoc. Děti mohou objevovat, že Bohu lze svěřit i obtížné pocity.',
 'Matouš':'Matouš představuje Ježíše jako zaslíbeného Mesiáše a často upozorňuje na souvislosti se Starým zákonem. Najdeš zde Kázání na hoře, Ježíšova podobenství a příběh o jeho smrti i vzkříšení. Kniha končí pověřením učedníků.',
 'Lukáš':'Lukáš pečlivě vypráví o Ježíšově narození, jeho cestách a setkáních s lidmi. Všímá si těch, které ostatní přehlíželi. Obsahuje slavná podobenství o milosrdném Samařanovi a ztraceném synovi. Na Lukášovo evangelium navazují Skutky.',
 'Skutky apoštolů':'Po Ježíšově nanebevstoupení začíná růst první církev. Apoštolové zvěstují evangelium navzdory překážkám a pronásledování. Sleduj Petrovy zkušenosti, obrácení Pavla a jeho cesty až do Říma.',
 'Zjevení Janovo':'Jan zapisuje vidění plná symbolů, obrazů zápasu dobra se zlem a zaslíbení. Základem četby je Ježíš Kristus a naděje, nikoli strach ze záhadných postav. Poslední kapitoly směřují k Boží obnově světa a životu bez utrpení.',
 '1. Samuelova':'Kniha přechází od období soudců ke vzniku království. Poznáš Samuela, Saula i mladého Davida. Sleduj, jak důležité je poslušné srdce a jak Bůh vidí víc než jen vnější dojem.',
 '2. Samuelova':'David se stává králem, dobývá Jeruzalém a prožívá velká vítězství i těžké pády. Kniha ukazuje slávu království, ale také následky špatných rozhodnutí.',
 'Jozue':'Po Mojžíšovi vede lid do zaslíbené země Jozue. Uvidíš přechod Jordánu, pád Jericha i rozdělení země. Kniha připomíná odvahu a věrnost Božím slibům.',
 '1. Královská':'Sleduje vládu Šalomouna, stavbu chrámu i pozdější rozdělení království. Objevuje se zde také prorok Elijáš a zápas o věrnost Bohu.',
 '2. Kronik':'Zaměřuje se na krále Judy, chrám a duchovní život národa. Mnohé příběhy ukazují, že návrat k Bohu může přinést novou naději.',

 };
 if(details[b.name])return details[b.name];if(bookLongText[b.name])return bookLongText[b.name];
 const intro={'Pentateuch':'Tato část Bible tvoří základ příběhu izraelského národa, jeho zákonů a vztahu s Bohem.','Historické':'Tato kniha zasazuje lidská rozhodnutí do dějin Izraele a jeho sousedů.','Poezie a moudrost':'Tady nejde jen o události: text učí přemýšlet o životě, moudrosti a vztahu k Bohu.','Proroci':'Proroci upozorňovali na nespravedlnost, volali k nápravě a přinášeli také naději.','Evangelia':'Evangelia ukazují Ježíšův život, jeho setkávání s lidmi a poselství Božího království.','Dějiny církve':'Poznáš počátky křesťanských sborů a odvahu lidí, kteří sdíleli Ježíšovo poselství.','Dopisy':'Tento dopis reaguje na skutečné otázky prvních křesťanů a nabízí rady pro život víry.','Proroctví':'Symbolické obrazy této knihy vybízejí k přemýšlení nad věrností, nadějí a Božím zaslíbením.'};
 return `${b.summary} ${intro[b.group]||'Každá biblická kniha má své místo v celém příběhu Bible.'} Zkus si při čtení všimnout, co text říká o Bohu, jaké otázky řeší jeho postavy či adresáti a co by si z něj mohl člověk odnést dnes. ${b.fact}`;
};
const bookBookArt={Pentateuch:'🌄',Historické:'🏺','Poezie a moudrost':'🎼',Proroci:'🔥',Evangelia:'🌿','Dějiny církve':'🕊️',Dopisy:'✉️',Proroctví:'🌅'};

function bookMapZoomButton(label='Zvětšit mapu'){
 return current.page==='book-detail'?'<button type="button" class="btn ghost book-map-zoom" data-book-map-enlarge>⛶ '+escapeHtml(label)+'</button>':'';
}

function bookMapDistance(text, url, label) {
 return `<p class="book-map-distance"><strong>Jak daleko?</strong> ${escapeHtml(text)}
  <a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a></p>`;
}

/* Genesis: rozšiřující dětská encyklopedie. Původní texty a obrázky zůstávají. */
function genesisEnrichment(){
 const cards=(items)=>items.map(([name,ref,description])=>
  '<div class="genesis-person"><div class="genesis-person-top"><strong>'+escapeHtml(name)+'</strong>'+readerButton()+'</div><span>'+escapeHtml(ref)+'</span><p>'+escapeHtml(description)+'</p></div>'
 ).join('');
 const main=[
  ['Adam a Eva','Genesis 2–3','První lidé v příběhu Genesis. Učíme se o svobodě rozhodování a odpovědnosti.'],
  ['Noe','Genesis 6–9','Staví archu a důvěřuje Bohu v těžké době.'],
  ['Abraham a Sára','Genesis 12–23','Opouštějí známý domov a učí se důvěřovat Božím slibům.'],
  ['Izák a Rebeka','Genesis 24–27','Jejich rodina pokračuje v příběhu Božího zaslíbení.'],
  ['Jákob','Genesis 25–35','Prochází konflikty, útěkem i usmířením; dostává jméno Izrael.'],
  ['Josef','Genesis 37–50','Projde otroctvím a vězením až k významné úloze v Egyptě; odpouští svým bratrům.']
 ];
 const secondary=[
  ['Kain a Ábel','Genesis 4','Dva bratři, jejichž příběh ukazuje, kam může vést závist.'],
  ['Hagar a Izmael','Genesis 16; 21','Také jejich osudu se Bůh podle vyprávění věnuje.'],
  ['Lot','Genesis 13–19','Abrahamův příbuzný, který žije v oblasti Sodomy.'],
  ['Ezau','Genesis 25–33','Jákobův bratr; jejich příběh je také o usmíření.'],
  ['Lában a Ráchel','Genesis 29–31','Osoby z doby Jákobova pobytu v Cháranu.'],
  ['Juda','Genesis 38; 44','Josefův bratr, jehož rozhodnutí mají význam pro rodinný příběh.']
 ];
 const panels=[
  ['👥','Hlavní postavy','Kdo prochází nejdůležitějšími příběhy?', '<div class="genesis-people">'+cards(main)+'</div>'],
  ['🧑‍🤝‍🧑','Vedlejší postavy','Další lidé, bez kterých by příběh nebyl úplný.', '<div class="genesis-people">'+cards(secondary)+'</div>'],
  ['🏺','Kdy a jak lidé žili?','Dobové prostředí a co o něm víme.',
    '<p><strong>Genesis pokrývá různé doby.</strong> U stvoření a potopy nemáme spolehlivě ověřitelné kalendářní datování. U vyprávění o Abrahamovi, Izákovi a Jákobovi poznáváme prostředí starověkého Předního východu; jejich přesné datování zůstává mezi badateli diskutované.</p>'+
    '<p>Rodiny se staraly o stáda, putovaly mezi pastvinami, stavěly stany a obchodovaly s obyvateli měst. V Egyptě se odehrává závěr Josefova příběhu. Naše ilustrace jsou představou, ne fotografiemi dávné minulosti.</p>'],
  ['⏳','Časová osa Genesis','Jak jdou hlavní příběhy za sebou?',
    '<ol class="genesis-timeline"><li>Stvoření a první lidé <small>Genesis 1–3</small></li><li>Kain, Ábel a další pokolení <small>Genesis 4–5</small></li><li>Noe a potopa <small>Genesis 6–9</small></li><li>Abraham a Sára <small>Genesis 11–25</small></li><li>Izák, Rebeka, Jákob a Ezau <small>Genesis 24–36</small></li><li>Josef a jeho rodina v Egyptě <small>Genesis 37–50</small></li></ol>'+
    '<p class="genesis-muted">Pořadí vychází z vyprávění Bible, nejde o osu s přesnými letopočty.</p>'],
  ['🌿','Zajímavosti z dobového života','Stany, stáda, studny a cesty.',
    '<div class="genesis-people">'+cards([
      ['Putování se stády','Genesis 13; 26','Pastýři vyhledávali vodu a pastviny; přeprava trvala dlouho.'],
      ['Studny a prameny','Genesis 21; 26','V suchých oblastech byla voda velmi vzácná a někdy vedla ke sporům.'],
      ['Hosté a pohostinnost','Genesis 18','Přijetí poutníků u stanu bylo důležitou součástí života.'],
      ['Obchodní karavany','Genesis 37','Lidé cestovali a obchodovali mezi Kanaánem a Egyptem.']
    ])+'</div>'],
  ['❤️','Co nám kniha připomíná?','Náměty k přemýšlení a rozhovoru.',
    '<p>Genesis mluví o počátcích, důvěře, lidských chybách a odpuštění. Můžeš si položit otázky:</p><ul><li>Proč bylo pro Abrahama těžké odejít z domova?</li><li>Co mohlo Josefovi pomoci odpustit bratrům?</li><li>Jak bych se zachoval já, kdybych měl napravit svou chybu?</li></ul>'],
  ['📚','Ellen G. Whiteová – další souvislosti','Doplňující adventistický pohled napříč knihou Genesis.',
    '<p>V knize <em>Patriarchové a proroci</em> Ellen G. Whiteová podrobněji rozvíjí některá témata Genesis. Následující poznámky jsou <strong>shrnutím jejího výkladu</strong>, nikoli dalšími biblickými verši.</p>'+
    '<div class="genesis-egw-list">'+
     '<div><strong>🌍 Stvoření a dar odpočinku</strong><p>V kapitolách o stvoření zdůrazňuje, že svět je Božím darem, člověk dostal odpovědnost o něj pečovat a sedmý den je připomínkou Stvořitele.</p><a href="https://m.egwwritings.org/cs/book/11254.103" target="_blank" rel="noopener noreferrer">Číst: 2. kapitola – Stvoření ↗</a></div>'+
     '<div><strong>🌿 Svoboda a důsledky rozhodnutí</strong><p>U Adama a Evy rozebírá otázku důvěry, pokušení a následků neposlušnosti. Připomíná také naději, kterou biblické vyprávění po pádu člověka otevírá.</p><a href="https://m.egwwritings.org/cs/book/11254/toc" target="_blank" rel="noopener noreferrer">Najít: 3. a 4. kapitola ↗</a></div>'+
     '<div><strong>🛶 Noe a vytrvalá víra</strong><p>Noe podle jejího výkladu nejen stavěl archu, ale také dlouho varoval lidi před nebezpečím. Důležité je, že svou víru projevoval jednáním.</p><a href="https://m.egwwritings.org/cs/book/11254.312" target="_blank" rel="noopener noreferrer">Číst: 7. kapitola – Potopa ↗</a></div>'+
     '<div><strong>🏕️ Abrahamův odchod a důvěra</strong><p>Abrahamovo povolání popisuje jako rozhodnutí vykročit do neznáma. Víra se podle ní neukazuje jen slovy, ale ochotou následovat Boží vedení.</p><a href="https://m.egwwritings.org/cs/book/11254/toc" target="_blank" rel="noopener noreferrer">Najít: 11.–13. kapitola o Abrahamovi ↗</a></div>'+
     '<div><strong>🤝 Jákob a smíření</strong><p>V Jákobově příběhu věnuje pozornost rodinným sporům, proměně charakteru a zápasu, při němž Jákob přijímá nové jméno Izrael.</p><a href="https://m.egwwritings.org/cs/book/11254/toc" target="_blank" rel="noopener noreferrer">Najít: 16.–19. kapitola ↗</a></div>'+
     '<div><strong>🌾 Josef a odpuštění</strong><p>Josefův příběh propojuje věrnost v těžkých podmínkách, odpovědnou službu v Egyptě a odpuštění bratrům. Úspěch není jen moc, ale také způsob, jak s ní člověk naloží.</p><a href="https://m.egwwritings.org/cs/book/11254.839" target="_blank" rel="noopener noreferrer">Číst: 20. kapitola – Josef v Egyptě ↗</a> · <a href="https://m.egwwritings.org/cs/book/11254.881" target="_blank" rel="noopener noreferrer">21. kapitola – Josef a jeho bratři ↗</a></div>'+
    '</div><p class="genesis-muted">Bible zůstává základním zdrojem; text Ellen G. Whiteové je samostatný adventistický komentář.</p>']
 ];
 const accordion=([emoji,title,description,content])=>
  '<details class="genesis-accordion" name="genesis-guide"><summary><span class="genesis-accordion-icon" aria-hidden="true">'+emoji+'</span><span class="genesis-accordion-titles"><strong>'+title+'</strong><small>'+description+'</small></span><span class="genesis-accordion-chevron" aria-hidden="true">⌄</span></summary><div class="genesis-accordion-content"><div class="genesis-read-tools">'+readerButton()+'</div><div class="genesis-speak-content">'+content+'</div></div></details>';
 const mapPlaces=atlasJourneyPoints.genesis;
 const markerMarkup=mapPlaces.map(([key,title,ref,detail,x,y])=>
  '<button class="genesis-map-point" type="button" data-genesis-place="'+key+'" style="left:'+x+'%;top:'+y+'%" aria-label="'+title+' – otevřít detail" aria-pressed="false"><span class="genesis-map-dot"></span><span>'+title+'</span></button>'
 ).join('');
 const map=bookMapZoomButton()+'<div class="genesis-map illustrated-journey-map" data-journey-book="GEN" role="group" aria-label="Orientační mapa Abrahamovy cesty">'+
  '<span class="journey-north" role="img" aria-label="Sever">↑ S</span><span class="historical-map-label genesis-sea-label" aria-hidden="true">Středozemní moře</span>'+
  '<svg class="genesis-route" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="'+atlasJourneyRoutes.genesis+'" fill="none" stroke="#996739" stroke-width="1.3" stroke-dasharray="2.5 1.7" stroke-linecap="round"/></svg>'+
  markerMarkup+'</div>'+
  bookMapDistance('Od Šekemu k místu spojovanému s Bét-elem je zhruba 30 km a odtud do Hebronu asi 45 km vzdušnou čarou. Pěší cesta mohla být delší.', 'https://scriptoria.digital/en/atlas/maps/patriarcas', 'Biblický atlas ↗')+
  '<div class="genesis-map-info" id="genesis-map-info" aria-live="polite"><strong>👆 Klepni na město</strong><p>Otevře se informace, co se zde podle knihy Genesis odehrálo.</p></div>'+
  '<p class="genesis-muted">Mapa je <strong>schematická a přibližná</strong>, nikoli v geografickém měřítku. Trasa slouží k vysvětlení vyprávění, ne k určení přesných starověkých cest.</p>';
 const mapAcc=accordion(['🗺️','Biblická mapa – Abrahamova cesta','Klepni na města a zjisti jejich příběhy.',map]);
 const genesisChapterTitles=[
  'Stvoření světa','Sedmý den a zahrada Eden','Pokušení a pád člověka','Kain a Ábel','Adamovo potomstvo',
  'Lidská zkaženost a Noe','Začátek potopy','Vody potopy','Smlouva s Noem','Noemovi potomci',
  'Bábel a Abramova rodina','Abrahamovo povolání','Abraham a Lot','Záchrana Lota','Boží smlouva s Abrahamem',
  'Hagar a Izmael','Znamení smlouvy','Hosté u Abrahama','Sodoma a Gomora','Abraham a Abímelek',
  'Narození Izáka','Abrahamova zkouška','Sářina smrt','Izák a Rebeka','Abrahamovi potomci',
  'Izák a studny','Jákob získává požehnání','Jákobův sen','Jákob u Lábana','Jákobova rodina',
  'Jákobův návrat','Jákobův zápas','Setkání s Ezauem','Dina a Šekem','Jákob v Bét-elu',
  'Ezauovi potomci','Josef a jeho sny','Juda a Támar','Josef v Potífarově domě','Josef ve vězení',
  'Faraonovy sny','Josefovi bratři v Egyptě','Druhá cesta do Egypta','Juda prosí za Benjamína','Josef se dává poznat',
  'Jákob přichází do Egypta','Rodina v Gošenu','Jákob žehná Josefovým synům','Jákobovo požehnání synům','Josef odpouští bratrům'
 ];
 const chapterGroups=[
  ['Počátky světa a lidstva',1,11],
  ['Abraham, Sára a Izák',12,25],
  ['Jákob a jeho rodina',26,36],
  ['Josef a Egypt',37,50]
 ];
 const genesisChapters='<div class="genesis-chapter-intro">Padesát kapitol Genesis, rozdělených podle hlavních příběhů. Klepnutím na kapitolu otevřeš její text v Bibli21.</div>'+
  chapterGroups.map(([group,start,end])=>
   '<div class="genesis-chapter-group"><h3>'+escapeHtml(group)+' <small>('+start+'–'+end+')</small></h3>'+
   Array.from({length:end-start+1},(_,i)=>start+i).map(n=>
    '<div class="genesis-chapter-row"><div class="genesis-chapter-label"><strong>'+n+'. kapitola</strong><span>'+escapeHtml(genesisChapterTitles[n-1])+'</span></div>'+
    '<a href="https://www.bible.com/cs/bible/15/GEN.'+n+'.BIBLE21" target="_blank" rel="noopener noreferrer" aria-label="Číst Genesis '+n+' v Bibli21">📖 Číst</a></div>'
   ).join('')+'</div>'
  ).join('');
 const chaptersAccordion=accordion(['📑','Obsah knihy Genesis','Všech 50 kapitol přehledně po skupinách.',genesisChapters]);
 const links=[
  ['🌍','Stvoření nebe a země','Genesis 1–2','creation',1,2,'https://m.egwwritings.org/cs/book/11254.103'],
  ['🌿','Zahrada Eden a první lidé','Genesis 2,4–25','eden',2,2,'https://m.egwwritings.org/cs/book/11254.139'],
  ['🌿','Pád člověka a zaslíbení','Genesis 3','fall',3,3,'https://m.egwwritings.org/cs/book/11254/toc'],
  ['🌾','Kain a Ábel','Genesis 4,1–16','kain',4,5,'https://m.egwwritings.org/cs/book/11254.236'],
  ['🌳','Adamovi potomci','Genesis 5','adamovi-potomci',5,6,'https://m.egwwritings.org/cs/book/11254.269'],
  ['🛶','Noe a veliká archa','Genesis 6–9','noe',6,7,'https://m.egwwritings.org/cs/book/11254.312'],
  ['🧱','Babylonská věž','Genesis 11,1–9','babel',11,10,'https://m.egwwritings.org/cs/book/11254.425'],
  ['🏕️','Abram opouští domov','Genesis 12','abram',12,11,'https://m.egwwritings.org/cs/book/11254.455'],
  ['🪜','Žebřík do nebe','Genesis 28,10–22','ladder',28,17,'https://m.egwwritings.org/en/book/84.758'],['💧','Jákob a Ráchel u studny','Genesis 29,1–14','rachel',29,10,'https://m.egwwritings.org/en/book/84.758'],['🕯️','Lábanův podvod a Jákobova svatba','Genesis 29,15–30','wedding',29,15,'https://m.egwwritings.org/en/book/84.758'],['🐑','Jákobova rodina a jeho stáda','Genesis 29,31–30,43','family',30,17,'https://m.egwwritings.org/en/book/84.758'],['🐪','Jákobův útěk od Lábana','Genesis 31','flight',31,3,'https://m.egwwritings.org/en/book/84.758'],['🌅','Jákobův zápas u Jaboku','Genesis 32,2–33','jabbok',32,18,'https://m.egwwritings.org/en/book/84.813'],['🤝','Jákobovo setkání s Ezauem','Genesis 33,1–20','reunion',33,18,'https://m.egwwritings.org/en/book/84.813']
 ].filter(([, , ,id])=>!BIBLE_TRIAL_ONLY||trialStoryIds.has(id)).map(([emoji,label,ref,id,chapter,egwChapter,egwUrl])=>
  '<div class="genesis-story-item"><button type="button" class="genesis-related-story" data-page="story" data-id="'+id+'"><span>'+emoji+'</span><strong>'+label+'</strong><small>'+ref+'</small><span aria-hidden="true">›</span></button>'+
  '<div class="genesis-story-resources"><a href="https://www.bible.com/cs/bible/15/GEN.'+chapter+'.BIBLE21" target="_blank" rel="noopener noreferrer">📖 Číst v Bibli online</a>'+
  '<a href="'+egwUrl+'" target="_blank" rel="noopener noreferrer">📚 EGW: kapitola '+egwChapter+' v Patriarchové a proroci</a></div></div>'
 ).join('');
 return '<section class="genesis-enrichment"><div class="genesis-section-heading"><h2>✨ Objevuj Genesis do hloubky</h2><p>Otevři jen to, co tě zajímá.</p></div>'+
  chaptersAccordion+panels.slice(0,3).map(accordion).join('')+mapAcc+panels.slice(3).map(accordion).join('')+
  '<details class="genesis-accordion genesis-related-accordion" name="genesis-guide"><summary><span class="genesis-accordion-icon" aria-hidden="true">📖</span><span class="genesis-accordion-titles"><strong>Příběhy z této knihy</strong><small>Přejdi rovnou do příběhů, které už v aplikaci máme.</small></span><span class="genesis-accordion-chevron" aria-hidden="true">⌄</span></summary>'+
  '<div class="genesis-accordion-content genesis-related-content"><div class="genesis-read-tools">'+readerButton()+'</div><div class="genesis-speak-content"><div class="genesis-related-items">'+links+'</div></div></div></details></section>';
}


/* Exodus: vzorová encyklopedie podle Genesis; všechna rozbalení využívají
 * jednotný mechanismus jeden otevřený panel + stabilizovaný posun. */
function exodusEnrichment(){
 const htmlEscape=escapeHtml;
 const chapter=(n)=>'https://www.bible.com/cs/bible/15/EXO.'+n+'.BIBLE21';
 const egwRoot='https://m.egwwritings.org/cs/book/11254/toc';
 const egwChapters=[
  [22,'Mojžíš','https://m.egwwritings.org/cs/book/11254.976'],
  [23,'Rány egyptské','https://m.egwwritings.org/cs/book/11254.1040'],
  [24,'„Jití Hospodinovo“',egwRoot],
  [25,'Odchod',egwRoot],
  [26,'Od Rudého moře k Sinaji','https://m.egwwritings.org/cs/book/11254.1190'],
  [27,'Izraeli dán zákon','https://m.egwwritings.org/cs/book/11254.1242'],
  [28,'Modloslužebnictví u Sinaje','https://m.egwwritings.org/cs/book/11254.1314'],
  [30,'Stánek úmluvy a služba v něm',egwRoot]
 ];
 const listCards=(items)=>'<div class="genesis-people">'+items.map(([name,reference,description])=>
  '<div class="genesis-person"><div class="genesis-person-top"><strong>'+htmlEscape(name)+'</strong>'+readerButton()+'</div><span>'+htmlEscape(reference)+'</span><p>'+htmlEscape(description)+'</p></div>').join('')+'</div>';
 const accordion=([emoji,title,desc,content])=>
  '<details class="genesis-accordion" name="genesis-guide"><summary><span class="genesis-accordion-icon" aria-hidden="true">'+emoji+'</span><span class="genesis-accordion-titles"><strong>'+htmlEscape(title)+'</strong><small>'+htmlEscape(desc)+'</small></span><span class="genesis-accordion-chevron" aria-hidden="true">⌄</span></summary><div class="genesis-accordion-content"><div class="genesis-read-tools">'+readerButton()+'</div><div class="genesis-speak-content">'+content+'</div></div></details>';
 const titles=[
  'Izraelité pod egyptským útlakem','Narození Mojžíše a útěk do Midjánu','Hořící keř a Mojžíšovo povolání','Áron pomáhá Mojžíšovi','První setkání s faraonem','Boží zaslíbení a Mojžíšův rod','Hospodin před faraonem','Další egyptské rány','Rána na dobytek, vředy a krupobití','Kobylky a tma',
  'Ohlášení poslední rány','Pesach a odchod z Egypta','Zasvěcení prvorozených a cesta','Přechod přes moře','Píseň Mojžíše a Miriam','Mana a křepelky','Voda ze skály a Amálek','Jitro radí Mojžíšovi','Izrael pod horou Sinaj','Desatero',
  'Další pravidla pro život','Právo a spravedlnost','Smlouva a zaslíbená země','Potvrzení smlouvy','Pokyny pro svatyni a schránu','Stavba svatostánku','Oltář a nádvoří','Roucha kněží','Uvedení kněží do služby','Kadidlový oltář a další pokyny',
  'Řemeslníci a sobota','Zlaté tele','Mojžíš prosí za lid','Obnovení smlouvy','Lidé přinášejí dary na svatyni','Stavba svatostánku pokračuje','Výroba schrány a zařízení','Oltář a nádvoří jsou dokončeny','Kněžská roucha a hotové dílo','Svatostánek je postaven'
 ];
 const sections=[
  ['V Egyptě',1,12],['Z Egypta k hoře Sinaj',13,18],['Smlouva a pokyny pro svatyni',19,31],['Zlaté tele a dokončení svatyně',32,40]
 ];
 const chapterHtml='<p class="genesis-chapter-intro">Všech 40 kapitol Exodu. U každé najdeš krátký název a odkaz na odpovídající kapitolu Bible21.</p>'+
  sections.map(([title,start,end])=>'<div class="genesis-chapter-group"><h3>'+htmlEscape(title)+' <small>('+start+'–'+end+')</small></h3>'+
   Array.from({length:end-start+1},(_,i)=>start+i).map(n=>
    '<div class="genesis-chapter-row"><div class="genesis-chapter-label"><strong>'+n+'. kapitola</strong><span>'+htmlEscape(titles[n-1])+'</span></div>'+
    '<a href="'+chapter(n)+'" target="_blank" rel="noopener noreferrer" aria-label="Číst Exodus '+n+' v Bibli21">📖 Číst</a></div>').join('')+'</div>').join('');
 const panels=[
  ['👥','Hlavní postavy','Kdo vystupuje v nejdůležitějších událostech knihy?',
   listCards([
    ['Mojžíš','Exodus 2–40','Zachráněný chlapec se stává vůdcem Izraelitů a prostředníkem smlouvy na Sinaji.'],
    ['Áron','Exodus 4–40','Mojžíšův bratr mluví jeho jménem před faraonem a později slouží jako velekněz.'],
    ['Miriam','Exodus 2; 15','Mojžíšova sestra jej hlídá jako dítě a po přechodu moře vede ženy ve zpěvu.'],
    ['Faraon','Exodus 1–14','Egyptský panovník, který odmítá propustit Izraelity. Bible neuvádí jeho osobní jméno.'],
    ['Izraelský lid','Exodus 1–40','Celý národ prochází z otroctví ke svobodě a učí se žít podle Boží smlouvy.']
   ])],
  ['🧑‍🤝‍🧑','Vedlejší postavy','Také jejich rozhodnutí mají velký význam.',
   listCards([
    ['Jókebed','Exodus 2,1–10','Mojžíšova matka ho ukrývá a později se o něj znovu stará.'],
    ['Šifra a Pua','Exodus 1,15–21','Odvážné porodní báby, které odmítnou krutý příkaz.'],
    ['Faraonova dcera','Exodus 2,5–10','Nachází dítě v košíku na Nilu a přijímá ho za syna.'],
    ['Cipora','Exodus 2; 4; 18','Mojžíšova manželka, dcera midjánského kněze Jitra.'],
    ['Jitro','Exodus 3; 18','Mojžíšův tchán, který mu poradí rozdělit odpovědnost mezi další lidi.'],
    ['Jozue a Chúr','Exodus 17; 24; 33','Pomáhají Mojžíšovi při vedení lidu.'],
    ['Besaleel a Oholíab','Exodus 31; 35–38','Zruční řemeslníci pověření pracemi na svatyni.']
   ])],
  ['🏺','Kdy se to odehrává?','Co víme o starověkém Egyptě a datování exodu?',
   '<p>Vyprávění začíná v <strong>egyptském prostředí</strong>, kde se Izraelité podle Bible stali nucenými pracovníky. Egypt měl města, chrámové komplexy, správu, zemědělství podél Nilu a mocného panovníka.</p>'+
   '<p><strong>Přesné datum exodu není historicky jisté.</strong> V odborné literatuře najdeš různé návrhy, například 15. nebo 13. století př. n. l. Není bezpečné vydávat jeden konkrétní letopočet, jméno faraona či trasu za prokázaný fakt.</p>'+
   '<p>Po odchodu z Egypta vyprávění pokračuje v pouštních oblastech a pod horou Sinaj. Zbytek čtyřicetiletého putování patří zejména do Numeri a Deuteronomia.</p>'],
  ['🌾','Jak vypadal každodenní život?','Cihly, poušť, voda a táborový život.',
   listCards([
    ['Práce z hlíny a slámy','Exodus 1; 5','Egypťané používali nepálené cihly; kniha líčí náročnou nucenou práci Izraelitů.'],
    ['Nil a zavlažování','Exodus 2; 7','Velká řeka byla pro egyptský život a zemědělství zásadní.'],
    ['Život v poušti','Exodus 15–17','Putující lidé potřebovali vodu, potravu, ochranu a místo k odpočinku.'],
    ['Pesach a rodina','Exodus 12–13','Rodiny si měly připomínat vysvobození a vyprávět o něm dětem.'],
    ['Stan setkávání','Exodus 25–40','Přenosná svatyně měla být místem bohoslužby a znamením Boží přítomnosti.']
   ])],
  ['⏳','Časová osa Exodu','Od útlaku ke svatyni.',
   '<ol class="genesis-timeline">'+[
    ['Útlak v Egyptě','Exodus 1'],
    ['Mojžíšovo narození a povolání','Exodus 2–4'],
    ['Setkání s faraonem a egyptské rány','Exodus 5–11'],
    ['Pesach a odchod','Exodus 12–13'],
    ['Přechod přes moře','Exodus 14–15'],
    ['Mana, voda a cesta k Sinaji','Exodus 16–18'],
    ['Smlouva a Desatero','Exodus 19–24'],
    ['Pokyny pro svatyni a zlaté tele','Exodus 25–34'],
    ['Dokončení svatyně','Exodus 35–40']
   ].map(([label,ref])=>'<li>'+htmlEscape(label)+' <small>'+ref+'</small></li>').join('')+
   '</ol><p class="genesis-muted">Jde o pořadí vyprávění, ne o přesné letopočty.</p>'],
  ['❤️','Co si z Exodu odnést?','Otázky pro děti i dospělé.',
   '<p>Exodus propojuje vysvobození, odvahu, odpovědnost, důvěru a společný život podle pravidel.</p>'+
   '<ul><li>Proč se Šifra a Pua nebály postavit nespravedlivému rozkazu?</li><li>Co by bylo nejtěžší na dlouhé cestě pouští?</li><li>Proč má svobodný člověk také odpovědnost za ostatní?</li><li>Jak nám dnes může připomínání důležitých událostí pomáhat?</li></ul>'],
  ['📚','Ellen G. Whiteová – další souvislosti','Doplňující adventistický výklad napříč celou knihou Exodus.',
   '<p>V knize <em>Patriarchové a proroci</em> Ellen G. Whiteová rozebírá Mojžíšův život, egyptské rány, cestu z otroctví, Desatero i svatyni. Níže je krátké shrnutí jejích hlavních důrazů; <strong>nejde o doslovné biblické výroky</strong>.</p>'+
   '<div class="genesis-egw-list">'+[
    ['🧺 Mojžíšovo dětství a povolání','Vyzdvihuje vliv rodinné výchovy, odvahu Mojžíšovy matky a dlouhou přípravu budoucího vůdce.',egwChapters[0]],
    ['⚡ Faraon a egyptské rány','Všímá si zatvrzelosti faraona, důležitosti osobní odpovědnosti a postupných varování.',egwChapters[1]],
    ['🌊 Vysvobození a cesta pouští','Upozorňuje na střídání odvahy a nedůvěry, ale také na péči o žíznivé a hladové poutníky.',egwChapters[4]],
    ['📜 Desatero a smlouva','Představuje Boží zákon jako rámec věrnosti Bohu a spravedlivého jednání mezi lidmi.',egwChapters[5]],
    ['🐂 Zlaté tele','Ukazuje, jak rychle může lid opustit své sliby, a zdůrazňuje Mojžíšovu přímluvu.',egwChapters[6]],
    ['⛺ Svatyně','Vysvětluje symboliku svatyně, její vybavení a poučení o Boží blízkosti a záchraně.',egwChapters[7]]
   ].map(([name,description,item])=>
    '<div><strong>'+htmlEscape(name)+'</strong><p>'+htmlEscape(description)+'</p><a href="'+item[2]+'" target="_blank" rel="noopener noreferrer">📚 EGW: '+item[0]+'. kapitola – '+htmlEscape(item[1])+' ↗</a></div>'
   ).join('')+
   '</div><p class="genesis-muted">Některé odkazy vedou přímo na kapitolu, jiné do obsahu knihy, kde je možné kapitolu zvolit.</p>']
 ];
 const mapPoints=atlasJourneyPoints.exodus;
 const map=bookMapZoomButton()+'<div class="genesis-map exodus-map illustrated-journey-map" data-journey-book="EXO" role="group" aria-label="Schématická mapa exodu">'+
  '<span class="journey-north" role="img" aria-label="Sever">↑ S</span><span class="historical-map-label exodus-sea-label" aria-hidden="true">Rudé moře</span>'+
  '<svg class="genesis-route" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="'+atlasJourneyRoutes.exodus+'" fill="none" stroke="#996739" stroke-width="1.25" stroke-dasharray="2.5 1.7" stroke-linecap="round"/></svg>'+
  mapPoints.map(([id,name,ref,desc,x,y])=>
   '<button class="genesis-map-point exodus-map-point" data-exodus-place="'+id+'" type="button" aria-pressed="false" style="left:'+x+'%;top:'+y+'%" aria-label="'+htmlEscape(name)+' – otevřít detail"><span class="genesis-map-dot"></span><span>'+htmlEscape(name)+'</span></button>'
  ).join('')+'</div>'+
  bookMapDistance('Od moře k Maře šli podle Exodu tři dny pouští. Kvůli nejisté poloze obou míst lze délku tohoto úseku vyjádřit spíš v dnech než v kilometrech.', 'https://www.bible.com/cs/bible/15/EXO.15.22-23.B21', 'Exodus 15,22–23 ↗')+
  '<div class="genesis-map-info" id="exodus-map-info" aria-live="polite"><strong>👆 Klepni na místo na mapě</strong><p>Dozvíš se, co se zde podle knihy Exodus stalo.</p></div>'+
  '<p class="genesis-muted"><strong>Pozor:</strong> jde o názorné schéma, nikoli geografickou nebo archeologicky potvrzenou trasu. Umístění zastávek a přechodu přes moře není spolehlivě prokázáno.</p>';
 const mapAccordion=accordion(['🗺️','Biblická mapa – cesta z Egypta','Sedm klikacích míst a vysvětlení.',map]);
 const events=[
  ['🧺','Mojžíš v košíku','Exodus 2',2,egwChapters[0]],
  ['🔥','Hořící keř','Exodus 3',3,egwChapters[0]],
  ['⚡','Egyptské rány','Exodus 7–11',7,egwChapters[1]],
  ['🍞','Pesach a vysvobození','Exodus 12–13',12,egwChapters[2]],
  ['🌊','Přechod přes moře','Exodus 14–15',14,egwChapters[3]],
  ['🏕️','Mana a voda na poušti','Exodus 16–17',16,egwChapters[4]],
  ['📜','Desatero na Sinaji','Exodus 19–20',20,egwChapters[5]],
  ['🐂','Zlaté tele a odpuštění','Exodus 32–34',32,egwChapters[6]],
  ['⛺','Stavba svatyně','Exodus 35–40',35,egwChapters[7]]
 ];
 const storyItems=events.map(([emoji,title,ref,chapterNo,egw])=>
  '<div class="genesis-story-item"><div class="exodus-event-title"><span>'+emoji+'</span><strong>'+htmlEscape(title)+'</strong><small>'+htmlEscape(ref)+'</small></div>'+
  '<div class="genesis-story-resources"><a href="'+chapter(chapterNo)+'" target="_blank" rel="noopener noreferrer">📖 Číst v Bibli21</a>'+
  '<a href="'+egw[2]+'" target="_blank" rel="noopener noreferrer">📚 EGW: '+egw[0]+'. kapitola</a></div></div>'
 ).join('');
 const storiesAccordion=accordion(['📖','Hlavní příběhy z této knihy','Devět důležitých událostí s odkazy na Bibli a EGW.',
  '<p class="exodus-story-note">Samostatné interaktivní příběhy o Mojžíšovi v naší aplikaci ještě nejsou hotové. Tady můžeš přímo číst biblické kapitoly a související komentáře.</p><div class="genesis-related-items">'+storyItems+'</div>']);
 return '<section class="genesis-enrichment exodus-enrichment"><div class="genesis-section-heading"><h2>✨ Objevuj Exodus do hloubky</h2><p>Rozklikni si jen to, co tě zajímá.</p></div>'+
  accordion(['📑','Obsah knihy Exodus','Všech 40 kapitol přehledně po tématech.',chapterHtml])+
  panels.slice(0,3).map(accordion).join('')+mapAccordion+panels.slice(3).map(accordion).join('')+
  storiesAccordion+'</section>';
}

function renderBookDetail(id){
 const idx=Number(id),b=bibleBooks[idx];if(!b)return navigate('books');
 const all=bookTestament==='ALL';
 if(!all)bookTestament=b.testament;
 const bookGuide=detailedBookGuide(b.name);
 const prev=idx>0&&(all||bibleBooks[idx-1].testament===b.testament)?idx-1:null,next=idx+1<bibleBooks.length&&(all||bibleBooks[idx+1].testament===b.testament)?idx+1:null;
 const art=bookBookArt[b.group]||'📖';const artType={'Pentateuch':'desert','Historické':'city','Proroci':'stars','Evangelia':'hills','Poezie a moudrost':'stars','Dopisy':'scroll','Dějiny církve':'sea','Proroctví':'stars'}[b.group]||'hills';
 const pos=idx+1,allOfSame=bibleBooks.filter(x=>x.testament===b.testament),position=allOfSame.indexOf(b)+1;
 app.innerHTML=`<div class="page-head"><button class="back" data-page="book-list" data-id="${bookTestament}">← Seznam knih</button><span class="eyebrow dark">OBJEVUJ BIBLICKOU KNIHOVNU</span></div><article class="book-detail-card new-cover">
  <div class="illustrated-book illustrated-${artType} art-${b.testament.toLowerCase()}"${bookGuide?.coverFocus ? ` data-cover-focus="${escapeHtml(bookGuide.coverFocus)}"` : ''} style="background-image:linear-gradient(0deg,rgba(16,35,30,.86),rgba(16,35,30,.05) 72%),url(assets/${bookArtFile(b)})"><div class="cover-rays"></div><div class="cover-land cover-land-back"></div><div class="cover-land cover-land-front"></div><span class="cover-emblem" aria-hidden="true">${art}</span><strong class="cover-title">${escapeHtml(b.name)}</strong><span class="cover-counter">${position}. z ${allOfSame.length} knih ${b.testament==='SZ'?'Starého':'Nového'} zákona</span><span class="cover-tag">${escapeHtml(b.group)}</span><button type="button" class="cover-open" data-art-zoom="cover" data-src="assets/${escapeHtml(bookArtFile(b))}" aria-label="Zvětšit obálku knihy ${escapeHtml(b.name)}"><span aria-hidden="true">⛶</span></button></div>
  <div class="book-detail-body"><span class="eyebrow dark">OTEVŘI STAROVĚKOU KNIHOVNU</span><h1>${escapeHtml(b.name)}</h1>${idx===0?'<nav class="genesis-book-sources" aria-label="Otevřít biblické zdroje"><a href="https://www.bible.com/cs/bible/15/GEN.1.BIBLE21" target="_blank" rel="noopener noreferrer">📖 Číst Genesis od 1. kapitoly</a><a href="https://m.egwwritings.org/cs/book/11254/toc" target="_blank" rel="noopener noreferrer">📚 EGW: Patriarchové a proroci – obsah</a></nav>':idx===1?'<nav class="genesis-book-sources" aria-label="Otevřít zdroje k Exodu"><a href="https://www.bible.com/cs/bible/15/EXO.1.BIBLE21" target="_blank" rel="noopener noreferrer">📖 Číst Exodus od 1. kapitoly</a><a href="https://m.egwwritings.org/cs/book/11254/toc" target="_blank" rel="noopener noreferrer">📚 EGW: Patriarchové a proroci – obsah</a></nav>':b.name==='Leviticus'?leviticusBookSources():bookGuide?pentateuchBookSources(b.name,bookGuide):''}<div class="book-lesson-grid"><section class="lesson-card"><div class="readable-head"><h2>📖 Stručně</h2>${readerButton()}</div><div class="readable-content"><p>${escapeHtml(b.summary)}</p></div></section><section class="lesson-card"><div class="readable-head"><h2>📚 Příběh knihy</h2>${readerButton()}</div><div class="readable-content"><p>${escapeHtml(moreAboutBook(b,bookGuide))}</p></div></section><section class="lesson-card warm"><div class="readable-head"><h2>💡 Věděl jsi, že…?</h2>${readerButton()}</div><div class="readable-content"><p>${escapeHtml(b.fact)}</p></div></section></div>${idx===0?genesisEnrichment():idx===1?exodusEnrichment():b.name==='Leviticus'?leviticusEnrichment():bookGuide?pentateuchEnrichment(b.name,bookGuide):''}<div class="lesson-path"><div><strong>🧭 Najdi ji v Bibli</strong><p>${b.testament==='SZ'?'Starý':'Nový'} zákon · ${escapeHtml(b.group)} · ${pos}. kniha v pořadí celé Bible</p></div><button class="btn alt" data-page="book-list" data-id="${bookTestament}">Zobrazit knihovnu</button></div><p class="muted source-note">Krátký výukový úvod. Ilustrace je symbolická a nepředstavuje historickou rekonstrukci.</p></div></article><div class="game-buttons book-neighbor-buttons"><button class="btn alt" data-page="book-detail" data-id="${prev}" ${prev===null?'disabled':''}>← Předchozí kniha</button><button class="btn" data-page="book-detail" data-id="${next}" ${next===null?'disabled':''}>Další kniha →</button></div>`;
}

function setupBookGame(testament,mode='order',level=0){bookTestament=testament;bookMode=testament==='ALL'&&mode==='order'?'classify':mode;bookOrderVariant='consecutive';bookNeighborVariant=testament==='ALL'?'random':'consecutive';bookLevel=Math.max(0,Math.min(bookGameLevelCount()-1,(mode==='order'&&testament!=='ALL'?Number(state.bookLastOrderLevel?.[testament]??level):level)));resetGame();navigate('book-game');}
function activeGameGroup(){if(bookIsNeighbor())return bookNeighborQuestions.map(q=>q.target);if(bookMode==='order'){const all=bibleBooks.filter(b=>b.testament===bookTestament);return bookOrderVariant==='random'?bookOrderRandomIds.map(i=>bibleBooks[i]).filter(Boolean):bookGroups(bookTestament)[bookLevel];}if(bookMode==='classify')return bookClassifyQuestions;return bookGroups(bookTestament)[bookLevel];}
function modeTarget(){
 const books=bookPool(),grp=activeGameGroup(),i=bookPicked.length;
 if(bookMode==='order')return grp[i]?.name;
 if(bookIsNeighbor())return bookNeighborQuestions[i]?.target.name;
 return grp[i]?.testament;
}
function optionsForCurrent(){
 const group=activeGameGroup(),target=modeTarget(),i=bookPicked.length;
 if(bookMode==='classify')return ['SZ','NZ'];
 if(bookMode==='order')return bookOrderChoices;
 const all=bibleBooks.filter(b=>b.testament===bookTestament).map(b=>b.name);
 const outside=seededShuffle(all.filter(n=>n!==target),bookLevel*19+i*29+(bookMode==='previous'?17:5));
 return seededShuffle([target,...outside.slice(0,3)],bookLevel*37+i*11);
}
function markGameComplete(){const key=bookOrderKey(),score=bookPointsNow();state.bookGames[key]=true;if(bookMode==='order'&&bookOrderVariant==='consecutive')state.bookGames[bookTestament+'-'+bookLevel]=true;bookEarned=grantStars('books:'+key,bookScoredMode()?score:5);save();}
function renderBookGame(){
 const groups=bookTestament==='ALL'?[]:bookGroups(bookTestament),group=activeGameGroup(),names=group.map(b=>b.name),i=bookPicked.length,win=i>=names.length,all=bookPool();
 let instruction='';
 if(bookMode==='order')instruction=bookOrderVariant==='random'?'Pět knih náhodně vybraných z celého '+(bookTestament==='SZ'?'Starého':'Nového')+' zákona. Seřaď je podle pořadí v Bibli.':'Klikej na pět po sobě jdoucích knih ve správném pořadí.';
 if(bookMode==='next')instruction='Která kniha následuje po „'+escapeHtml(bookNeighborQuestions[i]?.source.name||'')+'“?';
 if(bookMode==='previous')instruction='Která kniha je před „'+escapeHtml(bookNeighborQuestions[i]?.source.name||'')+'“?';
 if(bookMode==='classify')instruction='Kam patří kniha „'+escapeHtml(group[i]?.name||'')+'“?';
 const choices=win?'':bookRoundChoices().filter(n=>bookMode!=='order'||!bookPicked.includes(n)).map(n=>`<button data-book-pick="${escapeHtml(n)}" class="${bookWrongAnswers.has(i+'|'+n)?'book-option-wrong':''}" ${bookWrongAnswers.has(i+'|'+n)?'aria-label="Nesprávná odpověď – '+escapeHtml(n)+'"':''}>${n==='SZ'?'Starý zákon':n==='NZ'?'Nový zákon':escapeHtml(n)}${bookWrongAnswers.has(i+'|'+n)?' ✕':''}</button>`).join('');
 const modeLabel=bookTestament==='ALL'?{classify:'Starý, nebo Nový zákon?',next:'Kdo je další?',previous:'Kdo je před?'}:{order:'Seřaď knihy',next:'Kdo je další?',previous:'Kdo je před?'};
 const orderChoice=bookMode==='order'?`<div class="book-order-variants" role="group" aria-label="Výběr způsobu řazení"><button class="${bookOrderVariant==='consecutive'?'active':''}" data-order-variant="consecutive">📚 Pět knih po sobě · 5 ⭐</button><button class="${bookOrderVariant==='random'?'active':''}" data-order-variant="random">🎲 Pět náhodných knih · 10 ⭐</button></div>`:'';
 const neighborChoice=bookIsNeighbor()&&bookTestament!=='ALL'?`<div class="book-order-variants" role="group" aria-label="Výběr pořadí otázek"><button class="${bookNeighborVariant==='consecutive'?'active':''}" data-neighbor-variant="consecutive">📚 Postupně · 5 ⭐</button><button class="${bookNeighborVariant==='random'?'active':''}" data-neighbor-variant="random">🎲 Náhodně z ${bookScopeLabel()} · 10 ⭐</button></div>`:'';
 const points=bookScoredMode()?`<div class="book-order-score"><strong>⭐ ${bookPointsNow()} / ${bookMaxPoints()}</strong><span>Chyby: ${gameMistakes}</span><span>Nejlepší získaný výsledek této sady: ${bookBestScore()} ⭐</span></div>`:'';
 const randomMode=(bookMode==='order'&&bookOrderVariant==='random')||(bookIsNeighbor()&&bookNeighborVariant==='random');
 const title=bookMode==='classify'?'NÁHODNÉ KNIHY Z CELÉ BIBLE':randomMode?'NÁHODNĚ Z '+bookScopeLabel().toUpperCase():`POSTUPNĚ · VÝZVA ${bookLevel+1}`;
 const winText=win?`<h2>🎉 Výborně! Sada dokončena.</h2><p class="book-win-points">${escapeHtml(bookFeedback)}</p>`:'';
 const nextLabel=bookMode==='classify'?'Dalších 5 náhodných knih →':randomMode?'Dalších 5 náhodných otázek →':bookLevel===bookGameLevelCount()-1?'Znovu od začátku ↺':'Dalších 5 otázek →';
 const levels=bookMode==='order'&&bookOrderVariant==='consecutive'&&bookTestament!=='ALL'?`<div class="detail-box book-level-chooser"><h3>📚 Vyber sadu · ${bookGroups(bookTestament).length} sad</h3><div class="book-level-grid">${bookGroups(bookTestament).map((g,j)=>`<button class="book-level-button ${bookLevel===j?'active':''}" data-book-level="${j}" aria-pressed="${bookLevel===j}"><strong>Sada ${j+1}</strong><small>${g.length} ${g.length===1?'kniha':g.length>=2&&g.length<=4?'knihy':'knih'}</small>${state.bookGames?.[bookTestament+'-'+j+'-order']?' <span aria-label="Dokončeno">✓</span>':''}</button>`).join('')}</div></div>`:'';
 const section=bookTestaments.find(t=>t.id===bookTestament);
 const art={SZ:'card-old-testament.svg',NZ:'card-new-testament.svg',ALL:'card-whole-bible.svg'}[bookTestament];
 app.innerHTML=`<div class="page-head compact-book-heading active-book-heading" style="--book-head-image:url('assets/${art}')"><h1>${section.emoji} ${section.title} <small>Hry s knihami</small></h1></div><div class="game-mode-grid">${Object.entries(modeLabel).map(([key,label])=>`<button class="mode-card ${bookMode===key?'active':''}" data-game-mode="${key}">${label}</button>`).join('')}</div>${orderChoice}${neighborChoice}${levels}<section class="paper game-paper"><div class="game-top"><span class="pill">${modeLabel[bookMode]}</span><span class="muted">${i} / ${names.length}</span></div><div class="progress"><span style="width:${Math.round(100*i/names.length)}%"></span></div>${winText}${win?'':`<div class="game-instruction-row"><p class="game-instruction">${instruction}</p><button class="read-chip" data-read-book-question>🔊 Přečíst</button></div>`}<div class="chosen-books">${bookPicked.map((n,j)=>`<span class="chosen-book filled">${escapeHtml(bookMode==='classify'?group[j].name:n)}</span>`).join('')}</div><div class="book-options">${choices}</div>${win?'':`<div class="game-feedback" role="status" aria-live="polite">${escapeHtml(bookFeedback||'Vyber správnou odpověď. Chyby snižují body, ale můžeš to zkoušet dál.')}</div>`}<div class="game-buttons">${bookScoredMode()?'':`<button class="btn alt" data-game-undo ${!i?'disabled':''}>↶ Vrátit krok</button><button class="btn alt" data-game-reset>Začít znovu</button>`}<button class="btn" data-game-next ${!win?'disabled':''}>${nextLabel}</button></div>${points}</section>`;
}
function pickBook(name){
 const target=modeTarget();if(bookPicked.length>=activeGameGroup().length)return;
 if(name===target){bookPicked.push(name);bookFeedback='✅ Správně! '+(bookPicked.length===activeGameGroup().length?'Celá sada je hotová.':'Pokračuj na další otázku.');if(bookPicked.length===activeGameGroup().length){markGameComplete();bookFeedback='🎉 Dokončeno! Výsledek '+bookPointsNow()+' / '+bookMaxPoints()+' ⭐. Nově získáno '+bookEarned+' ⭐.';}}
 else {const wrongKey=bookPicked.length+'|'+name;if(!bookWrongAnswers.has(wrongKey)){bookWrongAnswers.add(wrongKey);gameMistakes++;bookFeedback='❌ Nesprávně. Tato možnost je označená červeně. Zbývá '+bookPointsNow()+' / '+bookMaxPoints()+' ⭐.';}else{bookFeedback='❌ Tuto odpověď už jsi zkoušel(a). Další hvězdička se neodečítá.';}}
 renderBookGame();
}

// Hry a výzvy: samostatná sada výukových aktivit. Bez online žebříčku.
const playQuestions=[
 {kind:'riddle',q:'Byl jsem malý chlapec, ale stal jsem se králem už v osmi letech. Kdo jsem?',a:['Jošijáš','David','Samuel','Šalomoun'],correct:0,why:'Jošijáš se stal králem v osmi letech (2Kr 22,1).'},
 {kind:'riddle',q:'Při dlouhém Pavlově kázání jsem usnul v okně. Kdo jsem?',a:['Eutychos','Timoteus','Onesimos','Silas'],correct:0,why:'Eutychos usnul, spadl z okna a Pavel ho objal (Sk 20,7–12).'},
 {kind:'riddle',q:'Ztratil jsem železnou sekeru do vody a prorok Elíša mi pomohl. Kde o tom čteš?',a:['2. Královská','Genesis','Skutky','Matouš'],correct:0,why:'Událost s vypůjčenou sekerou najdeš v 2Kr 6,1–7.'},
 {kind:'riddle',q:'Se třemi stovkami mužů jsem porazil větší nepřátelské vojsko. Kdo jsem?',a:['Gedeón','Saul','Jozue','Goliáš'],correct:0,why:'Gedeón a tři sta mužů vystupují v knize Soudců 7.'},
 {kind:'quiz',q:'Kdo v Bibli uviděl nebeské ohnivé koně a vozy okolo Elíši?',a:['Elíšův služebník','Aramejský král','Josef','Pavel'],correct:0,why:'Elíša prosil, aby Hospodin otevřel služebníkovi oči (2Kr 6,17).'},
 {kind:'quiz',q:'Kdo nalezl knihu Zákona při opravě jeruzalémského chrámu?',a:['Velekněz Chilkijáš','Daniel','Noe','Petr'],correct:0,why:'Chilkijáš našel knihu Zákona a odevzdal ji písaři Šáfanovi (2Kr 22,8).'},
 {kind:'quiz',q:'Který apoštol ztroskotal na cestě do Říma?',a:['Pavel','Matouš','Jan','Jakub'],correct:0,why:'O Pavlově ztroskotání vyprávějí Skutky 27–28.'},
 {kind:'quiz',q:'Která biblická kniha obsahuje příběh o čtyřech malomocných u Samaří?',a:['2. Královská','Rút','Zjevení','Marek'],correct:0,why:'Příběh je ve 2Kr 7.'},
 {kind:'truefalse',q:'Prorok Elíša nechal zajaté Aramejce v Samaří pohostit a propustit.',a:['Pravda','Nepravda'],correct:0,why:'Podle 2Kr 6,22–23 dostali jídlo a pití a poté odešli.'},
 {kind:'truefalse',q:'Eutychos usnul při Pavlově kázání v synagoze za bílého dne.',a:['Pravda','Nepravda'],correct:1,why:'Sk 20,7–9 popisují noční shromáždění ve vrchní místnosti.'},
 {kind:'truefalse',q:'Danielova kniha patří do Nového zákona.',a:['Pravda','Nepravda'],correct:1,why:'Daniel je kniha Starého zákona.'},
 {kind:'truefalse',q:'Rút byla Mojžíšovou sestrou.',a:['Pravda','Nepravda'],correct:1,why:'Mojžíšovou sestrou byla Mirjam (Ex 15,20).'},
 {kind:'where',q:'Ve které knize najdeš příběh o Eutychovi?',a:['Skutky','Jan','Genesis','Přísloví'],correct:0,why:'Přečti si Skutky 20,7–12.'},
 {kind:'where',q:'Ve které knize najdeš příběh o Noemově arše?',a:['Genesis','Exodus','Soudců','Lukáš'],correct:0,why:'Příběh Noema je v Genesis 6–9.'},
 {kind:'where',q:'Ve které knize hledat Gedeóna?',a:['Soudců','Jób','Žalmy','Římanům'],correct:0,why:'Gedeónův příběh je v Soudců 6–8.'},
 {kind:'where',q:'Ve které knize hledat věznění a vysvobození Petra?',a:['Skutky','Rút','Leviticus','Malachiáš'],correct:0,why:'Příběh najdeš ve Skutcích 12.'}
];
const playModes=[['riddle','🔍','Biblické detektivky','Hádej, kdo jsem nebo o jakou událost jde.'],['quiz','🏆','Velký biblický kvíz','Postavy, události a překvapivé souvislosti.'],['truefalse','⚖️','Pravda, nebo omyl?','Rozhodni, zda biblické tvrzení platí.'],['where','🗺️','Najdi v Bibli','Najdi knihu, ve které se příběh odehrává.']];
let playMode='riddle',playStep=0,playScore=0,playSelected=null;
// Herní otázky mají trvalé ID a původní příběh. Jinak zůstávají dostupné jen v otevřené Výzvě z celé Bible.
const linkedPlayQuestions=[
 ...stories.flatMap(st=>st.questions.map((q,i)=>({...q,kind:'quiz',storyId:st.id,id:st.id+':quiz:'+i}))),
 {kind:'riddle',storyId:'noe',id:'noe:riddle:1',q:'Stavěl jsem obrovskou archu, i když kolem ještě nepršelo. Kdo jsem?',a:['Noe','Jonáš','Jozue'],correct:0,why:'Noe důvěřoval Božímu pokynu (Gn 6–9).'},
 {kind:'truefalse',storyId:'noe',id:'noe:tf:1',q:'Duha byla znamením Božího zaslíbení po potopě.',a:['Pravda','Omyl'],correct:0,why:'O duze čteme v Genesis 9,12–17.'},
 {kind:'where',storyId:'noe',id:'noe:where:1',q:'Ve které knize najdeš příběh o Noemovi?',a:['Genesis','Daniel','Skutky'],correct:0,why:'Noe je v Genesis 6–9.'},
 {kind:'riddle',storyId:'daniel',id:'daniel:riddle:1',q:'Modlil jsem se navzdory zákazu a přežil noc mezi lvy. Kdo jsem?',a:['Daniel','Josef','Ezdráš'],correct:0,why:'Daniel 6 popisuje Danielovu víru a záchranu.'},
 {kind:'truefalse',storyId:'daniel',id:'daniel:tf:1',q:'Daniel přestal s modlitbou, aby se vyhnul potrestání.',a:['Pravda','Omyl'],correct:1,why:'Podle Daniela 6 se nadále modlil.'},
 {kind:'where',storyId:'daniel',id:'daniel:where:1',q:'Ve které knize čteme o Danielovi ve lví jámě?',a:['Daniel','Rút','Lukáš'],correct:0,why:'Jde o šestou kapitolu knihy Daniel.'},
 {kind:'riddle',storyId:'pavel',id:'pavel:riddle:1',q:'Na cestě do Říma jsem přežil bouři a ztroskotání. Kdo jsem?',a:['Pavel','Jonáš','Petr'],correct:0,why:'Ve Skutcích 27 čteme o Pavlově plavbě.'},
 {kind:'truefalse',storyId:'pavel',id:'pavel:tf:1',q:'Při Pavlově ztroskotání se zachránili všichni lidé na lodi.',a:['Pravda','Omyl'],correct:0,why:'Skutky 27,44 uvádějí, že se všichni dostali na břeh.'},
 {kind:'where',storyId:'pavel',id:'pavel:where:1',q:'Kde najdeme Pavlovu plavbu do Říma?',a:['Skutky','Žalmy','Genesis'],correct:0,why:'Plavba a bouře jsou popsány ve Skutcích 27.'},
 {kind:'riddle',storyId:'elisa',id:'elisa:riddle:1',q:'Prosil jsem Boha, aby můj služebník uviděl ohnivé vozy. Kdo jsem?',a:['Elíša','Elijáš','Samuel'],correct:0,why:'Elíša se modlil v 2Kr 6,17.'},
 {kind:'truefalse',storyId:'elisa',id:'elisa:tf:1',q:'Elíša doporučil aramejské vojáky pohostit a propustit.',a:['Pravda','Omyl'],correct:0,why:'Ve 2Kr 6,22–23 jim izraelský král připravil hostinu.'},
 {kind:'where',storyId:'elisa',id:'elisa:where:1',q:'Kde se odehrává příběh o Elíšovi a neviditelném vojsku?',a:['2. Královská','Leviticus','Marek'],correct:0,why:'Příběh je ve 2Kr 6,8–23.'}
];
let playScope='unlocked',activePlayQuestions=[];
function taggedPlaySet(){
 const unlocked=linkedPlayQuestions.filter(q=>state.completed?.[q.storyId]!==undefined);
 if(playScope==='all')return [...linkedPlayQuestions,...playQuestions.map((q,i)=>({...q,id:'classic:'+i}))].filter(q=>q.kind===playMode);
 return unlocked.filter(q=>q.kind===playMode);
}
function currentPlaySet(){return activePlayQuestions;}
function startPlay(mode){
 playMode=playModes.some(m=>m[0]===mode)?mode:'riddle';
 activePlayQuestions=taggedPlaySet();
 if(!activePlayQuestions.length){renderPlayHub();return;}
 // V režimu nových otázek nejprve zobrazíme ty dosud nezodpovězené.
 activePlayQuestions.sort((a,b)=>(state.questionHistory[a.id]?1:0)-(state.questionHistory[b.id]?1:0));
 playStep=0;playScore=0;playSelected=null;navigate('play-quiz',playMode);
}
function contentCount(number,one,few,many){
 return number+' '+(number===1?one:number>=2&&number<=4?few:many);
}
function contentCountLabel(text){
 return '<small class="game-content-count">'+escapeHtml(text)+'</small>';
}
function quickGameCounts(){
 const scenes=n=>contentCount(n,'scéna','scény','scén');
 return {
  seek:scenes(miniSeekScenes.length)+' · '+contentCount(miniSeekScenes.reduce((total,scene)=>total+scene.targets.length,0),'předmět k nalezení','předměty k nalezení','předmětů k nalezení'),
  build:contentCount(miniBuildSets.length,'stavba','stavby','staveb')+' · '+contentCount(miniBuildSets.reduce((total,set)=>total+set.parts.length,0),'dílek','dílky','dílků'),
  choose:contentCount(miniDecisionQuestions.length,'situace','situace','situací'),
  match:contentCount(miniMatches.length,'sada','sady','sad')+' · '+contentCount(miniMatches.reduce((total,pack)=>total+pack.pairs.length,0),'dvojice','dvojice','dvojic'),
  diff:scenes(1)+' · '+contentCount(miniDiffPoints.length,'rozdíl','rozdíly','rozdílů'),
  fill:contentCount(miniFillQuestions.length,'úkol','úkoly','úkolů')+' · '+miniFillRoundSize+' v kole',
  daily:'3 úkoly denně'
 };
}
function gameSearchText(value){return value.toLocaleLowerCase('cs').normalize('NFD').replace(/\p{M}/gu,'');}
// Zásobník nápadů: plánované hry nemají herní routu a nepočítají se do hotových.
const bdPlannedGames=[
 ['family-tree','🌳','Kdo je čí syn?','Poskládej biblický rodokmen a objev rodinné vztahy.','solo group','knowledge'],
 ['geography','🗺️','Biblický zeměpis','Najdi města, řeky a místa příběhů na mapě.','solo group','knowledge image'],
 ['animals','🐪','Biblická zvířata','Poznávej zvířata podle obrázků, zvuků a indicií.','solo group','knowledge image'],
 ['botanist','🌿','Biblický botanik','Poznej rostliny, plody a jejich využití v biblické době.','solo group','knowledge image'],
 ['cipher','🔐','Biblická šifra','Rozlušti tajnou zprávu, verš nebo jméno postavy.','solo group','logic knowledge'],
 ['market','⚖️','Biblické tržiště','Nakupuj, počítej a poznávej starověké peníze a míry.','solo group','logic knowledge'],
 ['time-travel','⏳','Cestovatel časem','Zařaď postavy a události do biblických období.','solo group','knowledge'],
 ['escape','🚪','Biblická úniková hra','Vyřeš hádanky, odemkni dveře a splň biblickou misi.','solo group team','logic adventure'],
 ['charades','🎭','Biblická pantomima','Předváděj biblické postavy a události beze slov.','group team','knowledge'],
 ['millionaire','🏆','Biblický milionář','Patnáct stále těžších otázek s nápovědami a odměnami.','solo group','knowledge'],
 ['verse','📜','Poskládej biblický verš','Seřaď slova a nauč se biblické verše zpaměti.','solo group','knowledge logic'],
 ['shepherd','🐑','Dobrý pastýř','Pečuj o stádo, najdi ztracené ovečky a bezpečnou cestu.','solo','adventure logic'],
 ['voyage','⛵','Pavlova plavba','Putuj po moři, navštěvuj města a plň úkoly.','solo group','adventure'],
 ['who','👤','Kdo jsem?','Poznej biblickou postavu podle postupně odhalovaných indicií.','solo group team','knowledge'],
 ['sounds','🔊','Zvuky biblického světa','Poznávej zvuky zvířat, hudebních nástrojů a dobového života.','solo group','knowledge image']
];
function bdPlannedGamesHtml(){
 if(BIBLE_TRIAL_ONLY)return '';
 const cards=bdPlannedGames.map(([id,emoji,title,desc,players,kind])=>`<article class="bd-planned-card" data-planned-game="${id}" data-game-players="${players}" data-game-kind="${kind}" data-game-search="${escapeHtml(gameSearchText(title+' '+desc))}"><img src="assets/planned-game-${id}.webp" alt="" loading="lazy" decoding="async" width="600" height="450"><div class="bd-planned-copy"><h3>${emoji} ${escapeHtml(title)}</h3><p>${escapeHtml(desc)}</p><span class="bd-planned-badge">Připravujeme</span></div></article>`).join('');
 return `<details class="bd-planned-games" id="bd-planned-games"><summary><span><strong>🌱 Připravujeme další hry</strong><small>Podívej se, na co se můžeš těšit.</small></span><span class="bd-planned-count" id="bd-planned-count">${bdPlannedGames.length} her</span><span class="bd-planned-arrow" aria-hidden="true">⌄</span></summary><div class="bd-planned-grid">${cards}</div></details>`;
}
function renderExpandedPlayHub(){
 const counts=quickGameCounts();
 const cards=[
 ['puzzle','🧩','Obrázkové puzzle','Slož biblické ilustrace','tile-puzzle.webp','extra-game','puzzle','solo','image',puzzlePictures.length+' obrázků'],
 ['memory','🃏','Obrázkové pexeso','Najdi stejné obrázky','tile-memory.webp','extra-game','memory','solo group','image',memoryPictures.length+' motivů · 1–6 hráčů'],
 ['jericho','🏰','Cesta do Jericha','Velká biblická výprava','tile-jericho.webp','page','jericho','solo group','adventure','1–6 hráčů'],
 ...(!BIBLE_TRIAL_ONLY?[['archaeology','🏺','Biblický archeolog','Poznej předměty a sbírej je do muzea','planned-game-archaeologist.webp','page','archaeology','solo','knowledge image','30 předmětů · 3 obtížnosti']]:[]),
 ['kufr','🧳','Biblický kufr','Vysvětluj a hádej pojmy','tile-kufr.webp','page','kufr','team','knowledge','2–6 družstev'],
 ['detective','🔎','Detektiv 2.0','Pátrej po indiciích','tile-detective.webp','extra-game','detective','solo','knowledge',detectiveCases.length+' případů'],
 ['maze','🐑','Bludiště','Najdi cestu k ovečce','tile-maze.webp','extra-game','maze','solo','logic','1 hráč'],
 ['timeline','🕰️','Seřaď příběh','Textová osa, obrázková osa nebo Slož komiks','tile-timeline.webp','extra-game','timeline','solo','knowledge image','3 způsoby hraní'],
 ...Object.entries(miniCatalog).map(([key,c])=>[key,c.icon,c.title,c.intro,c.art,'mini-start',key,'solo',key==='diff'||key==='seek'?'image':key==='build'?'logic':'knowledge',counts[key]||'1 hráč'])
 ];
 const visibleCards=BIBLE_TRIAL_ONLY?cards.filter(([id])=>id!=='kufr'&&!trialUpcomingGames.has(id)):cards;
 const art=visibleCards.map(([id,emoji,title,desc,img,action,value,players,kind,meta])=>`<button type="button" class="game-mini-choice bd-game-card" data-${action}="${escapeHtml(value)}" data-game-players="${players}" data-game-kind="${kind}" data-game-search="${escapeHtml(gameSearchText(title+' '+desc+(id==='timeline'?' obrázková časová osa poskládej komiks seřaď události':'')))}"><img src="assets/${img}" alt="" loading="lazy"><span><strong>${emoji} ${escapeHtml(title)}</strong><small>${escapeHtml(desc)}</small><small class="bd-game-meta">${escapeHtml(meta||'1 hráč')}</small></span></button>`).join('');
 app.innerHTML=`<section class="game-hub-new bd-game-catalog"><div class="game-hub-kicker">BIBLICKÁ HERNA</div><div class="game-hub-intro"><h1>🎲 Vyber si hru</h1><p>Hraj sám, s kamarády nebo v družstvech.</p></div><div class="bd-game-filters"><label>Počet hráčů<select id="bd-game-players"><option value="all">Všechny hry</option><option value="solo">Hraji sám</option><option value="group">Více hráčů na zařízení</option><option value="team">Družstva</option></select></label><label>Typ hry<select id="bd-game-kind"><option value="all">Všechny typy</option><option value="image">Obrázky a paměť</option><option value="knowledge">Biblické znalosti</option><option value="logic">Logika a stavění</option><option value="adventure">Velká dobrodružství</option></select></label><label>Hledat<input id="bd-game-search" type="search" placeholder="Název hry…"></label></div><p id="bd-game-count" role="status">${visibleCards.length} her</p><div class="game-category-grid">${art}</div><div class="bd-game-links"><button class="btn alt" data-page="play-category" data-id="quiz">❓ Biblické kvízy</button><button class="btn alt" data-page="play-category" data-id="stories">🔓 Hry k příběhům</button><button class="btn alt" data-page="play-category" data-id="records">🏆 Moje rekordy</button></div>${bdPlannedGamesHtml()}</section>`;
 const update=()=>{const p=document.getElementById('bd-game-players').value,k=document.getElementById('bd-game-kind').value,q=gameSearchText(document.getElementById('bd-game-search').value.trim());let n=0;app.querySelectorAll('.bd-game-card').forEach(c=>{const show=(p==='all'||c.dataset.gamePlayers.split(' ').includes(p))&&(k==='all'||c.dataset.gameKind.split(' ').includes(k))&&(!q||c.dataset.gameSearch.includes(q));c.hidden=!show;if(show)n++;});document.getElementById('bd-game-count').textContent=n?contentCount(n,'hra','hry','her'):'Žádná hotová hra neodpovídá výběru.';const planned=document.getElementById('bd-planned-games');if(planned){let plannedCount=0;planned.querySelectorAll('[data-planned-game]').forEach(c=>{const show=(p==='all'||c.dataset.gamePlayers.split(' ').includes(p))&&(k==='all'||c.dataset.gameKind.split(' ').includes(k))&&(!q||c.dataset.gameSearch.includes(q));c.hidden=!show;if(show)plannedCount++;});planned.hidden=plannedCount===0;document.getElementById('bd-planned-count').textContent=contentCount(plannedCount,'hra','hry','her');if(plannedCount&&(q||p!=='all'||k!=='all'))planned.open=true;}};
 ['bd-game-players','bd-game-kind','bd-game-search'].forEach(id=>document.getElementById(id).addEventListener('input',update));
}
function renderPlayHub(){
 if(window.BD_EXPANDED_GAMES){renderExpandedPlayHub();return;}
 const cards=[
  ['quick','🎲','Rychlé hry','Krátké hry kdykoliv','tile-games.webp'],
  ['stories','📖','Hry k příběhům','Odemčené hry a velká výprava','tile-stories.webp'],
  ['quiz','❓','Biblické kvízy','Otázky, hádanky a hledání','tile-quiz.webp'],
  ['records','🏆','Moje rekordy','Nejlepší výsledky','tile-challenge.webp']
 ];
 const kufrTile=BIBLE_TRIAL_ONLY?'':kufrGameTile('hub');
 const visualTiles=!window.BD_EXPANDED_GAMES?'':`<h2 class="game-category-section-title">Oblíbené hry</h2><div class="game-category-grid expanded-game-shortcuts"><button class="game-mini-choice" data-extra-game="puzzle"><img src="assets/tile-puzzle.webp" alt=""><span><strong>🧩 Puzzle</strong><small>1 hráč · ${puzzlePictures.length} obrázků</small></span></button><button class="game-mini-choice" data-extra-game="memory"><img src="assets/tile-memory.webp" alt=""><span><strong>🃏 Pexeso</strong><small>1–6 hráčů · ${memoryPictures.length} motivů</small></span></button><button class="game-mini-choice" data-page="jericho"><img src="assets/tile-jericho.webp" alt=""><span><strong>🏰 Cesta do Jericha</strong><small>1–6 hráčů · společná výprava</small></span></button></div>`;
 app.innerHTML='<section class="game-hub-new">'+
  '<div class="game-hub-kicker">BIBLICKÁ HERNA</div>'+
  '<div class="game-hub-intro"><h1>🎲 Vyber si dobrodružství</h1><p>Co si dnes zahrajeme?</p></div>'+
  '<div class="game-hub-choices">'+cards.map(([id,emoji,title,desc,art])=>
   '<button type="button" class="game-hub-choice" data-page="play-category" data-id="'+id+'">'+
   '<img src="assets/'+art+'" alt="" loading="lazy">'+
   '<span class="game-hub-choice-copy"><strong>'+emoji+' '+title+'</strong><small>'+desc+'</small></span></button>'
  ) .join('')+kufrTile+'</div>'+visualTiles+'</section>';
}
function kufrGameTile(where){
 const hub=where==='hub';
 return '<button type="button" class="'+(hub?'game-hub-choice':'game-mini-choice')+'" data-page="kufr"><img src="assets/tile-kufr.webp" alt="" loading="lazy"><span'+(hub?' class="game-hub-choice-copy"':'')+'><strong>🧳 Biblický kufr</strong><small>Hádejte biblické pojmy na čas</small></span></button>';
}
function renderPlayCategory(id){
 const unlocked=stories.filter(st=>state.completed?.[st.id]!==undefined);
 const labels={
  quick:['🎲 Rychlé hry','Hraj kdykoliv. Vyber si oblíbenou hru.'],
  stories:['📖 Hry k příběhům','Příběhové hry a naše velká cesta do Jericha.'],
  quiz:['❓ Biblické kvízy','Hádanky, otázky a poznávání Bible.'],
  records:['🏆 Moje rekordy','Nejlepší výsledky tvých dobrodružství.']
 };
 const selected=labels[id]||labels.quick;
 let content='';
 if(id==='quick'){
  const counts=quickGameCounts();
  content='<div class="game-category-grid">'+Object.entries(miniCatalog).filter(([key])=>!BIBLE_TRIAL_ONLY||!trialUpcomingGames.has(key)).map(([key,c])=>
   '<button class="game-mini-choice" type="button" data-mini-start="'+key+'">'+
   '<img src="assets/'+c.art+'" alt="" loading="lazy">'+
   '<span><strong>'+c.icon+' '+escapeHtml(c.title)+'</strong><small>'+(BIBLE_TRIAL_ONLY&&trialUpcomingGames.has(key)?'Připravuje se':escapeHtml(c.intro))+'</small>'+contentCountLabel(counts[key])+'</span></button>'
  ).join('')+(BIBLE_TRIAL_ONLY?'':kufrGameTile('quick'))+'</div>';
 }
 if(id==='stories'){
  const counts={
   detective:contentCount(detectiveCases.length,'případ','případy','případů'),
   memory:contentCount(memoryPictures.length,'motiv','motivy','motivů')+' · '+contentCount(memorySizes.length,'velikost hrací plochy','velikosti hrací plochy','velikostí hrací plochy'),
   puzzle:window.BD_EXPANDED_GAMES?contentCount(puzzlePictures.length,'obrázek','obrázky','obrázků'):contentCount(puzzleDefaultPictureCount,'společný obrázek','společné obrázky','společných obrázků')+' · '+contentCount(puzzlePictures.length-puzzleDefaultPictureCount,'příběhový obrázek','příběhové obrázky','příběhových obrázků'),
   maze:'Nová mapa při každé hře',
   timeline:contentCount(timelineSets.length,'časová osa','časové osy','časových os')
  };
  const oldGames=[
   ['detective','🔎','Detektiv 2.0','Indicie z příběhů','tile-detective.webp'],
   ['memory','🃏','Obrázkové pexeso','1 až 6 hráčů','tile-memory.webp'],
   ['puzzle','🧩','Obrázkové puzzle',window.BD_EXPANDED_GAMES?'6 obtížností · 1 hráč':'3 obtížnosti','tile-puzzle.webp'],
   ['maze','🐑','Bludiště','Hledej cestu','tile-maze.webp'],
   ['timeline','🕰️','Seřaď příběh','Seřaď události','tile-timeline.webp']
  ];
  content='<h2 class="game-category-section-title">🏰 Velká dobrodružství</h2>'+
   '<button class="game-feature-choice" type="button" data-page="jericho">'+
   '<img src="assets/jericho-land-4.webp" alt="" loading="lazy">'+
   '<span><strong>Cesta do Jericha</strong><small>Společná biblická výprava pro 1–6 hráčů · otevřená pro všechny</small>'+contentCountLabel(jerichoKidsQuestions.length+' otázek pro děti · '+jerichoOriginalQuestions.length+' v původní sadě')+'</span></button>'+
   '<h2 class="game-category-section-title">🔓 Hry z dokončených příběhů</h2>'+
   (unlocked.length?'<div class="game-story-choices">'+unlocked.map(st=>
    '<button class="game-story-choice" type="button" data-page="'+(st.id==='elisa'?'elisha':'story')+'" data-id="'+escapeHtml(st.id)+'">'+
    '<span>'+escapeHtml(st.emoji||'📖')+'</span><strong>'+escapeHtml(st.name)+'</strong><small>Otevřít hry →</small>'+contentCountLabel(contentCount(st.questions.length,'otázka v příběhovém kvízu','otázky v příběhovém kvízu','otázek v příběhovém kvízu'))+'</button>'
   ).join('')+'</div>':'<p class="game-category-empty">Zatím žádný dokončený příběh. Nejprve dokonči příběhový kvíz.</p><button class="btn" data-page="library">📖 Vybrat příběh</button>')+
   '<h2 class="game-category-section-title">🧩 Další známé hry</h2>'+
   '<div class="game-category-grid">'+oldGames.map(([key,emoji,title,desc,art])=>
    '<button class="game-mini-choice" type="button" data-extra-game="'+key+'">'+
    '<img src="assets/'+art+'" alt="" loading="lazy">'+
    '<span><strong>'+emoji+' '+title+'</strong><small>'+desc+'</small>'+contentCountLabel(counts[key])+'</span></button>'
   ).join('')+'</div>';
 }
 if(id==='quiz'){
  const modeCards=playModes.map(([key,emoji,title,desc])=>{
   const total=[...linkedPlayQuestions,...playQuestions].filter(q=>q.kind===key).length;
   const count=playScope==='all'?total:linkedPlayQuestions.filter(q=>q.kind===key&&unlocked.some(st=>st.id===q.storyId)).length;
   const status=count?(playScope==='all'&&!BIBLE_TRIAL_ONLY?'Hrát':contentCount(count,'otázka','otázky','otázek')+' k hraní'):'🔒 Zatím zamčeno';
   const art=key==='riddle'?'tile-detective':key==='quiz'?'tile-quiz':key==='truefalse'?'tile-truefalse':'tile-find';
   return '<button class="game-mini-choice game-quiz-choice" data-play-mode="'+key+'" type="button" '+(count?'':'disabled')+'>'+
    '<img src="assets/'+art+'.webp" alt="" loading="lazy"><span><strong>'+emoji+' '+title+'</strong>'+
    '<small>'+desc+'</small><small>'+status+'</small>'+contentCountLabel(contentCount(total,'otázka celkem','otázky celkem','otázek celkem'))+'</span></button>';
  }).join('');
  content='<div class="game-quiz-scope" role="group" aria-label="Rozsah otázek">'+
   '<button type="button" class="'+(playScope==='unlocked'?'active':'')+'" data-play-scope="unlocked">🔓 Co už znám</button>'+
   '<button type="button" class="'+(playScope==='all'?'active':'')+'" data-play-scope="all">🌍 Celá Bible</button></div>'+
   '<div class="game-category-grid">'+modeCards+'</div>'+
   '<p class="game-category-footnote">⭐ '+starsTotal()+' hvězdiček. Za už odměněné otázky nezískáš stejnou odměnu znovu.</p>';
 }
 if(id==='records'){
  content='<div class="game-record-list">'+[...playModes,...(!BIBLE_TRIAL_ONLY?Object.entries(bdArchLevels).map(([k,v])=>['archaeology-'+k,'🏺','Archeolog – '+v[0].replace(/^\S+ /,'')]):[])].map(([key,emoji,title])=>
   '<div class="game-record-row"><span>'+emoji+' '+title+'</span><strong>'+
   (state.playBest?.[key]===undefined?'Ještě nehráno':state.playBest[key]+' bodů')+'</strong></div>'
  ).join('')+'</div>'+
  '<p class="game-category-footnote">Rekordy jsou uloženy jen na tomto zařízení.</p>';
 }
 app.innerHTML='<section class="game-category-page">'+
  '<div class="game-hub-kicker">BIBLICKÁ HERNA</div>'+
  '<div class="game-category-heading"><h1>'+selected[0]+'</h1><p>'+selected[1]+'</p></div>'+
  content+'</section>';
}

function renderPlayQuiz(){
 const qs=currentPlaySet(),q=qs[playStep],mode=playModes.find(m=>m[0]===playMode),finished=playStep>=qs.length;
 if(finished){const old=state.playBest?.[playMode]??0;state.playBest={...(state.playBest||{}),[playMode]:Math.max(old,playScore)};save();app.innerHTML=`<div class="page-head"><button class="back" data-page="play-hub">← Zpět do her</button></div><section class="paper quiz-finish"><span class="quiz-big">🎉</span><h1>Výprava dokončena!</h1><p>Získal(a) jsi <strong>${playScore} z ${qs.length} bodů</strong>.</p><p>⭐ Celkem nasbíráno ${starsTotal()} hvězdiček. Opakování je zdarma, ale hvězdičky za stejnou otázku získáš jen jednou.</p><p>Každou otázku si můžeš zkusit znovu.</p><div class="game-buttons"><button class="btn" data-play-restart>Hrát znovu</button><button class="btn alt" data-page="play-hub">Vybrat jinou hru</button></div></section>`;return;}
 const options=seededShuffle(q.a.map((a,i)=>({a,i})),(playStep+1)*51+playMode.length*17);
 const selected=playSelected!==null,correct=selected&&playSelected===q.correct;
 app.innerHTML=`<div class="page-head"><button class="back" data-page="play-hub">← Zpět do her</button><span class="eyebrow dark">${mode[1]} ${mode[2].toUpperCase()}</span></div><section class="paper play-paper"><div class="game-top"><span class="pill">Otázka ${playStep+1} z ${qs.length}</span><strong>${playScore} bodů</strong></div><div class="progress"><span style="width:${100*playStep/qs.length}%"></span></div><div class="play-question-art">${mode[1]}</div><h1>${escapeHtml(q.q)}</h1><div class="voice-tools"><button class="read-chip" data-read-question>🔊 Přečíst</button></div><div class="play-answers">${options.map(o=>`<button data-play-answer="${o.i}" ${selected?'disabled':''} class="${selected&&o.i===q.correct?'is-correct':selected&&o.i===playSelected?'is-wrong':''}">${escapeHtml(o.a)}</button>`).join('')}</div>${selected?`<div class="play-explain"><strong>${correct?'✅ Správně!':'💡 Zkus si zapamatovat:'}</strong><p>${escapeHtml(q.why)}</p>${bdSourceLink(q.storyId||null,q.ref||q.reference||'')}</div><button class="btn" data-play-next>${playStep===qs.length-1?'Zobrazit výsledky →':'Další otázka →'}</button>`:'<p class="muted">Vyber jednu odpověď. U každé se dozvíš vysvětlení a biblický odkaz.</p>'}</section>`;
}

function renderTopic(id){const topic=topics.find(t=>t.id===id);if(!topic)return navigate('home');const items=stories.filter(s=>s.topic===id);app.innerHTML=`<div class="page-head"><button class="back" data-page="home">← Všechna témata</button><h1>${topic.emoji} ${escapeHtml(topic.name)}</h1><p class="muted">${escapeHtml(topic.desc)}</p></div>${items.length?items.map(s=>`<article class="story-card"><span class="emoji">${s.emoji}</span><div class="body"><h3>${escapeHtml(s.name)}</h3><p>${escapeHtml(s.ref)} · ${state.completed?.[s.id]?'✅ Dokončeno':'Nový příběh'}</p></div><button class="btn" data-page="${s.id==='elisa'?'elisha':'story'}" data-id="${s.id}">Otevřít</button></article>`).join(''):'<div class="empty-card">Tady brzy přibudou nová dobrodružství. Prozatím zkus jiné téma.</div>'}`}
function renderStory(id){if(id==='abram'&&trialRouteAllowed('story',id)&&typeof renderAbram==='function'){renderAbram();return;}if(id==='babel'&&trialRouteAllowed('story',id)&&typeof renderBabel==='function'){renderBabel();return;}if(id==='adamovi-potomci'&&trialRouteAllowed('story',id)&&typeof renderAdam==='function'){renderAdam();return;}if(id==='kain'&&trialRouteAllowed('story',id)&&typeof renderKain==='function'){renderKain();return;}if(id==='noe'&&trialRouteAllowed('story',id)&&typeof renderNoe==='function'){renderNoe();return;}if(id==='daniel'&&!BIBLE_TRIAL_ONLY&&typeof renderDaniel==='function'){renderDaniel();return;}if(id==='pavel'&&!BIBLE_TRIAL_ONLY&&typeof renderPavel==='function'){renderPavel();return;}if(id==='ebed-melech'&&typeof renderEbed==='function'){renderEbed();return;}if(id==='josias'||id==='mefiboset'){royalRender(id);return;}if(id==='creation'){renderCreation();return;}if(id==='eden'){renderEden();return;}if(id==='fall'){renderFall();return;}if(id==='ladder'&&trialRouteAllowed('story',id)){renderLadder();return;}if(id==='jabbok'&&trialRouteAllowed('story',id)){renderJabbok();return;}if(id==='reunion'&&trialRouteAllowed('story',id)){renderReunion();return;}if(id==='rachel'&&trialRouteAllowed('story',id)){renderRachel();return;}if(id==='wedding'&&trialRouteAllowed('story',id)){renderWedding();return;}if(id==='family'&&trialRouteAllowed('story',id)){renderFamily();return;}if(id==='flight'&&trialRouteAllowed('story',id)){renderFlight();return;}if(id==='malomocni'){renderMalo();return;}if(id==='sekera'){renderSekera();return;}if(id==='eutychos'){renderEutych();return;}if(id==='ehud'){renderEhud();return;}const s=stories.find(x=>x.id===id);if(!s)return navigate('home');app.innerHTML=`<button class="back" data-page="topic" data-id="${s.topic}">← Zpět k příběhům</button><article class="paper">${s.image?`<img class="story-feature-art" src="${s.image}" alt="Symbolická ilustrace k příběhu" loading="lazy">`:`<div class="story-illustration" aria-hidden="true">${s.emoji}</div>`}<h1 style="text-align:center">${escapeHtml(s.name)}</h1><p class="muted" style="text-align:center">Podle ${escapeHtml(s.ref)} · Zjednodušené vyprávění</p><div class="tools"><button class="btn ghost" id="read-story">🔊 Přečti mi</button><button class="btn ghost" id="stop-reading">⏹ Zastavit čtení</button></div><div class="story-text">${s.text.map(p=>`<p>${escapeHtml(p)}</p>`).join('')}</div>${s.background?`<div class="detail-box readable-block"><div class="readable-head"><h2>🏺 Dobové pozadí</h2>${readerButton()}</div><div class="readable-content">${s.background.map(([t,x])=>`<p><strong>${escapeHtml(t)}</strong> ${escapeHtml(x)}</p>`).join('')}</div></div><div class="detail-box readable-block"><div class="readable-head"><h2>❤️ K zamyšlení</h2>${readerButton()}</div><div class="readable-content"><ol>${s.reflection.map(t=>`<li>${escapeHtml(t)}</li>`).join('')}</ol></div></div><div class="detail-box verse-box readable-block"><div class="readable-head"><h2>📜 Verš k zapamatování</h2>${readerButton()}</div><div class="readable-content"><p>${escapeHtml(s.verse.text)} (${escapeHtml(s.verse.ref)})</p><small>${escapeHtml(s.verse.note||'')}</small></div></div>`:''}<div class="tools"><button class="btn" data-page="quiz" data-id="${s.id}">Vyzkoušet ${s.questions.length} otázek →</button></div></article>`;document.getElementById('read-story').onclick=(e)=>speakCzech(s.name+'. '+s.text.join(' '),e.currentTarget);document.getElementById('stop-reading').onclick=stopSpeech}
function renderQuiz(id){const s=stories.find(x=>x.id===id);if(!s)return navigate('home');const q=s.questions[currentQuestion];app.innerHTML=`<button class="back" data-page="${id==='elisa'?'elisha':'story'}" data-id="${id}">← Zpět k příběhu</button><section class="paper"><span class="pill">Otázka ${currentQuestion+1} z ${s.questions.length}</span><div class="progress"><span style="width:${100*currentQuestion/s.questions.length}%"></span></div><h1 style="font-size:27px">${escapeHtml(s.name)}</h1><p class="question">${escapeHtml(q.q)}</p><button class="read-chip" type="button" data-read-story-question>🔊 Přečíst</button><div id="answers">${q.a.map((a,i)=>`<button class="answer" data-answer="${i}">${escapeHtml(a)}</button>`).join('')}</div><div id="response"></div></section>`}
function selectAnswer(i){if(selected!==null)return;selected=i;const s=stories.find(x=>x.id===current.id),q=s.questions[currentQuestion];const right=i===q.correct;if(right)quizCorrect++;document.querySelectorAll('[data-answer]').forEach(el=>{el.disabled=true;if(Number(el.dataset.answer)===i)el.classList.add('selected')});document.getElementById('response').innerHTML=`<div class="feedback ${right?'':'wrong'}">${right?'✅ Správně!':'💡 Tentokrát ne.'} ${escapeHtml(q.why)}</div><button class="btn" id="next-q">${currentQuestion+1<s.questions.length?'Další otázka →':'Zobrazit výsledek →'}</button>`;document.getElementById('next-q').onclick=()=>{if(currentQuestion+1<s.questions.length){currentQuestion++;selected=null;rememberScreen();renderQuiz(current.id)}else{const old=state.completed?.[s.id]??0;state.completed[s.id]=Math.max(old,quizCorrect);grantStars('story:'+s.id,20+2*state.completed[s.id]);save();navigate('finish',s.id)}}}

function storyUnlockedGames(id){
 const unlocked=state.completed?.[id]!==undefined;
 if(id==='jabbok'&&trialRouteAllowed('story',id))return `<section class="detail-box story-unlocks eden-unlock-gallery readable-block"><div class="readable-head"><h2>${unlocked?'🔓 Hry k příběhu':'🔒 Hry k dobrodružství'}</h2>${readerButton()}</div><div class="readable-content"><p>${unlocked?'Dobrodružství splněno! Vyzkoušej tři další výzvy.':'Nejdřív dokonči příběhový kvíz, aby se odemkly hry.'}</p></div><div class="eden-game-cards"><button ${unlocked?'':'disabled'} data-story-game="detective" data-story-id="jabbok"><img src="assets/tile-detective.webp" alt=""><strong>🔎 Detektivka</strong><small>3 indicie · Záhada nového jména</small></button><button ${unlocked?'':'disabled'} data-story-game="memory" data-story-id="jabbok"><img src="assets/tile-memory.webp" alt=""><strong>🃏 Slovní pexeso</strong><small>6 dvojic · 1 až 4 hráči</small></button><button ${unlocked?'':'disabled'} data-story-game="puzzle" data-story-id="jabbok"><img src="assets/jabbok-chapter-3.webp" alt=""><strong>🧩 Puzzle</strong><small>3 obtížnosti · Jákobův zápas</small></button></div></section>`;
 if(id==='reunion'&&trialRouteAllowed('story',id))return `<section class="detail-box story-unlocks eden-unlock-gallery readable-block"><div class="readable-head"><h2>${unlocked?'🔓 Hry k příběhu':'🔒 Hry k dobrodružství'}</h2>${readerButton()}</div><div class="readable-content"><p>${unlocked?'Dobrodružství splněno! Vyzkoušej tři další výzvy.':'Nejdřív dokonči příběhový kvíz, aby se odemkly hry.'}</p></div><div class="eden-game-cards"><button ${unlocked?'':'disabled'} data-story-game="detective" data-story-id="reunion"><img src="assets/tile-detective.webp" alt=""><strong>🔎 Detektivka</strong><small>3 indicie · Záhada nečekaného objetí</small></button><button ${unlocked?'':'disabled'} data-story-game="memory" data-story-id="reunion"><img src="assets/tile-memory.webp" alt=""><strong>🃏 Slovní pexeso</strong><small>6 dvojic · 1 až 4 hráči</small></button><button ${unlocked?'':'disabled'} data-story-game="puzzle" data-story-id="reunion"><img src="assets/reunion-chapter-3.webp" alt=""><strong>🧩 Puzzle</strong><small>3 obtížnosti · Objetí bratrů</small></button></div></section>`;
 if(id==='rachel'&&trialRouteAllowed('story',id))return `<section class="detail-box story-unlocks eden-unlock-gallery readable-block"><div class="readable-head"><h2>${unlocked?'🔓 Hry k příběhu':'🔒 Hry k dobrodružství'}</h2>${readerButton()}</div><div class="readable-content"><p>${unlocked?'Dobrodružství splněno! Vyzkoušej tři další výzvy.':'Nejdřív dokonči příběhový kvíz, aby se odemkly hry.'}</p></div><div class="eden-game-cards"><button ${unlocked?'':'disabled'} data-story-game="detective" data-story-id="rachel"><img src="assets/tile-detective.webp" alt=""><strong>🔎 Detektivka</strong><small>3 indicie · Záhada zakryté studny</small></button><button ${unlocked?'':'disabled'} data-story-game="memory" data-story-id="rachel"><img src="assets/tile-memory.webp" alt=""><strong>🃏 Slovní pexeso</strong><small>6 dvojic · 1 až 4 hráči</small></button><button ${unlocked?'':'disabled'} data-story-game="puzzle" data-story-id="rachel"><img src="assets/rachel-chapter-3.webp" alt=""><strong>🧩 Puzzle</strong><small>3 obtížnosti · Setkání u studny</small></button></div></section>`;
 if(id==='wedding'&&trialRouteAllowed('story',id))return `<section class="detail-box story-unlocks eden-unlock-gallery readable-block"><div class="readable-head"><h2>${unlocked?'🔓 Hry k příběhu':'🔒 Hry k dobrodružství'}</h2>${readerButton()}</div><div class="readable-content"><p>${unlocked?'Dobrodružství splněno! Vyzkoušej tři další výzvy.':'Nejdřív dokonči příběhový kvíz, aby se odemkly hry.'}</p></div><div class="eden-game-cards"><button ${unlocked?'':'disabled'} data-story-game="detective" data-story-id="wedding"><img src="assets/tile-detective.webp" alt=""><strong>🔎 Detektivka</strong><small>3 indicie · Záhada porušené dohody</small></button><button ${unlocked?'':'disabled'} data-story-game="memory" data-story-id="wedding"><img src="assets/tile-memory.webp" alt=""><strong>🃏 Slovní pexeso</strong><small>6 dvojic · 1 až 4 hráči</small></button><button ${unlocked?'':'disabled'} data-story-game="puzzle" data-story-id="wedding"><img src="assets/wedding-chapter-3.webp" alt=""><strong>🧩 Puzzle</strong><small>3 obtížnosti · Svatební slavnost</small></button></div></section>`;
 if(id==='family'&&trialRouteAllowed('story',id))return `<section class="detail-box story-unlocks eden-unlock-gallery readable-block"><div class="readable-head"><h2>${unlocked?'🔓 Hry k příběhu':'🔒 Hry k dobrodružství'}</h2>${readerButton()}</div><div class="readable-content"><p>${unlocked?'Dobrodružství splněno! Vyzkoušej tři další výzvy.':'Nejdřív dokonči příběhový kvíz, aby se odemkly hry.'}</p></div><div class="eden-game-cards"><button ${unlocked?'':'disabled'} data-story-game="detective" data-story-id="family"><img src="assets/tile-detective.webp" alt=""><strong>🔎 Detektivka</strong><small>3 indicie · Záhada rostlin z pole</small></button><button ${unlocked?'':'disabled'} data-story-game="memory" data-story-id="family"><img src="assets/tile-memory.webp" alt=""><strong>🃏 Slovní pexeso</strong><small>6 dvojic · 1 až 4 hráči</small></button><button ${unlocked?'':'disabled'} data-story-game="puzzle" data-story-id="family"><img src="assets/family-chapter-5.webp" alt=""><strong>🧩 Puzzle</strong><small>3 obtížnosti · Jákobova stáda</small></button></div></section>`;
 if(id==='flight'&&trialRouteAllowed('story',id))return `<section class="detail-box story-unlocks eden-unlock-gallery readable-block"><div class="readable-head"><h2>${unlocked?'🔓 Hry k příběhu':'🔒 Hry k dobrodružství'}</h2>${readerButton()}</div><div class="readable-content"><p>${unlocked?'Dobrodružství splněno! Vyzkoušej tři další výzvy.':'Nejdřív dokonči příběhový kvíz, aby se odemkly hry.'}</p></div><div class="eden-game-cards"><button ${unlocked?'':'disabled'} data-story-game="detective" data-story-id="flight"><img src="assets/tile-detective.webp" alt=""><strong>🔎 Detektivka</strong><small>3 indicie · Záhada kamenné mohyly</small></button><button ${unlocked?'':'disabled'} data-story-game="memory" data-story-id="flight"><img src="assets/tile-memory.webp" alt=""><strong>🃏 Slovní pexeso</strong><small>6 dvojic · 1 až 4 hráči</small></button><button ${unlocked?'':'disabled'} data-story-game="puzzle" data-story-id="flight"><img src="assets/flight-chapter-2.webp" alt=""><strong>🧩 Puzzle</strong><small>Jákobova karavana</small></button></div></section>`;
 if(id==='ladder'&&trialRouteAllowed('story',id))return `<section class="detail-box story-unlocks eden-unlock-gallery readable-block"><div class="readable-head"><h2>${unlocked?'🔓 Hry k příběhu':'🔒 Hry k dobrodružství'}</h2>${readerButton()}</div><div class="readable-content"><p>${unlocked?'Dobrodružství splněno! Vyzkoušej tři další výzvy.':'Nejdřív dokonči příběhový kvíz, aby se odemkly hry.'}</p></div><div class="eden-game-cards"><button ${unlocked?'':'disabled'} data-story-game="detective" data-story-id="ladder"><img src="assets/ladder-chapter-2.webp" alt=""><strong>🔎 Detektivka</strong><small>3 indicie · Záhada kamene pod hvězdami</small></button><button ${unlocked?'':'disabled'} data-story-game="memory" data-story-id="ladder"><img src="assets/ladder-chapter-5.webp" alt=""><strong>🃏 Slovní pexeso</strong><small>6 dvojic · 1 až 4 hráči</small></button><button ${unlocked?'':'disabled'} data-story-game="puzzle" data-story-id="ladder"><img src="assets/ladder-chapter-3.webp" alt=""><strong>🧩 Puzzle</strong><small>3 obtížnosti · Žebřík do nebe</small></button></div></section>`;
 if(id==='fall'&&trialRouteAllowed('story',id))return `<section class="detail-box story-unlocks eden-unlock-gallery readable-block"><div class="readable-head"><h2>${unlocked?'🔓 Hry k příběhu':'🔒 Hry k dobrodružství'}</h2>${readerButton()}</div><div class="readable-content"><p>${unlocked?'Dobrodružství splněno! Vyzkoušej tři další výzvy.':'Nejdřív dokonči příběhový kvíz, aby se odemkly hry.'}</p></div><div class="eden-game-cards"><button ${unlocked?'':'disabled'} data-story-game="detective" data-story-id="fall"><img src="assets/fall-chapter-3.webp?v=5" alt=""><strong>🔎 Detektivka</strong><small>3 indicie · Záhada ukrytých lidí</small></button><button ${unlocked?'':'disabled'} data-story-game="memory" data-story-id="fall"><img src="assets/fall-chapter-2.webp?v=5" alt=""><strong>🃏 Slovní pexeso</strong><small>6 dvojic · 1 až 4 hráči</small></button><button ${unlocked?'':'disabled'} data-story-game="puzzle" data-story-id="fall"><img src="assets/fall-chapter-1.webp?v=5" alt=""><strong>🧩 Puzzle</strong><small>3 obtížnosti</small></button></div></section>`;
 if(id==='josias'||id==='mefiboset')return `<section class="detail-box story-unlocks royal-game-unlocks"><h2>${unlocked?'🔓 Hry k příběhu':'🔒 Hry k příběhu'}</h2><p>${unlocked?'Dobrodružství splněno! Vyzkoušej další tři výzvy.':'Nejdřív dokonči příběhový kvíz, aby se odemkly hry.'}</p><div class="eden-game-cards"><button ${unlocked?'':'disabled'} data-story-game="detective" data-story-id="${id}"><img src="assets/royal-${id}-chapter-2.webp" alt=""><strong>🔎 Detektivka</strong><small>3 indicie, záhada z příběhu</small></button><button ${unlocked?'':'disabled'} data-story-game="memory" data-story-id="${id}"><img src="assets/royal-${id}-chapter-1.webp" alt=""><strong>🃏 Slovní pexeso</strong><small>6 dvojic · 1 až 4 hráči</small></button><button ${unlocked?'':'disabled'} data-story-game="puzzle" data-story-id="${id}"><img src="assets/royal-${id}-chapter-4.webp" alt=""><strong>🧩 Puzzle</strong><small>3 obtížnosti</small></button></div></section>`;
 if(id==='eden')return `<section class="detail-box story-unlocks eden-unlock-gallery"><div class="readable-head"><h2>${unlocked?'🔓 Hry k Edenu':'🔒 Hry k dobrodružství'}</h2>${readerButton()}</div><p>${unlocked?'Příběh je dokončený. Vyzkoušej tři další úkoly z Edenu.':'Nejdřív dokonči kvíz k Edenu a odemknou se hry.'}</p><div class="eden-game-cards">
  <button ${unlocked?'':'disabled'} data-story-game="detective" data-story-id="eden"><img src="assets/eden-detective.webp" alt=""><strong>🔎 Detektivka</strong><small>Postupně odhal tři indicie</small></button>
  <button ${unlocked?'':'disabled'} data-story-game="memory" data-story-id="eden"><img src="assets/eden-memory.webp" alt=""><strong>🃏 Pexeso</strong><small>Šest dvojic · 1 až 4 hráči</small></button>
  <button ${unlocked?'':'disabled'} data-story-game="puzzle" data-story-id="eden"><img src="assets/eden-puzzle.webp" alt=""><strong>🧩 Puzzle</strong><small>Slož zahradu Eden</small></button>
 </div></section>`;
 const desc=id==='eden'?'Zahrada Eden a první lidé':id==='creation'?'Stvoření nebe a země':id==='malomocni'?'Čtyři muži a prázdný tábor':id==='eutychos'?'Eutychův příběh':id==='ehud'?'Ehúd – levoruký zachránce':'Plovoucí sekera';
 return `<section class="detail-box story-unlocks"><h2>${unlocked?'🔓 Odemčené hry':'🔒 Hry k dobrodružství'}</h2><p>${unlocked?'Výborně! Můžeš si procvičit '+desc+' i jinak.':'Dokonči příběhový kvíz a tyto hry se odemknou.'}</p><div class="story-game-links"><button ${unlocked?'':'disabled'} data-story-game="detective" data-story-id="${id}">🔎 Detektivka</button><button ${unlocked?'':'disabled'} data-story-game="${id==='eden'?'memory':'timeline'}" data-story-id="${id}">${id==='eden'?'🃏 Pexeso':'🕰️ Časová osa'}</button><button ${unlocked?'':'disabled'} data-story-game="puzzle" data-story-id="${id}">🧩 Puzzle</button></div></section>`;
}
function openStoryGame(id,mode){
 if(!['creation','eden','malomocni','sekera','eutychos','ehud','josias','mefiboset',...['fall','ladder','rachel','wedding','family','flight','jabbok','reunion','ebed-melech','pavel','daniel','noe','kain','adamovi-potomci','babel','abram'].filter(k=>trialRouteAllowed('story',k))].includes(id)||state.completed?.[id]===undefined)return;
 playScope='unlocked';
 if(mode==='memory'&&id==='eden'){edenMemoryBegin();return;}
 if(mode==='memory'&&(id==='josias'||id==='mefiboset'||(['fall','ladder','rachel','wedding','family','flight','jabbok','reunion','ebed-melech','pavel','daniel','noe','kain','adamovi-potomci','babel','abram'].includes(id)&&trialRouteAllowed('story',id)))){royalMemoryBegin(id);return;}
 if(mode==='detective'){
   const available=detectiveAvailable();
   const index=available.findIndex(c=>c.story===id);
   if(index<0)return;
   detectiveIndex=index;detectiveHints=1;detectiveGuess=null;navigate('detective',['fall','ladder','rachel','wedding','family','flight','jabbok','reunion','ebed-melech','pavel','daniel','noe','kain','adamovi-potomci','babel','abram'].includes(id)?id:undefined);
 }else if(mode==='timeline'){
   const found=timelineSets.find(s=>s.story===id);if(!found)return;
   timelineSet=found;timelinePicked=[];navigate('timeline');
 }else if(mode==='puzzle'){
   puzzleStoryMode=id;setupPuzzle(3);navigate('puzzle',['fall','ladder','rachel','wedding','family','flight','jabbok','reunion','ebed-melech','pavel','daniel','noe','kain','adamovi-potomci','babel','abram'].includes(id)?id:undefined);
 }
}

function renderFinish(id){const s=stories.find(x=>x.id===id);app.innerHTML=`<section class="paper" style="text-align:center"><div class="story-illustration">🎉</div><h1>Dobrodružství dokončeno!</h1><p class="muted">${escapeHtml(s.name)}</p><h2>Správných odpovědí: ${state.completed[id]} / ${s.questions.length}</h2><p class="star-reward">⭐ Za toto dobrodružství až ${20+2*s.questions.length} hvězdiček. Celkem máš ${starsTotal()}.</p><p>🔓 Odemkly se nové otázky v sekci Hry a výzvy!</p>${id==='noe'&&typeof noeGameLinks==='function'?noeGameLinks():id==='daniel'&&typeof danielGameLinks==='function'?danielGameLinks():id==='pavel'&&typeof pavelGameLinks==='function'?pavelGameLinks():id==='ebed-melech'&&typeof ebedGameLinks==='function'?ebedGameLinks():['creation','eden','malomocni','sekera','eutychos','ehud','josias','mefiboset',...['fall','ladder','rachel','wedding','family','flight','jabbok','reunion'].filter(k=>trialRouteAllowed('story',k))].includes(id)?storyUnlockedGames(id):''}<p>Úkol si můžeš kdykoliv zopakovat. ${s.verse?'📜 Verš z příběhu je nyní v tvé Pokladnici!':''}</p><div class="tools"><button class="btn" data-page="${['ladder','rachel','wedding','family','flight','jabbok','reunion'].includes(id)?'topic-section':'topic'}" data-id="${s.topic}">Další dobrodružství</button><button class="btn alt" data-page="verses">Pokladnice veršů</button></div></section>`}

function renderProfile(){
 const name=escapeHtml(state.name||'Dobrodruh');
 const completed=stories.filter(st=>state.completed?.[st.id]!==undefined);
 const count=completed.length;
 const correct=completed.reduce((sum,st)=>sum+Number(state.completed[st.id]||0),0);
 // Počítáme všechny dostupné otázky v příběhových kvízech, ne počet pokusů.
 // Dřívější chyby při opakovaném kvízu se neukládají, pouze nejlepší výsledek.
 const totalQuestions=stories.reduce((sum,st)=>sum+(st.questions?.length||0),0);
 const totalStories=stories.length;
 const total=starsTotal();
 const milestones=[
  {n:1,label:'První příběh',icon:'🌱'},
  {n:5,label:'Pět dobrodružství',icon:'🗺️'},
  {n:10,label:'Deset příběhů',icon:'🏆'},
  {n:15,label:'Patnáct příběhů',icon:'🌿'},
  {n:20,label:'Velký objevitel',icon:'🌟'},
  {n:30,label:'Třicet dobrodružství',icon:'🧭'},
  {n:50,label:'Padesát příběhů',icon:'🏅'},
  {n:75,label:'Vytrvalý poutník',icon:'⛵'},
  {n:100,label:'Sto příběhů',icon:'👑'},
  {n:150,label:'Biblický badatel',icon:'📜'},
  {n:200,label:'Mistr dobrodružství',icon:'🏆'}
 ];
 const next=milestones.find(m=>count<m.n);
 const percent=next?Math.round(count/next.n*100):100;
 const escapeAttr=v=>escapeHtml(String(v));
 const cards=completed.map(st=>{
  const art=st.image || (st.id==='elisa'?'assets/elisha-chariots.webp':'');
  const picture=art?'<img src="'+escapeAttr(art)+'" alt="" loading="lazy" onerror="this.hidden=true;this.parentElement.textContent=\'📖\'">':escapeHtml(st.emoji||'📖');
  const full=st.questions?.length||0;
  return '<button class="journey-story" type="button" data-page="'+(st.id==='elisa'?'elisha':'story')+'" data-id="'+escapeAttr(st.id)+'">'+
   '<span class="journey-story-picture">'+picture+'</span>'+
   '<span class="journey-story-info"><strong>'+escapeHtml(st.name)+'</strong><small>✅ '+Number(state.completed[st.id]||0)+' / '+full+' správných odpovědí</small></span>'+
   '<span class="journey-story-chevron" aria-hidden="true">›</span></button>';
 }).join('');
 const previewMilestones=new Set([
  milestones[0].n,
  next?.n??milestones[milestones.length-1].n
 ]);
 const milestonesHtml=milestones.map(m=>{
  const done=count>=m.n;
  const preview=previewMilestones.has(m.n);
  return '<div class="journey-milestone '+(done?'is-earned':'')+'"'+(preview?'':' hidden')+' data-journey-milestone-extra="'+(preview?'false':'true')+'">'+
   '<span class="journey-milestone-icon">'+(done?m.icon:'🔒')+'</span>'+
   '<strong>'+escapeHtml(m.label)+'</strong>'+
   '<small>'+(done?'Splněno':'Splň '+m.n+' příběhů')+'</small></div>';
 }).join('');
 app.innerHTML='<section class="journey-page">'+
  '<div class="journey-kicker">MOJE DOBRODRUŽSTVÍ</div>'+
  '<div class="journey-hero"><div class="journey-hero-top">'+
   '<div class="journey-avatar" aria-hidden="true">🧭</div>'+
   '<div class="journey-person"><h1>'+name+' – moje cesta</h1><p>Každý příběh je nové dobrodružství!</p></div>'+
   '<button class="journey-settings-button" id="journey-settings-button" type="button" aria-label="Nastavení přezdívky" title="Upravit přezdívku" aria-expanded="false" aria-controls="journey-settings">⚙️</button></div>'+
   '<div class="journey-stats">'+
    '<div class="journey-stat"><span aria-hidden="true">⭐</span><strong>'+total+'</strong><small>Hvězdiček</small></div>'+
    '<div class="journey-stat"><span aria-hidden="true">📖</span><strong>'+count+' / '+totalStories+'</strong><small>Dokončeno / celkem</small></div>'+
    '<div class="journey-stat"><span aria-hidden="true">✅</span><strong>'+correct+' / '+totalQuestions+'</strong><small>Správně / otázek</small></div>'+
   '</div>'+
   '<div class="journey-settings" id="journey-settings" hidden>'+
    '<label for="name-input">Moje přezdívka</label>'+
    '<div class="journey-settings-controls"><input id="name-input" maxlength="30" autocomplete="nickname" value="'+name+'" placeholder="Např. Ester"><button class="btn" type="button" id="save-name">Uložit</button></div>'+
    '<p>Pokrok se ukládá jen v tomto zařízení. Vymazáním dat prohlížeče o něj můžeš přijít.</p>'+
   '</div></div>'+
  '<section class="journey-trail-section"><h2>🗺️ Moje dobrodružná stezka</h2>'+
   '<div class="journey-trail"><div class="journey-trail-overlay"><strong>'+count+' dokončené '+(count===1?'dobrodružství':'příběhy')+'</strong><span>Každý krok otevírá další objev.</span></div></div>'+
   (next?'<div class="journey-next"><div class="journey-next-top"><span>Další milník: '+escapeHtml(next.label)+'</span><strong>'+count+' / '+next.n+'</strong></div><div class="journey-progress-track" role="progressbar" aria-valuenow="'+count+'" aria-valuemin="0" aria-valuemax="'+next.n+'" aria-label="Postup k dalšímu milníku"><span style="width:'+percent+'%"></span></div></div>':
    '<p class="journey-finished-milestones">🏆 Dosáhl(a) jsi všech připravených milníků!</p>')+
  '</section>'+
  '<section class="journey-section"><h2>🏅 Moje milníky</h2><div class="journey-milestones" id="journey-milestones">'+milestonesHtml+'</div>'+
   '<button type="button" class="journey-milestones-toggle" id="journey-milestones-toggle" aria-expanded="false" aria-controls="journey-milestones">🏅 Zobrazit všechny milníky ('+milestones.length+')</button></section>'+
  '<section class="journey-section journey-reward-section"><h2>🎁 Truhlička odměn</h2>'+
   '<p class="journey-reward-explainer">Za významné milníky tu časem získáš zvláštní odznaky. Truhlička je už připravená!</p>'+
   '<button class="journey-reward-preview" id="journey-reward-preview" type="button" aria-haspopup="dialog">'+
    '<span class="journey-reward-preview-art" aria-hidden="true"></span>'+
    '<span class="journey-reward-preview-label"><strong>Vyzkoušet truhličku</strong><small>Ukázka otevření – bez přidávání hvězdiček</small></span>'+
    '<span aria-hidden="true">›</span></button></section>'+
  '<section class="journey-section"><h2>🏆 Dokončená dobrodružství</h2><div class="journey-story-list">'+
   (cards||'<p class="journey-empty">Zatím žádná. Vydej se za svým prvním příběhem!</p>')+
  '</div></section>'+
  '<button class="journey-treasure" type="button" data-page="verses"><span>📜</span><strong>Moje pokladnice veršů</strong><span aria-hidden="true">›</span></button>'+
  '</section>'+
  '<dialog class="journey-reward-dialog" id="journey-reward-dialog" aria-label="Truhlička odměn">'+
   '<div class="journey-reward-dialog-body">'+
    '<button type="button" class="journey-reward-close" id="journey-reward-close" aria-label="Zavřít truhličku">✕</button>'+
    '<h2>🎁 Objev svůj poklad!</h2>'+
    '<div class="journey-reward-scene" role="img" aria-label="Zlatá otevřená truhla s pokladem a světlem"></div>'+
    '<div class="journey-reward-reveal" aria-live="polite"><strong>🌟 Skvělá práce, dobrodruhu!</strong>'+
    '<p>Až získáš milník, objeví se tu tvůj nový odznak.</p>'+
    '<small>Toto je pouze ukázka. Hvězdičky ani postup se nemění.</small></div>'+
    '<button type="button" class="btn journey-reward-done" id="journey-reward-done">Pokračovat v dobrodružství</button>'+
   '</div></dialog>';
 const rewardDialog=document.getElementById('journey-reward-dialog');
 document.getElementById('journey-reward-preview').addEventListener('click',()=>{
  rewardDialog.classList.remove('reward-playing');
  if(typeof rewardDialog.showModal==='function')rewardDialog.showModal();
  else rewardDialog.setAttribute('open','');
  void rewardDialog.offsetWidth;
  rewardDialog.classList.add('reward-playing');
 });
 const closeReward=()=>{
  rewardDialog.classList.remove('reward-playing');
  if(typeof rewardDialog.close==='function')rewardDialog.close();
  else rewardDialog.removeAttribute('open');
 };
 document.getElementById('journey-reward-close').addEventListener('click',closeReward);
 document.getElementById('journey-reward-done').addEventListener('click',closeReward);
 rewardDialog.addEventListener('click',e=>{if(e.target===rewardDialog)closeReward();});
 const milestonesToggle=document.getElementById('journey-milestones-toggle');
 milestonesToggle.addEventListener('click',()=>{
  const expanded=milestonesToggle.getAttribute('aria-expanded')!=='true';
  milestonesToggle.setAttribute('aria-expanded',String(expanded));
  document.querySelectorAll('[data-journey-milestone-extra="true"]').forEach(el=>{
   el.hidden=!expanded;
  });
  milestonesToggle.textContent=expanded?'🏅 Zobrazit jen nejbližší milníky':'🏅 Zobrazit všechny milníky ('+milestones.length+')';
 });
 const button=document.getElementById('journey-settings-button');
 const settings=document.getElementById('journey-settings');
 button.addEventListener('click',()=>{
  settings.hidden=!settings.hidden;
  button.setAttribute('aria-expanded',String(!settings.hidden));
  if(!settings.hidden)document.getElementById('name-input').focus();
 });
 document.getElementById('save-name').addEventListener('click',()=>{
  const newName=document.getElementById('name-input').value.trim().slice(0,30);
  state.name=newName||'Dobrodruh';
  save();
  render();
 });
}

// Po zavření předchozí sekce se nová přesune pod přilepenou horní lištu.
let genesisAccordionScrollSeq=0;
app.addEventListener('toggle',e=>{
 const opened=e.target;
 if(!opened.matches?.('.genesis-accordion,.guide-chapter-group') || !opened.open)return;
 const seq=++genesisAccordionScrollSeq;
 const siblings=opened.matches('.guide-chapter-group')
  ? opened.parentElement.querySelectorAll('.guide-chapter-group[open]')
  : app.querySelectorAll('.genesis-accordion[open]');
 siblings.forEach(other=>{
  if(other!==opened)other.open=false;
 });
 // Dva snímky ponechají prohlížeči čas na změnu rozložení a scroll anchoring.
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
  if(seq!==genesisAccordionScrollSeq || !opened.isConnected || !opened.open)return;
  const header=document.querySelector('.topbar');
  const topInset=(header?.getBoundingClientRect().height||0)+12;
  const y=Math.max(0,window.scrollY+opened.getBoundingClientRect().top-topInset);
  window.scrollTo({top:y,behavior:'auto'});
 }));
},true);
app.addEventListener('click',e=>{
 if(current.page==='archaeology'&&!BIBLE_TRIAL_ONLY&&bdArchClick(e))return;
  const sanctuaryPoint=e.target.closest('[data-leviticus-point]');
  if(sanctuaryPoint){leviticusShowSanctuaryPoint(sanctuaryPoint);return;}
  const journeyPlace=e.target.closest('[data-numeri-place]');
  if(journeyPlace){showBookJourneyStop(journeyPlace);return;}
  const exPlace=e.target.closest('[data-exodus-place]');if(exPlace){
   const value=atlasJourneyPoints.exodus.find(([id])=>id===exPlace.dataset.exodusPlace);
   const box=document.getElementById('exodus-map-info');
   if(value&&box){
    const [,label,ref,text,,,title=label]=value;
    box.innerHTML='<strong>📍 '+escapeHtml(title)+' · '+escapeHtml(ref)+'</strong><p>'+escapeHtml(text)+'</p>';
    app.querySelectorAll('[data-exodus-place]').forEach(p=>p.setAttribute('aria-pressed',String(p===exPlace)));
   }
   return;
  }
  const place=e.target.closest('[data-genesis-place]');if(place){
   const value=atlasJourneyPoints.genesis.find(([id])=>id===place.dataset.genesisPlace);
   const info=document.getElementById('genesis-map-info');
   if(value&&info){
    const [,label,ref,text,,,title=label]=value;
    info.innerHTML='<strong>📍 '+escapeHtml(title)+' · '+escapeHtml(ref)+'</strong><p>'+escapeHtml(text)+'</p>';
    app.querySelectorAll('[data-genesis-place]').forEach(p=>p.setAttribute('aria-pressed',String(p===place)));
   }
   return;
  }
  const read=e.target.closest('[data-read-block]');if(read){
   const parent=read.closest('.genesis-person,.genesis-accordion,.genesis-egw-list > div,.readable-block,.lesson-card,.detail-box,.book-detail-body');
   const body=parent?.querySelector('.genesis-speak-content,.readable-content')||parent;
   const heading=parent?.querySelector('h2,h3,.genesis-accordion-titles strong,.genesis-person-top strong');
   let spoken='';
   if(body){const copy=body.cloneNode(true);copy.querySelectorAll('a,button,.genesis-read-tools').forEach(x=>x.remove());spoken=copy.textContent||'';}
   speakCzech((heading?.textContent||'')+'. '+spoken,read);
   return;
  }
  const comicZoom=e.target.closest('[data-comic-zoom]');if(comicZoom){openComicZoom(comicZoom.dataset.comicZoom);return;}
  const comicButton=e.target.closest('[data-comic-chapter]');if(comicButton){const to=Number(comicButton.dataset.comicChapter);if(to>=0&&to<4&&to!==elishaChapter){stopSpeech();elishaChapter=to;rememberScreen();renderComic();window.scrollTo(0,0);}return;}
  const sg=e.target.closest('[data-story-game]');if(sg){openStoryGame(sg.dataset.storyId,sg.dataset.storyGame);return;}
  const jclick=e.target.closest('[data-j-players],[data-j-mode],[data-j-mute],[data-j-name],[data-j-person],[data-j-choose-person],[data-j-close-picker],[data-j-start],[data-j-resume],[data-j-history],[data-j-reset],[data-j-level],[data-j-answer],[data-j-read],[data-j-next],[data-j-audience],[data-j-demo-collapse]');if(jclick){jHandleClick(jclick);return;}
  const jump=e.target.closest('[data-mini-jump]');if(jump){document.getElementById(jump.dataset.miniJump)?.scrollIntoView({behavior:'smooth',block:'start'});return;}
  const mini=e.target.closest('[data-mini-start]');if(mini){miniStart(mini.dataset.miniStart);return;}
  const game=e.target.closest('[data-extra-game]');if(game){beginExtraGame(game.dataset.extraGame);return;}
  if(e.target.closest('[data-det-hint]')){detectiveHints=Math.min(3,detectiveHints+1);renderDetective();return;}
  if(e.target.closest('[data-det-next]')){detectiveIndex=(detectiveIndex+1)%Math.max(1,detectiveAvailable().length);detectiveHints=1;detectiveGuess=null;renderDetective();return;}
  const dg=e.target.closest('[data-det-guess]');if(dg){detectiveGuess=Number(dg.dataset.detGuess);const available=detectiveAvailable(),c=available[detectiveIndex%Math.max(1,available.length)];if(c&&detectiveGuess===c.correct)grantStars('detective:'+c.id,8);renderDetective();return;}
  if(e.target.closest('[data-memory-hide]')){memoryHideMismatch();return;}
  const mc=e.target.closest('[data-memory-card]');if(mc){flipMemory(Number(mc.dataset.memoryCard));return;}
  if(e.target.closest('[data-memory-restart]')){memoryConfigured=false;setupMemory(memoryPlayers,memorySize);renderMemory();return;}
  if(e.target.closest('[data-memory-config]')){memoryConfigured=false;renderMemory();return;}
  if(e.target.closest('[data-memory-start]')){document.querySelectorAll('[data-memory-name]').forEach(input=>{const i=Number(input.dataset.memoryName);memoryNames[i]=input.value.trim().slice(0,24)||`Hráč ${i+1}`;});memoryConfigured=true;setupMemory(memoryPlayers,memorySize);renderMemory();return;}
  const ms=e.target.closest('[data-memory-size]');if(ms){document.querySelectorAll('[data-memory-name]').forEach(input=>{const i=Number(input.dataset.memoryName);memoryNames[i]=input.value.trim().slice(0,24)||`Hráč ${i+1}`;});memoryConfigured=false;setupMemory(memoryPlayers,ms.dataset.memorySize);renderMemory();return;}
  const mp=e.target.closest('[data-memory-player]');if(mp){document.querySelectorAll('[data-memory-name]').forEach(input=>{memoryNames[Number(input.dataset.memoryName)]=input.value.trim().slice(0,24)||`Hráč ${Number(input.dataset.memoryName)+1}`;});memoryConfigured=false;setupMemory(Number(mp.dataset.memoryPlayer),memorySize);renderMemory();return;}
  const pg=e.target.closest('[data-puzzle-gallery]');if(pg){puzzleGallery=!puzzleGallery;renderPuzzle();return;}
  const pp=e.target.closest('[data-puzzle-preview]');if(pp){puzzlePreview=!puzzlePreview;renderPuzzle();return;}
  const pi=e.target.closest('[data-puzzle-pick]');if(pi){setupPuzzle(puzzleSize,Number(pi.dataset.puzzlePick));renderPuzzle();return;}
  const mt=e.target.closest('[data-memory-theme]');if(mt){setupMemory(memoryPlayers,memorySize);renderMemory();return;}
  const pz=e.target.closest('[data-puzzle-size]');if(pz){setupPuzzle(Number(pz.dataset.puzzleSize),puzzlePicture);renderPuzzle();return;}
  const pu=e.target.closest('[data-puzzle-piece]');if(pu){selectPuzzlePiece(Number(pu.dataset.puzzlePiece));return;}
  if(e.target.closest('[data-puzzle-reset]')){setupPuzzle();renderPuzzle();return;}
  const mz=e.target.closest('[data-maze-direction]');if(mz){moveMaze(mz.dataset.mazeDirection);return;}
  if(e.target.closest('[data-maze-new]')){resetMaze();renderMaze();return;}
  const seq=e.target.closest('button[data-bd-sequence-mode],button[data-bd-sequence-set],button[data-bd-sequence-pick],button[data-bd-sequence-undo],button[data-bd-sequence-retry],button[data-bd-sequence-choose]');if(seq&&bdSequenceClick(seq))return;
  const tl=e.target.closest('[data-timeline-item]');if(tl){pickTimeline(Number(tl.dataset.timelineItem));return;}
  const ts=e.target.closest('[data-timeline-scope]');if(ts){bdTimelineScope=ts.dataset.timelineScope;setupTimeline();renderTimeline();return;}
  if(e.target.closest('[data-timeline-retry]')){timelinePicked=[];timelineShuffleOptions();renderTimeline();return;}
  if(e.target.closest('[data-timeline-undo]')){timelinePicked.pop();renderTimeline();return;}
  if(e.target.closest('[data-timeline-reset]')){setupTimeline();renderTimeline();return;}

  if(e.target.closest('[data-stop-read]')){stopSpeech();return;}
  if(e.target.closest('[data-read-area]')){const clone=app.cloneNode(true);clone.querySelectorAll('button,nav,.voice-tools,footer').forEach(n=>n.remove());speakCzech(clone.innerText||clone.textContent);return;}
  const scope=e.target.closest('[data-play-scope]');if(scope){playScope=scope.dataset.playScope;renderPlayCategory('quiz');return;}
  const pm=e.target.closest('[data-play-mode]');if(pm){startPlay(pm.dataset.playMode);return;}
  if(e.target.closest('[data-read-question]')){const q=currentPlaySet()[playStep];if(q)speakCzech(q.q+'. '+q.a.map((a,i)=>(i+1)+'. '+a).join('. '),e.target.closest('[data-read-question]'));return;}
  const pa=e.target.closest('[data-play-answer]');if(pa&&playSelected===null){playSelected=Number(pa.dataset.playAnswer);const q=currentPlaySet()[playStep];const correct=playSelected===q.correct;if(correct){playScore++;grantStars('question:'+q.id,2);}state.questionHistory[q.id]={correct,at:Date.now()};save();renderPlayQuiz();return;}
  if(e.target.closest('[data-play-next]')){playStep++;playSelected=null;renderPlayQuiz();return;}
  if(e.target.closest('[data-play-restart]')){startPlay(playMode);return;}
  const filter=e.target.closest('[data-filter]');if(filter){libraryFilter=filter.dataset.filter;renderLibrary();return;}
  const edenCh=e.target.closest('[data-eden-chapter]');
  if(edenCh){const value=Number(edenCh.dataset.edenChapter);if(Number.isInteger(value)&&value>=0&&value<edenStoryChapters.length){stopSpeech();edenChapter=value;renderEden();window.scrollTo(0,0);}return;}
  if(e.target.closest('[data-eden-read]')){speakCzech(edenStoryChapters[edenChapter].title+'. '+edenStoryChapters[edenChapter].paras.join(' '),e.target.closest('[data-eden-read]'));return;}
  if(e.target.closest('[data-eden-stop]')){stopSpeech();return;}
  const bstart=e.target.closest('[data-book-start]');if(bstart){if(bstart.dataset.bookMode==='shelf')beginBookShelf(bstart.dataset.bookStart);else if(['sort','journey','pairs','intruder'].includes(bstart.dataset.bookMode))beginBookExtra(bstart.dataset.bookStart,bstart.dataset.bookMode);else setupBookGame(bstart.dataset.bookStart,bstart.dataset.bookMode);return;}
  if(e.target.closest('[data-shelf-next]')){setupBookShelf();renderBookShelf();return;}
  if(e.target.closest('[data-shelf-new]')){setupBookShelf();renderBookShelf();return;}
  if(current.page==='book-extra'&&bgRouteClick(e))return;
  const groupBtn=e.target.closest('[data-book-group]');if(groupBtn){renderBookList(bookTestament,groupBtn.dataset.bookGroup);return;}
  const btest=e.target.closest('[data-book-testament]');if(btest){setupBookGame(btest.dataset.bookTestament);return;}
  if(e.target.closest('[data-read-book-question]')){const instr=app.querySelector('.game-instruction')?.textContent||'';const answers=[...app.querySelectorAll('.book-options button')].map(x=>x.textContent).join(', ');speakCzech(instr+'. Možnosti: '+answers,e.target.closest('[data-read-book-question]'));return;}
  const bp=e.target.closest('[data-book-pick]');if(bp){pickBook(bp.dataset.bookPick);return;}
  const bm=e.target.closest('[data-game-mode]');if(bm){bookMode=bm.dataset.gameMode;bookNeighborVariant=bookTestament==='ALL'?'random':bookNeighborVariant;bookLevel=0;resetGame();renderBookGame();return;}
 const nv=e.target.closest('[data-neighbor-variant]');if(nv){bookNeighborVariant=bookTestament==='ALL'?'random':nv.dataset.neighborVariant==='random'?'random':'consecutive';bookLevel=0;resetGame();renderBookGame();return;}
 const variant=e.target.closest('[data-order-variant]');if(variant){bookOrderVariant=variant.dataset.orderVariant==='random'?'random':'consecutive';resetGame();renderBookGame();return;}
  const bl=e.target.closest('[data-book-level]');if(bl){bookLevel=Number(bl.dataset.bookLevel);if(bookMode==='order'&&bookTestament!=='ALL'){state.bookLastOrderLevel??={};state.bookLastOrderLevel[bookTestament]=bookLevel;save();}resetGame();renderBookGame();return;}
  if(e.target.closest('[data-game-undo]')&&!bookScoredMode()){if(bookPicked.length){bookPicked.pop();bookFeedback='Poslední krok vrácen. Chyby zůstávají započítané.';}renderBookGame();return;}
  if(e.target.closest('[data-game-reset]')&&!bookScoredMode()){resetGame();renderBookGame();return;}
  if(e.target.closest('[data-game-next]')){if(bookMode!=='classify'&&!((bookMode==='order'&&bookOrderVariant==='random')||(bookIsNeighbor()&&bookNeighborVariant==='random')))bookLevel=(bookLevel+1)%bookGameLevelCount();if(bookMode==='order'&&bookOrderVariant==='consecutive'&&bookTestament!=='ALL'){state.bookLastOrderLevel??={};state.bookLastOrderLevel[bookTestament]=bookLevel;save();}resetGame();renderBookGame();return;}
  if(e.target.closest('[data-read-story-question]')){const st=stories.find(x=>x.id===current.id),q=st?.questions[currentQuestion];if(q)speakCzech(q.q+'. '+q.a.map((a,i)=>(i+1)+'. '+a).join('. '),e.target.closest('[data-read-story-question]'));return;}
  const answer=e.target.closest('[data-answer]');
  if(answer){selectAnswer(Number(answer.dataset.answer));return}
  const nav=e.target.closest('[data-page]');
  if(!nav||nav.disabled)return;
  // Šipky „Zpět“ se chovají stejně jako systémové tlačítko Androidu.
  if(nav.classList.contains('back')){goBack();return}
  const p=nav.dataset.page;
 if(p==='archaeology'&&!BIBLE_TRIAL_ONLY){bdArchView='home';bdArchRound=null;}
  if(p==='story'&&nav.dataset.id==='wedding'&&trialRouteAllowed('story',nav.dataset.id))weddingChapter=0;if(p==='story'&&nav.dataset.id==='family'&&trialRouteAllowed('story',nav.dataset.id))familyChapter=0;if(p==='story'&&nav.dataset.id==='flight'&&trialRouteAllowed('story',nav.dataset.id))flightChapter=0;if(p==='story'&&nav.dataset.id==='rachel'&&trialRouteAllowed('story',nav.dataset.id))rachelChapter=0;if(p==='story'&&nav.dataset.id==='reunion'&&trialRouteAllowed('story',nav.dataset.id))reunionChapter=0;if(p==='story'&&nav.dataset.id==='jabbok'&&trialRouteAllowed('story',nav.dataset.id))jabbokChapter=0;if(p==='story'&&nav.dataset.id==='ladder'&&trialRouteAllowed('story',nav.dataset.id))ladderChapter=0;if(p==='story'&&nav.dataset.id==='fall'&&trialRouteAllowed('story',nav.dataset.id))fallChapter=0;if(p==='story'&&nav.dataset.id==='eden')edenChapter=0;if(p==='elisha'||p==='comic')elishaChapter=0;if(p==='story'&&nav.dataset.id==='creation')creationChapter=0;if(p==='story'&&nav.dataset.id==='malomocni')maloChapter=0;if(p==='story'&&nav.dataset.id==='sekera')sekeraChapter=0;if(p==='story'&&nav.dataset.id==='ehud')ehudChapter=0;
  currentQuestion=0;quizCorrect=0;
  if(nav.hasAttribute('data-story-search')){
   libraryFilter='Vše';
   librarySearch='';
   navigate('library');
   if(nav.dataset.storySearch==='focus')document.getElementById('story-search')?.focus({preventScroll:true});
   return;
  }
  navigate(p,nav.dataset.id);
});
document.getElementById('home-btn').onclick=()=>{if(current.page!=='home')navigate('home')};
document.getElementById('global-back').onclick=goBack;
document.getElementById('profile-btn').onclick=()=>{if(current.page!=='profile')navigate('profile')};
let allowAppExit=false;
const initialRoute=routeFromHash();
const homeRoute={app:APP_ROUTE,page:'home',id:null,chapter:0,question:0,correct:0,depth:0};
// Necháváme jediný základní krok a aktivní HOME nad ním. Systémové
// Zpět z Androidu tak nejdřív zpracuje aplikace místo okamžitého odchodu.
history.replaceState({...homeRoute,exitBoundary:true},'',routeUrl(homeRoute));
history.pushState({...homeRoute,exitBoundary:false},'',routeUrl(homeRoute));
if(initialRoute&&initialRoute.page!=='home'){
  history.pushState({...initialRoute,depth:1,exitBoundary:false},'',routeUrl(initialRoute));
  restoreScreen({...initialRoute,depth:1});
}else restoreScreen(homeRoute);


/* Continuous reading and chapter navigation, shared by chapter-based adventures. */
const readingButtonSelector='#read-chapter,[data-creation-read],[data-eden-read],[data-fall-read],[data-ladder-read],[data-jabbok-read],[data-reunion-read],[data-rachel-read],[data-ebed-read],[data-pavel-read],[data-daniel-read],[data-abram-read],[data-babel-read],[data-adam-read],[data-kain-read],[data-noe-read],[data-wedding-read],[data-family-read],[data-flight-read],[data-royal-read],[data-malo-read],[data-sekera-read],[data-ehud-read],[data-eutych-read],[data-continuous-read]';

function readingStoryId(){return current.page==='elisha'?'elisa':current.page==='story'?current.id:null;}
function readingTabs(){return [...app.querySelectorAll('.chapter-tabs .chapter-tab')];}
function readingChapterIndex(){return Math.max(0,readingTabs().findIndex(b=>b.classList.contains('active')||b.getAttribute('aria-current')==='step'));}
function readingScroll(){const tabs=app.querySelector('.chapter-tabs');if(tabs){tabs.scrollIntoView({block:'start',behavior:'instant'});tabs.querySelector('.active')?.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});}}
function readingRecord(chapter,part=0,finished=false){const id=readingStoryId();if(!id)return;state.readingProgress??={};state.readingProgress[id]={chapter,part,finished};state.chapterBookmarks??={};state.chapterBookmarks[id]=chapter;save();}
function readingSwitch(i){const btn=readingTabs()[i];if(!btn)return false;readingInternal=true;try{btn.click();}finally{readingInternal=false;}readingScroll();return true;}
function readingText(el){const copy=el.cloneNode(true);copy.querySelectorAll('button,svg,[hidden],.scene-popover,.royal-map-detail').forEach(x=>x.remove());return copy.textContent.trim().replace(/\s+/g,' ');}
function readingParts(){
 const article=app.querySelector('article.long-read,article.eden-reading')||app.querySelector('.reading-heading')?.closest('article');
 if(!article)return [];
 const body=article.querySelector('.story-text')||article.querySelector('.reading-text');
 const paragraphs=body?[...body.querySelectorAll('p')]:[...article.querySelectorAll('p')].filter(p=>!p.closest('figure,.scene-image-wrap,.reading-heading,.tools,.chapter-controls'));
 const title=article.querySelector('.reading-heading h2,h2');
 return [...(title?[title]:[]),...paragraphs].map(el=>({el,text:readingText(el)})).filter(p=>p.text);
}
function readingExtras(){const article=app.querySelector('article.long-read,article.eden-reading');if(!article)return [];return [...app.querySelectorAll('.readable-block')].filter(el=>!article.contains(el)&&!el.closest('.story-unlocks')&&(article.compareDocumentPosition(el)&Node.DOCUMENT_POSITION_FOLLOWING)).map(el=>({el,text:readingText(el.querySelector('.readable-content')||el)})).filter(p=>p.text);}
function readingSpeakPart(part,token,done){
 if(token!==readingSequence)return;
 part.el?.classList.add('reading-now');
 part.el?.scrollIntoView({block:'nearest',behavior:'smooth'});
 // Use exactly the same speech path as the original chapter reader.
 speakCzech(part.text,null,()=>{part.el?.classList.remove('reading-now');if(token===readingSequence)done();},event=>{
 if(token!==readingSequence)return;part.el?.classList.remove('reading-now');stopSpeech();
 const button=app.querySelector(readingButtonSelector);let note=app.querySelector('[data-reading-error]');
 if(!note&&button){note=document.createElement('p');note.dataset.readingError='';note.className='reading-error';button.parentElement.after(note);}
 if(note)note.textContent='Předčítání selhalo ('+(event.error||'chyba hlasu')+'). Zkus otevřít aplikaci přímo v Chrome a porovnat přehrávání.';
 });
}
function startContinuousReading(chapter,part=0){
 if(!('speechSynthesis'in window)){alert('Toto zařízení nepodporuje předčítání.');return;}
 stopSpeech();app.querySelector('[data-reading-error]')?.remove();if(chapter!==readingChapterIndex())readingSwitch(chapter);
 const token=++readingSequence;const id=readingStoryId();let chapterNo=readingChapterIndex();const fullRun=chapterNo===0&&part===0;
 const run=(parts,start,extra=false)=>{const button=app.querySelector(readingButtonSelector);if(button){activeVoiceButton=button;button.textContent='⏹ Zastavit';button.setAttribute('aria-pressed','true');}
 const step=i=>{if(token!==readingSequence||readingStoryId()!==id)return;if(i<parts.length){readingRecord(chapterNo,extra?10000+i:i);readingSpeakPart(parts[i],token,()=>step(i+1));return;}
 if(!extra&&chapterNo+1<readingTabs().length){readingInternal=true;try{readingSwitch(chapterNo+1);}finally{readingInternal=false;}chapterNo=readingChapterIndex();run(readingParts(),0);return;}
 if(!extra){run(readingExtras(),0,true);return;}
 readingRecord(chapterNo,0,true);if(fullRun)markAdventure(id,'read');resetVoiceButton();};
 step(start);};
 const parts=readingParts();if(!parts.length){const button=app.querySelector(readingButtonSelector);resetVoiceButton();if(button&&typeof button.onclick==='function')button.onclick({currentTarget:button});else alert('Text kapitoly se nepodařilo načíst.');return;}if(part>=10000)run(readingExtras(),part-10000,true);else run(parts,Math.min(part,parts.length-1));
}
function readingAsk(button){
 if(activeVoiceButton===button){stopSpeech();return;}
 const id=readingStoryId(),saved=state.readingProgress?.[id],chapter=readingChapterIndex();
 if(!saved||saved.finished){startContinuousReading(chapter);return;}
 readingResumePrompt?.remove();const d=document.createElement('dialog');d.className='reading-choice';d.innerHTML='<h2>Pokračovat v poslechu?</h2><p>Minule jsi skončil v '+(saved.chapter+1)+'. kapitole.</p><div class="tools"><button class="btn" data-choice="resume">Pokračovat</button><button class="btn alt" data-choice="start">Od začátku</button><button class="btn ghost" data-choice="here">Od této kapitoly</button><button class="btn ghost" data-choice="cancel">Zrušit</button></div>';document.body.append(d);readingResumePrompt=d;d.addEventListener('close',()=>{d.remove();readingResumePrompt=null;});d.querySelectorAll('[data-choice]').forEach(btn=>btn.onclick=e=>{e.stopPropagation();const choice=btn.dataset.choice;d.close();if(choice==='resume')startContinuousReading(saved.chapter,saved.part);else if(choice==='start')startContinuousReading(0);else if(choice==='here')startContinuousReading(chapter);});d.addEventListener('click',e=>{if(e.target===d)d.close();});d.showModal();
}
document.addEventListener('click',e=>{
 const target=e.target;if(!(target instanceof Element))return;
 const read=target.closest(readingButtonSelector);if(read&&readingStoryId()&&readingTabs().length){e.preventDefault();e.stopImmediatePropagation();readingAsk(read);return;}
 const chapter=target.closest('.chapter-tabs button,.chapter-controls button,#previous-chapter,#next-chapter');if(chapter&&!chapter.disabled&&readingStoryId()&&readingTabs().length&&!readingInternal){requestAnimationFrame(()=>{readingScroll();const id=readingStoryId();if(id){state.chapterBookmarks??={};state.chapterBookmarks[id]=readingChapterIndex();save();}});}
},true);

/* Unified story detail controls. A temporary history entry keeps Android Back on the current chapter. */
const detailSelector='.scene-popover, aside[id$="-tip"], .royal-map-detail';
let detailHistory=false,detailClosing=false,activeDetail=null;
function visibleStoryDetails(){return [...app.querySelectorAll(detailSelector)].filter(p=>!p.hidden&&p.getClientRects().length);}
function clearStoryDetails(except=null){
 for(const p of visibleStoryDetails()){if(p===except)continue;p.hidden=true;
 const scope=p.closest('.scene-image-wrap,.royal-map-interactive')||p.closest('section')||app;
 scope.querySelectorAll('.scene-hotspot,.royal-map-pin,[aria-controls="'+p.id+'"]').forEach(b=>{b.classList.remove('on','selected');b.setAttribute('aria-expanded','false');});}
 if(!except)stopSpeech();
}
function dismissStoryDetail(){
 if(detailClosing)return true;
 if(!detailHistory&&!visibleStoryDetails().length)return false;
 clearStoryDetails();activeDetail=null;
 if(detailHistory&&history.state?.storyDetail){detailClosing=true;history.back();}
 else detailHistory=false;
 return true;
}
// Keep the original panel and listeners; older maps place it immediately after their image.
function anchorStoryDetail(p){
 let wrap=p.closest('.scene-image-wrap,.royal-map-interactive');
 if(!wrap&&p.matches('.royal-map-detail')){
  const prev=p.previousElementSibling;
  if(prev?.matches('.royal-map-interactive'))wrap=prev;
  else if(p.id){
   const scope=p.closest('section')||app;
   const pin=[...scope.querySelectorAll('.royal-map-pin')].find(b=>b.getAttribute('aria-controls')===p.id);
   wrap=pin?.closest('.royal-map-interactive')||null;
  }
 }
 if(!wrap)return false;
 const img=wrap.querySelector('img');
 if(!img||img.hidden||img.getClientRects().length===0)return false;
 if(p.parentElement!==wrap)wrap.append(p);
 wrap.classList.add('story-detail-anchor');
 p.classList.add('story-detail-overlay');
 return true;
}
function decorateStoryDetail(p){
 let close=p.querySelector('.scene-popover-close,.royal-map-close,[data-detail-close]');
 if(!close){close=document.createElement('button');close.type='button';close.className='scene-popover-close';close.dataset.detailClose='';close.textContent='×';p.prepend(close);}
 close.setAttribute('aria-label','Zavřít vysvětlivku');close.title='Zavřít';
 let voice=p.querySelector('.read-chip,[data-detail-speak]');
 if(!voice){voice=document.createElement('button');voice.type='button';voice.className='read-chip';p.append(voice);}
 voice.dataset.detailSpeak='';voice.setAttribute('aria-label','Přečíst vysvětlivku');voice.title='Přečíst vysvětlivku';voice.setAttribute('aria-pressed',String(activeVoiceButton===voice));
 voice.textContent=activeVoiceButton===voice?'⏹':'🔊';
}
const detailObserver=new MutationObserver(()=>{
 const panels=visibleStoryDetails();
 const p=panels.find(x=>x!==activeDetail)||panels[0];
 if(p){if(activeDetail!==p){clearStoryDetails(p);stopSpeech();activeDetail=p;}
 anchorStoryDetail(p);
 if(!p.querySelector('[data-detail-speak]'))decorateStoryDetail(p);
 if(!detailHistory&&!detailClosing){history.pushState({...screenSnapshot(),storyDetail:true},'',location.href);detailHistory=true;}
 }else if(activeDetail){activeDetail=null;stopSpeech();if(detailHistory&&!detailClosing&&history.state?.storyDetail){detailClosing=true;history.back();}}
});
detailObserver.observe(app,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden']});
app.addEventListener('load',e=>{if(e.target instanceof HTMLImageElement&&activeDetail)anchorStoryDetail(activeDetail);},true);
document.addEventListener('click',e=>{
 const target=e.target;if(!(target instanceof Element))return;
 const p=target.closest(detailSelector);
 if(p&&target.closest('.scene-popover-close,.royal-map-close,[data-detail-close]')){e.preventDefault();e.stopImmediatePropagation();dismissStoryDetail();return;}
 if(p&&target.closest('[data-detail-speak]')){e.preventDefault();e.stopImmediatePropagation();const button=target.closest('[data-detail-speak]');const copy=p.cloneNode(true);copy.querySelectorAll('button').forEach(x=>x.remove());speakCzech(copy.textContent.trim(),button);return;}
 if(!activeDetail||p||target.closest('dialog'))return;
 const hotspot=target.closest('.scene-hotspot,.royal-map-pin,[data-scene-point],button[data-ladder-point],button[data-jabbok-point],button[data-reunion-point],button[data-rachel-point],button[data-ebed-point],button[data-pavel-point],button[data-daniel-point],button[data-abram-point],button[data-babel-point],button[data-adam-point],button[data-kain-point],button[data-noe-point],button[data-wedding-point],button[data-family-point],button[data-flight-point]');
 if(!hotspot){e.preventDefault();e.stopImmediatePropagation();dismissStoryDetail();}
},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&dismissStoryDetail()){e.preventDefault();e.stopImmediatePropagation();}},true);
const storyBannerImages={flight:'flight-cover.webp',babel:'babel-chapter-3.webp','adamovi-potomci':'adam-chapter-1.webp',kain:'kain-chapter-1.webp',noe:'noe-chapter-2.webp',daniel:'daniel-chapter-3.webp',pavel:'pavel-chapter-3.webp','ebed-melech':'ebed-chapter-2.webp',family:'family-chapter-1.webp',wedding:'wedding-chapter-3.webp',rachel:'rachel-chapter-3.webp',eden:'eden-hero.webp',fall:'fall-hero.webp',ladder:'ladder-chapter-2.webp',jabbok:'jabbok-chapter-3.webp',reunion:'reunion-chapter-3.webp',josias:'royal-josias-chapter-1.webp',mefiboset:'royal-mefiboset-chapter-3.webp',elisa:'elisha-chariots.webp'};
function applyStoryBanner(){
 const id=current.page==='elisha'?'elisa':current.page==='story'?current.id:null;
 const banner=app.querySelector('.adventure-banner');const image=storyBannerImages[id];
 if(banner&&image){banner.style.backgroundImage='linear-gradient(92deg,rgba(15,48,40,.92),rgba(15,48,40,.20)),url("assets/'+image+'")';banner.style.backgroundSize='cover';banner.style.backgroundPosition=id==='flight'?'center 39%':'center 46%';}
}

/* Story navigation, progress and accessible image viewer. */
const comicStoryIds={'abram-comic':'abram','babel-comic':'babel','adam-comic':'adamovi-potomci','kain-comic':'kain','noe-comic':'noe','daniel-comic':'daniel','pavel-comic':'pavel','ebed-comic':'ebed-melech',comic:'elisa','creation-comic':'creation','eden-comic':'eden','fall-comic':'fall','ladder-comic':'ladder','jabbok-comic':'jabbok','reunion-comic':'reunion','rachel-comic':'rachel','wedding-comic':'wedding','family-comic':'family','flight-comic':'flight','malo-comic':'malomocni','sekera-comic':'sekera','ehud-comic':'ehud','eutych-comic':'eutychos'};
const storyOrder=['creation','eden','fall','kain','adamovi-potomci','noe','babel','abram','ladder','rachel','wedding','family','flight','jabbok','reunion','ehud','mefiboset','sekera','elisa','malomocni','josias','ebed-melech','daniel','eutychos','pavel'];
function markAdventure(id,key){if(!id)return;state.adventureProgress??={};state.adventureProgress[id]??={};if(!state.adventureProgress[id][key]){state.adventureProgress[id][key]=true;save();}}
function restoreChapterBookmark(id){
 const n=Number(state.chapterBookmarks?.[id]);if(!Number.isInteger(n)||n<0)return;
 const vars={abram:()=>{if(typeof abramChapter==='number')abramChapter=Math.min(3,n);},babel:()=>{if(typeof babelChapter==='number')babelChapter=Math.min(3,n);},'adamovi-potomci':()=>{if(typeof adamChapter==='number')adamChapter=Math.min(3,n);},kain:()=>{if(typeof kainChapter==='number')kainChapter=Math.min(3,n);},noe:()=>{if(typeof noeChapter==='number')noeChapter=Math.min(3,n);},daniel:()=>{if(typeof danielChapter==='number')danielChapter=Math.min(3,n);},pavel:()=>{if(typeof pavelChapter==='number')pavelChapter=Math.min(3,n);},'ebed-melech':()=>{if(typeof ebedChapter==='number')ebedChapter=Math.min(3,n);},creation:()=>creationChapter=n,eden:()=>edenChapter=n,fall:()=>fallChapter=n,ladder:()=>ladderChapter=n,jabbok:()=>jabbokChapter=n,reunion:()=>reunionChapter=n,rachel:()=>rachelChapter=Math.min(3,n),wedding:()=>weddingChapter=Math.min(4,n),family:()=>familyChapter=Math.min(4,n),flight:()=>flightChapter=Math.min(4,n),malomocni:()=>maloChapter=n,sekera:()=>sekeraChapter=n,ehud:()=>ehudChapter=n,eutychos:()=>eutychChapter=n,elisa:()=>elishaChapter=n,josias:()=>royalChapter.josias=n,mefiboset:()=>royalChapter.mefiboset=n};
 if(vars[id])vars[id]();
}
function storyProgressRows(id){
 const p=state.adventureProgress?.[id]||{},aw=state.starAwards||{};
 const rows=[['Příběh',!!p.read]];if(app.querySelector('.comic-entry-button,[data-page$="comic"]')||id==='josias'||id==='mefiboset')rows.push(['Komiks',!!p.comic]);rows.push(['Kvíz',state.completed?.[id]!==undefined]);
 const buttons=[...app.querySelectorAll('[data-story-game]')];for(const mode of [...new Set(buttons.map(b=>b.dataset.storyGame))]){
 const label={memory:'Pexeso',puzzle:'Puzzle',detective:'Detektivka',timeline:'Časová osa'}[mode]||mode;
 let done=!!p[mode];if(mode==='memory')done||=!!aw['story:'+id+':memory'];
 if(mode==='detective')done||=detectiveCases.some(c=>c.story===id&&aw['detective:'+c.id]>0);
 if(mode==='timeline')done||=timelineSets.some(c=>c.story===id&&aw['timeline:'+c.id]>0);
 rows.push([label,done]);}return rows;
}
function decorateAdventure(){
 const id=readingStoryId(),banner=app.querySelector('.adventure-banner');
 if(typeof bdDecorateStory==='function')bdDecorateStory(id);
 if(id&&!BIBLE_TRIAL_ONLY&&!app.querySelector('[data-enc-story]')){const html=encStoryPanel(id);if(html){const section=document.createElement('section');section.dataset.encStory='';section.className='detail-box enc-story-panel';section.innerHTML=html;app.append(section);}}
 if(id&&banner&&!app.querySelector('[data-adventure-progress]')){
 const rows=storyProgressRows(id),n=rows.filter(x=>x[1]).length;
 const box=document.createElement('section');box.dataset.adventureProgress='';box.className='adventure-progress';
 box.innerHTML='<details><summary>🧭 Moje dobrodružství · '+n+' / '+rows.length+'</summary><progress max="'+rows.length+'" value="'+n+'"></progress><div class="adventure-progress-items">'+rows.map(([t,v])=>'<span>'+ (v?'✅':'○')+' '+escapeHtml(t)+'</span>').join('')+'</div><button class="btn ghost" type="button" data-mark-story-read>✓ Označit příběh jako přečtený</button></details>';
 banner.after(box);
 const group=(typeof bdStorySort==='function'?stories.slice().sort(bdStorySort).map(s=>s.id):storyOrder).filter(x=>stories.some(s=>s.id===x)&&trialRouteAllowed('story',x));const ix=group.indexOf(id);
 if(ix>=0&&!app.querySelector('[data-related-stories]')){const nav=document.createElement('section');nav.dataset.relatedStories='';nav.className='detail-box related-stories';nav.innerHTML='<h2>📖 Další biblická dobrodružství</h2>'+[group[ix-1],group[ix+1]].map((k,i)=>{const s=stories.find(x=>x.id===k);return s?'<button class="btn alt" data-page="'+(k==='elisa'?'elisha':'story')+'" data-id="'+escapeHtml(k)+'">'+(i?'Další: ':'Předchozí: ')+escapeHtml(s.name)+'</button>':'';}).join('');app.append(nav);}
 }
 if(current.page==='profile'&&!app.querySelector('#reading-rate')){const settings=app.querySelector('#journey-settings');if(settings){const div=document.createElement('div');div.innerHTML='<label for="reading-rate">🔊 Rychlost předčítání</label><select id="reading-rate"><option value="0.70">Pomalu</option><option value="0.88">Normálně</option><option value="1.10">Rychleji</option></select>';settings.append(div);const test=document.createElement('button');test.type='button';test.className='btn ghost';test.textContent='🔊 Zkouška českého hlasu';test.onclick=()=>speakCzech('Ahoj! Vítej v Biblických dobrodružstvích.',test,null,e=>alert('Chyba hlasu: '+e.error));settings.append(test);div.querySelector('select').value=(Number(state.readingRate)||.88).toFixed(2);div.querySelector('select').onchange=e=>{state.readingRate=Number(e.target.value);save();};}}
 const comicId=comicStoryIds[current.page]||(app.querySelector('.royal-comic-frame')?current.id:null);
 if(comicId&&!app.querySelector('[data-comic-viewer]')){const header=app.querySelector('.comic-long-header');if(header){const btn=document.createElement('button');btn.className='btn';btn.dataset.comicViewer='';btn.textContent='⛶ Komiks přes celou obrazovku';header.after(btn);const done=document.createElement('button');done.className='btn ghost';done.dataset.markComicRead=comicId;done.textContent='✓ Komiks prohlédnut';app.append(done);}}
}
const adventureObserver=new MutationObserver(decorateAdventure);adventureObserver.observe(app,{childList:true,subtree:true});decorateAdventure();
let imageDialog=null,imageDialogHistory=false,imageDialogClosing=false;
function closeImageViewer(){if(hideViewerPoint())return true;if(!imageDialog)return false;const d=imageDialog;imageDialog=null;d.close();d.remove();if(imageDialogHistory&&history.state?.imageViewer){imageDialogClosing=true;history.back();}else imageDialogHistory=false;return true;}

let viewerPointOpen=false,viewerPointClosing=false;
function hideViewerPoint(fromHistory=false){
 if(!viewerPointOpen&&!viewerPointClosing)return false;
 const panel=imageDialog?.querySelector('[data-view-point-panel]');
 if(panel)panel.hidden=true;
 if(imageDialog?.contains(activeVoiceButton))stopSpeech();
 imageDialog?.querySelectorAll('[data-view-point]').forEach(b=>b.setAttribute('aria-expanded','false'));
 viewerPointOpen=false;
 if(!fromHistory&&history.state?.imageViewerPoint){viewerPointClosing=true;history.back();}
 else viewerPointClosing=false;
 return true;
}
function positionBookMapLabels(layer,item,width,height){
 // Start at each marked location and move its label only to fit the image or avoid other labels.
 const placed=[];
 const svg='http://www.w3.org/2000/svg';
 const leaders=layer.querySelector('.viewer-map-leaders');
 leaders.setAttribute('viewBox','0 0 '+width+' '+height);
 leaders.replaceChildren();
 const clamp=(n,min,max)=>Math.max(min,Math.min(n,max));
 for(const btn of layer.querySelectorAll('[data-view-point]')){
  const point=item.points[Number(btn.dataset.viewPoint)];
  const [dx,dy]=point.labelOffset||[0,0];
  const anchorX=width*point.x/100,anchorY=height*point.y/100;
  const halfWidth=btn.offsetWidth/2,halfHeight=btn.offsetHeight/2,gap=4;
  const preferredX=clamp(anchorX+dx,halfWidth,width-halfWidth);
  const preferredY=clamp(anchorY+dy,halfHeight,height-halfHeight);
  const xs=[preferredX,halfWidth,width-halfWidth];
  const ys=[preferredY,halfHeight,height-halfHeight];
  for(const other of placed){
   const horizontalGap=halfWidth+other.halfWidth+gap;
   const verticalGap=halfHeight+other.halfHeight+gap;
   xs.push(other.x-horizontalGap,other.x+horizontalGap);
   ys.push(other.y-verticalGap,other.y+verticalGap);
  }
  let x=preferredX,y=preferredY,closest=Infinity;
  for(const candidateX of xs){
   if(candidateX<halfWidth||candidateX>width-halfWidth)continue;
   for(const candidateY of ys){
    if(candidateY<halfHeight||candidateY>height-halfHeight)continue;
    const distance=Math.hypot(candidateX-preferredX,candidateY-preferredY);
    if(distance>=closest)continue;
    const fits=placed.every(other=>Math.abs(candidateX-other.x)>=halfWidth+other.halfWidth+gap||
     Math.abs(candidateY-other.y)>=halfHeight+other.halfHeight+gap);
    if(fits){x=candidateX;y=candidateY;closest=distance;}
   }
  }
  placed.push({x,y,halfWidth,halfHeight});
  btn.style.left=x+'px';btn.style.top=y+'px';
  if(Math.abs(x-anchorX)>halfWidth||Math.abs(y-anchorY)>halfHeight){
   const line=document.createElementNS(svg,'line');
   for(const [name,value] of Object.entries({x1:anchorX,y1:anchorY,x2:x,y2:y}))line.setAttribute(name,String(value));
   const dot=document.createElementNS(svg,'circle');
   dot.setAttribute('cx',String(anchorX));dot.setAttribute('cy',String(anchorY));dot.setAttribute('r','3.5');
   leaders.append(line,dot);
  }
 }
}
function openImageViewer(images,start=0,comicId=null){
 if(!images.length)return;stopSpeech();let index=Math.max(0,Math.min(start,images.length-1)),touchX=0,touchY=0;
 const d=document.createElement('dialog');d.className='adventure-image-viewer';
 d.innerHTML='<div class="image-viewer-top"><button type="button" data-view-close aria-label="Zavřít">×</button><span data-view-count></span><button type="button" data-view-zoom aria-label="Zvětšit">＋</button></div><div class="image-viewer-caption" hidden><strong></strong><p></p><button class="read-chip viewer-atlas-speak" type="button" data-view-caption-speak data-detail-speak hidden aria-label="Přečíst popis mapy">🔊 Přečíst</button></div><div class="image-viewer-stage"><img alt=""><span id="viewer-comic-dialogue" hidden></span><div class="viewer-hotspots" hidden></div></div><div class="image-viewer-bottom"><button type="button" data-view-prev aria-label="Předchozí obrázek">←</button><button type="button" data-view-next aria-label="Další obrázek">→</button></div><section class="viewer-point-panel" data-view-point-panel hidden aria-label="Vysvětlivka"><button type="button" data-view-point-close aria-label="Zavřít vysvětlivku">×</button><strong></strong><p></p><button class="read-chip" type="button" data-view-point-speak data-detail-speak aria-label="Přečíst vysvětlivku">🔊</button><div data-view-point-source></div></section>';
 document.body.append(d);imageDialog=d;const img=d.querySelector('img'),stage=d.querySelector('.image-viewer-stage'),layer=d.querySelector('.viewer-hotspots'),panel=d.querySelector('[data-view-point-panel]');
 function positionPoints(){
  if(!images[index].points?.length||!img.naturalWidth||!img.naturalHeight||!img.complete){layer.hidden=true;return;}
  const rect=img.getBoundingClientRect(),base=stage.getBoundingClientRect();
  const scale=Math.min(rect.width/img.naturalWidth,rect.height/img.naturalHeight);
  if(!scale){layer.hidden=true;return;}
  const w=img.naturalWidth*scale,h=img.naturalHeight*scale;
  layer.style.left=(rect.left-base.left+stage.scrollLeft+(rect.width-w)/2)+'px';
  layer.style.top=(rect.top-base.top+stage.scrollTop+(rect.height-h)/2)+'px';
  layer.style.width=w+'px';layer.style.height=h+'px';layer.hidden=false;
  if(images[index].bookMap)positionBookMapLabels(layer,images[index],w,h);
 }
 const resize=new ResizeObserver(positionPoints);resize.observe(stage);resize.observe(img);img.addEventListener('load',positionPoints);img.addEventListener('error',()=>layer.hidden=true);
 d.addEventListener('close',()=>resize.disconnect(),{once:true});
 function draw(){
  stage.classList.remove('zoomed');stage.scrollTop=0;stage.scrollLeft=0;
  const item=images[index],caption=d.querySelector('.image-viewer-caption');caption.hidden=!item.title&&!item.text;caption.classList.toggle('chapter-caption',!!item.chapter);d.classList.toggle('map-viewer',!!item.map);d.classList.toggle('atlas-gallery-viewer',!!item.atlas);const captionSpeech=d.querySelector('[data-view-caption-speak]');captionSpeech.hidden=!item.atlas&&!item.comic;captionSpeech.setAttribute('aria-label',item.comic?'Přečíst scénu komiksu':'Přečíst popis mapy');
  caption.querySelector('strong').textContent=item.title||'';caption.querySelector('p').textContent=item.text||'';
  layer.hidden=true;layer.replaceChildren();d.classList.toggle('book-map-viewer',!!item.bookMap);
  if(item.route)layer.insertAdjacentHTML('beforeend',atlasRouteOverlay(item.route));
  if(item.bookMap){
   layer.insertAdjacentHTML('beforeend','<svg class="viewer-map-leaders" aria-hidden="true"></svg>');
  }
  for(const [i,p] of (item.points||[]).entries()){if(!Number.isFinite(p.x)||!Number.isFinite(p.y))continue;const btn=document.createElement('button');btn.type='button';btn.className='scene-hotspot viewer-hotspot'+(item.map?' viewer-map-pin':'');btn.dataset.viewPoint=i;const [dx,dy]=p.labelOffset||[0,0];btn.style.left=`calc(${p.x}% + ${dx}px)`;btn.style.top=`calc(${p.y}% + ${dy}px)`;btn.textContent=p.label||'✦';if(p.label)btn.classList.add('viewer-labelled-pin');btn.setAttribute('aria-label','Vysvětlivka: '+p.title);btn.setAttribute('aria-expanded','false');layer.append(btn);}
  img.src=item.src;img.alt=item.alt||'Ilustrace';
  d.querySelector('#viewer-comic-dialogue').textContent=item.dialogue||'';
  if(item.dialogue)img.setAttribute('aria-describedby','viewer-comic-dialogue');else img.removeAttribute('aria-describedby');d.querySelector('[data-view-count]').textContent=(index+1)+' / '+images.length;d.querySelector('[data-view-prev]').disabled=index===0;d.querySelector('[data-view-next]').disabled=index===images.length-1;
  requestAnimationFrame(positionPoints);
 }
 function move(n){if(viewerPointOpen||viewerPointClosing)return;const next=Math.max(0,Math.min(index+n,images.length-1));if(next!==index){stopSpeech();index=next;draw();}}
 function showPoint(btn){
  const point=images[index].points?.[Number(btn.dataset.viewPoint)];if(!point||viewerPointClosing)return;
  stopSpeech();panel.querySelector('strong').textContent=(images[index].map?'📍 ':'⭐ ')+point.title;panel.querySelector('p').textContent=point.text;const source=panel.querySelector('[data-view-point-source]');source.replaceChildren();
  if(point.passages?.length){
   source.innerHTML=point.passages.map(([passage,label])=>pentateuchBibleLink(passage,label)).join('');
  }
  if(point.source){const link=document.createElement('a');link.textContent=point.source;try{const u=new URL(point.sourceUrl);if(['https:','http:'].includes(u.protocol)){link.href=u.href;link.target='_blank';link.rel='noopener noreferrer';}}catch{}source.append(link);}
  panel.querySelector('[data-view-point-speak]').textContent='🔊';panel.hidden=false;layer.querySelectorAll('button').forEach(b=>b.setAttribute('aria-expanded',String(b===btn)));
  if(!viewerPointOpen){history.pushState({...screenSnapshot(),imageViewer:true,imageViewerPoint:true},'',location.href);viewerPointOpen=true;}
 }
 d.addEventListener('click',e=>{
  const target=e.target,point=target.closest('[data-view-point]');
  if(point){if(viewerPointOpen&&point.getAttribute('aria-expanded')==='true')hideViewerPoint();else showPoint(point);return;}
  if(viewerPointOpen){
   if(target.closest('[data-view-point-close]'))hideViewerPoint();
   else if(target.closest('[data-view-point-speak]'))speakCzech(panel.querySelector('strong').textContent+'. '+panel.querySelector('p').textContent,target.closest('[data-view-point-speak]'));
   else if(!panel.contains(target))hideViewerPoint();
   return;
  }
  const captionSpeech=target.closest('[data-view-caption-speak]');
  if(captionSpeech){const item=images[index];speakCzech([item.title?item.title+'.':'',item.text,item.dialogue].filter(Boolean).join(' '),captionSpeech);return;}
  if(target.closest('[data-view-close]')||target===d)closeImageViewer();else if(target.closest('[data-view-prev]'))move(-1);else if(target.closest('[data-view-next]'))move(1);else if(target.closest('[data-view-zoom]')){stage.classList.toggle('zoomed');requestAnimationFrame(positionPoints);}
 });
 d.addEventListener('cancel',e=>{e.preventDefault();if(!hideViewerPoint())closeImageViewer();});d.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1);});
 stage.addEventListener('touchstart',e=>{touchX=e.changedTouches[0].clientX;touchY=e.changedTouches[0].clientY;},{passive:true});stage.addEventListener('touchend',e=>{if(stage.classList.contains('zoomed')||viewerPointOpen||e.target.closest('[data-view-point]'))return;const dx=e.changedTouches[0].clientX-touchX,dy=e.changedTouches[0].clientY-touchY;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))move(dx<0?1:-1);},{passive:true});
 draw();d.showModal();requestAnimationFrame(positionPoints);history.pushState({...screenSnapshot(),imageViewer:true},'',location.href);imageDialogHistory=true;
}
function comicImages(){
 return [...app.querySelectorAll('.comic-flow-panel img,.malo-comic-panel img,.royal-comic-frame img')].filter(i=>!i.hidden&&(i.naturalWidth>0||!i.complete)).map((i,n)=>{const root=i.closest('article')||i.closest('.comic-flow-panel,.malo-comic-panel,.royal-comic-frame');const heading=root?.querySelector('h3')?.textContent?.trim()||i.alt||'';const title=heading.replace(/^Scéna\s+\d+\s*[·:–.-]\s*/i,'').replace(/^\d+\s*[.)·:–-]\s*/,'');
  // The bubble is part of the art; keep its transcript for sound and accessibility only.
  const copy=root?.querySelector('.readable-content')?.cloneNode(true);
  const items=copy?[...copy.querySelectorAll('.comic-transcript')]:[];
  const dialogue=items.map(p=>p.textContent.trim()).filter(Boolean).join(' ');
  items.forEach(p=>p.remove());
  return {src:i.currentSrc||i.src,alt:i.alt,title:(n+1)+'. '+title,text:copy?.textContent.trim()||'',dialogue,comic:true};
 });
}
// Use the original map buttons as the source of coordinates and explanations.
const schematicMapSelector='.atlas-map,.malo-map,.ehud-map,.eutych-map';
function enlargedSchematicMap(wrap){
 const svg=wrap.querySelector('svg');if(!svg)return;
 const copy=svg.cloneNode(true);copy.setAttribute('xmlns','http://www.w3.org/2000/svg');
 const vb=svg.viewBox.baseVal;if(!vb.width||!vb.height)return;
 // Match the displayed map's aspect ratio so the original relative pin coordinates remain valid.
 const rect=svg.getBoundingClientRect();const w=rect.width||vb.width,h=rect.height||vb.height;
 copy.setAttribute('width',String(w));copy.setAttribute('height',String(h));
 const points=[...wrap.querySelectorAll('[data-viewer-map-title][data-viewer-map-text]')].filter(btn=>!btn.hidden&&btn.style.left.endsWith('%')&&btn.style.top.endsWith('%')).map(btn=>({x:parseFloat(btn.style.left),y:parseFloat(btn.style.top),title:btn.dataset.viewerMapTitle,text:btn.dataset.viewerMapText,label:btn.textContent.trim()}));
 // Keep the place names visible in the enlarged map using the original button labels.
 openImageViewer([{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(copy)),alt:wrap.getAttribute('aria-label')||svg.getAttribute('aria-label')||'Orientační mapa',title:'Mapa příběhu',text:'Orientační schéma. Klepni na značky a objev podrobnosti.',points,map:true}]);
}
document.addEventListener('keydown',e=>{
 if((e.key==='Enter'||e.key===' ')&&e.target.matches?.('img[data-art-zoom]')){
  e.preventDefault();if(!e.repeat)e.target.click();
 }
});
function decorateSchematicMaps(){
 for(const img of app.querySelectorAll('.enc-entry-art img,.bdh-detail-hero img')){
  if(img.dataset.artZoom||img.closest('a,button'))continue;
  img.dataset.artZoom='detail';img.tabIndex=0;img.setAttribute('role','button');
  img.setAttribute('aria-label','Zvětšit obrázek – '+(app.querySelector('h1')?.textContent||'ilustrace'));
 }
 for(const wrap of app.querySelectorAll(schematicMapSelector)){
 if(wrap.nextElementSibling?.hasAttribute('data-enlarge-schematic'))continue;
 const btn=document.createElement('button');btn.type='button';btn.className='btn ghost schematic-zoom';btn.dataset.enlargeSchematic='';btn.textContent='⛶ Zvětšit mapu';btn.onclick=()=>enlargedSchematicMap(wrap);wrap.after(btn);
 }
}
const schematicObserver=new MutationObserver(decorateSchematicMaps);schematicObserver.observe(app,{childList:true,subtree:true});decorateSchematicMaps();
function enlargedMapItem(target){
 const wrap=target.closest('.royal-map-interactive')||target.parentElement;
 const points=[...wrap.querySelectorAll('[data-viewer-map-title][data-viewer-map-text]')]
  .filter(btn=>!btn.hidden&&!btn.hasAttribute('data-schematic-pin')&&btn.style.left.endsWith('%')&&btn.style.top.endsWith('%'))
  .map(btn=>({x:parseFloat(btn.style.left),y:parseFloat(btn.style.top),title:btn.dataset.viewerMapTitle,text:btn.dataset.viewerMapText}));
 return {src:target.currentSrc||target.src,alt:target.alt||'Orientační biblická mapa',title:target.dataset.mapViewerTitle||'Mapa příběhu',text:points.length?'Klepni na hvězdičky a objev podrobnosti.':'',points,map:true,route:target.dataset.mapRoute};
}
function chapterGallery(target){
 const id=readingStoryId(),n=readingTabs().length;if(!id||!n)return [];
 const chapters={abram:()=>typeof abramContent==='undefined'?[]:abramContent.chapters,babel:()=>typeof babelContent==='undefined'?[]:babelContent.chapters,'adamovi-potomci':()=>typeof adamContent==='undefined'?[]:adamContent.chapters,kain:()=>typeof kainContent==='undefined'?[]:kainContent.chapters,noe:()=>typeof noeContent==='undefined'?[]:noeContent.chapters,daniel:()=>typeof danielContent==='undefined'?[]:danielContent.chapters,pavel:()=>typeof pavelContent==='undefined'?[]:pavelContent.chapters,'ebed-melech':()=>typeof ebedContent==='undefined'?[]:ebedContent.chapters,creation:()=>creationChapters,eden:()=>edenStoryChapters,fall:()=>fallData.chapters,ladder:()=>ladderData.chapters,jabbok:()=>jabbokData.chapters,reunion:()=>reunionData.chapters,rachel:()=>rachelData.chapters,wedding:()=>weddingData.chapters,family:()=>familyData.chapters,flight:()=>flightData.chapters,elisa:()=>elishaAdventure.chapters,malomocni:()=>maloChapters,sekera:()=>sekeraChapters,ehud:()=>ehudChapters,eutychos:()=>eutychChapters,josias:()=>royalData.josias.chapters,mefiboset:()=>royalData.mefiboset.chapters};
 const list=chapters[id]?.()||[];
 const prefix={'adamovi-potomci':'adam','ebed-melech':'ebed',malomocni:'malo',eutychos:'eutych',josias:'royal-josias',mefiboset:'royal-mefiboset'}[id]||id;
 return Array.from({length:n},(_,i)=>{
 const c=list[i],scene=id==='elisa'?elishaScenes[i]:null;
 const raw=id==='eden'?edenChapterPoints[i]:scene?scene.points:c?.points;
 const points=(raw||[]).map((p,j)=>Array.isArray(p)?{x:j?78:18,y:78,title:p[0],text:p[1]}:{...p});
 const filename=scene?.src||(id==='eden'?'assets/'+edenChapterArtwork[i]:'assets/'+prefix+'-chapter-'+(i+1)+'.webp');
 return {src:new URL(filename,location.href).href,alt:scene?.alt||c?.title||'Ilustrace kapitoly '+(i+1),title:(i+1)+'. kapitola',text:c?.title||'',chapter:true,points};
 });
}
document.addEventListener('click',e=>{
 const target=e.target;if(!(target instanceof Element))return;
 if(target.closest('[data-mark-story-read]')){markAdventure(readingStoryId(),'read');app.querySelector('[data-adventure-progress]')?.remove();decorateAdventure();return;}
 const mark=target.closest('[data-mark-comic-read]');if(mark){markAdventure(mark.dataset.markComicRead,'comic');mark.textContent='✅ Komiks prohlédnut';return;}
 if(target.closest('[data-comic-viewer]')){openImageViewer(comicImages());return;}
 const zoomArt=target.closest('[data-art-zoom]');
 if(zoomArt){
  const img=zoomArt.querySelector('img')||zoomArt;
  const src=zoomArt.dataset.src||img.currentSrc||img.src;
  if(!src)return;
  e.preventDefault();e.stopImmediatePropagation();
  const statue=zoomArt.dataset.artZoom==='statue';
  const title=statue?'Daniel 2 · Králův sen':app.querySelector('h1')?.textContent||'Ilustrace';
  const item={src,title,alt:img.alt||title};
  if(statue){
   item.points=danielSymbols.map(([name,y,x,ref,words,realm,beast,vision,ref7],i)=>({
    x,y,title:name,label:String(i+1),text:words+' '+beast+' (Daniel 7). '+vision+' Adventistický výklad souvislosti: '+realm+'.',
    passages:[ref,ref7].map(r=>[r,'Daniel '+r.slice(4).replace('.',',')])
   }));
  }
  openImageViewer([item]);return;
 }
 const bookMapTarget=target.closest('.illustrated-journey-map,.leviticus-scene img')&&!target.closest('button,a');
 if(current.page==='book-detail'&&(bookMapTarget||target.closest('[data-book-map-enlarge]'))){
  const map=atlasEntries().find(m=>m.kind==='book'&&m.index===Number(current.id));
  if(map){e.preventDefault();e.stopImmediatePropagation();openImageViewer([atlasBookMapItem(map)]);return;}
 }
 if(current.page==='atlas-map'&&(target.closest('img.royal-history-map')||bookMapTarget||target.closest('[data-atlas-enlarge]'))){e.preventDefault();e.stopImmediatePropagation();openAtlasGallery(current.id);return;}
 const schematic=target.closest(schematicMapSelector);if(schematic&&!target.closest('button')){e.preventDefault();e.stopImmediatePropagation();enlargedSchematicMap(schematic);return;}
 if(target.matches('img.scene-img,img.royal-history-map,img.story-map,img.comic-long-image,.malo-comic-panel img,.royal-comic-frame img')){if(!target.naturalWidth)return;if(target.matches('img.royal-history-map,img.story-map')){e.preventDefault();e.stopImmediatePropagation();openImageViewer([enlargedMapItem(target)]);return;}const chapters=target.matches('img.scene-img')?chapterGallery(target):[];const images=chapters.length?chapters:comicImages();e.preventDefault();e.stopImmediatePropagation();openImageViewer(images.length?images:[{src:target.currentSrc||target.src,alt:target.alt}],chapters.length?readingChapterIndex():images.findIndex(x=>x.src===(target.currentSrc||target.src))); }
},true);

const bannerObserver=new MutationObserver(applyStoryBanner);
bannerObserver.observe(app,{childList:true,subtree:true});
if(current.page==='story'&&current.id==='flight')applyStoryBanner();

window.addEventListener('popstate',event=>{
  if(viewerPointOpen||viewerPointClosing){hideViewerPoint(true);return;}
  if(event.state?.imageViewerPoint){history.replaceState({...screenSnapshot(),imageViewer:true},'',location.href);return;}
  if(imageDialogHistory||imageDialogClosing){if(imageDialog){const d=imageDialog;imageDialog=null;d.close();d.remove();}imageDialogHistory=false;imageDialogClosing=false;return;}
  if(event.state?.imageViewer){history.replaceState(screenSnapshot(),'',location.href);return;}
  if(detailHistory||detailClosing){clearStoryDetails();activeDetail=null;detailHistory=false;detailClosing=false;return;}
  if(event.state?.storyDetail){history.replaceState(screenSnapshot(),'',location.href);return;}
  const nativeRoute=event.state?.app===APP_ROUTE?event.state:null;
  if(nativeRoute?.exitBoundary){
    if(allowAppExit){history.back();return;}
    // Nikdy nevytvářej druhé okno: při opakovaném stisknutí Zpět
    // se obnoví jen ochranná položka historie.
    history.pushState({...homeRoute,exitBoundary:false},'',routeUrl(homeRoute));
    restoreScreen(homeRoute);
    showExitDialog();
    return;
  }
  if(!nativeRoute){
    // Některé mobilní prohlížeče při navigaci vracejí stav bez značky aplikace.
    // Obnovíme známý krok a nenecháme uživatele skončit na prázdné stránce.
    const route=routeFromHash();
    if(route&&route.page!=='home'){
      history.replaceState({...route,app:APP_ROUTE,depth:Math.max(1,routeDepth)},'',routeUrl(route));
      restoreScreen({...route,depth:Math.max(1,routeDepth)});
    }else{
      history.pushState({...homeRoute,exitBoundary:false},'',routeUrl(homeRoute));
      restoreScreen(homeRoute);
      if(!allowAppExit)showExitDialog();
    }
    return;
  }
  restoreScreen({...nativeRoute,depth:nativeRoute.depth||0});
});
// Hashchange je záloha pro prohlížeče, které vyvolají změnu fragmentu
// bez spolehlivého state objektu.
window.addEventListener('hashchange',()=>{
  if(history.state?.app!==APP_ROUTE){const route=routeFromHash();if(route)restoreScreen(route);}
});

if(!BIBLE_TRIAL_ONLY&&'serviceWorker' in navigator && (location.protocol==='https:'||location.hostname==='localhost'))navigator.serviceWorker.register('./sw.js').catch(()=>{});
