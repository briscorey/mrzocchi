// node _build/courses/test_gens.js — fuzz every generator
global.window=global;global.document={addEventListener:function(){}};global.localStorage={getItem:()=>null,setItem:()=>{}};
require('../../static/js/courses.js');require('../../static/js/mathgen.js');
const U=window.MZU,G=window.MZG;let bad=0,n=0;
function ansStr(it){if(it.type==='frac')return it.ans[0]+'/'+it.ans[1];if(it.type==='text')return [].concat(it.ans)[0];if(it.type==='pair')return '('+it.ans.join(',')+')';if(it.type==='sci')return it.ans[0]+' × 10^'+it.ans[1];return String(it.ans)}
for(const k of Object.keys(G)){for(let t=1;t<=3;t++){for(let i=0;i<300;i++){n++;let it;try{it=G[k](t)}catch(e){console.log('THROW',k,t,e.message);bad++;break}
  const errs=[];if(!it||!it.q)errs.push('no q');
  if(/undefined|NaN|Infinity|\[object/.test(it.q+(it.sol||'')+(it.choices||[]).join()))errs.push('bad text');
  if(it.type==='mc'){if(!(it.ans>=0&&it.ans<it.choices.length))errs.push('mc ans');if(new Set(it.choices).size!==it.choices.length)errs.push('dup choices');if(it.choices.length<2)errs.push('few choices')}
  else if(it.type==='frac'){if(!(it.ans[1]>0)||!Number.isInteger(it.ans[0]))errs.push('frac');if(!U.check(it,ansStr(it)))errs.push('self-check')}
  else if(it.type==='num'){if(typeof it.ans!=='number'||!isFinite(it.ans))errs.push('num');const s=String(U.r(it.ans,6));if(!U.check(it,s))errs.push('self-check '+s)}
  else if(!U.check(it,ansStr(it)))errs.push('self-check');
  if(errs.length){bad++;if(bad<40)console.log(k,'t'+t,errs.join(','),'|',it&&it.q.slice(0,140),'| ans',it&&JSON.stringify(it.ans));break}}}}
console.log(Object.keys(G).length,'generators,',n,'items,',bad,'problems');process.exit(bad?1:0);
