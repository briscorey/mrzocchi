/* Mr Zocchi — Mix it up: interleaved practice across lessons and units.
   Each question has two steps: 1) name the strategy (which lesson's idea does this need?), 2) solve it.
   Research: interleaving helps most when students must choose the method, not just apply it.
   Needs courses.js (MZU, MZP, MZCourses.renderItem) and mathgen.js (MZG).
   History in localStorage 'mz-mix' = {runs:[{when,course,to,n,spot,solved}], mixups:{"idA>idB":count}}. */
(function(){
'use strict';
var KEY='mz-mix';
function tr(s){return (window.T&&typeof T==='function')?T(s):s}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function loadH(){var h;try{h=JSON.parse(localStorage.getItem(KEY))}catch(e){}h=(h&&typeof h==='object')?h:{};h.runs=Array.isArray(h.runs)?h.runs:[];h.mixups=h.mixups&&typeof h.mixups==='object'?h.mixups:{};return h}
function saveH(h){try{h.runs=h.runs.slice(-60);localStorage.setItem(KEY,JSON.stringify(h))}catch(e){}}
function P(){return window.MZP?MZP.all():{}}

var MAP=[],ITEMS={},BY={},FLATL=[];
function valid(it){
  if(!it||typeof it!=='object'||it.q==null||!(''+it.q).replace(/<[^>]*>/g,'').trim())return false;
  if(it.type==='mc')return Array.isArray(it.choices)&&it.choices.length>=2&&it.ans>=0&&it.ans<it.choices.length;
  if(it.ans==null)return false;if(typeof it.ans==='number'&&!isFinite(it.ans))return false;return true;
}
function fromBank(b){var c=shuffle(b.o.map(function(x,i){return {x:x,i:i}}));return {q:b.q,type:'mc',choices:c.map(function(o){return o.x}),ans:c.findIndex(function(o){return o.i===b.a}),sol:b.why}}
function usable(id){var L=ITEMS[id]||{};return ((L.gens||[]).some(function(g){return window.MZG&&typeof MZG[g]==='function'}))||(L.quiz||[]).length>0}
/* strategy questions only make sense for real problems, so mixed practice never uses vocab items */
function makeItem(id,tier){
  var L=ITEMS[id]||{},it=null,gens=(L.gens||[]).filter(function(g){return window.MZG&&typeof MZG[g]==='function'}),bank=L.quiz||[];
  for(var t=0;t<10&&!valid(it);t++){
    if(gens.length&&(!bank.length||Math.random()<0.8)){try{it=MZG[pick(gens)](tier)}catch(e){it=null}}
    else if(bank.length)it=fromBank(pick(bank));
  }
  return valid(it)?it:null;
}

/* ---------- pool ---------- */
function courseOf(slug){for(var i=0;i<MAP.length;i++)if(MAP[i].slug===slug)return MAP[i];return null}
function poolFor(cfg){
  var out=[];
  if(cfg.course==='ids'){(cfg.ids||[]).forEach(function(i){var x=FLATL[i];if(x&&usable(x.l.id))out.push(x)});return out}
  if(cfg.course==='mine'){
    var pr=P();
    MAP.forEach(function(c){c.units.forEach(function(u){u.lessons.forEach(function(l){var p=pr[l.id];if(p&&(p.mastered||p.practised||p.best!=null)&&usable(l.id))out.push(BY[l.id])})})});
    return out;
  }
  var c=courseOf(cfg.course);if(!c)return out;
  c.units.forEach(function(u){if(u.num<=cfg.to&&(!cfg.only||u.num===cfg.to))u.lessons.forEach(function(l){if(usable(l.id))out.push(BY[l.id])})});
  return out;
}
/* round-robin across units, random lesson inside each unit, never the same lesson twice in a row */
function schedule(pool,n){
  var byU={};pool.forEach(function(x){(byU[x.u.rid]=byU[x.u.rid]||[]).push(x)});
  var units=Object.keys(byU),out=[],bags={};
  function draw(rid){if(!bags[rid]||!bags[rid].length)bags[rid]=shuffle(byU[rid]);return bags[rid].pop()}
  var order=shuffle(units);
  while(out.length<n){
    for(var i=0;i<order.length&&out.length<n;i++){var x=draw(order[i]),g=0;while(out.length&&x.l.id===out[out.length-1].l.id&&byU[order[i]].length>1&&g++<6)x=draw(order[i]);out.push(x)}
    order=shuffle(units);
    if(units.length===1&&byU[units[0]].length===1)break;
  }
  /* if only one unit, still avoid repeats back to back */
  for(var k=1;k<out.length;k++)if(out[k].l.id===out[k-1].l.id){for(var j=k+1;j<out.length;j++)if(out[j].l.id!==out[k-1].l.id){var t=out[k];out[k]=out[j];out[j]=t;break}}
  return out;
}
function strategyChoices(x,pool){
  var others=shuffle(pool.filter(function(y){return y.l.id!==x.l.id&&y.l.title!==x.l.title}));
  /* prefer near neighbours (same course, other units) because those are the ones students confuse */
  others.sort(function(a,b){return (a.c.slug===x.c.slug?0:1)-(b.c.slug===x.c.slug?0:1)});
  var picks=[],seen={};seen[x.l.title]=1;
  others.forEach(function(y){if(picks.length<3&&!seen[y.l.title]){seen[y.l.title]=1;picks.push(y)}});
  if(picks.length<3){var c=x.c;c.units.forEach(function(u){u.lessons.forEach(function(l){if(picks.length<3&&!seen[l.title]&&BY[l.id]){seen[l.title]=1;picks.push(BY[l.id])}})})}
  return shuffle([x].concat(picks));
}

/* ---------- UI ---------- */
var root,stage,cfg={course:'math-6',to:1,n:10,spot:true,only:false};
var COLORS={tangerine:'#ED7100',mint:'#19A887',grape:'#2C6E91',sky:'#55B6E8',coral:'#E4512F',lime:'#B6CF4C'};
function courseColor(c){return COLORS[c.color]||'#ED7100'}
function readURL(){
  var q=new URLSearchParams(location.search);
  if(q.get('c'))cfg.course=q.get('c');
  if(q.get('to'))cfg.to=Math.max(1,parseInt(q.get('to'),10)||1);
  if(q.get('only')==='1')cfg.only=true;
  if(q.get('ids')){cfg.ids=q.get('ids').split('.').map(function(x){return parseInt(x,36)}).filter(function(i){return FLATL[i]});if(cfg.ids.length){cfg.course='ids';cfg.n=Math.max(10,Math.min(20,cfg.ids.length*2))}}
  if(q.get('n'))cfg.n=[10,15,20].indexOf(+q.get('n'))>=0?+q.get('n'):10;
  if(!q.get('c')&&cfg.course!=='ids'){ /* default: course and furthest unit the student has touched */
    var pr=P(),best=null;
    MAP.forEach(function(c){c.units.forEach(function(u){u.lessons.forEach(function(l){var p=pr[l.id];if(p&&(p.visited||p.practised)){var t=Math.max(p.visited||0,p.last||0);if(!best||t>best.t)best={t:t,c:c.slug,u:u.num}}})})});
    if(best){cfg.course=best.c;cfg.to=best.u}
  }
  var c=courseOf(cfg.course);if(!c&&cfg.course!=='mine'&&cfg.course!=='ids'){cfg.course=MAP[0].slug;c=MAP[0]}
  if(c)cfg.to=Math.min(cfg.to,c.units.length);
}
function setup(){
  stage.innerHTML='';
  var card=el('div','mx-card mx-setup');
  var h=loadH(),last=h.runs.length?h.runs[h.runs.length-1]:null;
  var html='<div class="mx-setup-top"><div><h2 class="mx-title">'+tr('Build your mix')+'</h2><p class="mx-sub">'+tr('Pick a course and how far back to go. Questions come from different lessons, all shuffled.')+'</p></div>'+
    (last?'<div class="mx-last"><span>'+tr('Last mix')+'</span><b>'+last.solved+'/'+last.n+'</b><small>'+tr('Strategy spotted')+' '+last.spot+'/'+last.n+'</small></div>':'')+'</div>';
  html+='<fieldset class="mx-field"><legend><span class="mx-ln">1</span> '+tr('Course')+'</legend><div class="mx-courses">';
  MAP.forEach(function(c){html+='<button type="button" class="mx-course'+(cfg.course===c.slug?' on':'')+'" data-c="'+esc(c.slug)+'" style="--cc:'+courseColor(c)+'"><span class="mx-ce">'+c.emoji+'</span><span>'+esc(tr(c.title))+'</span></button>'});
  if(cfg.ids&&cfg.ids.length)html+='<button type="button" class="mx-course mx-mine'+(cfg.course==='ids'?' on':'')+'" data-c="ids" style="--cc:#E4512F"><span class="mx-ce">🎯</span><span>'+tr('Mission lessons')+' ('+cfg.ids.length+')</span></button>';
  html+='<button type="button" class="mx-course mx-mine'+(cfg.course==='mine'?' on':'')+'" data-c="mine" style="--cc:#B6CF4C"><span class="mx-ce">🎒</span><span>'+tr('Everything I have studied')+'</span></button></div></fieldset>';
  html+='<fieldset class="mx-field mx-unitsf"><legend><span class="mx-ln">2</span> '+tr('Units')+'</legend><div class="mx-units"></div><p class="mx-range"></p></fieldset>';
  html+='<fieldset class="mx-field"><legend><span class="mx-ln">3</span> '+tr('How many questions?')+'</legend><div class="mx-ns">'+[10,15,20].map(function(n){return '<button type="button" class="mx-n'+(cfg.n===n?' on':'')+'" data-n="'+n+'">'+n+'</button>'}).join('')+'</div>'+
    '<label class="mx-toggle"><input type="checkbox" class="mx-spot"'+(cfg.spot?' checked':'')+'> <span>🎯 '+tr('Name the strategy before solving (recommended)')+'</span></label></fieldset>';
  html+='<div class="mx-go-row"><p class="mx-poolinfo" aria-live="polite"></p><button type="button" class="pq-btn pq-big mx-go">'+tr('Start mixing')+' 🔀</button></div>';
  card.innerHTML=html;stage.appendChild(card);
  function units(){
    var box=card.querySelector('.mx-units'),f=card.querySelector('.mx-unitsf'),c=courseOf(cfg.course);
    if(!c){f.hidden=true;return}f.hidden=false;
    box.innerHTML=c.units.map(function(u){var inR=cfg.only?u.num===cfg.to:u.num<=cfg.to;return '<button type="button" class="mx-unit'+(inR?' in':'')+(u.num===cfg.to?' end':'')+'" data-u="'+u.num+'" title="'+esc(u.title)+'" style="--cc:'+courseColor(c)+'"><b>'+u.num+'</b><span>'+u.emoji+'</span></button>'}).join('');
    var u=c.units[cfg.to-1];
    card.querySelector('.mx-range').innerHTML=cfg.to===1?tr('Unit 1 only')+': <b>'+esc(tr(u.title))+'</b>':tr('Units 1 to')+' '+cfg.to+' · '+tr('ending with')+' <b>'+esc(tr(u.title))+'</b>';
    box.querySelectorAll('.mx-unit').forEach(function(b){b.onclick=function(){cfg.to=+b.dataset.u;cfg.only=false;units();info()}});
  }
  function info(){var pool=poolFor(cfg),units={};pool.forEach(function(x){units[x.u.rid]=1});
    var i=card.querySelector('.mx-poolinfo'),go=card.querySelector('.mx-go');
    if(!pool.length){i.textContent=cfg.course==='mine'?tr('Practise or master a few lessons first, then they appear here.'):tr('No practice questions here yet.');go.disabled=true;return}
    go.disabled=false;i.innerHTML='📚 <b>'+pool.length+'</b> '+tr('lessons')+' · 🧩 <b>'+Object.keys(units).length+'</b> '+tr('units')+' '+tr('in the mix');}
  card.querySelectorAll('.mx-course').forEach(function(b){b.onclick=function(){cfg.course=b.dataset.c;cfg.only=false;var c=courseOf(cfg.course);if(c)cfg.to=Math.min(Math.max(cfg.to,1),c.units.length);
    card.querySelectorAll('.mx-course').forEach(function(x){x.classList.toggle('on',x===b)});units();info()}});
  card.querySelectorAll('.mx-n').forEach(function(b){b.onclick=function(){cfg.n=+b.dataset.n;card.querySelectorAll('.mx-n').forEach(function(x){x.classList.toggle('on',x===b)})}});
  card.querySelector('.mx-spot').onchange=function(e){cfg.spot=e.target.checked};
  card.querySelector('.mx-go').onclick=run;
  units();info();
}
function run(){
  var pool=poolFor(cfg);if(!pool.length)return;
  var plan=schedule(pool,cfg.n),items=[];
  plan.forEach(function(x){var it=makeItem(x.l.id,2),g=0;while(it&&items.some(function(o){return o.it.q===it.q})&&g++<6)it=makeItem(x.l.id,2);if(it)items.push({x:x,it:it})});
  if(!items.length){stage.innerHTML='<p class="cx-muted">'+tr('No practice questions here yet.')+'</p>';return}
  var total=items.length,i=0,spot=0,solved=0,res=[];
  stage.innerHTML='';
  var card=el('div','mx-card mx-run');stage.appendChild(card);
  var top=el('div','mx-top');card.appendChild(top);
  var track=el('div','mx-track');track.setAttribute('aria-hidden','true');
  items.forEach(function(o){var d=el('span','mx-pip');d.style.setProperty('--cc',courseColor(o.x.c));track.appendChild(d)});
  card.appendChild(track);
  var body=el('div','mx-body');card.appendChild(body);
  function head(){top.innerHTML='<span class="mx-count">'+tr('Question')+' <b>'+(i+1)+'</b> / '+total+'</span><span class="mx-scores"><span class="mx-s mx-s1" title="'+esc(tr('Strategy spotted'))+'">🎯 '+spot+'</span><span class="mx-s mx-s2" title="'+esc(tr('Solved'))+'">✅ '+solved+'</span></span>'}
  function step(){
    [].forEach.call(track.children,function(d,k){d.classList.toggle('now',k===i)});
    if(i>=total)return end();
    head();body.innerHTML='';
    var o=items[i],x=o.x;
    var r={id:x.l.id,spot:null,ok:null,picked:null};res.push(r);
    var q=el('div','mx-qwrap');body.appendChild(q);
    var preview=el('div','mx-preview pq-q');preview.innerHTML=o.it.q;
    if(cfg.spot){
      var sp=el('div','mx-spotbox');
      sp.appendChild(el('div','mx-step-lab','<span class="mx-badge b1">1</span> '+tr('Which idea do you need for this question?')));
      q.appendChild(sp);q.appendChild(preview);
      var ch=strategyChoices(x,pool),g=el('div','mx-strats');
      ch.forEach(function(y){var b=el('button','mx-strat');b.type='button';b.style.setProperty('--cc',courseColor(y.c));
        b.innerHTML='<span class="mx-sn">'+esc(y.l.num)+'</span><span class="mx-st">'+esc(tr(y.l.title))+'</span>';
        b.onclick=function(){if(r.spot!==null)return;var ok=y.l.id===x.l.id;r.spot=ok;r.picked=y.l.id;if(ok)spot++;
          b.classList.add(ok?'right':'wrong');if(!ok){[].forEach.call(g.children,function(z,k){if(ch[k].l.id===x.l.id)z.classList.add('right')})}
          [].forEach.call(g.children,function(z){z.disabled=true});
          var fb=el('div','mx-spotfb '+(ok?'ok':'no'),ok?'🎯 <b>'+tr('Spot on!')+'</b> '+tr('Now solve it.'):'🔎 <b>'+tr('This one uses')+' '+esc(x.l.num)+' '+esc(tr(x.l.title))+'.</b> '+tr('Now solve it.'));
          sp.appendChild(fb);head();solve();};
        g.appendChild(b)});
      sp.appendChild(g);
    }else{solve()}
    function solve(){
      var lab=el('div','mx-step-lab mx-lab2','<span class="mx-badge b2">'+(cfg.spot?'2':'✏️')+'</span> '+tr('Solve it'));
      if(preview.parentNode)preview.remove();
      q.appendChild(lab);var box=el('div','pq-box mx-solve');q.appendChild(box);
      MZCourses.renderItem(box,o.it,function(ok){r.ok=ok;if(ok)solved++;head();
        track.children[i].classList.add(ok?'ok':'no');if(cfg.spot&&r.spot===false)track.children[i].classList.add('missed');
        try{var p=MZP.get(x.l.id)||{};MZP.set(x.l.id,{practised:(p.practised||0)+1});document.dispatchEvent(new CustomEvent('mz:answer',{detail:{id:x.l.id,ok:ok,streak:0,where:'mix'}}))}catch(e){}
        var n=el('button','pq-btn pq-next');n.type='button';n.textContent=i<total-1?tr('Next →'):tr('See my results 🏁');n.onclick=function(){i++;step()};box.appendChild(n);n.focus({preventScroll:true});
      },{focus:!cfg.spot});
      if(cfg.spot){var inp=box.querySelector('.pq-input');if(inp)setTimeout(function(){inp.focus({preventScroll:true})},40)}
    }
  }
  function end(){
    var h=loadH();
    res.forEach(function(r){if(r.spot===false&&r.picked){var k=r.id+'>'+r.picked;h.mixups[k]=(h.mixups[k]||0)+1}});
    h.runs.push({when:Date.now(),course:cfg.course,to:cfg.to,n:total,spot:cfg.spot?spot:null,solved:solved});saveH(h);
    var pct=Math.round(solved/total*100),cls=pct>=80?'great':pct>=60?'ok':'low';
    var html='<div class="mx-result mx-'+cls+'"><div class="mx-rings">'+
      (cfg.spot?ring(spot,total,'🎯',tr('Strategy spotted'),'#2C6E91'):'')+ring(solved,total,'✅',tr('Solved'),'#19A887')+'</div>'+
      '<p class="mx-msg">'+(pct>=80?tr('Brilliant mixing! Your brain can pick the right tool.'):pct>=60?tr('Good mixing. Check the lessons below, then mix again.'):tr('Mixing is meant to feel hard. That effort is what makes it stick. Revise the lessons below and try again.'))+'</p></div>';
    var cnt={},mix=[];res.forEach(function(r){if(r.spot===false&&r.picked){var k=r.id+'>'+r.picked;if(!cnt[k]){cnt[k]=0;mix.push(r)}cnt[k]++}});
    mix.sort(function(a,b){return cnt[b.id+'>'+b.picked]-cnt[a.id+'>'+a.picked]});mix=mix.slice(0,4);
    if(mix.length){html+='<h3 class="mx-h3">🔀 '+tr('Ideas you mixed up')+'</h3><div class="mx-mixups">';
      mix.forEach(function(r){var a=BY[r.id],b=BY[r.picked];if(!a||!b)return;
        html+='<div class="mx-pair"><a href="'+esc(a.l.url)+'" style="--cc:'+courseColor(a.c)+'"><small>'+tr('It was')+'</small>'+esc(a.l.num)+' '+esc(tr(a.l.title))+'</a><span class="mx-vs">≠</span><a href="'+esc(b.l.url)+'" style="--cc:'+courseColor(b.c)+'"><small>'+tr('You picked')+'</small>'+esc(b.l.num)+' '+esc(tr(b.l.title))+'</a></div>'});
      html+='</div><p class="mx-tip">💡 '+tr('Tip: look at both lessons side by side. What clue in the question tells you which one to use?')+'</p>'}
    var by={};res.forEach(function(r){(by[r.id]=by[r.id]||[]).push(r)});
    html+='<h3 class="mx-h3">📘 '+tr('Lesson by lesson')+'</h3><div class="mx-break">';
    Object.keys(by).forEach(function(id){var x=BY[id],rs=by[id],bad=rs.some(function(r){return !r.ok});
      html+='<div class="mx-row'+(bad?' has-miss':'')+'" style="--cc:'+courseColor(x.c)+'"><span class="mx-rn">'+esc(x.l.num)+'</span><span class="mx-rt">'+esc(tr(x.l.title))+'</span><span class="mx-chips">'+rs.map(function(r){return '<span class="mx-chip '+(r.ok?'ok':'no')+'">'+(r.ok?'✅':'❌')+'</span>'}).join('')+'</span>'+
        (bad?'<a class="mx-revise" href="'+esc(x.l.url)+'">'+tr('Revise')+' →</a>':'<span class="mx-solid">🌟</span>')+'</div>'});
    html+='</div><div class="mx-end-btns"><button type="button" class="pq-btn pq-big mx-again">🔁 '+tr('Mix again')+'</button><button type="button" class="pq-btn mx-change">⚙️ '+tr('Change the mix')+'</button></div>';
    card.innerHTML=html;card.classList.add('mx-done');
    card.querySelector('.mx-again').onclick=run;card.querySelector('.mx-change').onclick=setup;
    if(pct>=80&&!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))confetti(card);
    try{document.dispatchEvent(new CustomEvent('mz:mix',{detail:{n:total,solved:solved,spot:spot}}))}catch(e){}
    root.scrollIntoView({behavior:'smooth',block:'start'});
  }
  step();
}
function ring(v,n,ico,lab,col){var p=Math.round(v/n*100);return '<div class="mx-ring" style="--p:'+p+';--rc:'+col+'"><div class="mx-ring-in"><span class="mx-ri">'+ico+'</span><b>'+v+'</b><small>/ '+n+'</small></div><span class="mx-rl">'+esc(lab)+'</span></div>'}
function confetti(host){var c=['#ED7100','#FFC55E','#19A887','#2C6E91','#E4512F','#55B6E8','#B6CF4C'];for(var i=0;i<40;i++){var s=el('span','confetto');s.style.left=(5+Math.random()*90)+'%';s.style.top='20%';s.style.background=c[i%c.length];s.style.animationDelay=(Math.random()*.4)+'s';host.appendChild(s);setTimeout(function(x){return function(){x.remove()}}(s),2400)}}

/* small banner for course and unit pages: shows the last mix result */
function banners(){var h=loadH();document.querySelectorAll('[data-mix-last]').forEach(function(n){var c=n.dataset.mixLast,r=null;for(var i=h.runs.length-1;i>=0;i--)if(h.runs[i].course===c){r=h.runs[i];break}
  if(r){n.hidden=false;n.textContent=tr('Last mix')+': '+r.solved+'/'+r.n}})}
window.MZMix={mixups:function(){return loadH().mixups},runs:function(){return loadH().runs}};

document.addEventListener('DOMContentLoaded',function(){
  banners();
  root=document.getElementById('mix');if(!root)return;
  stage=root.querySelector('.mx-stage');
  Promise.all([fetch('/courses-map.json').then(function(r){return r.json()}),fetch('/courses-items.json').then(function(r){return r.json()})]).then(function(a){
    MAP=a[0];ITEMS=a[1];
    MAP.forEach(function(c){c.units.forEach(function(u){u.lessons.forEach(function(l){BY[l.id]={l:l,u:u,c:c};FLATL.push(BY[l.id])})})});
    readURL();setup();root.removeAttribute('data-loading');
  }).catch(function(){stage.innerHTML='<p class="cx-muted">'+tr('Could not load the questions. Check your connection and refresh.')+'</p>'});
});
})();
