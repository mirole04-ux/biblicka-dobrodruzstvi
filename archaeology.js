'use strict';
// Illustration reconstructions, not photographs of excavated objects. Bible references
// describe connections, not claims that the pictured object belonged to a named person.
const bdArchRows=[
 ['lamp','Olejová lampička','Svícení olejem','Deset družiček čekalo na ženicha.','Matouš 25,1–13','MAT.25','Malá nádobka s knotem a olejem poskytovala světlo i bez elektřiny.','lampa',''],
 ['mill','Ruční mlýnek','Mletí zrna na mouku','Dvě ženy melou obilí.','Matouš 24,41','MAT.24','Zrno se rozdrtilo mezi kameny. Mouku si lidé připravovali vlastní prací.','',''],
 ['jug','Hliněný džbán','Přenášení a nalévání vody','Rebeka nabídla vodu Abrahamovu služebníkovi.','Genesis 24,15–20','GEN.24','Pálená hlína umožňovala vyrábět nádoby na vodu. Rebeka měla džbán při cestě ke studni.','',''],
 ['basket','Pletený košík','Přenášení potravin','Po nasycení zástupu zůstaly koše plné zbytků.','Jan 6,12–13','JHN.6','Košíky se pletly například z proutí či rákosu. Mohly sloužit k přenášení jídla i jiných věcí.','',''],
 ['waterskin','Kožený měch','Přenášení vody na cestách','Hagar dostala měch s vodou.','Genesis 21,14–19','GEN.21','Sešitá zvířecí kůže mohla uchovávat tekutiny. V suché krajině byla zásoba vody zvlášť důležitá.','',''],
 ['scroll','Svitek','Uchovávání psaného textu','Ježíš četl ze svitku proroka Izaiáše.','Lukáš 4,16–21','LUK.4','Dlouhý pás vhodného materiálu se svinoval. K četbě se postupně rozvíjel.','',''],
 ['brick','Pálená cihla','Stavění zdí','Lidé v Bábelu stavěli z cihel.','Genesis 11,3–4','GEN.11','Cihly získaly tvar z hlíny, která se vypálila. V příběhu Bábelu nahradily kameny.','cihla','babel'],
 ['axe','Sekera','Sekání dřeva','Vypůjčená železná část nástroje spadla do Jordánu.','2. Královská 6,1–7','2KI.6','Ostrá kovová část byla nasazena na dřevěnou násadu. Elíša pomohl při ztrátě nástroje.','sekera','sekera'],
 ['sickle','Srp','Sklízení obilí','Zákon dovoloval ručně trhat klasy na sousedově poli, ne použít srp.','Deuteronomium 23,26 (číslování se může lišit)','DEU.23','Zahnutým ostřím se řezala stébla obilí.','',''],
 ['plow','Dřevěný pluh','Rozrývání půdy před setím','Ježíš mluvil o člověku, který se při orání ohlíží zpět.','Lukáš 9,62','LUK.9','Jednoduchý pluh rozrušil povrch země, aby se dalo zasít.','',''],
 ['yoke','Jho','Spojení tažných zvířat','Ježíš použil jho jako obraz svého vedení a odpočinku.','Matouš 11,28–30','MAT.11','Jho pomáhalo spojit zvířata při práci, například když táhla pluh.','',''],
 ['spindle','Vřeteno','Předení vláken na přízi','Statečná žena pracuje s kuželem a vřetenem.','Přísloví 31,19','PRO.31','Otáčením vřetena se vlákna stáčela do nitě; ta pak mohla posloužit při tkaní.','',''],
 ['balance','Miskové váhy','Porovnávání hmotnosti','Přísloví odsuzují nepoctivé váhy.','Přísloví 11,1','PRO.11','Na jednu misku se položilo zboží a na druhou závaží. Rovnováha pomohla určit hmotnost.','',''],
 ['coins','Stříbrné mince','Placení za zboží','Žena pečlivě hledala ztracenou minci.','Lukáš 15,8–10','LUK.15','Mince se používaly v pozdějších biblických dobách. Starší příběhy často mluví o váženém stříbře.','',''],
 ['seal','Pečetidlo','Označování vlastnictví nebo potvrzení dokumentu','Juda dal Támar své pečetidlo jako zástavu.','Genesis 38,18','GEN.38','Pečetidla se vtiskovala do hlíny či jiného vhodného materiálu. Obrázek ukazuje jeden mezopotámský typ, nikoli Judovo skutečné pečetidlo.','',''],
 ['tablet','Hliněná tabulka','Zaznamenávání zpráv a údajů','Abakuk měl zapsat vidění na tabulky.','Abakuk 2,2','HAB.2','V Mezopotámii se znaky vtlačovaly do měkké hlíny. Abakukův text neurčuje, jaký materiál měl použít.','',''],
 ['needle','Jehla','Sešívání látky','Ježíš použil obraz velblouda a ucha jehly.','Matouš 19,24','MAT.19','Jehly s otvorem pro nit pomáhaly sešívat látku. Při práci se používaly různé materiály.','',''],
 ['flask','Nádobka na olej','Uchovávání oleje','Vdově v Sareptě za Elijáše nedošel olej.','1. Královská 17,12–16','1KI.17','Olej se uchovával v různých nádobách. Bible vypráví, že vdově zásoba oleje neubývala.','',''],
 ['staff','Pastýřská hůl','Opora při chůzi a vedení stáda','Žalm 23 přirovnává Boží péči k péči pastýře.','Žalm 23,4','PSA.23','Hůl byla praktickou pomůckou při putování a péči o stádo.','',''],
 ['sling','Prak','Vrhání kamenů','David se setkal s Goliášem.','1. Samuelova 17,40–50','1SA.17','Starověký prak míval dvě šňůry a část pro uložení kamene. Bible ho zmiňuje v Davidově příběhu.','',''],
 ['net','Rybářská síť','Chytání ryb','Ježíš povolal rybáře Petra a Ondřeje.','Matouš 4,18–20','MAT.4','Síť tvoří propojená vlákna. Rybáři používali různé typy sítí a některé zatěžovali kameny.','',''],
 ['anchor','Kotva','Udržování lodi na místě','Při Pavlově plavbě spustili z lodi kotvy.','Skutky 27,29','ACT.27','Kotvy bránily volnému unášení lodi. Obrázek je rekonstrukcí jednoho starověkého typu, ne Pavlovy kotvy.','','pavel'],
 ['oar','Veslo','Pohánění lodi lidskou silou','Jonášovi spolucestující se pokoušeli doveslovat ke břehu.','Jonáš 1,13','JON.1','Plochá část vesla tlačí vodu a pomáhá pohybovat lodí.','',''],
 ['sandals','Kožené sandály','Ochrana chodidel','Mojžíš si měl u hořícího keře zout obuv.','Exodus 3,5','EXO.3','Jednoduchou podrážku držely na noze řemínky. Tvar obuvi se v různých dobách lišil.','',''],
 ['lyre','Lyra','Hraní hudby na struny','David hrál Saulovi.','1. Samuelova 16,23','1SA.16','Struny se rozechvívaly prsty. Přesná podoba Davidova nástroje není známa; překlady jej označují různě.','',''],
 ['shofar','Beraní roh – šofar','Troubení a svolávání','U Jericha zazněly rohy.','Jozue 6,4–5','JOS.6','Dutý zvířecí roh sloužil jako dechový nástroj a signál.','',''],
 ['cymbals','Činely','Vytváření kovového rytmu','Žalm 150 vybízí k chvále i pomocí činelů.','Žalm 150,5','PSA.150','Dva kovové nástroje vydávají rytmický zvuk při vzájemném dotyku.','',''],
 ['drum','Rámový bubínek','Hraní rytmu','Mirjam slavila vysvobození Izraele s bubínkem.','Exodus 15,20–21','EXO.15','Na dřevěném rámu byla napnutá kůže, která při poklepu vydávala zvuk.','',''],
 ['tablets','Kamenné desky','Uchovávání trvalého zápisu','Mojžíš dostal na hoře desky svědectví.','Exodus 31,18','EXO.31','Do kamene bylo možné vytesat znaky. Bible popisuje desky, ne jejich přesný tvar.','',''],
 ['altar','Kamenný oltář','Přinášení obětí','Noe po potopě postavil oltář.','Genesis 8,20','GEN.8','Oltáře se v biblických příbězích používaly při bohoslužbě. Přesná podoba Noemova oltáře není známá.','','noe']
];
const bdArchItems=bdArchRows.map(([id,name,use,event,ref,chapter,detail,existing,story])=>({id,name,use,event,ref,chapter,detail,enc:existing||'arch-'+id,story,art:'archaeology-'+id+'.webp'}));
// Share the same artwork and teaching material with the encyclopedia.
for(const a of bdArchItems){
 const e=encyclopediaEntries.find(x=>x.id===a.enc);
 if(e){e.art=a.art;continue;}
 encyclopediaEntries.push({id:a.enc,category:'objects',name:a.name,aliases:a.use,short:a.detail,detail:a.event+' '+a.detail,ref:a.ref,chapter:a.chapter,art:a.art,stories:a.story?[a.story]:[],atlas:[],related:[]});
}
const bdArchLevels={easy:['🌱 Poznej předmět','Co je na obrázku?','name',3],medium:['🔍 K čemu sloužil?','K čemu se tento předmět používal?','use',4],hard:['📜 Biblická souvislost','Která biblická situace souvisí s tímto předmětem?','event',4]};
let bdArchRound=null;
let bdArchView='home';
function bdArchShuffle(xs){const a=xs.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function bdArchFound(a){return Number(state.starAwards?.['archaeology:'+a.id]||0)>0;}
function bdArchStart(level){if(!Object.hasOwn(bdArchLevels,level))return;const [,prompt,key,n]=bdArchLevels[level];const selected=bdArchShuffle([...bdArchShuffle(bdArchItems.filter(a=>!bdArchFound(a))),...bdArchShuffle(bdArchItems.filter(bdArchFound))].slice(0,10));bdArchRound={level,index:0,score:0,earned:0,choice:null,questions:selected.map(a=>({a,prompt,correct:a[key],options:bdArchShuffle([a[key],...bdArchShuffle(bdArchItems.filter(x=>x.id!==a.id&&x[key]!==a[key]&&!([['jug','flask'],['tablet','tablets']].some(pair=>pair.includes(a.id)&&pair.includes(x.id))))).map(x=>x[key]).filter((v,i,arr)=>arr.indexOf(v)===i).slice(0,n-1)])}))};bdArchView='game';renderArchaeology();}
function bdArchAnswer(index){const r=bdArchRound;if(bdArchView!=='game'||!r||r.choice!==null||!r.questions[r.index]||!Number.isInteger(index))return;const q=r.questions[r.index];if(!q.options[index])return;r.choice=index;if(q.options[index]===q.correct){r.score++;r.earned+=grantStars('archaeology:'+q.a.id,1);}renderArchaeology();}
function bdArchNext(){const r=bdArchRound;if(bdArchView!=='game'||!r||r.choice===null)return;r.index++;r.choice=null;if(r.index>=r.questions.length){state.playBest??={};const k='archaeology-'+r.level;state.playBest[k]=Math.max(Number(state.playBest[k]||0),r.score);save();bdArchView='finish';}renderArchaeology();}
function bdArchLinks(a){const story=a.story&&stories.find(s=>s.id===a.story);return '<div class="arch-links"><button class="btn alt" data-page="encyclopedia-entry" data-id="'+escapeHtml(a.enc)+'">📚 Encyklopedie</button>'+ (story?'<button class="btn alt" data-page="story" data-id="'+escapeHtml(story.id)+'">📖 Příběh</button>':'')+'<a class="btn alt" href="'+encBibleUrl(a.chapter)+'" target="_blank" rel="noopener noreferrer">Bible: '+escapeHtml(a.ref)+' ↗</a></div>';}
function renderArchaeology(){
 const total=bdArchItems.filter(bdArchFound).length;
 let html='';
 if(bdArchView==='home'){
 html='<img class="arch-banner" src="assets/planned-game-archaeologist.webp" alt=""><h1>🏺 Biblický archeolog</h1><p>Prozkoumej předměty z biblické doby a vybuduj své muzeum.</p><div class="arch-levels">'+Object.entries(bdArchLevels).map(([k,v])=>'<button class="btn alt" data-arch-start="'+k+'"><strong>'+v[0]+'</strong><small>10 otázek · rekord '+(state.playBest?.['archaeology-'+k]??'–')+'/10</small></button>').join('')+'</div><button class="btn arch-museum-btn" data-arch-view="museum">🏛️ Moje muzeum · '+total+'/30</button>';
 }else if(bdArchView==='museum'){
 html='<h1>🏛️ Moje muzeum</h1><p>Objeveno '+total+' z 30 předmětů</p><div class="arch-grid">'+bdArchItems.map(a=>bdArchFound(a)?'<button class="arch-artifact" data-arch-artifact="'+a.id+'"><img loading="lazy" src="assets/'+a.art+'" alt=""><strong>'+escapeHtml(a.name)+'</strong></button>':'<div class="arch-artifact arch-locked"><span>🔒</span><strong>Neobjeveno</strong></div>').join('')+'</div><button class="btn" data-arch-view="home">Hrát</button>';
 }else if(bdArchView==='artifact'&&bdArchRound?.artifact){
 const a=bdArchRound.artifact;html='<h1>'+escapeHtml(a.name)+'</h1><img class="arch-object" src="assets/'+a.art+'" alt="'+escapeHtml(a.name)+'"><p>'+escapeHtml(a.detail)+'</p><p>'+escapeHtml(a.event)+'</p>'+bdArchLinks(a)+'<button class="btn" data-arch-view="museum">Zpět do muzea</button>';
 }else if(bdArchView==='finish'&&bdArchRound){
 const r=bdArchRound;html='<h1>🎉 Výprava dokončena!</h1><p class="arch-score">'+r.score+' / '+r.questions.length+'</p><p>⭐ Nové hvězdičky: '+r.earned+' · Muzeum: '+total+'/30</p><button class="btn" data-arch-start="'+r.level+'">Hrát znovu</button> <button class="btn alt" data-arch-view="museum">Moje muzeum</button> <button class="btn alt" data-arch-view="home">Změnit obtížnost</button>';
 }else if(bdArchRound?.questions?.[bdArchRound.index]){
 const r=bdArchRound,q=r.questions[r.index],answered=r.choice!==null,ok=answered&&q.options[r.choice]===q.correct;
 html='<div class="arch-status"><span>Otázka '+(r.index+1)+' / '+r.questions.length+'</span><span>⭐ '+r.score+'</span></div><div class="progress"><span style="width:'+(100*(r.index+(answered?1:0))/r.questions.length)+'%"></span></div><img class="arch-object" src="assets/'+q.a.art+'" alt="'+(answered?escapeHtml(q.a.name):'Ilustrace neznámého předmětu')+'"><h2>'+q.prompt+'</h2><button class="read-chip" data-arch-read>🔊 Přečíst</button><div class="arch-answers">'+q.options.map((o,i)=>'<button class="answer '+(answered?(o===q.correct?'arch-correct':i===r.choice?'arch-wrong':''):'')+'" data-arch-answer="'+i+'" '+(answered?'disabled':'')+'>'+escapeHtml(o)+'</button>').join('')+'</div>'+(answered?'<div class="arch-feedback" role="status"><h3>'+(ok?'⭐ Správně!':'Příště to zvládneš!')+' – '+escapeHtml(q.a.name)+'</h3><p>'+escapeHtml(q.a.detail)+'</p><p>'+escapeHtml(q.a.event)+'</p>'+bdArchLinks(q.a)+'</div><button class="btn arch-next" data-arch-next>'+(r.index===9?'Výsledek':'Další předmět')+' →</button>':'');
 }else{bdArchView='home';return renderArchaeology();}
 app.innerHTML='<section class="paper arch-page"><button class="btn ghost" data-page="play-hub">← Herna</button>'+html+'<p class="arch-note">Ilustrace jsou názorné rekonstrukce, nikoli fotografie skutečných nálezů.</p></section>';
}
function bdArchClick(e){const b=e.target.closest('[data-arch-start],[data-arch-view],[data-arch-artifact],[data-arch-answer],[data-arch-next],[data-arch-read]');if(!b||b.disabled)return false;const d=b.dataset;
 if(d.archStart)bdArchStart(d.archStart);
 else if(d.archView){bdArchView=d.archView;renderArchaeology();}
 else if(d.archArtifact){const a=bdArchItems.find(x=>x.id===d.archArtifact);if(a&&bdArchFound(a)){bdArchRound={artifact:a};bdArchView='artifact';renderArchaeology();}}
 else if(d.archAnswer!==undefined)bdArchAnswer(Number(d.archAnswer));
 else if(d.archNext!==undefined)bdArchNext();
 else if(d.archRead!==undefined){const q=bdArchRound?.questions?.[bdArchRound.index];if(q)speakCzech(q.prompt+'. '+q.options.join('. '),b);}
 return true;
}
