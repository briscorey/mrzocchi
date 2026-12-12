/* Mr Zocchi courses — end-of-unit review test (unit pages) + best-score badges (course pages).
   Needs courses.js (window.MZP, MZU, MZCourses.renderItem) and, for maths, mathgen.js (window.MZG). */
(function(){
'use strict';
function tr(s){return (window.T&&typeof T==='function')?T(s):s}
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function esc(s){return (''+s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var U=window.MZU;

/* ---------- item building ---------- */
function shuffle(a){return U.shuffle(a)}
function fromBank(b){var c=shuffle(b.o.map(function(x,i){return {x:x,i:i}}));
  return {q:b.q,type:'mc',choices:c.map(function(o){return o.x}),ans:c.findIndex(function(o){return o.i===b.a}),sol:b.why}}
function vocabItem(L,v){var vocab=L.vocab||[];if(vocab.length<4)return null;
  var others=shuffle(vocab.filter(function(x){return x[0]!==v[0]})).slice(0,3).map(function(x){return x[0]});
  return U.mcq(tr('Which word matches this meaning?')+'<div class="pq-def">“'+v[1]+'”</div>',v[0],others,'<b>'+v[0]+'</b>: '+v[1])}
function valid(it){
  if(!it||typeof it!=='object'||it.q==null||!(''+it.q).replace(/<[^>]*>/g,'').trim())return false;
  if(it.type==='mc')return Array.isArray(it.choices)&&it.choices.length>=2&&it.ans>=0&&it.ans<it.choices.length&&it.choices.every(function(c){return c!=null&&(''+c).trim()!==''});
  if(it.ans==null)return false;
  if(typeof it.ans==='number'&&!isFinite(it.ans))return false;
  return true;
}
/* per-lesson source: rotates generators, draws bank questions without replacement, then vocab */
function Source(L){
  var gens=(L.gens||[]).filter(function(g){return window.MZG&&typeof MZG[g]==='function'});
  this.L=L;this.gens=shuffle(gens);this.gi=0;
  this.bank=shuffle(L.quiz||[]);this.vocab=shuffle(L.vocab||[]);
}
Source.prototype.next=function(){
  var s=this;
  function gen(){if(!s.gens.length)return null;var g=s.gens[s.gi++%s.gens.length];try{return MZG[g](2)}catch(e){console.error('[unitreview] '+g,e);return null}}
  if(s.gens.length&&(!s.bank.length||Math.random()<0.75)){var it=gen();if(valid(it))return it}
  if(s.bank.length)return fromBank(s.bank.pop());
  if(s.gens.length){var it2=gen();if(valid(it2))return it2}
  if(s.vocab.length)return vocabItem(s.L,s.vocab.pop());
  return null;
};
function buildTest(lessons,N){
  var srcs=lessons.map(function(L){return new Source(L)});
  /* slots: one round covering every lesson, then shuffled rounds until N */
  var slots=lessons.map(function(_,i){return i});
  while(slots.length<N)slots=slots.concat(shuffle(lessons.map(function(_,i){return i})));
  slots=slots.slice(0,N);
  var items=[],seen={};
  function key(it){return (it.q+'|'+(it.choices||[]).join('|')).replace(/\s+/g,' ')}
  function tryLesson(li){for(var t=0;t<14;t++){var it=srcs[li].next();if(!valid(it))continue;var k=key(it);if(seen[k])continue;seen[k]=1;it._li=li;return it}return null}
  slots.forEach(function(li){
    var it=tryLesson(li);
    if(!it){var others=shuffle(lessons.map(function(_,i){return i}).filter(function(i){return i!==li}));for(var o=0;o<others.length&&!it;o++)it=tryLesson(others[o])}
    if(it)items.push(it);
  });
  return interleave(items);
}
/* shuffle so that neighbouring questions come from different lessons where possible */
function interleave(items){
  var best=items,bestBad=1e9;
  for(var t=0;t<40;t++){var a=shuffle(items),bad=0;for(var i=1;i<a.length;i++)if(a[i]._li===a[i-1]._li)bad++;
    if(bad<bestBad){best=a;bestBad=bad}if(!bad)break}
  return best;
}

/* ---------- spaced retakes: 3 and 6 weeks after first passing (70%+) ---------- */
var PASS=70,DAY=864e5;
function retake(r){
  if(!r)return null;
  var at=r.passedAt||(r.best!=null&&r.best/(r.total||10)*100>=PASS?r.when:null);if(!at)return null;
  var hist=r.hist||[],out=null;
  [[1,21],[2,42]].some(function(x){var due=at+x[1]*DAY,done=hist.some(function(h){return h.when>=due});
    if(!done){out={which:x[0],due:Date.now()>=due,date:new Date(due),days:Math.max(0,Math.ceil((due-Date.now())/DAY))};return true}});
  return out;
}

/* ---------- confetti ---------- */
function burst(host){var c=['#FFC83D','#FF4F6D','#7B5CFF','#2FA8FF','#14B89A','#FF8A3D','#9BD63F'];
  for(var i=0;i<44;i++){var s=el('span','confetto');s.style.left=(5+Math.random()*90)+'%';s.style.top=(30+Math.random()*30)+'%';s.style.background=c[i%c.length];
    s.style.animationDelay=(Math.random()*.45)+'s';host.appendChild(s);setTimeout(function(x){return function(){x.remove()}}(s),2400)}}

/* ---------- unit page ---------- */
function initReview(){
  var root=document.getElementById('unit-review'),ds=document.getElementById('unit-review-data');
  if(!root||!ds||!window.MZCourses)return;
  var D;try{D=JSON.parse(ds.textContent)}catch(e){return}
  var lessons=(D.lessons||[]).filter(function(L){return (L.gens&&L.gens.length)||(L.quiz&&L.quiz.length)||((L.vocab||[]).length>=4)});
  if(!lessons.length){root.hidden=true;return}
  var rid=D.rid,N=(D.lessons||[]).length>6?12:10;
  var start=root.querySelector('.rv-start'),area=root.querySelector('.rv-area'),intro=root.querySelector('.rv-intro'),bestEl=root.querySelector('.rv-best');
  function showBest(){var p=MZP.get(rid+'/review');if(p&&p.best!=null&&bestEl){bestEl.hidden=false;bestEl.innerHTML='🏆 '+tr('Best')+' <b>'+p.best+'/'+(p.total||N)+'</b>'}}
  showBest();showRetake();
  start.onclick=run;
  function showRetake(){var r=retake(MZP.get(rid+'/review')),n=root.querySelector('.rv-retake');
    if(!n){n=el('p','rv-retake');var head=root.querySelector('.rv-head');head.parentNode.insertBefore(n,head.nextSibling)}
    if(!r){n.hidden=true;return}n.hidden=false;n.className='rv-retake'+(r.due?' is-due':'');
    n.innerHTML=r.due?'🔁 <b>'+tr(r.which===1?'3-week retake due now':'6-week retake due now')+'</b> · '+tr('Take a new test to lock this unit into long-term memory.'):'📅 '+tr(r.which===1?'3-week retake':'6-week retake')+': <b>'+r.date.toLocaleDateString(undefined,{day:'numeric',month:'short'})+'</b> ('+r.days+' '+tr('days')+')';}

  function run(){
    var items=buildTest(lessons,N);
    if(!items.length){area.innerHTML='<p>'+tr('Review coming soon.')+'</p>';return}
    var total=items.length,i=0,score=0,res=[];
    intro.hidden=true;area.innerHTML='';root.classList.add('rv-running');
    var top=el('div','rv-top');
    var counter=el('span','rv-count');var tag=el('span','rv-tag');
    top.appendChild(counter);top.appendChild(tag);area.appendChild(top);
    var bar=el('div','rv-dots');bar.setAttribute('aria-hidden','true');
    for(var k=0;k<total;k++)bar.appendChild(el('span','rv-dot'));
    area.appendChild(bar);
    var qb=el('div','pq-box rv-box');area.appendChild(qb);
    function step(){
      [].forEach.call(bar.children,function(d,k){d.classList.toggle('now',k===i)});
      if(i>=total)return end();
      var it=items[i],L=lessons[it._li];
      counter.innerHTML=tr('Question')+' <b>'+(i+1)+'</b> / '+total;
      tag.textContent='📘 '+L.num;tag.title=L.title;
      MZCourses.renderItem(qb,it,function(ok){
        if(ok)score++;res.push({li:it._li,ok:ok});bar.children[i].classList.add(ok?'ok':'no');
        var n=el('button','pq-btn pq-next');n.type='button';n.textContent=i<total-1?tr('Next →'):tr('See my results 🏁');
        n.onclick=function(){i++;step()};qb.appendChild(n);n.focus({preventScroll:true});
      },{noHint:true,focus:true});
      var hb=qb.querySelector('.pq-hint');if(hb)hb.remove();
    }
    function end(){
      root.classList.remove('rv-running');
      var pct=Math.round(score/total*100);
      var p=MZP.get(rid+'/review')||{};
      var best=Math.max(score,p.best!=null&&(p.total||total)===total?p.best:0);
      var now=Date.now(),h=(p.hist||[]).concat([{when:now,pct:pct}]).slice(-12),passedAt=p.passedAt||(pct>=PASS?now:null);
      MZP.set(rid+'/review',{best:best,total:total,last:score,pct:pct,tries:(p.tries||0)+1,when:now,hist:h,passedAt:passedAt});
      showRetake();
      var cls=pct>=80?'great':pct>=60?'ok':'low';
      var msg=pct===100?tr('Perfect! You have nailed this unit 🏆'):pct>=80?tr('Brilliant — this unit is in the bag!'):pct>=60?tr('Good effort! Revise the lessons below, then try again.'):tr('Keep going! Revise the lessons below, practise, then retake the test.');
      var html='<div class="rv-result rv-'+cls+'"><div class="rv-score"><span class="rv-big">'+score+'</span><span class="rv-of">/ '+total+'</span></div>'+
        '<div class="rv-pct">'+pct+'%</div><p class="rv-msg">'+msg+'</p></div>';
      html+='<h3 class="rv-bh">'+tr('Lesson by lesson')+'</h3><div class="rv-break">';
      lessons.forEach(function(L,li){
        var mine=res.filter(function(r){return r.li===li});if(!mine.length)return;
        var wrong=mine.filter(function(r){return !r.ok}).length;
        html+='<div class="rv-row'+(wrong?' has-miss':'')+'"><span class="rv-ln">'+esc(L.num)+'</span><span class="rv-lt">'+esc(L.title)+'</span>'+
          '<span class="rv-chips">'+mine.map(function(r){return '<span class="rv-chip '+(r.ok?'ok':'no')+'">'+(r.ok?'✅':'❌')+'</span>'}).join('')+'</span>'+
          (wrong?'<a class="rv-revise" href="'+esc(L.url)+'">'+tr('Revise')+' '+esc(L.num)+' →</a>':'<span class="rv-solid">🌟 '+tr('Solid')+'</span>')+'</div>';
      });
      html+='</div>';
      qb.className='rv-box rv-done';qb.innerHTML=html;
      top.innerHTML='<span class="rv-count">🏁 '+tr('Review complete')+'</span>';
      var again=el('button','pq-btn pq-big rv-again');again.type='button';again.textContent=tr('🔁 Take a new review test');again.onclick=run;qb.appendChild(again);
      showBest();
      if(pct>=80)burst(root);
      root.scrollIntoView({behavior:'smooth',block:'start'});
    }
    step();
  }
}

/* ---------- course page badges ---------- */
function badges(){
  if(!window.MZP)return;
  document.querySelectorAll('[data-review-of]').forEach(function(n){
    var p=MZP.get(n.dataset.reviewOf+'/review');
    if(p&&p.best!=null){var t=p.total||10,rt=retake(p);n.textContent=(rt&&rt.due?'🔁 '+tr('Retake due'):'🏁 '+p.best+'/'+t);n.hidden=false;n.title=rt&&rt.due?tr('A spaced retake of the unit test is due'):tr('Best unit review score');n.classList.toggle('rv-gold',p.best/t>=.8&&!(rt&&rt.due));n.classList.toggle('rv-due',!!(rt&&rt.due))}
    else n.hidden=true;
  });
}
document.addEventListener('DOMContentLoaded',function(){initReview();badges()});
window.MZReview={badges:badges,retake:retake};
})();
