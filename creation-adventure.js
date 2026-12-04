'use strict';
let creationChapter=0;
const creationChapters=[
 {title:'První den – světlo uprostřed temnoty',paragraphs:[
  'Na samém začátku Bůh stvořil nebe a zemi. Země byla pustá a prázdná, nad hlubinou byla tma a nad vodami se vznášel Boží Duch.',
  'Pak zaznělo Boží slovo: „Budiž světlo.“ A světlo opravdu zazářilo. Bible neříká, že šlo hned o slunce, měsíc a hvězdy – ty jsou zmíněné až čtvrtý den. První den zdůrazňuje, že světlo přichází z Božího rozhodnutí a moci.',
  'Bůh viděl, že světlo je dobré. Oddělil světlo od tmy a dal tak vzniknout rytmu dne a noci. Nebyl to chaos bez řádu – začal vznikat uspořádaný svět.',
  'Večer a ráno – to byl první den. Příběh začíná nádhernou zprávou: tam, kde byla temnota, může Boží slovo přinést světlo.'
 ],points:[
  {x:25,y:26,title:'Tma nad hlubinou',text:'Genesis 1,2 popisuje pustotu, vodní hlubinu a tmu. Obrázek je umělecké ztvárnění, ne přesná fotografie začátku světa.'},
  {x:74,y:22,title:'„Budiž světlo“',text:'První den vzniká světlo a oddělení světla od tmy (Gn 1,3–5). Slunce, měsíc a hvězdy přicházejí až čtvrtý den.'}
 ]},
 {title:'Druhý den – obloha mezi vodami',paragraphs:[
  'Druhý den Bůh oddělil vody od vod a mezi nimi utvořil oblohu. Biblický text používá obraz „klenby“ nebo „prostranství“ – jde o způsob, jak starověký text popisuje nebe nad zemí.',
  'Pod oblohou zůstaly vody dole a nad ní se objevuje prostor nebes. Není to hodina fyziky ani učebnice meteorologie. Je to vyprávění, které ukazuje, že Bůh dává světu řád.',
  'Když se dnes podíváme vzhůru, vidíme modré nebe, mraky a déšť. Biblický příběh pomocí jednoduchých obrazů vysvětluje, že i tohle všechno patří do Božího dobrého plánu.',
  'Večer a ráno – den druhý. Tam, kde byl zmatek, vzniká další kus krásného pořádku.'
 ],points:[
  {x:52,y:32,title:'Obloha',text:'„Klenba“ nebo „obloha“ v Gn 1,6–8 vyjadřuje prostor mezi vodami dole a vodami nahoře.'},
  {x:70,y:72,title:'Moře dole',text:'Dole zůstávají vody země. Příběh krok za krokem ukazuje, jak Bůh svět uspořádává.'}
 ]},
 {title:'Třetí den – souš, moře a zelený svět',paragraphs:[
  'Třetí den Bůh shromáždil vody na jedno místo, aby se ukázala souš. Moře dostalo své hranice a země svůj pevný tvar.',
  'Tím ale den neskončil. Bůh pak řekl, aby země vydala rostliny: trávu, byliny a stromy nesoucí ovoce. Najednou se pustý svět zazelenal a rozkvetl.',
  'Příběh si všímá také semen. To je zajímavé – rostliny nejsou jen hezkou dekorací. Dostaly v sobě možnost dalšího života a růstu.',
  'Večer a ráno – den třetí. Bůh netvoří jen „něco“, ale svět plný krásy, potravy a budoucnosti.'
 ],points:[
  {x:22,y:58,title:'Moře a pobřeží',text:'Genesis 1,9–10 popisuje shromáždění vod a objevení souše. Proto na obrázku vidíš pobřeží a pevninu.'},
  {x:82,y:68,title:'Rostliny a stromy',text:'Téhož dne země vydává trávu, byliny a ovocné stromy se semeny (Gn 1,11–13).'}
 ]},
 {title:'Čtvrtý den – slunce, měsíc a hvězdy',paragraphs:[
  'Čtvrtý den Bůh ustanovil světla na nebeské klenbě, aby oddělovala den od noci a sloužila jako znamení časů, dnů a let.',
  'Bible mluví o větším světle pro den a menším světle pro noc. To ukazuje na slunce a měsíc. Přidává i hvězdy – stručně, ale velkolepě.',
  'Pro starověkého člověka byla nebeská tělesa důležitá kvůli času, orientaci i ročním obdobím. Biblický text zároveň připomíná, že sama nejsou bohy. Patří Bohu, který je stvořil.',
  'Večer a ráno – den čtvrtý. Obloha se rozsvítila a čas dostal svůj jasný rytmus.'
 ],points:[
  {x:77,y:28,title:'Slunce',text:'Větší světlo vládne dni (Gn 1,16). Na obrázku symbolizuje světlo dne a pravidelný rytmus času.'},
  {x:20,y:24,title:'Měsíc a hvězdy',text:'Menší světlo vládne noci a s ním i hvězdy (Gn 1,16). Jsou součástí Božího stvoření, ne samostatné božstvo.'}
 ]},
 {title:'Pátý den – ptáci a mořští tvorové',paragraphs:[
  'Pátého dne se svět začal hemžit životem. Bůh naplnil vody množstvím tvorů a nebe ptáky. Od drobných rybek až po veliké mořské živočichy – všechno dostalo svůj prostor.',
  'Příběh výslovně zmiňuje i „velké mořské tvory“. To je důležité, protože i to, co člověku připadá obrovské nebo tajemné, je stále v Božích rukou.',
  'Bůh těmto tvorům požehnal a řekl, aby se množili. Stvoření není mrtvý obraz. Je živé, pohyblivé a plné radosti.',
  'Večer a ráno – den pátý. Moře zpívá životem a obloha se rozzářila křídly.'
 ],points:[
  {x:42,y:42,title:'Velcí tvorové moře',text:'Genesis 1,21 mluví o velkých mořských tvorech. Obrázek ukazuje velryby jako symbol bohatství života v moři.'},
  {x:61,y:18,title:'Ptáci na nebi',text:'Tentýž den Bůh stvořil i ptáky, kteří létají nad zemí po nebeské klenbě (Gn 1,20–23).'}
 ]},
 {title:'Šestý den – zvířata země a člověk',paragraphs:[
  'Šestý den Bůh stvořil suchozemská zvířata: domácí zvířata, divokou zvěř i drobné živočichy. Země byla najednou plná života každého druhu.',
  'Šestý den Bůh stvořil také člověka – muže a ženu – ke svému obrazu. Genesis 1 nám tento důležitý okamžik shrnuje. Neříká tím, jak Bůh vypadá, ale připomíná zvláštní důstojnost a odpovědnost lidí. Jak vznikl Adam, jak poznával zahradu a jak dostal za společnici Evu, se podrobněji dozvíme v následujícím příběhu Zahrada Eden (Genesis 2). Je to návrat ke stejnému šestému dni, ne událost až po sedmém dni.',
  'Člověk dostal úkol starat se o svět, ne ho bezmyšlenkovitě ničit. V rajské zahradě vidíme vztah, důvěru a péči. Adam a Eva dostali místo, kde mohli žít s Bohem a z Boží dobroty přijímat.',
  'Večer a ráno – den šestý. Bůh se podíval na všechno, co učinil, a bylo to velmi dobré.'
 ],points:[
  {x:49,y:55,title:'Adam a Eva',text:'Genesis 1,27 shrnuje stvoření člověka jako muže a ženy. Obrázek je dětské výtvarné ztvárnění.'},
  {x:79,y:52,title:'Péče o svět',text:'Lidé dostávají odpovědnost pečovat o zemi. V příběhu jde o správcovství, ne o bezohledné panování.'}
 ]},
 {title:'Sedmý den – den odpočinku a požehnání',paragraphs:[
  'Sedmého dne Bůh dokončil své dílo a odpočinul od všeho, co učinil. To neznamená, že by byl unavený jako člověk po těžké práci. Jde o obraz dovršeného díla a radosti z něho.',
  'Bůh sedmý den požehnal a posvětil. Tím se z něj stává zvláštní den – den pokoje, zastavení a připomenutí, že život není jen výkon a spěch.',
  'Na závěr týdne tedy nestojí další práce, ale odpočinek. To je velmi krásné: příběh světa vrcholí pokojem v Boží přítomnosti.',
  'Tak končí velké vyprávění o stvoření nebe a země v sedmi dnech. Učí nás obdivu, vděčnosti i úctě k životu.'
 ],points:[
  {x:54,y:74,title:'Pokoj stvoření',text:'Sedmý den je v Gn 2,1–3 spojen s odpočinkem, požehnáním a posvěcením. Obrázek zdůrazňuje pokoj a harmonii.'},
  {x:24,y:66,title:'Odpočinek není lenost',text:'Biblický „odpočinek“ znamená dokončení díla, radost a zvláštní čas s Bohem – ne nicnedělání bez smyslu.'}
 ]}
];

const creationComic=[
 ['Den 1','Bůh řekl: „Budiž světlo!“ A tma ustoupila světlu.','Budiž světlo!'],
 ['Den 2','Bůh oddělil vody a vytvořil oblohu mezi nimi.','Ať je obloha mezi vodami.'],
 ['Den 3','Ukázala se souš, moře dostalo své místo a země se zazelenala.','Ať země vydá rostliny.'],
 ['Den 4','Na obloze zazářilo slunce, měsíc i hvězdy.','Ať jsou světla na obloze.'],
 ['Den 5','Moře se zaplnilo tvory a nebe se rozezpívalo křídly.','Ať se vody hemží životem!'],
 ['Den 6','Bůh stvořil zvířata i člověka – muže a ženu.','Učiňme člověka k našemu obrazu.'],
 ['Den 7','Bůh své dílo dokončil a sedmý den požehnal.','Tento den je požehnaný a svatý.']
];

additionalStories.push({
 id:'creation',name:'Stvoření nebe a země',topic:'pocatky',image:'assets/creation-cover.webp',emoji:'🌍',ref:'Genesis 1,1–2,3',
 text:creationChapters.flatMap(c=>c.paragraphs),
 background:[
  ['První stránky Bible','Příběh stvoření je v Genesis 1,1–2,3. Ukazuje, že svět není náhoda, ale dobré a uspořádané Boží dílo.'],
  ['Sedm dní','Text je vystavěn v rytmu dnů. Opakuje se věta „Večer a ráno“ a stále znovu zaznívá, že Boží stvoření je dobré.'],
  ['Jak text číst?','Nejde o moderní vědeckou učebnici, ale o biblické vyprávění s teologickým poselstvím. Učí, kdo svět stvořil a jaký má život hodnotu.']
 ],
 reflection:[
  'Za co z Božího stvoření jsi dnes nejvíc vděčný nebo vděčná?',
  'Jak můžeme pečovat o přírodu tak, aby bylo vidět, že si Božího stvoření vážíme?',
  'Proč je důležité mít v životě také čas odpočinku a zastavení?'
 ],
 verse:{ref:'Genesis 1,31',text:'Bůh viděl všechno, co učinil, a hle, bylo to velmi dobré.',note:'Krátký verš shrnující závěr šestého dne.'},
 questions:[
  {q:'Co Bůh stvořil první den?',a:['Slunce, měsíc a hvězdy','Světlo a oddělení světla od tmy','Adam a Evu'],correct:1,why:'První den zaznělo „Budiž světlo“ a Bůh oddělil světlo od tmy (Gn 1,3–5).'},
  {q:'Co Bůh utvořil druhý den?',a:['Oblohu mezi vodami','Zvířata na zemi','Suchou souš'],correct:0,why:'Druhý den Bůh oddělil vody a utvořil oblohu (Gn 1,6–8).'},
  {q:'Co se stalo třetí den?',a:['Vznikla souš a rostliny','Vznikli ptáci a ryby','Bůh odpočíval'],correct:0,why:'Třetí den se ukázala souš a země vydala rostliny (Gn 1,9–13).'},
  {q:'Který den Bůh ustanovil slunce, měsíc a hvězdy?',a:['Druhý den','Čtvrtý den','Sedmý den'],correct:1,why:'Slunce, měsíc a hvězdy jsou zmíněny čtvrtý den (Gn 1,14–19).'},
  {q:'Co Bůh stvořil pátý den?',a:['Ryby a ptáky','Stromy a květiny','Člověka'],correct:0,why:'Pátý den stvořil mořské tvory a ptáky (Gn 1,20–23).'},
  {q:'Kdo byl stvořen šestý den?',a:['Jen divoká zvířata','Zvířata země a člověk','Jen Adam'],correct:1,why:'Šestý den Bůh stvořil zvířata země a nakonec člověka – muže a ženu (Gn 1,24–31).'},
  {q:'Co udělal Bůh sedmého dne?',a:['Znovu začal tvořit světlo','Požehnal den odpočinku','Stvořil moře'],correct:1,why:'Sedmý den Bůh odpočinul, požehnal jej a posvětil (Gn 2,1–3).'},
  {q:'Jak Bůh hodnotil své stvoření po šestém dni?',a:['Bylo to velmi dobré','Bylo to málo','Ještě to nebylo hotové'],correct:0,why:'Bible říká: „Hle, bylo to velmi dobré“ (Gn 1,31).'}
 ]
});

function renderCreation(){
 const st=stories.find(s=>s.id==='creation');
 const c=creationChapters[creationChapter];
 const done=state.completed?.creation!==undefined;
 app.innerHTML=`<button class="back" data-page="topic" data-id="pocatky">← Zpět k příběhům</button>
 <div class="adventure-banner creation-banner"><span class="eyebrow">STARÝ ZÁKON · POČÁTKY</span><h1>Stvoření nebe a země</h1><p>Sedm dní, sedm zastavení, jeden úžasný začátek</p><span class="banner-ref">Genesis 1,1–2,3</span></div>
 <div class="tools comic-entry"><button class="btn comic-entry-button" data-page="creation-comic">📖 Otevřít komiks →</button></div>
 <div class="chapter-tabs">${creationChapters.map((x,i)=>`<button class="chapter-tab ${i===creationChapter?'active':''}" data-creation-chapter="${i}">${i+1}. den</button>`).join('')}</div>
 <article class="paper long-read"><div class="reading-heading"><span class="pill">Kapitola ${creationChapter+1} ze 7</span><h2>${escapeHtml(c.title)}</h2></div>
 <figure class="scene-card creation-scene"><div class="scene-image-wrap"><img class="scene-img" src="assets/creation-chapter-${creationChapter+1}.webp" alt="Ilustrace: ${escapeHtml(c.title)}">${c.points.map((p,i)=>`<button type="button" class="scene-hotspot" data-creation-point="${i}" style="left:${p.x}%;top:${p.y}%" aria-label="Vysvětlivka: ${escapeHtml(p.title)}">✦</button>`).join('')}<aside class="scene-popover" id="creation-tip" hidden></aside></div><figcaption>Klepni na hvězdičky a objev vysvětlení.</figcaption></figure>
 <div class="tools"><button class="btn ghost" data-creation-read>🔊 Přečíst kapitolu</button><button class="btn ghost" data-creation-stop>⏹ Zastavit</button></div>
 <div class="story-text">${c.paragraphs.map(p=>`<p>${escapeHtml(p)}</p>`).join('')}</div>
 <div class="chapter-controls"><button class="btn alt" data-creation-chapter="${creationChapter-1}" ${creationChapter===0?'disabled':''}>← Předchozí</button><button class="btn" data-creation-chapter="${creationChapter+1}" ${creationChapter===creationChapters.length-1?'disabled':''}>Další den →</button></div>
 </article>
 <section class="detail-box readable-block"><div class="readable-head"><h2>🧭 Přehled sedmi dnů</h2>${readerButton()}</div><div class="readable-content"><ol class="creation-timeline">${creationChapters.map((x,i)=>`<li><strong>${i+1}. den:</strong> ${escapeHtml(x.title.replace(/^.*? – /,''))}</li>`).join('')}</ol></div></section>
 <section class="detail-box readable-block"><div class="readable-head"><h2>🏺 K příběhu</h2>${readerButton()}</div><div class="readable-content"><div class="facts-grid">${st.background.map(([a,b])=>`<div><h3>${escapeHtml(a)}</h3><p>${escapeHtml(b)}</p></div>`).join('')}</div></div></section>
 <section class="detail-box readable-block"><div class="readable-head"><h2>❤️ Zamyšlení</h2>${readerButton()}</div><div class="readable-content"><ol>${st.reflection.map(x=>`<li>${escapeHtml(x)}</li>`).join('')}</ol></div></section>
 <section class="detail-box verse-box readable-block"><div class="readable-head"><h2>📜 Verš k zapamatování</h2>${readerButton()}</div><div class="readable-content"><p>„${escapeHtml(st.verse.text)}“</p><strong>${escapeHtml(st.verse.ref)}</strong><p>${escapeHtml(st.verse.note)}</p><p>${done?'✅ Verš je odemčený.':'🔒 Odemkne se po kvízu.'}</p></div></section>
 ${storyUnlockedGames('creation')}
 <section class="detail-box"><h2>🎯 Kvíz k příběhu</h2><p>8 otázek a po splnění se odemkne detektivka, časová osa a puzzle k tomuto dobrodružství.</p><button class="btn" data-page="quiz" data-id="creation">Spustit kvíz →</button></section>`;
 app.querySelectorAll('[data-creation-chapter]').forEach(b=>b.onclick=()=>{const i=Number(b.dataset.creationChapter);if(i<0||i>=creationChapters.length)return;stopSpeech();creationChapter=i;renderCreation();window.scrollTo(0,0)});
 app.querySelector('[data-creation-read]').onclick=e=>speakCzech(c.title+'. '+c.paragraphs.join(' '),e.currentTarget);
 app.querySelector('[data-creation-stop]').onclick=stopSpeech;
 app.querySelectorAll('[data-creation-point]').forEach(b=>b.onclick=e=>{e.stopPropagation();const p=c.points[Number(b.dataset.creationPoint)];const box=app.querySelector('#creation-tip');box.hidden=false;box.innerHTML=`<button type="button" class="scene-popover-close">×</button><strong>⭐ ${escapeHtml(p.title)}</strong><p>${escapeHtml(p.text)}</p>`;box.querySelector('button').onclick=()=>box.hidden=true;});
 app.querySelector('.scene-image-wrap').onclick=e=>{if(!e.target.closest('.scene-hotspot')&&!e.target.closest('#creation-tip'))app.querySelector('#creation-tip').hidden=true};
}

function renderCreationComic(){
 app.innerHTML=`<button class="back" data-page="story" data-id="creation">← Zpět ke stvoření</button><section class="comic-long-header"><h1>Stvoření nebe a země</h1><p>Komiks po sedmi dnech podle Genesis 1,1–2,3. Roluj dolů.</p></section><section class="malo-comic-feed creation-comic">${creationComic.map(([title,txt,bubble],i)=>`<article class="malo-comic-panel readable-block"><div class="malo-comic-lead"><div class="readable-head"><h3>${escapeHtml(title)}</h3>${readerButton()}</div><div class="readable-content"><p>${escapeHtml(txt)}</p></div></div><div class="creation-comic-frame ${i%2?'right':'left'}"><img src="assets/creation-chapter-${i+1}.webp" alt="Komiks ${i+1}: ${escapeHtml(title)}" loading="${i<2?'eager':'lazy'}" decoding="async"><div class="creation-comic-bubble">${escapeHtml(bubble)}</div></div></article>`).join('')}</section><div class="comic-long-footer"><button class="btn" data-page="quiz" data-id="creation">Vyzkoušet kvíz →</button><p class="muted">Texty v komiksových bublinách jsou krátké parafráze biblického děje pro děti.</p></div>`;
}
