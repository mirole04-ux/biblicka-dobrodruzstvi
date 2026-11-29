'use strict';
// Jericho 2.0: nové originální herní zpracování nad historickou databází otázek.
let jerichoGame=null,jerichoMute=false,jerichoAudio=null;
const JERICHO_LENGTH=21;
const jerichoNames=['Dobrodruh 1','Dobrodruh 2','Dobrodruh 3','Dobrodruh 4','Dobrodruh 5','Dobrodruh 6'];
const jerichoColors=['#e9a943','#66cbdb','#a899f8','#f0849b','#8ddc76','#d59dec'];
let jerichoSetupPlayers=2,jerichoSetupMode='all';
function jerichoSound(which){
 if(jerichoMute)return;
 try{
  const AC=window.AudioContext||window.webkitAudioContext;
  if(!AC)return;
  jerichoAudio=jerichoAudio||new AC();const c=jerichoAudio;
  if(c.state==='suspended')c.resume().catch(()=>{});
  const now=c.currentTime;
  const seq=which==='win'?[[392,0,.22],[523.25,.24,.22],[659.25,.48,.24],[783.99,.75,.46],[1046.5,1.25,.58]]:which==='good'?[[660,0,.12],[880,.14,.22]]:[[277,0,.12],[220,.12,.23]];
  seq.forEach(([f,t,d])=>{
   const osc=c.createOscillator(),gain=c.createGain();osc.type=which==='win'?'triangle':'sine';osc.frequency.setValueAtTime(f,now+t);
   gain.gain.setValueAtTime(.0001,now+t);gain.gain.exponentialRampToValueAtTime(which==='win'?.09:.12,now+t+.025);gain.gain.exponentialRampToValueAtTime(.0001,now+t+d);
   osc.connect(gain);gain.connect(c.destination);osc.start(now+t);osc.stop(now+t+d+.02);
  });
 }catch(e){/* nesmí zastavit hru */}
}
function jerichoQuestionsAvailable(level){
 const filtered=jerichoOriginalQuestions.filter(q=>q.level===level);
 if(jerichoSetupMode!=='jericho')return filtered;
 // Režim Jericho: téma Jozue, Rachab, Jericho, přechod Jordánu.
 const re=/jerich|jozue|rachab|jord[aá]n|zvěd|hradby|obch[aá]ze|gilg[aá]l/i;
 const pool=filtered.filter(q=>re.test(q.question+' '+q.reference));
 return pool.length?pool:filtered;
}
function jerichoNextQuestion(level){
 const pool=jerichoQuestionsAvailable(level);
 const used=jerichoGame?.used||new Set();
 let choices=pool.filter(q=>!used.has(q.uid));
 if(!choices.length){used.clear();choices=pool;}
 const q=choices[Math.floor(Math.random()*choices.length)];
 used.add(q.uid);return q;
}
function jerichoInitial(){jerichoGame=null;jerichoSetupPlayers=2;jerichoSetupMode='all';renderJericho();}
function jerichoStart(){
 const names=Array.from(document.querySelectorAll('[data-jericho-name]')).slice(0,jerichoSetupPlayers).map((el,i)=>el.value.trim().slice(0,22)||`Hráč ${i+1}`);
 jerichoGame={players:names.map((name,i)=>({name,color:jerichoColors[i],position:0,score:0,correct:0,turns:0})),turn:0,phase:'choose',level:1,q:null,selected:null,won:false,used:new Set(),round:1};
 jerichoSound('good');renderJericho();
}
function jerichoPickLevel(level){if(!jerichoGame||jerichoGame.phase!=='choose')return;jerichoGame.level=level;jerichoGame.q=jerichoNextQuestion(level);jerichoGame.selected=null;jerichoGame.phase='question';renderJericho();}
function jerichoAnswer(option){
 const g=jerichoGame;if(!g||g.phase!=='question'||g.selected!==null)return;
 g.selected=option;g.phase='answer';
 const player=g.players[g.turn];player.turns++;
 if(option===g.q.correct){player.position=Math.min(JERICHO_LENGTH,player.position+g.level);player.score+=g.level*100;player.correct++;jerichoSound(player.position>=JERICHO_LENGTH?'win':'good');if(player.position>=JERICHO_LENGTH){g.phase='won';g.won=true;}}
 else jerichoSound('bad');
 renderJericho();
}
function jerichoNextTurn(){const g=jerichoGame;if(!g||g.phase!=='answer')return;g.turn=(g.turn+1)%g.players.length;if(g.turn===0)g.round++;g.phase='choose';g.selected=null;g.q=null;renderJericho();}
function jerichoEscape(s){return escapeHtml(String(s));}
function jerichoFigure(p,i){const pct=Math.min(100,p.position/JERICHO_LENGTH*100);return `<div class="jericho-runner" style="left:${Math.min(95,2+pct*.93)}%;--runner-color:${p.color};--runner-row:${i}" title="${jerichoEscape(p.name)}"><span>${i+1}</span></div>`;}
function jerichoBoard(){
 const g=jerichoGame;
 const runners=g?g.players.map(jerichoFigure).join(''):'';
 const steps=Array.from({length:22},(_,i)=>`<div class="jericho-step ${i===0?'start':''} ${i===JERICHO_LENGTH?'end':''}"><span>${i===0?'🏕️':i===JERICHO_LENGTH?'🏰':i}</span></div>`).join('');
 const wall=g?.won?'broken':'';
 return `<div class="jericho-scene"><div class="jericho-sun"></div><div class="jericho-mountains"></div><div class="jericho-cloud a"></div><div class="jericho-cloud b"></div><div class="jericho-city ${wall}"><span class="jericho-city-name">JERICHO</span><div class="jericho-towers"><i></i><i></i><i></i></div><div class="jericho-wall"><div class="brickline"></div><div class="brickline"></div><div class="brickline"></div></div><div class="jericho-dust"></div></div><div class="jericho-path"></div><div class="jericho-runners">${runners}</div><div class="jericho-road-label">⛺ Izraelský tábor <strong>→</strong> Hradby Jericha 🏰</div></div><div class="jericho-board-path">${steps}</div>`;
}
function renderJericho(){
 if(!jerichoGame){
  app.innerHTML=`<button class="back" data-page="play-hub">← Hry a výzvy</button><section class="jericho-start"><div class="jericho-prelude"><span>🎺 VELKÁ BIBLICKÁ VÝPRAVA</span><h1>CESTA DO JERICHA</h1><p>Vydejte se na cestu, odpovídejte na otázky a dorazte k hradbám jako první!</p></div>${jerichoBoard()}<div class="jericho-setup"><h2>⚔️ Připravit výpravu</h2><p>Hrajte střídavě na jednom mobilu nebo tabletu. Každý si volí obtížnost otázky podle vlastní odvahy.</p><div class="jericho-switch"><strong>Počet hráčů</strong><div>${[1,2,3,4,5,6].map(n=>`<button data-jericho-players="${n}" class="${jerichoSetupPlayers===n?'selected':''}">${n}</button>`).join('')}</div></div><div class="jericho-names">${Array.from({length:jerichoSetupPlayers},(_,i)=>`<label><span style="color:${jerichoColors[i]}">●</span> Hráč ${i+1}<input data-jericho-name="${i}" maxlength="22" placeholder="Jméno hráče" value="${jerichoEscape(jerichoNames[i]||'')}"></label>`).join('')}</div><div class="jericho-switch"><strong>Výběr otázek</strong><div><button data-jericho-mode="all" class="${jerichoSetupMode==='all'?'selected':''}">📖 Celá Bible</button><button data-jericho-mode="jericho" class="${jerichoSetupMode==='jericho'?'selected':''}">🏰 Cesta k Jerichu</button></div><small>Výběr Jericho používá tematicky odpovídající otázky z původní databáze, u chybějící obtížnosti doplňuje otázky z celé Bible.</small></div><div class="jericho-actions"><button data-jericho-start class="jericho-primary">🎺 VYRAZIT NA CESTU</button><button class="jericho-mute" data-jericho-mute>${jerichoMute?'🔇 Zapnout zvuky':'🔊 Ztlumit zvuky'}</button></div></div><p class="jericho-credit">Nová hra inspirovaná původním Jerichem pro DOS. Historické otázky pocházejí z tvých souborů a ještě potřebují jazykovou a biblickou revizi.</p></section>`;
  return;
 }
 const g=jerichoGame,p=g.players[g.turn];
 const scoreboard=`<div class="jericho-scores">${g.players.map((pl,i)=>`<div class="jericho-score ${g.turn===i?'current':''}" style="--player-color:${pl.color}"><div class="jericho-score-head"><span class="jericho-avatar">${i+1}</span><strong>${jerichoEscape(pl.name)}</strong></div><span>🏅 ${pl.score} bodů</span><small>📍 ${pl.position}/${JERICHO_LENGTH} kroků</small></div>`).join('')}</div>`;
 let panel='';
 if(g.phase==='choose')panel=`<div class="jericho-turnhead">🎯 Na tahu je <strong>${jerichoEscape(p.name)}</strong><small>Kolo ${g.round} · Vyber obtížnost</small></div><div class="jericho-difficulties">${[[1,'Lehká','1 krok','100 bodů','🌿'],[2,'Střední','2 kroky','200 bodů','⚔️'],[3,'Těžká','3 kroky','300 bodů','🔥']].map(([lv,label,move,points,em])=>`<button data-jericho-level="${lv}" class="difficulty-${lv}"><span>${em}</span><strong>${label}</strong><small>${move}</small><small>${points}</small></button>`).join('')}</div><p class="jericho-tip">Nesprávná odpověď tě nevrací zpátky. Jen předáš tah dalšímu hráči.</p>`;
 else if(g.phase==='question'||g.phase==='answer'){
  const q=g.q;panel=`<div class="jericho-question-head"><span>${['','🌿 LEHKÁ','⚔️ STŘEDNÍ','🔥 TĚŽKÁ'][g.level]} · Otázka z originálu</span><strong>${jerichoEscape(p.name)}</strong></div><h2 class="jericho-question">${jerichoEscape(q.question)}</h2><div class="jericho-question-actions"><button data-jericho-read>🔊 Přečíst otázku</button><span>📖 ${jerichoEscape(q.reference)}</span></div><div class="jericho-answer-grid">${q.options.map((ans,i)=>`<button data-jericho-answer="${i}" ${g.phase==='answer'?'disabled':''} class="${g.phase==='answer'&&i===q.correct?'right':g.phase==='answer'&&i===g.selected?'wrong':''}"><span>${'ABCD'[i]}</span>${jerichoEscape(ans)}</button>`).join('')}</div>${g.phase==='answer'?`<div class="jericho-result ${g.selected===q.correct?'success':'failure'}"><strong>${g.selected===q.correct?'✨ Správně! Postupuješ o '+g.level+' krok'+(g.level===1?'':g.level===2?'y':'y')+' vpřed.':'To nevadí! Správná odpověď je '+jerichoEscape(q.options[q.correct])+'.'}</strong><p>${jerichoEscape(q.reference)}</p></div><button class="jericho-primary" data-jericho-next>Další hráč →</button>`:''}`;
 }
 else if(g.phase==='won')panel=`<section class="jericho-victory"><div class="jericho-confetti">🎉 ✨ 🎺 ✨ 🎉</div><h2>HRADBY JERICHA PADLY!</h2><p>🏆 Vítězem se stává <strong>${jerichoEscape(p.name)}</strong>!</p><p>Získal(a) ${p.score} bodů a odpověděl(a) správně ${p.correct}×.</p><button class="jericho-primary" data-jericho-reset>Nová výprava ↻</button></section>`;
 app.innerHTML=`<button class="back" data-page="play-hub">← Hry a výzvy</button><section class="jericho-game"><div class="jericho-game-heading"><h1>🏰 Cesta do Jericha</h1><button class="jericho-mute" data-jericho-mute>${jerichoMute?'🔇 Zvuk vypnut':'🔊 Zvuk zapnut'}</button></div>${jerichoBoard()}${scoreboard}<div class="jericho-play-panel">${panel}</div><button class="jericho-small-reset" data-jericho-reset>↻ Nová hra</button></section>`;
}
function jerichoHandleClick(button){
 const action=button.dataset;
 if(action.jerichoPlayers){document.querySelectorAll('[data-jericho-name]').forEach(el=>jerichoNames[Number(el.dataset.jerichoName)]=el.value);jerichoSetupPlayers=Number(action.jerichoPlayers);renderJericho();return;}
 if(action.jerichoMode){document.querySelectorAll('[data-jericho-name]').forEach(el=>jerichoNames[Number(el.dataset.jerichoName)]=el.value);jerichoSetupMode=action.jerichoMode;renderJericho();return;}
 if('jerichoMute' in action){jerichoMute=!jerichoMute;renderJericho();return;}
 if('jerichoStart' in action){jerichoStart();return;}
 if(action.jerichoLevel){jerichoPickLevel(Number(action.jerichoLevel));return;}
 if('jerichoAnswer' in action){jerichoAnswer(Number(action.jerichoAnswer));return;}
 if('jerichoRead' in action){const q=jerichoGame?.q;if(q)speakCzech(q.question+' '+q.options.map((x,i)=>'Odpověď '+('ABCD'[i])+': '+x).join('. '),button);return;}
 if('jerichoNext' in action){jerichoNextTurn();return;}
 if('jerichoReset' in action){jerichoInitial();return;}
}
