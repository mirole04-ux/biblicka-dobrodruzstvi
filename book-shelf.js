'use strict';
// Hra Ztracené knihy Bible – navazuje na knihovnu a hvězdičky aplikace.
let shelfScope='SZ',shelfStart=0,shelfGroup=[],shelfHoles=[],shelfPlaced={},
    shelfSelected=0,shelfErrors=new Set(),shelfOptions=[],shelfMessage='',shelfNewStars=0;
function shelfCollection(){return shelfScope==='ALL'?bibleBooks:bibleBooks.filter(b=>b.testament===shelfScope);}
function shelfLabel(){return shelfScope==='SZ'?'Starý zákon':shelfScope==='NZ'?'Nový zákon':'Celá Bible';}
function beginBookShelf(scope){
 shelfScope=['SZ','NZ','ALL'].includes(scope)?scope:'SZ';
 bookTestament=shelfScope;
 setupBookShelf();
 navigate('book-shelf');
}
function setupBookShelf(){
 const all=shelfCollection();
 const historyMap=state.bookShelfHistory||{},key='lost:'+shelfScope,old=historyMap[key]||[];
 const count=all.length-4;
 const available=Array.from({length:count},(_,i)=>i);
 const preferred=available.filter(i=>!old.slice(0,Math.min(count-1,12)).includes(i));
 shelfStart=bookShuffle(preferred.length?preferred:available)[0];
 historyMap[key]=[shelfStart,...old.filter(i=>i!==shelfStart)].slice(0,Math.min(count,24));
 state.bookShelfHistory=historyMap;
 shelfGroup=all.slice(shelfStart,shelfStart+5);
 shelfHoles=bookShuffle([0,1,2,3,4]).slice(0,2).sort((a,b)=>a-b);
 shelfPlaced={};shelfSelected=shelfHoles[0];shelfErrors=new Set();shelfNewStars=0;
 const distractors=all.filter(b=>!shelfGroup.includes(b)).map(b=>b.name);
 shelfOptions=bookShuffle([...shelfHoles.map(i=>shelfGroup[i].name),...bookShuffle(distractors).slice(0,3)]);
 shelfMessage='Vyber prázdné místo a potom správnou knihu z nabídky.';
 save();
}
function shelfFinished(){return shelfHoles.every(i=>Object.hasOwn(shelfPlaced,i));}
function shelfKey(){return 'lost:'+shelfScope+':'+shelfStart+':'+shelfHoles.join('-');}
function shelfPoints(){return Math.max(0,10-shelfErrors.size);}
function selectBookShelfSlot(i){
 if(!shelfHoles.includes(i)||Object.hasOwn(shelfPlaced,i)||shelfFinished())return;
 shelfSelected=i;
 shelfMessage='Vyber knihu, která patří do označeného místa.';
 renderBookShelf();
}
function pickBookShelfChoice(idx){
 if(shelfFinished())return;
 const option=shelfOptions[idx];
 if(!option||Object.values(shelfPlaced).includes(option))return;
 let slot=shelfSelected;
 if(Object.hasOwn(shelfPlaced,slot))slot=shelfHoles.find(i=>!Object.hasOwn(shelfPlaced,i));
 if(slot===undefined)return;
 const correct=shelfGroup[slot].name;
 if(option===correct){
  shelfPlaced[slot]=correct;
  shelfMessage='✅ Správně! '+correct+' je na svém místě.';
  if(shelfFinished()){
   const key=shelfKey(),score=shelfPoints();
   state.bookGames[key]=true;
   shelfNewStars=grantStars('books:'+key,score);
   save();
   shelfMessage='🎉 Všechny knihy jsou zpět! Nově získané hvězdičky: '+shelfNewStars+'.';
  } else shelfSelected=shelfHoles.find(i=>!Object.hasOwn(shelfPlaced,i));
 }else{
  const k=slot+'|'+option;
  if(!shelfErrors.has(k)){
   shelfErrors.add(k);
   shelfMessage='❌ '+option+' sem nepatří. Zkus jinou knihu.';
  }else shelfMessage='❌ Tuto odpověď už znáš. Další bod se neodečítá.';
 }
 renderBookShelf();
}
function renderBookShelf(){
 if(!shelfGroup.length)setupBookShelf();
 const done=shelfFinished(),filled=Object.keys(shelfPlaced).length;
 const scopeArt={SZ:'card-old-testament.svg',NZ:'card-new-testament.svg',ALL:'card-whole-bible.svg'}[shelfScope];
 const sections=[];
 sections.push('<div class="page-head compact-book-heading shelf-header" style="--book-head-image:url(assets/'+scopeArt+')"><h1>📚 '+shelfLabel()+' <small>Ztracené knihy Bible</small></h1></div>');
 sections.push('<div class="lost-library"><div class="lost-library-top"><strong>🔍 Najdi dvě ztracené knihy</strong><span>'+filled+' / 2</span></div>');
 sections.push('<div class="lost-library-scene"><div class="lost-library-glow"></div><div class="lost-library-bookcase">');
 for(let i=0;i<5;i++){
  if(shelfHoles.includes(i)){
   const placed=shelfPlaced[i];
   const active=!done&&i===shelfSelected&&!placed;
   sections.push('<button type="button" class="lost-book '+(placed?'placed-book':active?'active-hole':'missing-book')+'" data-shelf-slot="'+i+'" '+(placed?'disabled':'')+' aria-label="'+(placed?'Kniha '+escapeHtml(placed):'Chybějící kniha, pozice '+(i+1))+'">'+(placed?'<span>'+escapeHtml(placed)+'</span>':'<b>?</b><small>Chybí</small>')+'</button>');
  }else sections.push('<div class="lost-book fixed-book"><span>'+escapeHtml(shelfGroup[i].name)+'</span></div>');
 }
 sections.push('</div><div class="lost-shelf-wood"></div></div></div>');
 sections.push('<section class="paper lost-workspace">');
 if(done)sections.push('<h2>🎉 Knihovna je zase kompletní!</h2>');
 else sections.push('<h2>Co chybí na polici?</h2><p>Klepni na prázdné místo a vyber správný název knihy. Knihy jsou v biblickém pořadí.</p>');
 sections.push('<div class="lost-offers">');
 for(let j=0;j<shelfOptions.length;j++){
  const name=shelfOptions[j],taken=Object.values(shelfPlaced).includes(name);
  if(taken)continue;
  const marked=shelfErrors.has(shelfSelected+'|'+name);
  sections.push('<button type="button" data-shelf-choice="'+j+'" class="lost-offer '+(marked?'lost-offer-wrong':'')+'" draggable="true" '+(done?'disabled':'')+'>'+escapeHtml(name)+(marked?' ✕':'')+'</button>');
 }
 sections.push('</div><p class="lost-feedback" role="status" aria-live="polite">'+escapeHtml(shelfMessage)+'</p>');
 sections.push('<div class="game-buttons"><button class="btn alt" type="button" data-shelf-new>Jiná police ↻</button><button class="btn" type="button" data-shelf-next '+(!done?'disabled':'')+'>Další police →</button></div>');
 sections.push('<div class="book-order-score"><strong>⭐ '+shelfPoints()+' / 10</strong><span>Chyby: '+shelfErrors.size+'</span><span>Nejlepší získaný výsledek: '+(state.starAwards?.['books:'+shelfKey()]||0)+' ⭐</span></div>');
 sections.push('</section>');
 app.innerHTML=sections.join('');
}

/* Přetahování myší/trackpadem, zatímco dotykové ovládání zůstává na dvě klepnutí. */
document.addEventListener('DOMContentLoaded',()=>{
 const surface=document.getElementById('app');
 if(!surface)return;
 surface.addEventListener('dragstart',e=>{
  const book=e.target.closest('[data-shelf-choice]');
  if(!book||current.page!=='book-shelf')return;
  e.dataTransfer.effectAllowed='move';
  e.dataTransfer.setData('text/plain',book.dataset.shelfChoice);
 });
 surface.addEventListener('dragover',e=>{
  if(current.page==='book-shelf'&&e.target.closest('[data-shelf-slot]'))e.preventDefault();
 });
 surface.addEventListener('drop',e=>{
  const slot=e.target.closest('[data-shelf-slot]');
  if(current.page!=='book-shelf'||!slot)return;
  e.preventDefault();
  const idx=Number(e.dataTransfer.getData('text/plain'));
  if(!Number.isInteger(idx)||idx<0||idx>=shelfOptions.length)return;
  selectBookShelfSlot(Number(slot.dataset.shelfSlot));
  pickBookShelfChoice(idx);
 });
});
