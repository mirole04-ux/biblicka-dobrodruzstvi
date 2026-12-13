'use strict';
const ebedData={
  "chapters": [
    [
      "Jeremiáš v bahně",
      "Jeruzalém obléhalo babylonské vojsko. Prorok Jeremiáš lidem říkal, že si zachrání život, když město opustí a vzdají se. Některým velmožům se to nelíbilo. Se svolením krále ho spustili do jímky na strážním nádvoří. Voda v ní nebyla, jen bahno. A Jeremiáš do něj zapadl.",
      "V jímce je samé bahno.",
      "Jeremiáš na dně kamenné jímky."
    ],
    [
      "Někdo se ho zastal",
      "O Jeremiášovi se doslechl Ebed-melech, dvořan v královském paláci. Šel za králem Cidkiášem, který seděl u Benjamínské brány. Řekl mu, že Jeremiášovi ublížili a že v jímce může umřít hlady. Král Ebed-melechovi dovolil vzít si muže na pomoc a Jeremiáše vytáhnout.",
      "Králi, Jeremiáš potřebuje pomoc!",
      "Ebed-melech mluví s králem u městské brány."
    ],
    [
      "Zvláštní výbava",
      "Ebed-melech nešel k jímce rovnou. V paláci nejdřív našel staré hadry a roztrhané šaty. Spustil je Jeremiášovi dolů s provazy. Poradil mu, ať si látku vloží pod paže, mezi tělo a provazy. Při vytahování se tak provazy nezaříznou přímo do kůže.",
      "Dej si tu látku pod paže.",
      "Ebed-melech bere staré látky a provaz."
    ],
    [
      "Konečně nahoře",
      "Muži Jeremiáše vytáhli. Nemusel už zůstat v bahně, ale dál pobýval na strážním nádvoří. A ještě jedna věc: v další kapitole Bůh Ebed-melechovi slíbil, že ho při pádu města zachrání, protože mu důvěřoval.",
      "Už jsi nahoře!",
      "Pomocníci vytahují Jeremiáše z jímky."
    ]
  ],
  "q": [
    [
      "V čem Jeremiáš uvízl?",
      [
        "V písku",
        "V bahně",
        "V hluboké vodě"
      ],
      1,
      "V jímce nebyla voda. Jeremiáš zapadl do bahna."
    ],
    [
      "Kdo šel za králem?",
      [
        "Ebed-melech",
        "Jeden z Babylóňanů",
        "Jeremiáš"
      ],
      0,
      "Ebed-melech se doslechl, co se stalo, a zastal se Jeremiáše."
    ],
    [
      "Kde byl král, když za ním Ebed-melech přišel?",
      [
        "V chrámu",
        "Na střeše",
        "U Benjamínské brány"
      ],
      2,
      "Král právě seděl u Benjamínské brány."
    ],
    [
      "Proč Ebed-melech přinesl staré hadry?",
      [
        "Aby provazy netlačily do podpaží",
        "Aby vysušil bahno",
        "Aby opravil roztržený plášť"
      ],
      0,
      "Látka byla měkká podložka mezi provazem a kůží."
    ],
    [
      "Kde zůstal Jeremiáš po vytažení?",
      [
        "V jímce",
        "Na strážním nádvoří",
        "V Babylonu"
      ],
      1,
      "Muži ho vytáhli, ale dál zůstal na strážním nádvoří."
    ]
  ],
  "words": [
    [
      "Jímka",
      "Nádrž vyhloubená do země, která zachytávala vodu."
    ],
    [
      "Dvořan",
      "Člověk, který sloužil u krále a pracoval v jeho blízkosti."
    ],
    [
      "Obléhání",
      "Vojsko obklíčí město, aby se do něj nebo z něj nedalo volně projít."
    ]
  ],
  "reflections": [
    "Proč podle tebe Ebed-melech nešel kolem, jako by se nic nestalo?",
    "Kdy můžeš někomu pomoct drobností, která by ostatní vůbec nenapadla?",
    "Za kterým dospělým můžeš jít, když vidíš, že se někomu ubližuje?"
  ]
};

const ebedAdventure={
 id:'ebed-melech',topic:'hrdinove',name:'Záchrana z bahna',emoji:'🪢',
 ref:'Jeremiáš 38,1–13; 39,15–18',image:'assets/ebed-4.webp',
 text:ebedData.chapters.map(c=>c[1]),
 questions:ebedData.q.map(([q,a,correct,why])=>({q,a,correct,why})),
 verse:{text:'Tebe však v ten den vysvobodím, praví Hospodin.',ref:'Jeremiáš 39,17 · Bible21 (část verše)',note:'Bůh tato slova poslal Ebed-melechovi.'}
};
const ebedRef='https://www.bible.com/cs/bible/15/JER.38.B21';
const ebedEndRef='https://www.bible.com/cs/bible/15/JER.39.B21';
let ebedComicIndex=0;
function ebedNav(page,label,klass='btn alt'){
 return '<button class="'+klass+'" data-page="'+page+'" data-id="'+ebedAdventure.id+'">'+label+'</button>';
}
function ebedArt(i){return '<img class="ebed-art" src="assets/ebed-'+(i+1)+'.webp" alt="'+escapeHtml(ebedData.chapters[i][3])+'">';}
function ebedBindSpeech(textFor){
 app.querySelectorAll('[data-ebed-speak]').forEach(button=>button.onclick=()=>speakCzech(textFor(button.dataset.ebedSpeak),button));
 app.querySelectorAll('[data-ebed-stop]').forEach(button=>button.onclick=stopSpeech);
}
function ebedSpeech(key,label='🔊 Přečti mi'){
 return '<button class="btn ghost" data-ebed-speak="'+key+'">'+label+'</button><button class="btn ghost" data-ebed-stop>⏹ Zastavit</button>';
}
function ebedGameLinks(){
 const unlocked=state.completed[ebedAdventure.id]!==undefined;
 return '<section class="detail-box"><h2>'+(unlocked?'🔓 Výzvy k příběhu':'🔒 Výzvy k příběhu')+'</h2>'+
 (unlocked?'<div class="tools">'+ebedNav('ebed-detective','🔎 Proč vzal hadry?')+ebedNav('ebed-gear','🧺 Záchranná výbava')+'</div>':'<p>Nejdřív dokonči příběhový kvíz.</p>')+'</section>';
}
function renderEbed(){
 const d=ebedData;
 const context='Příběh se odehrál v Jeruzalémě za krále Cidkiáše, když město obléhali Babyloňané.';
 app.innerHTML=ebedNav('topic-section','← Proroci a jejich příběhy','btn ghost').replace('data-id="ebed-melech"','data-id="proroci"')+
 '<article class="paper ebed"><h1>Záchrana z bahna</h1><p class="muted">Ebed-melech a Jeremiáš · Zjednodušené vyprávění</p>'+
 '<p><a href="'+ebedRef+'" target="_blank" rel="noopener">Jeremiáš 38,1–13</a> · <a href="'+ebedEndRef+'" target="_blank" rel="noopener">Jeremiáš 39,15–18</a> (Bible21)</p>'+
 '<div class="tools">'+ebedSpeech('all','🔊 Od začátku')+ebedNav('ebed-comic','💬 Otevřít komiks')+ebedNav('atlas-map','🗺️ Kde se to stalo?')+'</div>'+
 d.chapters.map(([title,body],i)=>'<section class="ebed-chapter"><h2>'+(i+1)+'. '+escapeHtml(title)+'</h2>'+ebedArt(i)+'<p>'+escapeHtml(body)+'</p><div class="tools">'+ebedSpeech(String(i),'🔊 Číst odsud')+'</div></section>').join('')+
 '<section class="detail-box"><h2>🏺 Slova a doba</h2><p>'+context+'</p><dl>'+d.words.map(([w,x])=>'<dt><strong>'+escapeHtml(w)+'</strong></dt><dd>'+escapeHtml(x)+'</dd>').join('')+'</dl><div class="tools">'+ebedSpeech('words')+'</div></section>'+
 '<section class="detail-box verse-box"><h2>📜 Verš k zapamatování</h2><p>„'+escapeHtml(ebedAdventure.verse.text)+'“</p><p>'+escapeHtml(ebedAdventure.verse.ref)+'</p><div class="tools">'+ebedSpeech('verse')+'</div></section>'+
 '<section class="detail-box"><h2>❤️ K zamyšlení</h2><ol>'+d.reflections.map(x=>'<li>'+escapeHtml(x)+'</li>').join('')+'</ol><div class="tools">'+ebedSpeech('think')+'</div></section>'+
 '<div class="tools">'+ebedNav('quiz','📝 Spustit kvíz · 5 otázek','btn')+'</div>'+ebedGameLinks()+'</article>';
 const allText=[...d.chapters.map(([title,body])=>title+'. '+body), context+' '+d.words.flat().join('. '),ebedAdventure.verse.text+' '+ebedAdventure.verse.ref,d.reflections.join(' ')];
 ebedBindSpeech(key=>key==='verse'?allText[5]:key==='words'?allText[4]:key==='think'?allText[6]:allText.slice(key==='all'?0:Number(key)).join(' '));
 app.querySelector('[data-page="ebed-comic"]').onclick=()=>{ebedComicIndex=0;};
}
function renderEbedComic(){
 const i=ebedComicIndex; const [title,,bubble]=ebedData.chapters[i];
 const captions=['Jeremiáš zapadl a sám se nedostal ven.','Ebed-melech si vyžádal královo svolení.','Měkká látka chránila Jeremiášovo podpaží před provazy.','Pomocníci ho vytáhli na nádvoří.'];
 app.innerHTML=ebedNav('story','← Zpět k příběhu','btn ghost')+'<article class="paper ebed"><h1>Komiks: Záchrana z bahna</h1><p class="muted">Text v bublinách je převyprávěný.</p><h2>'+(i+1)+'. '+escapeHtml(title)+'</h2>'+comicPanelCopy(captions[i],bubble)+'<div class="ebed-panel" data-frame="'+i+'">'+ebedArt(i)+'<p class="ebed-bubble" aria-hidden="true">'+escapeHtml(bubble)+'</p></div><div class="tools"><button class="btn alt" id="ebed-prev" '+(i===0?'disabled':'')+'>← Předchozí</button><button class="btn" id="ebed-next" '+(i===3?'disabled':'')+'>Další →</button>'+ebedSpeech('scene')+'</div><div class="tools">'+ebedNav('quiz','📝 Zkusit kvíz')+'</div></article>';
 app.querySelector('#ebed-prev').onclick=()=>{stopSpeech();if(ebedComicIndex>0){ebedComicIndex--;renderEbedComic();app.querySelector('#ebed-next').focus();}};
 app.querySelector('#ebed-next').onclick=()=>{stopSpeech();if(ebedComicIndex<3){ebedComicIndex++;renderEbedComic();app.querySelector(ebedComicIndex===3?'#ebed-prev':'#ebed-next').focus();}};
 ebedBindSpeech(()=>title+'. '+captions[i]+' '+bubble);
}
const ebedClues=['Jeremiáš uvízl v bahně.','Ebed-melech požádal krále o pomoc.','Z paláce vzali staré hadry.','Pomocníci Jeremiáše vytáhli.'];
function renderEbedChallenge(mode){
 if(state.completed[ebedAdventure.id]===undefined){navigate('story',ebedAdventure.id);return;}
 const detective=mode==='ebed-detective';
 const opts=detective?ebedClues:['Koruna','Provaz','Staré hadry','Meč'];
 const order=detective?[2,0,3,1]:[0,1,2,3];
 const answer=detective?[0,1,2,3]:[1,2];
 const prompts=detective?'Vyber stopy ve správném pořadí.':'Které dvě věci při záchraně pomohly?';
 const title=detective?'🔎 Proč vzal hadry?':'🧺 Záchranná výbava';
 app.innerHTML=ebedNav('finish','← Zpět k výsledku','btn ghost')+'<article class="paper ebed"><h1>'+title+'</h1><p>'+prompts+'</p><div class="tools">'+ebedSpeech('rules')+'</div><p id="ebed-feedback" role="status"></p><div class="ebed-choices">'+order.map(i=>'<button class="btn alt" data-ebed-choice="'+i+'">'+escapeHtml(opts[i])+'</button>').join('')+'</div><div class="tools"><button class="btn ghost" id="ebed-reset" hidden>↻ Zkusit znovu</button></div></article>';
 const chosen=[];const buttons=[...app.querySelectorAll('[data-ebed-choice]')];const msg=app.querySelector('#ebed-feedback');
 buttons.forEach(b=>b.onclick=()=>{
  const i=Number(b.dataset.ebedChoice);
  if(chosen.includes(i))return;
  if(detective?answer[chosen.length]!==i:!answer.includes(i)){
   msg.textContent=detective?'Tahle stopa přijde jindy. Co se stalo před ní?':'Tohle při vytahování nepotřebovali. Zkus jinou věc.';
   return;
  }
  chosen.push(i); b.disabled=true; b.textContent='✓ '+opts[i];
  if(chosen.length<answer.length){msg.textContent='Správně! '+chosen.length+' z '+answer.length+'.';return;}
  buttons.forEach(x=>{x.disabled=true;});
  const gained=grantStars('ebed:'+mode,5);save();
  msg.textContent='Hotovo! Staré hadry chránily Jeremiáše, aby ho pod pažemi nedřely provazy.'+(gained?' ⭐ +'+gained+' hvězdiček.':' Hvězdičky už máš připsané.');
  app.querySelector('#ebed-reset').hidden=false;
 });
 app.querySelector('#ebed-reset').onclick=()=>{stopSpeech();renderEbedChallenge(mode);};
 ebedBindSpeech(()=>title+'. '+prompts+' '+order.map(i=>opts[i]).join('. '));
}
