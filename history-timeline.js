'use strict';
// Samostatná dějinná osa: pořadí vyprávění, nikoli pevné datování stvoření.
const bdHistoryPeriods=[
 ['beginnings','SZ','Počátky světa','Od stvoření k Abrahamovi','creation-cover.webp?v=280','#557b52'],
 ['patriarchs','SZ','Praotcové','Abraham, Izák, Jákob a Josef','abram-chapter-1.webp','#a66c35'],
 ['exodus','SZ','Z Egypta do zaslíbené země','Mojžíš a cesta pouští','book-exodus.webp','#99713a'],
 ['judges','SZ','Jozue a soudci','Osídlování země a doba soudců','ehud-cover.webp','#776249'],
 ['kingdom','SZ','Jedno království','Saul, David a Šalomoun','book-second-samuel.webp','#97614e'],
 ['divided','SZ','Rozdělené království','Izrael a Juda, králové a proroci','book-second-kings.webp','#477a79'],
 ['exile','SZ','Babylonské zajetí','Pád Jeruzaléma a život ve vyhnanství','daniel-chapter-1.webp','#6c658f'],
 ['return','SZ','Návrat a obnova','Perská doba, chrám a hradby','book-nehemiah.webp','#8a7355'],
 ['between','SZ','Mezi Starým a Novým zákonem','Historické pozadí doby Ježíšovy','book-jesus.webp','#747b79'],
 ['jesus','NZ','Ježíšův život','Od Betléma k Jeruzalému','book-jesus.webp','#517f96'],
 ['resurrection','NZ','Smrt a vzkříšení','Velikonoce a nanebevstoupení','book-jesus.webp','#987044'],
 ['church','NZ','První křesťané','Skutky, dopisy a naděje','book-apostles.webp','#537d66']
].map(([id,testament,title,subtitle,art,color])=>({id,testament,title,subtitle,art,color}));
// id | titul | kapitola Bible21 | přesnější odkaz | dětský popis | příběh | hesla encyklopedie | ilustrace
const bdHistoryRows={
beginnings:`creation|Bůh tvoří svět|GEN.1|Genesis 1,1–2,3|Bůh stvořil nebe, zemi a živé tvory. Sedmý den odpočinul a požehnal mu.|creation|stvoreni|creation-cover.webp?v=280
eden|Adam a Eva v ráji|GEN.2|Genesis 2,4–25|První lidé dostali zahradu a úkol pečovat o ni. Bůh jim dal svobodu i odpovědnost.|eden|adam,eva,eden|eden-chapter-4.webp
fall|Ztracený ráj|GEN.3|Genesis 3|Adam a Eva nedůvěřovali Bohu a porušili jeho příkaz. Bůh je však nenechal bez naděje.|fall|adam,eva|fall-chapter-1.webp?v=5
kain|Kain a Ábel|GEN.4|Genesis 4,1–16|Kain podlehl závisti a zabil svého bratra. Příběh varuje před hněvem a ukazuje důsledky jeho rozhodnutí.|kain|kain,abel|kain-chapter-1.webp
enoch|Adamovi potomci a Enoch|GEN.5|Genesis 5|Bible představuje generace od Adama k Noemovi. Enoch žil s Bohem a Bible říká, že si ho Bůh vzal.|adamovi-potomci|enoch|adam-chapter-3.webp
flood|Noe a potopa|GEN.6|Genesis 6–9|Noe podle Božího pokynu postavil archu. Po potopě Bůh dal duhu jako znamení smlouvy.|noe|noe|noe-chapter-1.webp
babel|Babylonská věž|GEN.11|Genesis 11,1–9|Lidé chtěli postavit město a věž, aby se proslavili. Jejich jazyky se zmátly a rozešli se do různých krajin.|babel||babel-chapter-1.webp`,
patriarchs:`abram|Abraham vyráží na cestu|GEN.12|Genesis 12,1–9|Bůh zavolal Abrama z jeho domova. Abram se vydal do neznámé země a učil se důvěřovat Božímu slibu.|abram|abraham,sara|abram-chapter-1.webp
lot|Abraham a Lot|GEN.13|Genesis 13–14|Abraham nechal Lota vybrat si krajinu jako prvního. Později mu pomohl, když se dostal do nebezpečí.||abraham,lot
covenant|Boží smlouva s Abrahamem|GEN.15|Genesis 15; 17|Bůh Abrahamovi slíbil potomstvo a dal mu nové jméno. Abraham se učil čekat na splnění slibu.||abraham,sara
ishmael|Hagar a Izmael|GEN.16|Genesis 16; 21,8–21|Hagar se ocitla v těžké situaci. Bůh ji viděl, slyšel a postaral se o ni i o jejího syna.||hagar,izmael
sodom|Sodoma a Gomora|GEN.19|Genesis 18–19|Abraham prosil za obyvatele města. Lot a jeho rodina dostali možnost odejít do bezpečí.||lot,lotova-zena
isaac|Narodil se Izák|GEN.21|Genesis 21,1–7|Abrahamovi a Sáře se ve stáří narodil slíbený syn. Jeho jméno připomíná smích a radost.||izak,abraham,sara
moriah|Abrahamova zkouška|GEN.22|Genesis 22,1–19|Abraham prošel těžkou zkouškou důvěry. Bůh zastavil obětování Izáka a poskytl berana.||abraham,izak
rebeka|Izák a Rebeka|GEN.24|Genesis 24|Abrahamův služebník u studny potkal Rebeku, která ochotně pomohla i jeho velbloudům. Rebeka se stala Izákovou ženou.||izak,rebeka
birthright|Ezau a Jákob|GEN.25|Genesis 25,19–34; 27|Dvojčata se lišila povahou. Ezau prodal prvorozenství a Jákob později podvodem získal otcovo požehnání.||ezau,jakob
ladder|Jákobův sen o žebříku|GEN.28|Genesis 28,10–22|Jákob utíkal z domova. Ve snu uviděl spojení nebe a země a dostal Boží zaslíbení.|ladder|jakob|ladder-chapter-3.webp
rachel|Jákob potkává Ráchel|GEN.29|Genesis 29,1–14|U studny v cizí zemi pomohl Jákob napojit ovce a našel příbuzné své matky.|rachel|jakob,rachel,laban|rachel-chapter-1.webp
wedding|Dvě svatby a dlouhá služba|GEN.29|Genesis 29,15–30|Lában oklamal Jákoba. Jákob dostal Ráchel po svatebním týdnu s Leou, ale zavázal se pracovat dalších sedm let.|wedding|jakob,rachel,lea,laban|wedding-chapter-1.webp
family|Jákobova velká rodina|GEN.30|Genesis 29,31–30,43|Rodina se rozrůstala, ale soupeření přinášelo smutek. Bůh nezapomínal ani na ty, kteří se cítili přehlížení.|family|jakob,lea,rachel|family-chapter-1.webp
flight|Odchod od Lábana|GEN.31|Genesis 31|Jákob se s rodinou vydal zpět do své země. Lában jej dostihl a nakonec spolu uzavřeli dohodu.|flight|jakob,laban|flight-cover.webp
jabbok|Zápas u Jaboku|GEN.32|Genesis 32,2–33|Jákob celou noc zápasil a dostal nové jméno Izrael. Učil se spoléhat na Boha.|jabbok|jakob|jabbok-chapter-3.webp
reunion|Jákob se setkává s Ezauem|GEN.33|Genesis 33,1–20|Bratři, kteří byli dlouho odloučeni, se setkali. Ezau Jákoba objal a jejich setkání přineslo smíření.|reunion|jakob,ezau|reunion-chapter-3.webp
joseph|Josef prodán do Egypta|GEN.37|Genesis 37|Bratři na Josefa žárlili a prodali jej. Josef se ocitl daleko od domova.||josef
joseph-prison|Josef ve vězení|GEN.39|Genesis 39–40|Josef odmítl udělat zlo, přesto byl nespravedlivě uvězněn. Ani tam nepřestal být věrný Bohu.||josef
joseph-ruler|Josef a faraonovy sny|GEN.41|Genesis 41|Bůh pomohl Josefovi vysvětlit faraonovy sny. Josef připravil Egypt na sedm let hladu.||josef
egypt-family|Rodina přichází do Egypta|GEN.45|Genesis 42–47|Josef odpustil bratrům a pozval celou rodinu do Egypta, kde měli potravu.||josef,jakob`,
exodus:`moses-birth|Mojžíš v košíku|EXO.2|Exodus 1–2|Izraelité byli v Egyptě zotročeni. Mojžíšova maminka ho ukryla v košíku na řece a zachránila mu život.
bush|Hořící keř|EXO.3|Exodus 3–4|Bůh povolal Mojžíše, aby se vrátil do Egypta a vyvedl svůj lid z otroctví.
plagues|Deset egyptských ran|EXO.7|Exodus 7–12|Faraon odmítal Izraelity propustit. Egypt postihly rány a nakonec faraon svolil.
passover|První velikonoce|EXO.12|Exodus 12|Izraelité si připravili velikonoční jídlo a vydali se na cestu ze země otroctví.
sea|Přechod přes moře|EXO.14|Exodus 14–15|Izraelité neměli kam uniknout. Bůh jim otevřel cestu mořem a vyvedl je do bezpečí.
manna|Chléb z nebe|EXO.16|Exodus 16–17|Na poušti chybělo jídlo i voda. Bůh dával lidem manu a postaral se o jejich potřeby.
sinai|Desatero na Sinaji|EXO.20|Exodus 19–20|Bůh dal Izraelitům Desatero, aby věděli, jak žít ve vztahu k němu i k druhým.
calf|Zlaté tele|EXO.32|Exodus 32–34|Lidé si vyrobili modlu, když Mojžíš pobýval na hoře. Mojžíš za ně prosil a Bůh obnovil smlouvu.
sanctuary|Stan setkávání|EXO.40|Exodus 25–31; 35–40|Izraelité postavili přenosnou svatyni podle Božího pokynu. Připomínala jim, že Bůh chce přebývat mezi nimi.
spies|Dvanáct zvědů|NUM.13|Numeri 13–14|Zvědové prozkoumali zaslíbenou zemi. Jen Jozue a Káleb důvěřovali, že s Boží pomocí mohou vstoupit.
serpent|Bronzový had|NUM.21|Numeri 21,4–9|V poušti lidé reptali. Ti, kdo podle Božího pokynu pohlédli na bronzového hada, zůstali naživu.
moses-end|Mojžíšovo rozloučení|DEU.34|Deuteronomium 31–34|Mojžíš připomněl lidu Boží vedení a předal úkol Jozuovi. Sám spatřil zaslíbenou zemi z hory Nebó.`,
judges:`jordan|Přechod Jordánu|JOS.3|Jozue 3–4|Izraelité překročili Jordán a postavili dvanáct pamětních kamenů, aby nezapomněli na Boží pomoc.
jericho|Pád Jericha|JOS.6|Jozue 2; 6|Rachab pomohla zvědům. Izraelité podle Božího pokynu obešli Jericho a jeho hradby padly.
joshua|Jozuova výzva|JOS.24|Jozue 23–24|Jozue vybídl lid, aby se rozhodl, komu chce sloužit.
ehud|Soudce Ehúd|JDG.3|Soudců 3,12–30|Ehúd se stal zachráncem Izraele v době útlaku.|ehud||ehud-cover.webp
deborah|Debora a Bárak|JDG.4|Soudců 4–5|Prorokyně Debora povzbuzovala Báraka a Izraelity k odvaze a důvěře v Boha.
gideon|Gedeonova malá skupina|JDG.6|Soudců 6–8|Gedeon se cítil slabý, ale Bůh ho povolal. Vítězství nepřišlo díky velikosti jeho vojska.
samson|Samson|JDG.13|Soudců 13–16|Samson dostal mimořádnou sílu, ale často se špatně rozhodoval. Jeho život připomíná odpovědnost za naše dary.
ruth|Rút a Noemi|RUT.1|Rút 1–4|Rút neopustila Noemi a vydala se s ní do Betléma. Její věrnost byla požehnáním i pro budoucí rodinu krále Davida.`,
kingdom:`samuel|Samuel slyší Boží hlas|1SA.3|1. Samuelova 1–3|Hana se modlila za dítě. Její syn Samuel se už jako chlapec učil naslouchat Bohu.
saul|Saul, první král|1SA.10|1. Samuelova 8–10|Izraelité chtěli krále. Samuel pomazal Saula, ale král měl stále naslouchat Bohu.
david-anoint|David je pomazán|1SA.16|1. Samuelova 16|Bůh vybral Davida, nejmladšího z Jišajových synů. Důležité nebylo, jak vypadal, ale jeho srdce.
goliath|David a Goliáš|1SA.17|1. Samuelova 17|Mladý David se postavil obrovi s důvěrou v Boha, nikoli ve vlastní sílu.
david-saul|David šetří Saula|1SA.24|1. Samuelova 18–26|Saul na Davida žárlil. David odmítl využít příležitost k pomstě.
david-king|Davidovo království|2SA.5|2. Samuelova 5–7|David se stal králem nad celým Izraelem a Jeruzalém jeho hlavním městem.
mefiboset|David a Mefíbóšet|2SA.9|2. Samuelova 9|David projevil laskavost synovi svého přítele Jonatana a pozval ho ke svému stolu.|mefiboset||royal-mefiboset-chapter-4.webp
david-error|Davidovo selhání|2SA.12|2. Samuelova 11–12|David vážně zhřešil. Prorok Nátan mu pomohl poznat pravdu a David činil pokání.
solomon|Šalomoun prosí o moudrost|1KI.3|1. Královská 3|Mladý král si přál rozumné srdce, aby dokázal spravedlivě vládnout.
temple|Šalomounův chrám|1KI.8|1. Královská 6–8|V Jeruzalémě byl postaven chrám. Při jeho zasvěcení se Šalomoun modlil za celý lid.`,
divided:`split|Království se rozděluje|1KI.12|1. Královská 11–12|Po Šalomounovi se království rozdělilo na severní Izrael a jižní Judu.||rechoboam,jeroboam,achijas,salomoun
elijah|Elijáš u potoka a vdovy|1KI.17|1. Královská 17|V době sucha Bůh pečoval o Elijáše prostřednictvím havranů a vdovy ze Sarepty.||elijas,vdova-sarepta,achab
carmel|Elijáš na Karmelu|1KI.18|1. Královská 18|Na hoře Karmel Elijáš vyzval lid, aby se rozhodl sloužit jedinému pravému Bohu.||elijas,achab
elijah-horeb|Tichý hlas|1KI.19|1. Královská 19|Unavený a vystrašený Elijáš dostal od Boha jídlo, odpočinek a nové povzbuzení.||elijas,jezabel
elisha-call|Elíša přebírá úkol|2KI.2|2. Královská 2|Elijáš byl vzat do nebe a jeho prorockou službu převzal Elíša.||elijas,elisa
widow-oil|Olej pro vdovu|2KI.4|2. Královská 4,1–7|Vdova potřebovala pomoc s dluhy. Bůh rozmnožil její malou zásobu oleje.
naaman|Naamánovo uzdravení|2KI.5|2. Královská 5|Malá služebná ukázala Naamánovi cestu k prorokovi. Naamán se učil pokoře a poslušnosti.
sekera|Plovoucí sekera|2KI.6|2. Královská 6,1–7|Když se ztratila půjčená sekera, Elíša pomohl svému žákovi.|sekera||sekera-chapter-1.webp
elisa|Neviditelné vojsko|2KI.6|2. Královská 6,8–23|Elíšův služebník se bál, ale Bůh mu otevřel oči, aby viděl Boží ochranu.|elisa||elisha-chariots.webp
malomocni|Čtyři malomocní|2KI.7|2. Královská 6,24–7,20|Čtyři muži našli opuštěný tábor a přinesli hladovějícímu městu dobrou zprávu.|malomocni||malo-chapter-1.webp
jonah|Jonáš a Ninive|JON.1|Jonáš 1–4|Jonáš utíkal před úkolem. Bůh jej vedl zpět a ukázal mu své milosrdenství k obyvatelům Ninive.||jonas
amos|Amos volá po spravedlnosti|AMO.5|Amos 5|Prorok Amos připomněl, že bohoslužba nemá být oddělena od spravedlivého jednání.||amos
samaria|Pád Samaří|2KI.17|2. Královská 17|Asýrie dobyla severní království. Jeho obyvatelé byli odváděni do vyhnanství.
hezekiah|Chizkijáš a obléhání|2KI.19|2. Královská 18–19; Izajáš 36–37|Judský král se v nebezpečí modlil a spoléhal na Boží pomoc.||chizkijas,izajas
josias|Jošijáš a nalezená kniha|2KI.22|2. Královská 22–23|Při opravě chrámu byla nalezena kniha Zákona. Král se rozhodl obnovit věrnost Bohu.|josias||royal-josias-chapter-2.webp`,
exile:`daniel-food|Daniel v Babyloně|DAN.1|Daniel 1|Daniel a jeho přátelé byli odvlečeni do Babylonu. I v cizím prostředí zůstali věrní svému přesvědčení.
statue|Sen o velké soše|DAN.2|Daniel 2|Bůh Danielovi odhalil sen krále a jeho význam. Sen ukazoval, že lidská království netrvají věčně.
jeremiah|Jeremjáš a Ebed-melek|JER.38|Jeremjáš 38|Odvážný Ebed-melek pomohl zachránit proroka Jeremjáše z cisterny plné bahna.|ebed-melech||ebed-chapter-1.webp
jerusalem-fall|Zničení Jeruzaléma|2KI.25|2. Královská 25|Babylonské vojsko zničilo město a chrám. Mnozí obyvatelé Judy byli odvedeni do zajetí.
furnace|Tři přátelé v ohnivé peci|DAN.3|Daniel 3|Danielovi přátelé odmítli uctívat zlatou sochu. Bůh je zachránil z ohně.
ezekiel|Ezechielova naděje|EZK.37|Ezechiel 37|Prorok přinesl vyhnancům obraz suchých kostí, které ožily, jako znamení naděje pro Boží lid.
belshazzar|Nápis na stěně|DAN.5|Daniel 5|Při královské hostině se objevil tajemný nápis. Daniel vysvětlil jeho význam a babylonská vláda skončila.
lions|Daniel ve lví jámě|DAN.6|Daniel 6|Daniel nepřestal s modlitbou ani přes královský zákaz. Bůh ho ochránil v jámě se lvy.|daniel||daniel-chapter-1.webp`,
return:`cyrus|Kýrovo povolení k návratu|EZR.1|Ezdráš 1–2|Perský král Kýros umožnil vyhnancům návrat do Jeruzaléma a obnovu chrámu.
second-temple|Obnovený chrám|EZR.6|Ezdráš 3–6; Ageus 1–2|Navrátilci se přes překážky pustili do obnovy chrámu. Proroci je povzbuzovali, aby nepřestávali.
esther|Odvážná královna Ester|EST.4|Ester 1–10|Ester riskovala své postavení, aby pomohla zachránit svůj lid.
ezra|Ezdráš učí Boží zákon|EZR.7|Ezdráš 7–10|Ezdráš přišel do Jeruzaléma a pomáhal lidem poznávat Boží slovo.
nehemiah|Nehemjáš staví hradby|NEH.2|Nehemjáš 1–6|Nehemjáš povzbudil obyvatele Jeruzaléma k opravě hradeb i přes odpor okolí.
law|Společné čtení Zákona|NEH.8|Nehemjáš 8–9|Lidé poslouchali Boží slovo, učili se mu rozumět a obnovili svůj vztah k Bohu.
malachi|Malachiáš a očekávání|MAL.3|Malachiáš 3|Prorok volal k věrnosti a připomínal, že Bůh připravuje cestu pro budoucího posla.`,
between:`between-world|Změny říší|||Po perské době se oblast dostala pod řecký a později římský vliv. Tato mezidoba není v protestantském kánonu podrobně vyprávěna. 
roman|Svět před narozením Ježíše|||Nový zákon začíná ve světě ovlivněném Římem. V Judsku vládne Herodes a lidé čekají na Božího Mesiáše.`,
jesus:`john-birth|Narození Jana Křtitele|LUK.1|Lukáš 1,5–25; 57–80|Zacharijáš a Alžběta dostali zprávu o narození syna. Jan měl připravovat lid na Ježíšův příchod.
mary|Anděl u Marie|LUK.1|Lukáš 1,26–56|Marie uslyšela zprávu, že se stane matkou Ježíše, a důvěřovala Božímu slibu.
nativity|Ježíš se narodil|LUK.2|Lukáš 2,1–20|Ježíš se narodil v Betlémě. Pastýři se dozvěděli radostnou zprávu od andělů.
magi|Mudrci a útěk do Egypta|MAT.2|Matouš 2|Mudrci přišli uctít Ježíše. Josef s Marií a dítětem později odešli do Egypta.
temple-boy|Dvanáctiletý Ježíš v chrámu|LUK.2|Lukáš 2,41–52|Ježíš naslouchal učitelům a kladl otázky. Už jako dítě poznával své poslání.
baptism|Ježíšův křest|MAT.3|Matouš 3|Jan pokřtil Ježíše v Jordánu. Začínala Ježíšova veřejná služba.
temptation|Pokušení na poušti|MAT.4|Matouš 4,1–11|Ježíš odmítl pokušení a odpovídal slovy Písma.
disciples|Ježíš povolává učedníky|LUK.5|Lukáš 5,1–11|Rybáři opustili sítě a vydali se s Ježíšem. Učili se pomáhat lidem a zvěstovat dobrou zprávu.
cana|Svatba v Káně|JHN.2|Jan 2,1–11|Ježíš proměnil vodu ve víno a pomohl rodině v nesnázích.
sermon|Kázání na hoře|MAT.5|Matouš 5–7|Ježíš učil, co znamená milovat, odpouštět a stavět život na jeho slovech.
storm|Ježíš utišuje bouři|MRK.4|Marek 4,35–41|Učedníci se na lodi báli. Ježíš utišil vítr i vlny a učil je důvěře.
feeding|Jídlo pro zástup|JHN.6|Jan 6,1–15|Ježíš nasytil veliký zástup pomocí pěti chlebů a dvou ryb.
samaritan|Milosrdný Samařan|LUK.10|Lukáš 10,25–37|Ježíš vyprávěl podobenství o člověku, který projevil skutečnou lásku bližnímu.
prodigal|Ztracený syn|LUK.15|Lukáš 15,11–32|V Ježíšově podobenství otec s radostí přijímá syna, který se vrací domů.
lazarus|Lazar znovu žije|JHN.11|Jan 11|Ježíš plakal s přáteli a povolal Lazara z hrobu.
zacchaeus|Zacheus na stromě|LUK.19|Lukáš 19,1–10|Ježíš navštívil neoblíbeného celníka a jeho laskavost změnila Zacheův život.`,
resurrection:`entry|Vjezd do Jeruzaléma|MAT.21|Matouš 21,1–11|Ježíš přijel do Jeruzaléma na oslátku. Lidé ho vítali s nadějí.
supper|Poslední večeře a umývání nohou|JHN.13|Jan 13; Lukáš 22|Ježíš umyl učedníkům nohy a ukázal jim, že velikost spočívá ve službě.
gethsemane|Modlitba v Getsemane|MAT.26|Matouš 26,36–56|Ježíš se modlil a odevzdal se do Otcovy vůle, i když věděl, že přichází utrpení.
cross|Ježíšova smrt na kříži|LUK.23|Lukáš 23|Ježíš zemřel za nás. Jeho oběť ukazuje hloubku Boží lásky a otevírá cestu k odpuštění.
empty-tomb|Prázdný hrob|JHN.20|Jan 20; Lukáš 24|Ženy přišly k hrobu a zjistily, že Ježíš vstal z mrtvých.
emmaus|Na cestě do Emauz|LUK.24|Lukáš 24,13–35|Dva smutní učedníci poznali vzkříšeného Ježíše a jejich srdce naplnila radost.
ascension|Ježíš vystupuje do nebe|ACT.1|Skutky 1,1–11|Ježíš svěřil učedníkům úkol být jeho svědky a slíbil jim pomoc Ducha svatého.`,
church:`pentecost|Letnice|ACT.2|Skutky 2|Duch svatý dal učedníkům odvahu hlásat dobrou zprávu. Vzniklo nové společenství věřících.
stephen|Štěpánova věrnost|ACT.7|Skutky 6–7|Štěpán odvážně mluvil o Ježíši a zůstal věrný i za cenu vlastního života.
ethiopian|Filip a etiopský dvořan|ACT.8|Skutky 8,26–40|Filip pomohl cestujícímu porozumět Písmu a poznat Ježíše.
saul-conversion|Saul na cestě do Damašku|ACT.9|Skutky 9,1–31|Saul, který pronásledoval křesťany, se setkal s Ježíšem a jeho život se změnil.
cornelius|Petr a Kornélius|ACT.10|Skutky 10|Petr pochopil, že Bůh přijímá lidi ze všech národů.
cyprus|První misijní cesta|ACT.13|Skutky 13–14|Pavel a Barnabáš cestovali na Kypr a do dalších oblastí, aby vyprávěli o Ježíši.
council|Setkání v Jeruzalémě|ACT.15|Skutky 15|První křesťané společně řešili důležitou otázku, jak přijímat lidi z jiných národů.
philippi|Pavel a Silas ve vězení|ACT.16|Skutky 16,16–40|I ve vězení se Pavel a Silas modlili a zpívali. Žalářník a jeho rodina poznali dobrou zprávu.
athens|Pavel v Athénách|ACT.17|Skutky 17,16–34|Pavel mluvil s lidmi, kteří hledali pravdu, o Bohu, Stvořiteli světa.
eutychos|Eutychos v okně|ACT.20|Skutky 20,7–12|Mladík během dlouhého setkání usnul a spadl z okna. Bůh mu vrátil život.|eutychos||eutych-chapter-1.webp
shipwreck|Pavel a bouře na moři|ACT.27|Skutky 27–28|Pavel povzbudil lidi na lodi během nebezpečné bouře. Nakonec všichni přežili a Pavel pokračoval směrem k Římu.|pavel||pavel-chapter-1.webp
letters|Dopisy prvním sborům|ROM.1|Římanům 1; Filipanům 1|Apoštolové psali dopisy, aby povzbuzovali sbory a pomáhali jim žít podle Ježíšova učení. Dopisy vznikaly během různých etap misijní práce.
revelation|Janovo Zjevení|REV.1|Zjevení 1; 21–22|Jan dostal vidění plné obrazů a naděje. Bible končí zaslíbením Božího vítězství a nové země.`
};
const bdHistoryEvents=bdHistoryPeriods.flatMap(period=>bdHistoryRows[period.id].trim().split('\n').map(line=>{
 const [id,title,chapter,ref,description,story='',people='',art='']=line.split('|');
 return {id,title,chapter,ref,description:description.trim(),story,people:people.split(',').filter(Boolean),art,period:period.id};
}));
const bdHistoryBookCodes='GEN EXO LEV NUM DEU JOS JDG RUT 1SA 2SA 1KI 2KI 1CH 2CH EZR NEH EST JOB PSA PRO ECC SNG ISA JER LAM EZK DAN HOS JOL AMO OBA JON MIC NAM HAB ZEP HAG ZEC MAL MAT MRK LUK JHN ACT ROM 1CO 2CO GAL EPH PHP COL 1TH 2TH 1TI 2TI TIT PHM HEB JAS 1PE 2PE 1JN 2JN 3JN JUD REV'.split(' ');
const bdHistoryDates={
 'david-king':'přibližně 1000 př. n. l.', 'split':'přibližně 930–920 př. n. l.',
 'samaria':'722/721 př. n. l.', 'josias':'přibližně 621 př. n. l.',
 'jerusalem-fall':'587/586 př. n. l.', 'belshazzar':'539 př. n. l.',
 'cyrus':'po roce 539 př. n. l.', 'second-temple':'přibližně 520–515 př. n. l.',
 'between-world':'4.–1. století př. n. l.', 'roman':'1. století př. n. l.',
 'nativity':'přibližně 6–4 př. n. l.', 'cross':'přibližně 29–34 n. l.'
};
const bdHistorySources='<details class="bdh-sources"><summary>Jak je osa datovaná? Zdroje</summary><p>Starší biblické události neuvádíme s přesnými letopočty; historické datování se liší. U vybraných pozdějších událostí jsou orientační historické údaje. Evangelia také nevyprávějí všechny události ve stejném pořadí.</p><p><a href="https://www.sbl-site.org/wp-content/uploads/2024/10/IntrotoHebrewBible_FP.pdf#page=27" target="_blank" rel="noopener noreferrer">Introduction to the Hebrew Bible – historická chronologie</a> · <a href="https://www.cambridge.org/core/journals/new-testament-studies/article/dating-the-death-of-jesus-memory-and-the-religious-imagination/0458FC0CA55BEF810BCC411AC2765860" target="_blank" rel="noopener noreferrer">New Testament Studies – datování Ježíšovy smrti</a> · <a href="https://www.smp.org/dynamicmedia/files/88beb1487f1f5e68ee511259beb52d5e/JesusInTheGospelsSampler.pdf" target="_blank" rel="noopener noreferrer">Jesus in the Gospels – historické pozadí</a></p></details>';
const bdHistoryState={query:'',scope:'all',zoom:1,onlyReady:false};
function bdHistoryNorm(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();}
function bdHistoryEsc(s){return escapeHtml(String(s??''));}
function bdHistoryBookIndex(e){return bdHistoryBookCodes.indexOf(e.chapter.split('.')[0]);}
function bdHistoryPeriod(id){return bdHistoryPeriods.find(p=>p.id===id);}
function bdHistoryStory(e){return typeof stories!=='undefined'&&e.story?stories.find(s=>s.id===e.story):null;}
function bdHistoryStoryPage(e){return e.story==='elisa'?'elisha':'story';}
function bdHistoryFiltered(){
 const q=bdHistoryNorm(bdHistoryState.query).trim().split(/\s+/).filter(Boolean);
 return bdHistoryEvents.filter(e=>{
  const p=bdHistoryPeriod(e.period);
  const hay=bdHistoryNorm([e.title,e.description,e.ref,bdHistoryDates[e.id],p.title,e.people.join(' '),e.story,bdHistoryStory(e)?.name].join(' '));
  return (!bdHistoryState.onlyReady||!!bdHistoryStory(e))&&(bdHistoryState.scope==='all'||p.testament===bdHistoryState.scope)&&q.every(word=>hay.includes(word));
 });
}
function bdHistoryLives(){
 const people=[['Abraham',0,175,'#97614e'],['Izák',100,280,'#a66c35'],['Jákob',160,307,'#477a79'],['Josef',251,361,'#6c658f']];
 return '<details class="bdh-lives"><summary>Jak se překrývaly životy praotců?</summary><p>Začátek stupnice = narození Abrahama, nikoli kalendářní letopočet. Údaje vycházejí z věků uvedených v Genesis.</p><div class="bdh-life-grid"><div></div><div class="bdh-life-axis">'+[0,100,200,300,361].map(n=>'<span style="left:'+(n/361*100)+'%">'+n+'</span>').join('')+'</div>'+people.map(([name,start,end,color])=>'<strong>'+name+'</strong><div class="bdh-life-track" aria-label="'+name+', relativní roky '+start+' až '+end+'"><span style="left:'+(start/361*100)+'%;width:'+((end-start)/361*100)+'%;background:'+color+'">'+(end-start)+' let</span></div>').join('')+'</div><small>Genesis 21,5; 25,7.26; 35,28; 41,46; 45,6; 47,9.28; 50,26. Izák se narodil, když bylo Abrahamovi 100 let. Izák a Josef se podle těchto údajů mohli setkat; Abraham žil ještě prvních 15 let Jákobova života.</small></details>';
}
function bdHistoryButton(page,id,label){return '<button type="button" class="btn alt" data-page="'+page+'" data-id="'+bdHistoryEsc(id)+'">'+bdHistoryEsc(label)+'</button>';}
function bdHistoryCard(e){
 const story=bdHistoryStory(e);
 const art=e.art?'<img loading="lazy" decoding="async" src="assets/'+bdHistoryEsc(e.art)+'" alt="">':'';
 const main='<button type="button" class="bdh-event-main" data-page="history-event" data-id="'+e.id+'">'+art+'<span class="bdh-event-text"><strong>'+bdHistoryEsc(e.title)+'</strong><small>'+bdHistoryEsc(e.ref||'Historické pozadí')+'</small>'+(bdHistoryDates[e.id]?'<small class="bdh-date">'+bdHistoryEsc(bdHistoryDates[e.id])+'</small>':'')+'<span>'+bdHistoryEsc(e.description)+'</span></span><span class="bdh-open">'+(story?'Podrobnosti →':'Prozkoumat →')+'</span></button>';
 const link=story?'<button type="button" class="bdh-story-link" data-page="'+bdHistoryStoryPage(e)+'" data-id="'+bdHistoryEsc(e.story)+'" aria-label="'+bdHistoryEsc('Celý příběh: '+story.name)+'">📖 Celý příběh →</button>':'';
 const read=story&&typeof state!=='undefined'&&(state.completed?.[story.id]!==undefined||state.adventureProgress?.[story.id]?.read);
 return '<article class="bdh-event">'+main+(read?'<span class="bdh-read-badge">✓ Již objeveno</span>':'')+link+'</article>';
}
function renderHistoryTimeline(periodId){
 app.innerHTML='<section class="bdh"><header class="bdh-hero"><div><div class="bdh-kicker">BIBLICKÁ DOBRODRUŽSTVÍ</div><h1>Biblická časová osa</h1><p>Od stvoření světa až po první křesťany. Cestuj dějinami Bible a objevuj příběhy, které spolu souvisejí.</p><span class="bdh-hero-count">'+bdHistoryPeriods.length+' období · '+bdHistoryEvents.length+' událostí</span></div><img src="assets/tile-history-timeline.webp" alt=""></header><div class="bdh-tools"><label class="bdh-search-label" for="bdh-search">Najdi příběh nebo postavu</label><input id="bdh-search" type="search" placeholder="Např. Jákob, Mojžíš, David…" value="'+bdHistoryEsc(bdHistoryState.query)+'"><div class="bdh-controls"><div role="group" aria-label="Část Bible" class="bdh-filters">'+[['all','Celá Bible'],['SZ','Starý zákon'],['NZ','Nový zákon']].map(([id,label])=>'<button type="button" data-bdh-filter="'+id+'" aria-pressed="'+(bdHistoryState.scope===id)+'">'+label+'</button>').join('')+'</div><div class="bdh-zoom" role="group" aria-label="Velikost karet"><button type="button" id="bdh-zoom-out" aria-label="Zmenšit karty">−</button><button type="button" id="bdh-zoom-in" aria-label="Zvětšit karty">+</button></div></div><label class="bdh-only"><input type="checkbox" id="bdh-ready" '+(bdHistoryState.onlyReady?'checked':'')+'> Pouze hotové příběhy</label></div><p class="bdh-hint">Osa znázorňuje pořadí biblického vyprávění, nikoli měřítko let. Některé příběhy a služby proroků se časově překrývají. Přesná data nejstarších událostí neuvádíme.</p>'+bdHistorySources+'<nav class="bdh-strip" aria-label="Přejít na období"></nav><div class="bdh-results" role="status" aria-live="polite"></div><div class="bdh-lanes"></div></section>';
 const root=app.querySelector('.bdh'), input=root.querySelector('#bdh-search');
 function refresh(){
  const events=bdHistoryFiltered(), visible=bdHistoryPeriods.filter(p=>events.some(e=>e.period===p.id));
  root.style.setProperty('--bdh-width',Math.round(235*bdHistoryState.zoom)+'px');
  root.querySelector('.bdh-strip').innerHTML=visible.map(p=>'<button type="button" data-bdh-jump="'+p.id+'" style="--era:'+p.color+'"><img src="assets/'+p.art+'" alt="" loading="lazy"><span>'+bdHistoryEsc(p.title)+'</span></button>').join('');
  root.querySelector('.bdh-results').textContent=events.length===0?'Žádná událost neodpovídá hledání.':events.length+' událostí · '+visible.length+' období';
  root.querySelector('.bdh-lanes').innerHTML=visible.map(p=>'<section class="bdh-era" id="bdh-'+p.id+'" style="--era:'+p.color+'"><header><span class="bdh-era-dot"></span><div><h2>'+bdHistoryEsc(p.title)+'</h2><p>'+bdHistoryEsc(p.subtitle)+'</p></div><span class="bdh-era-label">'+(p.id==='between'?'Historické pozadí':p.testament==='SZ'?'Starý zákon':'Nový zákon')+'</span><div class="bdh-arrows"><button type="button" data-bdh-pan="-1" aria-label="Předchozí události">‹</button><button type="button" data-bdh-pan="1" aria-label="Další události">›</button></div></header><div class="bdh-event-track" tabindex="0" aria-label="'+bdHistoryEsc(p.title)+' – posouvat vodorovně">'+events.filter(e=>e.period===p.id).map(bdHistoryCard).join('')+'</div>'+(p.id==='patriarchs'&&!bdHistoryState.query?bdHistoryLives():'')+'</section>').join('');
  root.querySelector('#bdh-zoom-out').disabled=bdHistoryState.zoom<=.8;
  root.querySelector('#bdh-zoom-in').disabled=bdHistoryState.zoom>=1.4;
 }
 input.addEventListener('input',()=>{bdHistoryState.query=input.value;refresh();});
 root.querySelector('#bdh-ready')?.addEventListener('change',ev=>{bdHistoryState.onlyReady=ev.target.checked;refresh();});
 root.addEventListener('click',ev=>{
  const button=ev.target.closest('button');
  if(!button)return;
  if(button.dataset.bdhFilter){bdHistoryState.scope=button.dataset.bdhFilter;root.querySelectorAll('[data-bdh-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));refresh();}
  if(button.dataset.bdhPan){const track=button.closest('.bdh-era').querySelector('.bdh-event-track');track.scrollBy({left:Number(button.dataset.bdhPan)*Math.max(180,track.clientWidth*.8),behavior:'smooth'});}
  if(button.dataset.bdhJump){root.querySelector('#bdh-'+button.dataset.bdhJump)?.scrollIntoView({behavior:'smooth',block:'start'});}
  if(button.id==='bdh-zoom-in'||button.id==='bdh-zoom-out'){bdHistoryState.zoom=Math.max(.8,Math.min(1.4,Math.round((bdHistoryState.zoom+(button.id==='bdh-zoom-in'?.2:-.2))*10)/10));refresh();}
 });
 refresh();
 if(periodId&&bdHistoryPeriod(periodId))requestAnimationFrame(()=>root.querySelector('#bdh-'+periodId)?.scrollIntoView({block:'start'}));
}
function renderHistoryEvent(id){
 const i=bdHistoryEvents.findIndex(e=>e.id===id);
 if(i<0){renderHistoryTimeline();return;}
 const e=bdHistoryEvents[i],p=bdHistoryPeriod(e.period),index=bdHistoryBookIndex(e);
 const story=bdHistoryStory(e);
 const book=typeof bibleBooks!=='undefined'&&index>=0?bibleBooks[index]:null;
 const registry=typeof encyclopediaEntries!=='undefined'?encyclopediaEntries:[];
 const named=bdHistoryEventPeople(e);
 const people=registry.filter(x=>named.includes(x.id));
 const maps=typeof atlasEntries==='function'?atlasEntries():[];
 const map=maps.find(m=>e.story&&m.id===e.story)||(!['creation','eden','fall','kain','enoch','flood','babel'].includes(e.id)?maps.find(m=>book&&m.book===book.name&&m.kind==='book'):null);
 const links=[story?bdHistoryButton(bdHistoryStoryPage(e),e.story,'📖 Celý příběh'):'' ,book?bdHistoryButton('book-detail',index,'📚 '+book.name):'',map?bdHistoryButton('atlas-map',map.id,'🗺️ '+(map.id===e.story?'Mapa příběhu':'Mapa knihy')):'',...people.map(x=>{const age=x.id==='david'&&['david-anoint','goliath','david-saul'].includes(e.id)?'young':x.id==='mojzis'&&e.id==='moses-birth'?'infant':undefined;const thumb=typeof encPersonThumb==='function'&&encPersonThumb(x,age);return thumb?'<button type="button" class="btn alt" data-page="encyclopedia-entry" data-id="'+bdHistoryEsc(x.id)+'">'+thumb+bdHistoryEsc(x.name)+'</button>':bdHistoryButton('encyclopedia-entry',x.id,(x.category==='genealogy'?'🌳 ':'👤 ')+x.name);})].filter(Boolean).join('');
 app.innerHTML='<article class="bdh bdh-detail" style="--era:'+p.color+'"><button class="btn alt bdh-back" data-page="history-timeline" data-id="'+p.id+'">← Celá časová osa</button><header class="bdh-detail-hero"><div><p class="bdh-kicker">'+bdHistoryEsc(p.title)+'</p><h1>'+bdHistoryEsc(e.title)+'</h1><p>'+bdHistoryEsc(e.ref||'Historické pozadí')+'</p>'+(bdHistoryDates[e.id]?'<p class="bdh-detail-date">'+bdHistoryEsc(bdHistoryDates[e.id])+' · historické datování</p>':'')+'</div><img src="assets/'+(e.art||p.art)+'" alt=""></header>'+(!e.art?'<p class="bdh-art-note">Ilustrace období</p>':'')+readableBlock('Co se stalo?',e.description)+'<div class="bdh-links">'+(e.chapter?'<a class="btn" target="_blank" rel="noopener noreferrer" href="https://www.bible.com/cs/bible/15/'+e.chapter+'.BIBLE21">Otevřít Bibli21 ↗</a>':'')+links+'</div><div class="bdh-neighbors">'+(i>0?bdHistoryButton('history-event',bdHistoryEvents[i-1].id,'← '+bdHistoryEvents[i-1].title):'<span></span>')+(i<bdHistoryEvents.length-1?bdHistoryButton('history-event',bdHistoryEvents[i+1].id,bdHistoryEvents[i+1].title+' →'):'')+'</div>'+bdHistorySources+'</article>';
}

function bdHistoryEventPeople(e){
 const extra={
 'moses-birth':['mojzis','miriam','jochebed','faraonova-dcera'],'bush':['mojzis','jetro'],'plagues':['mojzis','aron'],'passover':['mojzis','aron'],'sea':['mojzis','aron','miriam'],'manna':['mojzis'],'sinai':['mojzis'],'calf':['mojzis','aron'],'sanctuary':['mojzis','aron','besalel'],'spies':['mojzis','jozue','kaleb'],'serpent':['mojzis'],'moses-end':['mojzis','jozue'],'jericho':['jozue','rachab'],'joshua':['jozue'],'deborah':['debora','barak'],'gideon':['gideon'],'samson':['samson','delila'],'ruth':['rut','noemi','boaz'],'samuel':['samuel','anna-samuel','eli'],'saul':['saul','samuel'],'david-anoint':['david','samuel','jisaj'],'goliath':['david','golias','saul'],'david-saul':['david','saul'],'david-king':['david'],'david-error':['david','batseba','natan'],'solomon':['salomoun'],'temple':['salomoun'],'daniel-food':['daniel'],'statue':['daniel'],'belshazzar':['daniel'],'lions':['daniel'],'josias':['josias'],'ehud':['ehud'],'jeremiah':['ebed-melech','jeremias'],'eutychos':['pavel','eutychos'],'shipwreck':['pavel']
 };
 const people=typeof encyclopediaEntries==='undefined'?[]:encyclopediaEntries.filter(x=>['people','genealogy'].includes(x.category)&&e.story&&x.stories.includes(e.story)).map(x=>x.id);
 return [...new Set([...e.people,...(extra[e.id]||[]),...people])];
}
