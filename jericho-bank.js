'use strict';
// Jericho questions v43: data lives in three independently versioned JSON files.
window.jerichoBankReady=(async()=>{
  const files=['questions/jericho-easy.json','questions/jericho-medium.json','questions/jericho-hard.json'];
  const packs=await Promise.all(files.map(async file=>{
    const response=await fetch(file+'?v=43',{cache:'no-store'});
    if(!response.ok)throw new Error('Nelze načíst '+file);
    return response.json();
  }));
  const items=[],seen=new Set();
  for(let level=1;level<=3;level++){
    const pack=packs[level-1];
    if(pack.difficulty!==level||!Array.isArray(pack.questions))throw new Error('Vadný balík otázek '+level);
    for(const entry of pack.questions){
      if(entry.level!==level||!entry.id||!entry.question||!Array.isArray(entry.options)||entry.options.length!==4||!Number.isInteger(entry.correct)||entry.correct<0||entry.correct>3||seen.has(entry.id))throw new Error('Vadná nebo duplicitní otázka '+entry.id);
      seen.add(entry.id);
      items.push({...entry,uid:entry.id});
    }
  }
  if(items.length<100)throw new Error('Neúplný zásobník');
  jerichoKidsQuestions.splice(0,jerichoKidsQuestions.length,...items);
  window.jerichoQuestionCount=items.length;
  return items.length;
})().catch(err=>{
  console.warn('Jericho: JSON banka nedostupná, používám základní otázky',err);
  window.jerichoQuestionCount=jerichoKidsQuestions.length;
  return jerichoKidsQuestions.length;
});
