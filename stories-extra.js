'use strict';
// New pilot adventures, grounded in the cited passages. Scenes are literary paraphrase;
// historical context/interpretation is kept separate from the biblical narrative.
const additionalStories=[
 {
  id:'josias',image:'assets/story-josias.svg',topic:'hrdinove',name:'Jošijáš a zapomenutá kniha',emoji:'📜',ref:'2. Královská 22–23; 2. Paralipomenon 34–35',
  text:[
   'Představ si, že ti je osm let. Ráno vstaneš, nasnídáš se a někdo ti oznámí: „Od dneška jsi král!“ Přesně v tak neobyčejné situaci se ocitl Jošijáš. Po smrti svého otce usedl na judský trůn jako malý chlapec. Měl kolem sebe rádce, vojáky, kněze a spoustu povinností. Královská koruna sice vypadala nádherně, ale nést odpovědnost za celý národ nebylo jednoduché.',
   'Království nebylo v dobrém duchovním stavu. Mnozí lidé uctívali cizí božstva a Hospodinův chrám v Jeruzalémě potřeboval opravy. Bible říká, že Jošijáš se rozhodl hledat Boha a později začal odstraňovat modlářské praktiky. Přestože jeho předchůdci udělali mnoho chyb, on nemusel pokračovat v jejich cestě. Mohl se rozhodnout jinak.',
   'V osmnáctém roce vlády dal král pokyn, aby se opravoval chrám. Dělníci, správci a kněží měli plné ruce práce. Při těchto opravách se stalo něco nečekaného. Velekněz Chilkijáš oznámil písaři Šáfanovi, že nalezl v Hospodinově domě knihu Zákona. Nešlo o obyčejnou stavební zprávu ani seznam nářadí. Byl to text, který připomínal, jak má Boží lid žít a jaká zaslíbení a varování dostal.',
   'Šáfan přinesl zprávu králi a přečetl mu z nalezené knihy. Jošijáš byl hluboce zasažen. Když uslyšel, jak daleko se jeho lid vzdálil Božím přikázáním, roztrhl své roucho na znamení zármutku. Neřekl: „To není moje chyba, ať to vyřeší někdo jiný.“ Místo toho chtěl vědět, co mají udělat. Poslal své muže, aby se dotázali Hospodina.',
   'Poslové přišli k prorokyni Chuldě. Její odpověď byla vážná: nepravosti lidu mají následky. Současně zaznělo, že Bůh viděl Jošijášovu pokoru a ochotu naslouchat. Král poté svolal lid. Nechal před nimi číst slova knihy smlouvy a sám se zavázal následovat Hospodina. Nespokojil se jen s dobrým projevem. Začal měnit to, co bylo v zemi špatně.',
   'Následovaly rozsáhlé reformy a slavení Velikonoc. Zpráva o Jošijášovi nám připomíná, že Boží slovo nemá zůstat pouze na polici. Je určeno k tomu, aby člověk přemýšlel, rozhodoval se a jednal. A také že není nikdy příliš brzy začít dělat správné věci – ani když je člověk ještě dítě.'
  ],
  background:[['Kde se příběh odehrává?','V Judsku, zejména v Jeruzalémě za vlády krále Jošijáše v 7. století př. n. l.'],['Co byla kniha Zákona?','Biblický text neupřesňuje přesný rozsah nalezeného svitku. Často bývá spojován s ustanoveními z Deuteronomia, ale tuto identifikaci nelze vydávat za jistotu.'],['Kdo byla Chulda?','Prorokyně, které se královi poslové dotazovali na význam nalezeného textu. Její poselství najdeš v 2Kr 22,14–20.']],
  reflection:['Můžeš se rozhodnout správně, i když to lidé kolem tebe dělají jinak?','Co bys udělal, kdybys našel starou knihu s velmi důležitou zprávou?','Proč je rozdíl mezi tím něco slyšet a opravdu podle toho jednat?'],
  questions:[
   {q:'Kolik let bylo Jošijášovi, když se stal králem?',a:['Osm','Osmnáct','Třicet'],correct:0,why:'Podle 2Kr 22,1 začal Jošijáš vládnout v osmi letech.'},
   {q:'Co nalezl velekněz Chilkijáš při opravě chrámu?',a:['Zlatou korunu','Knihu Zákona','Loď'],correct:1,why:'Nález knihy Zákona popisuje 2Kr 22,8.'},
   {q:'Jak reagoval Jošijáš na přečtená slova?',a:['Zasmál se','Odešel spát','Roztrhl roucho na znamení zármutku'],correct:2,why:'Jeho reakci zaznamenává 2Kr 22,11.'},
   {q:'Které prorokyně se poslové ptali?',a:['Chuldy','Debory','Ester'],correct:0,why:'Poslové vyhledali prorokyni Chuldu (2Kr 22,14).'},
   {q:'Co Jošijáš udělal po přečtení knihy?',a:['Zapomněl na ni','Obnovil smlouvu a uskutečnil reformy','Dal svitek schovat'],correct:1,why:'O obnovení smlouvy a reformách vypráví 2Kr 23.'}
  ],verse:{ref:'Žalm 119,105',text:'Tvé slovo je lampou pro mé nohy, světlem na mé stezce.',note:'Volný český význam verše, ne doslovný citát konkrétního překladu.'}
 },
 {
  id:'mefiboset',image:'assets/story-mefiboset.svg',topic:'hrdinove',name:'Host u královského stolu',emoji:'👑',ref:'2. Samuelova 4,4; 9,1–13',
  text:[
   'Žít v královské rodině může znít jako sen. Jenže pro jednoho malého chlapce se život rychle změnil. Jmenoval se Mefíbóšet a byl synem Jónatana, Davidova blízkého přítele. Když přišla zpráva o smrti krále Saula a Jónatana, Mefíbóšetovi bylo teprve pět let. Jeho chůva ho vzala a ve spěchu utíkala do bezpečí. Při útěku chlapec upadl a poranil si obě nohy. Bible říká, že od té doby nemohl normálně chodit.',
   'Roky plynuly. David se stal králem a prožil mnoho náročných událostí. Jednoho dne si však vzpomněl na slib, který dal dávno svému příteli Jónatanovi. Zeptal se: „Zůstal ještě někdo ze Saulova domu, komu bych mohl prokázat milosrdenství kvůli Jónatanovi?“ Nebyla to otázka, kterou by tehdejší králové pokládali automaticky. Nová dynastie mohla mít z potomků předchozího krále obavy.',
   'Davidovi služebníci našli muže jménem Síba. Ten věděl, že Jónatanův syn ještě žije. Bydlel v Ló-debáru. David tedy poslal pro Mefíbóšeta. Představ si, co asi člověku proběhne hlavou, když pro něj přijde posel od krále, jehož rodina vystřídala jeho vlastní na trůnu. Bible nám jeho přesné myšlenky neříká, takže si je nemůžeme domýšlet jako jistotu.',
   'Mefíbóšet přišel před Davida a poklonil se. Král ho oslovil jménem a řekl mu: „Neboj se.“ Pak mu vysvětlil, že mu chce kvůli Jónatanovi prokázat dobro. Vrátí mu pozemky patřící Saulově rodině a Mefíbóšet bude pravidelně jíst u královského stolu. Nebyl to pouze jeden slavnostní oběd. David mu nabídl dlouhodobé místo ve svém domě.',
   'Síba a jeho rodina měli obdělávat pozemky a pečovat o hospodářství. Mefíbóšet měl nadále zajištěné živobytí a čestné místo u Davidova stolu, jako jeden z králových synů. Ten, kdo mohl být považován za člověka bez významu, byl přijat s laskavostí. Když si příběh čteme pozorně, všimneme si i toho, že Mefíbóšetovo tělesné omezení neudělalo z jeho života bezcenný život.',
   'Příběh není vyprávěním o velké bitvě, ohni z nebe ani tajemném zázraku. Přesto je dobrodružný jiným způsobem: ukazuje, co dokáže věrnost dávno danému slibu. David si vzpomněl na přátelství s Jónatanem a rozhodl se jednat dobře vůči člověku, od kterého nic nepotřeboval. V každodenním životě může být právě taková laskavost velikým hrdinstvím.'
  ],
  background:[['Kdo byl Jónatan?','Syn krále Saula a blízký přítel Davida. Jejich vztah a vzájemné sliby najdeš zejména v 1S 18–20.'],['Co znamenal královský stůl?','Pozvání ke stolu nebylo jen o jídle. Vyjadřovalo přijetí, ochranu a trvalou přízeň krále.'],['Co o Mefíbóšetovi nevíme?','Bible neuvádí všechny jeho pocity ani podrobnosti jeho každodenního života. Tyto mezery nepředstavujeme jako historická fakta.']],
  reflection:['Komu můžeš prokázat laskavost, aniž by ti ji někdo musel oplatit?','Proč je důležité dodržet dobrý slib?','Co znamená přijmout člověka, který je v něčem jiný než ostatní?'],
  questions:[
   {q:'Čí syn byl Mefíbóšet?',a:['Jónatana','Šalomouna','Samuela'],correct:0,why:'Mefíbóšet byl syn Jónatana (2S 4,4).'},
   {q:'Proč chtěl David Mefíbóšetovi pomoci?',a:['Chtěl jeho koně','Pamatoval na přátelství s Jónatanem','Potřeboval další vojáky'],correct:1,why:'David chtěl prokázat milosrdenství kvůli Jónatanovi (2S 9,1).'},
   {q:'Co David Mefíbóšetovi nabídl?',a:['Místo u královského stolu','Cestu do Egypta','Nový meč'],correct:0,why:'Mefíbóšet měl jíst u Davidova stolu (2S 9,7).'},
   {q:'Jak se jmenoval muž, který se staral o pozemky?',a:['Síba','Jób','Gedeón'],correct:0,why:'David pověřil Síbu a jeho dům prací na pozemcích (2S 9,9–10).'},
   {q:'Jaká je důležitá myšlenka příběhu?',a:['Laskavost a věrnost slibu','Každý musí být králem','Přátelé se mají zapomenout'],correct:0,why:'Příběh ukazuje Davidovu věrnost, laskavost a přijetí.'}
  ],verse:{ref:'Micheáš 6,8',text:'Jednej spravedlivě, miluj milosrdenství a choď pokorně se svým Bohem.',note:'Volný český význam verše.'}
 }
];
