'use strict';
// New self-contained educational games. Progress is local, as in the v0.15 prototype.
const detectiveCases=[
 {id:'elisha',title:'Kdo zachoval klid uprostřed obklíčení?',hints:['Nepřátelské vojsko obklíčilo město, kde jsem byl.','Můj služebník se velmi bál a já ho uklidňoval.','Prosil jsem Boha, aby služebník spatřil ohnivé koně a vozy.'],options:['Elíša','Mojžíš','Samuel','Jeremjáš'],correct:0,ref:'2Kr 6,8–23',story:'elisa',explanation:'Elíša prosil za svého služebníka a nakonec jednal s nepřáteli milosrdně.'},
 {id:'creation',title:'Který příběh popisuje sedm dnů začátku světa?',hints:['Jde o úplný začátek Bible.','Postupně se objevuje světlo, obloha, souš, rostliny, světla na nebi, zvířata a člověk.','Sedmý den Bůh požehnal a posvětil.'],options:['Stvoření nebe a země','Noemova archa','David a Goliáš','Josef v Egyptě'],correct:0,ref:'Gn 1,1–2,3',story:'creation',explanation:'Genesis 1,1–2,3 popisuje stvoření světa v sedmi dnech a den odpočinku.'},
 {id:'noah',title:'Kdo dostal neobvyklý stavitelský úkol?',hints:['Bůh mi svěřil úkol, kterému se ostatní možná podivovali.','Na cestu jsem vzal svou rodinu a také zvířata.','Postavil jsem archu před velikou potopou.'],options:['Noe','Abraham','Šalomoun','Gedeón'],correct:0,ref:'Gn 6–9',story:'noe',explanation:'Noe důvěřoval Božímu pokynu a připravil archu.'},
 {id:'daniel',title:'Kdo zůstal věrný navzdory zákazu?',hints:['Žil jsem daleko od své původní vlasti a sloužil králi.','Nevzdal jsem se svého zvyku modlit se.','Bůh mě zachránil mezi lvy.'],options:['Ezdráš','Daniel','Nehemjáš','Jób'],correct:1,ref:'Da 6',story:'daniel',explanation:'Daniel pokračoval v modlitbě i v těžkých okolnostech.'},
 {id:'pavel',title:'Kdo prožil bouři při cestě do Říma?',hints:['Hodně jsem cestoval a povzbuzoval křesťanské sbory.','Jel jsem lodí pod dohledem římských vojáků.','Při ztroskotání se všichni cestující zachránili.'],options:['Filip','Petr','Pavel','Lukáš'],correct:2,ref:'Sk 27',story:'pavel',explanation:'Pavel povzbuzoval ostatní i během bouře.'},
 {id:'rut',title:'Kdo neopustil svou tchyni?',hints:['Pocházela jsem z jiné země než Izrael.','Zůstala jsem s Noemi a odešla s ní do Betléma.','Sbírala jsem obilné klasy na Bóazově poli.'],options:['Ester','Rút','Debora','Mirjam'],correct:1,ref:'Rút 1–4',story:null,explanation:'Rút projevila Noemi věrnost a stala se součástí Davidova rodokmenu.'},
 {id:'eutychos',title:'Kdo usnul při dlouhém nočním kázání?',hints:['Naslouchal jsem apoštolovi v horní místnosti.','Seděl jsem u okna pozdě večer.','Usnul jsem při Pavlově řeči a spadl.'],options:['Eutychos','Timoteus','Barnabáš','Silas'],correct:0,ref:'Sk 20,7–12',story:'eutychos',explanation:'Eutychos se objeví v pozoruhodné události při Pavlově návštěvě v Troadě.'},
 {id:'samaria',title:'Kdo jako první objevil opuštěný tábor nepřátel?',hints:['Kvůli své nemoci jsme žili mimo město.','Večer jsme se vydali k nepřátelskému táboru.','Našli jsme jídlo, stany i poklady, protože vojsko uprchlo.'],options:['Čtyři malomocní','Gedeónovi vojáci','Davidovi poslové','Filistínští zvědové'],correct:0,ref:'2Kr 7',story:'malomocni',explanation:'Čtyři malomocní zjistili, že Bůh zahnal aramejské vojsko a v Samaří pak přišla záchrana.'},
 {id:'sekera',title:'Který zázrak se týkal ztraceného nástroje?',hints:['Pracoval jsem s dalšími učedníky u řeky.','Na práci jsem měl půjčenou věc.','Elíša způsobil, že se železná sekera vynořila z vody.'],options:['Plovoucí sekera','Zlatá truhla','Rozdělený Jordán','Rozbitý džbán'],correct:0,ref:'2Kr 6,1–7',story:'sekera',explanation:'Elíša pomohl učedníkovi, jehož vypůjčená sekera spadla do Jordánu.'},
 {id:'ehud',title:'Kdo byl neobvyklým zachráncem se silnou levou rukou?',hints:['Patřil jsem mezi soudce Izraele.','Přinesl jsem skrytý meč jako tajnou zbraň.','Bible si všímá, že jsem byl levák.'],options:['Ehúd','Samson','Jefta','Otniel'],correct:0,ref:'Sd 3,12–30',story:'ehud',explanation:'Ehúd překvapil moábského krále Eglóna a pomohl Izraeli získat svobodu.'}
];
let detectiveIndex=0,detectiveHints=1,detectiveGuess=null;
function detectiveAvailable(){return playScope==='all'?detectiveCases:detectiveCases.filter(c=>c.story&&state.completed?.[c.story]!==undefined);}
function beginExtraGame(mode){
 stopSpeech();
 if(mode==='detective'){detectiveIndex=0;detectiveHints=1;detectiveGuess=null;navigate('detective');}
 else if(mode==='memory'){setupMemory();navigate('memory');}
 else if(mode==='puzzle'){puzzleStoryMode=null;setupPuzzle();navigate('puzzle');}
 else if(mode==='maze'){resetMaze();navigate('maze');}
 else if(mode==='timeline'){setupTimeline();navigate('timeline');}
}
function renderDetective(){
 const available=detectiveAvailable();let c=available[detectiveIndex%Math.max(1,available.length)];
 if(!c){app.innerHTML=`<button class="back" data-page="play-hub">← Hry</button><section class="paper"><h1>🔐 Biblický detektiv</h1><p>Nejdřív dokonči některý příběh a kvíz, aby se odemkla jeho detektivka, nebo přepni na otevřenou Výzvu z celé Bible.</p><button class="btn" data-page="library">Vybrat příběh</button></section>`;return;}
 app.innerHTML=`<button class="back" data-page="play-hub">← Hry a výzvy</button><section class="paper detective-paper"><span class="eyebrow dark">BIBLICKÝ DETEKTIV · PŘÍPAD ${(detectiveIndex%available.length)+1} / ${available.length}</span><h1>🔎 ${escapeHtml(c.title)}</h1><p class="muted">Odhaluj indicie. Méně nápověd znamená větší výzvu, ale úspěch je důležitější než rychlost.</p><div class="clues">${c.hints.slice(0,detectiveHints).map((h,i)=>`<div class="clue readable-block"><div class="readable-head"><h3>Indicie ${i+1}</h3>${readerButton()}</div><div class="readable-content">${escapeHtml(h)}</div></div>`).join('')}</div>${detectiveHints<3&&!Number.isInteger(detectiveGuess)?'<button class="btn alt" data-det-hint>✨ Odhal další indicii</button>':''}<div class="detective-options">${c.options.map((t,i)=>`<button data-det-guess="${i}" ${Number.isInteger(detectiveGuess)?'disabled':''} class="${detectiveGuess===i?(i===c.correct?'correct':'incorrect'):''}">${escapeHtml(t)}</button>`).join('')}</div>${Number.isInteger(detectiveGuess)?`<div class="detail-box readable-block"><div class="readable-head"><h3>${detectiveGuess===c.correct?'✅ Správně!':'💡 Zkus to příště znovu'} </h3>${readerButton()}</div><div class="readable-content"><p>${escapeHtml(c.explanation)} (${escapeHtml(c.ref)})</p><p>${detectiveGuess===c.correct?'Za správné vyřešení s méně nápovědami získáš více hvězdiček (max. 8 ⭐).':'Nápovědy si můžeš příště projít znovu.'}</p></div></div><button class="btn" data-det-next>Další případ →</button>`:''}</section>`;
}
// Biblické pexeso: dvě identické ilustrace každé události.
// 5×5 má uprostřed jedno nehrací pole, protože počet karet musí být sudý.
const memoryPictures=[
 ['Noemova archa','Gn 6–9'],['Daniel mezi lvy','Da 6'],['Ohnivý vůz','2Kr 2'],['Rút na poli','Rút 2'],
 ['Josefův plášť','Gn 37'],['Mojžíš a Desatero','Ex 20'],['Jonáš a velká ryba','Jon 1–2'],['Davidova harfa','1S 16'],
 ['Královna Ester','Est 4'],['Gedeónova pochodeň','Sd 7'],['Mojžíš v košíku','Ex 2'],['Ježíš utišuje bouři','Mk 4'],
 ['Zacheus na stromě','Lk 19'],['Pavlova plavba','Sk 27'],['Dobrý pastýř','J 10'],['Hradby Jericha','Joz 6'],['Stvoření světa','Gn 1'],['Ježíš učí u jezera','Mt 5'],['Jákobův žebřík','Gn 28','ladder-chapter-3.webp']
];
const memorySizes=[[4,4],[4,5],[4,6],[5,5],[6,5],[6,6]];
let memoryTheme='all';
function memoryAvailable(){return [...memoryPictures.keys()].filter(i=>memoryTheme==='all'||(memoryPictures[i][3]||'Klasické motivy')===memoryTheme);}
function memoryThemeOptions(){if(!window.BD_EXPANDED_GAMES)return '';return '<label>Motivy <select id="memory-theme-select">'+['all',...new Set(memoryPictures.map(p=>p[3]||'Klasické motivy'))].map(t=>'<option value="'+escapeHtml(t)+'" '+(t===memoryTheme?'selected':'')+'>'+escapeHtml(t==='all'?'Všechny motivy':t)+' ('+(t==='all'?memoryPictures.length:memoryPictures.filter(p=>(p[3]||'Klasické motivy')===t).length)+')</option>').join('')+'</select></label>';}
let memoryPlayers=1,memorySize='4x4',memoryNames=Array.from({length:6},(_,i)=>`Hráč ${i+1}`),memoryConfigured=false;
let memoryDeck=[],memoryFlipped=[],memoryFound=[],memoryTurn=0,memoryScores=[],memoryBusy=false,memoryRound=0,memoryMix=0,memoryShuffleMessage='',memoryShuffleCountdown=0,memoryMatchedFlash=[];
function memoryDimensions(){const [a,b]=memorySize.split('x').map(Number);return window.innerWidth<700?[Math.max(a,b),Math.min(a,b)]:[a,b];}
function memoryPairsNeeded(){const [r,c]=memoryDimensions();return Math.floor(r*c/2);}
function memoryName(i){return escapeHtml(memoryNames[i]||`Hráč ${i+1}`);}
function setupMemory(players=memoryPlayers,size=memorySize){
 memoryPlayers=Math.max(1,Math.min(6,Number(players)||1));memorySize=memorySizes.some(([a,b])=>`${a}x${b}`===size)?size:'4x4';
 memoryTurn=0;memoryFlipped=[];memoryFound=[];memoryScores=Array(memoryPlayers).fill(0);memoryBusy=false;memoryRound++;memoryMix=0;memoryShuffleMessage='';memoryShuffleCountdown=0;memoryMatchedFlash=[];
 let need=memoryPairsNeeded();let pool=memoryAvailable();if(pool.length<need){const allowed=memorySizes.filter(([r,c])=>Math.floor(r*c/2)<=pool.length);const best=allowed[allowed.length-1];if(best){memorySize=best.join('x');need=memoryPairsNeeded();}else{memoryTheme='all';pool=memoryAvailable();}}const picks=seededShuffle(pool,window.BD_EXPANDED_GAMES?Math.floor(Math.random()*1000000)+1:memoryRound*53).slice(0,need);
 const cards=picks.flatMap((pic,pair)=>[{pair,pic},{pair,pic}]);memoryDeck=seededShuffle(cards,memoryRound*17+memoryPlayers);
 const [rows,cols]=memoryDimensions();if(rows*cols%2)memoryDeck.splice(Math.floor(rows*cols/2),0,{blank:true});
}
function memoryTile(card,i,won){
 if(card.blank)return '<div class="memory-card memory-blank" aria-label="Volné políčko">✦</div>';
 // Uhodnuté dvojice zmizí; dokud zbývá více než 6 karet, volné místo zůstane,
 // aby se ostatní karty nečekaně neposouvaly.
 if(memoryFound.includes(card.pair))return '<div class="memory-card memory-removed" aria-hidden="true"></div>';
 const show=memoryFlipped.includes(i);
 return `<button class="memory-card ${show?'open':''}" ${memoryBusy||won?'disabled':''} data-memory-card="${i}" aria-label="${show?escapeHtml(memoryPictures[card.pic][0]):'Otočit kartu'}">${show?`<img src="assets/${memoryPictures[card.pic][2]||`memory-${String(card.pic+1).padStart(2,'0')}.webp`}" alt=""><small>${escapeHtml(memoryPictures[card.pic][0])}</small>`:'<span class="memory-back">✦</span>'}</button>`;
}
function memoryBoard(){
 const [rows,cols]=memoryDimensions();
 const active=memoryDeck.map((c,i)=>({c,i})).filter(({c})=>!c.blank&&!memoryFound.includes(c.pair));
 // Při 6, 4 nebo 2 kartách se hrací pole zmenší a karty drží u sebe.
 if(!active.length)return '<div class="memory-finished-board" aria-label="Všechny páry nalezeny">🎉 ⭐ 🎉</div>';
 const compact=active.length<=6;
 const visible=compact?active:memoryDeck.map((c,i)=>({c,i}));
 const gridCols=compact?(active.length===6?3:2):cols;
 return `<div class="memory-grid ${compact?'memory-grid-compact':''}" style="--memory-cols:${gridCols};--memory-rows:${compact?Math.ceil(visible.length/gridCols):rows};--remaining:${active.length}" aria-label="Pexeso: zbývá ${active.length} karet">${visible.map(({c,i})=>memoryTile(c,i,false)).join('')}</div>`;
}
function renderMemory(){
 const won=memoryFound.length===memoryPairsNeeded();
 const [rows,cols]=memoryDimensions();
 const options=`<div class="memory-options">${memoryThemeOptions()}<label>Počet hráčů ${[1,2,3,4,5,6].map(n=>`<button class="${memoryPlayers===n?'active':''}" data-memory-player="${n}">${n}</button>`).join('')}</label><label>Velikost ${memorySizes.map(([r,c])=>`<button class="${memorySize===`${r}x${c}`?'active':''}" data-memory-size="${r}x${c}" ${Math.floor(r*c/2)>memoryAvailable().length?'disabled title="Málo motivů v sadě"':''}>${r}×${c}</button>`).join('')}</label></div>`;
 if(!memoryConfigured){app.innerHTML=`<button class="back" data-page="play-hub">← Hry a výzvy</button><section class="paper memory-stage"><h1>🃏 Biblické pexeso</h1><p>Vyber velikost hrací plochy a pojmenuj hráče.</p>${options}<div class="memory-names">${Array.from({length:memoryPlayers},(_,i)=>`<label>Jméno hráče ${i+1}<input maxlength="24" data-memory-name="${i}" value="${memoryName(i)}" autocomplete="off"></label>`).join('')}</div><button class="btn memory-start" data-memory-start>▶ Začít hrát</button></section>`;return;}
 app.innerHTML=`<button class="back" data-page="play-hub">← Hry a výzvy</button><section class="paper memory-stage"><h1>🃏 Biblické pexeso</h1><div class="memory-current" role="status">${won?'🏆 Konec hry':`🎯 Hraje: ${memoryName(memoryTurn)}`}${!won&&memoryFlipped.length===1?' · vyber druhou kartu':''}${memoryBusy?' · zapamatuj si obrázky!':''}</div><div class="memory-scoreboard">${memoryScores.map((n,i)=>`<span class="${memoryTurn===i&&!won?'active':''}">${memoryName(i)}: <strong>${n} b</strong></span>`).join('')}</div>${memoryShuffleMessage?`<p class="memory-mixed" role="status">🔀 ${memoryShuffleMessage}</p>`:''}${memoryBoard()}${memoryBusy&&memoryMatchedFlash.length===0?`<div class="memory-hide-action"><p>Obrázky zůstanou otevřené, dokud je neschováš.</p><button class="btn" type="button" data-memory-hide>🙈 Schovat karty →</button></div>`:""}${won?`<div class="game-success"><strong>🎉 Všechny dvojice nalezeny!</strong><p>${memoryPlayers>1?`Vítězí ${memoryScores.map((n,i)=>n===Math.max(...memoryScores)?memoryName(i):null).filter(Boolean).join(' a ')}.`:'Výborně, celé pexeso je hotové!'}</p></div>`:`<p class="muted">Každý nalezený pár = 1 bod. Správná dvojice zmizí, hráč pokračuje. Po chybě zůstanou karty odkryté až do stisknutí tlačítka Schovat. Posledních 6 a 4 karet se seskupí a po chybném tahu promíchá. ${rows*cols%2?'Při rozměru 5×5 je jedno políčko nehrací.':''}</p>`}<button class="btn alt" data-memory-restart>Nová hra ↻</button><button class="btn alt" data-memory-config>Jména a velikost ⚙</button></section>`;
}

function reshuffleLastMemoryCards(){
 const indices=memoryDeck.map((c,i)=>!c.blank&&!memoryFound.includes(c.pair)?i:-1).filter(i=>i>=0);
 if(indices.length!==6 && indices.length!==4)return false;
 const cards=indices.map(i=>memoryDeck[i]);
 const count=indices.length;
 let shift=1+((++memoryMix)%(count-1));
 // Zajisti skutečnou změnu pozic všech zbývajících karet.
 const rotated=indices.map((_,j)=>cards[(j+shift)%count]);
 if(rotated.every((card,j)=>card===cards[j])) shift=1;
 indices.forEach((pos,j)=>memoryDeck[pos]=cards[(j+shift)%count]);
 memoryShuffleMessage=`Zamícháno! Poslední ${count} karty jsou na nových místech.`;
 memoryShuffleCountdown=2;
 return true;
}

// Tichý originální dvoutónový signál bez externího audio souboru.
// Nedostupný nebo zablokovaný zvuk nikdy nesmí zastavit hru.
function playMemoryChime(){
 try{
  const Ctx=window.AudioContext||window.webkitAudioContext;
  if(!Ctx)return;
  const ctx=window.__biblicalMemoryAudio||(window.__biblicalMemoryAudio=new Ctx());
  if(ctx.state==='suspended'){
   const resumed=ctx.resume();
   if(resumed&&typeof resumed.catch==='function')resumed.catch(()=>{});
  }
  const start=ctx.currentTime;
  const out=ctx.createGain();
  out.gain.setValueAtTime(0.0001,start);
  out.gain.linearRampToValueAtTime(0.18,start+0.018);
  out.gain.exponentialRampToValueAtTime(0.0001,start+0.47);
  out.connect(ctx.destination);
  [784,988].forEach((pitch,i)=>{
   const oscillator=ctx.createOscillator(),gain=ctx.createGain(),t=start+i*0.085;
   oscillator.type='sine';oscillator.frequency.setValueAtTime(pitch,t);
   gain.gain.setValueAtTime(0.0001,t);
   gain.gain.linearRampToValueAtTime(0.16,t+0.014);
   gain.gain.exponentialRampToValueAtTime(0.0001,t+0.24);
   oscillator.connect(gain);gain.connect(out);
   oscillator.start(t);oscillator.stop(t+0.25);
  });
 }catch(err){/* Zvuk je pouze doplněk, pexeso pokračuje bez něj. */}
}
function flipMemory(i){
 if(!memoryConfigured||memoryBusy||!memoryDeck[i]||memoryDeck[i].blank||memoryFlipped.includes(i)||memoryFound.includes(memoryDeck[i].pair)||memoryFlipped.length>=2)return;
 if(memoryShuffleCountdown>0){memoryShuffleCountdown--; if(memoryShuffleCountdown<=0)memoryShuffleMessage='';} memoryFlipped.push(i);renderMemory();
 if(memoryFlipped.length===2){const [x,y]=memoryFlipped;
  if(memoryDeck[x].pair===memoryDeck[y].pair){
   // Nejdřív naplánovat dokončení tahu, až pak pustit zvuk.
   // Ani případné selhání zvuku nesmí nechat memoryBusy zapnuté.
   memoryBusy=true;memoryMatchedFlash=[x,y];renderMemory();
   const round=memoryRound;setTimeout(()=>{if(round!==memoryRound||current.page!=='memory')return;
    const pair=memoryDeck[x]?.pair; if(pair!==undefined&&!memoryFound.includes(pair))memoryFound.push(pair);
    memoryScores[memoryTurn]++;
    memoryFlipped=[];memoryMatchedFlash=[];memoryBusy=false;
    if(memoryFound.length===memoryPairsNeeded())grantStars('memory:'+memorySize,5);
    renderMemory();
   },1100);
   playMemoryChime();
  }
  else {memoryBusy=true;renderMemory();}
 }
}
function memoryHideMismatch(){
 if(!memoryBusy||memoryFlipped.length!==2)return;
 memoryFlipped=[];memoryBusy=false;
 reshuffleLastMemoryCards();
 memoryTurn=(memoryTurn+1)%memoryPlayers;
 if(current.page==='memory')renderMemory();
}
// Sliding visual jigsaw: select two tiles to swap. 3x3 board, correct tile positions are 0–8.
let puzzleOrder=[],puzzleSelected=null,puzzleMoves=0,puzzleSeed=0,puzzleSize=3,puzzleStartedAt=null,puzzleElapsed=0,puzzleTimer=null,puzzleJustWon=false;
const puzzlePictures=[['book-ruth.webp','Rút a Noemi'],['book-creation.webp','Zahrada stvoření'],['book-jesus.webp','Ježíš učí u jezera'],['book-apostles.webp','Pavlova plavba'],['malo-cover.webp','Čtyři muži a prázdný tábor'],['sekera-chapter-2.webp','Plovoucí sekera'],['eutych-chapter-1.webp','Eutychos v Troadě'],['ehud-chapter-1.webp','Ehúd a Moábci'],['creation-chapter-6.webp','Adam a Eva v zahradě']];
const puzzleDefaultPictureCount=4;
let puzzlePicture=0,puzzleStoryMode=null,puzzleTheme='all',puzzlePreview=false,puzzleGallery=false;
function puzzlePool(){if(!window.BD_EXPANDED_GAMES)return Array.from({length:puzzleDefaultPictureCount},(_,i)=>i);return puzzlePictures.map((p,i)=>i).filter(i=>puzzleTheme==='all'||expandedGameArt.some(a=>a[0]===puzzlePictures[i][0]&&a[2]===puzzleTheme));}
function puzzleControls(){if(!window.BD_EXPANDED_GAMES)return '';const groups=['all',...new Set(expandedGameArt.map(a=>a[2]))];return `<div class="expanded-puzzle-tools">${!puzzleStoryMode?`<label>Sada <select id="puzzle-theme-select">${groups.map(g=>`<option value="${escapeHtml(g)}" ${g===puzzleTheme?'selected':''}>${escapeHtml(g==='all'?'Všechny obrázky':g)}</option>`).join('')}</select></label><button class="btn alt" data-puzzle-gallery>🖼️ ${puzzleGallery?'Zavřít výběr':'Vybrat obrázek'} (${puzzlePool().length})</button>`:''}<button class="btn alt" data-puzzle-preview>${puzzlePreview?'Skrýt předlohu':'👁️ Ukázat předlohu'}</button></div>${puzzlePreview?`<img class="expanded-puzzle-preview" src="assets/${puzzlePictures[puzzlePicture][0]}" alt="Předloha">`:''}${puzzleGallery&&!puzzleStoryMode?`<div class="expanded-puzzle-gallery">${puzzlePool().map(i=>`<button data-puzzle-pick="${i}" type="button"><img loading="lazy" src="assets/${puzzlePictures[i][0]}" alt=""><span>${escapeHtml(puzzlePictures[i][1])}</span></button>`).join('')}</div>`:''}`;}
function puzzleClock(){return puzzleStartedAt===null?puzzleElapsed:Math.floor((Date.now()-puzzleStartedAt)/1000);}
function clearPuzzleClock(){if(puzzleTimer){clearInterval(puzzleTimer);puzzleTimer=null;}}
function setupPuzzle(size=puzzleSize,chosen=null){clearPuzzleClock();puzzlePreview=false;puzzleGallery=false;puzzleSize=(window.BD_EXPANDED_GAMES?[2,3,4,5,6,8]:[3,4,5]).includes(Number(size))?Number(size):3;puzzlePicture=puzzleStoryMode==='eden'?9:puzzleStoryMode==='creation'?8:puzzleStoryMode==='malomocni'?4:puzzleStoryMode==='sekera'?5:puzzleStoryMode==='eutychos'?6:puzzleStoryMode==='ehud'?7:(puzzleStoryMode==='josias'||puzzleStoryMode==='mefiboset'||puzzleStoryMode==='fall'||puzzleStoryMode==='ladder'||puzzleStoryMode==='jabbok'||puzzleStoryMode==='reunion'||puzzleStoryMode==='rachel'||puzzleStoryMode==='ebed-melech'||puzzleStoryMode==='pavel'||puzzleStoryMode==='daniel'||puzzleStoryMode==='noe'||puzzleStoryMode==='kain'||puzzleStoryMode==='adamovi-potomci'||puzzleStoryMode==='babel'||puzzleStoryMode==='abram'||puzzleStoryMode==='wedding'||puzzleStoryMode==='family')?royalPuzzleIndices[puzzleStoryMode]:(chosen!==null&&puzzlePool().includes(chosen)?chosen:puzzlePool()[puzzleSeed++%puzzlePool().length]);if(!puzzlePictures[puzzlePicture])puzzlePicture=0;const n=puzzleSize*puzzleSize;puzzleOrder=seededShuffle([...Array(n).keys()],puzzleSeed+27);if(puzzleOrder.every((x,i)=>x===i)){[puzzleOrder[0],puzzleOrder[1]]=[puzzleOrder[1],puzzleOrder[0]];}puzzleSelected=null;puzzleMoves=0;puzzleStartedAt=null;puzzleElapsed=0;puzzleJustWon=false;}
function updatePuzzleClock(){const e=document.getElementById('puzzle-clock');if(e)e.textContent=mazeTimeText(puzzleClock());else clearPuzzleClock();}
function renderPuzzle(){const done=puzzleOrder.every((n,i)=>n===i);const [img,title]=puzzlePictures[puzzlePicture];
 app.innerHTML=`<button class="back" data-page="play-hub">← Hry a výzvy</button><section class="paper puzzle-stage"><span class="eyebrow dark">SLOŽ BIBLICKÝ OBRÁZEK</span><h1>🧩 Biblické puzzle</h1><div class="puzzle-size-choices">Obtížnost: ${(window.BD_EXPANDED_GAMES?[2,3,4,5,6,8]:[3,4,5]).map(n=>`<button data-puzzle-size="${n}" class="${puzzleSize===n?'active':''}">${n} × ${n}</button>`).join('')}</div>${puzzleControls()}<p>${escapeHtml(title)} · ${puzzleSize*puzzleSize} dílků · ${puzzleMoves} tahů · ⏱ <strong id="puzzle-clock">${mazeTimeText(puzzleClock())}</strong></p><div class="puzzle-grid ${done&&puzzleJustWon?'puzzle-flash':''}" style="--puzzle-size:${puzzleSize}">${puzzleOrder.map((piece,i)=>`<button class="puzzle-tile ${puzzleSelected===i?'selected':''}" ${done?'disabled':''} data-puzzle-piece="${i}" aria-label="Dílek ${piece+1}, pozice ${i+1}" style="background-image:url(assets/${img}${puzzleStoryMode==='fall'?'?v=5':''});background-position:${(piece%puzzleSize)*100/(puzzleSize-1)}% ${Math.floor(piece/puzzleSize)*100/(puzzleSize-1)}%"></button>`).join('')}</div>${done?`<div class="game-success puzzle-celebrate"><span class="puzzle-sparkle">✨ 🎊 ⭐ 🎉 ✨</span><br>🎉 Hotovo! Čas: ${mazeTimeText(puzzleElapsed)} · ${puzzleMoves} tahů. Za první složení tohoto motivu získáš 5 hvězdiček.</div>`:'<p class="muted">Klepni na dva dílky, aby si vyměnily místa. Čas se spustí prvním výběrem dílku.</p>'}<button class="btn alt" data-puzzle-reset>Další obrázek ↻</button></section>`;
 if(puzzleStartedAt!==null&&!done&&!puzzleTimer)puzzleTimer=setInterval(updatePuzzleClock,250);
}
function selectPuzzlePiece(i){const done=puzzleOrder.every((n,j)=>n===j);if(done)return;if(puzzleStartedAt===null)puzzleStartedAt=Date.now();if(puzzleSelected===null){puzzleSelected=i;renderPuzzle();return;}if(puzzleSelected===i){puzzleSelected=null;renderPuzzle();return;}[puzzleOrder[puzzleSelected],puzzleOrder[i]]=[puzzleOrder[i],puzzleOrder[puzzleSelected]];puzzleSelected=null;puzzleMoves++;if(puzzleOrder.every((n,j)=>n===j)){puzzleElapsed=puzzleClock();puzzleStartedAt=null;puzzleJustWon=true;clearPuzzleClock();grantStars('puzzle:'+puzzlePictures[puzzlePicture][0],5);}renderPuzzle();}
// Náročnější generované bludiště a čas od prvního skutečného kroku.
let mazeCells=[],mazePosition=0,mazeSize=19,mazeGame=0,mazeSteps=0,mazeStartedAt=null,mazeElapsed=0,mazeTimer=null;
function mazeClearTimer(){if(mazeTimer){clearInterval(mazeTimer);mazeTimer=null;}}
function mazeClock(){return mazeStartedAt!==null?Math.floor((Date.now()-mazeStartedAt)/1000):mazeElapsed;}
function mazeTimeText(t){return `${String(Math.floor(t/60)).padStart(2,'0')}:${String(t%60).padStart(2,'0')}`;}
function mazeUpdateClock(){const el=document.getElementById('maze-clock');if(el)el.textContent=mazeTimeText(mazeClock());else mazeClearTimer();}
function resetMaze(){
 mazeClearTimer();mazeGame++;const n=mazeSize;mazeCells=Array.from({length:n*n},()=>({walls:[true,true,true,true],visited:false}));let stack=[0];mazeCells[0].visited=true;let seed=mazeGame*89+33;
 while(stack.length){const i=stack[stack.length-1],x=i%n,y=Math.floor(i/n),options=[];for(const [d,dx,dy] of [[0,0,-1],[1,1,0],[2,0,1],[3,-1,0]]){const nx=x+dx,ny=y+dy;if(nx>=0&&ny>=0&&nx<n&&ny<n&&!mazeCells[ny*n+nx].visited)options.push([d,ny*n+nx]);}if(!options.length){stack.pop();continue;}seed=(seed*48271)%2147483647;const [d,j]=options[seed%options.length];mazeCells[i].walls[d]=false;mazeCells[j].walls[(d+2)%4]=false;mazeCells[j].visited=true;stack.push(j);}
 mazePosition=0;mazeSteps=0;mazeStartedAt=null;mazeElapsed=0;
}
function renderMaze(){const win=mazePosition===mazeSize*mazeSize-1;
 app.innerHTML=`<button class="back" data-page="play-hub">← Hry a výzvy</button><section class="paper maze-stage"><span class="eyebrow dark">NAJDI ZTRACENOU OVEČKU</span><h1>🐑 Biblické bludiště</h1><p><strong>⏱️ Čas: <span id="maze-clock">${mazeTimeText(mazeClock())}</span></strong> · ${mazeSize} × ${mazeSize} polí · Kroků: ${mazeSteps}</p><p class="muted">Čas se spustí až po prvním úspěšném pohybu.</p><div class="maze-board" style="--maze-size:${mazeSize}">${mazeCells.map((cell,i)=>`<div class="maze-cell ${i===mazePosition?'player':''} ${i===mazeSize*mazeSize-1?'goal':''}" style="border-top:${cell.walls[0]?'2px solid #6a6150':'2px solid transparent'};border-right:${cell.walls[1]?'2px solid #6a6150':'2px solid transparent'};border-bottom:${cell.walls[2]?'2px solid #6a6150':'2px solid transparent'};border-left:${cell.walls[3]?'2px solid #6a6150':'2px solid transparent'}">${i===mazePosition?'🚶':i===mazeSize*mazeSize-1?'🐑':''}</div>`).join('')}</div><div class="maze-controls"><button data-maze-direction="up" aria-label="Nahoru">↑</button><div><button data-maze-direction="left" aria-label="Doleva">←</button><button data-maze-direction="down" aria-label="Dolů">↓</button><button data-maze-direction="right" aria-label="Doprava">→</button></div></div>${win?`<div class="game-success puzzle-celebrate">🎉 Ovečku jsi našel/našla za ${mazeTimeText(mazeElapsed)}! Za první dokončení získáš 5 hvězdiček.</div>`:'<p class="muted">Pohybuj se šipkami nebo klávesnicí. Stěnami nelze procházet.</p>'}<button class="btn alt" data-maze-new>Nové bludiště ↻</button></section>`;
 if(mazeStartedAt!==null&&!win&&!mazeTimer){mazeTimer=setInterval(mazeUpdateClock,250);}
}
function moveMaze(direction){if(mazePosition===mazeSize*mazeSize-1)return;const dirs={up:[0,-mazeSize],right:[1,1],down:[2,mazeSize],left:[3,-1]};const [wall,delta]=dirs[direction]||[];if(wall===undefined||mazeCells[mazePosition].walls[wall])return;
 if(mazeStartedAt===null)mazeStartedAt=Date.now();mazePosition+=delta;mazeSteps++;
 if(mazePosition===mazeSize*mazeSize-1){mazeElapsed=mazeClock();mazeStartedAt=null;mazeClearTimer();grantStars('maze:first-success',5);}renderMaze();
}
window.addEventListener('keydown',e=>{if(current.page!=='maze'||!e.key.startsWith('Arrow'))return;const d={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'}[e.key];if(d){e.preventDefault();moveMaze(d);}});
// Short chronological activities: one set from Genesis, one from Acts.
const timelineSets=[
 {id:'creation',story:'creation',items:['Bůh tvoří světlo','Bůh odděluje vody a tvoří oblohu','Objevuje se souš a rostliny','Slunce, měsíc a hvězdy dostávají své místo','Moře a nebe se plní tvory','Bůh tvoří zvířata a člověka','Sedmý den Bůh žehná dni odpočinku'],ref:'Genesis 1,1–2,3'},
 {id:'noe',story:'noe',items:['Noe dostává úkol postavit archu','Noe připravuje archu','Začíná potopa','Voda postupně opadá','Bůh dává duhu jako znamení zaslíbení'],ref:'Genesis 6–9'},
 {id:'pavel',story:'pavel',items:['Pavel nastupuje na loď','Loď zastihne velká bouře','Pavel povzbudí ostatní','Loď ztroskotá','Všichni se zachrání na břehu'],ref:'Skutky 27'},
 {id:'elisa',story:'elisa',items:['Aramejci hledají Elíšu','Vojsko obklíčí Dótan','Služebník spatří ohnivé vozy','Elíša vede vojáky do Samaří','Vojáci dostanou jídlo a odcházejí'],ref:'2. Královská 6'},
 {id:'malomocni',story:'malomocni',items:['Samaří sužuje hlad','Čtyři muži se vydají k nepřátelskému táboru','Naleznou opuštěné stany a jídlo','Ohlásí dobrou zprávu ve městě','Lidé získají jídlo'],ref:'2. Královská 7'},
 {id:'sekera',story:'sekera',items:['Učedníci chtějí rozšířit obydlí','Společně pracují u Jordánu','Železo sekery spadne do vody','Elíša hodí do vody kus dřeva','Učedník získá vypůjčenou sekeru zpět'],ref:'2. Královská 6,1–7'},
 {id:'ehud',story:'ehud',items:['Izraelité trpí moábskou nadvládou','Ehúd předává Eglónovi dar','Ehúd se vrací s tajným poselstvím','Ehúd prchá a svolává lid polnicí','Izraelité získávají svobodu'],ref:'Soudců 3,12–30'},
 {id:'eutychos',story:'eutychos',items:['Křesťané se večer sejdou v Troadě','Pavel dlouho mluví','Eutychos usne u okna','Mladík spadne z třetího podlaží','Lidé ho přivedou živého a radují se'],ref:'Skutky 20,7–12'}
];
let timelineSet=timelineSets[0],timelinePicked=[],timelineRound=0;
function setupTimeline(){const available=timelineSets.filter(s=>playScope==='all'||state.completed?.[s.story]!==undefined);timelineSet=available[timelineRound%Math.max(1,available.length)]||null;timelineRound++;timelinePicked=[];}
function renderTimeline(){if(!timelineSet){app.innerHTML='<button class="back" data-page="play-hub">← Hry</button><section class="paper"><h1>🔒 Časová osa</h1><p>Odemkne se, až dokončíš příběh a kvíz. Otevřená Výzva z celé Bible zpřístupní i nepřečtené příběhy.</p><button class="btn" data-page="library">Vybrat příběh</button></section>';return;}
 const options=seededShuffle(timelineSet.items.map((s,i)=>({s,i})),12),done=timelinePicked.length===timelineSet.items.length,correct=done&&timelinePicked.every((k,i)=>k===i);
 app.innerHTML=`<button class="back" data-page="play-hub">← Hry a výzvy</button><section class="paper"><span class="eyebrow dark">${escapeHtml(timelineSet.ref)}</span><h1>🕰️ Skládej časovou osu</h1><p>Klikej na události v pořadí, jak se staly.</p><ol class="timeline-picked">${timelinePicked.map(i=>`<li>${escapeHtml(timelineSet.items[i])}</li>`).join('')||'<li>Zatím žádná událost</li>'}</ol><div class="timeline-options">${options.map(({s,i})=>`<button data-timeline-item="${i}" ${timelinePicked.includes(i)||done?'disabled':''}>${escapeHtml(s)}</button>`).join('')}</div>${done?`<div class="game-success">${correct?'🎉 Správné pořadí! Získáváš 5 hvězdiček při prvním splnění.':'💡 Některé události jsou jinde. Zkus to znovu.'}</div>`:''}<button class="btn alt" data-timeline-reset>Nové zadání ↻</button></section>`;
}
function pickTimeline(i){if(timelinePicked.includes(i)||timelinePicked.length===timelineSet.items.length)return;timelinePicked.push(i);if(timelinePicked.length===timelineSet.items.length&&timelinePicked.every((x,j)=>x===j))grantStars('timeline:'+timelineSet.id,5);renderTimeline();}


// Eden: detektivka po dokončení Genesis 2 a vlastní obrázkové puzzle.
detectiveCases.push({
 id:'eden',title:'Který příběh vypráví o první zahradě a prvních lidech?',
 hints:['Bůh dal člověku zvláštní místo, aby o něj pečoval.','Člověk poznával zvířata a dával jim jména.','Bůh uvedl člověka do hlubokého spánku a utvořil ženu.'],
 options:['Zahrada Eden a první lidé','David a Goliáš','Noemova archa','Jozue a hradby Jericha'],
 correct:0,ref:'Genesis 2,4–25',story:'eden',
 explanation:'Genesis 2 vypráví o daru života, péči o Eden a setkání prvního muže a ženy.'
});
puzzlePictures.push(['eden-puzzle.webp','Zahrada Eden – první lidé']);

const expandedGameArt=[["abram-chapter-1.webp","Abraham – 1. kapitola","Patriarchové"],["abram-chapter-2.webp","Abraham – 2. kapitola","Patriarchové"],["abram-chapter-3.webp","Abraham – 3. kapitola","Patriarchové"],["abram-chapter-4.webp","Abraham – 4. kapitola","Patriarchové"],["babel-chapter-1.webp","Babylonská věž – 1. kapitola","Počátky Bible"],["babel-chapter-2.webp","Babylonská věž – 2. kapitola","Počátky Bible"],["babel-chapter-3.webp","Babylonská věž – 3. kapitola","Počátky Bible"],["babel-chapter-4.webp","Babylonská věž – 4. kapitola","Počátky Bible"],["book-apostles.webp","Skutky apoštolů","Knihy Bible"],["book-creation.webp","Genesis","Knihy Bible"],["book-deuteronomium.webp","Deuteronomium","Knihy Bible"],["book-ecclesiastes.webp","Kazatel","Knihy Bible"],["book-esther.webp","Ester","Knihy Bible"],["book-exodus.webp","Exodus","Knihy Bible"],["book-ezra.webp","Ezdráš","Knihy Bible"],["book-first-chronicles.webp","1. Paralipomenon","Knihy Bible"],["book-first-kings.webp","1. Královská","Knihy Bible"],["book-jesus.webp","Ježíšův život","Knihy Bible"],["book-job.webp","Jób","Knihy Bible"],["book-leviticus.webp","Leviticus","Knihy Bible"],["book-nehemiah.webp","Nehemjáš","Knihy Bible"],["book-numeri.webp","Numeri","Knihy Bible"],["book-proverbs.webp","Přísloví","Knihy Bible"],["book-psalms.webp","Žalmy","Knihy Bible"],["book-ruth.webp","Rút","Knihy Bible"],["book-second-chronicles.webp","2. Paralipomenon","Knihy Bible"],["book-second-kings.webp","2. Královská","Knihy Bible"],["book-second-samuel.webp","2. Samuelova","Knihy Bible"],["book-song-of-songs.webp","Píseň písní","Knihy Bible"],["book-wisdom.webp","Knihy moudrosti","Knihy Bible"],["creation-chapter-1.webp","Stvoření – 1. kapitola","Počátky Bible"],["creation-chapter-2.webp","Stvoření – 2. kapitola","Počátky Bible"],["creation-chapter-3.webp","Stvoření – 3. kapitola","Počátky Bible"],["creation-chapter-4.webp","Stvoření – 4. kapitola","Počátky Bible"],["creation-chapter-5.webp","Stvoření – 5. kapitola","Počátky Bible"],["creation-chapter-6.webp","Stvoření – 6. kapitola","Počátky Bible"],["creation-chapter-7.webp","Stvoření – 7. kapitola","Počátky Bible"],["daniel-chapter-1.webp","Daniel – 1. kapitola","Soudci, králové a proroci"],["daniel-chapter-2.webp","Daniel – 2. kapitola","Soudci, králové a proroci"],["daniel-chapter-3.webp","Daniel – 3. kapitola","Soudci, králové a proroci"],["daniel-chapter-4.webp","Daniel – 4. kapitola","Soudci, králové a proroci"],["ebed-chapter-1.webp","Ebed-melek – 1. kapitola","Soudci, králové a proroci"],["ebed-chapter-2.webp","Ebed-melek – 2. kapitola","Soudci, králové a proroci"],["ebed-chapter-3.webp","Ebed-melek – 3. kapitola","Soudci, králové a proroci"],["ebed-chapter-4.webp","Ebed-melek – 4. kapitola","Soudci, králové a proroci"],["eden-chapter-1.webp","Eden – 1. kapitola","Počátky Bible"],["eden-chapter-2.webp","Eden – 2. kapitola","Počátky Bible"],["eden-chapter-3.webp","Eden – 3. kapitola","Počátky Bible"],["eden-chapter-4.webp","Eden – 4. kapitola","Počátky Bible"],["ehud-chapter-1.webp","Ehúd – 1. kapitola","Soudci, králové a proroci"],["ehud-chapter-2.webp","Ehúd – 2. kapitola","Soudci, králové a proroci"],["ehud-chapter-3.webp","Ehúd – 3. kapitola","Soudci, králové a proroci"],["ehud-chapter-4.webp","Ehúd – 4. kapitola","Soudci, králové a proroci"],["eutych-chapter-1.webp","Eutychos – 1. kapitola","Nový zákon"],["eutych-chapter-2.webp","Eutychos – 2. kapitola","Nový zákon"],["eutych-chapter-3.webp","Eutychos – 3. kapitola","Nový zákon"],["fall-chapter-1.webp","Pád člověka – 1. kapitola","Počátky Bible"],["fall-chapter-2.webp","Pád člověka – 2. kapitola","Počátky Bible"],["fall-chapter-3.webp","Pád člověka – 3. kapitola","Počátky Bible"],["fall-chapter-4.webp","Pád člověka – 4. kapitola","Počátky Bible"],["fall-chapter-5.webp","Pád člověka – 5. kapitola","Počátky Bible"],["fall-chapter-6.webp","Pád člověka – 6. kapitola","Počátky Bible"],["family-chapter-1.webp","Jákobova rodina – 1. kapitola","Patriarchové"],["family-chapter-2.webp","Jákobova rodina – 2. kapitola","Patriarchové"],["family-chapter-3.webp","Jákobova rodina – 3. kapitola","Patriarchové"],["family-chapter-4.webp","Jákobova rodina – 4. kapitola","Patriarchové"],["family-chapter-5.webp","Jákobova rodina – 5. kapitola","Patriarchové"],["jabbok-chapter-1.webp","Jákobův zápas – 1. kapitola","Patriarchové"],["jabbok-chapter-2.webp","Jákobův zápas – 2. kapitola","Patriarchové"],["jabbok-chapter-3.webp","Jákobův zápas – 3. kapitola","Patriarchové"],["jabbok-chapter-4.webp","Jákobův zápas – 4. kapitola","Patriarchové"],["jabbok-chapter-5.webp","Jákobův zápas – 5. kapitola","Patriarchové"],["kain-chapter-1.webp","Kain a Ábel – 1. kapitola","Počátky Bible"],["kain-chapter-2.webp","Kain a Ábel – 2. kapitola","Počátky Bible"],["kain-chapter-3.webp","Kain a Ábel – 3. kapitola","Počátky Bible"],["kain-chapter-4.webp","Kain a Ábel – 4. kapitola","Počátky Bible"],["ladder-chapter-1.webp","Jákobův žebřík – 1. kapitola","Patriarchové"],["ladder-chapter-2.webp","Jákobův žebřík – 2. kapitola","Patriarchové"],["ladder-chapter-3.webp","Jákobův žebřík – 3. kapitola","Patriarchové"],["ladder-chapter-4.webp","Jákobův žebřík – 4. kapitola","Patriarchové"],["ladder-chapter-5.webp","Jákobův žebřík – 5. kapitola","Patriarchové"],["malo-chapter-1.webp","Čtyři muži – 1. kapitola","Soudci, králové a proroci"],["malo-chapter-2.webp","Čtyři muži – 2. kapitola","Soudci, králové a proroci"],["malo-chapter-3.webp","Čtyři muži – 3. kapitola","Soudci, králové a proroci"],["malo-chapter-4.webp","Čtyři muži – 4. kapitola","Soudci, králové a proroci"],["noe-chapter-1.webp","Noe – 1. kapitola","Počátky Bible"],["noe-chapter-2.webp","Noe – 2. kapitola","Počátky Bible"],["noe-chapter-3.webp","Noe – 3. kapitola","Počátky Bible"],["noe-chapter-4.webp","Noe – 4. kapitola","Počátky Bible"],["pavel-chapter-1.webp","Pavel – 1. kapitola","Nový zákon"],["pavel-chapter-2.webp","Pavel – 2. kapitola","Nový zákon"],["pavel-chapter-3.webp","Pavel – 3. kapitola","Nový zákon"],["pavel-chapter-4.webp","Pavel – 4. kapitola","Nový zákon"],["rachel-chapter-1.webp","Jákob a Ráchel – 1. kapitola","Patriarchové"],["rachel-chapter-2.webp","Jákob a Ráchel – 2. kapitola","Patriarchové"],["rachel-chapter-3.webp","Jákob a Ráchel – 3. kapitola","Patriarchové"],["rachel-chapter-4.webp","Jákob a Ráchel – 4. kapitola","Patriarchové"],["reunion-chapter-1.webp","Setkání s Ezauem – 1. kapitola","Patriarchové"],["reunion-chapter-2.webp","Setkání s Ezauem – 2. kapitola","Patriarchové"],["reunion-chapter-3.webp","Setkání s Ezauem – 3. kapitola","Patriarchové"],["reunion-chapter-4.webp","Setkání s Ezauem – 4. kapitola","Patriarchové"],["reunion-chapter-5.webp","Setkání s Ezauem – 5. kapitola","Patriarchové"],["royal-josias-chapter-1.webp","Jošijáš – 1. kapitola","Soudci, králové a proroci"],["royal-josias-chapter-2.webp","Jošijáš – 2. kapitola","Soudci, králové a proroci"],["royal-josias-chapter-3.webp","Jošijáš – 3. kapitola","Soudci, králové a proroci"],["royal-josias-chapter-4.webp","Jošijáš – 4. kapitola","Soudci, králové a proroci"],["royal-mefiboset-chapter-1.webp","Mefíbóšet – 1. kapitola","Soudci, králové a proroci"],["royal-mefiboset-chapter-2.webp","Mefíbóšet – 2. kapitola","Soudci, králové a proroci"],["royal-mefiboset-chapter-3.webp","Mefíbóšet – 3. kapitola","Soudci, králové a proroci"],["royal-mefiboset-chapter-4.webp","Mefíbóšet – 4. kapitola","Soudci, králové a proroci"],["sekera-chapter-1.webp","Plovoucí sekera – 1. kapitola","Soudci, králové a proroci"],["sekera-chapter-2.webp","Plovoucí sekera – 2. kapitola","Soudci, králové a proroci"],["sekera-chapter-3.webp","Plovoucí sekera – 3. kapitola","Soudci, králové a proroci"],["wedding-chapter-1.webp","Jákobova svatba – 1. kapitola","Patriarchové"],["wedding-chapter-2.webp","Jákobova svatba – 2. kapitola","Patriarchové"],["wedding-chapter-3.webp","Jákobova svatba – 3. kapitola","Patriarchové"],["wedding-chapter-4.webp","Jákobova svatba – 4. kapitola","Patriarchové"],["wedding-chapter-5.webp","Jákobova svatba – 5. kapitola","Patriarchové"]];
function enableExpandedGameArt(){if(!window.BD_EXPANDED_GAMES)return;const existing=new Set(memoryPictures.map((p,i)=>p[2]||`memory-${String(i+1).padStart(2,'0')}.webp`));for(const [image,title,theme] of expandedGameArt){if(!existing.has(image)){memoryPictures.push([title,'',image,theme]);existing.add(image);}if(!puzzlePictures.some(p=>p[0]===image))puzzlePictures.push([image,title]);}}
