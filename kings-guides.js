const kingsCommentarySource = {
 title:'Proroci a králové',
 pageUrl:'https://knihy.8u.cz/data/proroci-a-kralove.pdf#page=',
 contentsPage:2
};

Object.assign(historicalBookGuides, {
 '1. Královská': {
  code:'1KI',
  coverFocus:'face',
  subtitle:'Šalomounova moudrost, rozdělené království a prorok Eliáš',
  cardIntro:'Se Šalomounem se vydej ke stavbě chrámu v Jeruzalémě. Po rozdělení země sleduj dva královské trůny a Eliáše, který připomíná lidem, komu mohou důvěřovat.',
  chapters: [
   ["Šalomoun nastupuje na trůn",[
    ["Kdo bude novým králem?", "David stárne a jeho syn Adoniáš se sám prohlašuje za krále. Batšeba a prorok Nátan připomenou Davidovi jeho slib, a Šalomoun je pomazán u pramene Gichon. Když se Adoniáš bojí o život, Šalomoun mu dá příležitost jednat čestně.", "Proč nebylo správné, že se Adoniáš chtěl sám prohlásit za krále?"],
    ["Davidova poslední rada", "David radí Šalomounovi, aby se držel Božích přikázání. Po Davidově smrti Šalomoun přebírá vládu a vypořádává se se spory a násilím z otcovy doby. Kapitola ukazuje i tvrdé stránky nástupu nového krále.", "Jakou nejdůležitější radu dal David svému synovi?"],
    ["Král, který si přál moudrost", "V Gibeonu se Bůh ve snu zeptá Šalomouna, co si přeje. Král žádá o moudrost, aby dokázal spravedlivě rozhodovat. Při sporu dvou žen pozná, která z nich se snaží dítě ochránit.", "Co by sis přál ty, kdyby ti Bůh nabídl splnění jednoho přání?"],
    ["Jak se řídí celé království", "Šalomoun si vybere pomocníky, kteří pečují o správu země. Dvanáct správců se střídá po měsících v zásobování krále a jeho domu. Vládnout celé zemi vyžaduje spolupráci.", "Proč Šalomoun potřeboval tolik pomocníků?"],
    ["Moudrost a přípravy na stavbu chrámu", "Šalomounova moudrost je známá v dalekých zemích. Týrský král Chíram se s ním domluví na dodávkách dřeva z Libanonu. Šalomoun shromažďuje dělníky a chystá stavbu chrámu.", "Proč je dobré poznávat přírodu, kterou Bůh stvořil?"]
   ]],
   ["Chrám a Šalomounova vláda",[
    ["Stavba Božího chrámu", "Ve čtvrtém roce své vlády začíná Šalomoun stavět chrám. Kameny dělníci opracovávají předem a vnitřek zdobí dřevem a zlatem. Bůh připomene Šalomounovi, že záleží na jeho věrnosti.", "Proč nestačí postavit Bohu nádherný chrám, když ho neposloucháme?"],
    ["Nádherný palác a šikovný řemeslník", "Šalomoun staví královský palác třináct let. Zručný řemeslník z Týru vyrábí pro chrám bronzové sloupy, nádrže a další vybavení. Kniha si pečlivě všímá jeho práce.", "Jakou dovednost by ses chtěl naučit?"],
    ["Slavnostní otevření chrámu", "Kněží přinesou do chrámu schránu smlouvy. Chrám naplní oblak a Šalomoun se modlí, aby Bůh slyšel lidi zblízka i zdaleka. Celý lid společně slaví.", "Můžeme se modlit k Bohu, i když nejsme ve sboru nebo v kostele?"],
    ["Důležité Boží varování", "Bůh Šalomounovi řekne, že slyšel jeho modlitbu. Připomene mu odpovědnost krále a varuje před odvrácením od smlouvy. Kapitola také popisuje Šalomounovy stavby a obchod.", "Proč někdy lidé zapomínají na Boha, když se jim daří?"],
    ["Návštěva královny ze Sáby", "Královna ze Sáby přijede poznat Šalomounovu moudrost a klade mu nesnadné otázky. Vidí, jak království funguje, a chválí Hospodina. Kniha pak popisuje Šalomounovo bohatství.", "Na co by ses Šalomouna zeptal ty?"],
    ["Když moudrý král zapomněl na Boha", "Šalomoun na sklonku vlády začne uctívat i jiná božstva. Prorok Achiáš oznámí Jeroboámovi, že po Šalomounově smrti se království rozdělí. Šalomounova moudrost nedokáže nahradit každodenní věrnost.", "Jak je možné, že i velmi moudrý člověk udělá špatné rozhodnutí?"]
   ]],
   ["Rozdělené království",[
    ["Jedno království se rozdělilo na dvě", "Lidé požádají Rechoboáma, aby jim ulehčil práci. Král odmítne a většina kmenů si vybere Jeroboáma. Jeroboám postaví zlatá telata v Bet-elu a Danu, aby lidé nechodili uctívat do Jeruzaléma.", "Proč bylo důležité, aby král naslouchal zkušenějším lidem?"],
    ["Prorok, který uvěřil lži", "Boží muž z Judy varuje Jeroboáma u oltáře v Bet-elu. Starší prorok ho oklame a on se odchýlí od pokynu, který dostal. Kniha vypráví o vážných následcích lži.", "Jak můžeme poznat, jestli nám někdo říká pravdu o Bohu?"],
    ["Králové, kteří neposlouchali", "Jeroboámova žena se v přestrojení vydá za prorokem Achiášem, protože jejich syn onemocněl. Achiáš ji pozná a předá jí těžké poselství. Příběh pak přechází k Rechoboámovi a vyplenění chrámových pokladů.", "Proč se nemusíme před Bohem přetvařovat?"],
    ["Král Asa se rozhodl jinak", "V Judsku kraluje po Abiášovi jeho syn Asa, který odstraňuje modly. Když mu hrozí útok, žádá o pomoc syrského krále. V severním Izraeli mezitím končí vláda Jeroboámova rodu.", "Můžeš se rozhodnout správně, i když to ostatní kolem tebe nedělají?"],
    ["Achab a Jezábel", "Na severu se rychle střídají králové a Zimri vládne jen sedm dní. Omri založí město Samaří. Jeho syn Achab si vezme Jezábel a podporuje uctívání Baala.", "Jaké vlastnosti by měl mít dobrý vůdce?"]
   ]],
   ["Prorok Eliáš",[
    ["Havrani, vdova a tři zázraky", "Eliáš ohlásí dlouhé sucho. U potoka Kerít mu havrani nosí jídlo, v Sareptě se s ním rozdělí vdova a její zásoby nedojdou. Když její syn zemře, Eliáš prosí Boha a chlapec ožije.", "Rozdělil by ses o jídlo, kdybys ho sám neměl mnoho?"],
    ["Oheň z nebe na hoře Karmel", "Na hoře Karmel se lid rozhoduje, komu bude důvěřovat. Hospodin odpoví na Eliášovu modlitbu ohněm a lid uzná, že je Bůh. Po dlouhém suchu přichází déšť.", "Dokázal bys stát za správnou věcí, i kdybys byl jediný?"],
    ["Bůh promluvil tichým hlasem", "Eliáš před Jezábel uteče a cítí se osamělý. Bůh mu poskytne jídlo a odpočinek a na Chorébu k němu promluví v tichu. Eliáš potom povolá Elíšu, aby ho následoval.", "Co můžeš udělat, když je ti smutno nebo máš pocit, že jsi na všechno sám?"]
   ]],
   ["Poslední roky krále Achaba",[
    ["Dvě vítězství a neposlušný král", "Aramejský král Ben-hadad ohrožuje Samaří. Achabovo vojsko dvakrát zvítězí, ale Achab uzavře s Ben-hadadem dohodu. Prorok mu pomůže uvidět důsledky jeho rozhodnutí.", "Je Bůh stejně blízko člověku doma, v lese i ve vzdálené zemi?"],
    ["Nábotova vinice", "Achab chce Nábotovu vinici a Jezábel pomocí falešných obvinění způsobí Nábotovu smrt. Eliáš Achaba zavolá k odpovědnosti. Král nakonec projeví lítost.", "Jak se zachováš, když někdo vlastní něco, co bys také moc chtěl?"],
    ["Prorok, který se nebál říci pravdu", "Achab a judský král Jošafat se chystají do boje o Rámot v Gileádu. Prorok Michajáš je varuje, i když ostatní slibují vítězství. Achab varování neposlechne a v boji zahyne.", "Chtěl bys mít kamaráda, který ti vždy přikyvuje, nebo takového, který ti dokáže říci pravdu?"]
   ]]
  ],
  main:[
   ['Šalomoun','1KI.3','1. Královská 3','Davidův syn prosí Boha o moudrost pro spravedlivé rozhodování. Postaví chrám, ale později se od Boha vzdálí.'],
   ['Rechoboám','1KI.12','1. Královská 12','Šalomounův syn odmítne lidem ulehčit práci. Když se většina kmenů odtrhne, vládne v Judsku.'],
   ['Jeroboám','1KI.12','1. Královská 12','První král severního Izraele zřídí v Bet-elu a Danu svatyně se zlatými telaty.'],
   ['Eliáš','1KI.17','1. Královská 17','Prorok připomíná Achabovi, že má naslouchat Bohu. Za sucha mu pomůže vdova ze Sarepty a on prosí za život jejího syna.'],
   ['Achab','1KI.21','1. Královská 21','Izraelský král zatouží po Nábotově vinici. Když mu Eliáš ukáže následky jeho jednání, Achab se pokoří.'],
   ['Jezábel','1KI.19','1. Královská 19','Achabova žena podporuje uctívání Baala. Eliášovi vyhrožuje a později zosnuje křivé obvinění Nábota.']
  ],
  supporting:[
   ['Batšeba a Nátan','1KI.1','1. Královská 1','Šalomounova matka a prorok Nátan pomohou starému Davidovi vyřešit spor o nástupnictví.'],
   ['Chíram, král Týru','1KI.5','1. Královská 5','Dohodne se se Šalomounem na dodávkách dřeva z Libanonu. Řemeslník z Týru, který vyrábí chrámové vybavení, je jiný člověk.'],
   ['Královna ze Sáby','1KI.10','1. Královská 10','Přijede s dary a otázkami. Když vidí Šalomounovu moudrost a správu země, chválí Hospodina.'],
   ['Achiáš','1KI.11','1. Královská 11','Prorok rozdělí plášť na dvanáct částí. Deset jich dá Jeroboámovi jako znamení budoucího rozdělení.'],
   ['Vdova ze Sarepty','1KI.17','1. Královská 17','Podělí se s Eliášem o jídlo v době, kdy jí skoro nic nezbývá. Mouka ani olej během sucha nedojdou.'],
   ['Nábot','1KI.21','1. Královská 21','Vinici zdědil po předcích a odmítne ji Achabovi přenechat. Stane se obětí falešného obvinění.'],
   ['Jošafat a Michajáš','1KI.22','1. Královská 22','Judský král Jošafat chce před bitvou slyšet Hospodinovo slovo. Michajáš má odvahu říct nepříjemnou pravdu.']
  ],
  interactive:{
   icon:'🗺️',title:'Mapa chrámu a rozděleného království',caption:'Pět míst spojených se Šalomounem, Achabem a Eliášem.',
   showRoute:false,namedPins:true,waterLabel:'Středozemní moře',
   distance:['Jeruzalém a Samaří leží přibližně 56 km od sebe. Od Samaří k Jizreelu je asi 33 km. Jde o orientační vzdálenosti vzdušnou čarou.', 'https://www.openbible.info/geo/preview/1kgs', 'Místa v 1. Královské podle OpenBible ↗'],
   points:[
    {name:'Jeruzalém',x:41.5,y:82.7,text:'Šalomounovo sídlo a místo, kde stál chrám se schránou smlouvy. Po rozdělení království zůstává centrem Judy.',passages:[['1KI.6','Stavba chrámu · 1. Královská 6'],['1KI.8','Modlitba při zasvěcení · 1. Královská 8']]},
    {name:'Týr',x:39.9,y:31.7,text:'Pobřežní město, odkud král Chíram pomáhá Šalomounovi zajistit dřevo pro chrám.',passages:[['1KI.5','Dohoda s Chíramem · 1. Královská 5']]},
    {name:'Karmel',x:34.6,y:50.2,labelOffset:[-34,0],text:'Pohoří u pobřeží. Na Karmelu se Eliáš modlí a po dlouhém suchu přichází déšť. Bod označuje oblast, kde se děj odehrává.',passages:[['1KI.18','Eliáš na Karmelu · 1. Královská 18']]},
    {name:'Jizreel',x:45.2,y:56.1,labelOffset:[17,-9],text:'V Jizreelu měl Achab palác vedle Nábotovy vinice. Po událostech na Karmelu sem míří také Eliáš.',passages:[['1KI.18','Déšť a cesta do Jizreelu · 1. Královská 18'],['1KI.21','Nábotova vinice · 1. Královská 21']]},
    {name:'Samaří',x:39.8,y:65.5,text:'Král Omri zde postaví nové sídlo severního království. Za Achaba město ohrožuje aramejský král.',passages:[['1KI.16','Vznik královského sídla · 1. Královská 16'],['1KI.20','Ohrožení Samaří · 1. Královská 20']]}
   ]
  },
  themes:[
   ['Moudrost pro druhé','1KI.3','1. Královská 3','Šalomoun žádá o schopnost dobře naslouchat a rozhodovat. Moudrost se pozná i podle toho, jak pomáhá lidem.'],
   ['Bůh slyší i z dálky','1KI.8','1. Královská 8','Šalomoun prosí také za cizince a za lidi daleko od domova. Při modlitbě se můžeme obrátit na Boha odkudkoli.'],
   ['Odvaha říct pravdu','1KI.22','1. Královská 22','Michajáš řekne králi něco, co král nechce slyšet. I laskavá pravda vyžaduje odvahu.']
  ],
  context:[
   ['Doba králů','1KI.12','1. Královská 12','Kniha sleduje přibližně období od začátku 10. do poloviny 9. století př. Kr. Po Šalomounovi se rozlišuje severní Izrael a jižní Juda.'],
   ['Práce na chrámu','1KI.6','1. Královská 6','Dělníci opracovávali stavební kameny předem. Kniha uvádí sedm let stavby chrámu.'],
   ['Dřevo a obchod','1KI.5','1. Královská 5','Cedrové dřevo z Libanonu bylo ceněné pro stavbu. Chíramovi lidé ho dopravovali k moři a svazovali do vorů.'],
   ['Vedle sebe vládli dva králové','1KI.15','1. Královská 15','Kniha přeskakuje mezi severem a jihem. Rok nástupu jednoho krále často počítá podle toho, jak dlouho už vládl král druhého království.']
  ],
  commentarySource:kingsCommentarySource,
  commentary:[
   ['Šalomounova prosba o moudrost',9,'1KI.3','1. Královská 3','Whiteová si všímá, že Šalomoun si uvědomoval, jak náročný úkol dostal. Moudrost potřeboval, aby dokázal dobře sloužit lidem, které měl vést.'],
   ['Modlitba při zasvěcení chrámu',14,'1KI.8','1. Královská 8','Autorka zdůrazňuje Šalomounovu pokoru. V modlitbě uznává, že ani nebesa nemohou Boha obsáhnout, a prosí, aby Bůh vyslyšel i cizince.'],
   ['Vůdce má lidem ulehčit',30,'1KI.12','1. Královská 12','Whiteová připomíná radu starších, aby Rechoboám lidem ulehčil jejich břemeno. To, jak král odpověděl na prosbu o pomoc, mělo pro celé království následky.'],
   ['Péče o unaveného Eliáše',54,'1KI.19','1. Královská 19','V jejím výkladu dostane osamělý Eliáš nejdřív jídlo a čas k odpočinku. Na hoře pak poznává, že Bůh může člověka povzbudit i tichým hlasem.']
  ],
  reflection:['Kdy jsi naposledy potřeboval moudrou radu?', 'Co bys udělal, kdyby ti někdo veřejně nabídl něco, co patří druhému?', 'Komu můžeš říct, když máš pocit, že musíš všechno zvládnout sám?']
 },
 '2. Královská': {
  code:'2KI',
  coverFocus:'face',
  subtitle:'Od Eliáše a Elíši až k babylonskému zajetí',
  cardIntro:'Elíša zvedne Eliášův plášť a stane se svědkem Boží pomoci obyčejným lidem i králům. O staletí později Juda přijde o Jeruzalém, ale na konci knihy zůstává malá jiskřička naděje.',
  chapters: [
   ["Eliáš a Elíša",[
    ["Král, který nehledal pomoc u Boha", "Král Achaziáš se vážně zranil a místo Hospodina hledal pomoc u cizího božstva. Prorok Eliáš ho varoval a připomněl mu, že v Izraeli mají skutečného Boha. Král se však nenapravil a zemřel.", "Na koho se obracíš, když potřebuješ pomoc?"],
    ["Eliáš odchází do nebe", "Ohnivý vůz s koňmi oddělí Eliáše od Elíši a Eliáš je ve vichru vzat do nebe. Elíša zvedne jeho plášť a pokračuje v prorocké službě. Později Bůh skrze něj uzdraví špatnou vodu v Jerichu.", "Co dobrého by ses chtěl naučit od někoho staršího?"],
    ["Voda uprostřed pouště", "Tři králové se vydali bojovat proti Moábu, ale jejich vojsku došla voda. Prorok Elíša jim předal Boží poselství a údolí se zázračně naplnilo vodou. Izraelité získali v boji převahu, nakonec se však stáhli.", "Dokážeš důvěřovat Bohu, i když zatím nevidíš řešení?"],
    ["Elíšovy úžasné zázraky", "Bůh skrze Elíšu pomohl chudé vdově tím, že rozmnožil její olej. Později Elíša vzkřísil syna pohostinné ženy ze Šunemu. Bůh jeho prostřednictvím také zachránil učedníky před otráveným jídlem a nasytil sto mužů malým množstvím chleba.", "Jak můžeš pomoci někomu, kdo má méně než ty?"],
    ["Náman a sedm ponoření", "Aramejský vojevůdce Náman trpěl vážným kožním onemocněním a na radu izraelské dívenky vyhledal Elíšu. Když se podle jeho pokynu sedmkrát ponořil do Jordánu, byl uzdraven. Elíšův sluha Gehazi však ze své chamtivosti zalhal a postihla ho Námanova nemoc.", "Proč je někdy těžké poslechnout jednoduchou radu?"],
    ["Elíša a neviditelné vojsko", "Elíša pomohl svým učedníkům získat zpět železnou sekeru, která spadla do vody. Když nepřátelé obklíčili město Dotan, Bůh otevřel oči Elíšova služebníka, aby spatřil ohnivé koně a vozy. Elíša zajaté nepřátele nechal nasytit a propustit, později však Aramejci oblehli Samaří.", "Proč je někdy lepší projevit nepříteli laskavost než se mu mstít?"],
    ["Čtyři muži a opuštěný tábor", "Obyvatelé obleženého Samaří trpěli velikým hladem. Bůh způsobil, že nepřátelé uslyšeli hluk velikého vojska a ve strachu uprchli. Čtyři nemocní muži objevili opuštěný tábor plný zásob a přinesli městu radostnou zprávu.", "Proč bychom si dobré věci neměli nechávat jen pro sebe?"],
    ["Návrat domů a noví králové", "Žena ze Šunemu se po sedmi letech vrátila do své vlasti a král jí nechal vrátit její majetek. Elíša předpověděl, že se Chazael stane aramejským králem a způsobí Izraeli mnoho utrpení. Mezitím se v Judsku střídali králové, kteří se vzdalovali Bohu.", "Proč je důležité napravit nespravedlnost, která se někomu stala?"]
   ]],
   ["Jehu, Joaš a Elíšovo rozloučení",[
    ["Jehu se stává králem", "Elíša poslal mladého proroka, aby pomazal Jehua za izraelského krále. Jehu ukončil vládu Achabova rodu a při násilném převzetí moci zemřeli králové Joram a Achaziáš i královna Jezábel. Naplnilo se tak dřívější Eliášovo proroctví.", "Proč by lidé, kteří mají velikou moc, měli být také odpovědní?"],
    ["Jehu odstraňuje uctívání Baala", "Jehu ukončil vládu Achabova rodu a odstranil uctívání Baala v Izraeli. Přesto ponechal zlatá telata v Bet-elu a Danu. Nedokázal následovat Boha celým srdcem.", "Proč nestačí napravit pouze některé své chyby?"],
    ["Zachráněný malý princ", "Královna Atalia se zmocnila judského trůnu a nechala zabíjet členy královské rodiny. Statečná Jošeba zachránila malého Joaše a ukrývala ho šest let v chrámu. Kněz Jojada potom pomohl sedmiletému Joašovi stát se právoplatným králem.", "Jak můžeme chránit někoho, kdo je slabší než my?"],
    ["Král Joaš opravuje chrám", "Joaš se pod vedením kněze Jojady snažil následovat Boha. Nechal připravit truhlici na dobrovolné dary, ze kterých se opravoval poškozený chrám. Později musel čelit nepřátelům a jeho vlastní služebníci se proti němu spikli.", "Jak můžeš pomoci při péči o svůj sbor nebo modlitebnu?"],
    ["Elíšův poslední zázrak", "Když Izrael trpěl pod nadvládou Aramejců, král Joachaz prosil Boha o pomoc. Před svou smrtí Elíša pomocí šípů ukázal králi Jehoašovi, že Izrael nad nepřáteli zvítězí. Dokonce i po Elíšově smrti Bůh vykonal zázrak, když ožil mrtvý muž, jehož tělo se dotklo Elíšových kostí.", "Co nám tento příběh říká o Boží moci nad životem a smrtí?"]
   ]],
   ["Poslední králové severního Izraele",[
    ["Když vítězství vede k pýše", "Judský král Amaciáš zvítězil nad Edomci a začal si příliš věřit. Vyvolal další válku, tentokrát proti Izraeli, ale utrpěl porážku. Za vlády izraelského krále Jeroboáma II. získal Izrael zpět část svého dřívějšího území.", "Proč bychom měli zůstat pokorní, i když se nám něco podaří?"],
    ["Králové se rychle střídají", "V Judsku dlouho vládl král Azariáš, známý také jako Uziáš, a po něm jeho syn Jotam. V severním Izraeli se mezitím střídali králové a někteří získávali trůn násilím. Mocná Asýrie postupně zabírala izraelská území.", "Proč je lepší spolupracovat než neustále bojovat o to, kdo bude nejdůležitější?"],
    ["Achaz hledá pomoc na špatném místě", "Judský král Achaz opustil Boží přikázání a začal napodobovat modlářské zvyky okolních národů. Když jeho zemi napadli nepřátelé, požádal o pomoc asyrského krále a zaplatil mu chrámovými poklady. V Jeruzalémě potom nechal postavit oltář podle vzoru, který viděl v Damašku.", "Je správné napodobovat ostatní úplně ve všem?"],
    ["Konec severního království", "Za vlády krále Hošey dobyli Asyřané Samaří a mnoho Izraelitů odvedli do zajetí. Bible vysvětluje, že lidé dlouhodobě odmítali Boží přikázání a varování proroků. Do jejich země se přistěhovali lidé z jiných oblastí, kteří si přinesli vlastní náboženské zvyky.", "Proč bychom měli naslouchat dobrým radám dříve, než nastanou problémy?"]
   ]],
   ["Juda od Ezechiáše k Jošiášovi",[
    ["Král, který důvěřoval Bohu", "Král Ezechiáš odstranil modly a snažil se přivést obyvatele Judska zpět k Bohu. Zničil dokonce bronzového hada z Mojžíšovy doby, protože ho lidé začali uctívat. Když mocná Asýrie ohrožovala Jeruzalém, její vyslanci se vysmívali Ezechiášově důvěře v Boha.", "Jak se zachováš, když se někdo posmívá tvé víře?"],
    ["Zázračná záchrana Jeruzaléma", "Ezechiáš přinese výhrůžný dopis do chrámu a modlí se. Izaiáš mu předá Boží zaslíbení, že Jeruzalém nebude dobyt. Asyrské vojsko město nezíská a jeho král se vrátí do své země.", "Proč je dobré svěřit Bohu také starosti, které sami nedokážeme vyřešit?"],
    ["Patnáct let života navíc", "Král Ezechiáš těžce onemocněl, ale Bůh vyslyšel jeho modlitbu a daroval mu dalších patnáct let života. Jako znamení se stín na Achazových schodech posunul zpět. Když později přijeli vyslanci z Babylonu, Ezechiáš jim ukázal své poklady a Izaiáš ho varoval před budoucím babylonským zajetím.", "Jak můžeš druhým ukázat, že jsi Bohu vděčný?"],
    ["Menaše zapomíná na příklad svého otce", "Ezechiášův syn Menaše podporuje uctívání model. Proroci varují Judu před následky jeho jednání. Také Menašeho syn Amon pokračuje v otcově jednání, až se proti němu spiknou jeho služebníci.", "Proč se každý člověk musí sám rozhodnout, zda bude následovat Boha?"],
    ["Osmiletý král a nalezená kniha", "Jošiáš se stane králem už v osmi letech a rozhodne se následovat Boha. Při opravách chrámu najde velekněz Chilkijáš knihu Zákona. Když ji král uslyší, požádá o radu prorokyni Chuldu.", "Co všechno se můžeš naučit pravidelným čtením Bible?"],
    ["Jošiáš obnovuje věrnost Bohu", "Jošiáš obnoví smlouvu s Bohem, odstraní modly a uspořádá slavnost Pesach. Později zahyne při střetu s egyptským faraonem u Megida. Za jeho následníků vliv Egypta zesílí.", "Jak můžeme pomoci ostatním, aby poznali Boha?"]
   ]],
   ["Pád Jeruzaléma a babylonské zajetí",[
    ["Babylon získává moc nad Judskem", "Babylonský král Nabukadnesar získal moc nad Judskem. Krále Joakina, mnoho obyvatel Jeruzaléma i vzácné chrámové poklady nechal odvézt do Babylonu. Novým judským králem ustanovil Cidkiáše, který se později proti Babylonu vzbouřil.", "Proč je důležité přemýšlet o následcích svých rozhodnutí?"],
    ["Zničený chrám a malá jiskřička naděje", "Babyloňané dobyli Jeruzalém, zničili Šalomounův chrám a mnoho obyvatel odvlekli do zajetí. Judské království přestalo existovat a lidé přišli o svůj domov. Po mnoha letech byl však bývalý král Joakin propuštěn z vězení a dostalo se mu laskavého zacházení.", "Proč bychom neměli ztrácet naději ani v těžkých chvílích?"]
   ]]
  ],
  main:[
   ['Eliáš','2KI.2','2. Královská 2','Je vzat ve vichru do nebe. Jeho plášť zůstane Elíšovi, který pokračuje v prorocké službě.'],
   ['Elíša','2KI.4','2. Královská 4','Bůh skrze něj pomáhá rodinám v nouzi. Elíša připomíná vládcům odpovědnost a radí, aby projevili milosrdenství i nepřátelům.'],
   ['Jehu','2KI.10','2. Královská 10','Převezme vládu severního Izraele a odstraní uctívání Baala. Sám se však nedrží Hospodinova zákona celým srdcem.'],
   ['Ezechiáš','2KI.19','2. Královská 19','Judský král prosí Boha o pomoc, když Asýrie vyhrožuje Jeruzalému. Prorok Izaiáš mu předá Boží odpověď.'],
   ['Jošiáš','2KI.22','2. Královská 22','Králem se stane v osmi letech. Nález knihy Zákona ho vede k obnově smlouvy a ke společné slavnosti Pesach.'],
   ['Cidkiáš','2KI.25','2. Královská 25','Poslední judský král vládne v době, kdy babylonské vojsko dobude Jeruzalém a zničí chrám.']
  ],
  supporting:[
   ['Izraelská dívenka a Náman','2KI.5','2. Královská 5','Dívenka řekne Námanově ženě o prorokovi v Izraeli. Náman nakonec přijme jednoduchou radu a ponoří se v Jordánu.'],
   ['Žena ze Šunemu','2KI.4','2. Královská 4','Připraví Elíšovi pokoj pro jeho cesty. Když její syn zemře, vydá se za prorokem a prosí o pomoc.'],
   ['Gehazi','2KI.5','2. Královská 5','Elíšův sluha si vymyslí důvod, proč od Námana přijmout dar. Kapitola ukazuje následky jeho lži.'],
   ['Jošeba, Jojada a Joaš','2KI.11','2. Královská 11','Jošeba zachrání malého prince Joaše. Jojada mu po letech pomůže nastoupit na judský trůn.'],
   ['Izaiáš','2KI.19','2. Královská 19','Prorok povzbudí Ezechiáše při obléhání a později mu předá zprávu o uzdravení i varování před zajetím.'],
   ['Chilkijáš a prorokyně Chulda','2KI.22','2. Královská 22','Velekněz najde knihu Zákona. Chulda vysvětlí poslům, co nález znamená pro krále a pro celý lid.'],
   ['Joakin','2KI.25','2. Královská 25,27–30','Dřívější judský král stráví roky v babylonském vězení. Na konci knihy je propuštěn a dostane místo u královského stolu.']
  ],
  interactive:{
   icon:'🗺️',title:'Mapa Elíšových příběhů a judských králů',caption:'Šest zastavení od Damašku po Jeruzalém.',
   showRoute:false,namedPins:true,waterLabel:'Středozemní moře',
   distance:['Jeruzalém je od Lakiše asi 43 km a od Damašku asi 220 km vzdušnou čarou. Babylon leží mimo tuto mapu, asi 870 km od Jeruzaléma vzdušnou čarou.', 'https://www.openbible.info/geo/preview/2kgs', 'Místa ve 2. Královské podle OpenBible ↗'],
   points:[
    {name:'Damašek',x:83.7,y:23.5,labelOffset:[-12,0],text:'Město aramejských králů. Elíša tu jedná s Chazaelem a později v Damašku uvidí judský král Achaz oltář, který chce napodobit.',passages:[['2KI.8','Chazael v Damašku · 2. Královská 8'],['2KI.16','Achazův oltář · 2. Královská 16']]},
    {name:'Šunem',x:45.5,y:54.4,text:'Žena ze Šunemu nabídne Elíšovi místo k odpočinku a později hledá pomoc pro svého syna.',passages:[['2KI.4','Pohostinná žena · 2. Královská 4'],['2KI.8','Návrat domů · 2. Královská 8']]},
    {name:'Samaří',x:39.8,y:65.5,text:'Město severního království zažije hlad při obléhání Aramejci. Později ho dobydou Asyřané a odvedou část obyvatel do zajetí.',passages:[['2KI.7','Čtyři muži a opuštěný tábor · 2. Královská 7'],['2KI.17','Pád Samaří · 2. Královská 17']]},
    {name:'Jericho',x:49.6,y:79.5,labelOffset:[49,0],text:'Po Eliášově odchodu lidé z Jericha požádají Elíšu o pomoc. Bůh skrze něj uzdraví špatnou vodu u pramene.',passages:[['2KI.2','Uzdravení pramene · 2. Královská 2']]},
    {name:'Jeruzalém',x:41.5,y:82.7,text:'Ezechiáš tu prosí za ohrožené město a Jošiáš obnovuje smlouvu. Závěr knihy vypráví o dobytí města a zničení chrámu Babyloňany.',passages:[['2KI.19','Ezechiášova modlitba · 2. Královská 19'],['2KI.25','Dobytí Jeruzaléma · 2. Královská 25']]},
    {name:'Lakiš',x:26.2,y:90,labelOffset:[0,14],text:'Důležité opevněné město Judy. Odtud posílá asyrský král své velitele k Jeruzalému.',passages:[['2KI.18','Asyrští poslové z Lakiše · 2. Královská 18']]}
   ]
  },
  themes:[
   ['Pomoc v malých věcech','2KI.6','2. Královská 6','I vypůjčená ztracená sekera má pro člověka cenu. Elíša mu pomůže a příběh si jeho starosti všímá.'],
   ['Dobrá zpráva patří všem','2KI.7','2. Královská 7','Čtyři muži na okraji města objeví zásoby. Rozhodnou se přestat schovávat kořist a dát hladovým lidem vědět.'],
   ['Od hrozby k modlitbě','2KI.19','2. Královská 19','Ezechiáš svůj strach pojmenuje v modlitbě. Můžeme svěřit Bohu i situace, které sami nevyřešíme.'],
   ['Naděje i po pádu','2KI.25','2. Královská 25','Po zničení města kniha končí zprávou o tom, že s Joakinem v zajetí někdo jednal laskavě.']
  ],
  context:[
   ['Izrael a Juda mají rozdílný osud','2KI.17','2. Královská 17','Asýrie dobude Samaří kolem roku 722 př. Kr. Judské království s Jeruzalémem trvá ještě déle.'],
   ['Asyrská výprava','2KI.18','2. Královská 18','Sancheríbova výprava do Judy se obvykle datuje do roku 701 př. Kr. Reliéfy z asyrského Ninive zobrazují dobytí Lakiše.'],
   ['Babylonské zajetí','2KI.24','2. Královská 24','Část obyvatel odchází do zajetí už s Joakinem. Dobytí Jeruzaléma a zničení chrámu se obvykle klade do roku 587 nebo 586 př. Kr.'],
   ['Kde ležela velká říše','2KI.25','2. Královská 25','Babylon ležel na Eufratu v dnešním Iráku. Ribla, kde Cidkiáše soudili, ležela severně od území vyobrazeného na mapě.']
  ],
  commentarySource:kingsCommentarySource,
  commentary:[
   ['Uzdravení vody v Jerichu',75,'2KI.2','2. Královská 2,19–22','Whiteová připisuje uzdravení pramene Bohu. Obraz soli spojuje s Ježíšovými slovy o soli země a s tím, jak může Boží laskavost skrze lidi pomáhat druhým.'],
   ['Dívenka v Námanově domě',79,'2KI.5','2. Královská 5,1–14','Autorka si všímá odvahy izraelské dívenky. I v cizím domě si pamatuje, co poznala o Bohu, a její slova pomohou Námanovi najít cestu k uzdravení.'],
   ['Ezechiášův dopis a modlitba',114,'2KI.19','2. Královská 19,14–19','Whiteová popisuje, jak Ezechiáš rozloží výhrůžný dopis před Bohem. V modlitbě předkládá konkrétní starost a prosí, aby lidé poznali, že Bůh žije.'],
   ['Jošiáš bere nalezenou knihu vážně',129,'2KI.22','2. Královská 22–23','Podle Whiteové vede slyšení knihy Zákona krále k pokoře a nápravě. Jošiáš svolá lid, aby se také ostatní dozvěděli, co bylo v knize nalezeno.'],
   ['Naděje po pádu Jeruzaléma',149,'2KI.25','2. Královská 25','Whiteová si všímá, že uprostřed zkázy Bůh dál povzbuzoval lidi. Připomíná Jeremjášovu zkušenost a naději, která zůstala i po ztrátě města.']
  ],
  reflection:['Kdy ti někdo pomohl s maličkostí, na které ti záleželo?', 'Jak bys mohl předat dobrou zprávu někomu, koho ostatní přehlížejí?', 'Co ti pomáhá najít naději, když se situace dlouho nemění?'],
  adventures:[
   ['sekera','Plovoucí sekera','2. Královská 6,1–7'],
   ['elisa','Elíša a ohnivé vozy','2. Královská 6,8–23'],
   ['malomocni','Čtyři muži a prázdný tábor','2. Královská 7'],
   ['josias','Jošiáš a nalezená kniha','2. Královská 22–23']
  ]
 }
});
