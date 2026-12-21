// Public app catalogue only. Personal annotations stay in the local dashboard.
const fs=require('node:fs'),vm=require('node:vm');
process.chdir(require('node:path').resolve(__dirname,'..'));
const ctx=require('./load-content.cjs')();
const run=s=>vm.runInContext(s,ctx);
const src=fs.readFileSync('app.js','utf8');
const cards=run('(()=>{const counts=quickGameCounts();return '+src.split('function renderExpandedPlayHub(){')[1].split('const cards=')[1].split('];')[0]+']})()');
const modes=new Map([...src.split('function renderBookGames(id)')[1].split('app.innerHTML')[0].matchAll(/\{id:'([^']+)',icon:'[^']+',title:'([^']+)',desc:'([^']+)'/g)].map(m=>[m[1],[m[2],m[3]]]));
const items=[];
function add(id,section,group,title,detail,phase='live',next=''){
 items.push({id,section,group,title,detail,phase,next});
}
for(const [id,,name,d,,,,,,count] of cards)add('game:'+id,'Hry','Herna',name,[d,count].filter(Boolean).join(' · '),'live','Odehrát celé kolo na mobilu a zkontrolovat výsledek.');
for(const [id,,name,d] of run('bdPlannedGames'))add('game:'+id,'Hry','Připravujeme',name,d,'card','Upřesnit pravidla a připravit první hratelné kolo.');
for(const [id,[name,d]] of modes)add('mode:'+id,'Hry','Učení knih',name,d);
for(const s of run('stories.map(s=>({id:s.id,name:s.name,ref:s.ref,q:s.questions.length,b:bibleBooks[bdBookIdsForStory(s)[0]].name,e:bdEntriesForStory(s.id).length,m:atlasEntries().filter(x=>x.id===s.id).map(x=>x.title)}))')){
 add('story:'+s.id,'Příběhy',s.b,s.name,s.ref+' · Kvíz ('+s.q+') · Hesla ('+s.e+') · Časová osa · '+(s.m.length?'Mapa – '+s.m.join(', '):'Bez přímé mapy'),'live',s.m.length?'Prověřit návaznosti při čtení.':'Zvážit, zda příběh potřebuje vlastní mapu.');
}
for(const [i,b] of run('bibleBooks').entries())add('book:'+run('bdHistoryBookCodes')[i],'Knihy',b.group,b.name,('Kapitoly s průvodcem: '+([50,40,27][i]??run('detailedBookGuide(bibleBooks['+i+'].name)?.chapters.flatMap(x=>x[1]).length||0'))+' · ')+run('stories.filter(s=>bdBookIdsForStory(s).includes('+i+')).length')+' příběhů · '+run('atlasEntries().filter(x=>x.index==='+i+').length')+' položek atlasu · '+b.summary);
for(const e of run('encyclopediaEntries.map(e=>({id:e.id,title:e.name,group:encCategoryInfo(e.category)[2],detail:[e.ref,e.art?"Ilustrace":"",e.lesson?"Kvíz":"",encSounds.includes(e.id)?"Zvuk":"",e.stories.length+" příběhů"].filter(Boolean).join(" · ")}))'))add('entry:'+e.id,'Encyklopedie',e.group,e.title,e.detail);
for(const m of run('atlasEntries()'))add('map:'+m.id,'Atlas',m.book,m.title,m.file);
for(const e of run('bdHistoryEvents'))add('event:'+e.id,'Časová osa',run('bdHistoryPeriods').find(x=>x.id===e.period).title,e.title,e.ref+' · '+(e.story?'Propojený příběh':'Bez přímého příběhu')+(e.art?' · Ilustrace':''),'live',e.story?'':'Zvážit samostatný příběh.');
if(new Set(items.map(x=>x.id)).size!==items.length||!modes.size||!cards.length)throw Error('Zkontroluj katalog');
const version=fs.readFileSync('index.html','utf8').match(/verze (V\d+)/)[1];
fs.writeFileSync('project-inventory.json',JSON.stringify({version,items},null,1)+'\n');
