/* Mr Zocchi courses — printable practice sheet.
   MZPrint.open(lessonData, pageInfo) opens an in-page A4 worksheet (with a separate answer-key page)
   that prints via window.print(). pageInfo = {title, course, unit, goal, color?, ucolor?, num?, url?,
   challenge?, challengeAns?, ask?:{q,a}}. Needs courses.js (window.MZU) and mathgen.js (window.MZG). */
(function(){
'use strict';
var CSS_HREF=(function(){var s=document.currentScript&&document.currentScript.src;
  return s?s.replace(/js\/printsheet\.js(\?.*)?$/,'css/courses-print.css?v=1'):'/css/courses-print.css?v=1'})();
var COLORS={mint:['#14B89A','#D3F6EC'],coral:['#FF4F6D','#FFDDE3'],grape:['#7B5CFF','#E9E3FF'],sky:['#2FA8FF','#DAF0FF'],
  sun:['#FFC83D','#FFF0C2'],tangerine:['#FF8A3D','#FFE6D3'],lime:['#9BD63F','#EAF7D3'],pink:['#FF8FCB','#FFDDE3']};
var TIERS={1:['Bronze','b'],2:['Silver','s'],3:['Gold','g']};
var LET='ABCDEFGH';

/* ---------- small helpers ---------- */
function rnd(n){return Math.floor(Math.random()*n)}
function shuffle(a){if(window.MZU&&MZU.shuffle)return MZU.shuffle(a);a=a.slice();for(var i=a.length-1;i>0;i--){var j=rnd(i+1),t=a[i];a[i]=a[j];a[j]=t}return a}
function esc(s){return (''+(s==null?'':s)).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function tr(s){return (typeof window.T==='function')?window.T(s):s}
function frt(n,d){return window.MZU?MZU.frt(n,d):n+'/'+d}
function fmt(x){return window.MZU?MZU.fmt(x):''+x}
function plain(html){var d=document.createElement('div');d.innerHTML=html||'';return (d.textContent||'').replace(/\s+/g,' ').trim()}
/* remove interactive-only bits from generator / bank HTML */
function clean(html){
  var d=document.createElement('div');d.innerHTML=html==null?'':''+html;
  d.querySelectorAll('button,input,select,textarea,form,script,style,iframe,.pq-hint,.pq-hinttext').forEach(function(n){n.remove()});
  d.querySelectorAll('*').forEach(function(n){[].slice.call(n.attributes).forEach(function(a){if(/^on/i.test(a.name))n.removeAttribute(a.name)})});
  return d.innerHTML.replace(/\s*Type (it|your answer)[\s\S]*?\.(?=\s|$)/g,'').replace(/\s*\((type|enter)[^)]*\)/gi,'');
}
function cap(s){s=(s||'').trim();return s.charAt(0).toUpperCase()+s.slice(1)}

/* ---------- item builders ---------- */
function bankItem(b){var c=shuffle(b.o.map(function(x,i){return {x:x,i:i}}));
  return {q:b.q,type:'mc',choices:c.map(function(o){return o.x}),ans:c.findIndex(function(o){return o.i===b.a}),sol:b.why||'',src:'bank'}}
function vocabMC(vocab,v){var others=shuffle(vocab.filter(function(x){return x[0]!==v[0]})).slice(0,3).map(function(x){return x[0]});
  var c=shuffle([v[0]].concat(others));
  return {q:tr('Which word matches this meaning?')+'<div class="mzp-def">“'+esc(v[1])+'”</div>',type:'mc',choices:c.map(esc),ans:c.indexOf(v[0]),sol:'<b>'+esc(v[0])+'</b>: '+esc(v[1]),src:'vocab'}}
function matchItem(vocab){var terms=shuffle(vocab).slice(0,6);var defs=shuffle(terms);
  return {type:'match',q:tr('Match each key word to its meaning. Write the letter in the box.'),terms:terms.map(function(t){return t[0]}),
    defs:defs.map(function(t){return t[1]}),key:terms.map(function(t){return LET.charAt(defs.indexOf(t))}),src:'match'}}
function tfItem(b){/* statement from a quiz stem ending in … or ... */
  var stem=(b.q||'').replace(/\s*(…|\.\.\.)\s*$/,'');if(stem===b.q||!b.o||b.o.length<2)return null;
  var useRight=Math.random()<.5,wrong=b.o.filter(function(_,i){return i!==b.a});var opt=useRight?b.o[b.a]:wrong[rnd(wrong.length)];
  var opt2=/^[A-Z][a-z]/.test(opt)&&!/^[A-Z][A-Z]/.test(opt)&&!/^(DNA|I)\b/.test(opt)?opt.charAt(0).toLowerCase()+opt.slice(1):opt;
  return {type:'tf',q:tr('True or false?')+' <span class="mzp-stmt">“'+stem+' '+opt2+'”</span>',ans:useRight,
    sol:useRight?'':'False. '+stem+' <b>'+b.o[b.a]+'</b>'+(b.why?'. '+b.why:''),src:'tf'}}
function writeItem(v){return {type:'write',q:tr('In your own words, explain what')+' <b>'+esc(v[0])+'</b> '+tr('means. Then use it in a sentence.'),
  sol:'<b>'+esc(v[0])+'</b>: '+esc(v[1]),src:'write'}}
function genItem(gens,tier){for(var k=0;k<4;k++){var g=gens[rnd(gens.length)];try{var it=window.MZG[g](tier);if(it&&it.q)return it}catch(e){if(window.console)console.warn('MZPrint gen',g,e)}}return null}

function isHalf(x){if(x.type==='tf')return plain(x.q).length<=120;
  return x.type==='mc'&&plain(x.q).length<=110&&x.choices.every(function(c){return plain(c).length<=18})}
/* Build the 10 questions + challenge. Pure data: no DOM writes. */
function build(L,info){
  L=L||{};info=info||{};
  var gens=(L.gens||[]).filter(function(g){return window.MZG&&typeof MZG[g]==='function'});
  var bank=(L.quiz||[]).filter(function(b){return b&&b.o&&b.o.length});
  var vocab=(L.vocab||[]).filter(function(v){return v&&v[0]&&v[1]});
  var items=[],seen={};
  function add(it,tier){if(!it)return false;var k=it.type==='match'?'match':plain(it.q);if(seen[k])return false;seen[k]=1;it.tier=tier||it.tier||0;items.push(it);return true}
  var isMaths=gens.length&&bank.length<3;
  if(isMaths){
    var plan=[1,1,1,2,2,2,2,3,3,3],order=[];
    while(order.length<plan.length)order=order.concat(shuffle(gens));
    plan.forEach(function(t,i){var ok=false,tries=0;
      while(!ok&&tries++<12){var g=tries<3?order[i]:gens[rnd(gens.length)];var it=null;try{it=MZG[g](t)}catch(e){}ok=add(it,t)}
      if(!ok&&bank.length)add(bankItem(bank[rnd(bank.length)]),t)});
    /* small generator pools: top up with key-word items, then "make your own" questions */
    if(items.length<10){var vs0=shuffle(vocab);
      if(vocab.length>=2)add(matchItem(vocab),1);
      if(vocab.length>=3)vs0.forEach(function(v){if(items.length<10)add(vocabMC(vocab,v),1)});
      vs0.forEach(function(v){if(items.length<10)add(writeItem(v),2)});
      var gq=items.filter(function(x){return x.src!=='match'&&x.src!=='vocab'&&x.src!=='write'}),k0=0;
      while(items.length<10&&gq.length&&k0<gq.length){var ref=gq[k0++];
        add({type:'write',q:tr('Make up your own question like the one below, then solve it. Show your working.')+'<div class="mzp-like">'+clean(ref.q)+'</div>',
          sol:tr('Answers will vary. Check your question with a partner, then compare the method with this worked example:')+' '+(ref.sol||''),src:'own',work:true},3)}}
  }else{
    var b=shuffle(bank),wantGen=Math.min(3,gens.length?3:0);
    if(vocab.length>=2)add(matchItem(vocab),1);
    b.forEach(function(q){add(bankItem(q),2)});
    for(var gi=0;gi<wantGen;gi++)add(genItem(gens,gi+1),gi+1);
    var vs=shuffle(vocab);
    if(vocab.length>=3)vs.forEach(function(v){if(items.length<9)add(vocabMC(vocab,v),1)});
    shuffle(bank).forEach(function(q){if(items.length<10)add(tfItem(q),2)});
    vs.forEach(function(v){if(items.length<10)add(writeItem(v),3)});
    var guard=0;while(items.length<10&&gens.length&&guard++<20)add(genItem(gens,3),3);
    /* order: matching warm-up first, then the rest mixed, written answers last */
    var head=items.filter(function(x){return x.type==='match'}),tail=items.filter(function(x){return x.type==='write'});
    var mid=shuffle(items.filter(function(x){return x.type!=='match'&&x.type!=='write'}));
    /* compact items (true/false, short-choice MC) sit side by side in pairs to save paper */
    var halves=[],fulls=[];mid.forEach(function(x){(isHalf(x)?halves:fulls).push(x)});
    if(halves.length%2)fulls.push(halves.pop());
    var out=[];while(fulls.length||halves.length){if(fulls.length)out.push(fulls.shift());if(halves.length){var a=halves.shift(),b2=halves.shift();a.half=b2.half=true;out.push(a,b2)}}
    items=head.concat(out,tail);
    if(items.length>10){items=items.slice(0,10);var hs=items.filter(function(x){return x.half});if(hs.length%2)hs[hs.length-1].half=false}
  }
  /* challenge */
  var ch=null;
  if(info.challenge)ch={q:info.challenge,sol:info.challengeAns||'',open:!info.challengeAns};
  else if(isMaths){var tries2=0,it;while(tries2++<10){it=genItem(gens,3);if(it&&!seen[plain(it.q)])break}
    if(it)ch={q:it.q,item:it,sol:it.sol}}
  else if(info.ask&&info.ask.q)ch={q:info.ask.q,sol:info.ask.a||'',open:true};
  if(!ch){var words=vocab.slice(0,3).map(function(v){return '<b>'+esc(v[0])+'</b>'});
    ch={q:(info.goal?tr('Show you can')+' '+esc(info.goal.replace(/\.$/,''))+'. ':tr('Explain the big idea of this lesson. '))+(words.length?tr('Use the words')+' '+words.join(', ')+'.':''),
      sol:vocab.length?tr('A strong answer uses the key words correctly:')+'<ul>'+vocab.slice(0,3).map(function(v){return '<li><b>'+esc(v[0])+'</b>: '+esc(v[1])+'</li>'}).join('')+'</ul>':tr('Check your answer against the Learn section of the lesson.'),open:true}}
  return {items:items,challenge:ch,maths:!!isMaths};
}

/* ---------- rendering ---------- */
function answerText(it){
  if(it.type==='mc')return '<span class="mzp-kl">'+LET.charAt(it.ans)+'</span> '+clean(it.choices[it.ans]);
  if(it.type==='tf')return it.ans?'True':'False';
  if(it.type==='match')return it.terms.map(function(t,i){return '<span class="mzp-kpair">'+(i+1)+' → <b>'+it.key[i]+'</b></span>'}).join(' ');
  if(it.type==='write')return '';
  if(it.type==='frac'){var n=it.ans[0],d=it.ans[1];if(!window.MZU)return it.show||n+'/'+d;
    return MZU.fr(n,d)+(Math.abs(n)>d&&n%d?' &nbsp;=&nbsp; '+MZU.mixed(n,d):'')}
  if(it.type==='text')return esc([].concat(it.ans)[0]);
  if(it.type==='pair')return '('+it.ans.map(function(x){return window.MZU?MZU.neg(x):x}).join(', ')+')';
  if(it.type==='sci')return (it.show||'').replace(/10\^(-?\d+)/,'10<sup>$1</sup>');
  var s=it.show!=null?it.show:fmt(it.ans);var u=it.unit?' '+it.unit:'';return (it.pre||'')+s+u;
}
function choiceCols(c){var m=Math.max.apply(0,c.map(function(x){return plain(x).length}));return m<=18&&c.length===4?' mzp-ch4':m<=42?' mzp-ch2':''}
function answerZone(it,maths){
  var t=it.type;
  if(t==='mc')return '<ol class="mzp-choices'+(it.half?' mzp-ch2':choiceCols(it.choices))+'">'+it.choices.map(function(c,i){return '<li><span class="mzp-let">'+LET.charAt(i)+'</span><span class="mzp-ct">'+clean(c)+'</span></li>'}).join('')+'</ol>'
    ;
  if(t==='tf')return '<div class="mzp-tf"><span class="mzp-tfbox">'+tr('True')+'</span><span class="mzp-tfbox">'+tr('False')+'</span><span class="mzp-why">'+tr('If false, correct it:')+'<i class="mzp-line"></i></span></div>';
  if(t==='match')return '<div class="mzp-match"><ol class="mzp-terms">'+it.terms.map(function(x,i){return '<li><span class="mzp-num">'+(i+1)+'</span><b>'+esc(x)+'</b><span class="mzp-lbox"></span></li>'}).join('')+'</ol>'
    +'<ol class="mzp-defs">'+it.defs.map(function(x,i){return '<li><span class="mzp-let">'+LET.charAt(i)+'</span><span>'+esc(x)+'</span></li>'}).join('')+'</ol></div>';
  if(t==='write')return it.work?'<div class="mzp-work"><span class="mzp-wlabel">'+tr('My question and working')+'</span></div>':'<div class="mzp-lines"><i></i><i></i><i></i></div>';
  var box;
  if(t==='pair')box='<span class="mzp-pair">( <span class="mzp-blank mzp-sm"></span> , <span class="mzp-blank mzp-sm"></span> )</span>';
  else if(t==='sci')box='<span class="mzp-sci"><span class="mzp-blank mzp-sm"></span> × 10<sup><span class="mzp-blank mzp-xs"></span></sup></span>';
  else box=(it.pre?'<span class="mzp-unit">'+it.pre+'</span>':'')+'<span class="mzp-blank'+(t==='text'?' mzp-wide':'')+'"></span>'+(it.unit?'<span class="mzp-unit">'+it.unit+'</span>':'');
  var tip=t==='frac'?'<small>'+tr('simplest form')+'</small>':'';
  return '<div class="mzp-work'+(maths?'':' mzp-work-s')+'"><span class="mzp-wlabel">'+tr('Working')+'</span></div><div class="mzp-ans"><b>'+tr('Answer:')+'</b> '+box+tip+'</div>';
}
function qCard(it,i,maths){
  var tier=it.tier&&maths?'<span class="mzp-tier t-'+TIERS[it.tier][1]+'">'+tr(TIERS[it.tier][0])+'</span>':'';
  var kind=(it.type==='match'?'mzp-q-match':it.type==='mc'?'mzp-q-mc':'mzp-q-open')+(maths||it.half?'':' mzp-full');
  return '<li class="mzp-q '+kind+' qc'+(i%5)+'"><div class="mzp-qhead"><span class="mzp-qn">'+(i+1)+'</span>'+tier+'</div>'
    +'<div class="mzp-qbody"><div class="mzp-qtext">'+clean(it.q)+'</div>'+answerZone(it,maths)+'</div></li>';
}
function header(info,L,subtitle){
  var crumbs=[info.course,info.unit].filter(Boolean).map(esc).join(' · ');
  return '<header class="mzp-head"><div class="mzp-band"><span class="mzp-brand">mrzocchi.com</span><span class="mzp-crumbs">'+crumbs+'</span></div>'
    +'<div class="mzp-titlerow"><div class="mzp-badge">🖨️</div><div><div class="mzp-kicker">'+esc(subtitle)+'</div><h1 class="mzp-title">'+esc(info.title||'Practice sheet')+'</h1></div></div>';
}
function render(data,L,info){
  var maths=data.maths,items=data.items,ch=data.challenge;
  var h=header(info,L,tr('Practice sheet'))
    +'<div class="mzp-fields"><label>'+tr('Name')+'<i></i></label><label class="mzp-f-sm">'+tr('Date')+'<i></i></label><label class="mzp-f-sm">'+tr('Class')+'<i></i></label></div>'
    +(info.goal?'<div class="mzp-goal">🎯 <b>'+tr('I can')+'</b> '+esc(info.goal)+'</div>':'')
    +'<div class="mzp-howto">'+(maths?tr('Show your working in each box. Questions get harder:')+' <span class="mzp-tier t-b">'+tr('Bronze')+'</span> → <span class="mzp-tier t-s">'+tr('Silver')+'</span> → <span class="mzp-tier t-g">'+tr('Gold')+'</span>'
      :tr('Read each question carefully. For multiple choice, circle one letter.'))
    +'<span class="mzp-score">'+tr('Score')+' <i></i> / '+items.length+'</span></div></header>';
  var qs='<ol class="mzp-qs mzp-grid '+(maths?'mzp-grid-m':'mzp-grid-s')+'">'+items.map(function(it,i){return qCard(it,i,maths)}).join('')+'</ol>';
  var chal='';
  if(ch){chal='<section class="mzp-chal"><h2>🧗 '+tr('Challenge')+'</h2><div class="mzp-qtext">'+clean(ch.q)+'</div>'
    +(ch.item?answerZone(ch.item,maths)+(ch.item.type==='mc'?'':'<div class="mzp-explain">✍️ '+tr('Then explain how you could check that your answer is right.')+'<div class="mzp-lines"><i></i><i></i></div></div>')
      :'<div class="mzp-lines mzp-lines-chal"><i></i><i></i><i></i></div>')+'</section>'}
  var reflect='<section class="mzp-reflect"><b>'+tr('How did it go?')+'</b> <span>😟 '+tr('I need help')+'</span><span>🙂 '+tr('Getting there')+'</span><span>😎 '+tr('I\'ve got this')+'</span></section>';
  var sheet='<section class="mzp-page mzp-sheet">'+h+qs+chal+reflect+'</section>';
  /* answer key */
  var key='<section class="mzp-page mzp-key">'+header(info,L,tr('Answer key'))+'<p class="mzp-keynote">'+tr('Mark your work, then read the worked solution for anything you got wrong.')+'</p><ol class="mzp-keylist">'
    +items.map(function(it,i){var a=answerText(it);var sol=it.sol?clean(it.sol):'';
      return '<li class="mzp-k'+(it.type==='match'?' mzp-kfull':'')+'"><span class="mzp-qn">'+(i+1)+'</span><div>'+(a?'<div class="mzp-kans">'+a+'</div>':'')+(sol?'<div class="mzp-ksol">'+sol+'</div>':'')+'</div></li>'}).join('')+'</ol>'
    +(ch?'<div class="mzp-kchal"><h3>🧗 '+tr('Challenge')+'</h3>'+(ch.item?'<div class="mzp-kans">'+answerText(ch.item)+'</div>':'')+(ch.sol?'<div class="mzp-ksol">'+(ch.open?'<i>'+tr('Model answer:')+'</i> ':'')+clean(ch.sol)+'</div>':'')+'</div>':'')
    +'</section>';
  return sheet+key;
}

/* ---------- overlay ---------- */
var root=null,lastFocus=null,state=null;
function ensureCss(){if(document.querySelector('link[data-mzp-css]'))return;var l=document.createElement('link');l.rel='stylesheet';l.href=CSS_HREF;l.setAttribute('data-mzp-css','');document.head.appendChild(l)}
function regenerate(){if(!root||!state)return;var data=build(state.L,state.info);root.querySelector('.mzp-doc').innerHTML=render(data,state.L,state.info);state.data=data;root.querySelector('.mzp-doc').scrollTop=0}
function close(){if(!root)return;root.remove();root=null;document.documentElement.classList.remove('mzp-open');document.removeEventListener('keydown',onKey);if(lastFocus&&lastFocus.focus)lastFocus.focus()}
function onKey(e){if(e.key==='Escape')close()}
function open(L,info){
  info=info||{};
  if(!L){var s=document.getElementById('lesson-data');L=s?JSON.parse(s.textContent):{}}
  ensureCss();if(root)close();
  lastFocus=document.activeElement;state={L:L,info:info};
  var c=COLORS[info.ucolor]||COLORS[info.color]||COLORS.mint,c2=COLORS[info.color]||COLORS.sun;
  root=document.createElement('div');root.className='mzp-root';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label',tr('Printable practice sheet'));
  root.style.setProperty('--mzp-c',c[0]);root.style.setProperty('--mzp-s',c[1]);root.style.setProperty('--mzp-c2',c2[0]);root.style.setProperty('--mzp-s2',c2[1]);
  root.innerHTML='<div class="mzp-bar"><b class="mzp-bar-t">🖨️ '+tr('Printable practice sheet')+'</b>'
    +'<label class="mzp-keytoggle"><input type="checkbox" checked> '+tr('Include answer key')+'</label>'
    +'<button type="button" class="mzp-btn mzp-new">🔄 '+tr('New questions')+'</button>'
    +'<button type="button" class="mzp-btn mzp-print">🖨️ '+tr('Print')+'</button>'
    +'<button type="button" class="mzp-btn mzp-close" aria-label="'+tr('Close')+'">✕</button></div><div class="mzp-doc"></div>';
  document.body.appendChild(root);document.documentElement.classList.add('mzp-open');
  root.querySelector('.mzp-new').onclick=regenerate;
  root.querySelector('.mzp-print').onclick=function(){window.print()};
  root.querySelector('.mzp-close').onclick=close;
  root.querySelector('.mzp-keytoggle input').onchange=function(){root.classList.toggle('mzp-nokey',!this.checked)};
  document.addEventListener('keydown',onKey);
  regenerate();
  root.querySelector('.mzp-print').focus({preventScroll:true});
  return root;
}
/* auto-wire any [data-mzprint] button on lesson pages */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-mzprint]');if(!b)return;e.preventDefault();
  var info={};try{info=JSON.parse(b.getAttribute('data-mzprint')||'{}')}catch(err){}
  open(null,info)});
window.MZPrint={open:open,close:close,build:build,regenerate:regenerate};
})();
