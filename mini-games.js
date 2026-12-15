'use strict';
/* Šest krátkých her pro děti a dobrovolná denní trojvýzva.
   Bez trestů za vynechání dne; odměny má na starost společný systém hvězdiček. */
const miniCatalog={
 seek:{icon:'🔍',title:'Hledání pokladů',intro:'Najdi předměty schované na obrázku.',art:'royal-josias-chapter-2.webp'},
 build:{icon:'🏗️',title:'Biblický stavitel',intro:'Poskládej stavbu a objev, k čemu sloužila.',art:'royal-josias-chapter-2.webp'},
 choose:{icon:'🤔',title:'Co bys udělal ty?',intro:'Rozhoduj se v situacích biblických hrdinů.',art:'royal-mefiboset-chapter-4.webp'},
 match:{icon:'🎒',title:'Komu to patří?',intro:'Spoj biblické postavy a jejich věci.',art:'tile-memory.webp'},
 diff:{icon:'🖼️',title:'Najdi rozdíly',intro:'Pozorně porovnej dva obrázky.',art:'creation-chapter-6.webp'},
 fill:{icon:'📜',title:'Doplň příběh',intro:'Vyber chybějící slovo nebo obrázek.',art:'royal-josias-chapter-2.webp'},
 daily:{icon:'🌟',title:'Dnešní tři úkoly',intro:'Tři krátké hry na dnešek. Bez povinné série.',art:'tile-challenge.webp'}
};
const miniSeekScenes=[
 {title:'Na návštěvě v chrámu',back:'royal-josias-chapter-2.webp',targets:['📜','🏺','🪔','🧺'],objects:[['📜',17,34],['🏺',73,63],['🪔',54,23],['🧺',29,80],['👑',79,31],['🔔',40,53],['🪙',61,81],['🪶',13,72],['🧱',91,80]]},
 {title:'U královského stolu',back:'royal-mefiboset-chapter-4.webp',targets:['🍞','🍇','🏺','🥣'],objects:[['🍞',26,72],['🍇',78,44],['🏺',12,48],['🥣',62,77],['🪙',52,24],['🕯️',89,23],['🧺',43,56],['👑',31,22],['📜',82,75]]},
 {title:'V zahradě stvoření',back:'creation-chapter-6.webp',targets:['🦋','🐇','🌸','🐦'],objects:[['🦋',31,27],['🐇',71,72],['🌸',24,77],['🐦',80,35],['🍎',52,19],['🐢',40,83],['🐠',58,62],['🌿',14,54],['🦌',89,62]]}
];
if(window.BD_EXPANDED_GAMES){Object.assign(miniSeekScenes[0],{story:'josias',ref:'2. Královská 22'});Object.assign(miniSeekScenes[1],{story:'mefiboset',ref:'2. Samuelova 9'});Object.assign(miniSeekScenes[2],{story:'creation',ref:'Genesis 1–2'});miniSeekScenes.push(...[{"title":"U Noemovy archy","back":"noe-chapter-2.webp","story":"noe","ref":"Genesis 6–9","targets":["🪵","🕊️","🌿","🧺","🐑"],"objects":[["🪵",17,20],["🕊️",49,20],["🌿",81,20],["🧺",17,50],["🐑",49,50],["🏺",81,50],["🪶",17,80],["🪙",49,80],["🐢",81,80]]},{"title":"U Babylonské věže","back":"babel-workshop.webp","story":"babel","ref":"Genesis 11","targets":["🧱","🪵","🪢","🏺","🧺"],"objects":[["🧱",17,20],["🪵",49,20],["🪢",81,20],["🏺",17,50],["🧺",49,50],["🪶",81,50],["🌿",17,80],["🪙",49,80],["🍇",81,80]]},{"title":"Na Abrahamově cestě","back":"abram-chapter-1.webp","story":"abram","ref":"Genesis 12","targets":["🐪","⛺","🏺","🐑","🧺"],"objects":[["🐪",17,20],["⛺",49,20],["🏺",81,20],["🐑",17,50],["🧺",49,50],["🪙",81,50],["🌸",17,80],["🪶",49,80],["🍇",81,80]]},{"title":"U studny s Ráchel","back":"rachel-chapter-2.webp","story":"rachel","ref":"Genesis 29","targets":["🐑","🏺","🪨","🪢","💧"],"objects":[["🐑",17,20],["🏺",49,20],["🪨",81,20],["🪢",17,50],["💧",49,50],["🪶",81,50],["🍞",17,80],["🧺",49,80],["🌿",81,80]]},{"title":"Na Jákobově cestě","back":"ladder-chapter-2.webp","story":"ladder","ref":"Genesis 28","targets":["🪨","🌿","⭐","🧺","🏺"],"objects":[["🪨",17,20],["🌿",49,20],["⭐",81,20],["🧺",17,50],["🏺",49,50],["🪙",81,50],["🪶",17,80],["🍇",49,80],["🐑",81,80]]},{"title":"U Jordánu s Elíšou","back":"sekera-chapter-2.webp","story":"sekera","ref":"2. Královská 6,1–7","targets":["🪓","🪵","💧","🌿","🪨"],"objects":[["🪓",17,20],["🪵",49,20],["💧",81,20],["🌿",17,50],["🪨",49,50],["🏺",81,50],["🪢",17,80],["🪶",49,80],["🧺",81,80]]},{"title":"V táboře za Samařím","back":"malo-cover.webp","story":"malomocni","ref":"2. Královská 7","targets":["⛺","🍞","🏺","🧺","🪙"],"objects":[["⛺",17,20],["🍞",49,20],["🏺",81,20],["🧺",17,50],["🪙",49,50],["🪶",81,50],["🌿",17,80],["🪵",49,80],["🍇",81,80]]},{"title":"Na Pavlově lodi","back":"pavel-chapter-2.webp","story":"pavel","ref":"Skutky 27","targets":["🪢","⚓","🪵","🏺","🧺"],"objects":[["🪢",17,20],["⚓",49,20],["🪵",81,20],["🏺",17,50],["🧺",49,50],["🪶",81,50],["🍞",17,80],["🌿",49,80],["🪙",81,80]]},{"title":"V zahradě Eden","back":"eden-chapter-1.webp","story":"eden","ref":"Genesis 2","targets":["🌸","🐦","🦋","🌿","💧"],"objects":[["🌸",17,20],["🐦",49,20],["🦋",81,20],["🌿",17,50],["💧",49,50],["🐇",81,50],["🐢",17,80],["🪨",49,80],["🪶",81,80]]},{"title":"U královského dvora","back":"royal-josias-chapter-1.webp","story":"josias","ref":"2. Královská 22","targets":["👑","📜","🪔","🏺","🧱"],"objects":[["👑",17,20],["📜",49,20],["🪔",81,20],["🏺",17,50],["🧱",49,50],["🪙",81,50],["🧺",17,80],["🪶",49,80],["🍇",81,80]]}]);}
const miniBuildSets=[
 {title:'Noemova archa',info:'Genesis 6: Noe stavěl archu podle Božích pokynů.',parts:[['🪵','Pevný základ'],['🚪','Vchod'],['🪟','Otvory pro světlo'],['🏠','Střecha']],notes:['Základ drží stavbu pohromadě.','Vstup do archy měl své místo.','Archa měla otvor pro světlo a větrání.','Střecha chránila před deštěm.']},
 {title:'Stan setkávání',info:'Exodus 25–27: Izraelci připravili přenosnou svatyni.',parts:[['⛺','Stan a závěsy'],['📦','Schrána smlouvy'],['🕯️','Svícen'],['🥖','Stůl s chleby']],notes:['Svatyně se dala během putování přenášet.','Schrána smlouvy stála ve svatyni svatých.','Svícen byl důležitou součástí vybavení.','Chleby připomínaly Boží péči.']},
 {title:'Jeruzalémský chrám',info:'1. Královská 6–8: Za Šalomouna byl vystavěn chrám.',parts:[['🧱','Kamenné zdi'],['🚪','Vstup'],['🕯️','Svícny'],['📜','Kniha při Jošijášově reformě']],notes:['Chrám byl vybudován z připravených materiálů.','Vstup vedl k bohoslužebnému prostoru.','Chrám měl své posvátné vybavení.','Kniha Zákona byla nalezena až o mnoho let později, při opravách za Jošijáše.']}
];
if(window.BD_EXPANDED_GAMES){Object.assign(miniBuildSets[0],{story:'noe',ref:'Genesis 6',back:'noe-ark-plan.webp'});Object.assign(miniBuildSets[1],{ref:'Exodus 25–27',back:'leviticus-sanctuary.webp'});Object.assign(miniBuildSets[2],{ref:'1. Královská 6–8',back:'book-first-kings.webp'});miniBuildSets.push(...[{"title":"Babylonská věž","ref":"Genesis 11,3–4","story":"babel","back":"babel-workshop.webp","info":"Genesis 11,3–4 · Vyber správné součásti a události podle biblického vyprávění.","parts":[["🧱","Cihly"],["🪣","Asfalt"],["🏙️","Město"],["🏗️","Věž"]],"hints":["Co lidé vypalovali?","Čím spojovali cihly?","Co chtěli vybudovat kromě věže?","Jakou vysokou stavbu chtěli postavit?"],"notes":["Správně: Cihly.","Správně: Asfalt.","Správně: Město.","Správně: Věž."]},{"title":"Jákobův památník","ref":"Genesis 28,18–19","story":"ladder","back":"ladder-chapter-5.webp","info":"Genesis 28,18–19 · Vyber správné součásti a události podle biblického vyprávění.","parts":[["🪨","Kámen"],["🗿","Pamětní sloup"],["🏺","Olej"],["📍","Betel"]],"hints":["Co měl Jákob v noci pod hlavou?","Jak kámen ráno postavil?","Co vylil na jeho vrchol?","Jak pojmenoval místo?"],"notes":["Správně: Kámen.","Správně: Pamětní sloup.","Správně: Olej.","Správně: Betel."]},{"title":"Noe po potopě","ref":"Genesis 8,20–9,13","story":"noe","back":"noe-chapter-4.webp","info":"Genesis 8,20–9,13 · Vyber správné součásti a události podle biblického vyprávění.","parts":[["🪨","Oltář"],["🔥","Zápalná oběť"],["📜","Smlouva"],["🌈","Duha"]],"hints":["Co Noe postavil po opuštění archy?","Co na oltáři přinesl?","Co Bůh uzavřel s Noemem?","Jaké znamení Bůh ustanovil?"],"notes":["Správně: Oltář.","Správně: Zápalná oběť.","Správně: Smlouva.","Správně: Duha."]},{"title":"Hradby Jeruzaléma","ref":"Nehemjáš 2–6","story":null,"back":"book-nehemiah.webp","info":"Nehemjáš 2–6 · Vyber správné součásti a události podle biblického vyprávění.","parts":[["🌙","Noční prohlídka"],["🧱","Hradby"],["🚪","Brány"],["🛡️","Stráž"]],"hints":["Kdy Nehemjáš nejprve prohlížel hradby?","Co lidé obnovovali?","Co opravovali společně s hradbami?","Co ustanovili kvůli nebezpečí?"],"notes":["Správně: Noční prohlídka.","Správně: Hradby.","Správně: Brány.","Správně: Stráž."]},{"title":"Dům na skále","ref":"Matouš 7,24–27","story":null,"back":"book-jesus.webp","info":"Matouš 7,24–27 · Vyber správné součásti a události podle biblického vyprávění.","parts":[["🪨","Skála"],["🏠","Dům"],["🌧️","Déšť"],["💨","Vítr"]],"hints":["Na čem stavěl moudrý muž?","Co na ní postavil?","Co začalo padat?","Co se opřelo do domu?"],"notes":["Správně: Skála.","Správně: Dům.","Správně: Déšť.","Správně: Vítr."]},{"title":"Abrahamův oltář","ref":"Genesis 12,6–8","story":"abram","back":"abram-chapter-3.webp","info":"Genesis 12,6–8 · Vyber správné součásti a události podle biblického vyprávění.","parts":[["📍","Šekem"],["🪨","Oltář"],["⛺","Stan"],["🙏","Vzývání Hospodina"]],"hints":["Ke kterému místu Abram nejprve přišel?","Co vybudoval Hospodinu?","Co rozbil mezi Betelem a Ajem?","Co tam Abram činil?"],"notes":["Správně: Šekem.","Správně: Oltář.","Správně: Stan.","Správně: Vzývání Hospodina."]},{"title":"Pokoj pro Elíšu","ref":"2. Královská 4,8–10","story":null,"back":"book-second-kings.webp","info":"2. Královská 4,8–10 · Vyber správné součásti a události podle biblického vyprávění.","parts":[["🛏️","Lůžko"],["🪑","Židle"],["🪵","Stůl"],["🪔","Svícen"]],"hints":["Na čem mohl prorok spát?","Na čem mohl sedět?","U čeho mohl pracovat nebo jíst?","Co mu poskytovalo světlo?"],"notes":["Správně: Lůžko.","Správně: Židle.","Správně: Stůl.","Správně: Svícen."]}]);}
const miniChoices=[
 {id:'daniel-modlitba',title:'Daniel a zákaz modliteb',story:'Králův příkaz zakazuje modlitbu k Bohu. Daniel se musí rozhodnout.',options:['Modlit se dál jako dříve','Posmívat se ostatním','Předstírat, že Boha neznám'],correct:0,why:'Daniel zůstal věrný Bohu a dál se modlil. Bible: Daniel 6.'},
 {id:'david-slib',title:'Davidův dávný slib',story:'David se stal králem. Vzpomene si na svého přítele Jónatana.',options:['Zapomenout na přátelství','Hledat někoho z Jónatanovy rodiny','Nechat si všechno pro sebe'],correct:1,why:'David hledal Jónatanova potomka, aby mu prokázal milosrdenství. Bible: 2S 9.'},
 {id:'josias-zakon',title:'Jošijáš slyší knihu Zákona',story:'Král slyší slova, která ukazují, co jeho lid zanedbal.',options:['Schovat knihu do skříně','Poslouchat, hledat Boha a jednat','Zakázat ostatním o tom mluvit'],correct:1,why:'Jošijáš se pokořil, dotázal se Hospodina a začal jednat. Bible: 2Kr 22–23.'},
 {id:'samaritan',title:'Soucit u cesty',story:'Někdo potřebuje pomoc. Co připomíná Ježíšův příběh o milosrdném Samařanovi?',options:['Jít kolem bez povšimnutí','Smát se tomu člověku','Pomoci podle svých možností'],correct:2,why:'Milosrdný Samařan pomohl zraněnému člověku. Bible: Lukáš 10,25–37.'}
];
const miniDecisionQuestions=[...miniChoices,...extraMiniChoices];
const miniMatches=[
 {title:'Kdo co použil?',pairs:[['David','🪨','Prak a kamínek'],['Mojžíš','🦯','Hůl'],['Noe','🚢','Archa'],['Petr','🎣','Rybářská síť'],['Chilkijáš','📜','Nalezená kniha Zákona'],['Gedeón','🏺','Džbán a pochodeň']]},
 {title:'Kdo a kde?',pairs:[['Jonáš','🐟','Velká ryba'],['Daniel','🦁','Lví jáma'],['Mefíbóšet','🍞','Davidův stůl'],['Jošijáš','🏛️','Jeruzalémský chrám'],['Rút','🌾','Pole s obilím'],['Noe','🌈','Duha po potopě']]}
];
if(window.BD_EXPANDED_GAMES)miniMatches.push(...[{"title":"Počátky světa","pairs":[["Adam","🌿","Zahrada Eden","eden-chapter-1.webp"],["Eva","🌳","Strom poznání","fall-chapter-2.webp"],["Kain","🌾","Plody země","kain-chapter-1.webp"],["Ábel","🐑","Stádo ovcí","kain-chapter-2.webp"],["Noe","🚢","Archa","noe-ark-plan.webp"],["Stavitelé Bábelu","🧱","Vysoká věž","babel-workshop.webp"]]},{"title":"Abraham a jeho rodina","pairs":[["Abraham","⛺","Putování do Kanaánu","abram-chapter-1.webp"],["Sára","👶","Zaslíbený syn Izák"],["Izák","💧","Studny v Geraru"],["Rebeka","🏺","Napojení velbloudů"],["Lot","🏙️","Sodoma"],["Melchisedech","🍞","Chléb a víno"]]},{"title":"Jákobova dobrodružství","pairs":[["Jákob","🪜","Žebřík ve snu","ladder-chapter-3.webp"],["Ráchel","💧","Studna u Cháranu","rachel-chapter-2.webp"],["Ezau","🥣","Čočkový pokrm"],["Lában","🐏","Stříhání ovcí"],["Josef","👕","Pestrý oděv"],["Lea","👶","Prvorozený Ruben"]]},{"title":"Mojžíš a cesta pouští","pairs":[["Mojžíš","🪨","Desky Zákona"],["Áron","🪄","Hůl, která rozkvetla"],["Miriam","🥁","Bubínek po přechodu moře"],["Jozue","🏰","Hradby Jericha"],["Káleb","🍇","Průzkum Kanaánu"],["Besaleel","⛺","Výroba svatyně","leviticus-sanctuary.webp"]]},{"title":"Soudci a hrdinové","pairs":[["Ehúd","📯","Polnice v Efrajimském pohoří"],["Gedeón","🏺","Džbány a pochodně"],["Samson","🦁","Lev u Timny"],["Debora","🌴","Palma soudkyně"],["Jáel","⛺","Stanový kolík"],["Rút","🌾","Sběr klasů","book-ruth.webp"]]},{"title":"Králové Izraele","pairs":[["Saul","👑","První izraelský král"],["David","🪕","Harfa"],["Šalomoun","🏛️","Stavba chrámu","book-first-kings.webp"],["Rechabeám","⚖️","Rozdělení království"],["Chizkijáš","💧","Vodní tunel v Jeruzalémě"],["Jošijáš","📜","Nalezená kniha Zákona","royal-josias-chapter-2.webp"]]},{"title":"Proroci","pairs":[["Elijáš","🐦","Krkavci u potoka"],["Elíša","🪓","Plovoucí sekera","sekera-chapter-2.webp"],["Jonáš","🐟","Velká ryba"],["Daniel","🦁","Lví jáma"],["Jeremjáš","🕳️","Studna s bahnem"],["Ebed-melek","🪢","Provazy k záchraně Jeremjáše"]]},{"title":"Návrat z vyhnanství","pairs":[["Ester","👑","Královský trůn","book-esther.webp"],["Mordokaj","🚪","Královská brána"],["Ezdráš","📜","Čtení Zákona"],["Nehemjáš","🧱","Obnova hradeb","book-nehemiah.webp"],["Zorobábel","🏛️","Obnova chrámu"],["Kýros","📃","Povolení návratu do vlasti"]]},{"title":"Ježíšův život","pairs":[["Marie","👶","Narození Ježíše"],["Jan Křtitel","💧","Křest v Jordánu"],["Zacheus","🌳","Morušovník"],["Lazar","🪦","Hrob v Betánii"],["Bartimaios","👁️","Navrácený zrak u Jericha"],["Šimon z Kyrény","✝️","Nesení kříže"]]},{"title":"První křesťané","pairs":[["Petr","🔑","Klíče království"],["Pavel","🚢","Plavba do Říma","book-apostles.webp"],["Štěpán","🪨","Kamenování"],["Lydie","🟣","Purpurové látky"],["Eutychos","🪟","Okno v Troadě","eutych-chapter-1.webp"],["Tabita","🧵","Oděvy pro potřebné"]]}]);
const miniDiffPoints=[[44,30],[31,44],[14,83]];
const miniDiffScenes=[
 {title:'Zahrada a řeka',back:'creation-chapter-6.webp',left:['🌳','🦋','🌸','🪨','🐇','🌻','🐦','🍎','🌿'],right:['🌳','🐞','🌸','🪨','🐢','🌻','🦉','🍎','🌵'],different:[1,4,6,8]},
 {title:'U královského stolu',back:'royal-mefiboset-chapter-4.webp',left:['👑','🍞','🏺','🍇','🕯️','🥣','📜','🌸','🪙'],right:['👑','🥨','🏺','🍇','🪔','🥣','📜','🌿','🪙'],different:[1,4,7]}
];
const miniDailyFillQuestions=[
 {q:'David porazil Goliáše pomocí …',opts:[['🪨','kamínku a praku'],['🪓','sekery'],['🏹','luku']],correct:0,why:'David použil prak a hladký kámen (1S 17).'},
 {q:'Chilkijáš našel v chrámu …',opts:[['👑','korunu'],['📜','knihu Zákona'],['🗺️','mapu']],correct:1,why:'Knihu Zákona objevil při opravách chrámu (2Kr 22).'},
 {q:'Mefíbóšet směl jíst u Davidova …',opts:[['🍽️','stolu'],['🐴','koně'],['⛵','člunu']],correct:0,why:'David ho přijal ke svému stolu jako člena rodiny (2S 9).'},
 {q:'Noe postavil velikou …',opts:[['🏰','věž'],['🚢','archu'],['🚪','bránu']],correct:1,why:'Noe postavil archu podle Božího pokynu (Genesis 6).'},
 {q:'Daniel se nepřestal …',opts:[['🎶','smát'],['📖','psát'],['🙏','modlit']],correct:2,why:'Daniel zůstal věrný svému zvyku modlit se (Da 6).'},
 {q:'Jónatan byl věrným přítelem …',opts:[['👑','Davida'],['🐑','Noema'],['🌾','Rút']],correct:0,why:'Jónatan a David spolu uzavřeli přátelskou smlouvu (1S 20).'}
];
const miniFillQuestions=[...miniDailyFillQuestions,...extraMiniFillQuestions];
const miniFillRoundSize=6;
let miniType='seek',miniStep=0,miniSelected=null,miniFound=new Set(),miniWrong=0,miniMessage='',miniDone=false,miniLevel=0,miniChoice=null,miniShuffle=0,miniMatchLeft=null,miniMatched=new Set(),miniFillAnswered=false,miniDailyDate='';
let miniDecisionQuestion=null,miniDecisionOrder=[];
const miniDecisionRetryGap=4;

function miniDecisionProgress(){
 const progress=state.miniDecisionProgress??={answered:0,seen:{},revisit:{},last:null};
 // Uchovej i situace probrané v předchozí verzi náhledu.
 if(!progress.seen){
  progress.seen={...progress.correct};
  for(const id of Object.keys(progress.retry??{}))progress.seen[id]=true;
  progress.revisit={};
  delete progress.correct;
  delete progress.retry;
  save();
 }
 return progress;
}
function selectMiniDecision(){
 const progress=miniDecisionProgress();
 const due=[],unseen=[],waiting=[];
 for(const item of miniDecisionQuestions){
  const revisitAt=progress.revisit[item.id];
  if(revisitAt!==undefined){
   if(revisitAt<=progress.answered)due.push(item);
   else waiting.push(item);
  }else if(!progress.seen[item.id])unseen.push(item);
 }
 waiting.sort((a,b)=>progress.revisit[a.id]-progress.revisit[b.id]);
 const pool=due.length?due:unseen.length?unseen:waiting.slice(0,1);
 const choices=pool.length>1?pool.filter(item=>item.id!==progress.last):pool;
 miniDecisionQuestion=choices[Math.floor(Math.random()*choices.length)]??null;
 miniChoice=null;
 if(miniDecisionQuestion){
  miniDecisionOrder=seededShuffle(miniDecisionQuestion.options.map((_,i)=>i),Math.floor(Math.random()*1000000));
  progress.last=miniDecisionQuestion.id;
  save();
 }
}
function recordMiniDecision(answer){
 if(!miniDecisionQuestion||miniChoice!==null||!miniDecisionOrder.includes(answer))return;
 miniChoice=answer;
 const progress=miniDecisionProgress(),id=miniDecisionQuestion.id;
 progress.answered++;
 progress.seen[id]=true;
 delete progress.revisit[id];
 save();
}

function miniToday(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function miniEsc(s){return escapeHtml(String(s));}
function prepareMiniRound(id){
 miniType=id;miniStep=0;miniSelected=null;miniFound=new Set();miniWrong=0;miniMessage='';miniDone=false;miniLevel=0;miniChoice=null;miniShuffle++;
 miniMatchLeft=null;miniMatched=new Set();miniFillAnswered=false;miniDailyDate=miniToday();
 if(id==='seek'&&window.BD_EXPANDED_GAMES){seekLoadSettings();seekResetRound();}
 if(id==='choose')selectMiniDecision();
 const roundCount=id==='match'?miniMatches.length:id==='fill'?miniFillQuestions.length:window.BD_EXPANDED_GAMES&&id==='seek'?miniSeekScenes.length:window.BD_EXPANDED_GAMES&&id==='build'?miniBuildSets.length:0;
 if(roundCount){
  state.miniNextRound??={};
  miniLevel=(state.miniNextRound[id]??0)%roundCount;
  const roundSize=id==='fill'?miniFillRoundSize:1;
  state.miniNextRound[id]=(miniLevel+roundSize)%roundCount;
  save();
 }
 if(id==='build'&&window.BD_EXPANDED_GAMES){miniLevel=0;try{const m=localStorage.getItem('bd-builder-mode-v2');if(builderModes.some(([v])=>v===m))builderMode=m;}catch{}if(!arkMissions.some(m=>m.id===arkMissionId&&m.mode===builderMode))arkMissionId=arkMissions.find(m=>m.mode===builderMode)?.id||'first';builderReset();}
}
function miniStart(id){
 if(!miniCatalog[id])return;
 prepareMiniRound(id);
 navigate('mini-game',id);
}
function miniSpeech(text,button){
 if(typeof speakCzech==='function')speakCzech(text,button);
}
function miniHeader(){
 const c=miniCatalog[miniType],daily=miniType==='daily';
 return '<button class="back" data-page="play-hub">← Zpět do herny</button><section class="mini-stage"><div class="mini-head"><span class="mini-icon">'+c.icon+'</span><div><span class="eyebrow dark">BIBLICKÁ HERNA</span><h1>'+miniEsc(c.title)+'</h1><p>'+miniEsc(c.intro)+'</p></div></div><div class="mini-toolbar"><button class="btn alt" type="button" data-mini-read>🔊 Přečíst</button>'+(miniType==='choose'?'':'<button class="btn alt" type="button" data-mini-reset>↻ Nová hra</button>')+'</div>'+(daily?'<p class="mini-note">Každý den tři krátké úkoly. Včerejší úkoly nemusíš dohánět.</p>':'');
}
function miniReward(){
 if(miniDone)return;
 miniDone=true;
 const cycle={seek:miniSeekScenes.length,build:miniBuildSets.length,match:miniMatches.length,diff:1};
 let key=miniType==='daily'?'mini:daily:'+miniDailyDate:'mini:'+miniType+':'+(miniLevel%(cycle[miniType]||1));
 let amount=miniType==='daily'?3:miniType==='seek'?5:miniType==='build'?5:4;
 if(typeof grantStars==='function'){grantStars(key,amount);save();}
}
function miniCompleteText(){
 return '<div class="mini-complete" role="status"><h2>🎉 Výborně!</h2><p>Úkol je splněný. Za první dokončení můžeš získat hvězdičky.</p><div class="mini-actions"><button type="button" class="btn" data-mini-next>Další výzva →</button><button type="button" class="btn alt" data-page="play-hub">Zpět do herny</button></div></div>';
}
function miniSeekLegacy(){
 const scene=miniSeekScenes[miniLevel%miniSeekScenes.length],targets=scene.targets,done=miniStep>=targets.length;
 if(done)miniReward();
 const names={'📜':'svitek','🏺':'džbán','🪔':'olejovou lampu','🧺':'košík','🍞':'chléb','🍇':'hrozny','🥣':'misku','🦋':'motýla','🐇':'králíka','🌸':'květinu','🐦':'ptáčka','🪵':'dřevo','🕊️':'holubici','🌿':'větvičku','🐑':'ovci','🧱':'cihlu','🪢':'provaz','🐪':'velblouda','⛺':'stan','🪨':'kámen','💧':'kapku vody','⭐':'hvězdu','🪓':'sekeru','🪙':'minci','⚓':'kotvu','👑':'korunu'};
 const item=targets[Math.min(miniStep,targets.length-1)];
 const objects=scene.objects.map(([emoji,x,y],i)=>'<button type="button" class="mini-object '+(miniFound.has(emoji)?'found':'')+'" style="left:'+x+'%;top:'+y+'%" data-mini-object="'+i+'" '+(miniFound.has(emoji)?'disabled':'')+' aria-label="Předmět na obrázku">'+miniEsc(emoji)+'</button>').join('');
 return '<h2>🔍 '+miniEsc(scene.title)+'</h2><p class="muted">Scéna '+(miniLevel%miniSeekScenes.length+1)+' z '+miniSeekScenes.length+' · '+miniEsc(scene.ref||'')+'</p><p>Hledej věci <strong>jednu po druhé</strong>. Nejdřív si přečti, co máš najít. U každého předmětu je více možností.</p><div class="mini-seek-prompt">'+(done?'✅ Všechno nalezeno!':'Úkol '+(miniStep+1)+' ze '+targets.length+': <strong>Najdi '+miniEsc(names[item]||item)+'</strong>')+'</div><div class="mini-find-scene" style="background-image:linear-gradient(#fff2,#fff1),url(assets/'+scene.back+')">'+objects+'</div><p class="mini-feedback" role="status">'+miniEsc(miniMessage||'Klepni na právě hledaný předmět.')+'</p>'+(done?bdSourceLink(scene.story,scene.ref)+miniCompleteText():'<div class="mini-seek-actions"><span>Omylů: '+miniWrong+'</span><button type="button" class="btn alt" data-mini-hint>💡 Nápověda</button></div>');
}

function miniSeek(){
 if(!window.BD_EXPANDED_GAMES)return miniSeekLegacy();
 if(seekVariant==='detail')return seekDetailRender();
 const scene=seekCurrent(),targets=scene.targets,done=miniStep>=targets.length;
 if(done){seekClockComplete(scene);miniReward();}
 const item=targets[Math.min(miniStep,targets.length-1)];
 const objects=scene.objects.map(([emoji,x,y],i)=>'<button type="button" class="mini-object '+(miniFound.has(emoji)?'found':'')+(seekLocationHint&&!done&&emoji===item?' seek-highlight':'')+'" style="left:'+x+'%;top:'+y+'%" data-mini-object="'+i+'" '+(miniFound.has(emoji)?'disabled':'')+' aria-label="'+miniEsc((seekVocab[emoji]||[emoji])[0])+'">'+miniEsc(emoji)+'</button>').join('');
 const words=done?'<details class="bd-game-study"><summary>📚 Slovíčka z této hry</summary><div class="seek-vocab">'+targets.map(e=>{const [cs,en]=seekVocab[e]||[e,e];return '<div>'+miniEsc(e)+' <strong lang="en">'+miniEsc(en)+'</strong> – '+miniEsc(cs)+' <button type="button" data-seek-speak-word="'+miniEsc(en)+'" aria-label="Přehrát anglické slovo">🔊</button></div>';}).join('')+'</div></details>':'';
 return seekVariantHtml()+'<h2>🔍 '+miniEsc(scene.title)+'</h2><p class="muted">Scéna '+(miniLevel%miniSeekScenes.length+1)+' z '+miniSeekScenes.length+' · '+miniEsc(scene.ref||'')+'</p>'+bdSourceLink(scene.story,scene.ref)+seekSettingsHtml()+seekClockHtml(scene,done)+'<div class="mini-seek-prompt">'+(done?'✅ Všechno nalezeno!':'Úkol '+(miniStep+1)+' z '+targets.length+': <strong>'+seekPrompt(item)+'</strong>'+(seekLanguage!=='cs'?' <button type="button" class="btn alt" data-seek-speak>🔊 Poslech</button>':'')+(seekLanguage==='en'?' <button type="button" class="btn alt" data-seek-translate>'+(seekTranslation?'Skrýt překlad':'🇨🇿 Překlad')+'</button>':''))+'</div><div class="mini-find-scene seek-'+seekDifficulty+'" style="background-image:url(assets/'+scene.back+')">'+objects+'</div><p class="mini-feedback" role="status">'+miniEsc(miniMessage||'Klepni na právě hledaný předmět.')+'</p>'+(done?words+miniCompleteText():'<div class="mini-seek-actions"><span>Omylů u předmětu: '+miniWrong+'</span><button type="button" class="btn alt" data-mini-hint>💡 Nápověda</button></div>')+'<button type="button" class="btn alt" data-mini-next>Další obrázek →</button>';
}
function miniBuild(){
 if(window.BD_EXPANDED_GAMES)return builderRender();
 const set=miniBuildSets[miniLevel%miniBuildSets.length],done=miniStep>=set.parts.length;
 if(done)miniReward();
 const hints=set.hints|| (miniLevel%miniBuildSets.length===0?
 ['Co musí nést celou archu?','Kudy mohli lidé vstupovat dovnitř?','Co sloužilo pro světlo a větrání?','Co chránilo archu před deštěm?']:
 miniLevel%miniBuildSets.length===1?
 ['Co tvořilo přenosnou svatyni?','Který předmět patřil do svatyně svatých?','Co ve svatyni svítilo?','Co připomínalo Boží péči o lid?']:
 ['Čím byly postaveny pevné zdi?','Kudy se do chrámu vstupovalo?','Co patřilo k chrámovému vybavení?','Co bylo při opravách za Jošijáše nalezeno?']);
 const num=Math.min(miniStep,set.parts.length-1);
 const blocks=set.parts.map((p,i)=>'<div class="mini-construction-part '+(i<miniStep?'placed':'')+'">'+(i<miniStep?p[0]:'◻')+'<small>'+(i<miniStep?miniEsc(p[1]):'')+'</small></div>').join('');
 const options=seededShuffle([num,...seededShuffle(set.parts.map((_,i)=>i).filter(i=>i!==num),miniShuffle+num+17).slice(0,2)],miniShuffle+num+31);
 return '<h2>🏗️ '+miniEsc(set.title)+'</h2><p class="muted">Zadání '+(miniLevel%miniBuildSets.length+1)+' z '+miniBuildSets.length+'</p><p>'+miniEsc(set.info)+'</p><p><strong>Jak hrát:</strong> Přečti nápovědu a vyber jednu ze tří nabízených částí. Správný dílek se objeví ve stavbě.</p><div class="mini-build-visual" style="background-image:linear-gradient(#f7f4dfb8,#e9f4e3b8),url(assets/'+(set.back||'royal-josias-chapter-2.webp')+')"><div class="mini-construction">'+blocks+'</div></div>'+(done?bdSourceLink(set.story,set.ref)+miniCompleteText():'<div class="mini-build-question"><span>Krok '+(miniStep+1)+' ze '+set.parts.length+'</span><p>'+miniEsc(hints[num])+'</p><div class="mini-build-choices">'+options.map(n=>'<button class="mini-piece" type="button" data-mini-build-choice="'+n+'"><span>'+set.parts[n][0]+'</span><strong>'+miniEsc(set.parts[n][1])+'</strong></button>').join('')+'</div></div>')+'<p class="mini-feedback" role="status">'+miniEsc(miniMessage||'Kterou součást stavby vybereš?')+'</p>';
}
function miniChoose(){
 const item=miniDecisionQuestion,answer=miniChoice;
 if(!item)return '<div class="mini-complete" role="status"><h2>Prošel jsi všechny situace</h2><p>K příběhům se můžeš kdykoli vrátit.</p><div class="mini-actions"><button type="button" class="btn" data-mini-next>Prozkoumat znovu</button><button type="button" class="btn alt" data-page="play-hub">Zpět do herny</button></div></div>';
 const progress=miniDecisionProgress();
 const seen=miniDecisionQuestions.filter(question=>progress.seen[question.id]).length;
 const options=miniDecisionOrder.map(i=>'<button type="button" data-mini-choose="'+i+'" '+(answer!==null?'disabled':'')+' class="'+(answer===i?'selected':'')+'">'+miniEsc(item.options[i])+'</button>').join('');
 const feedback=answer===null?'':'<div class="mini-explanation"><strong>Jak příběh pokračoval v Bibli</strong><p>'+miniEsc(item.why)+(item.ref?' ('+miniEsc(item.ref)+')':'')+'</p><div class="mini-actions"><button class="btn" type="button" data-mini-advance>Další situace →</button><button class="btn alt" type="button" data-mini-revisit>Připomenout později</button></div></div>';
 return '<div class="mini-progress">Prozkoumané situace '+seen+' ze '+miniDecisionQuestions.length+'</div><h2>'+miniEsc(item.title)+'</h2><p class="mini-question">'+miniEsc(item.story)+'</p><p>Vyber, co bys udělal nebo udělala ty. Pak se dozvíš, jak příběh pokračoval v Bibli.</p><div class="mini-answer-grid">'+options+'</div>'+feedback;
}
function miniMatch(){
 const pack=miniMatches[miniLevel%miniMatches.length],pairs=pack.pairs,done=miniMatched.size===pairs.length;
 if(done)miniReward();
 const positions=pairs.map((_,i)=>i);
 const leftOrder=seededShuffle(positions,miniShuffle);
 const rightOrder=seededShuffle(positions,miniShuffle+1);
 const colors=['#e6f4df','#e3edf9','#fce8e7','#f9efd3','#eee3fa','#dcf4f2'];
 function tile(i,right){
  const found=miniMatched.has(i),p=pairs[i];
  return '<button class="mini-match-option '+(miniMatchLeft===i&&!right?'picked':'')+' '+(found?'done':'')+'" style="--pair-match:'+colors[i]+'" data-mini-'+(right?'right':'left')+'="'+i+'" '+(found?'disabled':'')+'>'+(found?'✅ ':'')+(right?(p[3]?'<img class="mini-match-art" loading="lazy" src="assets/'+miniEsc(p[3])+'" alt="">':'')+p[1]+' '+miniEsc(p[2]):miniEsc(p[0]))+'</button>';
 }
 return '<h2>🎒 '+miniEsc(pack.title)+'</h2><p>Sada '+(miniLevel%miniMatches.length+1)+' z '+miniMatches.length+' · '+miniMatched.size+' / '+pairs.length+' dvojic</p><p>Vyber postavu vlevo a odpovídající předmět nebo souvislost vpravo. Správné dvojice se označí <strong>stejnou barvou a výraznou fajfkou.</strong></p><div class="mini-match-columns"><div><h3>Postavy</h3>'+leftOrder.map(i=>tile(i,false)).join('')+'</div><div><h3>Souvislosti</h3>'+rightOrder.map(i=>tile(i,true)).join('')+'</div></div><p class="mini-feedback" role="status">'+miniEsc(miniMessage||'Začni výběrem postavy vlevo.')+'</p>'+(done?miniMatchSources(pack)+miniCompleteText():'');
}
function miniDiff(){
 const points=miniDiffPoints,done=miniFound.size===points.length;if(done)miniReward();
 const image=(side)=>'<div class="mini-real-diff-image"><img src="assets/mini-difference-eden-'+side+'.webp" alt="'+(side==='left'?'Zahrada Eden, původní obrázek':'Zahrada Eden, obrázek se třemi rozdíly')+'" draggable="false" onerror="this.parentElement.classList.add(&quot;mini-missing-image&quot;)">'+(side==='right'?points.map((p,i)=>miniFound.has(i)?'<span class="mini-diff-found" style="left:'+p[0]+'%;top:'+p[1]+'%">✓</span>':'').join(''):'')+'</div>';
 return '<h2>🖼️ Zahrada Eden – najdi 3 rozdíly</h2><p>Prohlédni si <strong>dva téměř stejné obrázky</strong>. Na pravém klikni tam, kde se liší.</p><p class="mini-note">Zatím je tu jeden zkušební obrázek zahrady Eden se třemi rozdíly.</p><div class="mini-diff-pair mini-real-diff-pair"><div><h3>1. Původní obrázek</h3>'+image('left')+'</div><div><h3>2. Najdi změny</h3><div class="mini-diff-interactive" data-mini-diff-image>'+image('right')+'</div></div></div><p class="mini-feedback" role="status">'+miniEsc(miniMessage||'Nalezeno '+miniFound.size+' ze 3 rozdílů.')+'</p>'+(done?bdSourceLink('eden','Genesis 2')+miniCompleteText():'<button type="button" class="btn alt" data-mini-hint>💡 Nápověda</button>');
}
function miniFill(){
 if(miniStep>=miniFillRoundSize){
  miniReward();
  return miniCompleteText();
 }
 const item=miniFillQuestions[(miniLevel+miniStep)%miniFillQuestions.length];
 const order=seededShuffle(item.opts.map((_,i)=>i),miniShuffle+miniLevel+miniStep);
 const options=order.map(i=>{
  const [icon,label]=item.opts[i];
  return '<button type="button" data-mini-fill="'+i+'" '+(miniFillAnswered?'disabled':'')+' class="'+(miniSelected===i?'selected':'')+'">'+(icon?'<span aria-hidden="true">'+icon+'</span>':'')+miniEsc(label)+'</button>';
 }).join('');
 const feedback=miniFillAnswered?'<div class="mini-explanation"><strong>'+(miniSelected===item.correct?'✅ Správně!':'💡 Příběh to vypráví takhle')+'</strong><p>'+miniEsc(item.why)+(item.ref?' ('+miniEsc(item.ref)+')':'')+'</p><button type="button" class="btn" data-mini-advance>Další věta →</button></div>':'';
 return '<div class="mini-progress">Věta '+(miniStep+1)+' z '+miniFillRoundSize+'</div><h2>📜 Doplň chybějící slovo</h2><p class="mini-question">'+miniEsc(item.q)+'</p><div class="mini-fill-options">'+options+'</div>'+feedback;
}
function miniDaily(){
 if(miniDailyDate!==miniToday())miniDailyDate=miniToday();
 if(miniStep>=3){miniReward();return miniCompleteText();}
 let title='',intro='',opts=[],correct=0,why='',visual='';
 if(miniStep===0){
  title='🔍 Poznej důležitý předmět';
  intro='Kdo v jeruzalémském chrámu našel knihu Zákona?';
  visual='<div class="mini-daily-hero">📜</div>';
  opts=['Chilkijáš','Goliáš','Jonáš'];correct=0;
  why='Velekněz Chilkijáš našel knihu Zákona (2Kr 22,8).';
 }else if(miniStep===1){
  const q=miniDailyFillQuestions[(new Date().getDate()+1)%miniDailyFillQuestions.length];
  title='📜 Doplň biblický příběh';intro=q.q;
  opts=q.opts.map(o=>o[0]+' '+o[1]);correct=q.correct;why=q.why;
 }else{
  const q=miniChoices[new Date().getDate()%miniChoices.length];
  title='🤔 Co bys udělal ty?';intro=q.story;
  opts=q.options;correct=q.correct;why=q.why;
 }
 return '<div class="mini-progress">Dnešní výzva · úkol '+(miniStep+1)+' ze 3</div><h2>'+miniEsc(title)+'</h2>'+visual+'<p class="mini-question">'+miniEsc(intro)+'</p><div class="mini-answer-grid">'+opts.map((text,i)=>'<button type="button" data-mini-daily="'+i+'" '+(miniFillAnswered?'disabled':'')+' class="'+(miniSelected===i?'selected':'')+'\">'+miniEsc(text)+'</button>').join('')+'</div>'+(miniFillAnswered?'<div class="mini-explanation"><strong>'+(miniSelected===correct?'✅ Správně!':'💡 Tady je vysvětlení:')+'</strong><p>'+miniEsc(why)+'</p><button class="btn" type="button" data-mini-advance>Pokračovat →</button></div>':'');
}
function renderMiniGame(){
 if(!miniCatalog[current.id]){navigate('play-hub');return;}
 if(miniType!==current.id&&['match','fill','choose','build'].includes(current.id))prepareMiniRound(current.id);
 miniType=current.id;
 const pieces={seek:miniSeek,build:miniBuild,choose:miniChoose,match:miniMatch,diff:miniDiff,fill:miniFill,daily:miniDaily};
 app.innerHTML=miniHeader()+'<div class="mini-content">'+pieces[miniType]()+'</div></section>';
 if(miniType==='seek')seekClockRenderReady();
}
function miniNext(){
 if(miniType==='choose'){
  const progress=miniDecisionProgress();
  state.miniDecisionProgress={answered:0,seen:{},revisit:{},last:progress.last};
 }
 if(['match','fill','choose'].includes(miniType)||(window.BD_EXPANDED_GAMES&&['seek','build'].includes(miniType))){
  prepareMiniRound(miniType);
  renderMiniGame();
  return;
 }
 miniLevel++;miniStep=0;miniFound=new Set();miniSelected=null;miniMatchLeft=null;miniMatched=new Set();miniMessage='';miniDone=false;miniChoice=null;miniFillAnswered=false;
 if(miniType==='daily'){miniStart('daily');return;}
 renderMiniGame();
}
function miniAdvance(){
 if(miniType==='choose'){
  selectMiniDecision();
  renderMiniGame();
  return;
 }
 miniStep++;miniSelected=null;miniFillAnswered=false;miniChoice=null;
 renderMiniGame();
}
function miniHandleClick(event){
 if(current.page!=='mini-game')return;
 if(miniType==='seek'&&window.BD_EXPANDED_GAMES&&seekVariant==='detail'){const wrap=event.target.closest('[data-seek-detail-image]');if(wrap){const rect=wrap.querySelector('img').getBoundingClientRect();const scroll=wrap.parentElement,sl=scroll.scrollLeft,st=scroll.scrollTop;if(rect.width&&rect.height)seekDetailHit((event.clientX-rect.left)/rect.width*100,(event.clientY-rect.top)/rect.height*100);renderMiniGame();const next=app.querySelector('.seek-detail-scroll');if(next){next.scrollLeft=sl;next.scrollTop=st;}return;}}
 if(miniType==='diff'){
  const imgWrap=event.target.closest('[data-mini-diff-image]');
  if(imgWrap){
   const image=imgWrap.querySelector('img'),rect=image.getBoundingClientRect();
   const x=(event.clientX-rect.left)/rect.width*100,y=(event.clientY-rect.top)/rect.height*100;
   const marks=miniDiffPoints;
   const target=marks.findIndex(([mx,my],i)=>!miniFound.has(i)&&Math.hypot((x-mx)*rect.width/100,(y-my)*rect.height/100)<Math.max(28,rect.width*.09));
   if(target>=0){miniFound.add(target);miniMessage='✅ Skvěle, rozdíl '+miniFound.size+' ze 3 nalezen!';}
   else miniMessage='Tohle místo vypadá stejně. Podívej se pozorněji.';
   renderMiniGame();return;
  }
 }
 const control=event.target.closest('button');
 if(!control||!app.contains(control))return;
 if(miniType==='build'&&window.BD_EXPANDED_GAMES&&builderRound&&builderAction(control))return;
 if(miniType==='seek'&&window.BD_EXPANDED_GAMES){
 if(control.hasAttribute('data-seek-variant')){const v=control.dataset.seekVariant;if(v!==seekVariant){seekVariant=v;seekSaveSettings();seekResetRound();renderMiniGame();}return;}
 if(control.hasAttribute('data-seek-detail-zoom')){seekDetailZoom=!seekDetailZoom;renderMiniGame();return;}
 if(control.hasAttribute('data-mini-hint')&&seekVariant==='detail'){seekClockAssisted=true;seekLocationHint=true;renderMiniGame();return;}
 if(control.hasAttribute('data-seek-language')){const lang=control.dataset.seekLanguage;if(lang!==seekLanguage){seekLanguage=lang;seekSaveSettings();seekClockReset();miniStep=0;miniFound=new Set();miniWrong=0;miniMessage='';miniDone=false;seekTranslation=false;seekLocationHint=false;renderMiniGame();}return;}
 if(control.hasAttribute('data-seek-difficulty')){const d=control.dataset.seekDifficulty;if(d!==seekDifficulty){seekDifficulty=d;seekSaveSettings();seekResetRound();renderMiniGame();}return;}
 if(control.hasAttribute('data-seek-translate')){seekTranslation=!seekTranslation;if(seekTranslation)seekClockAssisted=true;renderMiniGame();return;}
 if(control.hasAttribute('data-seek-speak')){if(seekVariant==='detail'){const s=seekDetailCurrent(),o=s.objects[s.targets[miniStep]];if(o)seekSpeakEnglish(o[1]);return;}const item=seekCurrent().targets[miniStep];if(item)seekSpeakEnglish((seekVocab[item]||[item,item])[1]);return;}
 if(control.hasAttribute('data-seek-speak-word')){seekSpeakEnglish(control.dataset.seekSpeakWord);return;}
 }
 if(control.hasAttribute('data-mini-reset')){miniStart(miniType);return;}
 if(control.hasAttribute('data-mini-next')){miniNext();return;}
 if(control.hasAttribute('data-mini-revisit')&&miniDecisionQuestion&&miniChoice!==null){
  const progress=miniDecisionProgress();
  progress.revisit[miniDecisionQuestion.id]=progress.answered+miniDecisionRetryGap;
  miniAdvance();
  return;
 }
 if(control.hasAttribute('data-mini-advance')){miniAdvance();return;}
 if(control.hasAttribute('data-mini-read')){
  const p=app.querySelector('.mini-content');
  miniSpeech((miniCatalog[miniType]?.title||'')+'. '+(p?.innerText||p?.textContent||'').slice(0,600),control);return;
 }
 if(control.hasAttribute('data-mini-hint')){
  if(miniType==='seek'){const scene=seekCurrent();const t=scene.targets[miniStep],p=scene.objects.find(o=>o[0]===t);if(!p)return;if(window.BD_EXPANDED_GAMES){seekLocationHint=true;seekClockAssisted=true;}miniMessage='Hledej '+(p[2]<40?'nahoře':p[2]>65?'dole':'uprostřed')+' '+(p[1]<40?'vlevo':p[1]>65?'vpravo':'ve středu')+'.';}
  if(miniType==='diff'){const messages=['Zkus porovnat motýly.','Kolik uší má větší králík?','Prohlédni si květiny úplně dole vlevo.'];const n=[0,1,2].find(i=>!miniFound.has(i));miniMessage=messages[n]||'Výborně!';}
  renderMiniGame();return;
 }
 if(control.hasAttribute('data-mini-object')){
  const scene=seekCurrent(),o=scene.objects[Number(control.dataset.miniObject)];
  if(!o)return;
  if(o[0]===scene.targets[miniStep]){miniFound.add(o[0]);miniStep++;miniWrong=0;seekTranslation=false;seekLocationHint=false;miniMessage='✅ Správně! '+(window.BD_EXPANDED_GAMES&&seekLanguage!=='cs'?(seekVocab[o[0]]||[o[0],o[0]])[1]+' = '+(seekVocab[o[0]]||[o[0],o[0]])[0]+'. ':'')+'Teď hledej další věc.';}
  else{miniWrong++;miniMessage=miniWrong>1?'To není hledaná věc. Zkus nápovědu.':'Podívej se na zadání a hledej konkrétní předmět.';}
  renderMiniGame();return;
 }
 if(control.hasAttribute('data-mini-build-choice')){
  const n=Number(control.dataset.miniBuildChoice),set=miniBuildSets[miniLevel%miniBuildSets.length];
  if(n===miniStep){miniFound.add(n);miniMessage='✅ '+set.notes[n];miniStep++;}
  else miniMessage='Tohle ještě není správná součást. Podívej se na nápovědu.';
  renderMiniGame();return;
 }
 if(control.hasAttribute('data-mini-piece')){miniSelected=Number(control.dataset.miniPiece);miniMessage='Teď vyber odpovídající políčko ve stavbě.';renderMiniGame();return;}
 if(control.hasAttribute('data-mini-slot')){
  const p=Number(control.dataset.miniSlot),set=miniBuildSets[miniLevel%miniBuildSets.length];
  if(miniSelected===p){miniFound.add(p);miniMessage='✅ '+set.notes[p];miniSelected=null;}
  else miniMessage='Vyber nejdřív odpovídající dílek dole.';
  renderMiniGame();return;
 }
 if(control.hasAttribute('data-mini-choose')){recordMiniDecision(Number(control.dataset.miniChoose));renderMiniGame();return;}
 if(control.hasAttribute('data-mini-left')){miniMatchLeft=Number(control.dataset.miniLeft);renderMiniGame();return;}
 if(control.hasAttribute('data-mini-right')){
  const n=Number(control.dataset.miniRight);
  if(miniMatchLeft===null){miniMessage='Nejdřív vyber postavu vlevo.';}
  else if(miniMatchLeft===n){miniMatched.add(n);miniMessage='✅ Správná dvojice!';miniMatchLeft=null;}
  else miniMessage='Tohle k vybrané postavě nepatří. Zkus jinou možnost.';
  renderMiniGame();return;
 }
 if(control.hasAttribute('data-mini-diff')){
  const n=Number(control.dataset.miniDiff),scene=miniDiffScenes[miniLevel%miniDiffScenes.length];
  if(scene.different.includes(n)){miniFound.add(n);miniMessage='✅ Rozdíl nalezen! '+miniFound.size+' z '+scene.different.length+'.';}
  else miniMessage='Toto políčko je stejné v obou obrázcích.';
  renderMiniGame();return;
 }
 if(control.hasAttribute('data-mini-fill')||control.hasAttribute('data-mini-daily')){
  miniSelected=Number(control.dataset.miniFill??control.dataset.miniDaily);miniFillAnswered=true;renderMiniGame();return;
 }
}
document.addEventListener('click',miniHandleClick);

function miniMatchSources(pack){if(!window.BD_EXPANDED_GAMES)return '';const links=[...new Set(pack.pairs.filter(p=>p[3]).map(p=>bdArtSource(p[3],null)).filter(Boolean))];return links.length?'<details class="bd-game-study"><summary>📚 Příběhy a knihy k této sadě</summary>'+links.join('')+'</details>':'';}

const seekVocab={"📜":["svitek","scroll"],"🏺":["džbán","jug"],"🪔":["olejovou lampu","oil lamp"],"🧺":["košík","basket"],"🍞":["chléb","bread"],"🍇":["hrozny","grapes"],"🥣":["misku","bowl"],"🦋":["motýla","butterfly"],"🐇":["králíka","rabbit"],"🌸":["květinu","flower"],"🐦":["ptáčka","bird"],"🪵":["dřevo","wood"],"🕊️":["holubici","dove"],"🌿":["větvičku","branch"],"🐑":["ovci","sheep"],"🧱":["cihlu","brick"],"🪢":["provaz","rope"],"🐪":["velblouda","camel"],"⛺":["stan","tent"],"🪨":["kámen","stone"],"💧":["kapku vody","water drop"],"⭐":["hvězdu","star"],"🪓":["sekeru","axe"],"🪙":["minci","coin"],"⚓":["kotvu","anchor"],"👑":["korunu","crown"],"🔔":["zvonek","bell"],"🪶":["pírko","feather"],"🕯️":["svíčku","candle"],"🍎":["jablko","apple"],"🐢":["želvu","turtle"],"🐠":["rybu","fish"],"🦌":["jelena","deer"],"🐝":["včelu","bee"],"🦎":["ještěrku","lizard"],"🌻":["slunečnici","sunflower"],"🍐":["hrušku","pear"],"🦗":["cvrčka","cricket"],"🧶":["klubko příze","ball of yarn"],"🧹":["koště","broom"],"🪜":["žebřík","ladder"],"🐌":["šneka","snail"],"🌰":["kaštan","chestnut"]};

let seekLanguage='cs',seekDifficulty='easy',seekRound=null,seekTranslation=false,seekLocationHint=false;
function seekShuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function seekLoadSettings(){try{const s=JSON.parse(localStorage.getItem('bd-seek-settings-v1')||'{}');if(['symbols','detail'].includes(s.variant))seekVariant=s.variant;if(['cs','both','en'].includes(s.lang))seekLanguage=s.lang;if(['easy','medium','hard'].includes(s.difficulty))seekDifficulty=s.difficulty;}catch{}}
function seekSaveSettings(){try{localStorage.setItem('bd-seek-settings-v1',JSON.stringify({lang:seekLanguage,difficulty:seekDifficulty,variant:seekVariant}));}catch{}}
function seekMakeRound(scene,difficulty=seekDifficulty){
 const original=[...new Set(scene.objects.map(x=>x[0]))],extra=seekShuffle(Object.keys(seekVocab).filter(x=>!original.includes(x)));
 const count=difficulty==='hard'?16:difficulty==='medium'?12:original.length;
 const symbols=seekShuffle(original.concat(extra.slice(0,Math.max(0,count-original.length))));
 // Continuous random coordinates, no grid. Circle separation uses the
 // same percentage diameter as CSS so it remains safe on narrow screens.
 const diameter=difficulty==='hard'?9:difficulty==='medium'?11:14;
 const margin=diameter/2+2;
 const minGap=diameter+1.5;
 let points=[];
 for(let attempt=0;attempt<80;attempt++){
   points=[];
   for(let i=0;i<symbols.length;i++){
     let chosen=null;
     for(let k=0;k<400;k++){
       const x=margin+Math.random()*(100-2*margin),y=margin+Math.random()*(100-2*margin);
       // Conservative separation in percentage units along both axes.
       if(points.every(p=>Math.abs(p[0]-x)>=minGap||Math.abs(p[1]-y)>=minGap)){chosen=[x,y];break;}
     }
     if(!chosen)break;
     points.push(chosen);
   }
   if(points.length===symbols.length&&Math.max(...points.map(p=>p[0]))-Math.min(...points.map(p=>p[0]))>=60&&Math.max(...points.map(p=>p[1]))-Math.min(...points.map(p=>p[1]))>=60)break;
 }
 // Guaranteed non-overlapping fallback: randomly select a full placement
 // with a smaller diameter rather than reintroduce a regular grid.
 if(points.length!==symbols.length){
   points=[];
   for(let i=0;i<symbols.length;i++){
     let chosen=null;
     for(let k=0;k<4000;k++){
       const x=margin+Math.random()*(100-2*margin),y=margin+Math.random()*(100-2*margin);
       if(points.every(p=>Math.abs(p[0]-x)>=diameter||Math.abs(p[1]-y)>=diameter)){chosen=[x,y];break;}
     }
     if(!chosen)throw new Error('Seek placement failed');
     points.push(chosen);
   }
 }
 const objects=symbols.map((e,i)=>[e,points[i][0],points[i][1]]);
 const targetCount=difficulty==='hard'?9:difficulty==='medium'?7:scene.targets.length;
 const targets=seekShuffle(symbols).slice(0,targetCount);
 // Keep target order independent from spatial reading order.
 const spatial=objects.slice().sort((a,b)=>a[2]-b[2]||a[1]-b[1]).map(o=>o[0]).filter(e=>targets.includes(e));
 if(targets.length>1&&targets.every((e,i)=>e===spatial[i]))[targets[0],targets[1]]=[targets[1],targets[0]];
 return {...scene,objects,targets};
}
function seekCurrent(){const s=miniSeekScenes[miniLevel%miniSeekScenes.length];if(!window.BD_EXPANDED_GAMES)return s;if(!seekRound)seekRound=seekMakeRound(s);return seekRound;}
function seekResetRound(){seekClockReset();seekRound=null;seekDetailRound=null;seekTranslation=false;seekLocationHint=false;miniStep=0;miniFound=new Set();miniWrong=0;miniMessage='';miniDone=false;}
function seekSpeakEnglish(word){try{if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)return;window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(word);u.lang='en-GB';u.rate=.8;const voices=window.speechSynthesis.getVoices();const v=voices.find(v=>v.lang==='en-GB')||voices.find(v=>v.lang.startsWith('en'));if(v)u.voice=v;window.speechSynthesis.speak(u);}catch{}}
function seekSettingsHtml(){return '<div class="seek-settings"><div><strong>Obtížnost</strong><div class="seek-choice-row">'+[['easy','🌱 Lehká'],['medium','🧭 Střední'],['hard','🔎 Těžká']].map(([v,l])=>'<button type="button" data-seek-difficulty="'+v+'" aria-pressed="'+(v===seekDifficulty)+'">'+l+'</button>').join('')+'</div></div><div><strong>Jazyk hledaných slov</strong><div class="seek-choice-row">'+[['cs','🇨🇿 Česky'],['both','🇨🇿 + 🇬🇧 Oba jazyky'],['en','🇬🇧 English']].map(([v,l])=>'<button type="button" data-seek-language="'+v+'" aria-pressed="'+(v===seekLanguage)+'">'+l+'</button>').join('')+'</div></div></div>';}
function seekPrompt(item){const [cs,en]=seekVocab[item]||[item,item];return seekLanguage==='cs'?'Najdi '+miniEsc(cs):seekLanguage==='both'?'Find: <span lang="en">'+miniEsc(en)+'</span> <small>('+miniEsc(cs)+')</small>':'Find: <span lang="en">'+miniEsc(en)+'</span>'+(seekTranslation?' <small>('+miniEsc(cs)+')</small>':'');}

const seekDetailScenes=[{"title":"U studny s Ráchel","back":"rachel-chapter-2.webp","story":"rachel","ref":"Genesis 29,1–14","objects":[["studnu","well",81,57,15,12],["kamenné víko","stone lid",81,46,12,7],["ovci","sheep",87,73,9,7],["pastýřskou hůl","shepherd's staff",48,46,3.8,8],["strom","tree",5,15,6,13],["žluté květiny","yellow flowers",50,96,7,5],["zabalenou přikrývku","rolled blanket",3,36,4,5]]},{"title":"U Davidova stolu","back":"royal-mefiboset-chapter-4.webp","story":"mefiboset","ref":"2. Samuelova 9","objects":[["korunu na Davidově hlavě","crown",32,19,8,4],["džbán","jug",32,72,5,11],["hrozny","grapes",94,76,5,5],["chléb","bread",80,73,10,5],["olivy","olives",62,73,4,3],["berli","crutch",83,60,4,10],["oheň","fire",51.5,26,4,5],["pohár v mužových rukou","cup",61,62,3.5,5],["rozříznutý fík","fig",54.5,75,2.7,3]]},{"title":"Oprava chrámu","back":"royal-josias-chapter-2.webp","story":"josias","ref":"2. Královská 22","objects":[["kladivo","hammer",33.1,14.2,2,2.8],["svitek","scroll",50,65,13,10],["knihu","book",85,65,6,7],["košík","basket",91,96,8,5],["žebřík","ladder",96,38,3,11],["královskou korunu","crown",31,32,8,4],["zlatý sloup","golden pillar",76,17,3.7,12],["sponu na plášti","brooch",24,52.7,2,2.5]]},{"title":"Výroba cihel v Bábelu","back":"babel-workshop.webp","story":"babel","ref":"Genesis 11,3","objects":[["pec","kiln",56,31,16,16],["cihly na hromadě","bricks",62,67,16,12],["košík","basket",26,47,7,6],["velký džbán","large jar",20,37,5.5,9],["dřevěnou formu","wooden mould",23,65,12,10],["misku s asfaltem","bowl of bitumen",91,76,6.5,6],["kouř","smoke",56,7,8,7],["palmu u pece","palm tree",74,18,5,10],["dřevěnou lopatku","wooden paddle",8,72,5,6]]},{"title":"Jákobova noc pod hvězdami","back":"ladder-chapter-2.webp","story":"ladder","ref":"Genesis 28,10–12","objects":[["měsíc","moon",89.3,12.5,3.4,4],["kámen pod hlavou","stone pillow",12,55,9,10],["sandál","sandal",91,76,5,5],["hůl","staff",37,85,11,5],["zabalenou přikrývku","rolled blanket",9,72,7,8],["fialové květiny","purple flowers",9,90,7,6],["strom","tree",7,20,6,18],["hory","mountains",78,40,15,5]]},{"title":"Noemova archa v bouři","back":"noe-chapter-2.webp","story":"noe","ref":"Genesis 7","objects":[["střechu archy","roof",59,31,18,5],["dveře","door",67.5,46,2.8,4.7],["okna pod střechou","windows",51,39,13,2.7],["vlnu v popředí","wave",66,80,22,10],["dešťové mraky","rain clouds",56,10,20,9]]}];

let seekVariant='symbols',seekDetailRound=null,seekDetailZoom=false;
function seekDetailStart(){const key='bd-seek-detail-next-v1';let index=0;try{index=Number(localStorage.getItem(key)||0)%seekDetailScenes.length;localStorage.setItem(key,String((index+1)%seekDetailScenes.length));}catch{}const scene=seekDetailScenes[index]||seekDetailScenes[0];seekDetailRound={...scene,index,targets:seekShuffle(scene.objects.map((_,i)=>i)).slice(0,seekDifficulty==='easy'?Math.min(4,scene.objects.length):seekDifficulty==='medium'?Math.min(6,scene.objects.length):scene.objects.length)};seekDetailZoom=false;}
function seekDetailCurrent(){if(!seekDetailRound)seekDetailStart();return seekDetailRound;}
function seekDetailPrompt(o){const [cs,en]=o;return seekLanguage==='cs'?'Najdi '+miniEsc(cs):'Find: <span lang="en">'+miniEsc(en)+'</span>'+((seekLanguage==='both'||seekTranslation)?' <small>('+miniEsc(cs)+')</small>':'');}
function seekVariantHtml(){return '<div class="seek-choice-row seek-variant"><button type="button" data-seek-variant="symbols" aria-pressed="'+(seekVariant==='symbols')+'">🧸 Hledání symbolů</button><button type="button" data-seek-variant="detail" aria-pressed="'+(seekVariant==='detail')+'">🔍 Předměty v obrázku</button></div>';}
function seekDetailRender(){
 const s=seekDetailCurrent(),done=miniStep>=s.targets.length,o=s.objects[s.targets[Math.min(miniStep,s.targets.length-1)]];
 if(done){seekClockComplete(s);if(!miniDone){miniDone=true;if(typeof grantStars==='function'){grantStars('mini:seek-detail:'+s.back,5);save();}}}
 const marks=[...miniFound].map(i=>{const p=s.objects[i];return '<span class="seek-detail-mark" style="left:'+p[2]+'%;top:'+p[3]+'%">✓</span>';}).join('');
 const hint=seekLocationHint&&!done?'<span class="seek-detail-hint" style="left:'+o[2]+'%;top:'+o[3]+'%;width:'+2*o[4]+'%;height:'+2*o[5]+'%"></span>':'';
 const words=done?'<details class="bd-game-study"><summary>📚 Slovíčka z této hry</summary>'+s.targets.map(i=>{const p=s.objects[i];return '<p><strong lang="en">'+miniEsc(p[1])+'</strong> – '+miniEsc(p[0])+' <button type="button" data-seek-speak-word="'+miniEsc(p[1])+'">🔊</button></p>';}).join('')+'</details>':'';
 return seekVariantHtml()+'<h2>🔍 '+miniEsc(s.title)+'</h2><p class="muted">Scéna '+(s.index+1)+' z '+seekDetailScenes.length+' · '+miniEsc(s.ref)+'</p>'+bdSourceLink(s.story,s.ref)+seekSettingsHtml()+seekClockHtml(s,done)+'<p>Hledej přímo v ilustraci. Na hledaný předmět klepni prstem nebo myší.</p><div class="mini-seek-prompt">'+(done?'✅ Vše nalezeno!':'Úkol '+(miniStep+1)+' z '+s.targets.length+': <strong>'+seekDetailPrompt(o)+'</strong>'+(seekLanguage!=='cs'?' <button class="btn alt" data-seek-speak>🔊 Poslech</button>':'')+(seekLanguage==='en'?' <button class="btn alt" data-seek-translate>'+(seekTranslation?'Skrýt překlad':'🇨🇿 Překlad')+'</button>':''))+'</div><button class="btn alt" data-seek-detail-zoom>'+ (seekDetailZoom?'Zmenšit obrázek':'🔎 Zvětšit obrázek')+'</button><div class="seek-detail-scroll"><div class="seek-detail-image '+(seekDetailZoom?'zoomed':'')+'" data-seek-detail-image><img src="assets/'+s.back+'" alt="Biblická ilustrace: '+miniEsc(s.title)+'" draggable="false">'+marks+hint+'</div></div><p class="mini-feedback" role="status">'+miniEsc(miniMessage||'Klepni na hledaný předmět.')+'</p>'+(done?words+miniCompleteText():'<div class="mini-seek-actions"><span>Omylů u předmětu: '+miniWrong+'</span><button class="btn alt" data-mini-hint>💡 Nápověda</button></div><button class="btn alt" data-mini-next>Další obrázek →</button>');
}
function seekDetailHit(x,y){const s=seekDetailCurrent(),i=s.targets[miniStep];if(i===undefined)return;const [cs,en,cx,cy,rx,ry]=s.objects[i];if(Math.abs(x-cx)<=rx&&Math.abs(y-cy)<=ry){miniFound.add(i);miniStep++;miniWrong=0;seekTranslation=false;seekLocationHint=false;miniMessage='✅ Správně! '+(seekLanguage==='cs'?'':en+' = '+cs+'. ');}else{miniWrong++;miniMessage='To není hledaný předmět. Zkus jiné místo.';}}

let seekClockStart=null,seekClockFinish=null,seekClockInterval=null,seekClockRecord=null,seekClockNewBest=false,seekClockAssisted=false;
function seekClockReset(){if(seekClockInterval!==null)clearInterval(seekClockInterval);seekClockInterval=null;seekClockStart=null;seekClockFinish=null;seekClockRecord=null;seekClockNewBest=false;seekClockAssisted=false;}
function seekClockKey(scene){return [seekVariant,scene.back,seekDifficulty,seekLanguage,scene.targets.length].join(':');}
function seekClockRead(key){const n=state.seekTimeRecords?.[key];return Number.isFinite(n)&&n>=0?n:null;}
function seekClockFormat(ms){const sec=Math.floor(Math.max(0,ms)/1000);return String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0');}
function seekClockElapsed(){return seekClockStart===null?0:(seekClockFinish??performance.now())-seekClockStart;}
function seekClockUpdate(){const el=app.querySelector('[data-seek-clock]');if(!el||current.page!=='mini-game'||current.id!=='seek'){if(seekClockInterval!==null)clearInterval(seekClockInterval);seekClockInterval=null;return;}el.textContent=seekClockFormat(seekClockElapsed());}
function seekClockArm(scene){if(seekClockStart!==null)return;seekClockStart=performance.now();seekClockRecord=seekClockRead(seekClockKey(scene));seekClockInterval=setInterval(seekClockUpdate,250);}
function seekClockComplete(scene){if(seekClockFinish!==null||seekClockStart===null)return;seekClockFinish=performance.now();if(seekClockInterval!==null)clearInterval(seekClockInterval);seekClockInterval=null;const key=seekClockKey(scene),elapsed=Math.max(0,Math.round(seekClockElapsed())),best=seekClockRead(key);seekClockRecord=best;if(!seekClockAssisted&&(best===null||elapsed<best)){state.seekTimeRecords??={};state.seekTimeRecords[key]=elapsed;seekClockRecord=elapsed;seekClockNewBest=true;save();}}
function seekClockHtml(scene,done){const best=seekClockFinish!==null?seekClockRecord:seekClockRead(seekClockKey(scene));return '<div class="seek-time-bar"><span>⏱️ '+(done?'Výsledný čas':'Čas')+': <strong data-seek-clock>'+seekClockFormat(seekClockElapsed())+'</strong></span><span>🏆 Osobní rekord: <strong>'+(best===null?'—':seekClockFormat(best))+'</strong></span>'+(done&&seekClockNewBest?'<span class="seek-new-best">🎉 Nový osobní rekord!</span>':'')+(seekClockAssisted?'<small>Hra s nápovědou – čas se měří, ale nezapočítává do rekordu.</small>':'')+'</div>';}
function seekClockRenderReady(){if(!window.BD_EXPANDED_GAMES||current.page!=='mini-game'||current.id!=='seek')return;const scene=seekVariant==='detail'?seekDetailCurrent():seekCurrent();if(miniStep>=scene.targets.length)return;if(seekClockStart===null){const img=app.querySelector('.seek-detail-image img');if(img&&!img.complete){const expected=scene;const start=()=>{if(current.page==='mini-game'&&current.id==='seek'&&seekVariant==='detail'&&seekDetailRound===expected&&app.contains(img)){seekClockArm(expected);seekClockUpdate();}};img.addEventListener('load',start,{once:true});img.addEventListener('error',start,{once:true});return;}seekClockArm(scene);}else if(seekClockInterval===null&&seekClockFinish===null)seekClockInterval=setInterval(seekClockUpdate,250);seekClockUpdate();}


/* Biblický stavitel 2.0 */
const builderProjects=[
 ['Noemova archa','Postav archu na suché zemi. Genesis 6.','noe','Genesis 6',[
 ['Trup','hull',10,73,80,22,0],['Dřevěné boky','wood',19,43,62,31,1],['Střecha','roof',14,22,72,23,2],['Dveře','door',45,52,12,22,3],['Levý otvor','window',26,48,10,12,3],['Pravý otvor','window',64,48,10,12,3],['Nástupní rampa','ramp',52,78,23,17,4],['Levá výztuha','beam',13,56,7,18,3],['Pravá výztuha','beam',80,56,7,18,3]]],
 ['Stan setkávání','Rozmísti vybavení v otevřené svatyni. Schrána patří za vnitřní závěs.',null,'Exodus 25–27',[
 ['Podlaha','floor',9,66,82,25,0],['Levá stěna','cloth',12,25,14,44,1],['Zadní stěna','cloth',26,22,62,24,1],['Vnitřní závěs','curtain',40,37,8,35,2],['Schrána smlouvy','chest',22,48,15,19,3],['Stůl s chleby','table',63,43,17,17,3],['Sedmiramenný svícen','menorah',64,67,13,20,3],['Kadidlový oltář','altar',49,49,11,18,3],['Vstupní závěs','curtain',87,35,8,37,2]]],
 ['Šalomounův chrám','Sestav průčelí chrámu se dvěma bronzovými sloupy.',null,'1. Královská 6–7',[
 ['Podstava','floor',14,78,72,17,0],['Chrámové zdi','stone',24,35,52,43,1],['Střecha','roof',18,17,64,22,2],['Vstup','door',44,48,13,29,3],['Levý sloup Jachín','pillar',30,43,10,36,3],['Pravý sloup Boaz','pillar',61,43,10,36,3],['Levý otvor','window',34,35,9,10,3],['Pravý otvor','window',59,35,9,10,3],['Schodiště','steps',40,82,23,14,4]]],
 ['Babylonská věž','Sestav stupňovitou věž z cihel. Její přesná původní podoba není známa.','babel','Genesis 11',[
 ['Plošina','floor',10,83,80,12,0],['První patro','brick',13,65,74,20,1],['Druhé patro','brick',23,49,54,18,2],['Třetí patro','brick',33,33,34,18,3],['Čtvrté patro','brick',42,17,16,18,4],['Levé schodiště','steps',14,70,20,22,5],['Pravé schodiště','steps',67,53,18,22,5],['Horní vstup','door',46,21,8,14,5]]],
 ['Jákobův památník','Postav pamětní kámen u Betelu a připrav cestovní věci.','ladder','Genesis 28,18–19',[
 ['Podloží','floor',25,78,50,16,0],['Pamětní kámen','rock',41,30,18,50,1],['Džbán s olejem','jar',64,61,12,20,2],['Cestovní hůl','staff',16,38,10,43,2],['Přikrývka','cloth',11,76,17,14,2],['Cestovní vak','bag',77,74,13,17,2]]],
 ['Noemův oltář','Sestav oltář po potopě. Duha připomíná Boží smlouvu.','noe','Genesis 8,20–9,13',[
 ['Podstava','floor',27,77,46,16,0],['Spodní kameny','stone',32,62,36,17,1],['Horní kameny','stone',34,46,32,18,2],['Dřevo','wood',37,38,26,10,3],['Oheň','fire',43,20,14,21,4],['Duha','rainbow',13,4,74,36,4]]],
 ['Hradby Jeruzaléma','Obnov hradby, osaď bránu a dokonči věže.',null,'Nehemjáš 2–6',[
 ['Základ hradeb','floor',5,81,90,13,0],['Levá věž','tower',7,28,17,55,1],['Pravá věž','tower',76,28,17,55,1],['Levá zeď','stone',24,52,22,31,1],['Pravá zeď','stone',54,52,22,31,1],['Městská brána','gate',42,49,16,34,2],['Levé cimbuří','crest',24,42,22,11,2],['Pravé cimbuří','crest',54,42,22,11,2],['Nadpraží brány','beam',40,40,20,9,2]]],
 ['Dům na skále','Postav dům na pevném podloží, nikoli na písku.',null,'Matouš 7,24–27',[
 ['Skála','rock',18,76,64,20,0],['Kamenný základ','floor',24,66,52,13,1],['Stěny','stone',29,35,42,33,2],['Střecha','roof',21,15,58,25,3],['Dveře','door',45,44,11,24,4],['Levé okno','window',33,43,9,12,4],['Pravé okno','window',59,43,9,12,4],['Schod','steps',42,69,16,12,4]]],
 ['Abrahamův oltář','Připrav oltář a tábor v krajině.','abram','Genesis 12,6–8',[
 ['Podloží','floor',11,78,34,15,0],['Spodní kameny','stone',15,61,26,19,1],['Horní kameny','stone',17,45,22,17,2],['Dřevo','wood',19,38,18,9,3],['Stan','tent',52,30,39,46,1],['Stanový vstup','curtain',67,49,11,25,2],['Džbán','jar',48,76,10,16,3]]],
 ['Pokoj pro Elíšu','Zařiď pokoj lůžkem, stolem, židlí a svícnem.',null,'2. Královská 4,8–10',[
 ['Podlaha','floor',9,73,82,20,0],['Zadní stěna','stone',14,16,72,57,1],['Lůžko','bed',18,48,29,27,2],['Stůl','table',60,43,24,25,2],['Židle','chair',49,61,12,23,2],['Svícen','lamp',68,28,11,17,3],['Dveře','door',36,24,12,25,2]]]
];
const builderDecoys=[['Písečný základ','sand'],['Kolo vozu','wheel'],['Slaměná střecha','straw'],['Měděný kotel','pot'],['Dřevěné lešení','staff'],['Kovová mříž','gate'],['Kamenný sloup','pillar'],['Cihlová přepážka','brick']];
const builderRotatable=new Set(['roof','door','steps','ramp','staff','chair','bed','tent','jar','lamp','menorah','gate','table','chest','fire','rainbow','hull']);
const builderModes=[['easy','Učeň'],['medium','Stavitel'],['hard','Mistr']];
let builderMode='medium',builderRound=null,builderTimer=null;
function builderShuffle(a){a=[...a];for(let n=a.length-1;n>0;n--){const k=Math.floor(Math.random()*(n+1));[a[n],a[k]]=[a[k],a[n]];}return a;}
function builderReset(){
 if(builderTimer!==null)clearInterval(builderTimer);builderTimer=null;
 const p=builderProjects[miniLevel%builderProjects.length],parts=p[4],all=parts.map((_,n)=>n),count=builderMode==='easy'?Math.min(5,all.length):builderMode==='medium'?Math.min(7,all.length):all.length;
 const targets=all.slice(0,count),decoys=builderShuffle(builderDecoys.map((_,n)=>parts.length+n)).slice(0,builderMode==='easy'?2:builderMode==='medium'?4:5),rot={};
 targets.forEach(n=>rot[n]=builderMode==='hard'&&builderRotatable.has(parts[n][1])?Math.floor(Math.random()*4)*90:0);
 if(builderMode==='hard'&&!targets.some(n=>rot[n])){const k=targets.find(n=>builderRotatable.has(parts[n][1]));if(k!==undefined)rot[k]=90;}
 builderRound={p,targets,placed:new Set(),order:builderShuffle([...targets,...decoys]),rot,selected:null,errors:0,hints:0,hint:null,start:null,end:null,best:false};miniDone=false;miniMessage='';miniStep=0;
 if(miniLevel===0)arkReset();
 if(miniLevel===babelLevel)babelReset();
 if(miniLevel===houseLevel)houseReset();
}
function builderArt(type){
 const stroke='#624b36',wood='#b77f46',gold='#e2b64b',stone='#c1ab88';
 const r=(x,y,w,h,f,rx=1)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+f+'" stroke="'+stroke+'" stroke-width="1.5"/>';
 const p=(d,f)=>'<path d="'+d+'" fill="'+f+'" stroke="'+stroke+'" stroke-width="1.5" stroke-linejoin="round"/>';
 const l=d=>'<path d="'+d+'" fill="none" stroke="'+stroke+'" stroke-width="1.2" opacity=".65"/>';
 const masonry=color=>r(3,5,94,50,color,2)+l('M3 20H97M3 37H97M25 5V20M70 5V20M14 20V37M52 20V37M85 20V37M35 37V55M72 37V55')+p('M3 5L12 1H97V5Z','#e7d5b6');
 const art={
 floor:()=>p('M2 25L19 9H98L81 25V50H2Z','#ad936e')+p('M2 25L19 9H98L81 25Z','#e1c9a0')+l('M2 40H81M30 25V40M63 40V50M81 25L98 9V34L81 50'),
 wood:()=>r(3,4,94,52,wood)+l('M3 15H97M3 29H97M3 43H97M27 4V15M68 15V29M40 29V43M76 43V56'),
 brick:()=>masonry('#c5845e'),stone:()=>masonry(stone),
 hull:()=>p('M3 5H97L84 47Q50 65 16 47Z',wood)+l('M8 17H92M12 30Q50 38 88 30M16 43Q50 54 84 43M32 5L36 51M69 5L65 51'),
 roof:()=>p('M2 48L50 3L98 48L90 57H10Z','#9b5836')+p('M50 3L98 48L90 57L50 17Z','#75402c')+l('M14 38L86 38M27 25H73M38 14H62'),
 door:()=>r(15,2,70,56,wood,3)+l('M28 3V57M43 3V57M58 3V57M73 3V57M15 13H85M15 46H85')+'<circle cx="69" cy="31" r="3" fill="#edc76a"/>',
 window:()=>r(8,5,84,50,'#785334',3)+r(17,12,66,36,'#a5cfdb',2)+l('M50 12V48M17 30H83'),
 ramp:()=>p('M12 4H67L96 55H2Z','#b88b55')+l('M10 19H77M7 32H84M4 45H91'),
 beam:()=>r(6,5,88,50,'#95623a',2)+l('M12 17H88M12 43H88M22 5V55M78 5V55'),
 cloth:()=>p('M3 4H97L91 56H9Z','#d4b68b')+l('M18 5L22 55M35 5L37 55M65 5L63 55M82 5L78 55'),
 curtain:()=>r(3,2,94,56,'#813f63',1)+l('M14 2V58M28 2V58M42 2V58M58 2V58M72 2V58M86 2V58')+p('M3 3H97V9H3Z',gold),
 chest:()=>r(15,19,70,35,gold,2)+p('M10 19L25 8H83L92 19Z','#f3d37d')+l('M19 30H81M3 51H97')+r(45,28,10,12,'#b17f27'),
 table:()=>r(17,18,66,9,wood)+r(22,27,8,30,'#895832')+r(70,27,8,30,'#895832')+r(24,7,20,10,'#e1ba76',5)+r(53,7,20,10,'#e1ba76',5),
 menorah:()=>'<path d="M50 9V52M18 10V20Q18 41 50 42Q82 41 82 20V10M29 10V22Q29 36 50 37Q71 36 71 22V10M40 10V23Q40 30 50 31Q60 30 60 23V10" fill="none" stroke="#b88c26" stroke-width="5" stroke-linecap="round"/><path d="M35 56H65L58 49H42Z" fill="#d9ad47"/>'+[18,29,40,50,60,71,82].map(x=>'<ellipse cx="'+x+'" cy="6" rx="3" ry="5" fill="#f3a332"/>').join(''),
 altar:()=>r(18,18,64,39,'#c69a41')+r(13,10,74,10,'#e8c15c')+r(14,3,7,9,'#b3882e')+r(79,3,7,9,'#b3882e'),
 pillar:()=>r(19,5,62,8,gold)+r(28,12,44,39,'#b58b45')+r(17,50,66,8,gold)+l('M38 15V49M50 15V49M62 15V49'),
 steps:()=>p('M2 54V43H22V32H42V21H62V10H98V54Z','#c6ab86')+l('M2 43H98M22 32H98M42 21H98'),
 rock:()=>p('M3 46L15 22L39 4L70 8L96 35L89 55L27 57Z','#9b998d')+p('M15 22L39 4L70 8L55 29Z','#c4c0aa')+l('M55 29L89 55M15 22L27 57'),
 jar:()=>p('M37 2H63V13Q87 22 83 40Q80 57 50 58Q20 57 17 40Q13 22 37 13Z','#b9764e')+l('M37 13H63M24 28Q50 38 76 28'),
 pot:()=>p('M11 20H89L82 45Q50 62 18 45Z','#b5754b')+r(8,15,84,8,'#d39b64',4)+l('M10 24Q0 24 6 36L17 39M90 24Q100 24 94 36L83 39'),
 staff:()=>p('M45 58L48 7Q56 -1 72 5L70 13Q60 8 56 13L53 58Z','#986237'),
 bag:()=>p('M36 5H64L60 13Q91 32 77 51Q50 65 23 51Q9 32 40 13Z','#b1915d')+l('M36 14H64M28 44Q50 52 72 44'),
 fire:()=>p('M20 53Q5 35 33 17Q24 35 47 28Q60 13 54 2Q93 27 80 50Q72 61 47 58Z','#e47a30')+p('M35 55Q30 43 50 28Q72 47 63 55Z','#ffcf54'),
 rainbow:()=>['#ca6252','#e8a150','#e6ce57','#80a86d','#6d9fc6'].map((col,n)=>'<path d="M'+(4+n*5)+' 56 A'+(46-n*5)+' '+(51-n*6)+' 0 0 1 '+(96-n*5)+' 56" fill="none" stroke="'+col+'" stroke-width="5"/>').join(''),
 tower:()=>r(8,15,84,42,stone)+l('M8 27H92M8 41H92M32 15V27M62 27V41M25 41V57')+p('M4 3H21V12H33V3H49V12H62V3H78V12H96V18H4Z','#b09b7d')+r(40,22,20,12,'#655545'),
 gate:()=>p('M8 58V26Q50 -17 92 26V58Z','#986139')+l('M25 19V58M42 10V58M58 10V58M75 19V58M50 5V58M8 41H92'),
 crest:()=>p('M2 55V7H19V30H33V7H49V30H63V7H79V30H98V55Z',stone),
 tent:()=>p('M2 57L50 3L98 57Z','#bc9160')+p('M50 3L98 57H64Z','#96704e')+l('M50 3V57M2 57L50 3L98 57'),
 bed:()=>r(7,31,86,17,wood)+r(9,12,82,22,'#d7c49c',5)+r(13,15,23,15,'#f3e7cc',5)+r(9,47,7,11,wood)+r(84,47,7,11,wood),
 chair:()=>r(22,5,12,29,wood)+r(22,31,57,9,wood)+r(25,40,8,17,wood)+r(68,40,8,17,wood),
 lamp:()=>p('M20 31Q30 54 67 47L91 29L67 29Q44 13 20 31Z','#bb8741')+p('M77 26Q68 17 80 5Q91 18 77 26Z','#ef9f32'),
 sand:()=>p('M2 50Q21 20 50 37Q73 8 98 50Z','#e6c187'),
 wheel:()=>'<circle cx="50" cy="30" r="25" fill="none" stroke="#9c673c" stroke-width="8"/>'+l('M50 5V55M25 30H75M32 12L68 48M32 48L68 12')+'<circle cx="50" cy="30" r="5" fill="#715035"/>',
 straw:()=>p('M2 49L50 4L98 49Z','#d1aa55')+l('M50 4L20 49M50 4L35 49M50 4L50 49M50 4L65 49M50 4L80 49')
 };
 return '<svg viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true" focusable="false">'+(art[type]||art.rock)()+'</svg>';
}
function builderKey(){return miniLevel+':'+builderMode;}
function builderRecordKey(){return 'v243:'+builderKey();}
function builderTime(){const r=builderRound;return r&&r.start!==null?(r.end??performance.now())-r.start:0;}
function builderTick(){const el=app.querySelector('[data-builder-clock]');if(!el||current.page!=='mini-game'||current.id!=='build'||builderRound.end!==null){clearInterval(builderTimer);builderTimer=null;return;}el.textContent=seekClockFormat(builderTime());}
function builderStart(){const r=builderRound;if(r.start===null)r.start=performance.now();if(builderTimer===null&&r.end===null)builderTimer=setInterval(builderTick,250);}
function builderStars(){const r=builderRound;return Math.max(1,3-Math.min(2,Math.ceil((r.errors+2*r.hints)/3)));}
function builderFinish(){
 const r=builderRound;r.end=performance.now();clearInterval(builderTimer);builderTimer=null;
 const ms=Math.round(builderTime()),key=builderKey(),recordKey=builderRecordKey();state.builderProgress??={};state.builderRecords??={};
 state.builderProgress[key]=Math.max(builderStars(),state.builderProgress[key]||0);
 if(!r.hints&&!r.errors&&(!Number.isFinite(state.builderRecords[recordKey])||ms<state.builderRecords[recordKey])){state.builderRecords[recordKey]=ms;r.best=true;}
 miniReward();save();
}
function builderStage(){const r=builderRound;return Math.min(...r.targets.filter(n=>!r.placed.has(n)).map(n=>r.p[4][n][6]));}
function builderSlot(n){
 const r=builderRound;if(!r||r.end!==null||!r.targets.includes(n)||r.placed.has(n))return;
 if(r.selected===null){miniMessage='Nejdřív vyber dílek v zásobníku.';renderMiniGame();return;}
 builderStart();
 if(r.selected!==n){r.errors++;miniMessage='Tento dílek sem nepatří. Zkus jiné místo.';}
 else if((r.rot[n]||0)!==0){r.errors++;miniMessage='Dílek je otočený. Otoč jej do správné polohy.';}
 else if(r.p[4][n][6]!==builderStage()){r.errors++;miniMessage='Nejdřív dokonči předchozí etapu.';}
 else{r.placed.add(n);r.selected=null;r.hint=null;miniStep=r.placed.size;miniMessage='Správně! '+r.p[4][n][0]+' je na svém místě.';if(r.placed.size===r.targets.length)builderFinish();}
 renderMiniGame();
}
function builderAction(control){
 if(control.hasAttribute('data-house-open')){miniLevel=houseLevel;builderReset();renderMiniGame();return true;}
 if(control.hasAttribute('data-house-mission')){const n=Number(control.dataset.houseMission);if(houseMissions[n]){houseIndex=n;miniLevel=houseLevel;houseMenu=false;builderReset();renderMiniGame();}return true;}
 if(miniLevel===houseLevel&&houseAction(control))return true;
 if(control.hasAttribute('data-babel-mission')){const n=Number(control.dataset.babelMission);if(babelMissions[n]){babelIndex=n;miniLevel=babelLevel;babelMenuOpen=false;builderReset();renderMiniGame();}return true;}
 if(control.hasAttribute('data-babel-open')){miniLevel=babelLevel;builderReset();renderMiniGame();return true;}
 if(miniLevel===babelLevel&&babelAction(control))return true;
 if(control.hasAttribute('data-ark-menu-toggle')){arkMissionMenuOpen=!arkMissionMenuOpen;renderMiniGame();return true;}
 if(control.hasAttribute('data-ark-mission')){if(arkSelectMission(control.dataset.arkMission))renderMiniGame();return true;}
 if(miniLevel===0&&arkAction(control))return true;
 const r=builderRound;
 if(control.hasAttribute('data-builder-project')){miniLevel=Number(control.dataset.builderProject);builderReset();}
 else if(control.hasAttribute('data-builder-mode')){builderMode=control.dataset.builderMode;try{localStorage.setItem('bd-builder-mode-v2',builderMode);}catch{}builderReset();}
 else if(control.hasAttribute('data-builder-restart'))builderReset();
 else if(control.hasAttribute('data-builder-piece')&&r.end===null){builderStart();r.selected=Number(control.dataset.builderPiece);r.hint=null;miniMessage=builderMode==='hard'&&(r.rot[r.selected]||0)!==0?'Vybraný dílek je otočený. Použij tlačítko Otočit, potom vyber místo.':'Vyber místo ve stavbě.';}
 else if(control.hasAttribute('data-builder-slot')){builderSlot(Number(control.dataset.builderSlot));return true;}
 else if(control.hasAttribute('data-builder-rotate')&&r.selected!==null&&r.end===null){r.rot[r.selected]=((r.rot[r.selected]||0)+90)%360;miniMessage=r.rot[r.selected]?'Dílek je stále otočený. Můžeš jej znovu otočit.':'Dílek je ve správné poloze. Teď najdi jeho místo.';}
 else if(control.hasAttribute('data-builder-hint')&&r.end===null){builderStart();r.hints++;r.hint=r.targets.find(n=>!r.placed.has(n)&&r.p[4][n][6]===builderStage());r.selected=r.hint;r.rot[r.hint]=0;miniMessage='Nápověda: '+r.p[4][r.hint][0]+'. Umísti zvýrazněný dílek na vyznačené místo.';}
 else if(control.hasAttribute('data-builder-gallery')){const el=app.querySelector('.builder-projects');if(el){el.open=true;el.scrollIntoView({block:'nearest',behavior:'smooth'});}return true;}
 else return false;
 renderMiniGame();return true;
}
function builderDrag(e){
 if(current.page!=='mini-game'||current.id!=='build')return;
 const piece=e.target.closest('[data-builder-piece]'),slot=e.target.closest('[data-builder-slot]');
 if(e.type==='dragstart'&&piece&&builderRound?.end===null){builderStart();builderRound.selected=Number(piece.dataset.builderPiece);builderRound.hint=null;e.dataTransfer.setData('text/plain',piece.dataset.builderPiece);e.dataTransfer.effectAllowed='move';}
 if(e.type==='dragover'&&slot){e.preventDefault();e.dataTransfer.dropEffect='move';}
 if(e.type==='drop'&&slot){e.preventDefault();builderSlot(Number(slot.dataset.builderSlot));}
}
document.addEventListener('dragstart',builderDrag);document.addEventListener('dragover',builderDrag);document.addEventListener('drop',builderDrag);
function builderRender(){
 if(!builderRound||builderRound.p!==builderProjects[miniLevel%builderProjects.length])builderReset();
 if(miniLevel===0)return arkRender();
 if(miniLevel===babelLevel)return babelRender();
 if(miniLevel===houseLevel)return houseRender();
 const r=builderRound,[name,mission,story,ref,parts]=r.p,done=r.end!==null,stage=builderStage(),percent=Math.round(r.placed.size/r.targets.length*100);
 const positioned=([label,type,x,y,w,h])=>'left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%;';
 const fixed=parts.map((part,n)=>r.placed.has(n)||(!r.targets.includes(n)&&(done||part[6]<stage))?'<div class="builder-fixed" style="'+positioned(part)+'">'+builderArt(part[1])+'</div>':'').join('');
 const slots=parts.map((part,n)=>{
  if(!r.targets.includes(n)||r.placed.has(n)||part[6]!==stage)return '';
  const [label,type,x,y,w,h]=part,hint=r.hint===n,outline=builderMode==='easy'||hint;
  const pos=outline?positioned(part):'left:'+(x+w/2)+'%;top:'+(y+h/2)+'%;';
  return '<button type="button" class="builder-slot '+(!outline?'marker builder-neutral ':'')+(hint?'hint':'')+'" style="'+pos+'z-index:'+Math.round(1000/(w*h)+20)+'" data-builder-slot="'+n+'" aria-label="'+miniEsc(hint?label:'Stavební místo '+(n+1))+'">'+(outline?builderArt(type):'<span aria-hidden="true">+</span>')+(hint?'<small>'+miniEsc(label)+'</small>':'')+'</button>';
 }).join('');
 const pool=r.order.filter(n=>!r.placed.has(n)).map(n=>{const [label,type]=n<parts.length?parts[n]:builderDecoys[n-parts.length],turned=builderMode==='hard'&&!!r.rot[n];return '<button type="button" draggable="true" data-builder-piece="'+n+'" class="builder-piece '+(r.selected===n?'selected ':'')+(r.hint===n?'hint':'')+'" aria-pressed="'+(r.selected===n)+'"><span class="builder-art" style="transform:rotate('+(r.rot[n]||0)+'deg)">'+builderArt(type)+'</span><strong>'+miniEsc(label)+'</strong>'+(turned?'<small class="builder-turned">↻ Otočený</small>':'')+'</button>';}).join('');
 const selectedPart=r.selected===null?null:(r.selected<parts.length?parts[r.selected]:builderDecoys[r.selected-parts.length]);
 const guide=done?'': '<div class="builder-guide"><strong>'+(builderMode==='easy'?'Učeň · rozpoznej tvar':builderMode==='medium'?'Stavitel · promysli správný dílek':'Mistr · stav bez obrysů')+'</strong><p>'+(builderMode==='easy'?'Obrysy napoví tvar, ale názvy ve stavbě už nejsou. Pozor na dva dílky navíc.':builderMode==='medium'?'Křížky ukazují pouze místa, nikoli tvar. Rozhodni podle účelu stavby a etapy. Pozor na čtyři dílky navíc.':'Křížky ukazují místa bez obrysů. Některé dílky jsou otočené – vyber je a použij Otočit 90°.')+'</p></div>';
 const rotatePanel=builderMode!=='hard'||done?'':'<div class="builder-rotation"><div class="builder-rotation-art">'+(selectedPart?'<span class="builder-art" style="transform:rotate('+(r.rot[r.selected]||0)+'deg)">'+builderArt(selectedPart[1])+'</span>':'<span aria-hidden="true">↻</span>')+'</div><div><strong>'+(selectedPart?miniEsc(selectedPart[0]):'Otočení dílků')+'</strong><small>'+(selectedPart?(r.rot[r.selected]?'Otočený – uprav polohu před umístěním.':'Dílek je ve výchozí poloze.'):'Vyber dílek v zásobníku. Označené dílky je potřeba otočit.')+'</small></div><button type="button" class="btn builder-rotate-btn" data-builder-rotate '+(r.selected===null?'disabled':'')+'>↻ Otočit 90°</button></div>';
 const gallery=arkGallery();
 const best=state.builderRecords?.[builderRecordKey()];
 const landscape='<svg class="builder-landscape" viewBox="0 0 800 430" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="builderSky" x2="0" y2="1"><stop stop-color="#b5d8e5"/><stop offset="1" stop-color="#fff1ce"/></linearGradient><linearGradient id="builderGround" x2="0" y2="1"><stop stop-color="#d5c293"/><stop offset="1" stop-color="#b39a69"/></linearGradient></defs><rect width="800" height="430" fill="url(#builderSky)"/><circle cx="680" cy="70" r="43" fill="#fff1c1"/><path d="M0 204L100 113L220 198L343 120L475 212L622 121L800 210V430H0Z" fill="#c6bd9a"/><path d="M0 260Q200 218 400 258T800 244V430H0Z" fill="url(#builderGround)"/><ellipse cx="400" cy="391" rx="355" ry="30" fill="#8d7b57" opacity=".25"/></svg>';
 return '<div class="builder-workshop">'+gallery+'<div class="builder-title"><div><span class="builder-kicker">STAVEBNÍ DÍLNA · '+(miniLevel+1)+' / '+builderProjects.length+'</span><h2>'+miniEsc(name)+'</h2><p>'+miniEsc(mission)+'</p></div><div class="builder-mode">'+builderModes.map(([m,l])=>'<button type="button" data-builder-mode="'+m+'" aria-pressed="'+(m===builderMode)+'">'+l+'</button>').join('')+'</div></div>'+bdSourceLink(story,ref)+'<div class="builder-stats"><span>⏱ Čas <strong data-builder-clock>'+seekClockFormat(builderTime())+'</strong></span><span>Chyby <strong>'+r.errors+'</strong></span><span>Nápovědy <strong>'+r.hints+'</strong></span><span>Rekord <strong>'+(Number.isFinite(best)?seekClockFormat(best):'—')+'</strong></span></div><div class="builder-progress"><span>Dokončeno '+r.placed.size+' / '+r.targets.length+'</span><div><i style="width:'+percent+'%"></i></div><b>'+percent+' %</b></div>'+guide+'<div class="builder-board" aria-label="Staveniště">'+landscape+fixed+slots+'</div><p class="builder-feedback" role="status">'+miniEsc(miniMessage||(done?'Stavba je hotová!':builderMode==='hard'?'Stav po etapách od základů. Díly případně otoč.':'Vyber dílek a klepni na jeho místo, nebo jej přetáhni.'))+'</p>'+(done?'<div class="builder-finish"><strong>Stavba dokončena!</strong><p>'+(r.best?'Nový osobní rekord bez chyb a nápovědy!':'Výsledný čas: '+seekClockFormat(builderTime()))+'</p><p>Hodnocení: '+('★'.repeat(builderStars()))+'</p><button class="btn" data-builder-restart>Postavit znovu</button> <button class="btn alt" data-builder-gallery>Vybrat jinou stavbu</button></div>'+miniCompleteText():'<div class="builder-tray-head"><div><strong>Stavební materiál</strong><small>Etapa '+(stage+1)+' · '+(builderMode==='easy'?'Najdi správnou součást':'Pozor na nadbytečné díly')+'</small></div><div>'+' <button type="button" class="btn alt" data-builder-hint>💡 Nápověda</button></div></div>'+rotatePanel+'<div class="builder-tray">'+pool+'</div>')+'</div>';
}


/* Noemova archa: logická expedice V244 */
const arkCargo={
 elephant:['🐘','Sloni', 'zvířata'],lion:['🦁','Lvi','zvířata'],sheep:['🐑','Ovce','zvířata'],goat:['🐐','Kozy','zvířata'],bird:['🐦','Ptáci','zvířata'],grain:['🌾','Obilí','zásoby'],fruit:['🍎','Ovoce','zásoby'],water:['🛢️','Voda','zásoby']
};

/* V248: six missions, with legacy records retained for the original three. */
const arkMissions=[
 {id:'first',mode:'easy',name:'První nakládka',desc:'Rozděl čtyři skupiny a vyvaž obě strany.',legacy:true,zones:2,cap:5,space:3,weights:{elephant:3,sheep:2,bird:1,grain:2}},
 {id:'water',mode:'easy',name:'Voda pro zvířata',desc:'Najdi místo pro vodu a potravu.',zones:2,cap:5,space:3,weights:{elephant:3,sheep:2,bird:1,grain:2,water:2}},
 {id:'quiet',mode:'medium',name:'Klid mezi zvířaty',desc:'Odděl lvy a rozlož zásoby do čtyř oddílů.',legacy:true,zones:4,cap:5,space:3,weights:{elephant:4,lion:3,sheep:2,bird:1,grain:2,water:2}},
 {id:'supplies',mode:'medium',name:'Zásoby na plavbu',desc:'Rozděl stádo a zásoby podle vzájemných vztahů.',zones:4,cap:5,space:3,weights:{elephant:4,lion:3,sheep:2,goat:2,grain:2,water:3}},
 {id:'storm',mode:'hard',name:'Bouře se blíží',desc:'Vyvaž celou archu a dodrž devět pravidel.',legacy:true,zones:4,cap:6,space:3,weights:{elephant:4,lion:3,sheep:2,goat:2,bird:1,grain:2,fruit:1,water:3}},
 {id:'master',mode:'hard',name:'Mistr archy',desc:'Jen dva náklady na oddíl a přesná rovnováha ve všech směrech.',zones:4,cap:5,space:2,weights:{elephant:4,lion:3,sheep:2,goat:2,bird:1,grain:2,fruit:1,water:3}}
];
let arkRound=null,arkMissionId='first',arkMissionMenuOpen=false;
function arkNarrowScreen(){return typeof window!=='undefined'&&typeof window.matchMedia==='function'&&window.matchMedia('(max-width: 700px)').matches;}
function arkMissionKey(m){return m.legacy?'ark-logic-v244:'+m.mode:'ark-mission-v248:'+m.id;}
function arkSelectMission(id){const m=arkMissions.find(x=>x.id===id);if(!m)return false;arkMissionId=m.id;builderMode=m.mode;miniLevel=0;arkMissionMenuOpen=false;builderReset();return true;}
function arkReset(){
 const m=arkMissions.find(x=>x.id===arkMissionId&&x.mode===builderMode)||arkMissions.find(x=>x.mode===builderMode)||arkMissions[0],ids=Object.keys(m.weights);
 arkMissionId=m.id;builderMode=m.mode;
 arkRound={m,ids:builderShuffle(ids),loc:Object.fromEntries(ids.map(k=>[k,-1])),selected:null,checks:0,hints:0,last:null,hintText:'',finished:false,best:false,rulesOpen:!arkNarrowScreen()};
}
function arkSide(z){return z<0?-1:z%2;}
function arkWeights(r){const weights=Array(r.m.zones).fill(0),counts=Array(r.m.zones).fill(0);for(const k of r.ids){const z=r.loc[k];if(z>=0){weights[z]+=r.m.weights[k];counts[z]++;}}return {weights,counts,left:weights.filter((_,z)=>z%2===0).reduce((a,b)=>a+b,0),right:weights.filter((_,z)=>z%2===1).reduce((a,b)=>a+b,0),front:weights.slice(0,2).reduce((a,b)=>a+b,0),back:weights.slice(2).reduce((a,b)=>a+b,0)};}
function arkRules(r){
 const l=r.loc,m=r.m,{weights,counts,left,right,front,back}=arkWeights(r),placed=k=>l[k]>=0;
 const same=(a,b)=>placed(a)&&placed(b)&&l[a]===l[b];
 const apart=(a,b)=>placed(a)&&placed(b)&&l[a]!==l[b];
 const opposite=(a,b)=>placed(a)&&placed(b)&&arkSide(l[a])!==arkSide(l[b]);
 const half=(k,h)=>placed(k)&&Math.floor(l[k]/2)===h;
 const noOtherAnimals=()=>placed('lion')&&r.ids.every(k=>k==='lion'||arkCargo[k][2]!=='zvířata'||l[k]!==l.lion);
 const rules=[
 ['Všechny skupiny zvířat a zásoby musí být na palubě.',r.ids.every(placed)],
 ['Žádný oddíl nesmí překročit nosnost '+m.cap+' bodů ani kapacitu '+m.space+' skupin.',weights.every(w=>w<=m.cap)&&counts.every(n=>n<=m.space)],
 ['Levá a pravá strana musí mít stejnou celkovou hmotnost.',left===right&&left>0]
 ];
 if(m.legacy){
  rules.push(['Obilí ulož do stejného oddílu jako ovce.',same('sheep','grain')]);
  if(m.zones===4)rules.push(
   ['Lvi nesmí sdílet oddíl s jinou skupinou zvířat.',noOtherAnimals()],
   ['Voda musí být na opačné straně archy než obilí.',opposite('water','grain')]
  );
  if(m.id==='storm')rules.push(
   ['Sloni a ptáci nesmí být ve stejném oddílu.',apart('elephant','bird')],
   ['Příď a záď se mohou lišit nejvýše o 2 body hmotnosti.',Math.abs(front-back)<=2&&front>0&&back>0],
   ['V každé polovině archy (příď a záď) musí být alespoň jedna skupina zásob.',[0,1].every(h=>r.ids.some(k=>arkCargo[k][2]==='zásoby'&&half(k,h)))]
  );
 }else if(m.id==='water'){
  rules.push(['Sloni musí být ve stejném oddílu jako voda.',same('elephant','water')],['Ovce a obilí patří do stejného oddílu.',same('sheep','grain')]);
 }else if(m.id==='supplies'){
  rules.push(['Ovce a kozy musí být spolu.',same('sheep','goat')],['Lvi nesmí sdílet oddíl s jinými zvířaty.',noOtherAnimals()],['Voda musí být na opačné straně než sloni.',opposite('water','elephant')],['Všechny čtyři oddíly musí být obsazené.',counts.every(n=>n>0)],['Příď a záď se mohou lišit nejvýše o 2 body hmotnosti.',Math.abs(front-back)<=2&&front>0&&back>0]);
 }else if(m.id==='master'){
  rules.push(['V každém oddílu musí být přesně dvě skupiny.',counts.every(n=>n===2)],['Ovce a kozy musí být spolu na zádi.',same('sheep','goat')&&half('sheep',1)],['Lvi nesmí sdílet oddíl s jinými zvířaty.',noOtherAnimals()],['Sloni a ptáci nesmí být ve stejném oddílu.',apart('elephant','bird')],['Voda musí být v přední polovině a na opačné straně než ovoce.',half('water',0)&&opposite('water','fruit')],['Příď a záď musí mít přesně stejnou hmotnost.',front===back&&front>0],['V každé polovině archy musí být alespoň jedna skupina zásob.',[0,1].every(h=>r.ids.some(k=>arkCargo[k][2]==='zásoby'&&half(k,h)))]);
 }
 return rules;
}
function arkKey(){return arkMissionKey(arkRound.m);}
function arkPlace(z){
 const r=arkRound;if(!r||r.finished||!r.selected||z<0||z>=r.m.zones)return;
 builderStart();r.loc[r.selected]=z;r.selected=null;r.last=null;r.hintText='';renderMiniGame();
}
function arkCheck(){
 const r=arkRound;if(r.finished)return;builderStart();const rules=arkRules(r);r.checks++;
 r.last={passed:rules.filter(x=>x[1]).length,total:rules.length,failed:rules.filter(x=>!x[1]).map(x=>x[0])};r.hintText='';
 if(r.last.passed===r.last.total){
  r.finished=true;r.selected=null;builderRound.end=performance.now();clearInterval(builderTimer);builderTimer=null;
  const ms=Math.round(builderTime()),key=arkKey(),stars=r.hints===0&&r.checks===1?3:r.hints<=1&&r.checks<=3?2:1;
  state.builderProgress??={};state.builderRecords??={};state.builderProgress[key]=Math.max(stars,state.builderProgress[key]||0);
  if(r.hints===0&&r.checks===1&&(!Number.isFinite(state.builderRecords[key])||ms<state.builderRecords[key])){state.builderRecords[key]=ms;r.best=true;}
  if(r.m.legacy)miniReward();else if(!miniDone){miniDone=true;if(typeof grantStars==='function')grantStars('mini:build:ark:'+r.m.id,5);}
  save();
 }
 renderMiniGame();
}
function arkAction(control){
 const r=arkRound;if(!r)return false;
 if(control.hasAttribute('data-ark-rules-toggle')){r.rulesOpen=!r.rulesOpen;}
 else if(control.hasAttribute('data-ark-token')&&!r.finished){builderStart();const k=control.dataset.arkToken;if(!r.ids.includes(k))return true;r.selected=r.selected===k?null:k;r.hintText='';}
 else if(control.hasAttribute('data-ark-zone')){arkPlace(Number(control.dataset.arkZone));return true;}
 else if(control.hasAttribute('data-ark-remove')&&!r.finished){if(r.selected){builderStart();r.loc[r.selected]=-1;r.selected=null;r.last=null;r.hintText='';}}
 else if(control.hasAttribute('data-ark-check')){arkCheck();return true;}
 else if(control.hasAttribute('data-ark-hint')&&!r.finished){builderStart();r.hints++;const failed=arkRules(r).filter(x=>!x[1]);r.hintText=failed.length?'Zaměř se na toto pravidlo: '+failed[0][0]:'Vypadá to dobře. Zkus kontrolu celé archy.';}
 else return false;
 renderMiniGame();return true;
}
function arkDrag(e){
 if(current.page!=='mini-game'||current.id!=='build'||miniLevel!==0||!arkRound||arkRound.finished)return;
 const token=e.target.closest('[data-ark-token]'),zone=e.target.closest('[data-ark-drop]');
 if(e.type==='dragstart'&&token){builderStart();arkRound.selected=token.dataset.arkToken;e.dataTransfer.setData('text/plain',arkRound.selected);e.dataTransfer.effectAllowed='move';}
 if(e.type==='dragover'&&zone){e.preventDefault();e.dataTransfer.dropEffect='move';}
 if(e.type==='drop'&&zone){e.preventDefault();arkPlace(Number(zone.dataset.arkDrop));}
}
document.addEventListener('dragstart',arkDrag);document.addEventListener('dragover',arkDrag);document.addEventListener('drop',arkDrag);

function builderClassicGallery(){
 const items=builderProjects.slice(1),done=items.filter((_,n)=>builderModes.some(([m])=>state.builderProgress?.[(n+1)+':'+m])).length;
 return '<details class="builder-projects builder-classic"><summary>🧱 Klasické stavby · '+done+' / '+items.length+' dokončeno</summary><p>Původní skládání stavebních dílků. Postupně zde mohou vznikat nové logické výpravy.</p><div class="builder-gallery">'+items.map((pr,i)=>{const n=i+1,stars=Math.max(0,...builderModes.map(([m])=>state.builderProgress?.[n+':'+m]||0));return '<button type="button" data-builder-project="'+n+'" aria-pressed="'+(n===miniLevel)+'"><span>'+builderArt(pr[4][2][1])+'</span><strong>'+miniEsc(pr[0])+'</strong><small>'+(stars?'★'.repeat(stars):'Zahájit stavbu')+'</small></button>';}).join('')+'</div></details>';
}
function arkGallery(){
 const done=arkMissions.filter(m=>state.builderProgress?.[arkMissionKey(m)]).length;
 const active=arkMissions.find(m=>m.id===arkMissionId),activeLabel=miniLevel===0&&active?'Mise '+(arkMissions.indexOf(active)+1)+' · '+active.name:'Noemova archa';
 return builderAdventureTabs()+'<section class="ark-mission-menu '+(arkMissionMenuOpen?'is-open':'')+'"><button type="button" class="ark-mobile-missions" data-ark-menu-toggle aria-expanded="'+arkMissionMenuOpen+'" aria-controls="ark-mission-list"><span><small>VYBRAT MISI · '+done+'/6 splněno</small><strong>'+miniEsc(activeLabel)+'</strong></span><b aria-hidden="true">'+(arkMissionMenuOpen?'▴':'▾')+'</b></button><div class="ark-mission-heading"><div><span class="builder-kicker">LOGICKÁ DOBRODRUŽSTVÍ</span><h2>⚓ Noemova archa</h2></div><strong>'+done+' / '+arkMissions.length+' splněno</strong></div><div class="ark-mission-grid" id="ark-mission-list">'+arkMissions.map((m,i)=>{
  const key=arkMissionKey(m),stars=state.builderProgress?.[key]||0,best=state.builderRecords?.[key],active=miniLevel===0&&arkMissionId===m.id,label=builderModes.find(([v])=>v===m.mode)?.[1];
  return '<button type="button" class="ark-mission-card '+m.mode+'" data-ark-mission="'+m.id+'" aria-pressed="'+active+'"><span class="ark-mission-tag">'+(i+1)+' · '+label+'</span><strong>'+miniEsc(m.name)+'</strong><small>'+miniEsc(m.desc)+'</small><span class="ark-mission-record"><span aria-label="'+stars+' ze 3 hvězd">'+('★'.repeat(stars)+'☆'.repeat(3-stars))+'</span><small>'+(Number.isFinite(best)?seekClockFormat(best):stars?'Splněno':'Nová mise')+'</small></span></button>';
 }).join('')+'</div></section>'+builderClassicGallery();
}
/* V245: hand-drawn vector cargo cards */
function arkCargoArt(k){
 const a={
 elephant:'<ellipse cx="46" cy="45" rx="26" ry="19" fill="#8496a7"/><path d="M29 51v17h9l3-17m17 0 2 17h9V49" fill="#6d8193"/><ellipse cx="70" cy="41" rx="16" ry="16" fill="#9baab8"/><ellipse cx="60" cy="39" rx="12" ry="14" fill="#71879b"/><path d="M80 44q1 23 10 16l2-6" fill="none" stroke="#9baab8" stroke-width="9" stroke-linecap="round"/><path d="M81 48l7 4-6 2" fill="#fff3d4"/><circle cx="77" cy="36" r="2" fill="#35444b"/><path d="M20 40q-10 2-10 13" fill="none" stroke="#71879b" stroke-width="3"/>',
 lion:'<path d="M25 42q-15-9-13-24" fill="none" stroke="#b57b3d" stroke-width="4" stroke-linecap="round"/><circle cx="12" cy="18" r="5" fill="#80502d"/><ellipse cx="43" cy="46" rx="25" ry="17" fill="#dbac58"/><path d="M27 52v16h9l3-15m17-1 2 16h9V49" fill="#c38d45"/><path d="M52 26q7-17 20-9 13-7 20 7 11 8 4 22 2 16-14 18-14 7-25-5-13-6-10-19z" fill="#aa6232"/><circle cx="75" cy="39" r="16" fill="#ebbb6b"/><circle cx="63" cy="26" r="5" fill="#e2a35c"/><circle cx="85" cy="26" r="5" fill="#e2a35c"/><circle cx="70" cy="37" r="2" fill="#493627"/><circle cx="80" cy="37" r="2" fill="#493627"/><ellipse cx="75" cy="45" rx="8" ry="5" fill="#f3d09a"/><path d="M72 42h6l-3 3z" fill="#603d2c"/>',
 sheep:'<path d="M27 51v17h8l2-17m19 0 3 17h8V51" fill="#786b5d"/><g fill="#f9f0d7" stroke="#d4c6a9"><circle cx="29" cy="41" r="15"/><circle cx="43" cy="32" r="16"/><circle cx="59" cy="36" r="17"/><circle cx="43" cy="50" r="17"/><circle cx="61" cy="49" r="15"/></g><ellipse cx="75" cy="44" rx="12" ry="15" fill="#9b8872"/><ellipse cx="68" cy="35" rx="9" ry="4" fill="#9b8872" transform="rotate(-25 68 35)"/><ellipse cx="85" cy="35" rx="9" ry="4" fill="#9b8872" transform="rotate(25 85 35)"/><circle cx="79" cy="42" r="2" fill="#423830"/><path d="M78 52q4 2 7-1" fill="none" stroke="#594d40" stroke-width="1.5"/>',
 goat:'<ellipse cx="43" cy="46" rx="25" ry="15" fill="#d2c3ad"/><path d="M25 51v17h7l4-16m20 0 2 16h8V49" fill="#9e917f"/><path d="M20 40l-9-10" stroke="#d2c3ad" stroke-width="6" stroke-linecap="round"/><path d="M62 43q0-20 12-24l8 3 5 17-11 13z" fill="#e6d7bd"/><path d="M69 23q-9-13-4-20 7 7 10 17m3 1q-2-14 6-17 1 11-2 19" fill="#8f775c"/><path d="M72 29l-12-5m21 6 11-5" stroke="#baa68a" stroke-width="5" stroke-linecap="round"/><circle cx="79" cy="32" r="2" fill="#43372c"/><path d="M78 48l-4 12 9-9" fill="#9e917f"/>',
 bird:'<path d="M32 49 12 60l9-21 13-5" fill="#526f78"/><ellipse cx="48" cy="43" rx="25" ry="17" fill="#75a9a9"/><path d="M30 37q21-8 36 7-18 17-36-7" fill="#477d85"/><circle cx="73" cy="30" r="13" fill="#91c6c2"/><path d="M84 30l13 5-13 5" fill="#dfa34d"/><circle cx="77" cy="27" r="2" fill="#314c4e"/><path d="M47 58l-3 9m15-9 3 9M38 67h12m7 0h12" stroke="#a27548" stroke-width="2.5" stroke-linecap="round"/>',
 grain:'<path d="M22 30q5-10 11-12l-3-7h38l-4 7q16 13 17 35 0 15-31 15T19 53z" fill="#c6a370" stroke="#87633d" stroke-width="2"/><path d="M30 20h36M29 24h38" stroke="#866038" stroke-width="3"/><path d="M41 57l10-25m1 25 9-26m-17 12-9-7m10 13 9-5m3-4 9-7" stroke="#f6db8e" stroke-width="3" stroke-linecap="round"/><g fill="#e8bd61"><ellipse cx="42" cy="9" rx="4" ry="9" transform="rotate(-26 42 9)"/><ellipse cx="53" cy="8" rx="4" ry="8" transform="rotate(15 53 8)"/><ellipse cx="61" cy="11" rx="4" ry="8" transform="rotate(28 61 11)"/></g>',
 fruit:'<path d="M22 43q0-20 28-20t28 20" fill="none" stroke="#a67a40" stroke-width="6"/><g stroke="#a85c38"><circle cx="30" cy="40" r="12" fill="#d66e49"/><circle cx="50" cy="35" r="13" fill="#e8ab4d"/><circle cx="70" cy="41" r="12" fill="#bd5d3f"/></g><path d="M50 24q-1-8 10-10-1 10-10 10M30 30q-3-8-12-9 1 9 12 9" fill="#71965a"/><path d="M15 43h70l-9 24H24z" fill="#c69a55" stroke="#946839" stroke-width="2"/><path d="M18 50h64m-62 7h60m-53-14 6 24m9-24 2 24m14-24-2 24m14-24-6 24" stroke="#96703f" stroke-width="1.5"/>',
 water:'<path d="M28 15q22-10 44 0 10 25 0 48-22 9-44 0-10-23 0-48z" fill="#b88750" stroke="#775235" stroke-width="2"/><path d="M37 15q-6 24 0 48m13-50v52m13-50q6 24 0 48" stroke="#936339" stroke-width="2"/><ellipse cx="50" cy="15" rx="22" ry="6" fill="#d5aa72" stroke="#775235" stroke-width="2"/><path d="M25 26q25 8 50 0m-50 26q25 8 50 0" fill="none" stroke="#65767a" stroke-width="5"/><path d="M50 32q-10 14 0 18 10-4 0-18" fill="#b9e3e5" stroke="#4e8794"/>'
 };
 return '<svg viewBox="0 0 100 76" aria-hidden="true" focusable="false"><ellipse cx="50" cy="69" rx="36" ry="4" fill="#5b452c" opacity=".14"/>'+a[k]+'</svg>';
}
function arkSeaArt(){
 const waves=Array.from({length:9},(_,n)=>'<path d="M-25 '+(66+n*55)+'q28-13 56 0t56 0t56 0t56 0M720 '+(43+n*57)+'q28-13 56 0t56 0t56 0t56 0" fill="none" stroke="#d7f0e9" stroke-width="2.5" opacity=".55"/>').join('');
 const ribs=Array.from({length:12},(_,n)=>'<path d="M'+(103+n*65)+' 40v480" stroke="#8e6038" stroke-width="2" opacity=".28"/>').join('');
 return '<svg viewBox="0 0 920 560" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="arkWater" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#b9e4dc"/><stop offset="1" stop-color="#398b9c"/></linearGradient><linearGradient id="arkHull" x2="0" y2="1"><stop stop-color="#d0a063"/><stop offset=".5" stop-color="#a56c3b"/><stop offset="1" stop-color="#66452d"/></linearGradient><pattern id="arkPlanks" width="100" height="23" patternUnits="userSpaceOnUse"><rect width="100" height="23" fill="#d6b17c"/><path d="M0 0H100M0 23H100M50 0V23" stroke="#a97844" stroke-width="1.3"/><path d="M7 7q20-3 38 1m13 8q18 2 33-1" fill="none" stroke="#b88c57"/></pattern><clipPath id="arkDeckClip"><path d="M460 32Q790 52 855 279Q790 502 460 529Q130 502 65 279Q130 52 460 32Z"/></clipPath></defs><rect width="920" height="560" fill="url(#arkWater)"/>'+waves+'<ellipse cx="470" cy="303" rx="418" ry="240" fill="#184e5d" opacity=".21"/><path d="M460 10Q850 35 884 279Q846 537 460 553Q74 537 36 279Q70 35 460 10Z" fill="url(#arkHull)" stroke="#63422c" stroke-width="6"/><path d="M460 23Q818 48 868 279Q818 516 460 540Q102 516 52 279Q102 48 460 23Z" fill="#a96c3e" stroke="#f1ca8c" stroke-width="5"/><path d="M460 32Q790 52 855 279Q790 502 460 529Q130 502 65 279Q130 52 460 32Z" fill="url(#arkPlanks)" stroke="#68482f" stroke-width="5"/><g clip-path="url(#arkDeckClip)">'+ribs+'<path d="M460 37v486M78 279H842" stroke="#77482e" stroke-width="13"/><path d="M460 37v486M78 279H842" stroke="#e9bd7a" stroke-width="5"/></g><path d="M460 16l20 36h-40z" fill="#edc58b" stroke="#8b5a36" stroke-width="2"/></svg>';
}
function arkCelebration(r){
 const n=r.hints===0&&r.checks===1?3:r.hints<=1&&r.checks<=3?2:1;
 return '<section class="ark-victory"><div class="ark-victory-kicker">EXPEDICE DOKONČENA</div><div class="ark-victory-stars" aria-label="'+n+' ze 3 hvězd">'+[0,1,2].map(i=>'<span class="'+(i<n?'earned':'')+'">★</span>').join('')+'</div><h2>Archa může vyplout!</h2><p>'+ (r.best?'Nový osobní rekord bez nápovědy!':'Všechny podmínky jsou splněny.')+'</p><div class="ark-victory-stats"><div><small>Výsledný čas</small><strong>'+seekClockFormat(builderTime())+'</strong></div><div><small>Kontroly</small><strong>'+r.checks+'</strong></div><div><small>Nápovědy</small><strong>'+r.hints+'</strong></div></div><div class="ark-victory-actions"><button class="btn" type="button" data-builder-restart>↻ Hrát znovu</button>'+(arkMissions.indexOf(r.m)<arkMissions.length-1?'<button class="btn alt" type="button" data-ark-mission="'+arkMissions[arkMissions.indexOf(r.m)+1].id+'">Další mise →</button>':'')+'<button class="btn alt" type="button" data-builder-gallery>Klasické stavby</button></div></section>';
}


/* V246: illustrated art atlas, no change to the mission rules. */
const arkAtlasPath='assets/ark-expedition-v246.webp';
const arkAtlasOrder=['lion','fruit','elephant','goat','bird','water','sheep','grain'];
let arkAtlasReady=false,arkAtlasLoading=false;
function arkEnsureAtlas(){
 if(arkAtlasReady||arkAtlasLoading||typeof Image==='undefined')return;
 arkAtlasLoading=true;const img=new Image();
 img.onload=()=>{arkAtlasReady=true;arkAtlasLoading=false;app.querySelector('.ark-workshop')?.classList.add('ark-art-ready');};
 img.onerror=()=>{arkAtlasLoading=false;};
 img.src=arkAtlasPath;
}
function arkArtPosition(k){return (100*arkAtlasOrder.indexOf(k)/7).toFixed(5)+'%';}
function arkRulesPanel(r,rules){
 return '<section class="ark-rules"><button type="button" class="ark-rules-toggle" data-ark-rules-toggle aria-expanded="'+r.rulesOpen+'"><span class="ark-rules-heading">📜 Pravidla expedice</span><span class="ark-rules-count">'+rules.length+' podmínek <span aria-hidden="true">'+(r.rulesOpen?'▴':'▾')+'</span></span></button>'+(r.rulesOpen?'<ol>'+rules.map(([label,ok],n)=>'<li><span class="ark-rule-number">'+(r.finished?'✓':n+1)+'</span><span>'+miniEsc(label)+'</span></li>').join('')+'</ol>':'')+'</section>';
}

function arkToken(k,r,small=false){
 const [icon,label,kind]=arkCargo[k],selected=r.selected===k;
 return '<button type="button" '+(r.finished?'disabled':'draggable="true"')+' class="ark-token '+(small?'compact ':'')+(selected?'chosen ':'')+(kind==='zásoby'?'supply':'animal')+'" data-ark-token="'+k+'" aria-pressed="'+selected+'" aria-label="'+miniEsc(label+', '+r.m.weights[k]+' bodů')+'"><span class="ark-token-icon" style="--ark-card-x:'+arkArtPosition(k)+'">'+arkCargoArt(k)+'</span><strong>'+miniEsc(label)+'</strong><span class="ark-weight">⚖ '+r.m.weights[k]+' <small>b.</small></span></button>';
}
function arkRender(){
 if(!arkRound)arkReset();
 arkEnsureAtlas();
 const r=arkRound,m=r.m,s=arkWeights(r),rules=arkRules(r),loaded=r.ids.filter(k=>r.loc[k]>=0).length,best=state.builderRecords?.[arkKey()],narrow=arkNarrowScreen();
 const zoneNames=m.zones===2?['Levá strana','Pravá strana']:['Příď · vlevo','Příď · vpravo','Záď · vlevo','Záď · vpravo'];
 const zoneHtml=zoneNames.map((name,z)=>{
  const items=r.ids.filter(k=>r.loc[k]===z),over=s.weights[z]>m.cap||s.counts[z]>m.space;
  const returnHere=narrow&&!r.finished&&r.selected&&r.loc[r.selected]===z;
  const action=returnHere?'<button type="button" class="ark-load ark-return-inline" data-ark-remove aria-label="Vrátit '+miniEsc(arkCargo[r.selected][1])+' na břeh">↶ Na břeh</button>':'<button type="button" class="ark-load" data-ark-zone="'+z+'" '+(!r.selected||r.finished?'disabled':'')+'>'+(r.selected?'＋ Umístit sem':'Vyber náklad')+'</button>';
  return '<section class="ark-cabin '+(over?'over ':'')+(r.selected?'receiving':'')+'" data-ark-drop="'+z+'"><div class="ark-cabin-head"><strong>'+name+'</strong><span>'+s.weights[z]+'/'+m.cap+' ⚖ · '+s.counts[z]+'/'+m.space+'</span></div><div class="ark-capacity" aria-label="Nosnost oddílu"><i style="width:'+Math.min(100,100*s.weights[z]/m.cap)+'%"></i></div><div class="ark-cabin-tokens">'+items.map(k=>arkToken(k,r,true)).join('')+(items.length?'':'<span class="ark-empty"><span aria-hidden="true">＋</span>Volný prostor</span>')+'</div>'+action+'</section>';
 }).join('');
 const total=Object.values(m.weights).reduce((a,b)=>a+b,0),pct=s.left+s.right?100*s.left/(s.left+s.right):50;
 const scene='<div class="ark-sea '+(r.finished?'ark-completed':'')+(m.zones===2?' ark-two-zones':'')+'">'+arkSeaArt()+'<div class="ark-deck '+(m.zones===2?'two':'')+'"><div class="ark-bow">↑ PŘÍĎ</div><div class="ark-cabins">'+zoneHtml+'</div><div class="ark-stern">ZÁĎ ↓</div></div></div>';
 const last=r.last,feedback=last?'<div class="ark-result '+(r.finished?'win':'')+'" role="status"><strong>'+(r.finished?'🎉 Archa je připravena!':'Splněno '+last.passed+' z '+last.total+' podmínek')+'</strong><p>'+(r.finished?'Náklad je správně rozložený a všechna pravidla platí.':builderMode==='easy'?miniEsc(last.failed.join(' ')):'Ještě něco nesedí. Projdi pravidla, přemísti náklad a zkontroluj archu znovu.')+'</p></div>':'';
 const stock=r.ids.filter(k=>r.loc[k]===-1);
 const selection='<div class="ark-selection"><strong role="status">'+(r.selected?'Vybráno: '+miniEsc(arkCargo[r.selected][1])+' · '+m.weights[r.selected]+' b.':'Vyber kartičku a potom oddíl.')+'</strong><button class="btn alt" type="button" data-ark-remove '+(!r.selected||r.loc[r.selected]===-1||r.finished?'disabled':'')+'>↶ Vrátit na břeh</button></div>';
 const dock='<div class="ark-dock"><div class="ark-dock-title"><h3><span aria-hidden="true">⚓</span> Na břehu</h3><span>'+stock.length+' skupin čeká</span></div><div class="ark-stock">'+stock.map(k=>arkToken(k,r)).join('')+(stock.length?'':'<p>Vše je na palubě. Kartičky můžeš dál přesouvat mezi oddíly.</p>')+'</div></div>';
 return '<div class="builder-workshop ark-workshop '+(arkAtlasReady?'ark-art-ready':'')+'">'+arkGallery()+'<div class="builder-title ark-hero"><div><span class="builder-kicker">LOGICKÁ EXPEDICE · GENESIS 6–7</span><h2>Noemova archa</h2><span class="ark-hero-subtitle">Mise '+(arkMissions.indexOf(m)+1)+' · '+miniEsc(m.name)+'</span><p>'+miniEsc(m.desc)+'</p></div><div class="ark-active-mission">'+miniEsc(builderModes.find(([v])=>v===m.mode)?.[1]||'')+' · '+rules.length+' pravidel</div></div><div class="ark-source">'+bdSourceLink('noe','Genesis 6–7')+'</div><div class="ark-note">Herní model inspirovaný Biblí. Hmotnosti, oddíly a bezpečnostní pravidla jsou vymyšlené pro logickou hru, nikoli biblické údaje.</div><div class="builder-stats"><span>⏱ Čas <strong data-builder-clock>'+seekClockFormat(builderTime())+'</strong></span><span>Naloženo <strong>'+loaded+'/'+r.ids.length+'</strong></span><span>Kontroly <strong>'+r.checks+'</strong></span><span>Rekord <strong>'+(Number.isFinite(best)?seekClockFormat(best):'—')+'</strong></span></div>'+arkRulesPanel(r,rules)+'<div class="ark-balance"><div class="ark-balance-heading"><div><small>LEVOBOK</small><strong>'+s.left+' <small>b.</small></strong></div><div class="ark-balance-center"><span>⚖</span><small>Naloženo '+(s.left+s.right)+' / '+total+'</small></div><div><small>PRAVOBOK</small><strong>'+s.right+' <small>b.</small></strong></div></div><div class="ark-scale '+(s.left===s.right&&s.left>0?'balanced':'')+'"><i style="width:'+pct+'%"></i><b></b></div><p>'+(s.left===s.right&&s.left>0?'✓ Obě strany jsou vyvážené.':s.left>s.right?'Levá strana je těžší.':s.right>s.left?'Pravá strana je těžší.':'Archa zatím není naložená.')+(m.zones===4?' · Příď '+s.front+' / záď '+s.back:'')+'</p></div>'+(narrow?dock+scene:scene+selection+dock)+feedback+(r.hintText?'<p class="ark-hint" role="status">'+miniEsc(r.hintText)+'</p>':'')+(r.finished?arkCelebration(r):'<div class="ark-actions"><button type="button" class="btn alt" data-ark-hint>💡 Nápověda ('+r.hints+')</button><button type="button" class="btn ark-check" data-ark-check>✓ Zkontrolovat celou archu</button></div>')+'</div>';
}


/* V251 – Babel construction laboratory. Game units are illustrative, not engineering data. */
const babelLevel=builderProjects.length+3;

const babelMaterials={
 brick:{name:'Cihla',weight:2,cap:5,brace:0},
 stone:{name:'Kámen',weight:3,cap:9,brace:0},
 wood:{name:'Dřevo',weight:1,cap:3,brace:0},
 brace:{name:'Podpěra',weight:1,cap:4,brace:4}
};
const babelMissions=[
 {name:'Pevné základy',desc:'Půda unese jen málo. Postav věž, která se do ní nezaboří.',mode:'Učeň',height:3,profile:[1,3,1],stock:{brick:3,stone:2,wood:2,brace:0},ground:[3,5,3],wind:0,budget:5},
 {name:'Omezený materiál',desc:'Čtyři patra, široká základna a pouze sedm dílů.',mode:'Učeň',height:4,profile:[2,4,1],stock:{brick:4,stone:2,wood:2,brace:1},ground:[4,7,3],wind:0,budget:7},
 {name:'Těžká výzva',desc:'Pevné kameny dole, lehčí díly nahoře. Hlídej každý sloupec.',mode:'Stavitel',height:5,profile:[2,5,2],stock:{brick:4,stone:3,wood:3,brace:1},ground:[5,10,5],wind:0,budget:9,stoneBase:true},
 {name:'Vítr přichází',desc:'Silný vítr prověří stavbu z obou stran. Vyztuž její boky.',mode:'Stavitel',height:5,profile:[2,5,2],stock:{brick:5,stone:3,wood:3,brace:3},ground:[5,11,5],wind:4,budget:10,sideBraces:true},
 {name:'Měkká půda',desc:'Vlevo je měkká zem, vpravo pevnější. Věž přesto nesmí být příliš jednostranná.',mode:'Mistr',height:5,profile:[1,5,2],stock:{brick:4,stone:2,wood:3,brace:2},ground:[2,10,5],wind:2,budget:8,uneven:true},
 {name:'Mistr stavitel',desc:'Šest pater, málo dílů, slabá půda a silný vítr. Každý bod rozhoduje.',mode:'Mistr',height:6,profile:[2,6,2],stock:{brick:5,stone:3,wood:3,brace:3},ground:[4,12,5],wind:4,budget:11,sideBraces:true}
];
let babelIndex=0,babelRound=null,babelMenuOpen=false;
function babelKey(){return 'babel-logic-v253:'+babelIndex;}
function babelReset(){babelRound={m:babelMissions[babelIndex],grid:Array.from({length:6},()=>Array(3).fill(null)),selected:null,undo:[],checks:0,hints:0,rulesOpen:!arkNarrowScreen(),finished:false,message:'',tested:false,best:false};}
function builderAdventureTabs(){
 return '<nav class="builder-adventure-tabs" aria-label="Logická dobrodružství"><button type="button" data-builder-project="0" aria-pressed="'+(miniLevel===0)+'">⚓ Noemova archa</button><button type="button" data-babel-open aria-pressed="'+(miniLevel===babelLevel)+'">🧱 Babylonská věž</button><button type="button" data-house-open aria-pressed="'+(miniLevel===houseLevel)+'">🏠 Dům na skále</button></nav>';
}

function babelInfo(r){
 const {m,grid:g}=r,used={brick:0,stone:0,wood:0,brace:0},loads={},columns=[0,0,0],heights=[0,0,0],over=new Set();
 let height=0,total=0,blocks=0,unsupported=0,maxRatio=0,baseMass=0,braces=0;
 for(let x=0;x<3;x++){
  let above=0;
  for(let y=5;y>=0;y--){
   const k=g[y][x];if(!k)continue;const a=babelMaterials[k];used[k]++;blocks++;height=Math.max(height,y+1);heights[x]=Math.max(heights[x],y+1);total+=a.weight;
   if(y===0)baseMass+=a.weight;
   if(x!==1&&k==='brace'&&g[y][1])braces+=a.brace;
   if(y&&!g[y-1][x]){unsupported++;over.add(y+':'+x);}
   loads[y+':'+x]=above;
   if(above>a.cap)over.add(y+':'+x);
   maxRatio=Math.max(maxRatio,above/a.cap);above+=a.weight;
  }
  columns[x]=above;if(above>m.ground[x])over.add('0:'+x);maxRatio=Math.max(maxRatio,above/m.ground[x]);
 }
 const moment=columns[2]-columns[0],resistance=baseMass*1.5+braces;
 const windLeft=Math.max(0,m.wind*height+moment),windRight=Math.max(0,m.wind*height-moment);
 const windDemand=Math.max(windLeft,windRight),windOK=!m.wind||windDemand<=resistance;
 const centered=total>0&&Math.abs(moment)<=total*.25;
 const topMasonry=['brick','stone'].includes(g[m.height-1][1]);
 const shapeOK=heights.every((h,x)=>h>=m.profile[x]&&(x===1?h===m.height:h<m.height));
 const rules=[
 ['Prostřední část: přesně '+m.height+' pater. Levá část: alespoň '+m.profile[0]+' '+(m.profile[0]===1?'patro':'patra')+'. Pravá část: alespoň '+m.profile[2]+' '+(m.profile[2]===1?'patro':'patra')+'. Boční části musí být nižší než prostřední část.',shapeOK],
 ['Žádný díl nesmí viset ve vzduchu ani nést větší váhu, než unese.',unsupported===0&&Object.entries(loads).every(([p,n])=>{const [y,x]=p.split(':').map(Number);return n<=babelMaterials[g[y][x]].cap;})],
 ['Půda unese vlevo '+m.ground[0]+', uprostřed '+m.ground[1]+' a vpravo '+m.ground[2]+' bodů. Nepřekroč žádný limit.',columns.every((n,x)=>n<=m.ground[x])],
 ['Věž nesmí být příliš těžká na jednu stranu.',centered],
 ['Na vrchol prostředního sloupce polož cihlu nebo kámen.',topMasonry],
 ['Vystač si s nejvýše '+m.budget+' díly a s materiálem, který máš.',blocks<=m.budget&&Object.keys(used).every(k=>used[k]<=m.stock[k])]
 ];
 if(m.stoneBase)rules.push(['Do spodní řady polož alespoň dva kameny. Kameny smí být pouze v prvních dvou patrech.',g[0].filter(k=>k==='stone').length>=2&&g.slice(2).every(row=>!row.includes('stone'))],['Do třetího nebo vyššího patra dej alespoň jeden dřevěný díl.',g.slice(2).some(row=>row.includes('wood'))]);
 if(m.sideBraces)rules.push(['Přidej alespoň jednu podpěru vlevo a jednu vpravo, vždy vedle prostřední části.',g.some(row=>row[0]==='brace'&&row[1])&&g.some(row=>row[2]==='brace'&&row[1])]);
 if(m.uneven)rules.push(['Na měkkou půdu vlevo polož dřevo nebo podpěru, ne kámen ani cihlu.',g[0][0]==='wood'||g[0][0]==='brace']);
 if(m.wind)rules.push(['Věž musí vydržet vítr zleva i zprava. Odolnost musí být alespoň tak velká jako zatížení větrem.',windOK]);
 const utilization=Math.round(100*maxRatio);
 return {rules,used,height,heights,blocks,columns,loads,over,utilization,windOK,windDemand,windLeft,windRight,resistance,centered,moment,total,ok:rules.every(x=>x[1])};
}
function babelWindPanel(r,v){
 const m=r.m;if(!m.wind)return '<div class="babel-calm">☀️ Bezvětří · dnes rozhoduje hlavně nosnost.</div>';
 const fmt=n=>String(n).replace('.',',');
 const one=(label,demand,arrow)=>'<div class="babel-wind-direction '+(v.blocks&&demand>v.resistance?'bad':'good')+'"><span>'+arrow+' '+label+'</span><strong>'+fmt(demand)+' / '+fmt(v.resistance)+'</strong><div class="babel-wind-track"><i style="width:'+Math.min(100,100*demand/Math.max(1,v.resistance))+'%"></i></div></div>';
 return '<section class="babel-wind"><div class="babel-wind-head"><strong>🌬️ '+(m.wind>=4?'Silný vítr':'Mírný vítr')+' · '+m.wind+'/5</strong><span class="babel-wind-strength" aria-label="Síla větru '+m.wind+' z 5">'+Array.from({length:5},(_,i)=>'<i class="'+(i<m.wind?'on':'')+'"></i>').join('')+'</span></div><div class="babel-wind-directions">'+one('Zleva',v.windLeft,'→')+one('Zprava',v.windRight,'←')+'</div><small>Zatížení větrem / odolnost. '+(v.blocks?(v.windOK?'✓ Zatím odolává.':'⚠ Věž potřebuje větší odolnost.'):'Postav první díly.')+'</small></section>';
}
function babelArt(k){
 const a={
 brick:'<path d="M7 25 27 9H88L68 25Z" fill="#efb17b"/><path d="M68 25 88 9V43L68 57Z" fill="#9b4c2b"/><rect x="7" y="25" width="61" height="32" rx="3" fill="#cb7144"/><path d="M7 40H68M27 25V40M49 40V57M48 9 28 25M68 40 88 24" fill="none" stroke="#8c462d" stroke-width="2"/><path d="M11 28H63" stroke="#ffd19e" stroke-width="2"/>',
 stone:'<path d="M7 25 23 10 82 8 94 21 73 35 15 37Z" fill="#e1d7be"/><path d="M73 35 94 21 89 52 72 61Z" fill="#8f8577"/><path d="M7 25 15 37 73 35 72 61 12 58 4 44Z" fill="#b9ac96"/><path d="M20 40 30 47 43 41 50 53M57 15 70 21 77 19" fill="none" stroke="#928675" stroke-width="1.6"/>',
 wood:'<g stroke="#75471f" stroke-width="2"><path d="M20 26 71 8Q88 5 88 17L87 29 35 48Z" fill="#aa7138"/><path d="M20 47 71 29Q88 26 88 38L87 50 35 69Z" fill="#bd8146"/><ellipse cx="22" cy="36" rx="16" ry="13" fill="#e0b276"/><ellipse cx="22" cy="57" rx="16" ry="11" fill="#e8bf83"/><path d="M13 36Q21 27 29 36T18 42M13 57Q21 50 30 57T18 62M37 34 79 19M37 55 79 40" fill="none" stroke="#946132"/></g>',
 brace:'<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M13 62 25 13H80L87 62M14 58H87M24 13 83 60M79 13 18 58" stroke="#7b4928" stroke-width="11"/><path d="M13 59 25 10H80L87 59M14 55H87M24 10 83 57M79 10 18 55" stroke="#c99654" stroke-width="6"/><path d="M20 10 29 18M75 10 84 19M43 32 52 39" stroke="#f4d396" stroke-width="4"/></g>'
 };
 return '<svg viewBox="0 0 100 74" aria-hidden="true">'+a[k]+'</svg>';
}
function babelAction(b){
 const r=babelRound;if(!r)return false;
 const has=k=>b.hasAttribute(k);
 if(has('data-babel-menu')){babelMenuOpen=!babelMenuOpen;}
 else if(has('data-babel-rules')){r.rulesOpen=!r.rulesOpen;}
 else if(has('data-babel-reset')){builderReset();}
 else if(r.finished)return false;
 else if(has('data-babel-material')){const k=b.dataset.babelMaterial;if(k!=='erase'&&!Object.hasOwn(babelMaterials,k))return true;r.selected=r.selected===k?null:k;r.message='';}
 else if(has('data-babel-cell')){
  const [y,x]=b.dataset.babelCell.split(':').map(Number),k=r.selected,old=r.grid[y]?.[x];if(!Number.isInteger(y)||!Number.isInteger(x)||y<0||y>=6||x<0||x>=3||y>=r.m.height)return true;
  if(!k){if(old){r.selected='erase';r.message='Vyber díl k odstranění nebo jiný materiál.';}else r.message='Nejprve vyber materiál.';}
  else if(k==='erase'&&!old)return true;
  else if(k!=='erase'&&old===k)return true;
  else if(k!=='erase'&&babelInfo(r).used[k]>=r.m.stock[k]){r.message='Tento materiál už nemáš.';}
  else if(k!=='erase'&&!old&&y>0&&!r.grid[y-1][x]){r.message='Nejdřív postav oporu přímo pod tímto dílem.';}
  else if(k==='erase'&&y<5&&r.grid[y+1][x]){r.message='Nejdřív odstraň díl nad ním.';}
  else{builderStart();r.undo.push([y,x,old]);r.grid[y][x]=k==='erase'?null:k;r.tested=false;r.message='';}
 }else if(has('data-babel-undo')){const p=r.undo.pop();if(p){r.grid[p[0]][p[1]]=p[2];r.tested=false;r.message='';}}
 else if(has('data-babel-hint')){builderStart();r.hints++;const info=babelInfo(r);r.message='💡 '+(info.rules.find(x=>!x[1])?.[0]||'Věž je připravená na zkoušku.');}
 else if(has('data-babel-check')){
  builderStart();r.checks++;r.tested=true;const info=babelInfo(r);
  if(info.ok){r.finished=true;builderRound.end=performance.now();clearInterval(builderTimer);builderTimer=null;const key=babelKey(),ms=Math.round(builderTime()),stars=r.hints===0&&r.checks===1?3:r.hints<=1&&r.checks<=3?2:1;state.builderProgress??={};state.builderRecords??={};state.builderProgress[key]=Math.max(stars,state.builderProgress[key]||0);if(!Number.isFinite(state.builderRecords[key])||ms<state.builderRecords[key]){state.builderRecords[key]=ms;r.best=true;}if(!miniDone){miniDone=true;if(typeof grantStars==='function')grantStars('mini:build:babel:'+babelIndex,5);}save();r.message='🎉 Věž obstála ve všech zkouškách!';}
  else r.message='Splněno '+info.rules.filter(x=>x[1]).length+' z '+info.rules.length+' úkolů. '+(info.over.size?'Červená místa nesou moc váhy! Odlehči je. ':!info.windOK?'Věž neodolala větru! ': '')+(r.hints||r.m.mode==='Učeň'?info.rules.find(x=>!x[1])?.[0]||'':'Otevři zadání a zkus najít, co ještě chybí.');
 }else return false;
 renderMiniGame();return true;
}
function babelRender(){
 if(!babelRound)babelReset();const r=babelRound,m=r.m,v=babelInfo(r),key=babelKey(),done=babelMissions.filter((_,i)=>state.builderProgress?.['babel-logic-v253:'+i]).length;
 const cards=babelMissions.map((a,i)=>'<button type="button" class="ark-mission-card" data-babel-mission="'+i+'" aria-pressed="'+(i===babelIndex)+'"><span class="ark-mission-tag">'+(i+1)+' · '+a.mode+'</span><strong>'+a.name+'</strong><small>'+a.desc+'</small><span class="ark-mission-record">'+('★'.repeat(state.builderProgress?.['babel-logic-v253:'+i]||0))+' '+(Number.isFinite(state.builderRecords?.['babel-logic-v253:'+i])?seekClockFormat(state.builderRecords['babel-logic-v253:'+i]):'')+'</span></button>').join('');
 const board=Array.from({length:m.height},(_,i)=>m.height-1-i).map(y=>'<div class="babel-layer '+(y===m.height-1?'goal':'')+'"><small>'+ (y+1)+'</small>'+[0,1,2].map(x=>{const k=r.grid[y][x],ready=y===0||r.grid[y-1][x],bad=v.over.has(y+':'+x);return '<button type="button" data-babel-cell="'+y+':'+x+'" class="babel-cell '+(k?'built':'empty')+(bad?' overloaded':'')+(ready&&!k?' supported':'')+'" aria-label="Vrstva '+(y+1)+', sloupec '+(x+1)+(k?', '+babelMaterials[k].name:', volné místo')+'" '+(r.finished?'disabled':'')+'>'+(k?babelArt(k)+'<span class="babel-cell-load '+(v.loads[y+':'+x]>babelMaterials[k].cap?'bad':'')+'" title="Váha nad dílem / nosnost dílu">'+v.loads[y+':'+x]+'/'+babelMaterials[k].cap+'</span>':ready?'<span>＋</span>':'<span class="babel-unready">·</span>')+'</button>';}).join('')+'<small>'+ (y===m.height-1?'🏁':'')+'</small></div>').join('');
 const material=Object.entries(babelMaterials).map(([k,a])=>'<button type="button" data-babel-material="'+k+'" class="babel-material '+(r.selected===k?'chosen':'')+'" aria-pressed="'+(r.selected===k)+'" '+(r.finished||m.stock[k]===v.used[k]?'disabled':'')+'>'+babelArt(k)+'<strong>'+a.name+'</strong><small>× '+(m.stock[k]-v.used[k])+'</small><span>Váží '+a.weight+' · unese '+a.cap+'</span></button>').join('');
 const rulePanel='<section class="babel-rules"><button type="button" class="ark-rules-toggle" data-babel-rules aria-expanded="'+r.rulesOpen+'">📜 Pravidla · '+v.rules.length+' <span>'+(r.rulesOpen?'▴':'▾')+'</span></button>'+(r.rulesOpen?'<ol>'+v.rules.map(([label,ok])=>'<li>'+(r.tested?(ok?'✓ ':'○ '):'')+miniEsc(label)+'</li>').join('')+'<li>Na dílu vidíš váhu všech dílů nad ním / jeho nosnost. U země se počítá i váha samotného spodního dílu. Podpěra na boku vedle středu přidává 4 body odolnosti proti větru.</li></ol>':'')+'</section>';
 return '<div class="builder-workshop babel-workshop">'+builderAdventureTabs()+'<section class="ark-mission-menu '+(babelMenuOpen?'is-open':'')+'"><button class="babel-mission-toggle" data-babel-menu aria-expanded="'+babelMenuOpen+'"><span><small>'+done+'/6 splněno · '+m.mode+'</small><strong>Mise '+(babelIndex+1)+' · '+m.name+'</strong></span><b>'+(babelMenuOpen?'▴':'▾')+'</b></button>'+(babelMenuOpen?'<div class="ark-mission-grid">'+cards+'</div>':'')+'</section><div class="babel-stats"><div><small>Nejvyšší zatížení</small><strong class="'+(v.utilization>100?'babel-red':'')+'">'+v.utilization+' %</strong><progress max="100" value="'+Math.min(100,v.utilization)+'" class="'+(v.utilization>100?'bad':'')+'"></progress></div><div><small>Výška</small><strong>'+v.height+' / '+m.height+'</strong></div><div><small>Materiál</small><strong>'+v.blocks+' / '+m.budget+'</strong></div></div><div class="babel-clock"><span>⏱ <strong data-builder-clock>'+seekClockFormat(builderTime())+'</strong></span><span>Rekord '+(Number.isFinite(state.builderRecords?.[key])?seekClockFormat(state.builderRecords[key]):'—')+'</span></div>'+rulePanel+babelWindPanel(r,v)+'<div class="babel-yard"><div class="babel-materials">'+material+'</div><div class="babel-small-tools"><button class="btn alt" data-babel-undo '+(!r.undo.length||r.finished?'disabled':'')+'>↶ Zpět</button><button class="btn alt" data-babel-material="erase" aria-pressed="'+(r.selected==='erase')+'" '+(r.finished?'disabled':'')+'>− Odebrat</button><button class="btn alt" data-babel-reset>↻ Znovu</button></div></div><div class="babel-scene '+(r.tested&&m.wind?'wind-test ':'')+(r.tested&&!v.windOK?'sway':'')+'">'+(r.tested&&m.wind?'<div class="babel-gusts" aria-hidden="true"><i>➜</i><i>➜</i><i>➜</i><i>➜</i></div>':'')+'<div class="babel-board">'+board+'<div class="babel-foundation"><small title="Zatížení půdy / nosnost">Zem</small>'+m.ground.map((cap,x)=>'<span class="'+(v.columns[x]>cap?'bad':v.columns[x]===cap?'at-limit':'')+'"><b>'+v.columns[x]+'/'+cap+'</b><i style="width:'+Math.min(100,100*v.columns[x]/cap)+'%"></i></span>').join('')+'<small>⚖</small></div></div></div>'+(r.message?'<p class="babel-feedback" role="status">'+miniEsc(r.message)+'</p>':'')+(r.finished?'<div class="babel-finish"><strong>⭐ Mise dokončena!</strong> '+(babelIndex<5?'<button class="btn" data-babel-mission="'+(babelIndex+1)+'">Další mise →</button>':'')+'</div>':'<div class="ark-actions"><button class="btn alt" data-babel-hint>💡 Nápověda ('+r.hints+')</button><button class="btn ark-check" data-babel-check>'+(m.wind?'🌬️ Otestovat věž':'✓ Zkontrolovat stavbu')+'</button></div>')+bdSourceLink('babel','Genesis 11,1–9')+'<p class="ark-note">Herní model stability, nikoli stavební výpočet. Bible popisuje cihly a asfalt a zastavení stavby po zmatení řeči, nikoli zřícení věže.</p>'+builderClassicGallery()+'</div>';
}


/* V254 — House on the rock: planning and weather challenge */
const houseLevel=builderProjects.length+7;
const houseParts=[
 {id:'site',label:'Místo',options:[
  {id:'sand',name:'Písčitá rovina',cost:0,ground:1,flood:0,wind:2,desc:'Levný, závětrný pozemek. Slabé podloží a nízko u vody.'},
  {id:'slope',name:'Mírný svah',cost:2,ground:3,flood:2,wind:1,desc:'Středně pevná půda, nad hladinou řeky.'},
  {id:'rock',name:'Skalní výšina',cost:4,ground:5,flood:4,wind:0,desc:'Pevný a vysoký pozemek, ale vystavený větru.'}
 ]},
 {id:'base',label:'Základy',options:[
  {id:'shallow',name:'Jednoduché základy',cost:1,ground:1,flood:0,desc:'Levné, ale mají malou rezervu.'},
  {id:'stone',name:'Pevné základy',cost:3,ground:3,flood:1,desc:'Zpevní podloží a trochu zvýší dům.'},
  {id:'raised',name:'Vyvýšené základy',cost:4,ground:2,flood:3,desc:'Větší ochrana před stoupající vodou.'}
 ]},
 {id:'wall',label:'Stěny',options:[
  {id:'clay',name:'Hliněné stěny',cost:1,weight:1,wind:1,rain:0,desc:'Lehké a levné, méně odolné.'},
  {id:'brick',name:'Cihlové stěny',cost:3,weight:2,wind:3,rain:1,desc:'Vyvážená pevnost a hmotnost.'},
  {id:'stone',name:'Kamenné stěny',cost:4,weight:3,wind:5,rain:2,desc:'Odolné proti větru, ale těžké.'}
 ]},
 {id:'roof',label:'Střecha',options:[
  {id:'flat',name:'Nízká střecha',cost:1,rain:1,wind:3,desc:'Dobrá do větru, slabší při dešti.'},
  {id:'reed',name:'Šikmá rákosová',cost:2,rain:3,wind:1,desc:'Déšť stéká, vítr ji však více namáhá.'},
  {id:'tile',name:'Pevná šikmá',cost:4,rain:5,wind:2,desc:'Dobrá ochrana proti dešti, vyšší cena.'}
 ]},
 {id:'drain',label:'Odvodnění',options:[
  {id:'none',name:'Bez odvodnění',cost:0,rain:0,flood:0,desc:'Nic nestojí, voda se ale drží u domu.'},
  {id:'ditch',name:'Odvodňovací strouha',cost:2,rain:1,flood:2,desc:'Odvede část vody od stavby.'},
  {id:'channel',name:'Velký odvodňovací kanál',cost:3,rain:2,flood:3,desc:'Nejlepší ochrana proti nahromaděné vodě.'}
 ]}
];
const houseMissions=[
 {name:'První domek',mode:'Učeň',intro:'Máš málo peněz. Postav bezpečný domek před příchodem běžného deště.',budget:8,ground:2,flood:3,rain:2,wind:2},
 {name:'Déšť nepřestává',mode:'Učeň',intro:'Čeká nás dlouhý déšť. Zvol střechu a odvodnění, které ho zvládnou.',budget:10,ground:3,flood:3,rain:5,wind:3},
 {name:'Řeka stoupá',mode:'Stavitel',intro:'Řeka se vylévá z břehů. Dům musí zůstat nad vodou.',budget:11,ground:3,flood:7,rain:3,wind:3},
 {name:'Vichřice',mode:'Stavitel',intro:'Silný vítr prověří stěny, střechu i místo stavby.',budget:11,ground:3,flood:2,rain:3,wind:7},
 {name:'Bouřlivá noc',mode:'Mistr',intro:'Déšť, vítr a stoupající voda najednou. Máš přesně omezený rozpočet.',budget:13,ground:4,flood:6,rain:5,wind:5},
 {name:'Dům, který obstál',mode:'Mistr',intro:'Velká bouře. Uvažuj o všech pěti rozhodnutích a nepromarni peníze.',budget:16,ground:4,flood:8,rain:6,wind:6}
];
const houseMetrics=[['ground','Pevnost základů','⛰️'],['rain','Déšť','🌧️'],['flood','Povodeň','🌊'],['wind','Vítr','🌬️']];
let houseIndex=0,houseRound=null,houseMenu=false;
function houseKey(){return 'house-weather-v254:'+houseIndex;}
function houseReset(){houseRound={m:houseMissions[houseIndex],chosen:Array(5).fill(null),stage:0,checks:0,hints:0,finished:false,tested:false,message:'',best:false};}
function houseInfo(r){
 const a=houseParts.map((p,n)=>p.options.find(o=>o.id===r.chosen[n])||{}),[s,b,w,roof,d]=a;
 const v=(o,k)=>o[k]||0;
 const cost=a.reduce((n,o)=>n+v(o,'cost'),0),complete=r.chosen.every((id,n)=>houseParts[n].options.some(o=>o.id===id));
 const scores={ground:v(s,'ground')+v(b,'ground')-v(w,'weight'),rain:v(w,'rain')+v(roof,'rain')+v(d,'rain'),flood:v(s,'flood')+v(b,'flood')+v(d,'flood'),wind:v(s,'wind')+v(w,'wind')+v(roof,'wind')};
 const results=houseMetrics.map(([key,label,icon])=>({key,label,icon,value:scores[key],need:r.m[key],pass:scores[key]>=r.m[key]}));
 return {cost,complete,scores,results,ok:complete&&cost<=r.m.budget&&results.every(v=>v.pass)};
}
function houseEffects(part,o){
 const names={ground:'pevnost',flood:'povodeň',rain:'déšť',wind:'vítr',weight:'váha'};
 return ['ground','weight','rain','flood','wind'].filter(k=>Object.hasOwn(o,k)).map(k=>'<span class="'+(k==='weight'?'minus':'')+'">'+names[k]+' '+(k==='weight'?'−':'+')+o[k]+'</span>').join('');
}
/* The visible house is assembled from the selected components, not a static screenshot. */
function houseScene(r,v){
 const [site,base,wall,roof,drain]=r.chosen;
 const ground=site==='rock'?'#9c9788':site==='slope'?'#aab77a':'#d8b67e',y=base==='raised'?150:base?165:177;
 const wallCol=wall==='stone'?'#b9b3a5':wall==='brick'?'#c98150':'#dcb27c';
 const failed=k=>r.tested&&v.results.some(a=>a.key===k&&!a.pass);
 const shift=failed('ground')?8:0,tilt=failed('wind')?5:0;
 const sitePath=site==='rock'?'M0 204 45 183 89 184 121 175 241 175 267 190 320 205V240H0Z':site==='slope'?'M0 216Q80 199 130 184Q220 161 320 200V240H0Z':'M0 195Q83 190 160 193T320 195V240H0Z';
 let svg='<svg class="house-landscape" viewBox="0 0 320 240" role="img" aria-label="Průběžný pohled na dům"><defs><linearGradient id="houseSky" x2="0" y2="1"><stop stop-color="#6fbdde"/><stop offset="1" stop-color="#eaf4d1"/></linearGradient><linearGradient id="houseWall" x2="1" y2="1"><stop stop-color="'+wallCol+'"/><stop offset="1" stop-color="#9d7450"/></linearGradient><pattern id="houseBrick" width="32" height="16" patternUnits="userSpaceOnUse"><path d="M0 0H32M0 8H32M16 0V8M8 8V16M24 8V16" stroke="#75543c" stroke-opacity=".35" fill="none"/></pattern></defs><rect width="320" height="240" fill="url(#houseSky)"/><circle cx="266" cy="35" r="20" fill="#ffdf91"/><path d="M0 132 48 72 94 137 151 92 214 139 260 81 320 134V204H0Z" fill="#92a693"/><path d="M0 161Q65 128 117 165T220 151T320 160V210H0Z" fill="#a5bd87"/><path d="'+sitePath+'" fill="'+ground+'" stroke="#8f805c" stroke-width="2"/><path d="M0 223Q40 208 84 225T164 222T240 222T320 220V240H0Z" fill="#69aebf"/><path d="M0 229Q45 218 90 231T180 228T320 230" fill="none" stroke="#d7f0e9" stroke-width="2"/><g transform="translate(0 '+shift+') rotate('+tilt+' 160 175)">';
 if(base)svg+='<path d="M98 '+y+'H222V185H98Z" fill="#a7a18e" stroke="#675f50" stroke-width="2"/><path d="M98 '+y+'H222V185H98Z" fill="url(#houseBrick)"/>';
 if(wall)svg+='<rect x="108" y="'+(y-70)+'" width="104" height="70" rx="2" fill="url(#houseWall)" stroke="#795333" stroke-width="2"/>'+(wall!=='clay'?'<rect x="108" y="'+(y-70)+'" width="104" height="70" fill="url(#houseBrick)"/>':'')+'<path d="M150 '+y+'v-37q10-14 20 0v37" fill="#785032"/><rect x="119" y="'+(y-53)+'" width="17" height="20" rx="3" fill="#517c8c" stroke="#f1d29a" stroke-width="3"/><rect x="185" y="'+(y-53)+'" width="17" height="20" rx="3" fill="#517c8c" stroke="#f1d29a" stroke-width="3"/>';
 if(roof){const ry=y-70;svg+=roof==='flat'?'<path d="M100 '+(ry-10)+'H220V'+ry+'H100Z" fill="#99653a" stroke="#624323" stroke-width="3"/>':'<path d="M92 '+(ry+4)+' 160 '+(ry-40)+' 228 '+(ry+4)+'Z" fill="'+(roof==='reed'?'#cead5e':'#b8613f')+'" stroke="#794522" stroke-width="3"/><path d="M112 '+(ry-9)+'H207M132 '+(ry-22)+'H188" stroke="#80512d" stroke-width="2"/>';}
 if(failed('ground'))svg+='<path d="M124 164l-8 9 10 5-7 11" fill="none" stroke="#713e29" stroke-width="3"/>';
 svg+='</g>';
 if(drain&&drain!=='none')svg+='<path d="M226 187Q245 204 283 222" stroke="#75593a" stroke-width="'+(drain==='channel'?12:7)+'" fill="none"/><path d="M226 187Q245 204 283 222" stroke="#64a6bd" stroke-width="'+(drain==='channel'?7:3)+'" fill="none"/>';
 if(r.tested){svg+='<g class="house-rain" stroke="#e9faff" stroke-width="2" opacity=".8">'+Array.from({length:18},(_,i)=>'<path d="M'+(i*19)+' '+(10+i%4*22)+'l-9 19"/>').join('')+'</g><g class="house-wind" fill="none" stroke="#f9ffff" stroke-width="2"><path d="M5 80Q65 65 96 82M240 110Q280 92 318 109M10 145Q49 130 82 143"/></g>';
 if(failed('flood'))svg+='<path d="M0 178Q45 169 90 179T180 179T270 178L320 181V240H0Z" fill="#58a7c7" opacity=".72"/>';
 if(failed('rain'))svg+='<g fill="#4a8fad"><path d="M154 104q-8 10 0 13q8-3 0-13M178 125q-8 10 0 13q8-3 0-13"/></g>';
 }
 return svg+'</svg>';
}
function houseAction(b){
 const r=houseRound;if(!r)return false;const has=k=>b.hasAttribute(k);
 if(has('data-house-menu'))houseMenu=!houseMenu;
 else if(has('data-house-reset'))builderReset();
 else if(r.finished)return false;
 else if(has('data-house-stage')){const n=Number(b.dataset.houseStage);if(houseParts[n])r.stage=n;}
 else if(has('data-house-option')){const part=houseParts[r.stage],id=b.dataset.houseOption;if(!part.options.some(o=>o.id===id))return true;builderStart();r.chosen[r.stage]=id;r.tested=false;r.message='';const next=r.chosen.findIndex((v,n)=>n>r.stage&&!v);if(next>=0)r.stage=next;else{const missing=r.chosen.indexOf(null);if(missing>=0)r.stage=missing;}}
 else if(has('data-house-hint')){builderStart();r.hints++;const v=houseInfo(r),fail=v.results.find(a=>!a.pass);r.message=!v.complete?'Nejdřív vyber všech pět částí domu.':v.cost>r.m.budget?'Zkus ušetřit na části, kterou počasí tolik neohrozí.':fail?'Zaměř se na '+fail.label.toLowerCase()+'. Porovnej požadavek s body na kartách.':'Dům by měl všechny zkoušky zvládnout.';}
 else if(has('data-house-check')){
  const v=houseInfo(r);if(!v.complete){r.message='Chybí část domu. Vyber všech pět stavebních rozhodnutí.';renderMiniGame();return true;}
  if(v.cost>r.m.budget){r.message='Rozpočet překročen o '+(v.cost-r.m.budget)+' mincí. Uprav svůj plán.';renderMiniGame();return true;}
  builderStart();r.checks++;r.tested=true;
  if(v.ok){r.finished=true;builderRound.end=performance.now();clearInterval(builderTimer);builderTimer=null;const key=houseKey(),ms=Math.round(builderTime()),stars=r.hints===0&&r.checks===1?3:r.hints<=1&&r.checks<=3?2:1;state.builderProgress??={};state.builderRecords??={};state.builderProgress[key]=Math.max(stars,state.builderProgress[key]||0);if(!Number.isFinite(state.builderRecords[key])||ms<state.builderRecords[key]){state.builderRecords[key]=ms;r.best=true;}if(!miniDone){miniDone=true;if(typeof grantStars==='function')grantStars('mini:build:house:'+houseIndex,5);}save();r.message='Dům vydržel všechny zkoušky!';}
  else r.message='Dům zvládl '+v.results.filter(a=>a.pass).length+' ze 4 zkoušek. Podívej se, kde je slabý, a přestav ho.';
 }else return false;
 renderMiniGame();return true;
}
function houseRender(){
 if(!houseRound)houseReset();const r=houseRound,m=r.m,v=houseInfo(r),key=houseKey(),part=houseParts[r.stage],done=houseMissions.filter((_,i)=>state.builderProgress?.['house-weather-v254:'+i]).length;
 const menu=houseMissions.map((a,i)=>'<button type="button" class="ark-mission-card" data-house-mission="'+i+'" aria-pressed="'+(i===houseIndex)+'"><span class="ark-mission-tag">'+(i+1)+' · '+a.mode+'</span><strong>'+a.name+'</strong><small>'+a.intro+'</small><span class="ark-mission-record">'+('★'.repeat(state.builderProgress?.['house-weather-v254:'+i]||0))+'</span></button>').join('');
 const forecast=houseMetrics.map(([k,label,icon])=>'<div class="house-forecast-cell"><span>'+icon+' '+label+'</span><strong>'+m[k]+'</strong></div>').join('');
 const steps=houseParts.map((p,n)=>'<button type="button" data-house-stage="'+n+'" aria-pressed="'+(n===r.stage)+'" '+(r.finished?'disabled':'')+'><span>'+ (r.chosen[n]?'✓':n+1)+'</span><strong>'+p.label+'</strong><small>'+miniEsc(p.options.find(o=>o.id===r.chosen[n])?.name||'Vybrat')+'</small></button>').join('');
 const cards=part.options.map(o=>'<button type="button" class="house-option" data-house-option="'+o.id+'" aria-pressed="'+(r.chosen[r.stage]===o.id)+'" '+(r.finished?'disabled':'')+'><div><strong>'+o.name+'</strong><b>🪙 '+o.cost+'</b></div><small>'+o.desc+'</small><span class="house-effects">'+houseEffects(part,o)+'</span></button>').join('');
 const results=r.tested?'<section class="house-results"><strong>Výsledek zkoušky počasím</strong>'+v.results.map(a=>'<div class="house-result '+(a.pass?'pass':'fail')+'"><span>'+a.icon+' '+a.label+'</span><b>'+a.value+' / '+a.need+' '+(a.pass?'✓':'✗')+'</b><i style="width:'+Math.max(0,Math.min(100,100*a.value/a.need))+'%"></i></div>').join('')+'<small>Odolnost domu / potřebná odolnost.</small></section>':'';
 return '<div class="builder-workshop house-workshop">'+builderAdventureTabs()+'<section class="ark-mission-menu"><button type="button" class="babel-mission-toggle" data-house-menu aria-expanded="'+houseMenu+'"><span><small>'+done+'/6 splněno · '+m.mode+'</small><strong>Mise '+(houseIndex+1)+' · '+m.name+'</strong></span><b>'+(houseMenu?'▴':'▾')+'</b></button>'+(houseMenu?'<div class="ark-mission-grid">'+menu+'</div>':'')+'</section><p class="house-intro">'+m.intro+'</p><div class="house-money '+(v.cost>m.budget?'over':'')+'"><span>🪙 Rozpočet <strong>'+v.cost+' / '+m.budget+'</strong></span><span>Zbývá <strong>'+(m.budget-v.cost)+'</strong></span></div><div class="house-forecast"><small>Potřebná odolnost v této misi</small><div>'+forecast+'</div></div><div class="house-scene">'+houseScene(r,v)+'</div><div class="house-steps">'+steps+'</div><section class="house-choices"><strong>'+ (r.stage+1)+'. '+part.label+'</strong><div>'+cards+'</div></section>'+results+(r.message?'<p class="babel-feedback" role="status">'+miniEsc(r.message)+'</p>':'')+'<div class="house-actions">'+(r.finished?'<strong>⭐ Mise dokončena!</strong>'+(houseIndex<5?'<button class="btn" data-house-mission="'+(houseIndex+1)+'">Další mise →</button>':''):'<button class="btn alt" data-house-hint>💡 Nápověda ('+r.hints+')</button><button class="btn ark-check" data-house-check>🌧️ Zkouška počasím</button>')+'<button class="btn alt" data-house-reset>↻ Znovu</button></div><div class="babel-clock"><span>⏱ <strong data-builder-clock>'+seekClockFormat(builderTime())+'</strong></span><span>Rekord '+(Number.isFinite(state.builderRecords?.[key])?seekClockFormat(state.builderRecords[key]):'—')+'</span></div>'+bdSourceLink(null,'Matouš 7,24–27')+'<details class="house-lesson"><summary>📖 Co nám připomíná Ježíšovo podobenství?</summary><p>Ježíš přirovnal člověka, který slyší jeho slova a podle nich jedná, k moudrému staviteli na skále. Tato hra používá smyšlené body a různé možnosti stavby, aby sis procvičil plánování. Není skutečným stavebním návodem ani změnou biblického podobenství.</p><p>Pevnost = body pozemku a základů minus váha stěn. Ostatní ochranné body se sčítají. Rozpočet nesmíš překročit.</p></details>'+builderClassicGallery()+'</div>';
}
