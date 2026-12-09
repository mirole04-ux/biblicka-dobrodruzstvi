'use strict';
/* Další 4 hry s knihami – plná aplikace. V dětské ochutnávce se tento soubor nenačítá. */
const bgKinds={
 sort:{title:'Biblická třídírna',emoji:'📦',intro:'Přemísti knihy do správných truhel.'},
 journey:{title:'Cesta knihami Bible',emoji:'🗺️',intro:'Putuj po knižní stezce od začátku do konce.'},
 pairs:{title:'Biblické pexeso knih',emoji:'🃏',intro:'Najdi dvojice: kniha a její příběh nebo význam.'},
 intruder:{title:'Vetřelec mezi knihami',emoji:'🔎',intro:'Najdi knihu, která do skupiny nepatří.'}
};
let bgType='sort',bgScope='SZ',bgMistakes=new Set(),bgFeedback='',bgEarned=0;
let bgItems=[],bgStep=0,bgSuccess=0,bgSelection=null,bgDone=false,bgRoundKey='',bgChoices=[];
let bgJourneyLevel=0,bgJourneyTasks=[],bgPairsDeck=[],bgPairsOpen=[],bgPairsFound=new Set(),bgPairsBusy=false,bgPairsTimer=null;
let bgPairPlayers=1,bgPairNames=['Hráč 1','Hráč 2','Hráč 3','Hráč 4'],bgPairScores=[0],bgPairTurn=0,bgPairConfigured=false;
const bgScopeText=()=>bgScope==='SZ'?'Starý zákon':bgScope==='NZ'?'Nový zákon':'Celá Bible';
const bgScopeBooks=(scope=bgScope)=>scope==='ALL'?bibleBooks:bibleBooks.filter(b=>b.testament===scope);
const bgPairClues={
 'Genesis':'Stvoření světa','Exodus':'Odchod z Egypta','Leviticus':'Svatyně a kněžská služba','Numeri':'Putování pouští','Deuteronomium':'Mojžíšovo připomenutí zákona',
 'Jozue':'Přechod Jordánu a pád hradeb Jericha','Soudců':'Samson a Gedeón','Rút':'Věrnost moábské ženy a její tchyně','1. Samuelova':'Povolání mladého proroka a první izraelský král','2. Samuelova':'Davidovo kralování',
 '1. Královská':'Šalomoun a Elijáš','2. Královská':'Elíša a králové','Ezdráš':'Návrat z babylonského zajetí','Nehemjáš':'Znovupostavení hradeb Jeruzaléma',
 'Ester':'Odvážná královna zachraňuje svůj lid','Jób':'Zkouška víry v utrpení','Žalmy':'Biblické písně a modlitby','Přísloví':'Moudrá životní ponaučení',
 'Kazatel':'Přemýšlení o smyslu života','Píseň písní':'Básně o lásce','Izajáš':'Zaslíbení Mesiáše','Jeremjáš':'Prorok před pádem Jeruzaléma',
 'Daniel':'Odvaha ve lví jámě','Ezechiel':'Vidění suchých kostí','Jonáš':'Bouře, moře a veliká ryba','Amos':'Výzva ke spravedlnosti',
 'Abakuk':'Prorok se ptá Boha proč','Malachiáš':'Poslední kniha Starého zákona',
 'Matouš':'Ježíšův rodokmen a Kázání na hoře','Marek':'Stručné vyprávění o Ježíšových činech','Lukáš':'Podobenství o milosrdném Samařanovi','Jan':'Na počátku bylo Slovo',
 'Skutky apoštolů':'Letnice a první křesťané','Římanům':'Pavel píše o víře a milosti','1. Korintským':'Pavlova kapitola o lásce',
 '2. Korintským':'Pavel povzbuzuje věřící v těžkostech','Galatským':'Svoboda v Kristu','Efezským':'Boží zbroj',
 'Filipským':'Radujte se v Pánu','Koloským':'Kristus na prvním místě','1. Tesalonickým':'Naděje na Ježíšův návrat',
 '2. Tesalonickým':'Vytrvalost a naděje','1. Timoteovi':'Rady mladému vedoucímu','2. Timoteovi':'Věrnost Písmu',
 'Titovi':'Rady pro správný život','Filemonovi':'Přijetí Onesima','Židům':'Ježíš jako nejvyšší kněz',
 'Jakubův':'Víra se projevuje skutky','1. Petrův':'Odvaha ve zkouškách','2. Petrův':'Pozor na falešné učitele',
 '1. Janův':'Bůh je láska','2. Janův':'Choďme v pravdě a lásce','3. Janův':'Pohostinnost a věrnost','Judův':'Zápas o víru','Zjevení Janovo':'Nové nebe a nová země'
};
const bgHtml=x=>escapeHtml(String(x));
const bgGroupName=(b)=>({'Pentateuch':'Pět knih Mojžíšových','Historické':'Historické knihy','Poezie a moudrost':'Poezie a moudrost','Proroci':'Proroci','Evangelia':'Evangelia','Dějiny církve':'Skutky apoštolů','Dopisy':'Dopisy','Proroctví':'Zjevení'})[b.group]||b.group;
const bgGroupKey=b=>b.testament+'|'+b.group;
const bgGroups=(scope=bgScope)=>{
 const groups=[...new Set(bgScopeBooks(scope).map(bgGroupKey))];
 return groups.map(key=>{const [testament,group]=key.split('|');return {key,label:bgGroupName({group}),sub:scope==='ALL'?(testament==='SZ'?'Starý zákon':'Nový zákon'):'',emoji:({'Pentateuch':'📜','Historické':'🏛️','Poezie a moudrost':'🎵','Proroci':'🔥','Evangelia':'✝️','Dějiny církve':'⛵','Dopisy':'✉️','Proroctví':'🌅'})[group]||'📚'};});
};
function bgIntruderGroups(scope=bgScope){
 const pool=bgScopeBooks(scope);
 return bgGroups(scope).filter(g=>pool.filter(b=>bgGroupKey(b)===g.key).length>=3);
}
function bgRandom(items,n){return bookShuffle(items).slice(0,n);}
function bgClearTimer(){if(bgPairsTimer){clearTimeout(bgPairsTimer);bgPairsTimer=null;}}
function bgPersistBest(){
 const key='books:new:'+bgRoundKey;
 const score=bgPoints();
 if(!state.bookGames)state.bookGames={};
 state.bookGames[bgRoundKey]=true;
 bgEarned=grantStars(key,score);
 save();
}
function bgPoints(){
 if(bgType==='pairs')return Math.max(0,10-bgMistakes.size);
 if(bgType==='journey')return Math.max(0,10-bgMistakes.size);
 return Math.max(0,10-bgMistakes.size);
}
function beginBookExtra(scope,type){
 if(!bgKinds[type])return;
 bgType=type;bgScope=['SZ','NZ','ALL'].includes(scope)?scope:'SZ';bookTestament=bgScope;
 bgJourneyLevel=Number(state.bookJourneyProgress?.[bgScope]||0);
 bgSetup();
 navigate('book-extra');
}
function bgSetup(){
 bgClearTimer();if(bgType==='pairs'){bgPairTurn=0;bgPairScores=Array(bgPairPlayers).fill(0);}bgMistakes=new Set();bgFeedback='';bgEarned=0;bgItems=[];bgStep=0;bgSuccess=0;bgSelection=null;bgDone=false;bgChoices=[];bgPairsFound=new Set();bgPairsOpen=[];bgPairsBusy=false;
 const pool=bgScopeBooks();
 if(bgType==='sort'){
  // Šest skutečných knih, čtyři plné skupiny (pokud jsou dostupné).
  let groups=bookShuffle(bgGroups().map(g=>g.key));
  groups=groups.filter(k=>pool.filter(b=>bgGroupKey(b)===k).length>=1);
  const picked=groups.slice(0,Math.min(4,groups.length));
  let byGroup=picked.flatMap(k=>bgRandom(pool.filter(b=>bgGroupKey(b)===k),Math.min(2,pool.filter(b=>bgGroupKey(b)===k).length)));
  let remaining=pool.filter(b=>picked.includes(bgGroupKey(b))&&!byGroup.includes(b));
  bgItems=bookShuffle([...byGroup,...bgRandom(remaining,Math.max(0,6-byGroup.length))]).slice(0,6).map(b=>({book:b,placed:false}));
  bgChoices=bgGroups().filter(g=>picked.includes(g.key));
  bgRoundKey='sort:'+bgScope+':'+bgItems.map(x=>bibleBooks.indexOf(x.book)).sort((a,b)=>a-b).join('_');
  bgFeedback='Přetáhni každou knihu do truhly se správnou skupinou.';
 }else if(bgType==='journey'){
  const levels=Math.ceil(pool.length/5);
  bgJourneyLevel=Math.max(0,Math.min(levels-1,bgJourneyLevel));
  const start=bgJourneyLevel*5;
  bgJourneyTasks=pool.slice(start,start+5).map((b,j)=>{
    const i=start+j;
    const type=j%3;
    if(type===0){
      const picks=bgRandom(pool.filter(x=>x!==b),3);
      return {q:'Která kniha leží na '+(i+1)+'. místě '+(bgScope==='ALL'?'celé Bible':'tohoto zákona')+'?',correct:b.name,options:bookShuffle([b.name,...picks.map(x=>x.name)])};
    }
    if(type===1){
      let source=i>0?pool[i-1]:pool[i+1];
      const correct=i>0?b.name:pool[i+1].name;
      const picks=bgRandom(pool.filter(x=>x.name!==correct&&x!==source),3);
      return {q:i>0?'Která kniha následuje po „'+source.name+'“?':'Která kniha následuje po „'+b.name+'“?',correct,options:bookShuffle([correct,...picks.map(x=>x.name)])};
    }
    const picks=bgRandom(pool.filter(x=>bgGroupKey(x)!==bgGroupKey(b)),3);
    return {q:'Do jaké skupiny patří kniha „'+b.name+'“?',correct:bgGroupName(b),options:bookShuffle([bgGroupName(b),...new Set(picks.map(bgGroupName))].filter((x,j,a)=>a.indexOf(x)===j))};
  });
  // Skupinová otázka musí mít dost různých skupin a alespoň jednu vhodnou možnost.
  bgJourneyTasks=bgJourneyTasks.map((task,j)=>{
    if(j%3!==2)return task;
    const b=pool[start+j],others=bgGroups().filter(g=>g.key!==bgGroupKey(b));
    return {...task,options:bookShuffle([bgGroupName(b),...bgRandom(others,3).map(g=>g.label)])};
  });
  bgRoundKey='journey:'+bgScope+':'+bgJourneyLevel;
  bgFeedback='Odpověz na otázky a odemkni další část stezky.';
 }else if(bgType==='pairs'){
  const eligible=pool.filter(b=>bgPairClues[b.name]);
  // Ve všech režimech se nabídne 4, 6 nebo 8 dvojic dle volby dítěte.
  let pairCount=Math.max(4,Math.min(8,Number(state.bookPairSize||6)));
  pairCount=Math.min(pairCount,eligible.length);
  const chosen=bgRandom(eligible,pairCount);
  bgItems=chosen.map(b=>({book:b,clue:bgPairClues[b.name]}));
  const deck=chosen.flatMap((b,i)=>[{pair:i,kind:'book',text:b.name},{pair:i,kind:'clue',text:bgPairClues[b.name]}]);
  bgPairsDeck=bookShuffle(deck);
  bgRoundKey='pairs:'+bgScope+':'+chosen.map(b=>bibleBooks.indexOf(b)).sort((a,b)=>a-b).join('_');
  bgFeedback='Otoč vždy dvě karty. Hledej knihu a popis, který k ní patří.';
 }else if(bgType==='intruder'){
  const groups=bgIntruderGroups();
  const big=bgRandom(groups,1)[0];
  const inGroup=bgRandom(pool.filter(b=>bgGroupKey(b)===big.key),3);
  const out=bgRandom(pool.filter(b=>bgGroupKey(b)!==big.key),1)[0];
  bgItems=bookShuffle([...inGroup,out].map(b=>({book:b,odd:b===out})));
  bgChoices=groups;
  bgRoundKey='intruder:'+bgScope+':'+bgItems.map(x=>bibleBooks.indexOf(x.book)).sort((a,b)=>a-b).join('_');
  bgFeedback='Tři knihy patří do jedné skupiny. Najdi vetřelce.';
 }
}
function bgFinish(){
 bgDone=true;bgPersistBest();
 bgFeedback='🎉 Výborně! Nově získané hvězdičky: '+bgEarned+'.';
}
function bgTrySort(bookIndex,groupKey){
 if(bgType!=='sort'||bgDone||!bgItems[bookIndex]||bgItems[bookIndex].placed||!bgChoices.some(c=>c.key===groupKey))return false;
 const item=bgItems[bookIndex];
 if(bgGroupKey(item.book)===groupKey){
  item.placed=true;bgSuccess++;bgFeedback='✅ '+item.book.name+' patří do správné truhly.';
  if(bgSuccess===bgItems.length)bgFinish();
  return true;
 }
 const mistake=bookIndex+'|'+groupKey;if(!bgMistakes.has(mistake))bgMistakes.add(mistake);
 bgFeedback='❌ Tato kniha do truhly nepatří. Zkus jinou.';
 return false;
}
function bgAnswer(index){
 if(bgDone)return;
 if(bgType==='journey'){
  const q=bgJourneyTasks[bgStep];if(!q||!q.options[index])return;
  if(q.options[index]===q.correct){
   bgStep++;bgFeedback='✅ Správně, cesta pokračuje!';
   if(bgStep===bgJourneyTasks.length){
    const map=state.bookJourneyProgress||{},max=Math.ceil(bgScopeBooks().length/5);
    map[bgScope]=Math.max(Number(map[bgScope]||0),Math.min(max-1,bgJourneyLevel+1));
    state.bookJourneyProgress=map;bgFinish();
   }
  }else{bgMistakes.add(bgStep+'|'+index);bgFeedback='❌ Zkus jinou odpověď.';}
 }else if(bgType==='intruder'){
  const item=bgItems[index];if(!item)return;
  if(item.odd){bgFeedback='✅ Správně, '+item.book.name+' patří do jiné skupiny.';bgFinish();}
  else{bgMistakes.add(String(index));bgFeedback='❌ Tato kniha patří ke zbývajícím. Zkus jinou.';}
 }
}
function bgPairFlip(index){
 if(!bgPairConfigured||bgType!=='pairs'||bgDone||bgPairsBusy||bgPairsFound.has(bgPairsDeck[index]?.pair)||bgPairsOpen.includes(index))return;
 if(!bgPairsDeck[index])return;
 bgPairsOpen.push(index);
 if(bgPairsOpen.length<2)return;
 const [a,b]=bgPairsOpen.map(i=>bgPairsDeck[i]);
 if(a.pair===b.pair&&a.kind!==b.kind){
  bgPairsFound.add(a.pair);bgPairScores[bgPairTurn]++;bgPairsOpen=[];bgFeedback='✅ Správná dvojice! '+bgPairNames[bgPairTurn]+' pokračuje.';
  if(bgPairsFound.size===bgItems.length)bgFinish();
 }else{
  bgMistakes.add([a.pair,b.pair].sort((x,y)=>x-y).join(':')+'|'+[a.kind,b.kind].sort().join(':'));
  bgFeedback='Karty zůstávají otevřené. Přečti si je a potom stiskni Schovat.';
  bgPairsBusy=true;bgClearTimer();
 }
}
function bgPairsHideMismatch(){
 if(bgType!=='pairs'||!bgPairsBusy||bgPairsOpen.length!==2)return;
 bgPairsOpen=[];bgPairsBusy=false;
 bgPairTurn=(bgPairTurn+1)%bgPairPlayers;
 bgFeedback='Na tahu je '+bgPairNames[bgPairTurn]+'.';
 if(current.page==='book-extra')renderBookExtra();
}
function bgJourneySelect(level){
 if(bgType!=='journey')return;
 const max=Math.ceil(bgScopeBooks().length/5),unlocked=Number(state.bookJourneyProgress?.[bgScope]||0);
 if(!Number.isInteger(level)||level<0||level>=max||level>unlocked)return;
 bgJourneyLevel=level;bgSetup();renderBookExtra();
}
function bgPairStart(){if(bgType!=='pairs')return;bgPairConfigured=true;bgSetup();renderBookExtra();}
function bgPairChoosePlayers(count){if(bgType!=='pairs')return;bgPairPlayers=Math.max(1,Math.min(4,Number(count)||1));bgPairConfigured=false;bgSetup();renderBookExtra();}
function bgPairRename(index,name){if(!Number.isInteger(index)||index<0||index>=4)return;bgPairNames[index]=String(name||'').trim().slice(0,22)||'Hráč '+(index+1);}
function bgChangeSize(size){
 if(bgType!=='pairs'||![4,6,8].includes(size))return;
 state.bookPairSize=size;save();bgPairConfigured=false;bgSetup();renderBookExtra();
}
function bgTop(){
 const art={SZ:'card-old-testament.svg',NZ:'card-new-testament.svg',ALL:'card-whole-bible.svg'}[bgScope];
 return '<div class="page-head compact-book-heading extra-book-heading" style="--book-head-image:url(assets/'+art+')"><h1>'+bgKinds[bgType].emoji+' '+bgScopeText()+' <small>'+bgKinds[bgType].title+'</small></h1></div>';
}
function bgScore(){
 return '<div class="book-order-score"><strong>⭐ '+bgPoints()+' / 10</strong><span>Chyby: '+bgMistakes.size+'</span><span>Nejlepší výsledek: '+(state.starAwards?.['books:new:'+bgRoundKey]||0)+' ⭐</span></div>';
}
function bgHeader(){
 const progress=bgType==='sort'?bgSuccess+'/'+bgItems.length:bgType==='journey'?bgStep+'/'+bgJourneyTasks.length:bgType==='pairs'?bgPairsFound.size+'/'+bgItems.length:bgDone?'1/1':'0/1';
 return '<div class="bg-head"><strong>'+bgKinds[bgType].title+'</strong><span>'+progress+'</span></div><p class="bg-intro">'+bgKinds[bgType].intro+'</p>';
}
function bgRenderSort(){
 const groups=bgChoices.map(g=>'<div class="bg-chest" data-bg-drop="'+bgHtml(g.key)+'" tabindex="0" role="button" aria-label="Truhla '+bgHtml(g.label)+'"><span class="bg-chest-lid">✦ '+g.emoji+'</span><strong>'+bgHtml(g.label)+'</strong>'+(g.sub?'<small>'+bgHtml(g.sub)+'</small>':'')+'<span class="bg-chest-books">'+bgItems.filter(x=>x.placed&&bgGroupKey(x.book)===g.key).map(x=>'<em>'+bgHtml(x.book.name)+'</em>').join('')+'</span></div>').join('');
 const offers=bgItems.map((x,i)=>x.placed?'':'<div class="bg-draggable-book" data-bg-book="'+i+'" role="button" tabindex="0" aria-label="Přetáhni knihu '+bgHtml(x.book.name)+'">'+bgHtml(x.book.name)+'</div>').join('');
 return '<div class="bg-chest-room">'+groups+'</div><div class="bg-tile"><h3>📚 Knihy k roztřídění</h3><p>Přetáhni knihu na správnou truhlu. Na mobilu ji můžeš přesunout prstem.</p><div class="bg-offer-books">'+offers+'</div></div>';
}
function bgRenderJourney(){
 const levelCount=Math.ceil(bgScopeBooks().length/5),max=Number(state.bookJourneyProgress?.[bgScope]||0);
 const map='<div class="bg-journey-map">'+Array.from({length:levelCount},(_,i)=>'<button data-bg-level="'+i+'" class="bg-journey-stop '+(i===bgJourneyLevel?'current':i<=max?'unlocked':'locked')+'" '+(i>max?'disabled':'')+'><span>'+(i<max?'✓':i===bgJourneyLevel?'🧭':i+1)+'</span><small>'+((i*5)+1)+'–'+Math.min((i+1)*5,bgScopeBooks().length)+'</small></button>').join('')+'</div>';
 const q=bgJourneyTasks[bgStep];
 const question=bgDone?'<div class="bg-win">🏆 Část cesty dokončena! Vyber další zastávku nebo tlačítko Pokračovat.</div>':'<div class="bg-journey-question"><h3>'+bgHtml(q.q)+'</h3><div class="bg-answer-grid">'+q.options.map((x,i)=>'<button data-bg-answer="'+i+'" class="'+(bgMistakes.has(bgStep+'|'+i)?'bg-wrong':'')+'">'+bgHtml(x)+'</button>').join('')+'</div></div>';
 return '<div class="bg-map-wrap"><h3>🗺️ Knižní stezka · zastavení '+(bgJourneyLevel+1)+' z '+levelCount+'</h3><p>Postup se ukládá. K dokončeným zastávkám se můžeš vracet.</p>'+map+'</div>'+question;
}
function bgRenderPairs(){
 const sizes=[4,6,8].map(n=>'<button data-bg-size="'+n+'" class="'+(bgItems.length===n?'active':'')+'">'+n+' dvojice</button>').join('');
 const players='<div class="bg-pair-options">'+[1,2,3,4].map(n=>'<button data-bg-players="'+n+'" class="'+(bgPairPlayers===n?'active':'')+'">'+n+' '+(n===1?'hráč':'hráči')+'</button>').join('')+'</div>';
 if(!bgPairConfigured){
  const names='<div class="bg-pair-names">'+Array.from({length:bgPairPlayers},(_,i)=>'<label>Jméno hráče '+(i+1)+'<input data-bg-name="'+i+'" maxlength="22" value="'+bgHtml(bgPairNames[i])+'" autocomplete="off"></label>').join('')+'</div>';
  return '<div class="bg-pair-setup"><h3>🃏 Připrav pexeso knih</h3><p>Najdi název biblické knihy a její téma. Za nalezenou dvojici získáš jeden bod a hraješ znovu. Když dvojice nesouhlasí, hraje další hráč.</p><h4>Počet hráčů</h4>'+players+'<h4>Počet dvojic</h4><div class="bg-pair-options">'+sizes+'</div>'+names+'<button class="btn" data-bg-pair-start>▶ Začít hrát</button></div>';
 }
 const scores='<div class="bg-pair-scoreboard">'+bgPairScores.map((n,i)=>'<span class="'+(bgPairTurn===i&&!bgDone?'active':'')+'">'+bgHtml(bgPairNames[i])+': <strong>'+n+' b</strong></span>').join('')+'</div>';
 const cards=bgPairsDeck.map((card,i)=>{
  const found=bgPairsFound.has(card.pair),face=found||bgPairsOpen.includes(i);
  return '<button class="bg-pair-card '+(face?'open':'')+(found?' found':'')+'" data-bg-flip="'+i+'" '+(found||bgPairsBusy?'disabled':'')+' aria-label="'+(face?bgHtml(card.text):'Otoč kartičku')+'">'+(face?'<span>'+bgHtml(card.text)+'</span>':'<span class="bg-card-back">✦</span>')+'</button>';
 }).join('');
 const max=Math.max(...bgPairScores),winners=bgPairScores.map((n,i)=>n===max?bgPairNames[i]:null).filter(Boolean);
 const result=bgDone?'<p class="bg-pair-winner">🏆 '+(bgPairPlayers===1?'Našel(a) jsi všech '+bgPairsFound.size+' dvojic!':winners.length>1?'Remíza: '+bgHtml(winners.join(' a ')): 'Vyhrává '+bgHtml(winners[0]))+'</p>':'<p class="bg-pair-turn">🎯 Na tahu: <strong>'+bgHtml(bgPairNames[bgPairTurn])+'</strong>'+(bgPairsBusy?' · zapamatujte si kartičky!':'')+'</p>';
 return scores+result+'<p>Najdi dvojici: <strong>název biblické knihy + charakteristické téma</strong>. Nesprávné karty zůstanou otevřené, dokud nestiskneš Schovat.</p><div class="bg-pairs-board">'+cards+'</div>'+(bgPairsBusy?'<div class="memory-hide-action"><button class="btn" type="button" data-bg-pair-hide>🙈 Schovat karty →</button></div>':'')+'<button class="btn alt" data-bg-pair-config>⚙ Hráči a velikost</button>';
}
function bgRenderIntruder(){
 const first=bgItems.find(x=>!x.odd);
 return '<div class="bg-intruder-scene"><div class="bg-magnifier">🔎</div><h3>Která kniha sem nepatří?</h3><p>Najdi knihu, která není ze skupiny <strong>'+bgHtml(bgGroupName(first.book))+'</strong>.</p><div class="bg-answer-grid">'+bgItems.map((item,i)=>'<button data-bg-answer="'+i+'" class="'+(bgMistakes.has(String(i))?'bg-wrong':'')+'">'+bgHtml(item.book.name)+'</button>').join('')+'</div></div>';
}
function renderBookExtra(){
 if((bgType==='sort'||bgType==='intruder'||bgType==='pairs')&&!bgItems.length||bgType==='journey'&&!bgJourneyTasks.length)bgSetup();
 const body=bgType==='sort'?bgRenderSort():bgType==='journey'?bgRenderJourney():bgType==='pairs'?bgRenderPairs():bgRenderIntruder();
 const buttonLabel=bgType==='journey'?'Další část cesty →':bgType==='pairs'?'Nové pexeso →':'Další kolo →';
 app.innerHTML=bgTop()+'<section class="bg-game-stage">'+bgHeader()+body+'<p class="bg-feedback" role="status" aria-live="polite">'+bgHtml(bgFeedback)+'</p>'+(bgDone?'<div class="bg-win">🎉 Splněno! '+bgHtml(bgEarned)+' nových hvězdiček.</div>':'')+'<div class="game-buttons"><button class="btn alt" data-bg-restart>Nová hra ↻</button><button class="btn" data-bg-next '+(!bgDone?'disabled':'')+'>'+buttonLabel+'</button></div>'+bgScore()+'</section>';
}
function bgContinue(){
 if(!bgDone)return;
 if(bgType==='journey'){
  const count=Math.ceil(bgScopeBooks().length/5);
  bgJourneyLevel=(bgJourneyLevel+1)%count;
  const max=Number(state.bookJourneyProgress?.[bgScope]||0);
  if(bgJourneyLevel>max)bgJourneyLevel=max;
 }
 bgSetup();renderBookExtra();
}
function bgRouteClick(e){
 if(current.page!=='book-extra')return false;
 const start=e.target.closest('[data-bg-answer]');
 if(start){bgAnswer(Number(start.dataset.bgAnswer));renderBookExtra();return true;}
 const players=e.target.closest('[data-bg-players]');if(players){bgPairChoosePlayers(Number(players.dataset.bgPlayers));return true;}
 if(e.target.closest('[data-bg-pair-start]')){app.querySelectorAll('[data-bg-name]').forEach(x=>bgPairRename(Number(x.dataset.bgName),x.value));bgPairStart();return true;}
 if(e.target.closest('[data-bg-pair-config]')){bgPairConfigured=false;bgSetup();renderBookExtra();return true;}
 if(e.target.closest('[data-bg-pair-hide]')){bgPairsHideMismatch();return true;}
 const flip=e.target.closest('[data-bg-flip]');
 if(flip){bgPairFlip(Number(flip.dataset.bgFlip));renderBookExtra();return true;}
 const level=e.target.closest('[data-bg-level]');
 if(level){bgJourneySelect(Number(level.dataset.bgLevel));return true;}
 const size=e.target.closest('[data-bg-size]');
 if(size){bgChangeSize(Number(size.dataset.bgSize));return true;}
 if(e.target.closest('[data-bg-next]')){bgContinue();return true;}
 if(e.target.closest('[data-bg-restart]')){bgSetup();renderBookExtra();return true;}
 return false;
}
/* Třídírna: pointer events fungují na Androidu, desktopu i tabletu. */
function bgAttachDrag(){
 const surface=document.getElementById('app');if(!surface||surface.dataset.bgDrag==='1')return;
 surface.dataset.bgDrag='1';
 let drag=null,keyboardIndex=null;
 function targetAt(x,y){const el=document.elementFromPoint(x,y)?.closest('[data-bg-drop]');return el&&surface.contains(el)?el:null;}
 function cleanup(){if(!drag)return;drag.source?.classList.remove('bg-picked');drag.ghost?.remove();surface.querySelectorAll('.bg-chest-hover').forEach(x=>x.classList.remove('bg-chest-hover'));drag=null;}
 surface.addEventListener('pointerdown',event=>{
  if(current.page!=='book-extra'||bgType!=='sort'||event.button!==0||drag||bgDone)return;
  const source=event.target.closest('[data-bg-book]');if(!source)return;
  const index=Number(source.dataset.bgBook),rect=source.getBoundingClientRect();
  if(!bgItems[index]||bgItems[index].placed)return;
  event.preventDefault();
  const ghost=source.cloneNode(true);ghost.removeAttribute('data-bg-book');ghost.classList.add('bg-dragging');ghost.style.width=rect.width+'px';ghost.style.left=(event.clientX-rect.width/2)+'px';ghost.style.top=(event.clientY-rect.height/2)+'px';
  document.body.appendChild(ghost);source.classList.add('bg-picked');
  drag={id:event.pointerId,index,source,ghost,dx:rect.width/2,dy:rect.height/2};
  source.setPointerCapture?.(event.pointerId);
 });
 surface.addEventListener('pointermove',event=>{
  if(!drag||drag.id!==event.pointerId)return;event.preventDefault();
  drag.ghost.style.left=(event.clientX-drag.dx)+'px';drag.ghost.style.top=(event.clientY-drag.dy)+'px';
  surface.querySelectorAll('.bg-chest-hover').forEach(x=>x.classList.remove('bg-chest-hover'));
  const t=targetAt(event.clientX,event.clientY);if(t)t.classList.add('bg-chest-hover');
 });
 surface.addEventListener('pointerup',event=>{
  if(!drag||drag.id!==event.pointerId)return;event.preventDefault();
  const i=drag.index,t=targetAt(event.clientX,event.clientY),k=t?.dataset.bgDrop;
  cleanup();if(k){bgTrySort(i,k);renderBookExtra();}
 });
 surface.addEventListener('pointercancel',event=>{if(drag?.id===event.pointerId)cleanup();});
 surface.addEventListener('keydown',event=>{
  if(current.page!=='book-extra'||bgType!=='sort'||!['Enter',' '].includes(event.key))return;
  const source=event.target.closest('[data-bg-book]'),target=event.target.closest('[data-bg-drop]');
  if(source){event.preventDefault();keyboardIndex=Number(source.dataset.bgBook);source.classList.add('bg-keyboard-picked');}
  else if(target&&keyboardIndex!==null){event.preventDefault();bgTrySort(keyboardIndex,target.dataset.bgDrop);keyboardIndex=null;renderBookExtra();}
 });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bgAttachDrag);else bgAttachDrag();
