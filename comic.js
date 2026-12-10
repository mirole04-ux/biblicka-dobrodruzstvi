'use strict';
function comicPanelCopy(narration, dialogue = '') {
  const caption = narration ? `<p>${escapeHtml(narration)}</p>` : '';
  const transcript = dialogue ? ` <p class="comic-transcript">${escapeHtml(dialogue)}</p>` : '';
  return `<div class="readable-content">${caption}${transcript}</div>`;
}

// Komiks je původní výtvarná a literární adaptace 2Kr 6,8–23.
// Dialogy v bublinách jsou součástí obrázků a představují převyprávění příběhu.
const comicPanels = [
  ['Aramejský král chystá přepadení', 'Aramejský král plánuje, kde přepadne Izrael a jak na něj nastraží léčku.'],
  ['Elíša včas varuje krále Izraele', 'Prorok Elíša posílá izraelskému králi zprávu, kudy nemá jezdit, protože tam číhá nebezpečí.'],
  ['Léčka zůstává prázdná', 'Izraelci se díky varování nebezpečnému místu vyhnou a plán Aramejců znovu selže.'],
  ['Král hledá zrádce', 'Rozzlobený aramejský král si myslí, že někdo prozrazuje jeho tajné plány.'],
  ['Zjistí, kde je Elíša', 'Jeden ze služebníků vysvětlí, že tajemství odhaluje Elíša, a král se dozví, že je v Dótanu.'],
  ['Vojsko vyráží v noci', 'Koně, vozy a vojáci se potichu přiblíží k městu a v noci ho obklíčí.'],
  ['Služebník vidí nebezpečí', 'Ráno služebník vyjde ven a s hrůzou zjistí, že kolem města stojí nepřátelská armáda.'],
  ['Zděšeně volá o pomoc', 'Vyděšený služebník nechápe, co teď budou dělat, když jsou úplně obklíčení.'],
  ['Elíša zůstává klidný', 'Elíša ho uklidňuje a připomíná mu, že Boží pomoc je větší než to, co právě vidí očima.'],
  ['Prorok se modlí', 'Elíša prosí Hospodina, aby jeho služebník mohl uvidět skutečnost tak, jak ji vidí Bůh.'],
  ['Oči se otevřou', 'Služebník už nehledí jen na nepřátele, ale začíná chápat, že nejsou sami.'],
  ['Znamení Boží ochrany', 'Služebník vidí, že na hoře stojí na jejich straně celé vojsko.', 'Hora je plná ohnivých vozů!'],
  ['Elíša vychází vstříc vojákům', 'Když Bůh zasáhne, Elíša vystoupí před vojáky a vede je dál.'],
  ['Aramejci dorazí do Samaří', 'Nepřátelští vojáci se ocitnou uprostřed Samaří a teprve tam poznají, kde skutečně jsou.'],
  ['Elíša radí milosrdenství', 'Izraelský král chce jednat tvrdě, ale Elíša mu radí, aby zajatce nakrmil a propustil.'],
  ['Hostina místo pomsty', 'Nepřátelé dostanou jídlo a pití a po hostině se mohou vrátit domů – příběh končí milosrdenstvím.']
];
function renderComic(){
 const panels=comicPanels.map((scene,i)=>`<article class="comic-flow-panel"><div class="comic-flow-lead readable-block"><div class="readable-head"><h3>${escapeHtml(scene[0])}</h3>${readerButton()}</div>${comicPanelCopy(scene[1],scene[2])}</div><div class="comic-panel-open"><img class="comic-long-image" src="assets/comic-bubble-${String(i+1).padStart(2,'0')}.webp" loading="${i<2?'eager':'lazy'}" decoding="async" alt="Komiksový obrázek ${i+1} z 16: ${escapeHtml(scene[0])}"/></div></article>`).join('');
 app.innerHTML=`<button class="back" data-page="elisha">← Zpět k Elíšovi</button><section class="comic-long-header"><h1>Elíša a neviditelné vojsko</h1><span class="comic-version">Komiks v0.30</span><p>Komiks podle 2. Královské 6,8–23 · obrázky jdou plynule za sebou, stačí rolovat dolů</p></section><section class="comic-long-read comic-flow" aria-label="Elíšův komiks, šestnáct obrázků za sebou">${panels}</section><div class="comic-long-footer"><button class="btn" data-page="quiz" data-id="elisa">Vyzkoušet kvíz →</button><p class="muted">Bubliny jsou zjednodušenou adaptací biblického vyprávění, nikoli doslovnými biblickými citacemi.</p></div>`;
}
function openComicZoom(id){
 if(!id)return;
 const src=String(id).includes('.')?`assets/${String(id)}`:`assets/comic-page-${String(id)}.webp`;
 let dialog=document.getElementById('comic-zoom-dialog');
 if(!dialog){dialog=document.createElement('dialog');dialog.id='comic-zoom-dialog';dialog.className='comic-zoom-dialog';dialog.innerHTML='<div class="comic-zoom-tools"><span>Komiks – zvětšený obrázek</span><button id="comic-zoom-close" type="button">✕ Zavřít</button></div><div class="comic-zoom-scroll"><img id="comic-zoom-img" alt="Zvětšený komiksový obrázek"></div>';document.body.appendChild(dialog);dialog.querySelector('#comic-zoom-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});}
 dialog.querySelector('#comic-zoom-img').src=src;
 if(!dialog.open)dialog.showModal();
}
