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
 if(miniType!==current.id&&['match','fill','choose'].includes(current.id))prepareMiniRound(current.id);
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
