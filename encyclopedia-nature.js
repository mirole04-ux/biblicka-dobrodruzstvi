'use strict';
const encNatureRows=[
["beran", "Beran", "animals", "savci", ["GEN.22.13", "EXO.29.1"], "Samec ovce. Často ho poznáš podle mohutných zatočených rohů.", "Abraham se rozhlédl a v houští uviděl berana zachyceného za rohy. Obětoval ho místo svého syna Izáka. Zkus na obrázku najít, o co se mohly rohy zachytit.", ["ovce", "jehne", "abraham", "izak", "obet"], ["genesis"], []],
["jehne", "Jehně", "animals", "savci", ["2SA.12.3", "JHN.1.29"], "Mládě ovce. Říkáme mu také jehňátko nebo beránek.", "Prorok Nátan vyprávěl Davidovi o chudém muži, který měl jedinou malou ovečku. Vyrůstala s jeho dětmi a pila z jeho poháru. Proč ho tolik bolelo, když o ni přišel?", ["ovce", "beran", "kuzle", "natan", "david"], ["second-samuel"], []],
["kuzle", "Kůzle", "animals", "savci", ["GEN.27.9", "GEN.27.16"], "Mládě kozy. Na rozdíl od jehněte mívá ocásek zvednutý nahoru.", "Rebeka poslala Jákoba pro dvě kůzlata. Z jejich masa připravila jídlo a kůžemi zakryla Jákobovy ruce a krk. Co měl Izák poznat hmatem a proč ho to zmátlo?", ["koza", "jehne", "rebeka", "jakob", "ezau", "izak"], ["ladder"], ["ladder"]],
["oslatko", "Oslátko", "animals", "savci", ["MAT.21.2", "MAT.21.7"], "Mladý osel s dlouhýma ušima. V Bibli se mu říká také oslí mládě.", "Před cestou do Jeruzaléma poslal Ježíš dva učedníky do vesnice. Našli tam oslici a její mládě. Lidé při Ježíšově příjezdu rozprostírali po cestě pláště a větve.", ["osel", "jezis", "jeruzalem"], [], []],
["kapara", "Kapara trnitá", "plants", "divoke", ["ECC.12.5"], "Keř s nápadnými květy. Jeho nerozvitým poupatům říkáme kapary.", "Na obrázku si všimni dlouhých fialových tyčinek. Kapary se sbírají ještě před rozkvětem. V Bibli21 je najdeš v poznámce k verši, ve kterém Kazatel popisuje stáří a ztrátu chuti.", ["mandlon"], [], []],
["fiky", "Fíky", "plants", "plodiny", ["1SA.25.18", "2KI.20.7"], "Sladké plody fíkovníku s mnoha drobnými zrníčky uvnitř.", "Čerstvý fík se snadno rozmáčkne. Usušené fíky se daly slisovat do placek a vzít na cestu. Abigail je přibalila k jídlu pro Davida. Ve stejném nákladu byly také rozinky.", ["figovnik", "rozinky", "abigajil", "david"], ["first-samuel"], []],
["rozinky", "Rozinky", "plants", "plodiny", ["1SA.25.18", "1SA.30.12"], "Sušené bobule vinné révy. Říká se jim také hrozinky.", "Při sušení z bobulí ubývá voda, slupka se svraští a sladká chuť vynikne. Davidovi muži dali rozinky vyčerpanému Egypťanovi, kterého našli na poli. Dostal také vodu, chléb a fíky.", ["vinna-reva", "vinice", "fiky", "david"], ["first-samuel"], []],
["aronova-hul", "Áronova hůl", "objects", "objects", ["NUM.17.18", "NUM.17.23", "HEB.9.4"], "Hůl, na které přes noc vyrostly květy a dozrály mandle.", "Mojžíš uložil ve stanu setkávání dvanáct holí se jmény představitelů kmenů. Druhý den měla právě Áronova hůl pupeny, květy i zralé mandle. Tak Bůh ukázal, koho vybral ke službě.", ["mandlon", "aron", "mojzis", "arch-staff"], ["numeri"], []],
["karmel", "Hora Karmel", "places", "nature", ["1KI.18.19", "1KI.18.44"], "Horský hřeben u Středozemního moře spojený s prorokem Elijášem.", "Elijáš tu vyzval lid, aby se rozhodl, komu bude sloužit. Po dlouhém suchu posílal svého služebníka vyhlížet směrem k moři. Až posedmé zahlédl malý obláček. Brzy se spustil déšť.", ["elijas", "achab", "arch-altar"], ["first-kings"], []],
["sarepta", "Sarepta", "places", "cities", ["1KI.17.9", "LUK.4.26"], "Město na pobřeží mezi Týrem a Sidonem, kde za sucha pobýval Elijáš.", "U městské brány potkal vdovu, která sbírala dříví. Požádal ji o vodu a kousek chleba. O mnoho let později připomněl setkání proroka a vdovy ze Sarepty také Ježíš.", ["elijas", "vdova-sarepta", "mestska-brana", "chleb"], ["first-kings"], []],
["kerit", "Potok Kerít", "places", "nature", ["1KI.17.3", "1KI.17.6", "1KI.17.7"], "Potok v oblasti Jordánu, u kterého se ukrýval Elijáš.", "Elijáš pil z potoka a havrani mu ráno i večer nosili jídlo. Když voda vyschla, Bůh ho poslal do Sarepty. Který dnešní potok to byl, nevíme jistě.", ["elijas", "havran", "jordán", "sarepta"], ["first-kings"], []],
["dotan", "Dótan", "places", "cities", ["GEN.37.17", "2KI.6.13", "2KI.6.17"], "Město, které spojuje dva příběhy z velmi různých dob.", "Josef u Dótanu našel bratry, kteří pásli stáda. O mnoho generací později tu pobýval prorok Elíša. Když město obklíčilo vojsko, Elíša se modlil, aby jeho služebník uviděl Boží ochranu.", ["josef", "elisa", "samari", "pastyr"], ["genesis", "elisa"], ["elisa"]],
["vinice", "Vinice", "life", "food", ["ISA.5.2", "MAT.21.33"], "Pozemek, na kterém lidé pěstují vinnou révu.", "Izajáš popisuje hospodáře, který odstranil kameny, vysadil révu a postavil strážní věž. Připravil také lis. Co všechno musel udělat ještě předtím, než sklidil první hrozen?", ["vinna-reva", "vinny-lis", "rozinky", "izajas", "achab"], [], []],
["vinny-lis", "Vinný lis", "life", "crafts", ["JDG.6.11", "MAT.21.33"], "Místo, kde lidé z hroznů získávali šťávu.", "V horní prohlubni lidé šlapali po hroznech. Šťáva odtékala do nižší nádrže. Gedeon se ve vinném lisu schoval s pšenicí, aby si ho nevšimli nepřátelé. Obilí se obvykle zpracovávalo na humně.", ["vinice", "humno", "gideon", "psenice"], [], []],
["humno", "Humno", "life", "food", ["RUT.3.2", "RUT.3.6"], "Pevná rovná plocha, kde se po sklizni oddělovalo zrní od klasů.", "Po vymlácení se směs zrna a lehkých zbytků vyhazovala do vzduchu. Vítr odnášel plevy a těžší zrní padalo zpět. Když se Rút vydala za Boázem, pracoval na humně s ječmenem.", ["rut", "boaz", "jecmen", "zen", "vinny-lis"], ["rut"], []],
["pec-chleb", "Pec na chleba", "life", "food", ["LEV.2.4", "LEV.2.5", "MAT.6.30"], "Pec, ve které se z těsta pekl chléb a placky.", "Některé pece měly podobu hliněného válce. Pekař přitiskl placku na rozpálenou vnitřní stěnu. Jiné pece vypadaly jinak. Všimni si, že Leviticus rozlišuje pečení v peci a přípravu jídla na pánvi.", ["chleb", "hrncirstvi", "psenice"], ["leviticus"], []]
];
const encNatureAliases={jehne:'beránek jehňátko jehňata',kuzle:'kůzlata kůzlátko',oslatko:'oslí mládě oslík',kapara:'kapary poupata',rozinky:'hrozinky sušené hrozny',humno:'mlat mlácení obilí plevy',dotan:'Dotan Dothan',kerit:'Kerit Karit',fiky:'fík sušené fíky'};
for(const [id,name,category,group,refs,short,detail,related,atlas,stories] of encNatureRows){
 const chapter=refs[0];
 const e={id,name,category,chapter,ref:encVerseLabel(chapter),short,detail,related,atlas,stories,aliases:encNatureAliases[id]||name,
 sources:refs.map(r=>[encVerseLabel(r),r]),art:'encyclopedia-'+category+'/'+id+'.webp',
 biblicalOrder:encWorldOrder(chapter),visualNote:['objects','places','life'].includes(category)?'Ilustrace ukazuje jednu z možných podob.':''};
 if(category!=='objects')e.illustratedGroup=group;
 encyclopediaEntries.push(e);
}
for(const [id,,,,,,,links] of encNatureRows){
 for(const key of links){
  const other=encyclopediaEntries.find(e=>e.id===key);
  if(other&&!other.related.includes(id))other.related.push(id);
 }
}
// Use the same Bible-order scale for both original and newly added pictures.
for(const e of encyclopediaEntries)if(['animals','plants'].includes(e.category))e.biblicalOrder=encWorldOrder(e.chapter);
