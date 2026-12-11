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
 shelfMessage='Přetáhni správnou knihu přímo do prázdného místa v polici.';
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
function pickBookShelfChoice(idx,dropSlot){
 if(shelfFinished())return;
 const option=shelfOptions[idx];
 if(!option||Object.values(shelfPlaced).includes(option))return;
 let slot=dropSlot===undefined?shelfSelected:dropSlot;
 if(!shelfHoles.includes(slot)||Object.hasOwn(shelfPlaced,slot))return;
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
   shelfMessage='❌ '+option+' sem nepatří. Kniha se vrací zpět.';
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
   const active=false;
   sections.push('<button type="button" class="lost-book '+(placed?'placed-book':active?'active-hole':'missing-book')+'" data-shelf-slot="'+i+'" '+(placed?'disabled':'')+' aria-label="'+(placed?'Kniha '+escapeHtml(placed):'Chybějící kniha, pozice '+(i+1))+'">'+(placed?'<span>'+escapeHtml(placed)+'</span>':'<b>?</b><small>Chybí</small>')+'</button>');
  }else sections.push('<div class="lost-book fixed-book"><span>'+escapeHtml(shelfGroup[i].name)+'</span></div>');
 }
 sections.push('</div><div class="lost-shelf-wood"></div></div></div>');
 sections.push('<section class="paper lost-workspace">');
 if(done)sections.push('<h2>🎉 Knihovna je zase kompletní!</h2>');
 else sections.push('<h2>Co chybí na polici?</h2><p>Chyť některou knihu dole a <strong>přetáhni ji na správné prázdné místo</strong> v polici. Knihy jsou seřazené podle Bible.</p>');
 sections.push('<div class="lost-offers">');
 for(let j=0;j<shelfOptions.length;j++){
  const name=shelfOptions[j],taken=Object.values(shelfPlaced).includes(name);
  if(taken)continue;
  const marked=[...shelfErrors].some(k=>k.endsWith('|'+name));
  sections.push('<div role="button" tabindex="0" data-shelf-choice="'+j+'" class="lost-offer lost-offer-draggable '+(marked?'lost-offer-wrong':'')+'" aria-label="Přetáhni knihu '+escapeHtml(name)+' do police">'+escapeHtml(name)+(marked?' ✕':'')+'</div>');
 }
 sections.push('</div><p class="lost-feedback" role="status" aria-live="polite">'+escapeHtml(shelfMessage)+'</p>');
 sections.push('<div class="game-buttons"><button class="btn alt" type="button" data-shelf-new>Jiná police ↻</button><button class="btn" type="button" data-shelf-next '+(!done?'disabled':'')+'>Další police →</button></div>');
 sections.push('<div class="book-order-score"><strong>⭐ '+shelfPoints()+' / 10</strong><span>Chyby: '+shelfErrors.size+'</span><span>Nejlepší získaný výsledek: '+(state.starAwards?.['books:'+shelfKey()]||0)+' ⭐</span></div>');
 sections.push('</section>');
 app.innerHTML=sections.join('');
}


/* Přetahování prstem, myší i perem. Kniha se na obrazovce pohybuje s ukazatelem. */
function initShelfDrag(){
 const surface=document.getElementById('app');
 if(!surface||surface.dataset.shelfDragReady==='1')return;
 surface.dataset.shelfDragReady='1';
 let drag=null;
 const slotAt=(x,y)=>{
  const el=document.elementFromPoint(x,y)?.closest('[data-shelf-slot]');
  if(!el||!surface.contains(el))return null;
  const index=Number(el.dataset.shelfSlot);
  return shelfHoles.includes(index)&&!Object.hasOwn(shelfPlaced,index)?el:null;
 };
 const clearHighlight=()=>surface.querySelectorAll('.lost-drop-target').forEach(el=>el.classList.remove('lost-drop-target'));
 function teardown(){
  if(!drag)return;
  drag.offer?.classList.remove('lost-offer-grabbed');
  drag.ghost?.remove();
  clearHighlight();
  drag=null;
 }
 surface.addEventListener('pointerdown',event=>{
  if(current.page!=='book-shelf'||event.button!==0||drag||shelfFinished())return;
  const offer=event.target.closest('.lost-offer-draggable');
  if(!offer)return;
  const idx=Number(offer.dataset.shelfChoice);
  if(!Number.isInteger(idx)||!shelfOptions[idx])return;
  event.preventDefault();
  const rect=offer.getBoundingClientRect();
  const ghost=offer.cloneNode(true);
  ghost.removeAttribute('data-shelf-choice');ghost.removeAttribute('tabindex');
  ghost.classList.add('lost-drag-ghost');ghost.classList.remove('lost-offer-wrong');
  ghost.style.width=rect.width+'px';
  ghost.style.height=rect.height+'px';
  ghost.style.left=(event.clientX-rect.width/2)+'px';
  ghost.style.top=(event.clientY-rect.height/2)+'px';
  document.body.appendChild(ghost);
  offer.classList.add('lost-offer-grabbed');
  drag={id:event.pointerId,offer,idx,ghost,dx:rect.width/2,dy:rect.height/2};
  offer.setPointerCapture?.(event.pointerId);
 });
 surface.addEventListener('pointermove',event=>{
  if(!drag||drag.id!==event.pointerId)return;
  event.preventDefault();
  drag.ghost.style.left=(event.clientX-drag.dx)+'px';
  drag.ghost.style.top=(event.clientY-drag.dy)+'px';
  clearHighlight();
  const target=slotAt(event.clientX,event.clientY);
  if(target)target.classList.add('lost-drop-target');
 });
 surface.addEventListener('pointerup',event=>{
  if(!drag||drag.id!==event.pointerId)return;
  event.preventDefault();
  const idx=drag.idx;
  const target=slotAt(event.clientX,event.clientY);
  const slot=target?Number(target.dataset.shelfSlot):null;
  teardown();
  if(slot!==null)pickBookShelfChoice(idx,slot);
 });
 surface.addEventListener('pointercancel',event=>{
  if(drag?.id===event.pointerId)teardown();
 });
 // Klávesnice: bez nutnosti myši lze knihu zvednout Enterem a umístit Enterem do mezery.
 let keyboardBook=null;
 surface.addEventListener('keydown',event=>{
  if(current.page!=='book-shelf'||!['Enter',' '].includes(event.key))return;
  const offer=event.target.closest('[data-shelf-choice]'),slot=event.target.closest('[data-shelf-slot]');
  if(offer){event.preventDefault();keyboardBook=Number(offer.dataset.shelfChoice);shelfMessage='Kniha vybrána. Přejdi klávesou Tab na prázdné místo a stiskni Enter.';offer.classList.add('lost-keyboard-grabbed');}
  else if(slot&&keyboardBook!==null){event.preventDefault();const ix=keyboardBook;keyboardBook=null;pickBookShelfChoice(ix,Number(slot.dataset.shelfSlot));}
 });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initShelfDrag);
else initShelfDrag();
