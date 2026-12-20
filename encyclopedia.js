/* Biblická encyklopedie: rozšiřitelný katalog. Ilustrace jsou kontextové obrázky z příběhů. */
const encyclopediaCategories=[["people","👥","Postavy"],["places","🗺️","Místa"],["animals","🐑","Zvířata"],["plants","🌿","Rostliny"],["objects","🏺","Předměty"],["life","🏕️","Život v biblické době"],["concepts","📜","Biblické pojmy"]];
const encyclopediaEntries=[{"id":"adam","category":"people","name":"Adam","aliases":"první člověk","short":"Podle Genesis Bůh utvořil Adama z prachu země a dal mu život.","detail":"Adam dostal úkol obdělávat a chránit zahradu. Příběh ukazuje člověka jako Boží stvoření, které má odpovědnost za svěřený svět.","ref":"Genesis 2,7–25; 3","chapter":"GEN.2","art":"eden-chapter-2.webp","stories":["eden","fall"],"atlas":[],"related":["eva","eden","stvoreni"]},{"id":"eva","category":"people","name":"Eva","aliases":"první žena","short":"Eva je v Genesis představena jako první žena a Adamova manželka.","detail":"Genesis 3,20 spojuje její jméno s životem: Adam ji nazval matkou všech živých. Příběh Adama a Evy vypráví o vztahu, rozhodování a důsledcích neposlušnosti.","ref":"Genesis 2,18–25; 3,20","chapter":"GEN.2","art":"eden-chapter-3.webp","stories":["eden","fall"],"atlas":[],"related":["adam","eden"]},{"id":"kain","category":"people","name":"Kain","aliases":"Cain","short":"Kain byl syn Adama a Evy a obdělával půdu.","detail":"Jeho příběh ukazuje, kam může vést hněv a závist, pokud jim člověk dovolí ovládnout jeho jednání. Bůh Kaina varoval ještě před jeho útokem na Ábela.","ref":"Genesis 4,1–16","chapter":"GEN.4","art":"kain-chapter-2.webp","stories":["kain"],"atlas":[],"related":["abel","obet"]},{"id":"abel","category":"people","name":"Ábel","aliases":"Abel","short":"Ábel byl Kainův bratr a pastýř ovcí.","detail":"Oba bratři přinesli Bohu oběť. Genesis vypráví, že Bůh přijal Ábela a jeho oběť, ale Kain se rozzlobil. Židům 11,4 připomíná Ábelovu víru.","ref":"Genesis 4,2–10; Židům 11,4","chapter":"GEN.4","art":"kain-chapter-2.webp","stories":["kain"],"atlas":[],"related":["kain","ovce","obet"]},{"id":"noe","category":"people","name":"Noe","aliases":"Noah","short":"Noe dostal od Boha úkol postavit archu před potopou.","detail":"Genesis popisuje Noeho jako spravedlivého člověka, který chodil s Bohem. Po potopě Bůh uzavřel smlouvu s ním i se všemi živými tvory.","ref":"Genesis 6,9–22; 9,8–17","chapter":"GEN.6","art":"noe-chapter-2.webp","stories":["noe"],"atlas":[],"related":["archa","duha","smlouva"]},{"id":"abraham","category":"people","name":"Abraham","aliases":"Abram Avraham","short":"Abraham opustil svůj domov a vydal se do země, kterou mu měl Bůh ukázat.","detail":"Původně se jmenoval Abram. V Genesis 17 dostal jméno Abraham. Bůh mu zaslíbil potomstvo a požehnání pro všechny rodiny země.","ref":"Genesis 12,1–9; 17,1–8","chapter":"GEN.12","art":"abram-chapter-2.webp","stories":["abram"],"atlas":["genesis"],"related":["haran","kanaán","smlouva"]},{"id":"sara","category":"people","name":"Sára","aliases":"Saraj Sarah","short":"Sára byla Abrahamova manželka a Izákova matka.","detail":"Původně se jmenovala Saraj. Genesis vypráví o dlouhém čekání na syna, o Božím zaslíbení i o radosti při Izákově narození.","ref":"Genesis 17,15–21; 21,1–7","chapter":"GEN.21","art":"abram-chapter-2.webp","stories":["abram"],"atlas":["genesis"],"related":["abraham","izak"]},{"id":"izak","category":"people","name":"Izák","aliases":"Isaac","short":"Izák byl syn Abrahama a Sáry, manžel Rebeky a otec Ezaua a Jákoba.","detail":"Jeho jméno souvisí se smíchem. V Genesis 26 se připomíná Boží zaslíbení Abrahamově rodině i Izákovy spory o studny.","ref":"Genesis 21,1–7; 26","chapter":"GEN.26","art":"map-genesis.webp","stories":["ladder","reunion"],"atlas":["genesis"],"related":["abraham","rebeka","studna","jakob"]},{"id":"rebeka","category":"people","name":"Rebeka","aliases":"Rebekah","short":"Rebeka byla Izákova manželka a matka dvojčat Ezaua a Jákoba.","detail":"V Genesis 24 nabídla vodu Abrahamovu služebníkovi i jeho velbloudům. Později pomohla Jákobovi získat požehnání určené Ezauovi.","ref":"Genesis 24; 27","chapter":"GEN.24","art":"ladder-map.webp","stories":["ladder"],"atlas":["ladder"],"related":["izak","ezau","jakob","studna"]},{"id":"jakob","category":"people","name":"Jákob","aliases":"Jakub Izrael Jacob","short":"Jákob byl Izákův syn a Ezauův mladší bratr.","detail":"Po útěku z domova prožil sen v Bét-elu, žil u Lábana a vrátil se do Kanaánu. Po zápase u Jaboku dostal jméno Izrael a později se smířil s Ezauem.","ref":"Genesis 28–33","chapter":"GEN.32","art":"ladder-map.webp","stories":["ladder","rachel","wedding","family","flight","jabbok","reunion"],"atlas":["ladder","jabbok","reunion"],"related":["ezau","rachel","lea","laban","betel","jabok"]},{"id":"ezau","category":"people","name":"Ezau","aliases":"Esau Edom","short":"Ezau byl Jákobův starší bratr a lovec.","detail":"Prodal Jákobovi své prvorozenství. Po letech odloučení se bratři setkali a Ezau Jákoba objal. Jejich příběh dává prostor k přemýšlení o odpuštění.","ref":"Genesis 25,19–34; 33,1–17","chapter":"GEN.33","art":"reunion-map.webp","stories":["ladder","reunion"],"atlas":["reunion"],"related":["jakob","prvorozenstvi","odpusteni"]},{"id":"rachel","category":"people","name":"Ráchel","aliases":"Rachel","short":"Ráchel byla Lábanova dcera, kterou Jákob potkal u studny.","detail":"Jákob pracoval pro Lábana, aby se s Ráchel mohl oženit. Ráchel se stala matkou Josefa a Benjamína.","ref":"Genesis 29,1–30; 30,22–24; 35,16–20","chapter":"GEN.29","art":"rachel-chapter-3.webp","stories":["rachel","wedding","family"],"atlas":["rachel"],"related":["jakob","lea","laban","studna"]},{"id":"lea","category":"people","name":"Lea","aliases":"Leah","short":"Lea byla starší sestra Ráchel a Jákobova manželka.","detail":"Lában dal Jákobovi při svatbě nejprve Leu, přestože se Jákob dohodl na Ráchel. Lea se stala matkou šesti Jákobových synů a dcery Díny.","ref":"Genesis 29,21–35; 30,17–21","chapter":"GEN.29","art":"wedding-chapter-3.webp","stories":["wedding","family"],"atlas":["wedding"],"related":["rachel","jakob","laban"]},{"id":"laban","category":"people","name":"Lában","aliases":"Laban","short":"Lában byl bratr Rebeky a otec Ley a Ráchel.","detail":"Jákob u něj dlouhá léta pracoval jako pastýř. Jejich vztah provázely dohody, spory o mzdu a stáda i nakonec smlouva při rozchodu.","ref":"Genesis 29–31","chapter":"GEN.31","art":"family-chapter-1.webp","stories":["rachel","wedding","family","flight"],"atlas":["family"],"related":["jakob","rachel","lea","pastyr"]},{"id":"elisa","category":"people","name":"Elíša","aliases":"Elizeus Elisha","short":"Elíša byl prorok, který pokračoval v Eliášově službě.","detail":"Příběhy v Druhé knize královské ukazují jeho službu jednotlivým lidem i celému Izraeli. Patří mezi ně uzdravení Naamánovo, ztracená sekera a neviditelné vojsko.","ref":"2. Královská 2; 5–7","chapter":"2KI.6","art":"elisha-map.webp","stories":["elisa","malomocni","sekera"],"atlas":["elisa"],"related":["prorok","sekera"]},{"id":"daniel","category":"people","name":"Daniel","aliases":"Daniel v Babylonu","short":"Daniel žil v babylonském zajetí a sloužil u královského dvora.","detail":"Zůstal věrný Bohu i tehdy, když mu za modlitbu hrozilo nebezpečí. Příběh o lví jámě je v šesté kapitole jeho knihy.","ref":"Daniel 1; 6","chapter":"DAN.6","art":"daniel-chapter-3.webp","stories":["daniel"],"atlas":["daniel"],"related":["lev","babylon","modlitba"]},{"id":"pavel","category":"people","name":"Pavel","aliases":"Saul z Tarsu apoštol","short":"Pavel byl apoštol, který cestoval a vyprávěl lidem o Ježíši.","detail":"Skutky 9 popisují jeho obrácení. Na cestě do Říma zažil silnou bouři a ztroskotání; mnoho jeho dopisů je součástí Nového zákona.","ref":"Skutky 9; 27–28","chapter":"ACT.27","art":"pavel-chapter-2.webp","stories":["pavel","eutychos"],"atlas":["pavel"],"related":["apostol","lod"]},{"id":"eden","category":"places","name":"Zahrada Eden","aliases":"ráj Edenská zahrada","short":"Zahrada, do níž Bůh podle Genesis umístil první lidi.","detail":"Bible uvádí řeky spojené s Edenem, ale přesné umístění zahrady neznáme. Nejde o místo, které bychom dnes dokázali bezpečně vyznačit na mapě.","ref":"Genesis 2,8–17","chapter":"GEN.2","art":"eden-chapter-1.webp","stories":["eden","fall"],"atlas":[],"related":["adam","eva","strom-zivota"]},{"id":"haran","category":"places","name":"Cháran","aliases":"Haran Charan","short":"Město v severní Mezopotámii spojené s Abrahamem a Jákobem.","detail":"Abrahamova rodina se zde usadila při putování. O mnoho let později se do této oblasti vydal Jákob k příbuzným své matky.","ref":"Genesis 11,31–12,5; 28,10","chapter":"GEN.28","art":"ladder-map.webp","stories":["abram","ladder","rachel"],"atlas":["genesis","ladder"],"related":["abraham","jakob","mezopotamie"]},{"id":"kanaán","category":"places","name":"Kanaán","aliases":"Kanaan Kanán zaslíbená země","short":"Oblast, do níž se na Boží výzvu vydal Abraham.","detail":"Biblický Kanaán ležel ve východním Středomoří. Jde o starověké zeměpisné označení, nikoli název dnešního státu.","ref":"Genesis 12,5–9","chapter":"GEN.12","art":"map-genesis.webp","stories":["abram","flight","reunion"],"atlas":["genesis","reunion"],"related":["abraham","jakob","haran"]},{"id":"betel","category":"places","name":"Bét-el","aliases":"Betel Bethel Boží dům","short":"Místo, kde Jákob při útěku z domova prožil sen o žebříku.","detail":"Jákob postavil kámen jako památník a nazval místo Bét-el, tedy Boží dům. Genesis 28 vypráví o Božím zaslíbení ochrany.","ref":"Genesis 28,10–22","chapter":"GEN.28","art":"ladder-map.webp","stories":["ladder"],"atlas":["ladder"],"related":["jakob","pamatnik"]},{"id":"jabok","category":"places","name":"Jabok","aliases":"Jabbok Jabbokova řeka","short":"Přítok Jordánu z východní strany, u něhož se odehrál Jákobův noční zápas.","detail":"Jákob převedl rodinu přes řeku a zůstal sám. Příběh spojuje toto místo s jeho novým jménem Izrael.","ref":"Genesis 32,23–33","chapter":"GEN.32","art":"jabbok-map.webp","stories":["jabbok"],"atlas":["jabbok"],"related":["jakob","jordán"]},{"id":"jordán","category":"places","name":"Jordán","aliases":"Jordan řeka","short":"Řeka protékající Galilejským jezerem a ústící do Mrtvého moře.","detail":"V Bibli se objevuje při přechodu Izraelitů do Kanaánu, v příbězích Elíši i při Ježíšově křtu. Různé události se odehrály na různých místech řeky.","ref":"Jozue 3; 2. Královská 5–6; Matouš 3","chapter":"2KI.6","art":"sekera-map.webp","stories":["sekera","malomocni"],"atlas":["sekera","malomocni"],"related":["jabok","kanaán"]},{"id":"mezopotamie","category":"places","name":"Mezopotámie","aliases":"Šineár Sinear meziříčí","short":"Oblast mezi řekami Eufrat a Tigris a v jejich okolí.","detail":"Starověká města zde často využívala cihly z hlíny. Biblický Šineár se spojuje s jižní Mezopotámií; přesné místo Babylonské věže není doložené.","ref":"Genesis 11,1–9","chapter":"GEN.11","art":"babel-chapter-1.webp","stories":["babel","abram"],"atlas":["genesis"],"related":["babylon","cihla","asfalt"]},{"id":"babylon","category":"places","name":"Babylon","aliases":"Bábel Babel Babylón","short":"Starověké město na Eufratu v dnešním Iráku.","detail":"V Bibli se s Bábelem pojí příběh věže a s Babylonem také pozdější doba zajetí a Danielův život. Přesná podoba biblické věže není známá.","ref":"Genesis 11; Daniel 1","chapter":"GEN.11","art":"daniel-babylon-map.webp","stories":["babel","daniel"],"atlas":["daniel"],"related":["mezopotamie","daniel","cihla"]},{"id":"ovce","category":"animals","name":"Ovce","aliases":"jehně beran stádo","short":"Ovce dávaly lidem v biblické době vlnu, mléko a další užitek.","detail":"Stáda vyžadovala pastviny, vodu a péči. Pastýř se proto stal také důležitým biblickým obrazem ochrany a vedení.","ref":"Genesis 29,1–10; Žalm 23","chapter":"GEN.29","art":"rachel-chapter-2.webp","stories":["rachel","family","kain"],"atlas":["rachel"],"related":["pastyr","studna","abel"]},{"id":"koza","category":"animals","name":"Koza","aliases":"kozy kůzle","short":"Kozy patřily mezi běžná domácí zvířata starověkých pastevců.","detail":"Dávaly mléko a srst; z kozí srsti se tkaly také stanové látky. Jákobův příběh zmiňuje kozy při dohodách o stádech.","ref":"Genesis 30,25–43; Exodus 26,7","chapter":"GEN.30","art":"family-chapter-2.webp","stories":["family"],"atlas":["family"],"related":["pastyr","stan","ovce"]},{"id":"velbloud","category":"animals","name":"Velbloud","aliases":"velbloudi","short":"Zvíře schopné přepravovat náklad i cestovat v suchém prostředí.","detail":"V Genesis 24 přichází Abrahamův služebník s velbloudy ke studni. Rebeka jim nabídne vodu, což v příběhu představuje náročnou službu a pohostinnost.","ref":"Genesis 24,10–20","chapter":"GEN.24","art":"abram-chapter-2.webp","stories":["abram","ladder"],"atlas":["genesis"],"related":["rebeka","studna","putovani"]},{"id":"holubice","category":"animals","name":"Holubice","aliases":"holub holoubek","short":"Pták, kterého Noe vypustil z archy, aby zjistil, zda voda ustoupila.","detail":"Při druhém návratu přinesla holubice čerstvý olivový list. Noe tak poznal, že voda opadla ze země.","ref":"Genesis 8,8–12","chapter":"GEN.8","art":"noe-chapter-4.webp","stories":["noe"],"atlas":[],"related":["oliva","archa","noe"]},{"id":"lev","category":"animals","name":"Lev","aliases":"lvi lvice","short":"Velká šelma, která se v Bibli objevuje v příbězích i přirovnáních.","detail":"Daniel byl podle vyprávění vhozen do lví jámy, ale Bůh jej ochránil. Lev může v biblických obrazech představovat sílu i nebezpečí.","ref":"Daniel 6; Soudců 14","chapter":"DAN.6","art":"daniel-chapter-3.webp","stories":["daniel"],"atlas":["daniel"],"related":["daniel","modlitba"]},{"id":"had","category":"animals","name":"Had","aliases":"hadi","short":"Had je jedním ze zvířat zmíněných v příběhu zahrady Eden.","detail":"Genesis 3 popisuje hada jako lstivého a spojuje jej s pokušením prvních lidí. V dalších biblických textech se had objevuje i v jiných souvislostech.","ref":"Genesis 3,1–15","chapter":"GEN.3","art":"eden-chapter-1.webp","stories":["fall"],"atlas":[],"related":["eden","adam","eva"]},{"id":"oliva","category":"plants","name":"Olivovník","aliases":"oliva olivový olej","short":"Strom typický pro krajiny kolem Středozemního moře.","detail":"Z oliv se lisoval olej používaný k jídlu i svícení. Olivový list, který přinesla holubice, byl pro Noeho znamením ustupující vody.","ref":"Genesis 8,11; Exodus 27,20","chapter":"GEN.8","art":"noe-chapter-4.webp","stories":["noe"],"atlas":[],"related":["holubice","olej","lampa"]},{"id":"obilí","category":"plants","name":"Obilí","aliases":"obili pšenice ječmen zrno","short":"Obilí, například pšenice a ječmen, bylo základním zdrojem potravy.","detail":"Zrno se sklízelo, mlátilo a mlelo na mouku. V Genesis 30 se při příběhu Jákobovy rodiny připomíná doba pšeničné žně.","ref":"Genesis 30,14; Rút 2","chapter":"GEN.30","art":"family-chapter-2.webp","stories":["family"],"atlas":["family"],"related":["chleb","pastyr"]},{"id":"strom-zivota","category":"plants","name":"Strom života","aliases":"strom života Eden","short":"Strom zmíněný v zahradě Eden a později v knize Zjevení.","detail":"Jeho botanický druh Bible neurčuje. Vyprávění v Genesis a obraz ve Zjevení jej spojují s životem, který dává Bůh.","ref":"Genesis 2,9; 3,22–24; Zjevení 22,2","chapter":"GEN.2","art":"eden-chapter-1.webp","stories":["eden","fall"],"atlas":[],"related":["eden","stvoreni"]},{"id":"figovnik","category":"plants","name":"Fíkovník","aliases":"fík fíky figovník","short":"Ovocný strom, který se pěstoval v biblických zemích.","detail":"Genesis zmiňuje fíkové listy v příběhu Adama a Evy. Fíkovník se objevuje také v Ježíšových podobenstvích a dalších biblických obrazech.","ref":"Genesis 3,7; Lukáš 13,6–9","chapter":"GEN.3","art":"eden-chapter-1.webp","stories":["fall"],"atlas":[],"related":["eden","strom-zivota"]},{"id":"archa","category":"objects","name":"Noemova archa","aliases":"loď koráb","short":"Velká plovoucí stavba, kterou Noe podle Božího pokynu připravil před potopou.","detail":"Genesis uvádí její rozměry v loktech, členění na oddíly a použití smoly k utěsnění. Její přesná historická podoba není známa.","ref":"Genesis 6,14–22","chapter":"GEN.6","art":"noe-chapter-2.webp","stories":["noe"],"atlas":[],"related":["noe","asfalt","lod"]},{"id":"cihla","category":"objects","name":"Pálená cihla","aliases":"cihly zdivo","short":"Hlína vytvarovaná do bloku a vypálená, aby ztvrdla.","detail":"Genesis 11,3 říká, že stavitelé Bábelu používali cihly místo kamenů a asfalt místo malty. Cihly byly v Mezopotámii významným stavebním materiálem.","ref":"Genesis 11,3–4","chapter":"GEN.11","art":"babel-workshop.webp","stories":["babel"],"atlas":[],"related":["asfalt","babylon","mezopotamie"]},{"id":"asfalt","category":"objects","name":"Asfalt a bitumen","aliases":"smola přírodní asfalt živice","short":"Přírodní tmavá, voděodolná látka používaná mimo jiné ve starověkém stavitelství.","detail":"V příběhu Bábelu slouží asfalt místo malty. U Noemovy archy Bible zmiňuje utěsnění smolou; přesné složení použité látky text neupřesňuje.","ref":"Genesis 6,14; 11,3","chapter":"GEN.11","art":"babel-workshop.webp","stories":["babel","noe"],"atlas":[],"related":["cihla","archa"]},{"id":"studna","category":"objects","name":"Studna","aliases":"studně pramen napajedlo","short":"Místo, odkud lidé získávali vodu pro rodinu i stáda.","detail":"Studny mohly být společným místem setkávání. Jákob potkal Ráchel u studny, jejíž otvor byl zakryt velkým kamenem.","ref":"Genesis 24; 29,1–10","chapter":"GEN.29","art":"rachel-chapter-2.webp","stories":["rachel"],"atlas":["rachel"],"related":["rachel","rebeka","pastyr"]},{"id":"pamatnik","category":"objects","name":"Pamětní kámen","aliases":"kamenný sloup památník","short":"Kámen vztyčený jako připomínka důležité události nebo dohody.","detail":"Po snu v Bét-elu Jákob vztyčil kámen, který měl pod hlavou, a polil jej olejem. Později vztyčil kámen také při dohodě s Lábanem.","ref":"Genesis 28,18–22; 31,44–52","chapter":"GEN.28","art":"ladder-map.webp","stories":["ladder","flight"],"atlas":["ladder"],"related":["betel","olej","smlouva"]},{"id":"lampa","category":"objects","name":"Olejová lampa","aliases":"kahánek svítilna","short":"Malá nádoba s olejem a knotem, který hořením vydával světlo.","detail":"Olejové lampy byly běžným způsobem osvětlení. Ježíš používá lampu také jako obraz světla, které se nemá schovávat.","ref":"Matouš 5,14–16; 25,1–13","chapter":"MAT.5","art":null,"stories":[],"atlas":[],"related":["olej","oliva"]},{"id":"sekera","category":"objects","name":"Sekera","aliases":"železná sekera nástroj","short":"Nástroj s ostřím používaný při práci se dřevem.","detail":"V příběhu Elíšových žáků spadla vypůjčená železná část sekery do vody. Elíša mu pomohl získat ji zpět.","ref":"2. Královská 6,1–7","chapter":"2KI.6","art":"sekera-chapter-1.webp","stories":["sekera"],"atlas":["sekera"],"related":["elisa","jordán"]},{"id":"lod","category":"objects","name":"Loď","aliases":"plachetnice plavba kotva","short":"Plavidlo určené k přepravě lidí a nákladu po vodě.","detail":"Skutky 27 popisují Pavlovu plavbu, bouři, odlehčování lodi a ztroskotání. Starověké námořní cesty ovlivňovalo počasí a roční doba.","ref":"Skutky 27","chapter":"ACT.27","art":"pavel-chapter-2.webp","stories":["pavel"],"atlas":["pavel"],"related":["pavel","archa"]},{"id":"pastyr","category":"life","name":"Pastýřství","aliases":"pastýř ovčák stádo","short":"Péče o stáda, jejich ochrana a hledání vody a pastvy.","detail":"Pastýři často putovali mezi pastvinami. Museli stáda hlídat i v noci; Jákob v Genesis 31 připomíná námahu této práce.","ref":"Genesis 29–31; Žalm 23","chapter":"GEN.31","art":"family-chapter-2.webp","stories":["family","rachel","kain"],"atlas":["family"],"related":["ovce","koza","studna"]},{"id":"stan","category":"life","name":"Život ve stanech","aliases":"stan tábor nomádi","short":"Přenosné příbytky umožňovaly pastevcům měnit místo pobytu.","detail":"Abraham a další patriarchové si rozkládali stany při putování. Látka mohla být vyrobena ze zvířecí srsti; stan bylo možné znovu sbalit.","ref":"Genesis 12,8; 18,1–8","chapter":"GEN.18","art":"abram-chapter-3.webp","stories":["abram","flight"],"atlas":["genesis"],"related":["koza","putovani","pastyr"]},{"id":"putovani","category":"life","name":"Putování a cestování","aliases":"cesta karavana","short":"Cesty ve starověku vyžadovaly zásoby vody, potravy a bezpečné místo k odpočinku.","detail":"Rodiny mohly cestovat se stády i nákladem. Bible obvykle nepopisuje každý den cesty, proto mapy ukazují jen známá nebo přibližná místa.","ref":"Genesis 12,1–9; 28,10–22","chapter":"GEN.28","art":"ladder-map.webp","stories":["abram","ladder","flight"],"atlas":["genesis","ladder"],"related":["velbloud","stan","haran"]},{"id":"chleb","category":"life","name":"Pečení chleba","aliases":"chléb mouka placka","short":"Chléb patřil k základním potravinám a vyráběl se z mouky a vody.","detail":"V Genesis 18 Abraham požádal Sáru, aby připravila placky pro hosty. Chléb se v Bibli stává také obrazem každodenního zaopatření.","ref":"Genesis 18,6; Matouš 6,11","chapter":"GEN.18","art":"abram-chapter-3.webp","stories":["abram"],"atlas":[],"related":["obilí","pohostinnost"]},{"id":"pohostinnost","category":"life","name":"Pohostinnost","aliases":"host hostina přijetí","short":"Přijetí hosta a nabídnutí jídla, vody nebo místa k odpočinku.","detail":"V suché krajině byla voda a odpočinek pro cestující důležitá pomoc. Abraham přijímá hosty v Genesis 18; Rebeka nabídla vodu i velbloudům.","ref":"Genesis 18,1–8; 24,17–20","chapter":"GEN.18","art":"rachel-chapter-2.webp","stories":["abram","rachel"],"atlas":[],"related":["rebeka","studna","chleb"]},{"id":"olej","category":"life","name":"Olivový olej","aliases":"olej lisování pomazání","short":"Olej lisovaný z plodů olivovníku měl mnoho využití.","detail":"Používal se v kuchyni, ke svícení a při některých obřadech. Jákob jím polil pamětní kámen v Bét-elu.","ref":"Genesis 28,18; Exodus 27,20","chapter":"GEN.28","art":"ladder-map.webp","stories":["ladder"],"atlas":["ladder"],"related":["oliva","lampa","pamatnik"]},{"id":"stvoreni","category":"concepts","name":"Stvoření","aliases":"stvoření světa počátek","short":"Biblické vyprávění o Bohu jako Stvořiteli světa a života.","detail":"Genesis 1–2 popisuje stvoření, důstojnost člověka a sedmý den odpočinku. Příběh vede k vděčnosti a péči o stvořený svět.","ref":"Genesis 1–2","chapter":"GEN.1","art":"creation-chapter-1.webp","stories":["creation","eden"],"atlas":[],"related":["adam","eva","eden","sobota"]},{"id":"sobota","category":"concepts","name":"Sobota","aliases":"sabat šabat sedmý den","short":"Sedmý den týdne, který Bible spojuje s Božím odpočinkem a požehnáním.","detail":"Genesis 2 vypráví, že Bůh sedmý den požehnal a posvětil. V Desateru je sobota dnem odpočinku, který zahrnuje i další členy domácnosti a zvířata.","ref":"Genesis 2,1–3; Exodus 20,8–11","chapter":"GEN.2","art":"creation-chapter-4.webp","stories":["creation"],"atlas":[],"related":["stvoreni"]},{"id":"smlouva","category":"concepts","name":"Smlouva","aliases":"zaslíbení dohoda","short":"V biblickém kontextu závazný vztah nebo dohoda.","detail":"Bůh uzavírá smlouvu s Noemem po potopě a dává zaslíbení Abrahamovi. Bible často zdůrazňuje Boží věrnost svým slibům.","ref":"Genesis 9,8–17; 17,1–8","chapter":"GEN.9","art":"noe-chapter-4.webp","stories":["noe","abram"],"atlas":[],"related":["duha","noe","abraham"]},{"id":"duha","category":"concepts","name":"Duha – znamení smlouvy","aliases":"duha znamení","short":"Duha je v příběhu po potopě znamením Boží smlouvy s živými tvory.","detail":"Genesis 9 ji spojuje se zaslíbením, že potopa už nebude znovu ničící všechno živé. Duha připomíná Boží věrnost.","ref":"Genesis 9,8–17","chapter":"GEN.9","art":"noe-chapter-4.webp","stories":["noe"],"atlas":[],"related":["smlouva","archa"]},{"id":"obet","category":"concepts","name":"Oběť a oltář","aliases":"oběti oltáře","short":"V Bibli oběť vyjadřuje například vděčnost, uctívání nebo prosbu o odpuštění.","detail":"Kain a Ábel přinesli oběti; Noe po potopě postavil oltář. Konkrétní význam oběti závisí na příběhu a biblickém textu.","ref":"Genesis 4,3–5; 8,20–22","chapter":"GEN.8","art":"noe-chapter-4.webp","stories":["noe","kain","abram"],"atlas":[],"related":["abel","kain","noe"]},{"id":"prvorozenstvi","category":"concepts","name":"Prvorozenství","aliases":"prvorozený prvorozenec dědictví","short":"Zvláštní postavení prvorozeného dítěte, v biblickém příběhu obvykle syna.","detail":"Ezau prodal své prvorozenství Jákobovi za jídlo. Prvorozenství a otcovo požehnání jsou související, ale ne totožné věci.","ref":"Genesis 25,29–34; 27","chapter":"GEN.25","art":"reunion-map.webp","stories":["ladder","reunion"],"atlas":["reunion"],"related":["ezau","jakob","izak"]},{"id":"odpusteni","category":"concepts","name":"Odpuštění","aliases":"smíření odpustit","short":"Rozhodnutí nezůstávat u pomsty a křivdy, ale hledat pokoj.","detail":"Setkání Jákoba a Ezaua ukazuje možnost smíření po dlouhém konfliktu. Odpuštění neznamená, že špatný čin byl v pořádku.","ref":"Genesis 33,1–11; Matouš 18,21–35","chapter":"GEN.33","art":"reunion-map.webp","stories":["reunion"],"atlas":["reunion"],"related":["jakob","ezau"]},{"id":"prorok","category":"concepts","name":"Prorok","aliases":"proroci proroctví","short":"Člověk povolaný předávat Boží poselství.","detail":"Proroci nepředpovídali jen budoucnost. Připomínali také věrnost Bohu, spravedlnost a péči o slabé. Elíša a Daniel patří k biblickým prorockým postavám.","ref":"2. Královská 2; Daniel 2","chapter":"2KI.2","art":"elisha-map.webp","stories":["elisa","daniel"],"atlas":[],"related":["elisa","daniel"]},{"id":"modlitba","category":"concepts","name":"Modlitba","aliases":"modlit se","short":"Rozhovor s Bohem: prosba, díky, chvála i sdílení starostí.","detail":"Daniel pokračoval v pravidelné modlitbě i přes zákaz. Ježíš učil své následovníky modlit se upřímně a důvěřovat Bohu.","ref":"Daniel 6,11; Matouš 6,5–13","chapter":"DAN.6","art":"daniel-chapter-2.webp","stories":["daniel"],"atlas":[],"related":["daniel"]},{"id":"apostol","category":"concepts","name":"Apoštol","aliases":"apoštolové vyslaný","short":"Vyslaný posel; v Novém zákoně označení Ježíšových vyslaných svědků.","detail":"Pavel je v novozákonních dopisech nazýván apoštolem. Apoštolové šířili zprávu o Ježíši a pomáhali zakládat a vést křesťanská společenství.","ref":"Matouš 10,1–4; Římanům 1,1","chapter":"ROM.1","art":"pavel-chapter-1.webp","stories":["pavel","eutychos"],"atlas":[],"related":["pavel"]}];


const encFamilyProfiles = [
 ['set','Set','Šét', 'Po Ábelově smrti se Adamovi a Evě narodil Set.', 'Genesis sleduje Setovu rodinu přes Enoše, Enocha a další potomky až k Noemovi.', 'Genesis 4,25–26; 5,1–32','GEN.4.25',['adam','eva','abel','noe'],['adamovi-potomci']],
 ['hagar','Hagar','Agar', 'Izmaelova matka, původem z Egypta.', 'Hagar sloužila v Sářině domácnosti a v těžké chvíli odešla do pouště. Když s Izmaelem později zůstali bez vody, Bůh uslyšel chlapcův pláč a Hagar uviděla studnu.', 'Genesis 16; 21,14–21','GEN.16',['izmael','sara','abraham'],[]],
 ['izmael','Izmael','Išmael', 'Syn Abrahama a Hagar.', 'Jeho jméno připomíná, že Bůh slyší. Genesis 25 uvádí dvanáct jeho synů. Spolu s Izákem pohřbil Abrahama.', 'Genesis 16,11; 25,9–18','GEN.25.9',['hagar','abraham','izak'],[]],
 ['ketura','Ketura','Ketúra', 'Manželka Abrahama a matka jeho šesti synů.', 'Jedním z jejích synů byl Midián. Genesis 25 jmenuje i některé Ketuřiny vnuky.', 'Genesis 25,1–4','GEN.25.1',['abraham','izmael','izak'],[]],
 ['dina','Dína','Dina', 'Dcera Ley a Jákoba.', 'Genesis zaznamenává její narození po narození šesti Leiných synů. Ve výčtu těch, kdo s Jákobem odešli do Egypta, je Dína uvedena spolu s bratry.', 'Genesis 30,21; 46,15','GEN.30.21',['lea','jakob'],[]],
 ['bilha','Bilha','Bilha Ráchel', 'Ráchelina služebnice a matka Dana a Neftalího.', 'Když Bible vypočítává Jákobovy syny podle matek, Dana a Neftalího řadí k Bilze.', 'Genesis 30,3–8; 35,25','GEN.30.3',['rachel','jakob','zilpa'],['family']],
 ['zilpa','Zilpa','Zilpa Léa', 'Leina služebnice a matka Gáda a Ašera.', 'Gád a Ašer se později stali předky dvou izraelských kmenů. Jejich maminka se jmenovala Zilpa.', 'Genesis 30,9–13; 35,26','GEN.30.9',['lea','jakob','bilha'],['family']],
 ['josef','Josef, Jákobův syn','Josef Egypt Ráchel', 'Syn Jákoba a Ráchel, který se stal správcem v Egyptě.', 'Po letech odloučení se Josef v Egyptě znovu setkal se svými bratry. Se svou ženou Asenat měl dva syny, Manasesa a Efraima.', 'Genesis 41,45–52; 45,1–15','GEN.41.45',['jakob','rachel','asenat'],[]],
 ['asenat','Asenat','Asenath', 'Josefova žena a matka Manasesa a Efraima.', 'Asenat pocházela z Egypta. Její dva synové se narodili před lety hladu a Jákob jim později požehnal.', 'Genesis 41,45–52; 48,8–20','GEN.41.45',['josef','jakob'],[]],
 ['rut','Rút','Rut Moábka', 'Moábka, která doprovodila Noemi do Betléma.', 'Rút sbírala klasy na poli, aby měly s Noemi jídlo. Z Boáze, majitele pole, se stal její manžel. Jejich syn Obéd byl dědečkem krále Davida.', 'Rút 1,16–22; 2,1–12; 4,13–22','RUT.4.13',['noemi','boaz','david'],[],['rut']],
 ['noemi','Noemi','Naomi', 'Rútina tchyně, která se vrátila z Moábu do Betléma.', 'Noemi přišla o manžela i oba syny. Rút s ní zůstala. Později Noemi pomáhala pečovat o Rútina syna Obéda.', 'Rút 1; 4,13–17','RUT.1',['rut','boaz'],[],['rut']],
 ['boaz','Boáz','Bóaz Boas', 'Muž z Betléma, který se oženil s Rút.', 'Boáz umožnil Rút bezpečně sbírat klasy na svém poli. Později se s ní oženil a stal se otcem Obéda.', 'Rút 2; 4,9–22','RUT.2',['rut','noemi','david'],[],['rut']],
 ['mojzis','Mojžíš','Moses', 'Bratr Árona a Miriam, kterého Bůh povolal vyvést Izrael z Egypta.', 'Jeho rodiče se jmenovali Amram a Jochebed. Mojžíš se v Midjánu oženil se Siporou. Spolu měli Geršoma a Eliezera.', 'Exodus 2–3; 18,1–4; Numeri 26,59','EXO.18.1',['aron','miriam','sipora'],[],['exodus']],
 ['aron','Áron','Aaron', 'Mojžíšův bratr a první izraelský velekněz.', 'Když Mojžíš mluvil s faraonem, Áron mu pomáhal. Jeho manželka byla Elišeba a v jejich rodině vyrůstali Nádab, Abihu, Eleazar a Itamar.', 'Exodus 4,14–16; 6,23; 28,1','EXO.6.23',['mojzis','miriam'],[],['exodus','leviticus']],
 ['miriam','Miriam','Mirjam', 'Sestra Mojžíše a Árona a prorokyně.', 'Po přechodu moře vedla Miriam ženy ve zpěvu a chvále Bohu. Numeri ji jmenuje mezi dětmi Amrama a Jochebed.', 'Exodus 15,20–21; Numeri 26,59','EXO.15.20',['mojzis','aron','sipora'],[],['exodus']],
 ['sipora','Sipora','Sipóra Zippora', 'Jetrova dcera a Mojžíšova žena.', 'Sipora se s Mojžíšem setkala v Midjánu. Exodus jmenuje jejich dva syny, Geršoma a Eliezera.', 'Exodus 2,15–22; 18,1–4','EXO.18.1',['mojzis','miriam'],[]],
 ['david','David','Jišaj král Izrael', 'Pastýř z Betléma, který se stal králem Izraele.', 'David byl Jišajův syn a Obédův vnuk. Během vlády v Hebronu i Jeruzalémě měl početnou rodinu. Jeho synové Šalomoun a Nátan se objevují ve dvou rodokmenech v evangeliích.', 'Rút 4,17–22; 1. Paralipomenon 3,1–9','1CH.3',['rut','boaz','batseba','salomoun'],['mefiboset'],['second-samuel']],
 ['batseba','Batšeba','Bat-šeba Batšua', 'Matka Šalomouna a dalších tří Davidových synů.', 'Seznam v 1. Paralipomenon 3 uvádí Šamuu, Šobaba, Nátana a Šalomouna. V Matoušově rodokmenu ji evangelista připomíná jako Uriášovu ženu.', '2. Samuelova 12,24; 1. Paralipomenon 3,5; Matouš 1,6','1CH.3.5',['david','salomoun'],[]],
 ['salomoun','Šalomoun','Solomon', 'Syn Davida a Batšeby, který po Davidovi vládl Izraeli.', 'Když ho Bůh vybídl, aby si něco přál, Šalomoun poprosil o moudrost pro rozhodování. Jeho jméno je v Matoušově rodokmenu hned za Davidem.', '1. Královská 3,5–14; Matouš 1,6–7','1KI.3.5',['david','batseba'],[],['first-kings']],
 ['josef-marie','Josef, Mariin manžel','Josef Nazaret tesař', 'Mariin manžel, který se staral o Ježíše.', 'Matouš píše, že se Ježíš narodil z Marie. Když byli v nebezpečí, Josef podle Božího upozornění odvedl svou rodinu do Egypta.', 'Matouš 1,16–25; 2,13–15','MAT.1.16',['marie','jezis'],[]],
 ['marie','Marie, Ježíšova matka','Maria Panna Marie', 'Ježíšova matka a Josefova manželka.', 'Anděl Gabriel Marii oznámil, že se jí narodí Ježíš. Marie přijala Boží pozvání a později se o svou radost podělila s Alžbětou.', 'Lukáš 1,26–56; Matouš 1,16','LUK.1.26',['josef-marie','jezis'],[]],
 ['jezis','Ježíš Kristus','Ježíš Mesiáš', 'Boží Syn a slíbený Mesiáš.', 'Matouš otevírá evangelium Ježíšovým rodokmenem a spojuje jeho příběh s Abrahamem i Davidem. Jméno Ježíš odkazuje na jeho poslání zachránit svůj lid z hříchů.', 'Matouš 1,1–25','MAT.1',['marie','josef-marie','david','abraham'],[]]
];

for(const [id,name,aliases,short,detail,ref,chapter,related,stories,atlas=[]] of encFamilyProfiles){
 encyclopediaEntries.push({id,category:'people',name,aliases,short,detail,ref,chapter,related,stories,atlas,art:null});
}

const encBookNames = {
 "GEN": "Genesis",
 "EXO": "Exodus",
 "LEV": "Leviticus",
 "NUM": "Numeri",
 "DEU": "Deuteronomium",
 "JOS": "Jozue",
 "JDG": "Soudců",
 "1SA": "1. Samuelova",
 "2SA": "2. Samuelova",
 "1KI": "1. Královská",
 "1CH": "1. Paralipomenon",
 "2CH": "2. Paralipomenon",
 "JOB": "Jób",
 "PSA": "Žalm",
 "PRO": "Přísloví",
 "ECC": "Kazatel",
 "SNG": "Píseň písní",
 "ISA": "Izajáš",
 "JER": "Jeremjáš",
 "EZK": "Ezechiel",
 "DAN": "Daniel",
 "JOL": "Joel",
 "JON": "Jonáš",
 "ZEC": "Zacharjáš",
 "MAT": "Matouš",
 "MRK": "Marek",
 "LUK": "Lukáš",
 "JHN": "Jan",
 "ACT": "Skutky apoštolů",
 "REV": "Zjevení",
 "RUT": "Rút",
 "2KI": "2. Královská",
 "NEH": "Nehemjáš",
 "LAM": "Pláč",
 "HOS": "Ozeáš",
 "MIC": "Micheáš",
 "ROM": "Římanům",
 "HEB": "Židům",
};

const encIllustratedCatalogues = {
 animals: {slug:'animal',all:'Všechna zvířata',counter:'zvířecích hesel',example:'Např. lev, hrdlička, kobylka…',group:'',order:'bible'},
 plants: {slug:'plant',all:'Všechny rostliny',counter:'rostlinných hesel',example:'Např. fíkovník, cedr, máta…',group:'',order:'bible'},
 people: {slug:'person',all:'Všechny postavy',counter:'hesel o postavách',example:'Např. Jákob, Dína, Asenat…',groupLabel:'Období',bibleOrderLabel:'Od Genesis',group:'',order:'bible'}
};

function encVerseLabel(reference){
 const [book,chapter,verse]=reference.split('.');
 return `${encBookNames[book]} ${chapter},${verse}`;
}

function encRegisterIllustrated(category,groups,profiles,connections){
 const catalogue=encIllustratedCatalogues[category];
 catalogue.groups=groups;
 for(const [biblicalOrder,[id,name,illustratedGroup,icon,aliases,references,short,detail]] of profiles.entries()){
  const existing=encyclopediaEntries.find(entry=>entry.id===id);
  const links=connections[id];
  const chapter=references[0];
  const profile={
   id,name,category,illustratedGroup,icon,biblicalOrder,short,detail,chapter,
   ref:encVerseLabel(chapter),aliases:[aliases,existing?.aliases].filter(Boolean).join(' '),
   sources:references.map(reference=>[encVerseLabel(reference),reference]),
   art:`encyclopedia-${category}/${encNorm(id)}.webp`,atlas:[...new Set([...(existing?.atlas??[]),...(links?.atlas??[])])],
   related:[...new Set([...(existing?.related??[]),...(links?.related??[])])],
   stories:[...new Set([...(existing?.stories??[]),...(links?.stories??[])])]
  };
  if(existing) Object.assign(existing,profile);
  else encyclopediaEntries.push(profile);
 }
}

let encCategory='all',encSearch='';
function encNorm(s){return String(s).toLocaleLowerCase('cs').normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function encCategoryInfo(id){return encyclopediaCategories.find(c=>c[0]===id)||['all','📚','Všechna hesla'];}
function encFiltered(query){
 const normalized=encNorm(query).trim().replace(/\s+/g,' ');
 const words=normalized.split(' ').filter(Boolean);
 const matches=encyclopediaEntries.map(entry=>{
  const name=encNorm(entry.name);
  const title=name+' '+encNorm(entry.aliases);
  const sourceNames=entry.sources?.map(([label])=>label).join(' ')||entry.ref;
  const text=title+' '+encNorm(entry.short+' '+entry.detail+' '+sourceNames);
  const rank=!normalized?0:name===normalized?4:name.startsWith(normalized)?3:words.every(word=>title.includes(word))?2:1;
  return {entry,rank,found:words.every(word=>text.includes(word))};
 });
 return matches.filter(match=>match.found).sort((a,b)=>b.rank-a.rank||a.entry.name.localeCompare(b.entry.name,'cs')).map(match=>match.entry);
}
// Reuse the same small portrait in every character link rather than inventing additional artwork.
function encPersonThumb(e,age){const art=e?.portraitSource?.ageVariants?.[age]||e?.art;return e?.category==='people'&&e.art?.startsWith('encyclopedia-people/')&&art?'<img class="enc-person-thumb" src="assets/'+escapeHtml(art)+'" alt="" loading="lazy" decoding="async">':'';}
function encImage(e){return e.art?'<img src="assets/'+escapeHtml(e.art)+'" alt="" loading="lazy" decoding="async">':'<span class="enc-placeholder" aria-hidden="true">'+(e.icon||encCategoryInfo(e.category)[1])+'</span>';}
function encCard(e){
 const catalogue=encIllustratedCatalogues[e.category];
 const label=encIllustratedCatalogues[encCategory]?e.ref:encCategoryInfo(e.category)[2];
 return `<button type="button" class="enc-card${e.illustratedGroup?' enc-card-'+catalogue.slug:''}" data-page="encyclopedia-entry" data-id="${escapeHtml(e.id)}">
  <span class="enc-card-image">${encImage(e)}</span>
  <span class="enc-card-body"><small>${escapeHtml(label)}</small><strong>${escapeHtml(e.name)}</strong><span>${escapeHtml(e.short)}</span></span>
  <b aria-hidden="true">→</b></button>`;
}
function encRenderResults(){
 const matches=encFiltered(encSearch);
 const counts=new Map();
 for(const entry of matches) counts.set(entry.category,(counts.get(entry.category)||0)+1);
 const catalogue=encIllustratedCatalogues[encCategory];
 const searching=!!encSearch.trim();
 const items=encCategory==='all'?matches:matches.filter(entry=>
  entry.category===encCategory&&(!catalogue?.group||(entry.illustratedGroup??'ostatni')===catalogue.group));
 for(const options of app.querySelectorAll('[data-enc-catalogue-category]')){
  options.hidden=options.dataset.encCatalogueCategory!==encCategory;
  options.querySelector('[data-enc-catalogue-order]').hidden=searching;
 }
 app.querySelector('#enc-search').placeholder=catalogue?.example??'Např. Jákob, studna, smlouva…';
 if(catalogue&&!searching&&catalogue.order==='bible'){
  const last=Number.MAX_SAFE_INTEGER;
  items.sort((a,b)=>(a.biblicalOrder??last)-(b.biblicalOrder??last));
 }
 const total=catalogue?encyclopediaEntries.filter(entry=>entry.category===encCategory).length:encyclopediaEntries.length;
 app.querySelector('#enc-result-count').textContent=`${items.length} z ${total} ${catalogue?.counter??'hesel'}`;
 app.querySelector('#enc-results').innerHTML=items.length?items.map(encCard).join(''):'<p class="empty-card">Nic jsme nenašli. Zkus jiné slovo nebo všechny kategorie.</p>';
 app.querySelector('#enc-clear').disabled=!encSearch;
 app.querySelectorAll('[data-enc-category]').forEach(button=>{
  const id=button.dataset.encCategory;
  button.setAttribute('aria-pressed',String(id===encCategory));
  button.querySelector('small').textContent=id==='all'?matches.length:counts.get(id)||0;
 });
}
function encCatalogueOptions(category,catalogue){
 const {slug,all,group,groupLabel='Skupina',bibleOrderLabel='Podle Bible',order,groups}=catalogue;
 return `<div class="enc-catalogue-options" data-enc-catalogue-category="${category}" hidden>
  <label for="enc-${slug}-group">${groupLabel}
   <select id="enc-${slug}-group"><option value="">${all}</option>${groups.map(([id,label])=>
    `<option value="${id}"${group===id?' selected':''}>${escapeHtml(label)}</option>`).join('')}</select>
  </label>
  <label for="enc-${slug}-order" data-enc-catalogue-order>Seřadit
   <select id="enc-${slug}-order"><option value="bible">${bibleOrderLabel}</option><option value="name"${order==='name'?' selected':''}>Abecedně</option></select>
  </label>
 </div>`;
}
function renderEncyclopedia(){
 const categories=[['all','📚','Vše'],...encyclopediaCategories];
 app.innerHTML=`
 <section class="enc-hero"><span class="eyebrow">OBJEVUJ BIBLICKÝ SVĚT</span><h1>📚 Biblická encyklopedie</h1>
  <p>Postavy, místa, rodokmeny, zvířata, rostliny a zajímavosti z biblických příběhů.</p><span class="enc-total">${encyclopediaEntries.length} hesel · ${encyclopediaCategories.length} oblastí</span></section>
 <div class="enc-search"><label for="enc-search">Hledat v encyklopedii</label>
  <div class="enc-search-controls"><input id="enc-search" type="search" autocomplete="off" placeholder="Např. Jákob, studna, smlouva…" value="${escapeHtml(encSearch)}">
  <button type="button" class="btn alt" id="enc-clear" aria-label="Vymazat hledání">Vymazat</button></div></div>
 <div class="enc-categories" aria-label="Kategorie encyklopedie">${categories.map(([id,icon,label])=>
  `<button type="button" data-enc-category="${id}" aria-pressed="false"><span aria-hidden="true">${icon}</span><strong>${escapeHtml(label)}</strong><small></small></button>`).join('')}</div>
 ${Object.entries(encIllustratedCatalogues).map(([category,catalogue])=>encCatalogueOptions(category,catalogue)).join('')}
 <p class="enc-count" id="enc-result-count" role="status"></p><div class="enc-grid" id="enc-results"></div>`;
 const search=app.querySelector('#enc-search');
 search.addEventListener('input',()=>{encSearch=search.value;encRenderResults();});
 app.querySelector('#enc-clear').addEventListener('click',()=>{
  encSearch=search.value='';
  search.focus();
  encRenderResults();
 });
 for(const catalogue of Object.values(encIllustratedCatalogues)){
  app.querySelector(`#enc-${catalogue.slug}-group`).addEventListener('change',event=>{
   catalogue.group=event.target.value;
   encRenderResults();
  });
  app.querySelector(`#enc-${catalogue.slug}-order`).addEventListener('change',event=>{
   catalogue.order=event.target.value;
   encRenderResults();
  });
 }
 app.querySelectorAll('[data-enc-category]').forEach(button=>button.addEventListener('click',()=>{
  encCategory=button.dataset.encCategory;
  encRenderResults();
 }));
 encRenderResults();
}
function encBibleUrl(reference){return 'https://www.bible.com/cs/bible/15/'+reference+'.B21';}
document.addEventListener('click',event=>{const a=event.target.closest?.('a[href*="bible.com/"]');if(a&&navigator.onLine===false){event.preventDefault();alert('Otevření Bible21 vyžaduje připojení k internetu.');}});
function encReadBlock(title,copy){return '<section class="detail-box readable-block enc-read"><div class="readable-head"><h2>'+escapeHtml(title)+'</h2>'+readerButton()+'</div><div class="readable-content"><p>'+escapeHtml(copy)+'</p></div></section>';}
function encMoreVerseSources(sources=[]){
 const extra=sources.slice(1);
 if(!extra.length)return '';
 return `<section class="detail-box enc-links"><h2>Další zmínky v Bibli21</h2>${extra.map(([label,reference])=>
  `<a class="btn alt" href="${encBibleUrl(reference)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)} ↗</a>`).join('')}</section>`;
}
function renderEncyclopediaEntry(id){
 const e=encyclopediaEntries.find(x=>x.id===id);if(!e){renderEncyclopedia();return;}if(e.tree){renderEncyclopediaTree(e.tree);return;}
 const related=e.related.map(k=>encyclopediaEntries.find(x=>x.id===k)).filter(Boolean);
 const st=e.stories.map(k=>stories.find(s=>s.id===k)).filter(Boolean);
 const maps=e.atlas.length?atlasEntries().filter(m=>e.atlas.includes(m.id)):[];
 const chapterURL=encBibleUrl(e.chapter);
 const catalogue=encIllustratedCatalogues[e.category];
 const artCaption=e.visualNote||(e.illustratedGroup==='obrazy'?'Výtvarné ztvárnění biblického obrazu.':
  e.art&&!e.illustratedGroup?'Ilustrace z biblického příběhu nebo mapy, nikoli vždy samostatný portrét hesla.':'');
 app.innerHTML='<div class="page-head"><button class="back" data-page="encyclopedia">← Zpět do encyklopedie</button></div><article class="enc-entry'+(e.illustratedGroup?' enc-entry-'+catalogue.slug:'')+'"><div class="enc-entry-art">'+encImage(e)+'</div><div class="enc-entry-title"><span class="eyebrow dark">'+escapeHtml(encCategoryInfo(e.category)[2])+'</span><h1>'+escapeHtml(e.name)+'</h1><p>'+escapeHtml(e.ref)+'</p><a class="btn alt" href="'+chapterURL+'" target="_blank" rel="noopener noreferrer">📖 Číst '+(e.sources?'verš v Bibli21':'příslušnou kapitolu Bible21')+'</a>'+(artCaption?'<small>'+artCaption+'</small>':'')+'</div></article>'+encReadBlock('Co to je / kdo to je?',e.short) +encReadBlock('Objev více',e.detail)+(e.lesson?encLearnPanel(e):'')+encMoreVerseSources(e.sources)+(e.historicalSource?'<section class="detail-box enc-links"><h2>Další historické informace</h2><a class="btn alt" href="'+escapeHtml(e.historicalSource[1])+'" target="_blank" rel="noopener noreferrer">'+escapeHtml(e.historicalSource[0])+' ↗</a></section>':'')+encTreeLinks(e.id)+(st.length?'<section class="detail-box enc-links"><h2>📚 Související dobrodružství</h2>'+st.map(s=>'<button class="btn alt" data-page="'+(s.id==='elisa'?'elisha':'story')+'" data-id="'+escapeHtml(s.id)+'">'+escapeHtml(s.name)+' →</button>').join('')+'</section>':'')+(maps.length?'<section class="detail-box enc-links"><h2>🗺️ Podívej se na mapu</h2>'+maps.map(m=>'<button class="btn alt" data-page="atlas-map" data-id="'+escapeHtml(m.id)+'">'+escapeHtml(m.title)+' →</button>').join('')+'</section>':'')+(related.length?'<section class="detail-box"><h2>🔎 Související hesla</h2><div class="enc-related">'+related.map(x=>'<button type="button" data-page="encyclopedia-entry" data-id="'+escapeHtml(x.id)+'">'+(encPersonThumb(x)||encCategoryInfo(x.category)[1]+' ')+escapeHtml(x.name)+' →</button>').join('')+'</div></section>':'');
}
function encStoryPanel(id){
 const entries=encyclopediaEntries.filter(e=>e.stories.includes(id));
 if(!entries.length)return '';
 return '<h2>📚 Biblická encyklopedie</h2><p>Objev postavy, místa a předměty z tohoto příběhu.</p><div class="enc-related">'+entries.map(e=>'<button type="button" data-page="encyclopedia-entry" data-id="'+escapeHtml(e.id)+'">'+(encPersonThumb(e)||encCategoryInfo(e.category)[1]+' ')+escapeHtml(e.name)+' →</button>').join('')+'</div>';
}
