'use strict';
/* Pexeso k Genesis 2: 1–4 hráči, 6 skutečných tematických dvojic. */
const edenMemoryPairs=[
 ['Zahrada Eden','Místo s krásnými stromy a řekou'],
 ['Dech života','Bůh oživil člověka utvořeného z prachu'],
 ['Čtyři řeky','Píšon, Gíchon, Chidekel a Eufrat'],
 ['První úkol','Obdělávat a střežit zahradu'],
 ['Pojmenování zvířat','Člověk poznává ptáky a polní zvěř'],
 ['První žena','Bůh tvoří člověku rovnocennou pomoc']
];
let edenMemoryPlayers=1,edenMemoryNames=['Hráč 1','Hráč 2','Hráč 3','Hráč 4'],edenMemoryScores=[0];
let edenMemoryDeck=[],edenMemoryOpen=[],edenMemoryFound=new Set(),edenMemoryTurn=0,edenMemoryBusy=false,edenMemoryTimer=null,edenMemoryConfigured=false,edenMemoryMessage='';
function edenMemorySetup(){
 if(edenMemoryTimer){clearTimeout(edenMemoryTimer);edenMemoryTimer=null;}
 edenMemoryDeck=bookShuffle(edenMemoryPairs.flatMap(([label,clue],i)=>[{pair:i,text:label,kind:'name'},{pair:i,text:clue,kind:'clue'}]));
 edenMemoryOpen=[];edenMemoryFound=new Set();edenMemoryTurn=0;edenMemoryBusy=false;edenMemoryScores=Array(edenMemoryPlayers).fill(0);edenMemoryMessage='';
}
function edenMemoryBegin(){
 if(window.BIBLE_TRIAL_ONLY||state.completed?.eden===undefined)return;
 edenMemoryConfigured=false;edenMemorySetup();navigate('eden-memory');
}
function edenMemoryFlip(i){
 if(!edenMemoryConfigured||edenMemoryBusy||edenMemoryFound.has(edenMemoryDeck[i]?.pair)||edenMemoryOpen.includes(i)||!edenMemoryDeck[i])return;
 edenMemoryOpen.push(i);
 if(edenMemoryOpen.length===2){
  const [a,b]=edenMemoryOpen.map(k=>edenMemoryDeck[k]);
  if(a.pair===b.pair&&a.kind!==b.kind){
   edenMemoryFound.add(a.pair);edenMemoryScores[edenMemoryTurn]++;edenMemoryOpen=[];
   edenMemoryMessage='✅ Správná dvojice! '+edenMemoryNames[edenMemoryTurn]+' pokračuje.';
   if(edenMemoryFound.size===edenMemoryPairs.length){
    grantStars('story:eden:memory',12);save();
    edenMemoryMessage='🏆 Všechny dvojice nalezeny!';
   }
  }else{
   edenMemoryBusy=true;edenMemoryMessage='Obě kartičky zůstanou otevřené. V klidu si je přečti a potom stiskni Schovat.';
  }
 }
 renderEdenMemory();
}
function edenMemoryHideMismatch(){
 if(!edenMemoryBusy||edenMemoryOpen.length!==2)return;
 edenMemoryOpen=[];edenMemoryBusy=false;
 edenMemoryTurn=(edenMemoryTurn+1)%edenMemoryPlayers;
 edenMemoryMessage='Teď hraje '+edenMemoryNames[edenMemoryTurn]+'.';
 if(current.page==='eden-memory')renderEdenMemory();
}
function renderEdenMemory(){
 if(!edenMemoryDeck.length)edenMemorySetup();
 const won=edenMemoryFound.size===edenMemoryPairs.length;
 let setup='<section class="paper memory-stage"><h1>🃏 Pexeso – Zahrada Eden</h1><p>Spojuj název s vysvětlením z příběhu prvních lidí.</p>';
 if(!edenMemoryConfigured){
  setup+='<h3>Počet hráčů</h3><div class="bg-pair-options">'+[1,2,3,4].map(n=>'<button data-eden-players="'+n+'" class="'+(edenMemoryPlayers===n?'active':'')+'">'+n+' '+(n===1?'hráč':'hráči')+'</button>').join('')+'</div>';
  setup+='<div class="bg-pair-names">'+Array.from({length:edenMemoryPlayers},(_,i)=>'<label>Jméno hráče '+(i+1)+'<input data-eden-memory-name="'+i+'" maxlength="22" value="'+escapeHtml(edenMemoryNames[i])+'"></label>').join('')+'</div><button class="btn" data-eden-memory-start>▶ Začít hrát</button></section>';
  app.innerHTML=setup;return;
 }
 const scores='<div class="bg-pair-scoreboard">'+edenMemoryScores.map((points,i)=>'<span class="'+(edenMemoryTurn===i&&!won?'active':'')+'">'+escapeHtml(edenMemoryNames[i])+': <strong>'+points+' b</strong></span>').join('')+'</div>';
 const cards=edenMemoryDeck.map((card,i)=>{
  const found=edenMemoryFound.has(card.pair),face=found||edenMemoryOpen.includes(i);
  return '<button class="bg-pair-card '+(face?'open':'')+(found?' found':'')+'" data-eden-memory-flip="'+i+'" '+(found||edenMemoryBusy?'disabled':'')+'>'+ (face?'<span>'+escapeHtml(card.text)+'</span>':'<span class="bg-card-back">✦</span>')+'</button>';
 }).join('');
 const best=Math.max(...edenMemoryScores);
 const winners=edenMemoryScores.map((v,i)=>v===best?edenMemoryNames[i]:null).filter(Boolean);
 const result=won?'<div class="game-success"><h2>🎉 Celé pexeso je hotové!</h2><p>'+(edenMemoryPlayers===1?'Nalezeno všech šest dvojic.':winners.length>1?'Remíza: '+escapeHtml(winners.join(' a ')):'Vyhrává '+escapeHtml(winners[0]))+'</p></div>':'<div class="memory-current">🎯 Na tahu: <strong>'+escapeHtml(edenMemoryNames[edenMemoryTurn])+'</strong></div>';
 app.innerHTML=setup+scores+result+'<div class="bg-pairs-board">'+cards+'</div><p class="bg-feedback">'+escapeHtml(edenMemoryMessage)+'</p>'+(edenMemoryBusy?'<div class="memory-hide-action"><button class="btn" type="button" data-eden-memory-hide>🙈 Schovat karty →</button></div>':'')+'<div class="game-buttons"><button class="btn alt" data-eden-memory-new>Nová hra ↻</button><button class="btn alt" data-eden-memory-config>⚙ Hráči</button></div></section>';
}
document.addEventListener('click',event=>{
 if(current.page!=='eden-memory')return;
 const players=event.target.closest('[data-eden-players]');
 if(players){edenMemoryPlayers=Math.max(1,Math.min(4,Number(players.dataset.edenPlayers)));edenMemorySetup();renderEdenMemory();return;}
 if(event.target.closest('[data-eden-memory-start]')){
  app.querySelectorAll('[data-eden-memory-name]').forEach(x=>edenMemoryNames[Number(x.dataset.edenMemoryName)]=String(x.value||'').trim().slice(0,22)||'Hráč '+(Number(x.dataset.edenMemoryName)+1));
  edenMemoryConfigured=true;edenMemorySetup();renderEdenMemory();return;
 }
 if(event.target.closest('[data-eden-memory-hide]')){edenMemoryHideMismatch();return;}
 const flip=event.target.closest('[data-eden-memory-flip]');
 if(flip){edenMemoryFlip(Number(flip.dataset.edenMemoryFlip));return;}
 if(event.target.closest('[data-eden-memory-new]')){edenMemorySetup();renderEdenMemory();return;}
 if(event.target.closest('[data-eden-memory-config]')){edenMemoryConfigured=false;edenMemorySetup();renderEdenMemory();}
});
