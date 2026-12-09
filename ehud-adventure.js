'use strict';
let ehudChapter=0;
const ehudChapters=[
 {title:'Když svoboda zmizí',paragraphs:[
 'Kdysi dostali Izraelité do správy zemi, v níž mohli žít svobodně. V době soudců však znovu a znovu zapomínali na Hospodina. Tentokrát je začal utlačovat moábský král Eglón. Spojil se s dalšími národy, získal převahu a Izraelité mu sloužili osmnáct let.',
 'Představ si, že hospodaříš na malém poli, ale část úrody musíš odevzdat cizím vládcům. Lidé měli strach a cítili, že jejich síly nestačí. Nebyla to jen jedna nepříjemná zima. V Bibli je výslovně uvedeno dlouhých osmnáct let.',
 'Nakonec volali k Hospodinu o pomoc. Bible nepopisuje každou rodinu ani všechny jejich rozhovory. Známe však klíčovou zprávu: Hospodin jim dal zachránce, muže jménem Ehúd z kmene Benjamin.',
 'Ehúd byl neobvyklý tím, že používal levou ruku. To samo o sobě z něj nedělalo lepšího ani horšího člověka. V příběhu však tato vlastnost sehrála důležitou roli.'
 ],points:[{x:21,y:36,title:'Moábci',text:'Moáb byl sousední národ východně od Mrtvého moře. Soudců 3 popisuje období moábské nadvlády nad Izraelity.'},{x:78,y:27,title:'Osmnáct let',text:'Bible uvádí dobu útlaku osmnáct let (Sd 3,14). Neznáme přesný rok všech událostí.'}]},
 {title:'Zpráva pro krále',paragraphs:[
 'Izraelité posílali moábskému králi pravidelný poplatek. Tentokrát jej měl předat právě Ehúd. Na první pohled to mohla být obyčejná cesta s dary. On však připravil nečekaný plán.',
 'Pod šaty měl ukrytý krátký dvojsečný meč na pravém boku. Protože byl levák, mohl jej vytáhnout levou rukou. Bible tuto zvláštnost zmiňuje, ale nenabízí přesný popis všech bezpečnostních opatření u královského dvora.',
 'Ehúd doprovodil posly s dary ke králi Eglónovi. Král dar přijal a poslové se vydali zpět. U kamenů poblíž Gilgálu se Ehúd rozhodl vrátit. Přednesl králi, že pro něj má tajné poselství.',
 'Král nařídil, aby ostatní odešli. Tím začala nejnebezpečnější chvíle celé výpravy.'
 ],points:[{x:72,y:28,title:'Daň a poplatek',text:'Tribut neboli povinný poplatek byl běžnou součástí nadvlády vítězného krále nad podřízeným národem.'},{x:26,y:71,title:'Proč pravý bok?',text:'Soudců 3,16 uvádí, že Ehúd nosil zbraň na pravém stehně. Pro leváka to mělo praktický význam.'}]},
 {title:'Odvážný plán a útěk',paragraphs:[
 'V horní místnosti byli nyní jen Ehúd a král Eglón. Ehúd řekl, že má poselství od Boha. Král se postavil a v tu chvíli Ehúd vytasil skrytou zbraň.',
 'Biblický text popisuje, že Ehúd krále Eglóna usmrtil. Je to násilná událost z doby soudců, nikoli návod, jak máme dnes řešit spory. V dětském komiksu zachováváme hlavní děj, ale samotný útok nezobrazujeme.',
 'Ehúd potom opustil místnost, zamkl dveře a podařilo se mu uniknout. Královi služebníci dlouho čekali a myslili si, že panovník chce být sám. Teprve později zjistili, co se stalo.',
 'Když služebníci pátrali po králi, Ehúd už byl daleko. Z úspěšného útěku se ale teprve měla stát záchrana jeho lidu.'
 ],points:[{x:27,y:30,title:'Královská horní místnost',text:'Text mluví o soukromé horní místnosti. Podrobnosti její architektury neznáme; obrázek je jen umělecké ztvárnění.'},{x:75,y:72,title:'Násilná doba',text:'Příběh se odehrává v období bojů a útlaku. Není správné vyvozovat z něj, že násilí je běžný způsob řešení dnešních problémů.'}]},
 {title:'Polnice a cesta ke svobodě',paragraphs:[
 'Ehúd se dostal do bezpečí a přišel k Efrajimskému pohoří. Tam zatroubil na polnici, aby svolal Izraelity. „Pojďte za mnou,“ vyzval je. Bible vysvětluje, že jim Hospodin vydal nepřátele do rukou.',
 'Izraelité obsadili důležité brody přes Jordán, aby zabránili Moábcům v ústupu. Pak následoval boj. Biblický text zaznamenává izraelské vítězství a konec moábské nadvlády.',
 'Po těchto událostech měla země pokoj osmdesát let. To je velmi dlouhá doba — mnohé děti vyrostly v dospělé a založily vlastní rodiny, aniž by zažily stejný útlak.',
 'Z příběhu se můžeme učit, že Bůh může použít i člověka, který se něčím liší od ostatních. A také to, že odvaha má být spojena s odpovědností a moudrostí. Dnešní pomoc lidem v nesvobodě má respektovat bezpečí a hodnotu lidského života.'
 ],points:[{x:26,y:36,title:'Polnice',text:'Polnice nebo roh mohl sloužit jako signál ke shromáždění lidu či k začátku boje.'},{x:76,y:51,title:'Jordánské brody',text:'Brody jsou mělčí místa řeky, přes která se dá přejít. V biblickém příběhu měly strategický význam.'}]}
];
const ehudComic=[
 ['Země pod moábskou nadvládou','Moábský král Eglón získal nad Izraelem moc.'],
 ['Tíživé poplatky','Izraelité dlouhá léta odváděli vítěznému králi poplatky.'],
 ['Volání o pomoc','Po osmnácti letech útlaku volali k Hospodinu.'],
 ['Bůh povolává Ehúda','Ehúd byl levák z kmene Benjamin; Bůh jej použil jako zachránce.'],
 ['Dar pro krále','Ehúd vede poselstvo s povinným poplatkem.'],
 ['Před králem Eglónem','Král Eglón přijímá dar od izraelských poslů.'],
 ['Návrat k paláci','Ehúd se od Gilgálu vrací a oznamuje, že má tajnou zprávu.'],
 ['Tajné poselství','Ehúd zůstává s králem sám. Následuje násilný útok popsaný v Bibli, ale zde nezobrazený.'],
 ['Ehúd odchází','Po smrti krále Eglóna Ehúd unikne z místnosti.'],
 ['Útěk do bezpečí','Zatímco služebníci čekají u zamčených dveří, Ehúd prchá.'],
 ['Polnice svolává Izrael','Na Efrajimském pohoří vyzývá muže, aby jej následovali.'],
 ['Dlouho očekávaný pokoj','Izraelité zvítězí a země má pokoj osmdesát let.']
];
additionalStories.push({
 id:'ehud',name:'Ehúd – levoruký zachránce',topic:'soudci',image:'assets/ehud-cover.webp',emoji:'🛡️',ref:'Soudců 3,12–30',
 text:ehudChapters.flatMap(c=>c.paragraphs),
 background:[['Moáb a Izrael','Moábci žili v oblasti východně od Mrtvého moře. Vyprávění zachycuje dlouhé období závislosti Izraele na Moábu.'],['Levák','Ehúd je popisován jako muž, který používá levou ruku. V příběhu je důležité umístění skryté zbraně.'],['Doba soudců','Před izraelským královstvím vystupovali místní vůdcové – soudci. Biblická kniha opakuje motiv nevěrnosti, útlaku, volání o pomoc a vysvobození.']],
 reflection:['Proč se nemáme posmívat lidem, kteří používají jinou ruku nebo jsou jiní než my?','Jak dnes můžeme odvážně pomáhat lidem, kteří zažívají nespravedlnost, a přitom nepoužívat násilí?','Jaký je rozdíl mezi popisem starověké války a návodem pro dnešní jednání?'],
 verse:{ref:'Jozue 1,9',text:'Buď rozhodný a udatný, neboj se a neděs.',note:'Zkrácené volné vyjádření povzbuzení z Jozue 1,9.'},
 questions:[
  {q:'Jak se jmenoval moábský král?',a:['Eglón','Saul','Achab'],correct:0,why:'Král Moábu se jmenoval Eglón (Sd 3,12).'},
  {q:'Jak dlouho Izraelité sloužili Eglónovi?',a:['3 roky','18 let','40 let'],correct:1,why:'Text uvádí osmnáct let (Sd 3,14).'},
  {q:'Čím byl Ehúd neobvyklý?',a:['Byl levák','Byl nejvyšší v zemi','Byl faraon'],correct:0,why:'Bible upozorňuje na jeho používání levé ruky (Sd 3,15).'},
  {q:'Co měl Ehúd u sebe při doručení daru?',a:['Skrytý meč','Beránka','Kytaru'],correct:0,why:'Nosil krátký dvojsečný meč na pravém stehně (Sd 3,16).'},
  {q:'Co králi oznámil, když se vrátil?',a:['Že má tajné poselství','Že přichází bouře','Že král vyhrál'],correct:0,why:'Ehúd prohlásil, že má pro krále tajné poselství (Sd 3,19).'},
  {q:'Co se v paláci stalo?',a:['Ehúd usmrtil Eglóna','Král daroval Ehúdovi trůn','Přijeli poslové z Egypta'],correct:0,why:'Kniha Soudců popisuje násilné usmrcení Eglóna (Sd 3,21–22).'},
  {q:'K čemu Ehúd použil polnici?',a:['Aby svolal Izraelity','Aby uspával děti','Aby zahnal ptáky'],correct:0,why:'Zatroubil na polnici a svolal lid (Sd 3,27).'},
  {q:'Jak dlouho potom měla země pokoj?',a:['Osm dní','Osmdesát let','Dva měsíce'],correct:1,why:'Text zaznamenává 80 let pokoje (Sd 3,30).'}]
});
function renderEhud(){
 const st=stories.find(s=>s.id==='ehud');const c=ehudChapters[ehudChapter];
 app.innerHTML=`<button class="back" data-page="topic" data-id="soudci">← Zpět k příběhům</button><div class="adventure-banner ehud-banner"><span class="eyebrow">STARÝ ZÁKON · SOUDCI</span><h1>Ehúd – levoruký zachránce</h1><p>Neobvyklá odvaha v době nesvobody</p><span class="banner-ref">Soudců 3,12–30</span></div><div class="tools comic-entry"><button class="btn comic-entry-button" data-page="ehud-comic">📖 Otevřít komiks →</button></div><div class="chapter-tabs">${ehudChapters.map((x,i)=>`<button class="chapter-tab ${i===ehudChapter?'active':''}" data-ehud-chapter="${i}">${i+1}. část</button>`).join('')}</div><article class="paper long-read"><div class="reading-heading"><span class="pill">Kapitola ${ehudChapter+1} ze 4</span><h2>${escapeHtml(c.title)}</h2></div><figure class="scene-card"><div class="scene-image-wrap"><img class="scene-img" src="assets/ehud-chapter-${ehudChapter+1}.webp" alt="Ilustrace: ${escapeHtml(c.title)}">${c.points.map((p,i)=>`<button type="button" class="scene-hotspot" data-ehud-point="${i}" style="left:${p.x}%;top:${p.y}%" aria-label="Vysvětlivka: ${escapeHtml(p.title)}">✦</button>`).join('')}<aside class="scene-popover" id="ehud-tip" hidden></aside></div><figcaption>Klepni na hvězdičky a objev zajímavosti.</figcaption></figure><div class="tools"><button class="btn ghost" data-ehud-read>🔊 Přečíst kapitolu</button><button class="btn ghost" data-ehud-stop>⏹ Zastavit</button></div><div class="story-text">${c.paragraphs.map(p=>`<p>${escapeHtml(p)}</p>`).join('')}</div><div class="chapter-controls"><button class="btn alt" data-ehud-chapter="${ehudChapter-1}" ${ehudChapter===0?'disabled':''}>← Předchozí</button><button class="btn" data-ehud-chapter="${ehudChapter+1}" ${ehudChapter===3?'disabled':''}>Další kapitola →</button></div></article><section class="detail-box readable-block"><div class="readable-head"><h2>🏺 Dobové pozadí</h2>${readerButton()}</div><div class="readable-content"><div class="facts-grid">${st.background.map(([a,b])=>`<div><h3>${escapeHtml(a)}</h3><p>${escapeHtml(b)}</p></div>`).join('')}</div></div></section><section class="detail-box"><h2>🗺️ Kde se děj odehrával?</h2><p>Orientační mapa Moábu, Jordánu a Efrajimského pohoří. Polohy jednotlivých událostí jsou pouze přibližné.</p><div class="ehud-map"><svg viewBox="0 0 750 350" role="img" aria-label="Schématická mapa Moábu a Jordánu"><rect width="750" height="350" rx="16" fill="#d9dbb4"/><path d="M430 0Q415 45 445 110T433 205Q410 260 438 350" fill="none" stroke="#70a9d3" stroke-width="30"/><ellipse cx="455" cy="283" rx="57" ry="65" fill="#70a9d3"/><path d="M110 300Q160 100 335 50" fill="none" stroke="#bca680" stroke-width="12" stroke-dasharray="12 13"/><text x="70" y="80" fill="#274e45" font-size="28">Efrajimská vysočina</text><text x="560" y="105" fill="#274e45" font-size="28">Moáb</text><text x="446" y="203" fill="#215c81" font-size="21">Jordán</text></svg><button class="ehud-pin" data-ehud-map="moab" style="left:79%;top:45%">🏺 Moáb</button><button class="ehud-pin" data-ehud-map="jord" style="left:58%;top:66%">🌊 Jordán</button><button class="ehud-pin" data-ehud-map="efra" style="left:21%;top:43%">📯 Efrajim</button></div><div id="ehud-map-info" class="explore-panel"><strong>Vyber místo na mapě</strong><p>Zobrazí se vysvětlení jeho významu.</p></div></section><section class="detail-box readable-block"><div class="readable-head"><h2>❤️ Zamyšlení</h2>${readerButton()}</div><div class="readable-content"><ol>${st.reflection.map(x=>`<li>${escapeHtml(x)}</li>`).join('')}</ol><p><strong>Poznámka:</strong> Bible vypráví o násilném střetu ve starověku. Nejde o návod k násilí.</p></div></section><section class="detail-box verse-box readable-block"><div class="readable-head"><h2>📜 Verš k zapamatování</h2>${readerButton()}</div><div class="readable-content"><p>„${escapeHtml(st.verse.text)}“</p><strong>${escapeHtml(st.verse.ref)}</strong><p>${escapeHtml(st.verse.note)}</p><p>${state.completed?.ehud!==undefined?'✅ Verš je odemčený.':'🔒 Odemkne se po kvízu.'}</p></div></section>${storyUnlockedGames('ehud')}<section class="detail-box"><h2>🎯 Kvíz k příběhu</h2><p>8 otázek, hvězdičky a odemčení detektivky, časové osy a puzzle.</p><button class="btn" data-page="quiz" data-id="ehud">Spustit kvíz →</button></section>`;
 app.querySelectorAll('[data-ehud-chapter]').forEach(b=>b.onclick=()=>{let i=Number(b.dataset.ehudChapter);if(i<0||i>=ehudChapters.length)return;stopSpeech();ehudChapter=i;renderEhud();window.scrollTo(0,0)});
 app.querySelector('[data-ehud-read]').onclick=e=>speakCzech(c.title+'. '+c.paragraphs.join(' '),e.currentTarget);
 app.querySelector('[data-ehud-stop]').onclick=stopSpeech;
 app.querySelectorAll('[data-ehud-point]').forEach(b=>b.onclick=e=>{e.stopPropagation();let p=c.points[Number(b.dataset.ehudPoint)];let box=app.querySelector('#ehud-tip');box.hidden=false;box.innerHTML=`<button type="button" class="scene-popover-close">×</button><strong>⭐ ${escapeHtml(p.title)}</strong><p>${escapeHtml(p.text)}</p>`;box.querySelector('button').onclick=()=>box.hidden=true;});
 app.querySelector('.scene-image-wrap').onclick=e=>{if(!e.target.closest('.scene-hotspot')&&!e.target.closest('#ehud-tip'))app.querySelector('#ehud-tip').hidden=true};
 const marks={moab:['Moáb','Moáb byl sousedem Izraele na východní straně Mrtvého moře.'],jord:['Jordán','V příběhu se zmiňují strategické brody přes Jordán (Sd 3,28).'],efra:['Efrajimské pohoří','Ehúd tam zatroubil na polnici a svolal Izraelity (Sd 3,27).']};
 app.querySelectorAll('[data-ehud-map]').forEach(btn=>{const p=marks[btn.dataset.ehudMap];if(p){btn.dataset.viewerMapTitle=p[0];btn.dataset.viewerMapText=p[1];}});
 app.querySelectorAll('[data-ehud-map]').forEach(b=>b.onclick=()=>{let [head,txt]=marks[b.dataset.ehudMap];app.querySelector('#ehud-map-info').innerHTML=`<strong>${head}</strong><p>${txt}</p>`});
}
function renderEhudComic(){
 app.innerHTML=`<button class="back" data-page="story" data-id="ehud">← Zpět k Ehúdovi</button><section class="comic-long-header"><h1>Ehúd – levoruký zachránce</h1><p>Velký komiks podle Soudců 3,12–30. Roluj dolů.</p></section><section class="malo-comic-feed ehud-comic">${ehudComic.map(([title,txt],i)=>`<article class="malo-comic-panel readable-block"><div class="malo-comic-lead"><div class="readable-head"><h3>${escapeHtml(title)}</h3>${readerButton()}</div><div class="readable-content"><p>${escapeHtml(txt)}</p></div></div><img src="assets/ehud-comic-${String(i+1).padStart(2,'0')}.webp" alt="Komiks ${i+1}: ${escapeHtml(title)}" loading="${i<2?'eager':'lazy'}" decoding="async"></article>`).join('')}</section><div class="comic-long-footer"><button class="btn" data-page="quiz" data-id="ehud">Vyzkoušet kvíz →</button><p class="muted">Repliky v bublinách jsou tvořivé převyprávění, ne doslovné citace. Násilný čin je popsán textem, ale není graficky zobrazován.</p></div>`;
}
