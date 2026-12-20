const encPerson = (name, id = '', note = '') => ({name, id, note});
const encFamily = (parents, children = [], note = '', maternal = false) => ({parents, children, note, maternal});
const encSingle = (name, id, note) => encFamily([encPerson(name, id, note)]);
const encNames = (...names) => names.map(name => encSingle(name));
const encLine = (...nodes) => nodes.reduceRight((child, node) => child ? {...node, children:[child]} : node, null);

const encAdam = encPerson('Adam', 'adam');
const encEva = encPerson('Eva', 'eva');
const encKain = encSingle('Kain', 'kain', 'Zemědělec');
const encSet = encSingle('Set', 'set');
const encNoe = encSingle('Noe', 'noe');
const encAbraham = encPerson('Abraham', 'abraham', 'Dříve Abram');
const encSara = encPerson('Sára', 'sara', 'Dříve Saraj');
const encIzak = encPerson('Izák', 'izak');
const encRebeka = encPerson('Rebeka', 'rebeka');
const encJakob = encPerson('Jákob', 'jakob', 'Také Izrael');
const encRut = encPerson('Rút', 'rut');
const encBoaz = encPerson('Boáz', 'boaz');
const encDavid = encPerson('David', 'david');
const encBatseba = encPerson('Batšeba', 'batseba');
const encMatthewNote = 'Matouš rozděluje rodokmen do tří období po čtrnácti pokoleních. Čáry sledují pořadí jmen v jeho seznamu. Mezi některými uvedenými jmény jiné biblické knihy zaznamenávají další generace.';

const encTrees = [
 {
  id:'rod-adam', name:'Od Adama k Noemovi', short:'Adam a Eva, Kainova rodina a Setova linie až k Noemovi.',
  ref:'Genesis 4–5', chapter:'GEN.5', art:'eden-chapter-2.webp', stories:['eden','kain','adamovi-potomci','noe'],
  sources:[['První rodina a Kainovi potomci','GEN.4'],['Setova linie k Noemovi','GEN.5'],['Noemův věk','GEN.9.29']],
  note:'Genesis jmenuje Kaina, Ábela a Seta. Adam měl i další syny a dcery. Jméno Kainovy ženy Bible neuvádí. V Kainově větvi je Chanoch a Lemech, v Setově větvi Enoch a Lámech. Podobná jména tu patří různým lidem.',
  branches:[
   {title:'Adam a Eva', roots:[encFamily([encAdam, encEva], [encKain, encSingle('Ábel','abel','Pastýř'), encSet])]},
   {title:'Kainova větev', roots:[
    encLine(encFamily([encPerson('Kain','kain'), encPerson('Kainova žena','','Jméno neznáme')]), ...encNames('Chanoch','Irad','Mechujael','Metušael'), encSingle('Lemech','','Kainova linie')),
    encFamily([encPerson('Lemech'),encPerson('Ada')],encNames('Jábal','Jubal')),
    encFamily([encPerson('Lemech'),encPerson('Cila')],[encSingle('Tubal-kain','tubal-kain'),encSingle('Naama','naama')])
   ]},
   {title:'Setova větev', roots:[encLine(encFamily([encAdam, encEva]), encSingle('Set','set','912 let'), encSingle('Enoš','enos','905 let'),
    encSingle('Kénan','','910 let'), encSingle('Mahalalel','','895 let'), encSingle('Járed','','962 let'), encSingle('Enoch','enoch','365 let, žil s Bohem'),
    encSingle('Metuzalém','metuzalem','969 let'), encSingle('Lámech','lamech-set','777 let, otec Noema'), encNoe)]}
  ]
 },
 {
  id:'rod-noe', name:'Noe a jeho synové', short:'Sem, Chám a Jáfet a jmenovaní synové jejich větví.',
  ref:'Genesis 6–10', chapter:'GEN.10', art:'noe-chapter-4.webp', stories:['noe','babel'],
  sources:[['Noemova rodina v arše','GEN.7.13'],['Noemovi synové po potopě','GEN.9.18'],['Přehled rodů','GEN.10']],
  note:'Genesis 10 představuje rodiny a starověké rody v jazyce rodokmenu. Přehled ukazuje Noemovy syny a jejich první generaci potomků. Biblické názvy některých rodů se shodují se jmény krajů.',
  branches:[
   {title:'Noemova rodina', roots:[encFamily([encPerson('Noe','noe'),encPerson('Noemova žena','noemova-zena','Jméno neznáme')],[encSingle('Sem','sem'),encSingle('Chám','cham'),encSingle('Jáfet','jafet')])]},
   {title:'Sem', roots:[encFamily([encPerson('Sem','sem','Také Šém')],encNames('Elam','Ašur','Arpakšad','Lud','Aram'))]},
   {title:'Chám', roots:[encFamily([encPerson('Chám','cham')],encNames('Habeš (Kúš)','Egypt','Put','Kanaán'))]},
   {title:'Jáfet', roots:[encFamily([encPerson('Jáfet','jafet')],encNames('Gomer','Magog','Madaj','Javan','Tubal','Mešek','Tiras'))]}
  ]
 },
 {
  id:'rod-abraham', name:'Abrahamova rodina', wholeFamily:true, short:'Synové Sáry, Hagar a Ketury a další generace Izákovy a Izmaelovy větve.',
  ref:'Genesis 16; 21; 25', chapter:'GEN.25', art:'abram-chapter-2.webp', stories:['abram','ladder','reunion'],
  sources:[['Hagar a Izmael','GEN.16'],['Sára a Izák','GEN.21'],['Ketura, Izmaelovi synové a dvojčata','GEN.25']],
  note:'Abrahamův rod je rozdělen do větví podle matek. Hagar byla v Sářině domácnosti zotročená. Její místo v této větvi ukazuje, že je Izmaelovou matkou. U Sáry sledujeme ještě Izákova dvojčata.',
  branches:[
   {title:'Sára a Izák', roots:[encFamily([encAbraham,encSara],[encFamily([encIzak,encRebeka],[encSingle('Ezau','ezau','Starší dvojče'),encSingle('Jákob','jakob','Mladší dvojče')])])]},
   {title:'Hagar a Izmael', roots:[encFamily([encAbraham,encPerson('Hagar','hagar')],[encFamily([encPerson('Izmael','izmael')],encNames('Nebajot','Kedar','Adbeel','Mibsam','Mišma','Duma','Massa','Chadad','Tema','Jetur','Nafiš','Kedma'))])]},
   {title:'Ketura a její synové', roots:[encFamily([encAbraham,encPerson('Ketura','ketura')],encNames('Zimran','Jokšan','Medán','Midián','Jišbak','Šuach'))]}
  ]
 },
 {
  id:'rod-jakob', name:'Jákobovy děti', wholeFamily:true, aliases:['Jákob a jeho dvanáct synů'], short:'Všech dvanáct synů, dcera Dína a Josefovi synové.',
  ref:'Genesis 29–30; 35; 41', chapter:'GEN.35', art:'family-chapter-1.webp', stories:['ladder','rachel','wedding','family','flight','jabbok','reunion'],
  sources:[['Jákob, Lea a Ráchel','GEN.29'],['Narození dětí včetně Díny','GEN.30'],['Benjamín a přehled synů','GEN.35'],['Josef a Asenat','GEN.41.50']],
  note:'Každá větev spojuje Jákoba s matkou příslušných dětí. Genesis 35 shrnuje dvanáct synů podle matek. Jmenovaná dcera Dína patří k větvi Ley a Josefovi synové pokračují ve větvi Ráchel.',
  branches:[
   {title:'Lea', roots:[encFamily([encJakob,encPerson('Lea','lea','V Bible21 také Léa')],[encSingle('Ruben','ruben','Prvorozený'),encSingle('Šimeon','simeon'),encSingle('Levi','levi'),encSingle('Juda','juda'),encSingle('Isachar','isachar'),encSingle('Zabulon','zabulon'),encSingle('Dína','dina','Dcera Ley a Jákoba')])]},
   {title:'Ráchel', roots:[encFamily([encJakob,encPerson('Ráchel','rachel')],[encFamily([encPerson('Josef','josef'),encPerson('Asenat','asenat')],[encSingle('Manases','manases','Prvorozený'),encSingle('Efraim','efraim')]),encSingle('Benjamín','benjamin','Nejmladší Jákobův syn')])]},
   {title:'Bilha', roots:[encFamily([encJakob,encPerson('Bilha','bilha','Ráchelina služebnice')],[encSingle('Dan','dan'),encSingle('Neftalí','neftali')])]},
   {title:'Zilpa', roots:[encFamily([encJakob,encPerson('Zilpa','zilpa','Leina služebnice')],[encSingle('Gád','gad'),encSingle('Ašer','aser')])]}
  ]
 },
 {
  id:'rod-rut', name:'Rút, Noemi a Boáz', short:'Rútina první rodina a větev od Rút a Boáze k Davidovi.',
  ref:'Rút 1; 4', chapter:'RUT.4', art:'book-ruth.webp', stories:[],
  sources:[['Noemina rodina v Moábu','RUT.1'],['Rút, Boáz a jejich potomci','RUT.4'],['Rút v Matoušově rodokmenu','MAT.1.5']],
  note:'Rút byla nejprve manželkou Machlona a snachou Noemi. V další větvi je Rút s Boázem. Jejich syna Obéda pomáhala vychovávat Noemi. Z Obédova rodu pochází David.',
  branches:[
   {title:'Noemina rodina', roots:[encFamily([encPerson('Elimelech','elimelech'),encPerson('Noemi','noemi')],[encFamily([encPerson('Machlon','machlon'),encRut]),encFamily([encPerson('Kiljon','kiljon'),encPerson('Orpa','orpa')])])]},
   {title:'Rút a Boáz', roots:[encLine(encFamily([encRut,encBoaz]),encSingle('Obéd','obed','Noemi byla jeho chůvou'),encSingle('Jišaj','jisaj','Davidův otec'),encFamily([encDavid]))]}
  ]
 },
 {
  id:'rod-mojzis', name:'Mojžíš, Áron a Miriam', short:'Rodiče tří sourozenců a rodiny Mojžíše a Árona.',
  ref:'Exodus 6; 18; Numeri 26', chapter:'NUM.26', art:'book-exodus.webp', stories:[],
  sources:[['Leviho rod a Áronovi synové','EXO.6'],['Sipořini synové','EXO.18.2'],['Miriam a její sourozenci','NUM.26.59']],
  note:'Numeri 26 jmenuje Miriam společně s Áronem a Mojžíšem a uvádí také rodiče. Exodus přidává další větve rodiny. V přehledu uvidíš Mojžíšovy syny i Áronovy syny.',
  branches:[
   {title:'Společná rodina', roots:[encFamily([encPerson('Amram','amram'),encPerson('Jochebed','jochebed')],[encSingle('Miriam','miriam'),encSingle('Áron','aron'),encSingle('Mojžíš','mojzis')])]},
   {title:'Mojžíš a Sipora', roots:[encFamily([encPerson('Mojžíš','mojzis'),encPerson('Sipora','sipora','Jetrova dcera')],[encSingle('Geršom','gersom-mojzis'),encSingle('Eliezer','eliezer-mojzis')])]},
   {title:'Áron a Elišeba', roots:[encFamily([encPerson('Áron','aron'),encPerson('Elišeba','eliseba')],[encSingle('Nádab','nadab'),encSingle('Abihu','abihu'),encFamily([encPerson('Eleazar','eleazar-aron'),encPerson('Putielova dcera','putielova-dcera')],[encSingle('Pinchas','pinchas')]),encSingle('Itamar','itamar')])]}
  ]
 },
 {
  id:'rod-david', name:'David a jeho rodina', short:'Davidovi vybraní potomci a dvě větve pokračující v evangeliích.',
  ref:'1. Paralipomenon 3; Matouš 1; Lukáš 3', chapter:'1CH.3', art:'encyclopedia-people/david.webp', stories:['mefiboset'],
  sources:[['Davidovy děti','1CH.3'],['David a Batšeba','2SA.12.24'],['Šalomoun v rodokmenu u Matouše','MAT.1.6'],['Nátan v rodokmenu u Lukáše','LUK.3.31']],
  note:'V Hebronu 1. Paralipomenon jmenuje šest Davidových synů a uvádí jejich matky. V Jeruzalémě zde zobrazujeme čtyři syny Batšeby. Ve zbytku kapitoly jsou další Davidovy děti včetně Támar.',
  branches:[
   {title:'Synové v Hebronu', roots:[
    encFamily([encDavid,encPerson('Achinoam')],encNames('Amnon')),encFamily([encDavid,encPerson('Abigail','abigajil')],encNames('Daniel')),
    encFamily([encDavid,encPerson('Maaka')],encNames('Abšalom')),encFamily([encDavid,encPerson('Chagita')],encNames('Adoniáš')),
    encFamily([encDavid,encPerson('Abitala')],encNames('Šefatiáš')),encFamily([encDavid,encPerson('Egla')],encNames('Jitream'))
   ]},
   {title:'Batšebina větev', roots:[encFamily([encDavid,encBatseba],[...encNames('Šamua','Šobab'),encSingle('Nátan','','V Lukášově rodokmenu'),encSingle('Šalomoun','salomoun','V Matoušově rodokmenu')])]}
  ]
 },
 {
  id:'rod-jezis', name:'Ježíšův rodokmen podle Matouše', short:'Všechna jména z Matoušova rodokmenu v jeho třech obdobích.',
  ref:'Matouš 1,1–17', chapter:'MAT.1', art:'memory-15.webp', stories:[],
  sources:[['Celý Matoušův rodokmen','MAT.1'],['Marie a narození Ježíše','MAT.1.16'],['Rodokmen podle Lukáše','LUK.3.23']],
  note:encMatthewNote + ' Josef je zobrazen jako Mariin manžel. Svislá větev vedoucí k Ježíši vychází od Marie podle Matouše 1,16. Lukáš sleduje samostatný rodokmen a u Davida pokračuje přes Nátana.',
  branches:[
   {title:'Od Abrahama k Davidovi', roots:[encLine(encFamily([encAbraham,encSara]),encFamily([encIzak,encRebeka]),encFamily([encJakob]),
    encFamily([encPerson('Juda','juda'),encPerson('Támar','tamar')],[encLine(...encNames('Peres','Checron','Ram','Aminadab','Nachšon'),
     encFamily([encPerson('Salmon'),encPerson('Rachab','rachab')]),encFamily([encBoaz,encRut]),encSingle('Obéd','obed'),encSingle('Jišaj','jisaj'),encFamily([encDavid])),encSingle('Zerach')],
     'Matouš u Judy připomíná také jeho bratry.'))]},
   {title:'Od Davida k vyhnanství', roots:[encLine(encFamily([encDavid,{...encBatseba,note:'V Matouši Uriášova žena'}]),encSingle('Šalomoun','salomoun'),
    encSingle('Rechoboám','rechoboam'),...encNames('Abiáš','Asa','Jošafat','Jehoram','Uziáš','Jotam','Achaz'),encSingle('Ezechiáš','chizkijas','Také Chizkijáš'),...encNames('Menaše','Amon'),encSingle('Jošiáš','josias'),
    encSingle('Jekoniáš','','Matouš zde připomíná také jeho bratry.'))]},
   {title:'Od vyhnanství k Ježíši', roots:[encLine(...encNames('Jekoniáš','Šealtiel','Zerubábel','Abihud','Eliakim','Azor','Sádok','Achim','Eliud','Eleazar','Matan'),
    encSingle('Jákob','','Josefův otec'),encFamily([encPerson('Josef','josef-marie','Mariin manžel'),encPerson('Marie','marie','Ježíšova matka')],
     [encSingle('Ježíš Kristus','jezis')],'Matouš říká, že se Ježíš narodil z Marie.',true))]}
  ]
 }
];

// The two households of Lemech belong to the sixth generation from Cain.
encTrees[0].branches[1].roots.slice(1).forEach(root=>root.level=6);
// Separate lines for extended family. Only explicit IDs link namesakes to their own profiles.
const encKinTree = id => encTrees.find(t=>t.id===id);
const encMosesTree=encKinTree('rod-mojzis');
encMosesTree.branches.push({title:'Od Jákoba k Mojžíšovi',roots:[encLine(
 encFamily([encJakob,encPerson('Lea','lea')]),encSingle('Levi','levi'),encSingle('Kehat','kehat'),
 encFamily([encPerson('Amram','amram'),encPerson('Jochebed','jochebed')]),
 encSingle('Mojžíš','mojzis'))]});
encMosesTree.sources.push(['Od Leviho k Amramovi','EXO.6.16'],['Lea a Levi','GEN.29.34']);
const encDavidTree=encKinTree('rod-david');
encDavidTree.branches.unshift({title:'Od Rút k Davidovi',roots:encKinTree('rod-rut').branches[1].roots});
encDavidTree.sources.push(['Davidovi předkové','RUT.4.17']);
encDavidTree.short='Davidovi předkové, šest synů z Hebronu a čtyři synové Batšeby.';
encTrees.splice(4,0,{
 id:'rod-rebeka',name:'Rebeka a Lában',short:'Jak byli příbuzní Jákob, Lea a Ráchel?',
 ref:'Genesis 22,20–23 a 24,15–29 a 29,10–16',chapter:'GEN.29',art:'rachel-chapter-3.webp',stories:['ladder','rachel','wedding','family'],
 sources:[['Náchor a Milka','GEN.22.20'],['Betuelova dcera Rebeka','GEN.24.15'],['Rebečin bratr Lában','GEN.24.29'],['Lábanovy dcery','GEN.29.16']],
 note:'Rebeka a Lában byli sourozenci. Pro Jákoba byl tedy Lában strýcem a jeho dcery Lea a Ráchel byly Jákobovy sestřenice. Z Náchorovy rodiny tu sledujeme jen Betuelovu větev.',
 branches:[{title:'Betuelovi potomci',roots:[encFamily([encPerson('Betuel','betuel')],[
 encFamily([encRebeka,encIzak],[encSingle('Ezau','ezau'),encSingle('Jákob','jakob')]),
 encFamily([encPerson('Lában','laban')],[encSingle('Lea','lea'),encSingle('Ráchel','rachel')])])]},
 {title:'Od Náchora k Rebece',roots:[encLine(encFamily([encPerson('Náchor','nachor'),encPerson('Milka','milka')]),encSingle('Betuel','betuel'),encSingle('Rebeka','rebeka'))]}]
});
encTrees.splice(encTrees.length-1,0,{
 id:'rod-saul',name:'Saul, Jonatan a Mefíbóšet',short:'Čtyři generace Saulovy rodiny od krále po jeho pravnuka.',
 ref:'1. Samuelova 14,49 a 2. Samuelova 9',chapter:'2SA.9',art:'royal-mefiboset-chapter-3.webp',stories:['mefiboset'],
 sources:[['Saulovy děti','1SA.14.49'],['Jonatanův syn','2SA.4.4'],['Mefíbóšet u Davidova stolu','2SA.9.7'],['Mefíbóšetův syn','2SA.9.12']],
 note:'Sledujeme jednu větev Saulova rodu. David byl Jonatanův přítel. Když přijal jeho syna ke svému stolu, dodržel dávný slib. Mefíbóšetovým dědečkem byl Saul.',
 branches:[{title:'Jonatanova větev',roots:[encLine(encSingle('Saul','saul','Král Izraele'),encSingle('Jonatan','jonatan','Davidův přítel'),encSingle('Mefíbóšet','mefiboset','Saulův vnuk'),encSingle('Míka','mika-mefiboset','Saulův pravnuk'))]}]
});
function encTreePeople(nodes) {
 return nodes.flatMap(node => [...node.parents, ...encTreePeople(node.children)]);
}

// Register the trees with the same catalogue and deep links as other entries.
encyclopediaCategories.push(['genealogy','🌳','Rodokmeny']);
for(const tree of encTrees) {
 const people = tree.branches.flatMap(branch => encTreePeople(branch.roots));
 const aliases = [...(tree.aliases || []), ...tree.branches.map(branch => branch.title), ...people.flatMap(person => [person.name, person.note])];
 encyclopediaEntries.push({id:tree.id, category:'genealogy', name:tree.name, aliases:aliases.join(' '), short:tree.short,
  detail:tree.note, ref:tree.ref, chapter:tree.chapter, art:tree.art, stories:tree.stories, atlas:[], related:[], tree});
}

function encTreePerson(person) {
 const entry = person.id && encyclopediaEntries.find(entry => entry.id === person.id && !entry.tree);
 const portrait=typeof encPersonThumb==='function'?encPersonThumb(entry):'';
 const content = `${portrait}<strong>${escapeHtml(person.name)}</strong>${person.note ? `<small>${escapeHtml(person.note)}</small>` : ''}`;
 return entry
  ? `<button type="button" class="enc-tree-person linked" data-page="encyclopedia-entry" data-id="${escapeHtml(entry.id)}">${content}<span class="enc-tree-link-icon" aria-hidden="true">›</span></button>`
  : `<div class="enc-tree-person">${content}</div>`;
}

function encTreeNode(node) {
 return `<li class="enc-tree-node${node.maternal ? ' is-maternal' : ''}">
  <div class="enc-tree-parents${node.parents.length > 1 ? ' is-pair' : ''}">${node.parents.map(encTreePerson).join('')}</div>
  ${node.children.length ? `<ul class="enc-tree-children">${node.children.map(encTreeNode).join('')}</ul>` : ''}
 </li>`;
}

function encTreeSummary(nodes,depth=1) {
 return nodes.map(node => `
  <section class="enc-tree-family-card"><div class="kin-level">${node.level||depth}. generace</div>
   <div class="enc-tree-summary-parents">${node.parents.map(encTreePerson).join('')}</div>
   ${node.note ? `<p>${escapeHtml(node.note)}</p>` : ''}
   ${node.children.length ? `<h3>${node.maternal ? 'Syn Marie' : node.children.some(c=>c.parents.length>1) ? 'Děti a jejich partneři' : node.children.length === 1 ? 'Dítě' : 'Děti'}</h3>
    <div class="enc-tree-summary-children">${node.children.map(child => '<div class="kin-child">'+child.parents.map(encTreePerson).join('<span> a </span>')+'</div>').join('')}</div>` : ''}
  </section>${encTreeSummary(node.children.filter(child => child.children.length),depth+1)}`).join('');
}

function encTreeWholeFamily(branches) {
 const families = branches.map(branch => branch.roots[0]);
 const father = families[0].parents[0];
 return `
  <div class="enc-tree-all">
   <div class="enc-tree-all-parent">${encTreePerson(father)}</div>
   <ul class="enc-tree-all-branches" role="list">${families.map((family,index) => {
    const mother = family.parents[1];
    const count = family.children.length;
    const label = count === 1 ? 'dítě' : count >= 2 && count <= 4 ? 'děti' : 'dětí';
    return `<li class="enc-tree-all-branch">
     ${encTreePerson({...mother, note:`${count} ${label}`})}
     <ul class="enc-tree-all-children" role="list">${family.children.map(child =>
      `<li>${encTreePerson({...child.parents[0], note:''})}</li>`).join('')}</ul><button class="kin-open" data-kin-open="${index}">Větev · ${escapeHtml(mother.name)} →</button>
    </li>`;
   }).join('')}</ul>
  </div>`;
}

const encTreeViews=new Map();
function encTreeControls(page, tree) {
 const viewport = page.querySelector('.enc-tree-viewport');
 const world = page.querySelector('.enc-tree-world');
 const diagram = page.querySelector('.enc-tree-diagram');
 const overview = page.querySelector('.enc-tree-overview');
 const wholeFamily = page.querySelector('.enc-tree-whole-family');
 const branchSelect = page.querySelector('#enc-tree-branch');
 const branchLabel = branchSelect.closest('label');
 const help = page.querySelector('#enc-tree-help');
 const zoomTools = page.querySelector('.enc-tree-toolbar');
 const meter = page.querySelector('[data-enc-zoom-value]');
 const zoomIn = page.querySelector('[data-enc-zoom="in"]');
 const zoomOut = page.querySelector('[data-enc-zoom="out"]');
 const modeButtons = page.querySelectorAll('[data-enc-tree-mode]');
 const padding = 12;
 const minZoom = .08;
 const maxZoom = 2;
 const saved=encTreeViews.get(tree.id);
 let branchIndex = saved?.branchIndex??0;
 const finder=page.querySelector('[data-kin-find]');
 const results=page.querySelector('[data-kin-results]');
 let target='';
 branchSelect.value=String(branchIndex);
 let zoom = 1;
 let mode = saved?.mode || (tree.wholeFamily ? 'family' : 'overview');
 let diagramLeft = padding;
 let diagramWidth = 0;
 let diagramHeight = 0;
 let drag;

 function draw(zoomLevel, reset = false) {
  const cx = (viewport.scrollLeft + viewport.clientWidth / 2 - diagramLeft) / zoom;
  const cy = (viewport.scrollTop + viewport.clientHeight / 2 - padding) / zoom;
  zoom = Math.max(minZoom, Math.min(maxZoom, zoomLevel));
  const worldWidth = Math.max(viewport.clientWidth, Math.ceil(diagramWidth * zoom) + 2 * padding);
  diagramLeft = (worldWidth - diagramWidth * zoom) / 2;
  // The untransformed diagram stays inside this measured scroll area at every zoom level.
  world.style.width = `${worldWidth}px`;
  world.style.height = `${Math.ceil(diagramHeight * zoom) + 2 * padding}px`;
  diagram.style.left = `${diagramLeft}px`;
  diagram.style.transform = `scale(${zoom})`;
  viewport.scrollLeft = reset ? (worldWidth - viewport.clientWidth) / 2 : diagramLeft + cx * zoom - viewport.clientWidth / 2;
  viewport.scrollTop = reset ? 0 : padding + cy * zoom - viewport.clientHeight / 2;
  meter.textContent = `${Math.round(zoom * 100)} %`;
  zoomIn.disabled = zoom >= maxZoom;
  zoomOut.disabled = zoom <= minZoom;
 }

 function show() {
  encTreeViews.set(tree.id,{mode,branchIndex});
  branchSelect.value=String(branchIndex);
  const showingDiagram = mode === 'diagram';
  const showingFamily = mode === 'family';
  modeButtons.forEach(button => button.setAttribute('aria-pressed', String(mode === button.dataset.encTreeMode)));
  viewport.hidden = !showingDiagram;
  zoomTools.hidden = !showingDiagram;
  overview.hidden = mode !== 'overview';
  branchLabel.hidden = showingFamily || tree.branches.length===1;
  if(wholeFamily) wholeFamily.hidden = !showingFamily;
  help.textContent = showingFamily
   ? 'Pod jménem každé matky vidíš její děti. V režimu Po rodinách najdeš podrobnosti. Zelená karta otevře heslo.'
   : showingDiagram
    ? 'Propojené dvojice jsou na stejné úrovni. Čára dolů vede k dětem. Strom lze posouvat do stran i nahoru a dolů. Zelená karta otevře heslo.'
    : 'Rodiče jsou nahoře, děti pod nimi. Větve můžeš přepínat v nabídce. Zelená karta otevře heslo.';
  if(showingFamily) return;
  const {roots} = tree.branches[branchIndex];
  if(showingDiagram) {
   diagram.innerHTML = `<ul class="enc-tree-root">${roots.map(encTreeNode).join('')}</ul>`;
   diagramWidth = diagram.offsetWidth;
   diagramHeight = diagram.offsetHeight;
   draw(Math.max(.72,Math.min(1,(viewport.clientWidth-2*padding)/diagramWidth)),true);
  } else {
   overview.innerHTML = encTreeSummary(roots);
  }
 }

 page.addEventListener('click',event=>{
  const b=event.target.closest('[data-kin-open]');
  if(!b)return;
  branchIndex=Number(b.dataset.kinOpen);mode='overview';show();
  branchSelect.scrollIntoView({block:'center'});
 });
 finder.addEventListener('input',()=>{
  const q=encNorm(finder.value).trim();
  results.hidden=!q;
  if(!q){results.innerHTML='';return;}
  const options=tree.branches.flatMap((branch,i)=>[...new Set(encTreePeople(branch.roots).map(p=>p.name))].filter(name=>encNorm(name).includes(q)).map(name=>({i,name,title:branch.title})));
  results.innerHTML=options.map(({i,name,title})=>`<button type="button" data-kin-match="${i}"><strong>${escapeHtml(name)}</strong> · ${escapeHtml(title)} →</button>`).join('')||'Takové jméno v tomto rodokmenu není.';
 });
 results.addEventListener('click',event=>{
  const b=event.target.closest('[data-kin-match]');if(!b)return;
  target=b.querySelector('strong').textContent;branchIndex=Number(b.dataset.kinMatch);mode='overview';
  finder.value='';results.hidden=true;show();
  const matches=[...overview.querySelectorAll('.enc-tree-person')].filter(el=>el.querySelector('strong').textContent===target);
  matches.forEach(el=>el.classList.add('kin-hit'));
  matches[0]?.scrollIntoView({block:'center'});
 });
 branchSelect.addEventListener('change', event => {
  branchIndex = Number(event.target.value);
  show();
 });
 modeButtons.forEach(button => button.addEventListener('click', () => {
  if(mode === button.dataset.encTreeMode) return;
  mode = button.dataset.encTreeMode;
  show();
 }));
 zoomTools.addEventListener('click', event => {
  const action = event.target.closest('[data-enc-zoom]')?.dataset.encZoom;
  if(action === 'fit') draw(Math.min(1, (viewport.clientWidth - 2 * padding) / diagramWidth), true);
  if(action === 'reset') draw(1, true);
  if(action === 'in') draw(zoom * 1.25);
  if(action === 'out') draw(zoom / 1.25);
 });

 viewport.addEventListener('pointerdown', event => {
  if(event.pointerType !== 'mouse' || event.button !== 0 || event.target.closest('button, a')) return;
  if(viewport.scrollWidth <= viewport.clientWidth && viewport.scrollHeight <= viewport.clientHeight) return;
  drag = {x:event.clientX, y:event.clientY, left:viewport.scrollLeft, top:viewport.scrollTop};
  viewport.setPointerCapture(event.pointerId);
  viewport.classList.add('is-dragging');
 });
 viewport.addEventListener('pointermove', event => {
  if(!drag) return;
  viewport.scrollLeft = drag.left + drag.x - event.clientX;
  viewport.scrollTop = drag.top + drag.y - event.clientY;
 });
 viewport.addEventListener('lostpointercapture', () => {
  drag = undefined;
  viewport.classList.remove('is-dragging');
 });
 const observer = new ResizeObserver(() => {
  if(!page.isConnected) {
   observer.disconnect();
   return;
  }
  if(!viewport.hidden && diagramWidth) draw(zoom);
 });
 observer.observe(viewport);
 show();
}

function encTreeLinks(id) {
 const matches = encTrees.filter(tree => tree.branches.some(branch => encTreePeople(branch.roots).some(person => person.id === id)));
 return matches.length ? `<section class="detail-box enc-links"><h2>Rodokmeny</h2>${matches.map(tree =>
  `<button class="btn alt" data-page="encyclopedia-entry" data-id="${tree.id}">${escapeHtml(tree.name)} →</button>`).join('')}</section>` : '';
}

function renderEncyclopediaTree(tree) {
 const sources = tree.sources.map(([label,chapter]) => `<a class="btn alt" href="${encBibleUrl(chapter)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)} ↗</a>`).join('');
 const related = encTrees.filter(other => other !== tree);
 app.innerHTML = `
  <div class="page-head"><button class="back" data-page="encyclopedia">← Zpět do encyklopedie</button></div>
  <article class="enc-tree-page">
   <header class="enc-tree-hero"><span class="eyebrow">BIBLICKÉ RODOKMENY</span><h1>${escapeHtml(tree.name)}</h1>
    <p>${escapeHtml(tree.short)}</p><small>${escapeHtml(tree.ref)}</small></header>
   <section class="enc-tree-board" aria-label="Zobrazení rodokmenu">
    <div class="kin-lookup"><input type="text" inputmode="search" data-kin-find aria-label="Najít jméno v rodokmenu" placeholder="Najít jméno ve všech větvích…" autocomplete="off"><div data-kin-results aria-live="polite" hidden></div></div>
    <div class="enc-tree-options">
     <div class="enc-tree-modes" role="group" aria-label="Způsob zobrazení">
      ${tree.wholeFamily ? '<button type="button" data-enc-tree-mode="family" aria-pressed="false">Celá rodina</button>' : ''}
      <button type="button" data-enc-tree-mode="diagram" aria-pressed="false">Strom</button>
      <button type="button" data-enc-tree-mode="overview" aria-pressed="false">Po rodinách</button>
     </div>
     <label for="enc-tree-branch">Větev <select id="enc-tree-branch">${tree.branches.map((branch,index) => `<option value="${index}">${escapeHtml(branch.title)}</option>`).join('')}</select></label>
    </div>
    <div class="enc-tree-toolbar" role="group" aria-label="Přiblížení stromu" hidden>
     <button type="button" data-enc-zoom="out" aria-label="Oddálit rodokmen">−</button>
     <span data-enc-zoom-value aria-live="polite">100 %</span>
     <button type="button" data-enc-zoom="in" aria-label="Přiblížit rodokmen">+</button>
     <button type="button" data-enc-zoom="reset" aria-label="Původní velikost">Obnovit</button>
     <button type="button" data-enc-zoom="fit">Na šířku</button>
    </div>
    <div class="enc-tree-viewport" tabindex="0" role="region" aria-label="Posouvatelný strom" aria-describedby="enc-tree-help" hidden>
     <div class="enc-tree-world"><div class="enc-tree-diagram"></div></div>
    </div>
    <div class="enc-tree-overview" hidden></div>
    ${tree.wholeFamily ? `<div class="enc-tree-whole-family" hidden>${encTreeWholeFamily(tree.branches)}</div>` : ''}
    <p class="enc-tree-legend" id="enc-tree-help"></p>
   </section>
   ${encReadBlock('Jak rodokmen číst', tree.note)}
   <section class="detail-box enc-links"><h2>Biblické zdroje</h2>${sources}</section>
   <section class="detail-box"><h2>Další rodokmeny</h2><div class="enc-related">${related.map(other =>
    `<button type="button" data-page="encyclopedia-entry" data-id="${other.id}">${escapeHtml(other.name)} →</button>`).join('')}</div></section>
  </article>`;
 encTreeControls(app.querySelector('.enc-tree-page'), tree);
}
