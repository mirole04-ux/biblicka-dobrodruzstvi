'use strict';
// Media downloads are opt-in. The core PWA remains small and installs by itself.
let bdOfflineBusy=false;
const bdOfflineGroups=[['all','Celá aplikace'],['stories','Příběhy a komiksy'],['encyclopedia','Encyklopedie'],['atlas','Atlas a mapy'],['books','Knihy a nabídky'],['games','Hry a ostatní obrázky']];
function bdOfflineHtml(){return '<section class="detail-box bd-offline-panel"><h2>📥 Obsah bez internetu</h2><p>Texty a základ aplikace se ukládají automaticky. Obrázky si můžeš stáhnout předem, nejlépe přes Wi-Fi.</p><label for="bd-offline-group">Co stáhnout?</label><select id="bd-offline-group">'+bdOfflineGroups.map(([k,t])=>'<option value="'+k+'">'+t+'</option>').join('')+'</select><p id="bd-offline-estimate" class="muted">Načítám přehled souborů…</p><label class="bdh-only"><input type="checkbox" id="bd-offline-wifi"> Jsem na Wi-Fi nebo mám dostatek dat</label><div class="bd-actions"><button type="button" class="btn" data-bd-download>Stáhnout vybraný obsah</button><button type="button" class="btn alt" data-bd-cancel disabled>Zastavit</button></div><progress class="bd-offline-progress" id="bd-offline-progress" value="0" max="1"></progress><p role="status" id="bd-offline-status"></p></section>';}
let bdOfflineInventory=null,bdOfflineLast='';
function bdOfflineEstimate(){const el=document.getElementById('bd-offline-estimate'),select=document.getElementById('bd-offline-group');if(!el||!select)return;if(!bdOfflineInventory){el.textContent='Velikost se nepodařilo zjistit. Zkus připojení k internetu.';return;}const files=bdOfflineInventory.files.filter(f=>select.value==='all'||select.value===f.group||f.also?.includes(select.value)),known=files.every(f=>Number.isFinite(f.bytes));el.textContent=files.length+' souborů'+(known?' · přibližně '+bdOfflineMB(files.reduce((sum,f)=>sum+f.bytes,0)):' · přesná velikost předem není známa. Při stahování uvidíš stažené MB.');}
function bdOfflineMB(n){return (n/1024/1024).toLocaleString('cs-CZ',{maximumFractionDigits:1})+' MB';}
function bdOfflineStatus(text){bdOfflineLast=text;const el=document.getElementById('bd-offline-status');if(el)el.textContent=text;}
function bdOfflineControls(){const a=app.querySelector('[data-bd-download]'),b=app.querySelector('[data-bd-cancel]');if(a)a.disabled=bdOfflineBusy;if(b)b.disabled=!bdOfflineBusy;}
function bdOfflineSetup(){
 if(!app.querySelector('.bd-offline-panel'))return;
 bdOfflineControls();bdOfflineStatus(bdOfflineLast);
 if(bdOfflineInventory){bdOfflineEstimate();return;}
 fetch('offline-manifest.json').then(r=>{if(!r.ok)throw Error('offline');return r.json();}).then(o=>{bdOfflineInventory=o;bdOfflineEstimate();}).catch(()=>bdOfflineEstimate());
}
async function bdOfflineSend(type,group,receiver){if(!('serviceWorker'in navigator))throw Error('Tento prohlížeč offline režim nepodporuje.');const sw=navigator.serviceWorker.controller;if(!sw)throw Error('Offline režim se teprve připravuje. Po dokončení aktualizace otevři aplikaci znovu.');const ch=new MessageChannel();let acknowledged=false;const timer=setTimeout(()=>{if(!acknowledged){ch.port1.close();receiver({type:'error',message:'Aktualizace offline režimu není připravena. Zavři a znovu otevři aplikaci.'});}},15000);ch.port1.onmessage=e=>{acknowledged=true;clearTimeout(timer);receiver(e.data);if(['complete','error','cancelled','status'].includes(e.data.type))ch.port1.close();};sw.postMessage({type,group},[ch.port2]);}
document.addEventListener('change',e=>{if(e.target.id==='bd-offline-group')bdOfflineEstimate();});
document.addEventListener('click',async e=>{const b=e.target.closest?.('[data-bd-download],[data-bd-cancel]');if(!b)return;
 if(b.hasAttribute('data-bd-cancel')){try{await bdOfflineSend('BD_OFFLINE_CANCEL',null,()=>{});}catch(err){bdOfflineStatus(err.message);}return;}
 if(bdOfflineBusy)return;if(!document.getElementById('bd-offline-wifi')?.checked){bdOfflineStatus('Nejdřív potvrď, že máš Wi-Fi nebo dostatek dat.');return;}
 if(navigator.onLine===false){bdOfflineStatus('Nyní nejsi připojený k internetu.');return;}
 if(navigator.connection?.saveData||['slow-2g','2g'].includes(navigator.connection?.effectiveType)){if(!confirm('Připojení je pomalé nebo máš zapnutou úsporu dat. Opravdu stáhnout obrázky?'))return;}
 bdOfflineBusy=true;bdOfflineControls();bdOfflineStatus('Připravuji stahování…');
 try{await bdOfflineSend('BD_OFFLINE_DOWNLOAD',document.getElementById('bd-offline-group').value,m=>{
 if(m.type==='progress'||m.type==='complete'){const p=document.getElementById('bd-offline-progress');if(p){p.max=m.total||1;p.value=m.done;}bdOfflineStatus(m.done+' / '+m.total+' souborů · nově staženo '+bdOfflineMB(m.bytes)+(m.failed instanceof Array?' · nedostupných '+m.failed.length:' · nedostupných '+m.failed));}
 if(m.type==='complete'||m.type==='error'){bdOfflineBusy=false;bdOfflineControls();if(m.type==='error')bdOfflineStatus(m.message);else bdOfflineStatus(m.cancelled?'Stahování zastaveno. Již uložené soubory zůstávají.':m.failed.length?'Staženo s výjimkami: '+m.failed.length+' souborů není dostupných. Zkus znovu později.':'Vybraný obsah je uložený bez internetu. Nově staženo '+bdOfflineMB(m.bytes)+'.');}
 });}catch(err){bdOfflineBusy=false;bdOfflineControls();bdOfflineStatus(err.message);}
});
