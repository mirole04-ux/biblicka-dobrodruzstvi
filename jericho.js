'use strict';
// Jericho 2.0 – vlastní vizuální zpracování historických biblických otázek.
const JERICHO_LENGTH=48;
const JERICHO_SAVE='biblicka-jericho-v2-save';
const JERICHO_RECORDS='biblicka-jericho-v2-records';
const JERICHO_RECENT='biblicka-jericho-v42-recent';
const JERICHO_DECKS='biblicka-jericho-question-decks-v43';
const jerichoRegions=['Tábor Izraelců','Kamenitá stezka','Jordánské údolí','Před Jerichem'];
const jerichoColors=['#ffb74c','#78d4f2','#dc9cfb','#91d77a','#f28eaa','#f3d782'];
const jerichoPeople=[
 {name:'Pastýř',sex:'m',skin:'#d6a377',hair:'#48271d',robe:'#4b84b4',cloak:'#d5b980',hat:0,beard:1},
 {name:'Poutník',sex:'m',skin:'#c6885d',hair:'#3b261c',robe:'#c76f42',cloak:'#eac997',hat:1,beard:0},
 {name:'Mladý posel',sex:'m',skin:'#e9b789',hair:'#40291e',robe:'#5b9068',cloak:'#c8ba7f',hat:0,beard:0},
 {name:'Písař',sex:'m',skin:'#c79267',hair:'#33211b',robe:'#a67fcd',cloak:'#e5d5bd',hat:1,beard:1},
 {name:'Strážce',sex:'m',skin:'#dbaa82',hair:'#3c2920',robe:'#965d44',cloak:'#c6c0ae',hat:0,beard:1},
 {name:'Řemeslník',sex:'m',skin:'#be825e',hair:'#3d2e23',robe:'#d5a157',cloak:'#5a879c',hat:1,beard:0},
 {name:'Poutnice',sex:'f',skin:'#efbd90',hair:'#603a23',robe:'#cb6e72',cloak:'#f7ddb1',hat:0,beard:0},
 {name:'Pastýřka',sex:'f',skin:'#cb966d',hair:'#392620',robe:'#547fba',cloak:'#e9cb95',hat:1,beard:0},
 {name:'Cestovatelka',sex:'f',skin:'#e1ab7b',hair:'#4b3229',robe:'#926ac0',cloak:'#e1c8b6',hat:0,beard:0},
 {name:'Žena s košíkem',sex:'f',skin:'#d29b72',hair:'#2e231b',robe:'#a76b4b',cloak:'#d4c6a7',hat:1,beard:0},
 {name:'Mladá Izraelka',sex:'f',skin:'#e4b18b',hair:'#6e4327',robe:'#599682',cloak:'#e0ad80',hat:0,beard:0},
 {name:'Písařka',sex:'f',skin:'#bb845e',hair:'#35231d',robe:'#a96e9c',cloak:'#e1c8ac',hat:1,beard:0}
];
let jerichoGame=null,jerichoMute=false,jerichoAudio=null,jerichoSetupPlayers=2,jerichoSetupMode='all',jerichoSetupAudience='kids',jerichoSetupIndex=0;
let jerichoSetupNames=Array.from({length:6},()=> '');
let jerichoSetupPeople=[0,6,2,8,4,10];
let jerichoMoving=false,jerichoTimer=null,jerichoWallFall=false,jerichoShowHistory=false,jerichoAdvanceTimer=null,jerichoStepTimer=null,jerichoVictoryStage='idle',jerichoVictoryTimers=[];
function jEsc(s){return escapeHtml(String(s??''));}
function jStore(key,val){try{localStorage.setItem(key,JSON.stringify(val));}catch(e){}}
function jLoad(key){try{return JSON.parse(localStorage.getItem(key)||'null');}catch(e){return null}}
function jSave(){if(!jerichoGame)return;const g=jerichoGame;jStore(JERICHO_SAVE,{...g,used:[...g.used],savedAt:Date.now()});}
function jRestore(){const g=jLoad(JERICHO_SAVE);if(!g||!Array.isArray(g.players)||!g.players.length||!['choose','question','result','moving','victory'].includes(g.phase))return null;
 g.used=new Set(g.used||[]);g.players=g.players.map(p=>({...p,correct:p.correct||0,wrong:p.wrong||0,bonusWins:p.bonusWins||0,points:p.points||0,position:p.position||0}));g.correctSinceBonus=g.correctSinceBonus||0;if(g.phase==='moving')g.phase='choose';return g;}
function jRecent(){try{const data=JSON.parse(localStorage.getItem(JERICHO_RECENT)||"[]");return Array.isArray(data)?data:[]}catch(e){return []}}
function jRemember(uid){const fresh=[uid,...jRecent().filter(id=>id!==uid)].slice(0,160);try{localStorage.setItem(JERICHO_RECENT,JSON.stringify(fresh))}catch(e){}}
function jDeckRead(){const data=jLoad(JERICHO_DECKS);return data&&typeof data==='object'?data:{};}
function jDeckWrite(decks){jStore(JERICHO_DECKS,decks);}
function jShuffle(arr){const a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function jShuffleAnswers(q){
 const answers=q.options.map((text,i)=>({text,correct:i===q.correct}));
 const mixed=jShuffle(answers);
 return {...q,options:mixed.map(a=>a.text),correct:mixed.findIndex(a=>a.correct)};
}
function jEndVictoryTimers(){jerichoVictoryTimers.forEach(clearTimeout);jerichoVictoryTimers=[];}
function jClearTimers(){if(jerichoAdvanceTimer)clearTimeout(jerichoAdvanceTimer);if(jerichoStepTimer)clearInterval(jerichoStepTimer);jerichoAdvanceTimer=null;jerichoStepTimer=null;}
function jStats(p){const n=p.correct+p.wrong;return n?Math.round(p.correct/n*100):0;}
function jSound(type){
 if(jerichoMute)return;
 try{
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  jerichoAudio=jerichoAudio||new AC();const c=jerichoAudio;if(c.state==='suspended')c.resume().catch(()=>{});
  const now=c.currentTime;
  let notes={good:[[523,0,.13],[659,.13,.14],[784,.28,.2]],bad:[[360,0,.14],[270,.16,.26]],bonus:[[440,0,.17],[554,.18,.17],[659,.36,.17],[880,.54,.38]],step:[[145,0,.09]],horn:[[196,0,1.4],[293,0,1.4],[392,.15,1.25],[440,.4,1.3],[523,.75,1.3],[392,1.1,1.5],[587,1.35,1.5],[784,1.65,1.8]],victory:[[523,0,.16],[659,.18,.16],[784,.36,.2],[1046,.58,.6]],tap:[[740,0,.05]]}[type]||[];
  notes.forEach(([freq,delay,dur])=>{
   const o=c.createOscillator(),v=c.createGain();o.type=type==='horn'?'sawtooth':type==='step'?'triangle':'sine';o.frequency.setValueAtTime(freq,now+delay);
   v.gain.setValueAtTime(.0001,now+delay);v.gain.linearRampToValueAtTime(type==='horn'?.045:type==='step'?.04:.105,now+delay+.025);v.gain.exponentialRampToValueAtTime(.0001,now+delay+dur);
   const filter=c.createBiquadFilter();filter.type='lowpass';filter.frequency.value=type==='horn'?900:3800;
   o.connect(filter);filter.connect(v);v.connect(c.destination);o.start(now+delay);o.stop(now+delay+dur+.02);
  });
  if(type==='crack'){
   const buffer=c.createBuffer(1,Math.floor(c.sampleRate*.65),c.sampleRate),a=buffer.getChannelData(0);
   for(let i=0;i<a.length;i++){const t=i/c.sampleRate;a[i]=(Math.random()*2-1)*.25*Math.pow(1-t/.65,2);}
   const src=c.createBufferSource(),gain=c.createGain(),filter=c.createBiquadFilter();src.buffer=buffer;filter.type='lowpass';filter.frequency.value=680;gain.gain.value=.55;src.connect(filter);filter.connect(gain);gain.connect(c.destination);src.start(now);
  }
  if(type==='crash'){
   const sample=Math.floor(c.sampleRate*2.5),buffer=c.createBuffer(1,sample,c.sampleRate),a=buffer.getChannelData(0);
   for(let i=0;i<sample;i++){const t=i/c.sampleRate;a[i]=(Math.random()*2-1)*(0.17*Math.exp(-2.3*t))*(1+Math.sin(32*t)*.3);}
   const source=c.createBufferSource();source.buffer=buffer;const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=500;source.connect(f);const v=c.createGain();v.gain.value=.38;f.connect(v);v.connect(c.destination);source.start(now);
   [[95,.2,.9],[75,.72,1.1],[52,1.22,1.1]].forEach(([freq,delay,dur])=>{const o=c.createOscillator(),gain=c.createGain();o.type='triangle';o.frequency.value=freq;gain.gain.setValueAtTime(.0001,now+delay);gain.gain.linearRampToValueAtTime(.17,now+delay+.07);gain.gain.exponentialRampToValueAtTime(.0001,now+delay+dur);o.connect(gain);gain.connect(c.destination);o.start(now+delay);o.stop(now+delay+dur+.1);});
  }
 }catch(e){}
}
function jFigure(index,large=false){
 const v=jerichoPeople[index]||jerichoPeople[0];const f=v.sex==='f';
 return `<svg class="j-figure ${large?'j-big':''}" viewBox="0 0 95 155" role="img" aria-label="${jEsc(v.name)}" xmlns="http://www.w3.org/2000/svg">
 <ellipse cx="48" cy="149" rx="29" ry="5" fill="#182320" opacity=".3"/>
 <path d="M28 125 L24 143 35 145 43 126 M57 126 L61 144 72 143 65 120" stroke="#65402d" stroke-width="12" stroke-linejoin="round" fill="none"/>
 <path d="M19 142q10-4 18 0v7H19z M58 142q10-4 17 0v7H58z" fill="#482f24"/>
 <path d="M28 56 Q45 49 65 56 L77 128 Q48 137 18 128 Z" fill="${v.robe}" stroke="#65452e" stroke-width="3"/>
 <path d="M27 62Q45 72 60 61L77 129Q62 126 50 132Q42 95 27 62" fill="${v.cloak}" opacity=".87"/>
 <path d="M23 66 L13 98 M69 67 L83 97" stroke="${v.skin}" stroke-width="12" stroke-linecap="round"/>
 <path d="M30 53Q22 39 27 19Q38 5 52 12Q69 14 68 41L65 57" fill="${v.hair}"/>
 ${f?`<path d="M27 20Q47 -1 67 21 L75 93 64 90 61 41 33 39 27 85 18 90Z" fill="${v.hat?v.cloak:v.hair}" opacity=".95"/>`:''}
 <ellipse cx="47" cy="35" rx="21" ry="26" fill="${v.skin}" stroke="#734b33" stroke-width="2"/>
 <path d="M26 28Q31 8 49 10Q64 10 69 30Q55 23 45 21Q34 34 26 28" fill="${v.hair}"/>
 ${v.hat?`<path d="M22 21Q47 -4 72 21Q56 29 22 21" fill="${v.cloak}" stroke="#785a3b" stroke-width="2"/>`:''}
 ${v.beard?`<path d="M30 41 Q39 62 46 61Q60 59 65 40Q50 51 30 41" fill="${v.hair}" opacity=".9"/>`:''}
 <circle cx="39" cy="33" r="2.3" fill="#2a231e"/><circle cx="56" cy="33" r="2.3" fill="#2a231e"/>
 <path d="M43 46 Q49 50 55 46" stroke="#8d4c43" stroke-width="2" fill="none" stroke-linecap="round"/>
 <path d="M32 80Q48 89 64 81" stroke="#784f36" stroke-width="5" fill="none"/><path d="M45 62L54 130" stroke="#f1d4a0" stroke-width="3" opacity=".85"/>
 </svg>`;
}
// Cesty se ladí podle skutečných obrazových podkladů: figurka má chodidla
// přímo na kamenné stezce. Každá ze čtyř krajin má vlastní souřadnice.
// V42: trasy jsou měřené na skutečných ilustracích (relativní souřadnice).
// Rozměry krajiny musí vždy odpovídat celé ilustraci, nikdy background-size:cover.
const jPaths=[
 [{x:13,y:96},{x:22,y:95},{x:32,y:94},{x:42,y:91},{x:52,y:85},{x:61,y:80},{x:70,y:75},{x:77,y:69},{x:74,y:65},{x:69,y:63},{x:70,y:60},{x:75,y:58}],
 [{x:39,y:97},{x:46,y:92},{x:53,y:86},{x:59,y:81},{x:65,y:77},{x:67,y:73},{x:63,y:69},{x:57,y:66},{x:54,y:63},{x:57,y:59},{x:65,y:56},{x:71,y:53}],
 [{x:15,y:97},{x:24,y:95},{x:33,y:93},{x:40,y:90},{x:46,y:86},{x:50,y:83},{x:52,y:80},{x:55,y:77},{x:59,y:74},{x:62,y:69},{x:65,y:66},{x:69,y:62}],
 [{x:34,y:97},{x:42,y:93},{x:50,y:89},{x:58,y:85},{x:65,y:80},{x:69,y:75},{x:65,y:71},{x:60,y:67},{x:60,y:63},{x:63,y:60},{x:67,y:58},{x:70,y:55}]
];
function jRegionFor(position){return Math.min(3,Math.max(0,Math.floor(Math.max(0,position-1)/12)));}
function jLocalFor(position){return Math.max(0,Math.min(12,position-jRegionFor(position)*12));}
// Catmull-Rom: plynulá křivka procházející přímo zadanými body cesty.
function jTrack(region,t){
 const path=jPaths[region];const u=Math.max(0,Math.min(path.length-1,t));const i=Math.min(path.length-2,Math.floor(u)),q=u-i;
 const a=path[Math.max(0,i-1)],b=path[i],c=path[i+1],d=path[Math.min(path.length-1,i+2)];
 const interp=k=>.5*((2*b[k])+(-a[k]+c[k])*q+(2*a[k]-5*b[k]+4*c[k]-d[k])*q*q+(-a[k]+3*b[k]-3*c[k]+d[k])*q*q*q);
 return {x:interp('x'),y:interp('y')};
}
function jPosition(pos,slot=0){
 const region=jRegionFor(pos),local=jLocalFor(pos);
 // Více postav na stejném políčku stojí za sebou na STEJNÉ cestě.
 const t=Math.max(0,Math.min(11,local/12*11-slot*.11));
 const pt=jTrack(region,t),prev=jTrack(region,Math.max(0,t-.16)),next=jTrack(region,Math.min(11,t+.16));
 const dx=next.x-prev.x,dy=(next.y-prev.y)*.563;
 const heading=Math.atan2(dy,dx)*180/Math.PI;
 return {x:pt.x,y:pt.y,heading,side:dx<0?-1:1};
}

function jPoseFigure(index,pose){
 if(pose==='front')return jFigure(index);
 const v=jerichoPeople[index]||jerichoPeople[0],woman=v.sex==='f';
 const flip=pose==='side-left'?'translate(95 0) scale(-1 1)':'';
 if(pose==='back')return `<svg class="j-figure" viewBox="0 0 95 155" role="img" aria-label="${jEsc(v.name)} zezadu" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="46" cy="149" rx="26" ry="5" fill="#19201c" opacity=".34"/>
  <path d="M32 119L27 142M59 119L64 142" stroke="#67452d" stroke-width="12" stroke-linecap="round"/>
  <path d="M21 142h18v7H20zM56 142h18v7H56z" fill="#433026"/>
  <path d="M29 57Q45 50 65 57L75 128Q48 137 19 128Z" fill="${v.robe}" stroke="#694930" stroke-width="3"/>
  <path d="M28 59Q48 71 65 58L78 129Q49 139 18 129Z" fill="${v.cloak}" stroke="#75543c" stroke-width="2"/>
  <path d="M25 67L14 95M70 67L81 95" stroke="${v.skin}" stroke-width="11" stroke-linecap="round"/>
  <ellipse cx="47" cy="35" rx="20" ry="25" fill="${v.skin}" stroke="#684b38" stroke-width="2"/>
  <path d="M26 23Q28 4 48 8Q69 10 69 29L64 55Q44 65 29 52Z" fill="${v.hair}"/>
  ${woman?`<path d="M27 29Q22 51 24 96L35 91 37 45M67 28Q76 59 72 94L61 91 58 44" fill="${v.hair}"/>`:''}
  ${v.hat?`<path d="M21 19Q46 -4 73 19L68 29Q45 23 25 29Z" fill="${v.cloak}" stroke="#785a3b" stroke-width="2"/>`:''}
  <path d="M42 66L47 124" stroke="#fff1d2" stroke-width="2" opacity=".6"/></svg>`;
 return `<svg class="j-figure" viewBox="0 0 95 155" role="img" aria-label="${jEsc(v.name)} z profilu" xmlns="http://www.w3.org/2000/svg"><g transform="${flip}">
 <ellipse cx="47" cy="149" rx="27" ry="5" fill="#19201c" opacity=".34"/>
 <path d="M34 123L29 143M59 123L63 143" stroke="#67452d" stroke-width="12" stroke-linecap="round"/>
 <path d="M22 143h19v7H20zM56 143h21v7H56z" fill="#433026"/>
 <path d="M29 57Q46 48 61 59L72 128Q50 136 23 130Z" fill="${v.robe}" stroke="#694930" stroke-width="3"/>
 <path d="M29 61Q48 71 64 60L73 130Q60 126 47 133Z" fill="${v.cloak}"/>
 <path d="M27 70L16 98" stroke="${v.skin}" stroke-width="11" stroke-linecap="round"/>
 <ellipse cx="47" cy="35" rx="18" ry="24" fill="${v.skin}" stroke="#684b38" stroke-width="2"/>
 <path d="M30 19Q38 5 54 11Q65 15 65 31L55 26 45 18Z" fill="${v.hair}"/>
 ${woman?`<path d="M32 21Q30 41 29 85L37 87 40 47M59 22Q67 42 65 80L55 83 55 42" fill="${v.hair}"/>`:''}
 ${v.hat?`<path d="M28 22Q46 0 66 22Q49 29 28 22" fill="${v.cloak}" stroke="#785a3b" stroke-width="2"/>`:''}
 ${v.beard?`<path d="M49 44Q59 58 66 43L57 53Z" fill="${v.hair}"/>`:''}
 <path d="M64 37L74 43 62 47Z" fill="${v.skin}" stroke="#84543b" stroke-width="1"/>
 <circle cx="58" cy="34" r="2" fill="#272019"/>
 <path d="M42 82L58 128" stroke="#fff1d2" stroke-width="2" opacity=".7"/>
 </g></svg>`;
}
function jDirection(position){
 const r=jRegionFor(position),local=jLocalFor(position),t=Math.max(0,Math.min(11,local/12*11));
 const a=jTrack(r,Math.max(0,t-.24)),b=jTrack(r,Math.min(11,t+.24));
 const dx=b.x-a.x,dy=(b.y-a.y)*1.78;
 return dy < -Math.abs(dx)*.45?'back':dy > Math.abs(dx)*.5?'front':dx<0?'side-left':'side-right';
}

function jPlayerCard(p,i,active){return `<div class="j-score ${active?'active':''}" style="--pcolor:${p.color}"><span class="j-score-fig">${jFigure(p.person)}</span><div><strong>${jEsc(p.name)}</strong><small>👣 ${p.position}/48 · ⭐ ${p.points}</small><small>✓ ${p.correct} · ✕ ${p.wrong} · ${jStats(p)} %</small></div></div>`;}
function jScene(){
 const g=jerichoGame,region=g?jRegionFor(g.players[g.turn].position):0,active=g?.turn||0;
 const finale=g?.phase==='victory',ruins=finale&&jerichoVictoryStage==='ruins';
 let visible=g?g.players.map((p,i)=>({p,i})).filter(({p})=>jRegionFor(p.position)===region):[];
 if(ruins)visible=g.players.map((p,i)=>({p,i})).filter(({p})=>p.position>=JERICHO_LENGTH);
 const fig=visible.map(({p,i},j)=>{
   const xy=ruins?{x:45+j*10-(visible.length-1)*5,y:91,side:1,heading:0}:jPosition(p.position,i);
   const pose=ruins?'back':jDirection(p.position);
   return `<div class="j-walker ${i===active?'j-active':''} ${jerichoMoving&&i===active?'walking':''} j-pose-${pose} ${ruins?'j-arrived':''}" style="left:${xy.x}%;top:${xy.y}%;--pcolor:${p.color};--j-facing:${xy.side};--j-lean:${Math.max(-9,Math.min(9,xy.heading/5))}deg;z-index:${15+i}"><span class="j-walker-name">${jEsc(p.name)}</span>${jPoseFigure(p.person,pose)}<span class="j-walker-foot">${p.position}</span></div>`;
 }).join('');
 const route=!finale?Array.from({length:12},(_,i)=>{const pt=jTrack(region,i);return `<i class="j-road-stone" style="left:${pt.x}%;top:${pt.y}%"></i>`}).join(''):'';
 const bg=ruins?'assets/jericho-ruins.svg':`assets/jericho-land-${region+1}.webp`;
 const crack=finale&&['cracking','falling','dust'].includes(jerichoVictoryStage)?`<svg class="j-crack-overlay" viewBox="0 0 836 470" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="#382318" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M470 125l-22 28 16 19 -38 28 17 18 -25 28"/><path d="M630 85l-20 30 18 21 -34 26 19 23 -16 28"/><path d="M280 167l30 17 -16 21 22 17 -19 29"/><path d="M748 62l-16 30 20 24 -13 22 11 34"/></g><g fill="none" stroke="#ffe0a2" stroke-width="2" opacity=".8"><path d="M473 125l-22 28 16 19 -38 28 17 18 -25 28"/><path d="M633 85l-20 30 18 21 -34 26 19 23 -16 28"/></g></svg>`:'';
 const bricks=finale&&['falling','dust'].includes(jerichoVictoryStage)?Array.from({length:21},(_,n)=>{
  const x=24+(n*37)%70,y=13+(n*17)%30,delay=(n%8)*.11,dx=((n*19)%45)-22;
  return `<i class="j-big-block" style="--bx:${x}%;--by:${y}%;--delay:${delay}s;--dx:${dx}px;--rotation:${(n*37)%320-160}deg"></i>`;
 }).join(''):'';
 const dust=finale&&jerichoVictoryStage==='dust'?'<div class="j-full-dust" aria-hidden="true"></div>':'';
 const title=finale?['horn','cracking','falling','dust','ruins'].includes(jerichoVictoryStage)?{horn:'🎺 Troubení rohů…',cracking:'⚡ Hradby praskají!',falling:'💥 Hradby se hroutí!',dust:'',ruins:'🏰 Hradby Jericha padly!'}[jerichoVictoryStage]:'':'';
 return `<div class="j-landscape ${ruins?'j-final-ruins':''} ${finale?'j-final-stage j-stage-'+jerichoVictoryStage:''}" style="background-image:url('${bg}')"><div class="j-vignette"></div><div class="j-stage-tag"><strong>${region+1} / 4</strong> ${jerichoRegions[region]}</div><div class="j-stone-route">${route}</div>${crack}${bricks}${fig}${dust}${title?`<div class="j-final-caption" role="status">${title}</div>`:''}</div>`;
}
function jSaveSetupInputs(){document.querySelectorAll('[data-j-name]').forEach(el=>{jerichoSetupNames[Number(el.dataset.jName)]=el.value.slice(0,22)});}
function jRecords(){return jLoad(JERICHO_RECORDS)||[];}
function jStart(){jEndVictoryTimers();jerichoVictoryStage='idle';jSaveSetupInputs();jerichoGame={players:Array.from({length:jerichoSetupPlayers},(_,i)=>({name:jerichoSetupNames[i]?.trim()||`Hráč ${i+1}`,person:jerichoSetupPeople[i],color:jerichoColors[i],position:0,points:0,correct:0,wrong:0,bonusWins:0})),turn:0,round:1,phase:'choose',level:1,question:null,selected:null,bonus:false,move:0,used:new Set(),lastBonusPlayer:-1,correctSinceBonus:0,mode:jerichoSetupMode,audience:jerichoSetupAudience,createdAt:Date.now()};jerichoWallFall=false;jSave();jSound('tap');renderJericho();}
function jSetupPool(audience,mode,level=null){const source=audience==='kids'?jerichoKidsQuestions:jerichoOriginalQuestions;
 let qs=source.filter(q=>level===null||q.level===level);
 if(mode==='jericho')qs=qs.filter(q=>/jerich|jozue|rachab|jord[aá]n|zvěd|hradb|obch[aá]ze|gilg[aá]l/i.test(q.question+' '+q.reference));
 return qs;}
function jQPool(level){const g=jerichoGame;const qs=jSetupPool(g?.audience,g?.mode,level);
 // Pokud historický filtr nemá otázky dané obtížnosti, je nutné to říci už v nastavení.
 return qs;}

// Jeden promíchaný balíček pro každou kombinaci cílové skupiny, režimu a obtížnosti.
// Balíček přežívá novou partii i zavření prohlížeče; otázky se nevracejí, dokud nedojde.
function jNextQ(level){
 const pool=jQPool(level),g=jerichoGame;if(!pool.length)return null;
 const decks=jDeckRead(),key=[g.audience,g.mode,level].join(':');
 const ids=[...new Set(pool.map(q=>String(q.uid)))],valid=new Set(ids);
 const old=decks[key],recent=jRecent().map(String),recentSet=new Set(recent);
 // Each cycle contains every eligible ID exactly once. New bank entries join
 // the remaining cycle; old array-only storage is migrated without discarding it.
 let deck,known;
 if(Array.isArray(old)){
   deck=[...new Set(old.map(String).filter(id=>valid.has(id)))];
   known=new Set(ids.filter(id=>deck.includes(id)||recentSet.has(id)));
 }else if(old&&Array.isArray(old.remaining)&&Array.isArray(old.known)){
   deck=[...new Set(old.remaining.map(String).filter(id=>valid.has(id)))];
   known=new Set(old.known.map(String).filter(id=>valid.has(id)));
 }else{deck=[];known=new Set();}
 const additions=ids.filter(id=>!known.has(id));
 deck=jShuffle(additions.filter(id=>!deck.includes(id))).concat(deck);
 if(!deck.length){
   // Recent questions are placed last, not omitted from the new cycle.
   deck=jShuffle(ids.filter(id=>!recentSet.has(id))).concat(jShuffle(ids.filter(id=>recentSet.has(id))));
 }
 // Prefer questions not already shown in this match, then avoid the most
 // recent questions from other modes when the pool permits.
 const used=new Set([...g.used].map(String));
 let pick=deck.findIndex(id=>!used.has(id)&&!recentSet.has(id));
 if(pick<0)pick=deck.findIndex(id=>!used.has(id));
 if(pick<0)pick=0;
 const [id]=deck.splice(pick,1);
 decks[key]={remaining:deck,known:ids};jDeckWrite(decks);
 const source=pool.find(q=>String(q.uid)===id);
 if(!source)return null;
 g.used.add(source.uid);jRemember(source.uid);
 return jShuffleAnswers(source);
}
function jPickDifficulty(level){
 const g=jerichoGame;if(!g||g.phase!=='choose')return;
 g.level=level;g.bonus=false;jSound('tap');
 g.question=jNextQ(level);if(!g.question){g.phase='choose';return;}
 g.selected=null;g.phase='question';jSave();renderJericho();
}
function jAnswer(i){
 const g=jerichoGame;if(!g||g.phase!=='question')return;
 const p=g.players[g.turn];g.selected=i;g.phase='result';
 const ok=i===g.question.correct;p[ok?'correct':'wrong']++;
 // Bonus se losuje pouze u SPRÁVNÉ odpovědi. Po 7 správných odpovědích
 // bez bonusu je další bonus jistý; hráči tak nemusí čekat donekonečna.
 g.bonus=ok&&(Math.random()<.20||(g.correctSinceBonus||0)>=7);
 if(ok){g.correctSinceBonus=g.bonus?0:(g.correctSinceBonus||0)+1;}
 g.move=ok?(g.bonus?5:g.level):0;
 if(ok){p.points+=g.move;if(g.bonus)p.bonusWins++;}
 jSound(ok?(g.bonus?'bonus':'good'):'bad');jSave();renderJericho();
 // Po krátkém vyhodnocení se otázka sama schová a odhalí celou krajinu.
 // Vyhodnocení zůstává otevřené, dokud hráč ručně nestiskne Další.
 jerichoAdvanceTimer=null;
}
function jNext(){
 const g=jerichoGame;if(!g||g.phase!=='result'||jerichoMoving)return;
 jClearTimers();const p=g.players[g.turn];
 if(g.move<=0){jAdvance();return;}
 g.phase='moving';jerichoMoving=true;jSave();renderJericho();
 let steps=g.move;
 jerichoStepTimer=setInterval(()=>{
  if(jerichoGame!==g){jClearTimers();jerichoMoving=false;return;}
  p.position=Math.min(JERICHO_LENGTH,p.position+1);
  steps--;jSound('step');jSave();renderJericho();
  if(steps<=0||p.position>=JERICHO_LENGTH){
   jClearTimers();jerichoMoving=false;
   if(p.position>=JERICHO_LENGTH){g.phase='victory';jWallSequence();}
   else jAdvance();
  }
 },340);
}
function jAdvance(){
 const g=jerichoGame;jClearTimers();g.turn=(g.turn+1)%g.players.length;
 if(g.turn===0)g.round++;g.phase='choose';g.question=null;g.selected=null;
 g.bonus=false;g.move=0;jSave();renderJericho();
}
function jWallSequence(){
 jEndVictoryTimers();jerichoVictoryStage='horn';jerichoWallFall=false;
 jSound('horn');jSave();renderJericho();
 const g=jerichoGame;
 function phase(stage,ms,sound){
  jerichoVictoryTimers.push(setTimeout(()=>{
   if(jerichoGame!==g||g.phase!=='victory')return;
   jerichoVictoryStage=stage;if(sound)jSound(sound);
   if(stage==='ruins'){jerichoWallFall=true;jRecordsWrite();jSound('victory');}
   renderJericho();
  },ms));
 }
 phase('cracking',2500,'crack');
 phase('falling',4000,'crash');
 phase('dust',5400,null);
 phase('ruins',7900,null);
}
let jerichoRecorded=false;
function jRecordsWrite(){if(jerichoRecorded)return;jerichoRecorded=true;const g=jerichoGame;let scores=jRecords();scores.unshift({date:new Date().toLocaleDateString('cs-CZ'),players:g.players.map(p=>({name:p.name,correct:p.correct,wrong:p.wrong,position:p.position,points:p.points,bonusWins:p.bonusWins})),winner:g.players[g.turn].name});jStore(JERICHO_RECORDS,scores.slice(0,30));}
function jReset(){jEndVictoryTimers();jerichoVictoryStage='idle';jClearTimers();if(jerichoTimer)clearTimeout(jerichoTimer);jerichoGame=null;jerichoMoving=false;jerichoWallFall=false;jerichoRecorded=false;try{localStorage.removeItem(JERICHO_SAVE)}catch(e){}renderJericho();}
function jDifficulty(){return `<div class="j-difficulties">${[[1,'🌱 Lehká','1 krok'],[2,'⚔️ Střední','2 kroky'],[3,'🔥 Těžká','3 kroky']].map(([n,label,steps])=>`<button type="button" data-j-level="${n}" class="j-diff j-diff-${n}"><strong>${label}</strong><small>${steps} + ${n} bod${n===1?'':'y'}</small></button>`).join('')}</div>`;}
function jResultTable(){const g=jerichoGame;const rows=[...g.players].sort((a,b)=>b.position-a.position||b.points-a.points);return `<div class="j-end-table"><div class="j-end-row header"><span>Hráč</span><span>✓</span><span>✕</span><span>%</span><span>Body</span><span>Kroky</span></div>${rows.map((p,i)=>`<div class="j-end-row"><span>${i===0?'🏆 ':''}${jEsc(p.name)}</span><span>${p.correct}</span><span>${p.wrong}</span><span>${jStats(p)} %</span><span>${p.points}</span><span>${p.position}</span></div>`).join('')}</div>`;}
function jPanel(){const g=jerichoGame;if(!g)return '';const p=g.players[g.turn];if(g.phase==='choose')return `<div class="j-control-top"><span class="j-in-turn">Na tahu: <strong>${jEsc(p.name)}</strong></span><span>Kolo ${g.round} · vyber obtížnost</span></div>${jDifficulty()}<p class="j-hint">Správně → kroky vpřed. Špatně → zůstáváš stát. Zpět se nevrací.</p>`;
 if(g.phase==='victory'&&jerichoVictoryStage!=='ruins')return '<div class="j-final-wait">🎺 Sleduj, co se stane s hradbami…</div>';
 if(g.phase==='victory')return `<div class="j-victory"><h2>🏰 Hradby Jericha padly!</h2><p>🏆 Vítězí <strong>${jEsc(p.name)}</strong>! 🎺</p><p>Nejlepší úspěšnost: ${[...g.players].sort((a,b)=>jStats(b)-jStats(a))[0].name} (${Math.max(...g.players.map(jStats))} %)</p>${jResultTable()}<div class="j-control-actions"><button data-j-reset class="j-btn">Nová výprava</button></div></div>`;
 const q=g.question;if(!q)return '<p>Otázka se nepodařila načíst.</p>';
 if(g.phase==='moving')return '<div class="j-walk-message" role="status">👣 Postavička postupuje po cestě…</div>';
 let top=`<div class="j-control-top"><span class="j-in-turn">Hraje: <strong>${jEsc(p.name)}</strong></span><span>${['','Lehká','Střední','Těžká'][g.level]} · ${'+'+g.level+' kroků'}</span></div>`;
 let qs=`<div class="j-question-head"><h2>${jEsc(q.question)}</h2><button data-j-read title="Přečíst otázku">🔊</button></div><div class="j-answer-grid">${q.options.map((a,i)=>`<button data-j-answer="${i}" ${g.phase==='result'?'disabled':''} class="${g.phase==='result'&&i===q.correct?'correct':g.phase==='result'&&i===g.selected?'wrong':''}"><b>${'ABCD'[i]}</b><span>${jEsc(a)}</span></button>`).join('')}</div>`;
 if(g.phase==='result')qs+=`${g.bonus&&g.move===5?'<div class="j-bonus-burst" role="status">✨ BONUS +5 KROKŮ! ✨</div>':''}<div class="j-feedback ${g.selected===q.correct?'right':'bad'}"><strong>${g.selected===q.correct?'✅ Správně!':'❌ Tentokrát nevadí.'}</strong><span>Správná odpověď: <b>${jEsc(q.options[q.correct])}</b></span><span>📖 ${jEsc(q.reference||'Biblický odkaz neuveden')}</span>${typeof bdSourceLink==='function'?bdSourceLink(null,q.reference||'',false):''}<span>${g.move?`👣 Postupuješ o ${g.move} kroků. ${g.bonus?'🎉 Bonus!':''}`:'Zůstáváš na místě.'}</span></div><button class="j-btn j-next" data-j-next ${jerichoMoving?'disabled':''}>${jerichoMoving?'Postavička jde…':'Pokračovat →'}</button>`;
 return top+qs;}
function jStartScreen(){let rec=jRecords();const saved=jLoad(JERICHO_SAVE);
 const setup=Array.from({length:jerichoSetupPlayers},(_,i)=>`<div class="j-setup-person"><label>Hráč ${i+1}<input data-j-name="${i}" maxlength="22" value="${jEsc(jerichoSetupNames[i]||'')}" placeholder="Zadej jméno" autocomplete="off"></label><button data-j-person="${i}" title="Vybrat postavu">${jFigure(jerichoSetupPeople[i])}<small>${jEsc(jerichoPeople[jerichoSetupPeople[i]].name)} · změnit postavu</small></button></div>`).join('');
 return `<div class="j-start" style="background-image:linear-gradient(90deg,#162c28c7,#172b2438),url('assets/jericho-land-4.webp')"><div class="j-start-brand"><span class="j-overline">Biblická dobrodružství</span><h1>🏰 CESTA DO JERICHA</h1><p>Vyber postavy, odpovídej na otázky a dojdi jako první k hradbám!</p><div class="j-audience"><strong>Pro koho hrajeme?</strong><button data-j-audience="kids" class="${jerichoSetupAudience==='kids'?'selected':''}">🧒 Děti (7–14 let) · <span data-j-kids-count>${window.jerichoQuestionCount??'načítám…'}</span></button><button data-j-audience="adults" class="${jerichoSetupAudience==='adults'?'selected':''}">📖 Dospělí – původní otázky · ${jerichoOriginalQuestions.length}</button></div><div class="j-switch"><strong>Počet hráčů:</strong>${[1,2,3,4,5,6].map(n=>`<button data-j-players="${n}" class="${n===jerichoSetupPlayers?'selected':''}">${n}</button>`).join('')}</div><div class="j-players-setup">${setup}</div><div class="j-mode"><strong>Otázky:</strong><button data-j-mode="all" class="${jerichoSetupMode==='all'?'selected':''}">Celá Bible – ${jerichoSetupAudience==='kids'?'dětské příběhy':'původní otázky'}</button>${jerichoSetupAudience==='adults'?`<button data-j-mode="jericho" class="${jerichoSetupMode==='jericho'?'selected':''}">O Jerichu a Jozuovi</button>`:''}</div><div class="j-question-counts" aria-live="polite"><strong>Vybraná sada: <span data-j-total-count>${jerichoSetupAudience==='kids'&&!window.jerichoQuestionCount?'načítám…':jSetupPool(jerichoSetupAudience,jerichoSetupMode).length}</span> otázek</strong><div>${[1,2,3].map((n)=>`<span>${['','🌱 Lehká','⚔️ Střední','🔥 Těžká'][n]}: <b data-j-count-level="${n}">${jerichoSetupAudience==='kids'&&!window.jerichoQuestionCount?'…':jSetupPool(jerichoSetupAudience,jerichoSetupMode,n).length}</b></span>`).join('')}</div></div><div class="j-start-actions"><button class="j-btn" data-j-start>🎺 Začít výpravu</button>${saved?.players?.length?'<button class="j-btn secondary" data-j-resume>▶ Pokračovat v partii</button>':''}${window.location?.pathname?.includes('/test-v42/')?'<button class="j-btn secondary" data-j-demo-collapse>🧪 Otestovat pád hradeb</button>':''}<button class="j-btn secondary" data-j-history>🏆 Minulé výsledky</button></div>${jerichoShowHistory?`<div class="j-history"><h3>Poslední partie</h3>${rec.length?rec.slice(0,8).map((r,i)=>`<p><strong>${i+1}. ${jEsc(r.winner)}</strong> · ${jEsc(r.date)} · ${r.players.length} hráčů</p>`).join(''):'<p>Zatím žádná dokončená hra.</p>'}</div>`:''}<p>Na mobilu doporučujeme hrát na výšku · 1–6 hráčů · 48 kroků · lehká +1, střední +2, těžká +3 · bonus +5. Dětská sada je nová, dospělá vychází z historické hry.</p></div></div>`;}
function renderJericho(){const g=jerichoGame;app.innerHTML=`<section class="j-app"><div class="j-top"><button data-page="play-hub" class="j-exit">← Hry a výzvy</button><strong>🎺 Cesta do Jericha 2.5</strong><div class="j-tools"><button data-j-mute>${jerichoMute?'🔇':'🔊'}</button>${g?'<button data-j-reset>↻</button>':''}</div></div>${g?`<div class="j-game ${g.phase==='moving'?'j-is-moving':''}"><div class="j-game-world">${jScene()}<div class="j-sidebar">${g.players.map((p,i)=>jPlayerCard(p,i,g.turn===i)).join('')}</div></div><div class="j-panel">${jPanel()}</div></div>`:jStartScreen()}</section>${g&&g.phase!=='victory'?'':''}`;}
function jHandleClick(button){const a=button.dataset;
 if('jMute' in a){jerichoMute=!jerichoMute;renderJericho();return}
 if('jPlayers' in a){jSaveSetupInputs();jerichoSetupPlayers=Number(a.jPlayers);renderJericho();return}
 if('jMode' in a){jSaveSetupInputs();jerichoSetupMode=a.jMode;renderJericho();return}
 if('jAudience' in a){jSaveSetupInputs();jerichoSetupAudience=a.jAudience;jerichoSetupMode='all';renderJericho();return}
 if('jPerson' in a){jSaveSetupInputs();jerichoSetupIndex=Number(a.jPerson);jShowCharacterPicker();return}
 if('jChoosePerson' in a){jerichoSetupPeople[jerichoSetupIndex]=Number(a.jChoosePerson);renderJericho();return}
 if('jClosePicker' in a){renderJericho();return}
 if('jHistory' in a){jSaveSetupInputs();jerichoShowHistory=!jerichoShowHistory;renderJericho();return}
 if('jDemoCollapse' in a){jClearTimers();jStart();const g=jerichoGame;g.players[0].position=JERICHO_LENGTH;g.turn=0;g.phase='victory';jWallSequence();return}
 if('jStart' in a){jClearTimers();Promise.resolve(window.jerichoBankReady).then(()=>{if(!jerichoGame)jStart();});return}
 if('jResume' in a){jClearTimers();jEndVictoryTimers();jerichoMoving=false;jerichoGame=jRestore();jerichoWallFall=jerichoGame?.phase==='victory';jerichoVictoryStage=jerichoWallFall?'ruins':'idle';renderJericho();return}
 if('jReset' in a){if(jerichoGame&&jerichoGame.phase!=='victory'&&!confirm('Opravdu chceš začít nové Jericho? Rozehraná partie se smaže.'))return;jReset();return}
 if('jLevel' in a){jPickDifficulty(Number(a.jLevel));return}
 if('jAnswer' in a){jAnswer(Number(a.jAnswer));return}
 if('jNext' in a){jNext();return}
 if('jRead' in a){const q=jerichoGame?.question;if(q)speakCzech(q.question+' '+q.options.map((x,i)=>'Odpověď '+('ABCD'[i])+': '+x).join('. '),button);return}
}
function jShowCharacterPicker(){let modal=`<div class="j-picker" role="dialog" aria-modal="true" aria-label="Vyber postavu"><div class="j-picker-inner"><div class="j-picker-title"><h2>Vyber si svou postavu</h2><button data-j-close-picker>✕</button></div><div class="j-picker-grid">${jerichoPeople.map((p,i)=>`<button data-j-choose-person="${i}">${jFigure(i,true)}<strong>${jEsc(p.name)}</strong></button>`).join('')}</div></div></div>`;app.insertAdjacentHTML('beforeend',modal);}

Promise.resolve(window.jerichoBankReady).then(()=>{document.querySelectorAll('[data-j-kids-count]').forEach(e=>e.textContent=jerichoKidsQuestions.length);document.querySelectorAll('[data-j-total-count]').forEach(e=>e.textContent=jSetupPool(jerichoSetupAudience,jerichoSetupMode).length);document.querySelectorAll('[data-j-count-level]').forEach(e=>e.textContent=jSetupPool(jerichoSetupAudience,jerichoSetupMode,Number(e.dataset.jCountLevel)).length);});
