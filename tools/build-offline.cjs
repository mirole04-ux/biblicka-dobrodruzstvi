// Generate the optional offline asset inventory from the actual checked-out repository.
const fs=require('fs'),path=require('path'),crypto=require('crypto'),vm=require('node:vm');
function revision(f){const data=fs.readFileSync(f);return crypto.createHash('sha1').update('blob '+data.length+'\0').update(data).digest('hex');}
const root=path.resolve(__dirname,'..');
function classify(p){if(/encyclopedia-|^assets\/tile-encyclopedia/.test(p))return 'encyclopedia';if(/(?:^assets\/map-|[-]map\.|-map-|workshop|sanctuary)/.test(p))return 'atlas';if(/(?:^assets\/(?:tile-|book-)|^icon)/.test(p))return 'books';if(/(?:comic|chapter|cover|hero|elisha-)/.test(p))return 'stories';return 'games';}
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);}
const files=walk(path.join(root,'assets')).filter(f=>/\.(webp|png|jpe?g|svg|gif|avif|mp3|ogg|woff2?)$/i.test(f));
for(const f of ['icon-192.png','icon-512.png','icon.svg'])if(fs.existsSync(path.join(root,f)))files.push(path.join(root,f));
if(fs.existsSync(path.join(root,'questions')))files.push(...walk(path.join(root,'questions')).filter(f=>f.endsWith('.json')));
// Read the actual Encyclopedia registrations, in the same order as the page.
const ctx=require('./load-content.cjs')();
const libraryImages=new Set(vm.runInContext("encyclopediaEntries.flatMap(e=>[e.art,...Object.values(e.portraitSource?.ageVariants||{})]).filter(Boolean).map(s=>'assets/'+s.split('?')[0])",ctx));
for(const p of libraryImages)if(!fs.existsSync(path.join(root,p)))throw Error('Missing Encyclopedia illustration: '+p);
const bookImages=new Set(vm.runInContext("Object.keys(prophetGuides).map(name=>'assets/'+bookArtFile(bibleBooks.find(b=>b.name===name)))",ctx));
const data={version:2,inventory:'repository',files:files.map(f=>{let p=path.relative(root,f).split(path.sep).join('/');const group=classify(p);const also=[];if(group!=='encyclopedia'&&libraryImages.has(p))also.push('encyclopedia');if(group!=='books'&&bookImages.has(p))also.push('books');return {path:p,group,...(also.length?{also}:{}),bytes:fs.statSync(f).size,revision:revision(f)};}).sort((a,b)=>a.path.localeCompare(b.path))};
fs.writeFileSync(path.join(root,'offline-manifest.json'),JSON.stringify(data,null,2)+'\n');console.log('Offline inventory:',data.files.length,'files');

// Keep the public catalogue in sync with the offline build.
require('./project-inventory.cjs');
