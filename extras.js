'use strict';
// New self-contained educational games. Progress is local, as in the v0.15 prototype.
const detectiveCases=[
 {id:'elisha',title:'Kdo zachoval klid uprostřed obklíčení?',hints:['Nepřátelské vojsko obklíčilo město, kde jsem byl.','Můj služebník se velmi bál a já ho uklidňoval.','Prosil jsem Boha, aby služebník spatřil ohnivé koně a vozy.'],options:['Elíša','Mojžíš','Samuel','Jeremjáš'],correct:0,ref:'2Kr 6,8–23',story:'elisa',explanation:'Elíša prosil za svého služebníka a nakonec jednal s nepřáteli milosrdně.'},
 {id:'noah',title:'Kdo dostal neobvyklý stavitelský úkol?',hints:['Bůh mi svěřil úkol, kterému se ostatní možná podivovali.','Na cestu jsem vzal svou rodinu a také zvířata.','Postavil jsem archu před velikou potopou.'],options:['Noe','Abraham','Šalomoun','Gedeón'],correct:0,ref:'Gn 6–9',story:'noe',explanation:'Noe důvěřoval Božímu pokynu a připravil archu.'},
 {id:'daniel',title:'Kdo zůstal věrný navzdory zákazu?',hints:['Žil jsem daleko od své původní vlasti a sloužil králi.','Nevzdal jsem se svého zvyku modlit se.','Bůh mě zachránil mezi lvy.'],options:['Ezdráš','Daniel','Nehemjáš','Jób'],correct:1,ref:'Da 6',story:'daniel',explanation:'Daniel pokračoval v modlitbě i v těžkých okolnostech.'},
 {id:'pavel',title:'Kdo prožil bouři při cestě do Říma?',hints:['Hodně jsem cestoval a povzbuzoval křesťanské sbory.','Jel jsem lodí pod dohledem římských vojáků.','Při ztroskotání se všichni cestující zachránili.'],options:['Filip','Petr','Pavel','Lukáš'],correct:2,ref:'Sk 27',story:'pavel',explanation:'Pavel povzbuzoval ostatní i během bouře.'},
 {id:'rut',title:'Kdo neopustil svou tchyni?',hints:['Pocházela jsem z jiné země než Izrael.','Zůstala jsem s Noemi a odešla s ní do Betléma.','Sbírala jsem obilné klasy na Bóazově poli.'],options:['Ester','Rút','Debora','Mirjam'],correct:1,ref:'Rút 1–4',story:null,explanation:'Rút projevila Noemi věrnost a stala se součástí Davidova rodokmenu.'},
 {id:'eutychos',title:'Kdo usnul při dlouhém nočním kázání?',hints:['Naslouchal jsem apoštolovi v horní místnosti.','Seděl jsem u okna pozdě večer.','Usnul jsem při Pavlově řeči a spadl.'],options:['Eutychos','Timoteus','Barnabáš','Silas'],correct:0,ref:'Sk 20,7–12',story:null,explanation:'Eutychos se objeví v pozoruhodné události při Pavlově návštěvě v Troadě.'}
];
let detectiveIndex=0,detectiveHints=1,detectiveGuess=null;
function detectiveAvailable(){return playScope==='all'?detectiveCases:detectiveCases.filter(c=>c.story&&state.completed?.[c.story]!==undefined);}
function beginExtraGame(mode){
 stopSpeech();
 if(mode==='detective'){detectiveIndex=0;detectiveHints=1;detectiveGuess=null;navigate('detective');}
 else if(mode==='memory'){setupMemory();navigate('memory');}
 else if(mode==='puzzle'){setupPuzzle();navigate('puzzle');}
 else if(mode==='maze'){resetMaze();navigate('maze');}
 else if(mode==='timeline'){setupTimeline();navigate('timeline');}
}
function renderDetective(){
 const available=detectiveAvailable();let c=available[detectiveIndex%Math.max(1,available.length)];
 if(!c){app.innerHTML=`<button class="back" data-page="play-hub">← Hry</button><section class="paper"><h1>🔐 Biblický detektiv</h1><p>Nejdřív dokonči některý příběh a kvíz, aby se odemkla jeho detektivka, nebo přepni na otevřenou Výzvu z celé Bible.</p><button class="btn" data-page="library">Vybrat příběh</button></section>`;return;}
 app.innerHTML=`<button class="back" data-page="play-hub">← Hry a výzvy</button><section class="paper detective-paper"><span class="eyebrow dark">BIBLICKÝ DETEKTIV · PŘÍPAD ${(detectiveIndex%available.length)+1} / ${available.length}</span><h1>🔎 ${escapeHtml(c.title)}</h1><p class="muted">Odhaluj indicie. Méně nápověd znamená větší výzvu, ale úspěch je důležitější než rychlost.</p><div class="clues">${c.hints.slice(0,detectiveHints).map((h,i)=>`<div class="clue readable-block"><div class="readable-head"><h3>Indicie ${i+1}</h3>${readerButton()}</div><div class="readable-content">${escapeHtml(h)}</div></div>`).join('')}</div>${detectiveHints<3&&!Number.isInteger(detectiveGuess)?'<button class="btn alt" data-det-hint>✨ Odhal další indicii</button>':''}<div class="detective-options">${c.options.map((t,i)=>`<button data-det-guess="${i}" ${Number.isInteger(detectiveGuess)?'disabled':''} class="${detectiveGuess===i?(i===c.correct?'correct':'incorrect'):''}">${escapeHtml(t)}</button>`).join('')}</div>${Number.isInteger(detectiveGuess)?`<div class="detail-box readable-block"><div class="readable-head"><h3>${detectiveGuess===c.correct?'✅ Správně!':'💡 Zkus to příště znovu'} </h3>${readerButton()}</div><div class="readable-content"><p>${escapeHtml(c.explanation)} (${escapeHtml(c.ref)})</p><p>${detectiveGuess===c.correct?'Za první vyřešení případu získáš až 8 ⭐.':'Nápovědy si můžeš příště projít znovu.'}</p></div></div><button class="btn" data-det-next>Další případ →</button>`:''}</section>`;
}
// Biblické pexeso: dvě identické ilustrace každé události.
// 5×5 má uprostřed jedno nehrací pole, protože počet karet musí být sudý.
const memoryPictures=[
 ['Noemova archa','Gn 6–9'],['Daniel mezi lvy','Da 6'],['Ohnivý vůz','2Kr 2'],['Rút na poli','Rút 2'],
 ['Josefův plášť','Gn 37'],['Mojžíš a Desatero','Ex 20'],['Jonáš a velká ryba','Jon 1–2'],['Davidova harfa','1S 16'],
 ['Královna Ester','Est 4'],['Gedeónova pochodeň','Sd 7'],['Mojžíš v košíku','Ex 2'],['Ježíš utišuje bouři','Mk 4'],
 ['Zacheus na stromě','Lk 19'],['Pavlova plavba','Sk 27'],['Dobrý pastýř','J 10'],['Hradby Jericha','Joz 6'],['Stvoření světa','Gn 1'],['Ježíš učí u jezera','Mt 5']
];
const memorySizes=[[4,4],[4,5],[4,6],[5,5],[6,5],[6,6]];
let memoryPlayers=1,memorySize='4x4',memoryDeck=[],memoryFlipped=[],memoryFound=[],memoryTurn=0,memoryScores=[],memoryBusy=false,memoryRound=0,memoryMix=0;
function memoryDimensions(){return memorySize.split('x').map(Number)}
function memoryPairsNeeded(){const [r,c]=memoryDimensions();return Math.floor(r*c/2)}
function setupMemory(players=memoryPlayers,size=memorySize){
 memoryPlayers=Math.max(1,Math.min(4,Number(players)||1));memorySize=memorySizes.some(([a,b])=>`${a}x${b}`===size)?size:'4x4';
 memoryTurn=0;memoryFlipped=[];memoryFound=[];memoryScores=Array(memoryPlayers).fill(0);memoryBusy=false;memoryRound++;memoryMix=0;
 const need=memoryPairsNeeded();const picks=seededShuffle([...memoryPictures.keys()],memoryRound*53).slice(0,need);
 const cards=picks.flatMap((pic,pair)=>[{pair,pic},{pair,pic}]);
 memoryDeck=seededShuffle(cards,memoryRound*17+memoryPlayers);
 const [rows,cols]=memoryDimensions();if(rows*cols%2){memoryDeck.splice(Math.floor(rows*cols/2),0,{blank:true});}
}
function memoryTile(card,i,won){
 if(card.blank)return '<div class="memory-card memory-blank" aria-label="Volné políčko">✦</div>';
 const show=memoryFlipped.includes(i)||memoryFound.includes(card.pair);
 return `<button class="memory-card ${show?'open':''} ${memoryFound.includes(card.pair)?'matched':''}" ${memoryBusy||won||memoryFound.includes(card.pair)?'disabled':''} data-memory-card="${i}" aria-label="${show?escapeHtml(memoryPictures[card.pic][0]):'Otočit kartu'}">${show?`<img src="assets/memory-${String(card.pic+1).padStart(2,'0')}.webp" alt=""><small>${escapeHtml(memoryPictures[card.pic][0])}</small>`:'<span class="memory-back">✦</span>'}</button>`;
}
function renderMemory(){
 const won=memoryFound.length===memoryPairsNeeded();const [rows,cols]=memoryDimensions();
 app.innerHTML=`<button class="back" data-page="play-hub">← Hry a výzvy</button><section class="paper memory-stage"><span class="eyebrow dark">HRÁČI SE STŘÍDAJÍ NA JEDNOM ZAŘÍZENÍ</span><h1>🃏 Biblické pexeso</h1><div class="memory-options"><label>Počet hráčů ${[1,2,3,4].map(n=>`<button class="${memoryPlayers===n?'active':''}" data-memory-player="${n}">${n}</button>`).join('')}</label><label>Velikost ${memorySizes.map(([r,c])=>`<button class="${memorySize===`${r}x${c}`?'active':''}" data-memory-size="${r}x${c}">${r}×${c}</button>`).join('')}</label></div><div class="memory-current" role="status">${won?'🏆 Konec hry':`🎯 Hraje hráč ${memoryTurn+1}`} ${!won&&memoryFlipped.length===1?'· vyber druhou kartu':''}</div><div class="memory-scoreboard">${memoryScores.map((n,i)=>`<span class="${memoryTurn===i&&!won?'active':''}">Hráč ${i+1}: <strong>${n}</strong> ${n===1?'dvojice':'dvojic'}</span>`).join('')}</div><div class="memory-grid" style="--memory-cols:${cols}">${memoryDeck.map((c,i)=>memoryTile(c,i,won)).join('')}</div>${won?`<div class="game-success"><strong>🎉 Všechny dvojice nalezeny!</strong><p>${memoryPlayers>1?`Vyhrává ${memoryScores.map((n,i)=>n===Math.max(...memoryScores)?`hráč ${i+1}`:null).filter(Boolean).join(' a ')}.`:'Skvělé, celé pexeso je hotové!'}</p></div>`:`<p class="muted">Najdi dva stejné obrázky biblické události. Po správné dvojici pokračuje stejný hráč. ${rows*cols%2?'Prostřední políčko je nehrací.':''}</p>`}<button class="btn alt" data-memory-restart>Nová hra ↻</button></section>`;
}
function reshuffleLastMemoryCards(){
 const indices=memoryDeck.map((c,i)=>!c.blank&&!memoryFound.includes(c.pair)?i:-1).filter(i=>i>=0);
 if(indices.length!==6)return;
 // Zamíchají se POUZE dosud neuhodnuté karty; odkryté dvojice zůstanou na místě.
 const cards=indices.map(i=>memoryDeck[i]);const shuffled=seededShuffle(cards,++memoryMix*971+memoryRound*11);
 indices.forEach((pos,j)=>memoryDeck[pos]=shuffled[j]);
}
function flipMemory(i){
 if(memoryBusy||!memoryDeck[i]||memoryDeck[i].blank||memoryFlipped.includes(i)||memoryFound.includes(memoryDeck[i].pair)||memoryFlipped.length>=2)return;
 memoryFlipped.push(i);renderMemory();
 if(memoryFlipped.length===2){const [x,y]=memoryFlipped;
  if(memoryDeck[x].pair===memoryDeck[y].pair){memoryFound.push(memoryDeck[x].pair);memoryScores[memoryTurn]++;memoryFlipped=[];if(memoryFound.length===memoryPairsNeeded())grantStars('memory:'+memorySize,5);renderMemory();}
  else {memoryBusy=true;const round=memoryRound;setTimeout(()=>{if(round!==memoryRound||current.page!=='memory')return;memoryFlipped=[];memoryBusy=false;reshuffleLastMemoryCards();memoryTurn=(memoryTurn+1)%memoryPlayers;renderMemory();},1100);}
 }
}
// Sliding visual jigsaw: select two tiles to swap. 3x3 board, correct tile positions are 0–8.
let puzzleOrder=[],puzzleSelected=null,puzzleMoves=0,puzzleSeed=0;
const puzzlePictures=[['book-ruth.webp','Rút a Noemi'],['book-creation.webp','Zahrada stvoření'],['book-jesus.webp','Ježíš učí u jezera'],['book-apostles.webp','Pavlova plavba']];
let puzzlePicture=0;
function setupPuzzle(){puzzlePicture=puzzleSeed++%puzzlePictures.length;puzzleOrder=seededShuffle([...Array(9).keys()],puzzleSeed+27);puzzleSelected=null;puzzleMoves=0;}
function renderPuzzle(){const done=puzzleOrder.every((n,i)=>n===i);const [img,title]=puzzlePictures[puzzlePicture];
 app.innerHTML=`<button class="back" data-page="play-hub">← Hry a výzvy</button><section class="paper"><span class="eyebrow dark">SLOŽ OBRÁZEK</span><h1>🧩 Biblické puzzle</h1><p>${escapeHtml(title)} · 9 dílků · ${puzzleMoves} tahů</p><div class="puzzle-grid">${puzzleOrder.map((piece,i)=>`<button class="puzzle-tile ${puzzleSelected===i?'selected':''}" data-puzzle-piece="${i}" aria-label="Dílek ${piece+1}, pozice ${i+1}" style="background-image:url(assets/${img});background-position:${(piece%3)*50}% ${Math.floor(piece/3)*50}%"></button>`).join('')}</div>${done?'<div class="game-success puzzle-celebrate"><span class="puzzle-sparkle" aria-hidden="true">✨ 🎊 ⭐ 🎉 ✨</span><br>🎉 Obrázek je správně! Za první složení motivu získáš 5 hvězdiček.</div>':'<p class="muted">Klepni na první dílek a pak na druhý. Vymění si místa. Takhle obrázek postupně složíš.</p>'}<button class="btn alt" data-puzzle-reset>Další obrázek ↻</button></section>`;
}
function selectPuzzlePiece(i){const done=puzzleOrder.every((n,j)=>n===j);if(done)return;if(puzzleSelected===null){puzzleSelected=i;renderPuzzle();return;}if(puzzleSelected===i){puzzleSelected=null;renderPuzzle();return;}[puzzleOrder[puzzleSelected],puzzleOrder[i]]=[puzzleOrder[i],puzzleOrder[puzzleSelected]];puzzleSelected=null;puzzleMoves++;if(puzzleOrder.every((n,j)=>n===j))grantStars('puzzle:'+puzzlePictures[puzzlePicture][0],5);renderPuzzle();}
// Náročnější generované bludiště a čas od prvního skutečného kroku.
let mazeCells=[],mazePosition=0,mazeSize=13,mazeGame=0,mazeSteps=0,mazeStartedAt=null,mazeElapsed=0,mazeTimer=null;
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
 {id:'noe',story:'noe',items:['Noe dostává úkol postavit archu','Noe připravuje archu','Začíná potopa','Voda postupně opadá','Bůh dává duhu jako znamení zaslíbení'],ref:'Genesis 6–9'},
 {id:'pavel',story:'pavel',items:['Pavel nastupuje na loď','Loď zastihne velká bouře','Pavel povzbudí ostatní','Loď ztroskotá','Všichni se zachrání na břehu'],ref:'Skutky 27'},
 {id:'elisa',story:'elisa',items:['Aramejci hledají Elíšu','Vojsko obklíčí Dótan','Služebník spatří ohnivé vozy','Elíša vede vojáky do Samaří','Vojáci dostanou jídlo a odcházejí'],ref:'2. Královská 6'}
];
let timelineSet=timelineSets[0],timelinePicked=[],timelineRound=0;
function setupTimeline(){const available=timelineSets.filter(s=>playScope==='all'||state.completed?.[s.story]!==undefined);timelineSet=available[timelineRound%Math.max(1,available.length)]||null;timelineRound++;timelinePicked=[];}
function renderTimeline(){if(!timelineSet){app.innerHTML='<button class="back" data-page="play-hub">← Hry</button><section class="paper"><h1>🔒 Časová osa</h1><p>Odemkne se, až dokončíš příběh a kvíz. Otevřená Výzva z celé Bible zpřístupní i nepřečtené příběhy.</p><button class="btn" data-page="library">Vybrat příběh</button></section>';return;}
 const options=seededShuffle(timelineSet.items.map((s,i)=>({s,i})),12),done=timelinePicked.length===timelineSet.items.length,correct=done&&timelinePicked.every((k,i)=>k===i);
 app.innerHTML=`<button class="back" data-page="play-hub">← Hry a výzvy</button><section class="paper"><span class="eyebrow dark">${escapeHtml(timelineSet.ref)}</span><h1>🕰️ Skládej časovou osu</h1><p>Klikej na události v pořadí, jak se staly.</p><ol class="timeline-picked">${timelinePicked.map(i=>`<li>${escapeHtml(timelineSet.items[i])}</li>`).join('')||'<li>Zatím žádná událost</li>'}</ol><div class="timeline-options">${options.map(({s,i})=>`<button data-timeline-item="${i}" ${timelinePicked.includes(i)||done?'disabled':''}>${escapeHtml(s)}</button>`).join('')}</div>${done?`<div class="game-success">${correct?'🎉 Správné pořadí! Získáváš 5 hvězdiček při prvním splnění.':'💡 Některé události jsou jinde. Zkus to znovu.'}</div>`:''}<button class="btn alt" data-timeline-reset>Nové zadání ↻</button></section>`;
}
function pickTimeline(i){if(timelinePicked.includes(i)||timelinePicked.length===timelineSet.items.length)return;timelinePicked.push(i);if(timelinePicked.length===timelineSet.items.length&&timelinePicked.every((x,j)=>x===j))grantStars('timeline:'+timelineSet.id,5);renderTimeline();}
