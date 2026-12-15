'use strict';

const kufrCards=[
 ["SZ",0,"Adam","První člověk; žil v zahradě Eden.","Genesis 2"],
 ["SZ",0,"Eva","Žila s Adamem v zahradě Eden.","Genesis 2–3"],
 ["SZ",0,"Noe","Postavil archu, když Bůh varoval před potopou.","Genesis 6–9"],
 ["SZ",0,"Abraham","Na začátku se jmenoval Abram. Na Boží výzvu opustil domov.","Genesis 12; 17"],
 ["SZ",0,"Sára","Dříve se jmenovala Saraj. Zasmála se, když uslyšela, že bude mít dítě.","Genesis 17–18; 21"],
 ["SZ",0,"Izák","Byl synem Abrahama a Sáry.","Genesis 21"],
 ["SZ",0,"Jákob","Ve snu viděl žebřík spojující zemi s nebem.","Genesis 28"],
 ["BOTH",0,"Josef","Můžeš myslet na Jákobova syna, který vykládal sny, na Mariina manžela nebo na člověka z Arimatie, který uložil Ježíše do hrobu.","Genesis 37; 41; Matouš 2; 27"],
 ["SZ",0,"Mojžíš","Jako miminko ležel v košíku na vodě. Později vyvedl Izraelity z Egypta.","Exodus 2; 14"],
 ["SZ",0,"Jozue","Vedl Izraelity, když obcházeli hradby Jericha.","Jozue 6"],
 ["SZ",0,"Samson","Měl neobyčejnou sílu a prozradil Dalile tajemství svých vlasů.","Soudců 16"],
 ["SZ",0,"Rút","Doprovodila Noemi do Betléma a sbírala klasy na poli.","Rút 1–2"],
 ["SZ",0,"Samuel","Ještě jako chlapec v noci uslyšel, že ho někdo volá jménem.","1. Samuelova 3"],
 ["SZ",0,"David","Jako mladý pastýř se postavil Goliášovi.","1. Samuelova 17"],
 ["SZ",0,"Goliáš","Bojovník, proti němuž se postavil mladý pastýř s prakem.","1. Samuelova 17"],
 ["SZ",0,"Šalomoun","Král, který prosil Boha o moudrost a postavil chrám.","1. Královská 3; 6"],
 ["SZ",0,"Ester","Královna, která se odvážila přimluvit za svůj lid.","Ester 4–7"],
 ["SZ",0,"Daniel","Modlil se dál, i když kvůli tomu skončil ve lví jámě.","Daniel 6"],
 ["SZ",0,"Jonáš","Utíkal před úkolem pro Ninive a spolkla ho veliká ryba.","Jonáš 1–3"],
 ["NZ",0,"Ježíš","Narodil se v Betlémě a utišil bouři na jezeře.","Lukáš 2; Marek 4"],
 ["NZ",0,"Marie","Anděl jí oznámil, že se jí narodí syn.","Lukáš 1"],
 ["NZ",1,"Akvila","Spolu s Priscillou vyráběl stany a pomohl Apollovi lépe porozumět Boží cestě.","Skutky 18"],
 ["NZ",0,"Jan Křtitel","Křtil lidi v řece Jordán, pokřtil i Ježíše.","Matouš 3"],
 ["NZ",0,"Petr","Rybář, který vystoupil z loďky a šel k Ježíši po vodě.","Matouš 14"],
 ["NZ",0,"Ondřej","Rybář, který přivedl svého bratra Šimona k Ježíši.","Jan 1"],
 ["NZ",0,"Zacheus","Vylezl na strom, aby přes zástup uviděl Ježíše.","Lukáš 19"],
 ["NZ",0,"Marta","Sestra Marie a Lazara; při jedné návštěvě měla plné ruce práce s obsluhou.","Lukáš 10; Jan 11"],
 ["NZ",0,"Lazar","Bratr Marty a Marie, kterého Ježíš zavolal z hrobu.","Jan 11"],
 ["NZ",0,"Tomáš","Chtěl po vzkříšení vidět Ježíšovy rány, aby uvěřil.","Jan 20"],
 ["NZ",0,"Pavel","Dříve byl známý i jako Saul. Cestoval a vyprávěl o Ježíši. Cestou do Říma přežil ztroskotání.","Skutky 13; 27–28"],
 ["NZ",0,"Samaritán","Zastavil se u zraněného člověka a postaral se o něj.","Lukáš 10"],
 ["NZ",0,"Chlapec","Učedníci u něj našli malé jídlo, ze kterého Ježíš nasytil zástup.","Jan 6"],
 ["SZ",1,"Ábel","Kainův bratr, který se staral o ovce.","Genesis 4"],
 ["SZ",1,"Enoch","Také Henoch. Chodil s Bohem a Bůh si ho vzal.","Genesis 5"],
 ["SZ",1,"Lot","Při rozchodu s Abramem si vybral krajinu kolem Jordánu.","Genesis 13"],
 ["SZ",1,"Rebeka","U studny napojila poutníka i jeho velbloudy.","Genesis 24"],
 ["SZ",1,"Ráchel","Přivedla k zakryté studni otcovy ovce a potkala Jákoba.","Genesis 29"],
 ["SZ",1,"Miriam","Po přechodu moře vedla ženy se zpěvem a bubínky.","Exodus 15"],
 ["SZ",1,"Rachab","Ukryla dva zvědy v Jerichu a pověsila z okna červenou šňůru.","Jozue 2"],
 ["SZ",1,"Gedeón","Jeho muži měli uprostřed noci polnice, džbány a pochodně.","Soudců 7"],
 ["SZ",1,"Jonatan","Syn krále Saula a věrný přítel Davida.","1. Samuelova 18–20"],
 ["SZ",1,"Elijáš","Také Eliáš. Na hoře Karmel se modlil a na oběť sestoupil oheň.","1. Královská 18"],
 ["SZ",1,"Elíša","Řekl Naamánovi, aby se sedmkrát omyl v Jordánu.","2. Královská 5"],
 ["SZ",1,"Ebed-melech","S pomocí lan vytáhl Jeremjáše z jímky.","Jeremjáš 38"],
 ["NZ",1,"Marie Magdaléna","U Ježíšova hrobu si ho nejprve spletla se zahradníkem.","Jan 20"],
 ["NZ",1,"Alžběta","Byla maminkou Jana Křtitele a navštívila ji Marie.","Lukáš 1"],
 ["NZ",1,"Simeon","V chrámu vzal do náručí malého Ježíše a chválil Boha.","Lukáš 2"],
 ["NZ",1,"Nikodém","Přišel za Ježíšem v noci a ptal se, co znamená znovu se narodit.","Jan 3"],
 ["NZ",1,"Bartimaios","U Jericha volal na Ježíše, který mu vrátil zrak.","Marek 10"],
 ["NZ",1,"Štěpán","Pomáhal v první církvi a v těžké chvíli se modlil za ty, kdo mu ubližovali.","Skutky 6–7"],
 ["NZ",1,"Lydie","Prodávala purpur a pozvala Pavla a jeho druhy do svého domu.","Skutky 16"],
 ["NZ",1,"Silas","Byl s Pavlem ve vězení ve Filipech; o půlnoci spolu zpívali a modlili se.","Skutky 16"],
 ["NZ",1,"Eutychos","Při dlouhém Pavlově proslovu usnul v okně a vypadl ven.","Skutky 20"],
 ["NZ",1,"Priscilla","Spolu s Akvilou vysvětlila Apollovi Boží cestu přesněji.","Skutky 18"]
].map(c=>[...c,'person']).concat(kufrExtraCards);
const kufrCategories={all:'Všechny kategorie',person:'Postavy',place:'Místa',object:'Předměty',animal:'Zvířata',plant:'Rostliny'};
const kufrCategoryNames={person:'Postava',place:'Místo',object:'Předmět',animal:'Zvíře',plant:'Rostlina'};
const kufrGlyphs={
  person:'<circle cx="12" cy="7" r="3"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/>',
  place:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  object:'<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5"/>',
  animal:'<path d="M12 12c-2.6 0-3.1 2.4-5 3.9-2.6 2.1-1 5.2 1.4 5.2 1.3 0 2.5-.8 3.6-.8s2.3.8 3.6.8c2.4 0 4-3.1 1.4-5.2-1.9-1.5-2.4-3.9-5-3.9Z"/><ellipse cx="9" cy="6" rx="1.7" ry="2.5"/><ellipse cx="15" cy="6" rx="1.7" ry="2.5"/><ellipse cx="3.8" cy="10" rx="1.5" ry="2"/><ellipse cx="20.2" cy="10" rx="1.5" ry="2"/>',
  plant:'<path d="M4 20c0-7 4-10 10-11m-10 11C3 9 9 4 21 3c0 11-5 17-17 17Z"/>',
  hint:'<path d="M9 18h6m-5 3h4m-5-5v-2a6 6 0 1 1 6 0v2"/>',
  lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',
  check:'<path d="m5 12 4 4L19 6"/>',
  cross:'<path d="m6 6 12 12M18 6 6 18"/>'
};
function kufrGlyph(key){
 return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+(kufrGlyphs[key]||'')+'</svg>';
}
const kufrLevels={easy:0,medium:1,hard:2};
const kufrModes={
 popis:['💬 Popis','Popiš pojem, ale neříkej ho ani nepoužij jeho část.'],
 pantomima:['🙌 Pantomima','Předváděj beze slov a zvuků.'],
 slovo:['💡 Jedno slovo','Ke každé kartičce smíš říct jen jedno slovo. Hledaný pojem ani jeho část nesmíš použít.']
};
const kufrTurnOptions=Array.from({length:10},(_,i)=>i+1);
let kufrSettings={teams:2,turns:3,names:[],mode:'popis',deck:'all',category:'all',level:'easy',seconds:60};
let kufrGame=null,kufrTimer=0;
function kufrDeck(settings=kufrSettings){
 return kufrCards.filter(c=>(settings.deck==='all'||c[0]==='BOTH'||c[0]===settings.deck)&&(settings.category==='all'||c[5]===settings.category)&&(settings.level==='mix'||c[1]===kufrLevels[settings.level]));
}
function kufrRandomBelow(max){
 if(!globalThis.crypto?.getRandomValues)return Math.floor(Math.random()*max);
 const random=new Uint32Array(1), limit=0x100000000-(0x100000000%max);
 do{crypto.getRandomValues(random);}while(random[0]>=limit);
 return random[0]%max;
}
function kufrShuffle(cards){
 const result=cards.slice();
 for(let i=result.length-1;i>0;i--){const j=kufrRandomBelow(i+1);[result[i],result[j]]=[result[j],result[i]];}
 return result;
}
// Vylosovaná kartička opouští balíček navždy, i při chybě nebo vypršení času.
function kufrNext(g){return g.deck.pop()??null;}
function kufrStopTimer(){clearInterval(kufrTimer);kufrTimer=0;}
function kufrPause(){
 const g=kufrGame;
 if(!g||g.phase!=='play')return;
 g.remaining=Math.max(0,g.deadline-Date.now());
 kufrStopTimer();
 if(!g.remaining)kufrEndTurn(true);
 else g.phase='pause';
}
function kufrTick(){
 const g=kufrGame;
 if(!g||g.phase!=='play'||current.page!=='kufr'){kufrPause();kufrStopTimer();return;}
 const remaining=Math.max(0,g.deadline-Date.now());
 const clock=document.getElementById('kufr-clock'),meter=document.getElementById('kufr-meter');
 if(clock){clock.textContent=Math.ceil(remaining/1000)+' s';clock.classList.toggle('kufr-clock-low',remaining<=10000);}
 if(meter)meter.value=remaining/1000;
 if(remaining<=0)kufrEndTurn(true);
}
const kufrMissedLabels={skip:'Neuhodnuto',timeout:'Vypršel čas',stop:'Ukončený tah'};
function kufrRecordCard(g,outcome){
 if(!g.card)return;
 g.results[g.team].push({card:g.card,outcome,turn:g.turn});
 if(outcome==='correct'){g.scores[g.team]++;g.turnScore++;}
 g.card=null;
}
function kufrEndTurn(timeout=false){
 const g=kufrGame;if(!g||g.phase!=='play')return;
 kufrStopTimer();
 kufrRecordCard(g,timeout?'timeout':'stop');
 g.phase='turnEnd';g.timeout=timeout;g.depleted=!g.deck.length;
 if(current.page==='kufr'){renderKufr();document.getElementById('kufr-heading')?.focus();}
}
function kufrButton(action,label,cls='btn'){
 return '<button type="button" class="'+cls+'" data-kufr="'+action+'">'+label+'</button>';
}
function kufrOptions(key,title,values){
 return '<label class="kufr-field"><span>'+title+'</span><select name="'+key+'">'+values.map(([value,text])=>'<option value="'+value+'"'+(String(kufrSettings[key])===String(value)?' selected':'')+'>'+text+'</option>').join('')+'</select></label>';
}
function kufrTeamFields(){
 return Array.from({length:kufrSettings.teams},(_,i)=>{
  const fallback='Tým '+(i+1);
  return '<label class="kufr-field"><span>Název družstva '+(i+1)+'</span><input type="text" name="kufr-name-'+i+'" maxlength="32" autocomplete="off" placeholder="'+fallback+'" value="'+escapeHtml(kufrSettings.names[i]||'')+'"></label>';
 }).join('');
}
function kufrCardHint(card){
 return '<p>'+escapeHtml(card[3])+'</p><small>'+escapeHtml(card[4])+'</small>';
}
function kufrResultList(entries,correct){
 const cards=entries.filter(item=>(item.outcome==='correct')===correct);
 return '<section class="kufr-result-group '+(correct?'kufr-guessed':'kufr-missed')+'"><h3>'+
  (correct?'✓ Uhádnuté':'○ Neuhádnuté')+' <span>'+cards.length+'</span></h3>'+
  (cards.length?cards.map(({card,outcome})=>'<details class="kufr-result-card"><summary><strong>'+escapeHtml(card[2])+'</strong>'+
   (!correct?'<small>'+kufrMissedLabels[outcome]+'</small>':'')+'</summary><div>'+kufrCardHint(card)+'</div></details>').join(''):
   '<p class="kufr-result-empty">Žádné kartičky.</p>')+'</section>';
}
function kufrTeamResults(g){
 return '<div class="kufr-results"><h2>Přehled podle družstev</h2><p>Klepni na název kartičky. Otevře se nápověda i místo v Bibli.</p>'+
 g.results.map((entries,i)=>'<details class="kufr-result-team"'+(i===0?' open':'')+'><summary><strong>'+escapeHtml(g.names[i])+
 '</strong><small>Uhádnuté: '+g.scores[i]+' · Neuhádnuté: '+(entries.length-g.scores[i])+'</small></summary>'+
 kufrResultList(entries,true)+kufrResultList(entries,false)+'</details>').join('')+'</div>';
}
function kufrSetupGroup(number,label,contents){
 return '<section class="kufr-setup-group"><h2><span>'+number+'</span> '+label+'</h2>'+contents+'</section>';
}
function renderKufr(){
 const g=kufrGame;
 const [mode,rule]=kufrModes[kufrSettings.mode];
 const back='<button type="button" class="back" data-page="play-hub">← Zpět do her</button>';
 const teams=g?.scores.map((score,i)=>'<div class="kufr-team'+(i===g.team&&g.phase!=='finish'?' kufr-current':'')+'"><span>'+escapeHtml(g.names[i])+'</span><strong>'+score+'</strong></div>').join('')||'';
 const title=(text)=>'<h1 id="kufr-heading" tabindex="-1">'+escapeHtml(text)+'</h1>';
 let content='';
 if(!g){
  content='<header class="kufr-hero"><div><span class="eyebrow">HRA NA JEDNOM ZAŘÍZENÍ</span>'+title('Biblický kufr')+
   '<p>Jeden vidí tajnou kartičku a napovídá. Ostatní hádají biblické postavy, místa, předměty, zvířata a rostliny!</p></div><img src="assets/tile-kufr.webp" alt="Děti otevírají hnědý kožený kufr s kartičkami" width="900" height="675"></header>'+
   '<form class="kufr-form" id="kufr-settings">'+
   kufrSetupGroup('01','Družstva',
    kufrOptions('teams','Počet družstev',[2,3,4,5,6].map(n=>[n,n+(n<5?' družstva':' družstev')]))+
    '<fieldset class="kufr-team-fields"><legend>Názvy družstev</legend><div class="kufr-fields" data-kufr-team-fields>'+kufrTeamFields()+'</div></fieldset>')+
   kufrSetupGroup('02','Pravidla','<div class="kufr-fields kufr-triple">'+
    kufrOptions('mode','Jak napovídat?',Object.entries(kufrModes).map(([k,v])=>[k,v[0]]))+
    kufrOptions('turns','Tahů na družstvo',kufrTurnOptions.map(n=>[n,String(n)]))+
    kufrOptions('seconds','Čas na jeden tah',[[30,'30 sekund'],[60,'60 sekund'],[90,'90 sekund']])+
    '</div><p class="kufr-rule">'+rule+'</p>')+
   kufrSetupGroup('03','Balíček kartiček','<div class="kufr-fields kufr-triple">'+
    kufrOptions('deck','Část Bible',[['all','Celá Bible'],['SZ','Starý zákon'],['NZ','Nový zákon']])+
    kufrOptions('category','Kategorie',Object.entries(kufrCategories).map(([key,label])=>[key,key==='all'?'Všechny':label]))+
    kufrOptions('level','Obtížnost',[['easy','Lehká'],['medium','Střední'],['hard','Těžká'],['mix','Všechny']])+'</div>')+
   '<div class="kufr-startbar"><div class="kufr-note"><span data-kufr-count>'+kufrCountLabel(kufrDeck().length)+'</span><span data-kufr-total aria-live="polite">'+kufrPlannedTurns()+'</span></div>'+
   '<button type="submit" class="btn"'+(kufrDeck().length?'':' disabled')+'>Připravit hru →</button></div></form>';
 }else if(g.phase==='finish'){
  const best=Math.max(...g.scores), winners=g.names.filter((_,i)=>g.scores[i]===best);
  const winner=g.depleted?'Balíček je prázdný':winners.length>1?'Remíza!':'Vyhrává '+winners[0]+'!';
  content='<div class="kufr-center kufr-finish"><div class="kufr-outcome"><span class="eyebrow">VÝSLEDEK HRY</span>'+title(winner)+(g.depleted?'<p>Došly kartičky. Tady jsou získané body.</p>':'<p>Všechny tahy jsou za vámi.</p>')+'<div class="kufr-scores">'+teams+'</div></div>'+kufrTeamResults(g)+kufrButton('reset','Nová hra')+'</div>';
 }else if(g.phase==='play'){
  const c=g.card;
  content='<div class="kufr-playhead"><div><span class="eyebrow">TAH '+(g.turn+1)+' / '+g.total+' · '+escapeHtml(g.names[g.team])+'</span>'+title(mode)+'</div><strong id="kufr-clock" role="timer">'+Math.ceil((g.deadline-Date.now())/1000)+' s</strong></div>'+
   '<progress id="kufr-meter" max="'+kufrSettings.seconds+'" value="'+Math.max(0,(g.deadline-Date.now())/1000)+'" aria-label="Zbývající čas"></progress>'+
   '<p class="kufr-rule">'+rule+'</p><div class="kufr-card" data-category="'+c[5]+'"><div class="kufr-card-meta"><span class="kufr-category">'+kufrGlyph(c[5])+kufrCategoryNames[c[5]]+'</span><span class="kufr-secret">'+kufrGlyph('lock')+'<span>Tajná kartička</span></span></div>'+
   '<strong>'+escapeHtml(c[2])+'</strong>'+
   '<details><summary>'+kufrGlyph('hint')+'<span>Potřebuješ připomenout příběh?</span></summary>'+kufrCardHint(c)+'</details></div>'+
   '<div class="kufr-actions">'+kufrButton('correct',kufrGlyph('check')+'<span>Uhodnuto</span>','btn kufr-correct')+kufrButton('skip',kufrGlyph('cross')+'<span>Neuhodnuto</span>','btn alt kufr-skip')+'</div>'+
   '<div class="kufr-foot"><span>V tahu: <b>'+g.turnScore+'</b> · V balíčku: '+g.deck.length+'</span>'+kufrButton('pause','Pozastavit','btn alt')+kufrButton('stop','Ukončit tah','btn alt')+'</div>';
 }else if(g.phase==='turnEnd'){
  content='<div class="kufr-center kufr-handoff"><span class="eyebrow">'+escapeHtml(g.names[g.team])+' · TAH '+(g.turn+1)+' / '+g.total+'</span>'+title(g.depleted?'Došly kartičky!':g.timeout?'Čas vypršel!':'Tah skončil')+
   '<p>Uhodnuto v tomto tahu: <strong>'+g.turnScore+'</strong></p><div class="kufr-scores">'+teams+'</div>'+
   '<details class="kufr-review"><summary>Kartičky v tomto tahu</summary>'+kufrResultList(g.results[g.team].filter(entry=>entry.turn===g.turn),true)+kufrResultList(g.results[g.team].filter(entry=>entry.turn===g.turn),false)+'</details>'+
   kufrButton('advance',g.depleted||g.turn+1===g.total?'Zobrazit výsledek':'Předat zařízení →')+'</div>';
 }else{
  const paused=g.phase==='pause';
  content='<div class="kufr-center kufr-handoff"><div class="kufr-handoff-icon" aria-hidden="true">'+kufrGlyph(paused?'lock':'check')+'</div><span class="eyebrow">TAH '+(g.turn+1)+' / '+g.total+' · '+mode+'</span>'+title(paused?'Hra je pozastavená':g.names[g.team]+', připravte se!')+
   '<div class="kufr-scores">'+teams+'</div><p>'+(paused?'Tajná kartička je schovaná. Pokračujete se stejnou kartičkou a zbývajícím časem.':'Dejte zařízení tomu, kdo bude napovídat. Ostatní se na displej nedívají.')+'</p>'+
   kufrButton('start',paused?'Pokračovat v tahu':'Spustit čas · '+kufrSettings.seconds+' s')+'</div>';
 }
 app.innerHTML=back+'<section class="kufr-shell kufr-phase-'+(g?.phase||'setup')+'" aria-label="Biblický kufr">'+content+'</section>';
}
function kufrPlannedTurns(){
 const total=kufrSettings.teams*kufrSettings.turns;
 return 'Celkem '+total+' '+(total<5?'tahy':'tahů');
}
function kufrCountLabel(count){
 if(count===0)return 'Pro tuto kombinaci nejsou kartičky';
 return count+' '+(count===1?'kartička':count>=2&&count<=4?'kartičky':'kartiček')+' v balíčku';
}
function kufrReadSettings(form){
 const values=new FormData(form);
 const names=kufrSettings.names.slice();
 for(let i=0;i<6;i++)if(values.has('kufr-name-'+i))names[i]=String(values.get('kufr-name-'+i)).trim().slice(0,32);
 const teams=+values.get('teams'),turns=+values.get('turns');
 kufrSettings={teams:[2,3,4,5,6].includes(teams)?teams:2,turns:kufrTurnOptions.includes(turns)?turns:3,names,mode:Object.hasOwn(kufrModes,values.get('mode'))?values.get('mode'):'popis',deck:['SZ','NZ'].includes(values.get('deck'))?values.get('deck'):'all',category:Object.hasOwn(kufrCategories,values.get('category'))?values.get('category'):'all',level:['easy','medium','hard','mix'].includes(values.get('level'))?values.get('level'):'easy',seconds:[30,60,90].includes(+values.get('seconds'))?+values.get('seconds'):60};
}
document.addEventListener('change',e=>{
 const form=e.target.closest?.('#kufr-settings');if(!form)return;
 kufrReadSettings(form);const count=kufrDeck().length;
 if(e.target.name==='teams')form.querySelector('[data-kufr-team-fields]').innerHTML=kufrTeamFields();
 form.querySelector('[data-kufr-count]').textContent=kufrCountLabel(count);
 form.querySelector('[data-kufr-total]').textContent=kufrPlannedTurns();
 form.querySelector('[type=submit]').disabled=!count;
 form.querySelector('.kufr-rule').textContent=kufrModes[kufrSettings.mode][1];
});
document.addEventListener('submit',e=>{
 const form=e.target.closest?.('#kufr-settings');if(!form||current.page!=='kufr')return;
 e.preventDefault();kufrReadSettings(form);
 const cards=kufrDeck();if(!cards.length)return;
 const names=Array.from({length:kufrSettings.teams},(_,i)=>kufrSettings.names[i]||'Tým '+(i+1));
 kufrGame={phase:'ready',turn:0,team:0,total:names.length*kufrSettings.turns,names,scores:names.map(()=>0),results:names.map(()=>[]),turnScore:0,remaining:kufrSettings.seconds*1000,card:null,deck:kufrShuffle(cards)};
 renderKufr();document.getElementById('kufr-heading')?.focus();
});
document.addEventListener('click',e=>{
 const btn=e.target.closest?.('[data-kufr]'),g=kufrGame;
 if(!btn||!g||current.page!=='kufr')return;
 const action=btn.dataset.kufr;
 if(g.phase==='play'&&Date.now()>=g.deadline){kufrEndTurn(true);return;}
 if(action==='reset'&&g.phase==='finish')kufrGame=null;
 else if(action==='start'&&['ready','pause'].includes(g.phase)){
  g.card??=kufrNext(g);
  g.deadline=Date.now()+g.remaining;g.phase='play';kufrStopTimer();kufrTimer=setInterval(kufrTick,120);
 }else if(action==='pause'&&g.phase==='play')kufrPause();
 else if(action==='stop'&&g.phase==='play'){kufrEndTurn();return;}
 else if((action==='correct'||action==='skip')&&g.phase==='play'){
  kufrRecordCard(g,action);
  g.card=kufrNext(g);if(!g.card){kufrEndTurn();return;}
 }else if(action==='advance'&&g.phase==='turnEnd'){
  if(g.depleted||++g.turn>=g.total)g.phase='finish';
  else {g.phase='ready';g.team=g.turn%g.names.length;g.turnScore=0;g.remaining=kufrSettings.seconds*1000;}
 }else return;
 renderKufr();
 const restore=['correct','skip'].includes(action)?document.querySelector('[data-kufr="'+action+'"]'):null;
 (restore||document.getElementById('kufr-heading'))?.focus({preventScroll:!!restore});
});
document.addEventListener('visibilitychange',()=>{
 if(document.hidden&&kufrGame?.phase==='play'){kufrPause();if(current.page==='kufr')renderKufr();}
});
