/* Mr Zocchi — Daily 5: five spaced-repetition questions a day from lessons the student has studied.
   Leitner boxes in localStorage 'mz-daily': boxes[lessonId] = {box 1–5, due 'YYYY-MM-DD', seen}.
   Intervals 1, 2, 4, 8, 16 days. Right → up a box. Wrong → back to box 1.
   A day counts towards the streak when its Daily 5 is finished (local date).
   Needs courses.js (MZU, MZCourses.renderItem) and mathgen.js (MZG). */
(function(){
'use strict';
var KEY='mz-daily',PKEY='mz-progress-v1',INT=[1,2,4,8,16],N=5;
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function tr(s){return (window.T&&typeof T==='function')?T(s):s}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function pad(n){return (n<10?'0':'')+n}
function ymd(d){d=d||new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
function parse(s){var p=s.split('-');return new Date(+p[0],p[1]-1,+p[2])}
function addDays(s,n){var d=parse(s);d.setDate(d.getDate()+n);return ymd(d)}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function pick(a){return a[Math.floor(Math.random()*a.length)]}

function loadD(){var d;try{d=JSON.parse(localStorage.getItem(KEY))}catch(e){}d=(d&&typeof d==='object')?d:{};
  d.v=1;d.boxes=d.boxes&&typeof d.boxes==='object'?d.boxes:{};d.history=d.history&&typeof d.history==='object'?d.history:{};return d}
function saveD(d){try{localStorage.setItem(KEY,JSON.stringify(d))}catch(e){}}
function P(){try{return JSON.parse(localStorage.getItem(PKEY))||{}}catch(e){return{}}}

/* ---------- streaks ---------- */
function streakInfo(hist,today){
  var cur=0,d=hist[today]?today:addDays(today,-1);
  while(hist[d]){cur++;d=addDays(d,-1)}
  var days=Object.keys(hist).sort(),best=0,run=0,prev=null;
  days.forEach(function(k){run=(prev&&addDays(prev,1)===k)?run+1:1;best=Math.max(best,run);prev=k});
  return {cur:cur,best:Math.max(best,cur),doneToday:!!hist[today],total:days.length};
}
window.MZDaily={streak:function(){var d=loadD();return streakInfo(d.history,ymd())},today:ymd};

/* ---------- lesson pool + selection ---------- */
var MAP=null,ITEMS=null,FLAT=[],BY={};
function flatten(map){FLAT=[];BY={};map.forEach(function(c){c.units.forEach(function(u){u.lessons.forEach(function(l,i){var x={l:l,u:u,c:c,first:i===0};FLAT.push(x);BY[l.id]=x})})})}
function studied(p){return p&&(p.mastered||p.practised||p.best!=null)}
function recency(id,pr,D){var p=pr[id]||{},b=D.boxes[id]||{};return Math.max(p.last||0,p.visited||0,b.seen||0)}
/* round-robin across units (and so across courses), keeping each unit's own order */
function interleave(list){
  var groups=[],gi={};
  list.forEach(function(x){var k=x.u.rid;if(!(k in gi)){gi[k]=groups.length;groups.push([])}groups[gi[k]].push(x)});
  var out=[],more=true;
  while(more){more=false;for(var g=0;g<groups.length;g++){if(groups[g].length){out.push(groups[g].shift());more=true}}}
  /* avoid two in a row from the same course where we can */
  for(var i=1;i<out.length;i++){if(out[i].c.slug===out[i-1].c.slug){for(var j=i+1;j<out.length;j++){if(out[j].c.slug!==out[i-1].c.slug){var t=out[i];out[i]=out[j];out[j]=t;break}}}}
  return out;
}
function buildPlan(D,pr,today,bonus){
  var pool=FLAT.filter(function(x){return studied(pr[x.l.id])||D.boxes[x.l.id]});
  if(!pool.length)return null;
  pool.forEach(function(x){if(!D.boxes[x.l.id])D.boxes[x.l.id]={box:pr[x.l.id]&&pr[x.l.id].mastered?2:1,due:today}});
  var chosen=[],used={},tags={};
  function take(list,tag){list.forEach(function(x){if(chosen.length<N&&!used[x.l.id]){used[x.l.id]=1;chosen.push(x);tags[x.l.id]=tag}})}
  if(!bonus){
    var due=pool.filter(function(x){return D.boxes[x.l.id].due<=today}).sort(function(a,b){var A=D.boxes[a.l.id],B=D.boxes[b.l.id];return A.box-B.box||(A.due<B.due?-1:A.due>B.due?1:0)});
    take(interleave(due),'due');
  }else{
    take(interleave(shuffle(pool).sort(function(a,b){return D.boxes[a.l.id].box-D.boxes[b.l.id].box})),'extra');
  }
  var recent=pool.filter(function(x){return !used[x.l.id]}).sort(function(a,b){return recency(b.l.id,pr,D)-recency(a.l.id,pr,D)});
  take(interleave(recent.slice(0,12)),'recent');
  /* very small pool: repeat lessons so there are still 5 questions */
  var k=0;while(chosen.length<N&&pool.length){var x=pool[k++%pool.length];chosen.push(x);tags[x.l.id]=tags[x.l.id]||'recent'}
  return {ids:chosen.map(function(x){return x.l.id}),tags:chosen.map(function(x){return tags[x.l.id]})};
}
function starterPlan(slug){
  var c=MAP.filter(function(x){return x.slug===slug})[0];if(!c)return null;
  var firsts=c.units.map(function(u){return BY[u.lessons[0].id]});
  var ids=firsts.slice(0,N).map(function(x){return x.l.id});
  while(ids.length<N&&firsts.length)ids.push(firsts[ids.length%firsts.length].l.id);
  return {ids:ids,tags:ids.map(function(){return 'start'})};
}

/* ---------- items (same mix as the unit review: generators, question bank, key words) ---------- */
function valid(it){
  if(!it||typeof it!=='object'||it.q==null||!(''+it.q).replace(/<[^>]*>/g,'').trim())return false;
  if(it.type==='mc')return Array.isArray(it.choices)&&it.choices.length>=2&&it.ans>=0&&it.ans<it.choices.length;
  if(it.ans==null)return false;if(typeof it.ans==='number'&&!isFinite(it.ans))return false;return true;
}
function fromBank(b){var c=shuffle(b.o.map(function(x,i){return {x:x,i:i}}));return {q:b.q,type:'mc',choices:c.map(function(o){return o.x}),ans:c.findIndex(function(o){return o.i===b.a}),sol:b.why}}
function vocabItem(L){var v=L.vocab||[];if(v.length<4)return null;var w=pick(v);var others=shuffle(v.filter(function(x){return x[0]!==w[0]})).slice(0,3).map(function(x){return x[0]});
  return MZU.mcq(tr('Which word matches this meaning?')+'<div class="pq-def">“'+w[1]+'”</div>',w[0],others,'<b>'+w[0]+'</b>: '+w[1])}
function makeItem(id,box){
  var L=ITEMS[id]||{},tier=box<=1?1:box<=3?2:3,it=null;
  var gens=(L.gens||[]).filter(function(g){return window.MZG&&typeof MZG[g]==='function'}),bank=L.quiz||[];
  for(var t=0;t<10&&!valid(it);t++){
    var r=Math.random();
    if(gens.length&&(!bank.length||r<0.75)){try{it=MZG[pick(gens)](tier)}catch(e){it=null}}
    else if(bank.length&&(r<0.9||(L.vocab||[]).length<4))it=fromBank(pick(bank));
    else it=vocabItem(L);
  }
  return valid(it)?it:null;
}

/* ---------- UI ---------- */
var root,stage,D,pr,TODAY,run=null;
function heroStreak(){
  var s=streakInfo(D.history,TODAY),h=document.getElementById('dl-hero-streak');if(!h)return;
  h.innerHTML='<div class="dl-flamebadge'+(s.cur?'':' is-cold')+'"><span class="dl-flame" aria-hidden="true"><i></i><i></i><i></i></span>'+
    '<span class="dl-fb-num">'+s.cur+'</span><span class="dl-fb-lab">'+esc(tr(s.cur===1?'day streak':'day streak'))+'</span>'+
    '<span class="dl-fb-best">'+esc(tr('Best:'))+' '+s.best+'</span></div>';
}
function sunrise(p,results){
  var dots='';for(var i=0;i<N;i++){var r=results[i];dots+='<span class="dl-way'+(r===true?' ok':r===false?' no':'')+(i===results.length?' now':'')+'">'+(r===true?'✓':r===false?'✗':i+1)+'</span>'}
  return '<div class="dl-sun" style="--p:'+p+'" role="progressbar" aria-valuemin="0" aria-valuemax="'+N+'" aria-valuenow="'+results.length+'" aria-label="'+esc(tr('Daily 5 progress'))+'">'+
    '<div class="dl-sky"></div><div class="dl-stars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div><div class="dl-orb" aria-hidden="true"></div><div class="dl-rays" aria-hidden="true"></div>'+
    '<div class="dl-ridge" aria-hidden="true"></div><div class="dl-ways">'+dots+'</div></div>';
}
function courseChip(x){return '<span class="dl-cchip c-'+x.c.color+'">'+x.c.emoji+' '+esc(tr(x.c.title))+'</span>'}
function boxDots(b){var s='';for(var i=1;i<=5;i++)s+='<i class="'+(i<=b?'on':'')+'"></i>';return '<span class="dl-boxpill" title="'+esc(tr('Memory box'))+' '+b+'/5"><span class="dl-boxdots" aria-hidden="true">'+s+'</span>'+esc(tr('Box'))+' '+b+'</span>'}

function showPicker(){
  stage.innerHTML='';
  var c=el('div','dl-card dl-picker');
  c.innerHTML='<div class="dl-picker-art" aria-hidden="true">🌄</div><h3 class="dl-title">'+esc(tr('Pick a course to start your first Daily 5'))+'</h3>'+
    '<p class="cx-muted">'+esc(tr('You have not studied any lessons on this device yet, so we will start with the first lesson of each unit. Once you practise or master lessons, your Daily 5 is built from them.'))+'</p>'+
    '<div class="dl-picks">'+MAP.map(function(x){return '<button type="button" class="dl-pick c-'+x.color+'" data-slug="'+x.slug+'"><span class="dl-pick-emo" aria-hidden="true">'+x.emoji+'</span><span>'+esc(tr(x.title))+'</span></button>'}).join('')+'</div>';
  stage.appendChild(c);
  c.querySelectorAll('.dl-pick').forEach(function(b){b.onclick=function(){D.course=b.dataset.slug;var p=starterPlan(D.course);if(!p)return;newRun(p,false);saveD(D);showIntro()}});
}
function newRun(plan,bonus){D.today={date:TODAY,ids:plan.ids,tags:plan.tags,res:[],bonus:!!bonus};run=D.today}
function showIntro(){
  stage.innerHTML='';
  var nDue=run.tags.filter(function(t){return t==='due'}).length,nRec=run.tags.filter(function(t){return t==='recent'}).length;
  var c=el('div','dl-card dl-intro');
  var list=run.ids.map(function(id,i){var x=BY[id];return '<li class="dl-mix-item" style="--i:'+i+'"><span class="dl-mix-n">'+(i+1)+'</span><span class="dl-mix-b"><span class="dl-mix-t">'+esc(x.l.title)+'</span><span class="dl-mix-m">'+x.c.emoji+' '+esc(tr('Unit'))+' '+x.u.num+' · '+esc(tr(x.u.title))+'</span></span><span class="dl-mix-tag t-'+run.tags[i]+'">'+esc(tr(run.tags[i]==='due'?'Due':run.tags[i]==='start'?'Start':run.tags[i]==='extra'?'Extra':'Recent'))+'</span></li>'}).join('');
  var why=run.bonus?tr('Bonus round: extra practice from all your lessons. Wrong answers still go back to box 1.'):
    run.tags[0]==='start'?tr('A taster from the first lesson of each unit.'):
    (nDue?nDue+' '+tr('due for review')+(nRec?' · '+nRec+' '+tr('recently studied'):''):tr('Nothing is due today, so here are lessons you studied recently.'));
  c.innerHTML=sunrise(0,[])+'<div class="dl-intro-body"><h3 class="dl-title">'+esc(run.bonus?tr('Bonus round'):tr("Today's mix"))+'</h3><p class="dl-why">'+esc(why)+'</p><ol class="dl-mix">'+list+'</ol>'+
    '<button type="button" class="pq-btn pq-big dl-start">'+esc(tr('Start my Daily 5 ▸'))+'</button>'+(run.tags[0]==='start'?' <button type="button" class="dl-link-btn dl-repick">'+esc(tr('Choose another course'))+'</button>':'')+'</div>';
  stage.appendChild(c);
  c.querySelector('.dl-start').onclick=function(){saveD(D);ask()};
  var rp=c.querySelector('.dl-repick');if(rp)rp.onclick=function(){delete D.today;D.course='';saveD(D);run=null;showPicker()};
  c.querySelector('.dl-start').focus({preventScroll:true});
}
function ask(){
  var i=run.res.length;if(i>=run.ids.length)return finish(true);
  var id=run.ids[i],x=BY[id],b=(D.boxes[id]||{box:1}).box;
  var item=makeItem(id,b);
  if(!item){run.res.push(null);saveD(D);return ask()}
  stage.innerHTML='';
  var card=el('div','dl-card dl-q');
  card.innerHTML=sunrise(i/N,run.res)+
    '<div class="dl-qhead"><span class="dl-count">'+esc(tr('Question'))+' <b>'+(i+1)+'</b> / '+run.ids.length+'</span>'+courseChip(x)+boxDots(b)+'</div>'+
    '<p class="dl-from">'+x.u.emoji+' '+esc(tr('Unit'))+' '+x.u.num+' · '+esc(tr('Lesson'))+' '+esc(x.l.num)+': <b>'+esc(x.l.title)+'</b></p>'+
    '<div class="pq-box dl-box" aria-live="polite"></div><div class="dl-actions"></div>';
  stage.appendChild(card);
  if(!reduce)card.classList.add('dl-enter');
  var qb=card.querySelector('.dl-box'),acts=card.querySelector('.dl-actions');
  MZCourses.renderItem(qb,item,function(ok){
    record(id,ok);run.res.push(ok);saveD(D);
    var sun=card.querySelector('.dl-sun');sun.outerHTML=sunrise(run.res.length/N,run.res);
    card.classList.add(ok?'is-ok':'is-no');
    var h='';
    if(!ok)h+='<a class="dl-review" href="'+x.l.url+'#learn">📖 '+esc(tr('Review lesson →'))+'</a>';
    h+='<button type="button" class="pq-btn dl-next">'+esc(run.res.length<run.ids.length?tr('Next question →'):tr('See my results ☀️'))+'</button>';
    acts.innerHTML=h;
    var nb=acts.querySelector('.dl-next');nb.onclick=ask;nb.focus({preventScroll:true});
    try{document.dispatchEvent(new CustomEvent('mz:daily',{detail:{id:id,ok:ok}}))}catch(e){}
  },{focus:true,noHint:true});
  if(i>0){var top=card.getBoundingClientRect().top;if(top<0||top>innerHeight*.5)card.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'})}
}
function record(id,ok){
  var b=D.boxes[id]||{box:1,due:TODAY};
  if(run.bonus){if(!ok){b.box=1;b.due=addDays(TODAY,INT[0])}}
  else if(ok){if(b.due<=TODAY||b.box===1){b.box=Math.min(5,b.box+1);b.due=addDays(TODAY,INT[b.box-1])}}
  else{b.box=1;b.due=addDays(TODAY,INT[0])}
  b.seen=Date.now();b.ok=(b.ok||0)+(ok?1:0);b.n=(b.n||0)+1;D.boxes[id]=b;
}
function finish(fresh){
  var res=run.res.filter(function(r){return r!==null}),score=res.filter(Boolean).length,n=res.length;
  if(fresh&&!run.done){
    run.done=true;
    var h=D.history[TODAY];
    if(!h||run.bonus===false&&!h.main)D.history[TODAY]={s:score,n:n,main:1,x:h?h.x||0:0};
    else h.x=(h.x||0)+1;
    saveD(D);heroStreak();
  }
  var s=streakInfo(D.history,TODAY),hist=D.history[TODAY]||{s:score,n:n};
  var showS=run.bonus?score:hist.s,showN=run.bonus?n:hist.n;
  var msg=showS===showN?tr('Perfect! Your memory is on fire.'):showS>=showN-1?tr('Brilliant. Those lessons are sticking.'):showS>=Math.ceil(showN/2)?tr('Good work. The ones you missed come back tomorrow.'):tr('Tricky today, and that is how learning works. Review a lesson, then try again tomorrow.');
  stage.innerHTML='';
  var wrap=el('div','dl-end');
  var rows=run.ids.map(function(id,i){var x=BY[id],r=run.res[i];if(r==null)return '';return '<li class="dl-rrow '+(r?'ok':'no')+'"><span class="dl-rmark" aria-label="'+esc(tr(r?'Correct':'Not quite'))+'">'+(r?'✓':'✗')+'</span><span class="dl-rt"><b>'+esc(x.l.num)+'</b> '+esc(x.l.title)+'</span>'+(r?'<span class="dl-rbox">→ '+esc(tr('Box'))+' '+D.boxes[id].box+'</span>':'<a class="dl-review sm" href="'+x.l.url+'#learn">'+esc(tr('Review lesson →'))+'</a>')+'</li>'}).join('');
  var dots='';for(var i=0;i<showN;i++)dots+='<i class="'+(i<showS?'on':'')+'"></i>';
  wrap.innerHTML=
    '<div class="dl-card dl-score">'+sunrise(1,run.res)+
      '<div class="dl-score-grid"><div class="dl-score-big"><span class="dl-kick">'+esc(run.bonus?tr('Bonus round done'):tr('Daily 5 complete!'))+'</span><span class="dl-num">'+showS+'<small>/'+showN+'</small></span><span class="dl-sdots" aria-hidden="true">'+dots+'</span><p class="dl-msg">'+esc(msg)+'</p></div>'+
      '<div class="dl-streak-big'+(s.cur?'':' is-cold')+'"><span class="dl-flame dl-flame-xl" aria-hidden="true"><i></i><i></i><i></i></span><span class="dl-sb-num">'+s.cur+'</span><span class="dl-sb-lab">'+esc(tr('day streak'))+'</span><span class="dl-sb-best">'+esc(tr('Best streak:'))+' '+s.best+' · '+esc(tr('Days done:'))+' '+s.total+'</span></div></div>'+
      '<ul class="dl-results">'+rows+'</ul>'+
      '<div class="dl-endbtns"><button type="button" class="pq-btn dl-more">🔁 '+esc(tr('Practise 5 more'))+'</button><a class="pq-btn dl-golink" href="/stickers/">🌟 '+esc(tr('My sticker book'))+'</a><a class="pq-btn dl-golink" href="/me/">💪 '+esc(tr('My strengths'))+'</a></div>'+
    '</div>'+
    '<div class="dl-side"><div class="dl-card dl-cal-card"><h3 class="dl-h3">📅 '+esc(tr('Last 4 weeks'))+'</h3>'+calendar()+'</div>'+
    '<div class="dl-card dl-boxes-card"><h3 class="dl-h3">🗃️ '+esc(tr('My memory boxes'))+'</h3>'+boxesView()+'</div></div>';
  stage.appendChild(wrap);
  wrap.querySelector('.dl-more').onclick=function(){var p=buildPlan(D,pr,TODAY,true)||(D.course&&starterPlan(D.course));if(!p)return;newRun(p,true);saveD(D);showIntro()};
  if(fresh){if(!reduce)confetti(wrap.querySelector('.dl-score'));var k=wrap.querySelector('.dl-kick');if(k)k.setAttribute('tabindex','-1'),k.focus({preventScroll:true});wrap.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'})}
}
function calendar(){
  /* 4 rows (weeks, Monday first) ending with the current week */
  var t=parse(TODAY),dow=(t.getDay()+6)%7,start=addDays(TODAY,-dow-21),h='<div class="dl-cal" role="grid" aria-label="'+esc(tr('Daily 5 days in the last 4 weeks'))+'">';
  var heads=['M','T','W','T','F','S','S'];h+='<div class="dl-cal-row dl-cal-head" role="row">'+heads.map(function(x){return '<span role="columnheader">'+x+'</span>'}).join('')+'</div>';
  for(var w=0;w<4;w++){h+='<div class="dl-cal-row" role="row">';for(var d=0;d<7;d++){var k=addDays(start,w*7+d),e=D.history[k],fut=k>TODAY;
    var lvl=e?(e.s>=e.n&&e.n?4:e.s>=e.n-1?3:e.s>=2?2:1):0;
    var lab=parse(k).toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'short'})+(e?' · '+e.s+'/'+e.n:fut?'':' · '+tr('not done'));
    h+='<span role="gridcell" class="dl-day l'+lvl+(k===TODAY?' today':'')+(fut?' fut':'')+'" title="'+esc(lab)+'" aria-label="'+esc(lab)+'">'+(e&&lvl===4?'★':parse(k).getDate())+'</span>'}
    h+='</div>'}
  h+='</div><div class="dl-legend" aria-hidden="true"><span>'+esc(tr('Less'))+'</span><i class="dl-day l0"></i><i class="dl-day l1"></i><i class="dl-day l2"></i><i class="dl-day l3"></i><i class="dl-day l4"></i><span>'+esc(tr('5/5'))+'</span></div>';
  return h;
}
function boxesView(){
  var cnt=[0,0,0,0,0],due=0;Object.keys(D.boxes).forEach(function(id){if(!BY[id])return;var b=D.boxes[id];cnt[(b.box||1)-1]++;if(b.due<=addDays(TODAY,1))due++});
  var max=Math.max.apply(null,cnt.concat([1]));
  var h='<div class="dl-shelf">';
  cnt.forEach(function(c,i){h+='<div class="dl-bx bx'+(i+1)+'"><span class="dl-bx-stack" style="--h:'+(c/max)+'"><b>'+c+'</b></span><span class="dl-bx-lab">'+esc(tr('Box'))+' '+(i+1)+'</span><span class="dl-bx-int">'+(INT[i]===1?esc(tr('daily')):INT[i]+' '+esc(tr('days')))+'</span></div>'});
  h+='</div><p class="dl-shelf-note">'+esc(tr('Lessons climb a box each time you get them right. Box 5 means it is in your long-term memory.'))+'</p>';
  return h;
}
function confetti(host){var c=['#FFC55E','#ED7100','#19A887','#55B6E8','#E4512F','#2C6E91','#F7A88E'];for(var i=0;i<46;i++){var s=el('span','dl-confetto');s.style.left=(4+Math.random()*92)+'%';s.style.background=c[i%c.length];s.style.setProperty('--dx',(Math.random()*160-80)+'px');s.style.setProperty('--r',(Math.random()*900-450)+'deg');s.style.animationDelay=(Math.random()*.35)+'s';if(i%3===0)s.style.borderRadius='50%';host.appendChild(s);setTimeout(function(x){return function(){x.remove()}}(s),2600)}}

function start(){
  D=loadD();pr=P();TODAY=ymd();heroStreak();
  run=D.today&&D.today.date===TODAY&&D.today.ids&&D.today.ids.every(function(id){return BY[id]})?D.today:null;
  if(run&&run.res.length>=run.ids.length){finish(!run.done);return}
  if(run&&run.res.length){ask();return}
  if(run&&!run.done){showIntro();return}
  if(!run&&D.history[TODAY]&&D.history[TODAY].main&&D.today&&D.today.date===TODAY){run=D.today;finish(false);return}
  var plan=buildPlan(D,pr,TODAY,false);
  if(!plan&&D.course)plan=starterPlan(D.course);
  if(!plan){showPicker();return}
  newRun(plan,false);showIntro();
}
document.addEventListener('DOMContentLoaded',function(){
  root=document.getElementById('daily');if(!root)return;stage=root.querySelector('.dl-stage');
  Promise.all([fetch('/courses-map.json').then(function(r){return r.json()}),fetch('/courses-items.json').then(function(r){return r.json()})]).then(function(a){
    MAP=a[0];ITEMS=a[1];flatten(MAP);root.removeAttribute('data-loading');start();
  }).catch(function(e){console.warn('[daily]',e);stage.innerHTML='<p class="cx-muted">'+esc(tr('Daily 5 could not load. Check your connection and refresh the page.'))+'</p>'});
});
})();
