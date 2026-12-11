'use strict';
// Hry propojené s původními ID příběhů. Hvězdičky se udělují pouze jednou.
// Pexeso: dvě karty s textem zůstanou otevřené, dokud hráč nevybere Schovat.
const royalGames={"josias":{"title":"Jošijáš a zapomenutá kniha","pairs":[["Osmiletý král","Jošijáš začal vládnout v osmi letech"],["Hospodinův chrám","Místo, které Jošijáš nechal opravit"],["Chilkijáš","Velekněz, který objevil knihu Zákona"],["Šáfan","Písař, který četl nalezený svitek králi"],["Chulda","Prorokyně, jíž se královi poslové ptali"],["Velikonoce","Slavnost připomínající vysvobození z Egypta"]],"detective":{"id":"royal-josias-scroll","story":"josias","title":"Záhada zapomenuté knihy","hints":["Při opravách chrámu v Jeruzalémě se našlo něco důležitějšího než zlato.","Velekněz Chilkijáš to předal písaři Šáfanovi, který z toho četl králi.","Když Jošijáš uslyšel její slova, roztrhl své roucho a rozhodl se hledat Hospodina."],"options":["Kniha Zákona","Zlatá koruna","Mapa Egypta","Královský meč"],"correct":0,"ref":"2Kr 22,8–13","explanation":"Chilkijáš nalezl v chrámu knihu Zákona. Její slova přivedla Jošijáše k pokání a obnově smlouvy."}},"mefiboset":{"title":"Host u královského stolu","pairs":[["Mefíbóšet","Jónatanův syn, který byl pozván ke králi"],["Jónatan","Davidův věrný přítel"],["Síba","Služebník, který věděl, kde Mefíbóšet žije"],["Ló-debár","Místo, odkud David nechal Mefíbóšeta přivést"],["Davidův slib","Důvod, proč chtěl král prokázat milosrdenství"],["Královský stůl","Místo, kde Mefíbóšet pravidelně jedl"]],"detective":{"id":"royal-mefiboset-invitation","story":"mefiboset","title":"Záhada nečekaného pozvání","hints":["Tento člověk žil daleko od královského paláce a pocházel z rodiny někdejšího krále.","David ho nechal hledat kvůli dávnému přátelství s Jónatanem.","Byl pozván z Ló-debáru a směl pravidelně jíst u Davidova stolu."],"options":["Mefíbóšet","Šalomoun","Chilkijáš","Goliáš"],"correct":0,"ref":"2S 4,4; 9,1–13","explanation":"Mefíbóšet byl Jónatanův syn. David mu kvůli věrnosti slibu vrátil majetek a přijal ho ke svému stolu."}}};
const royalPuzzleIndices={
 josias:puzzlePictures.push(['royal-josias-chapter-2.webp','Jošijáš a nalezená kniha Zákona'])-1,
 mefiboset:puzzlePictures.push(['royal-mefiboset-chapter-4.webp','Mefíbóšet u královského stolu'])-1
};
detectiveCases.push(royalGames.josias.detective,royalGames.mefiboset.detective);
let royalMemoryId='josias',royalMemoryPlayers=1,royalMemoryNames=['Hráč 1','Hráč 2','Hráč 3','Hráč 4'];
let royalMemoryConfigured=false,royalMemoryDeck=[],royalMemoryOpen=[],royalMemoryFound=new Set();
let royalMemoryTurn=0,royalMemoryScores=[0],royalMemoryWaiting=false,royalMemoryNotice='';
function royalMemoryPrepare(id){
 if(!royalGames[id]||state.completed?.[id]===undefined)return false;
 royalMemoryId=id;royalMemoryDeck=bookShuffle(royalGames[id].pairs.flatMap(([label,definition],i)=>[
  {pair:i,text:label,kind:'name'},{pair:i,text:definition,kind:'clue'}
 ]));
 royalMemoryOpen=[];royalMemoryFound=new Set();royalMemoryTurn=0;royalMemoryScores=Array(royalMemoryPlayers).fill(0);
 royalMemoryWaiting=false;royalMemoryNotice='Najdi název a jeho vysvětlení.';return true;
}
function royalMemoryBegin(id){
 if(!royalGames[id]||state.completed?.[id]===undefined)return;
 royalMemoryConfigured=false;if(!royalMemoryPrepare(id))return;
 navigate('royal-memory',id);
}
function royalMemoryFlip(index){
 if(!royalMemoryConfigured||royalMemoryWaiting||royalMemoryOpen.length>=2)return;
 const card=royalMemoryDeck[index];
 if(!card||royalMemoryFound.has(card.pair)||royalMemoryOpen.includes(index))return;
 royalMemoryOpen.push(index);
 if(royalMemoryOpen.length===2){
  const [a,b]=royalMemoryOpen.map(i=>royalMemoryDeck[i]);
  if(a.pair===b.pair&&a.kind!==b.kind){
   royalMemoryFound.add(a.pair);royalMemoryScores[royalMemoryTurn]++;royalMemoryOpen=[];
   royalMemoryNotice='✅ Správně! '+royalMemoryNames[royalMemoryTurn]+' pokračuje.';
   if(royalMemoryFound.size===royalGames[royalMemoryId].pairs.length){
    grantStars('story:'+royalMemoryId+':memory',12);save();
    royalMemoryNotice='🏆 Všech šest dvojic nalezeno!';
   }
  }else{
   royalMemoryWaiting=true;
   royalMemoryNotice='Dvojice nesouhlasí. Čti, jak dlouho potřebuješ, pak stiskni Schovat.';
  }
 }
 renderRoyalMemory();
}
function royalMemoryHide(){
 if(!royalMemoryWaiting||royalMemoryOpen.length!==2)return;
 royalMemoryOpen=[];royalMemoryWaiting=false;
 royalMemoryTurn=(royalMemoryTurn+1)%royalMemoryPlayers;
 royalMemoryNotice='Na tahu je '+royalMemoryNames[royalMemoryTurn]+'.';
 renderRoyalMemory();
}
function renderRoyalMemory(){
 if(!royalGames[royalMemoryId]||state.completed?.[royalMemoryId]===undefined){navigate('home');return;}
 if(!royalMemoryDeck.length)royalMemoryPrepare(royalMemoryId);
 const game=royalGames[royalMemoryId],won=royalMemoryFound.size===game.pairs.length;
 let head='<button class="back" data-page="story" data-id="'+royalMemoryId+'">← Zpět k příběhu</button><section class="paper royal-memory-stage"><h1>🃏 Pexeso – '+escapeHtml(game.title)+'</h1><p>Spojuj název a vysvětlení. Nesprávné karty zůstanou otevřené až do stisknutí Schovat.</p>';
 if(!royalMemoryConfigured){
  head+='<h3>Počet hráčů</h3><div class="bg-pair-options">'+[1,2,3,4].map(n=>'<button type="button" class="'+(royalMemoryPlayers===n?'active':'')+'" data-royal-memory-players="'+n+'">'+n+' '+(n===1?'hráč':'hráči')+'</button>').join('')+'</div>';
  head+='<div class="bg-pair-names">'+Array.from({length:royalMemoryPlayers},(_,i)=>'<label>Jméno hráče '+(i+1)+'<input data-royal-memory-name="'+i+'" maxlength="22" value="'+escapeHtml(royalMemoryNames[i])+'"></label>').join('')+'</div><button class="btn" type="button" data-royal-memory-start>▶ Začít hrát</button></section>';
  app.innerHTML=head;return;
 }
 const scores='<div class="bg-pair-scoreboard">'+royalMemoryScores.map((points,i)=>'<span class="'+(royalMemoryTurn===i&&!won?'active':'')+'">'+escapeHtml(royalMemoryNames[i])+': <strong>'+points+' b</strong></span>').join('')+'</div>';
 const cards=royalMemoryDeck.map((card,i)=>{
  const found=royalMemoryFound.has(card.pair),face=found||royalMemoryOpen.includes(i);
  return '<button type="button" class="bg-pair-card '+(face?'open':'')+(found?' found':'')+'" data-royal-memory-flip="'+i+'" '+(found||royalMemoryWaiting?'disabled':'')+' aria-label="'+escapeHtml(face?card.text:'Otočit kartičku')+'">'+(face?'<span>'+escapeHtml(card.text)+'</span>':'<span class="bg-card-back">✦</span>')+'</button>';
 }).join('');
 const best=Math.max(...royalMemoryScores),winners=royalMemoryScores.map((n,i)=>n===best?royalMemoryNames[i]:null).filter(Boolean);
 const result=won?'<div class="game-success"><h2>🎉 Celé pexeso je hotové!</h2><p>'+(royalMemoryPlayers===1?'Našel(a) jsi všech šest dvojic.':winners.length>1?'Remíza: '+escapeHtml(winners.join(' a ')):'Vyhrává '+escapeHtml(winners[0]))+'</p></div>':'<div class="memory-current">🎯 Na tahu: <strong>'+escapeHtml(royalMemoryNames[royalMemoryTurn])+'</strong></div>';
 app.innerHTML=head+scores+result+'<div class="bg-pairs-board royal-pairs-board">'+cards+'</div><p class="bg-feedback" role="status">'+escapeHtml(royalMemoryNotice)+'</p>'+(royalMemoryWaiting?'<div class="memory-hide-action"><button type="button" class="btn" data-royal-memory-hide>🙈 Schovat karty →</button></div>':'')+'<div class="game-buttons"><button type="button" class="btn alt" data-royal-memory-new>Nová hra ↻</button><button type="button" class="btn alt" data-royal-memory-config>⚙ Hráči</button></div></section>';
}
document.addEventListener('click',event=>{
 if(current.page!=='royal-memory')return;
 const players=event.target.closest('[data-royal-memory-players]');
 if(players){royalMemoryPlayers=Math.max(1,Math.min(4,Number(players.dataset.royalMemoryPlayers)));royalMemoryPrepare(royalMemoryId);renderRoyalMemory();return;}
 if(event.target.closest('[data-royal-memory-start]')){
  app.querySelectorAll('[data-royal-memory-name]').forEach(x=>{const i=Number(x.dataset.royalMemoryName);royalMemoryNames[i]=String(x.value||'').trim().slice(0,22)||'Hráč '+(i+1)});
  royalMemoryConfigured=true;royalMemoryPrepare(royalMemoryId);renderRoyalMemory();return;
 }
 if(event.target.closest('[data-royal-memory-hide]')){royalMemoryHide();return;}
 const flipped=event.target.closest('[data-royal-memory-flip]');
 if(flipped){royalMemoryFlip(Number(flipped.dataset.royalMemoryFlip));return;}
 if(event.target.closest('[data-royal-memory-new]')){royalMemoryPrepare(royalMemoryId);renderRoyalMemory();return;}
 if(event.target.closest('[data-royal-memory-config]')){royalMemoryConfigured=false;royalMemoryPrepare(royalMemoryId);renderRoyalMemory();}
});
