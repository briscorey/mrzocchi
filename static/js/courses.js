/* Mr Zocchi courses — progress tracking, practice engine, quiz, worked-example stepper */
(function(){
'use strict';
var KEY='mz-progress-v1';
function load(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}}
function save(p){try{localStorage.setItem(KEY,JSON.stringify(p))}catch(e){}}
var MZP=window.MZP={
  get:function(id){return load()[id]||null},
  set:function(id,v){var p=load();p[id]=Object.assign(p[id]||{},v);save(p)},
  all:load
};
function tr(s){return (window.T&&typeof T==='function')?T(s):s}

/* ---------- helpers shared with generators ---------- */
var U=window.MZU={
  ri:function(a,b){return Math.floor(Math.random()*(b-a+1))+a},
  pick:function(a){return a[Math.floor(Math.random()*a.length)]},
  shuffle:function(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a},
  gcd:function(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=b;b=a%b;a=t}return a||1},
  lcm:function(a,b){return Math.abs(a*b)/U.gcd(a,b)},
  r:function(x,d){var m=Math.pow(10,d==null?2:d);return Math.round(x*m)/m},
  fr:function(n,d){if(d<0){n=-n;d=-d}var g=U.gcd(n,d);n/=g;d/=g;if(d===1)return ''+n;return '<span class="fr"><sup>'+n+'</sup><span class="fs">/</span><sub>'+d+'</sub></span>'},
  frt:function(n,d){if(d<0){n=-n;d=-d}var g=U.gcd(n,d);n/=g;d/=g;return d===1?''+n:n+'/'+d},
  mixed:function(n,d){var g=U.gcd(n,d);n/=g;d/=g;if(d===1)return ''+n;var w=Math.floor(Math.abs(n)/d),r=Math.abs(n)%d,s=n<0?'−':'';return w?s+w+' '+U.fr(r,d):s+U.fr(r,d)},
  neg:function(x){return x<0?'−'+Math.abs(x):''+x},
  fmt:function(x){x=U.r(x,6);return x<0?'−'+Math.abs(x).toLocaleString('en-US',{maximumFractionDigits:6}):x.toLocaleString('en-US',{maximumFractionDigits:6})},
  mcq:function(q,right,wrongs,sol,hint){var c=U.shuffle([right].concat(wrongs.filter(function(w,i,a){return w!==right&&a.indexOf(w)===i}).slice(0,3)));return {q:q,type:'mc',choices:c,ans:c.indexOf(right),sol:sol,hint:hint}}
};

/* ---------- answer parsing ---------- */
function parseNum(s){
  s=(''+s).trim().replace(/[−–—]/g,'-').replace(/^[a-z]\s*=\s*/i,'').replace(/\s*[a-zµ°%²³].*$/i,'').replace(/,/g,'').replace(/\s+/g,' ').replace(/[^0-9.\/\- ]/g,'').trim();
  if(!s)return NaN;
  var m=s.match(/^(-?)(\d+) (\d+)\/(\d+)$/);
  if(m){var v=+m[2]+ (+m[3])/(+m[4]);return m[1]?-v:v}
  m=s.match(/^(-?\d*\.?\d+)\/(-?\d*\.?\d+)$/);
  if(m)return (+m[1])/(+m[2]);
  s=s.replace(/ /g,'');
  return s===''||isNaN(+s)?NaN:+s;
}
function norm(s){return (''+s).toLowerCase().replace(/[−–—]/g,'-').replace(/\s+/g,'').replace(/[×·]/g,'*').replace(/\*/g,'')}
function check(item,val){
  if(item.type==='mc')return +val===item.ans;
  if(item.type==='text'){var n=norm(val);return [].concat(item.ans).some(function(a){return norm(a)===n})}
  if(item.type==='sci'){var t=(''+val).replace(/[−–—]/g,'-').replace(/\s+/g,'').replace(/[×xX*·]10\^?\(?(-?\d+)\)?$/,'e$1');var mm=t.match(/^(-?\d*\.?\d+)e(-?\d+)$/i);if(!mm)return false;var man=+mm[1];return Math.abs(man)>=1&&Math.abs(man)<10&&Math.abs(man-item.ans[0])<1e-9&&+mm[2]===item.ans[1]}
  if(item.type==='pair'){var m=(''+val).replace(/[−–—]/g,'-').match(/-?\d*\.?\d+/g);return !!m&&m.length===2&&Math.abs(+m[0]-item.ans[0])<1e-6&&Math.abs(+m[1]-item.ans[1])<1e-6}
  var v=parseNum(val);if(isNaN(v))return false;
  var target=item.type==='frac'?item.ans[0]/item.ans[1]:item.ans;
  var tol=item.tol!=null?item.tol:Math.max(1e-6,Math.abs(target)*1e-6);
  if(item.type==='frac'&&item.tol==null)tol=0.0015;
  return Math.abs(v-target)<=tol;
}
MZU.check=check;MZU.parseNum=parseNum;

/* ---------- question renderer ---------- */
function renderItem(box,item,onDone,opts){
  opts=opts||{};
  box.innerHTML='';
  var q=el('div','pq-q');q.innerHTML=item.q;box.appendChild(q);
  var fb=el('div','pq-fb');var answered=false;
  function finish(ok,given){
    if(answered&&!opts.retry)return;answered=true;
    fb.className='pq-fb '+(ok?'ok':'no');
    var right=item.type==='mc'?item.choices[item.ans]:item.type==='frac'?(item.show||MZU.frt(item.ans[0],item.ans[1])):item.type==='text'?[].concat(item.ans)[0]:item.type==='pair'?'('+item.ans.join(', ')+')':item.type==='sci'?item.show:(item.show||MZU.fmt(item.ans));
    fb.innerHTML=(ok?'<b>'+tr('✅ Correct!')+'</b> ':'<b>'+tr('❌ Not quite.')+'</b> '+tr('Answer:')+' <b>'+right+'</b>')+(item.sol?'<div class="pq-sol">'+item.sol+'</div>':'');
    onDone&&onDone(ok);
  }
  if(item.type==='mc'){
    var g=el('div','pq-choices');
    item.choices.forEach(function(c,i){var b=el('button','pq-choice');b.type='button';b.innerHTML=c;b.onclick=function(){if(answered)return;
      var ok=i===item.ans;b.classList.add(ok?'right':'wrong');if(!ok&&g.children[item.ans])g.children[item.ans].classList.add('right');finish(ok)};g.appendChild(b)});
    box.appendChild(g);
  }else{
    var f=el('form','pq-form');
    var inp=el('input','pq-input');inp.setAttribute('autocomplete','off');inp.setAttribute('inputmode',item.type==='text'||item.type==='pair'||item.type==='sci'?'text':'decimal');
    inp.placeholder=item.type==='frac'?tr('e.g. 3/4 or 1 1/2'):item.type==='pair'?'(x, y)':tr('Your answer');
    var pre=item.pre?el('span','pq-unit'):null;if(pre){pre.innerHTML=item.pre;f.appendChild(pre)}
    f.appendChild(inp);
    if(item.unit){var u=el('span','pq-unit');u.innerHTML=item.unit;f.appendChild(u)}
    var sb=el('button','pq-btn pq-submit');sb.type='submit';sb.textContent=tr('Check');f.appendChild(sb);
    var err=el('div','pq-err');
    f.onsubmit=function(e){e.preventDefault();if(answered)return;if(!inp.value.trim()){err.textContent=tr('Type an answer first.');return}
      if(item.type!=='text'&&item.type!=='pair'&&item.type!=='sci'&&isNaN(parseNum(inp.value))){err.textContent=tr('Use a number, like 12, 0.5 or 3/4.');return}
      err.textContent='';var ok=check(item,inp.value);inp.classList.add(ok?'right':'wrong');inp.disabled=true;sb.disabled=true;finish(ok,inp.value)};
    inp.oninput=function(){err.textContent=''};
    box.appendChild(f);box.appendChild(err);
    if(opts.focus)setTimeout(function(){inp.focus({preventScroll:true})},30);
  }
  if(item.hint&&!opts.noHint){var hb=el('button','pq-btn pq-hint');hb.type='button';hb.textContent=tr('💡 Hint');hb.onclick=function(){hb.outerHTML='<div class="pq-hinttext">💡 '+item.hint+'</div>'};box.appendChild(hb)}
  box.appendChild(fb);
}
function el(t,c){var e=document.createElement(t);if(c)e.className=c;return e}

/* ---------- item sources ---------- */
function vocabItem(L,v){var vocab=L.vocab||[];if(vocab.length<2)return null;v=v||U.pick(vocab);var others=U.shuffle(vocab.filter(function(x){return x[0]!==v[0]})).slice(0,3).map(function(x){return x[0]});
  return U.mcq(tr('Which word matches this meaning?')+'<div class="pq-def">“'+v[1]+'”</div>',v[0],others,'<b>'+v[0]+'</b>: '+v[1]);}
function dataOf(){var s=document.getElementById('lesson-data');return s?JSON.parse(s.textContent):null}
function makeItem(L,tier){
  var gens=(L.gens||[]).filter(function(g){return window.MZG&&MZG[g]});
  var bank=(L.quiz||[]).map(function(q){return {q:q.q,type:'mc',choices:q.o,ans:q.a,sol:q.why}});
  var useGen=gens.length&&(!bank.length||Math.random()<0.8);
  if(useGen){try{return MZG[U.pick(gens)](tier)}catch(e){console.error(e)}}
  var vocab=L.vocab||[];
  var pv=tier===1?0.7:tier===2?0.25:0.15;
  if(vocab.length>=4&&(Math.random()<pv||!bank.length))return vocabItem(L);
  if(bank.length){var b=U.pick(bank);var c=b.choices.map(function(x,i){return {x:x,i:i}});c=U.shuffle(c);return {q:b.q,type:'mc',choices:c.map(function(o){return o.x}),ans:c.findIndex(function(o){return o.i===b.ans}),sol:b.sol}}
  return null;
}

/* ---------- practice panel ---------- */
function initPractice(L){
  var root=document.getElementById('practice');if(!root)return;
  var tier=1,streak=0,correct=0,total=0;
  var box=root.querySelector('.pq-box'),stats=root.querySelector('.pq-stats');
  root.querySelectorAll('.tier-btn').forEach(function(b){b.onclick=function(){root.querySelectorAll('.tier-btn').forEach(function(x){x.classList.remove('on')});b.classList.add('on');tier=+b.dataset.tier;next()}});
  function draw(){stats.innerHTML='<span class="st st-a">🔥 '+tr('Streak')+' <b>'+streak+'</b></span><span class="st st-b">✅ <b>'+correct+'</b> / '+total+'</span>'}
  var lastQ='';
  function next(){var it=makeItem(L,tier),g=0;while(it&&it.q===lastQ&&g++<8)it=makeItem(L,tier);if(it)lastQ=it.q;if(!it){box.innerHTML='<p>'+tr('Practice coming soon.')+'</p>';return}
    renderItem(box,it,function(ok){total++;if(ok){correct++;streak++}else streak=0;draw();try{document.dispatchEvent(new CustomEvent('mz:answer',{detail:{id:L.id,ok:ok,streak:streak,where:'practice'}}))}catch(e){}
      var p=MZP.get(L.id)||{};MZP.set(L.id,{practised:(p.practised||0)+1});
      var n=el('button','pq-btn pq-next');n.type='button';n.textContent=tr('Next question →');n.onclick=next;box.appendChild(n);n.focus({preventScroll:true})},{focus:false})}
  draw();next();
}

/* ---------- mastery check ---------- */
function initCheck(L){
  var root=document.getElementById('check');if(!root)return;
  var start=root.querySelector('.ck-start'),area=root.querySelector('.ck-area');
  start.onclick=function(){run()};
  var prev=MZP.get(L.id);if(prev&&prev.best!=null)root.querySelector('.ck-best').textContent=tr('Best score:')+' '+prev.best+'/5'+(prev.mastered?' ⭐':'');
  function run(){
    var items=[],tries=0;
    var bank=(L.quiz||[]).slice();
    while(items.length<5&&tries<40){tries++;var it;
      if(!(L.gens||[]).length&&bank.length){var b=bank.splice(U.ri(0,bank.length-1),1)[0];var c=U.shuffle(b.o.map(function(x,i){return {x:x,i:i}}));it={q:b.q,type:'mc',choices:c.map(function(o){return o.x}),ans:c.findIndex(function(o){return o.i===b.a}),sol:b.why}}
      else it=makeItem(L,2);
      if(it&&!items.some(function(x){return x.q===it.q}))items.push(it)}
    U.shuffle(L.vocab||[]).forEach(function(v){if(items.length<5){var it=vocabItem(L,v);if(it&&!items.some(function(x){return x.q===it.q}))items.push(it)}});
    var N=items.length;
    var i=0,score=0;area.innerHTML='';start.style.display='none';
    var bar=el('div','ck-bar');area.appendChild(bar);
    var qb=el('div','pq-box');area.appendChild(qb);
    function step(){
      bar.innerHTML=items.map(function(_,k){return '<span class="ck-dot'+(k<i?' done':'')+(k===i?' now':'')+'"></span>'}).join('');
      if(i>=items.length)return end();
      renderItem(qb,items[i],function(ok){if(ok)score++;bar.children[i].classList.add(ok?'ok':'no');
        var n=el('button','pq-btn pq-next');n.type='button';n.textContent=i<items.length-1?tr('Next →'):tr('See my score');n.onclick=function(){i++;step()};qb.appendChild(n)},{noHint:true});
    }
    function end(){
      var p=MZP.get(L.id)||{};var mastered=score>=4||p.mastered;
      score=Math.round(score*5/N);mastered=score>=4||p.mastered;MZP.set(L.id,{best:Math.max(score,p.best||0),mastered:mastered,last:Date.now()});
      var msg=score===5?tr('Perfect! Lesson mastered ⭐'):score>=4?tr('Great work — lesson mastered ⭐'):score>=3?tr('Nearly there. Review the example, then try again.'):tr('Go back over Learn and the worked example, practise a few more, then try again.');
      qb.innerHTML='<div class="ck-result s'+score+'"><div class="ck-score">'+score+'<small>/5</small></div><p>'+msg+'</p></div>';
      var again=el('button','pq-btn');again.textContent=tr('Try again');again.onclick=run;qb.appendChild(again);
      if(score>=4)burst(root);
      try{document.dispatchEvent(new CustomEvent('mz:check',{detail:{id:L.id,score:score,mastered:mastered,firstMastery:mastered&&!p.mastered}}))}catch(e){}
      root.querySelector('.ck-best').textContent=tr('Best score:')+' '+Math.max(score,p.best||0)+'/5'+(mastered?' ⭐':'');
      markDone();
    }
    step();
  }
}
function burst(host){var c=['#FFC83D','#FF4F6D','#7B5CFF','#2FA8FF','#14B89A','#FF8A3D'];for(var i=0;i<28;i++){var s=el('span','confetto');s.style.left=(10+Math.random()*80)+'%';s.style.background=c[i%c.length];s.style.animationDelay=(Math.random()*.3)+'s';s.style.transform='rotate('+Math.random()*360+'deg)';host.appendChild(s);setTimeout(function(x){return function(){x.remove()}}(s),1800)}}

/* ---------- worked example stepper ---------- */
function initExample(){
  document.querySelectorAll('.ex-card').forEach(function(card){
    var steps=card.querySelectorAll('.ex-step'),btn=card.querySelector('.ex-next'),shown=0;
    if(!btn)return;
    steps.forEach(function(s){s.classList.add('hidden')});
    btn.onclick=function(){if(shown<steps.length){steps[shown].classList.remove('hidden');shown++}
      if(shown>=steps.length){btn.style.display='none';var a=card.querySelector('.ex-answer');if(a)a.classList.remove('hidden')}};
    var a=card.querySelector('.ex-answer');if(a)a.classList.add('hidden');
  });
  document.querySelectorAll('.reveal-btn').forEach(function(b){b.onclick=function(){var t=document.getElementById(b.dataset.target);if(t){t.hidden=!t.hidden;b.setAttribute('aria-expanded',!t.hidden)}}});
}

/* ---------- progress displays on lists ---------- */
function markDone(){
  document.querySelectorAll('[data-lesson-id]').forEach(function(n){var p=MZP.get(n.dataset.lessonId);n.classList.toggle('is-mastered',!!(p&&p.mastered));n.classList.toggle('is-started',!!(p&&(p.practised||p.best!=null||p.visited)))});
  document.querySelectorAll('[data-progress-of]').forEach(function(n){
    var ids=n.dataset.progressOf.split(',');var done=ids.filter(function(id){var p=MZP.get(id);return p&&p.mastered}).length;
    var pct=ids.length?Math.round(done/ids.length*100):0;
    n.style.setProperty('--pct',pct);var t=n.querySelector('.ring-num');if(t)t.textContent=pct+'%';
    var c=n.querySelector('.ring-count');if(c)c.textContent=done+' / '+ids.length;
  });
}
window.MZCourses={markDone:markDone,renderItem:renderItem};

document.addEventListener('DOMContentLoaded',function(){
  var L=dataOf();
  if(L){MZP.set(L.id,{visited:Date.now()});initPractice(L);initCheck(L);}
  initExample();markDone();
  var rb=document.getElementById('reset-progress');if(rb)rb.onclick=function(){if(rb.dataset.armed){localStorage.removeItem(KEY);markDone();rb.textContent=tr('Progress cleared');delete rb.dataset.armed}else{rb.dataset.armed=1;rb.textContent=tr('Tap again to clear all progress')}};
});
})();
