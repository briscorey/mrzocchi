/* "What should I do next?" — reads progress saved on this device and recommends up to 3 next steps */
(function(){
'use strict';
var DAY=864e5,REFRESH_DAYS=7,REVIEW_PASS=70;
function tr(s){return (window.T&&typeof T==='function')?T(s):s}
function P(){try{return JSON.parse(localStorage.getItem('mz-progress-v1'))||{}}catch(e){return{}}}
function getC(){try{return localStorage.getItem('mz-course')||''}catch(e){return''}}
function setC(v){try{localStorage.setItem('mz-course',v)}catch(e){}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function ago(t){var d=Math.floor((Date.now()-t)/DAY);return d<=0?tr('today'):d===1?tr('yesterday'):d+' '+tr('days ago')}
function started(p){return p&&!p.mastered&&(p.practised||p.best!=null)}
function activity(c,pr){var t=0;c.units.forEach(function(u){u.lessons.forEach(function(l){var p=pr[l.id];if(p)t=Math.max(t,p.last||0,p.visited||0)});var r=pr[u.rid+'/review'];if(r)t=Math.max(t,r.when||0)});return t}

/* a spaced retake is due 3 and 6 weeks after first passing a unit test (same rule as unitreview.js) */
function rt(r){if(!r)return 0;var at=r.passedAt||(r.best!=null&&r.best/(r.total||10)*100>=REVIEW_PASS?r.when:null);if(!at)return 0;var h=r.hist||[],w=0;[[1,21],[2,42]].some(function(x){var due=at+x[1]*DAY;if(!h.some(function(e){return e.when>=due})){w=Date.now()>=due?x[0]:0;return true}});return w}
function plan(c,pr){
  var flat=[];c.units.forEach(function(u){u.lessons.forEach(function(l){flat.push({l:l,u:u,p:pr[l.id]||null})})});
  var out=[],used={};
  function add(o){if(o&&!used[o.url]&&out.length<3){used[o.url]=1;out.push(o)}}
  // 0. a revision plan with tasks for today comes first
  try{var PL=JSON.parse(localStorage.getItem('mz-plan'));if(PL&&PL.tasks){var dd=new Date(),td=dd.getFullYear()+'-'+('0'+(dd.getMonth()+1)).slice(-2)+'-'+('0'+dd.getDate()).slice(-2);
    var left=PL.tasks.filter(function(t){return t.d===td&&!(PL.done||{})[t.k]}).length;
    if(left)add({ico:'🗓️',col:'coral',title:tr("Today's revision plan"),what:left+' '+tr(left===1?'task left today':'tasks left today'),why:tr('Your plan to your exam on')+' '+new Date(PL.exam+'T12:00:00').toLocaleDateString(undefined,{day:'numeric',month:'short'})+'.',url:'/plan/',cta:tr('Open my plan →')})}}catch(e){}
  // 1. finish what you started
  flat.filter(function(x){return started(x.p)}).sort(function(a,b){return (b.p.last||b.p.visited||0)-(a.p.last||a.p.visited||0)}).slice(0,1).forEach(function(x){
    add({ico:'🔁',col:'sun',title:tr('Finish what you started'),what:tr('Lesson')+' '+x.l.num+': '+x.l.title,
      why:x.p.best!=null?tr('Best check score:')+' '+x.p.best+'/5 — '+tr('you need 4 to master it.'):tr('You have practised but not taken the lesson check yet.'),
      url:x.l.url+(x.p.best!=null?'#learn':'#check'),cta:x.p.best!=null?tr('Review and retry →'):tr('Take the check →')})});
  // 2. gaps: lessons skipped before something you have done (missed a lesson?)
  var lastDone=-1;flat.forEach(function(x,i){if(x.p&&(x.p.mastered||x.p.best!=null||x.p.practised))lastDone=i});
  for(var i=0;i<lastDone;i++){var x=flat[i];if(!x.p||(!x.p.mastered&&!x.p.practised&&x.p.best==null)){
    add({ico:'🕳️',col:'coral',title:tr('Catch up on a missed lesson'),what:tr('Lesson')+' '+x.l.num+': '+x.l.title,
      why:tr('You have done later lessons but not this one yet.'),url:x.l.url,cta:tr('Catch up →')});break}}
  // 3. unit review tests: units with every lesson mastered
  c.units.forEach(function(u){var all=u.lessons.every(function(l){var p=pr[l.id];return p&&p.mastered});if(!all)return;var r=pr[u.rid+'/review'];
    if(!r)add({ico:'🏁',col:'grape',title:tr('Take the unit review test'),what:tr('Unit')+' '+u.num+': '+u.title,why:tr('You have mastered every lesson in this unit. Prove it!'),url:u.url+'#unit-review',cta:tr('Start the test →')});
    else if((r.pct||0)<REVIEW_PASS)add({ico:'🏁',col:'grape',title:tr('Retake the unit review test'),what:tr('Unit')+' '+u.num+': '+u.title,why:tr('Best score:')+' '+r.best+'/'+r.total+' — '+tr('aim for 70% or more.'),url:u.url+'#unit-review',cta:tr('Try again →')});
    else if(rt(r))add({ico:'🔁',col:'grape',title:tr(rt(r)===1?'3-week retake due':'6-week retake due'),what:tr('Unit')+' '+u.num+': '+u.title,why:tr('Spaced retakes move a whole unit into long-term memory.'),url:u.url+'#unit-review',cta:tr('Retake →')});
    else if(Date.now()-(r.when||0)>9*REFRESH_DAYS*DAY)add({ico:'🧠',col:'sky',title:tr('Refresh a whole unit'),what:tr('Unit')+' '+u.num+': '+u.title,why:tr('Last review test')+' '+ago(r.when)+'. '+tr('A new test keeps it fresh.'),url:u.url+'#unit-review',cta:tr('Refresh →')})});
  // 4. spaced refresh of mastered lessons
  flat.filter(function(x){return x.p&&x.p.mastered&&x.p.last&&Date.now()-x.p.last>REFRESH_DAYS*DAY}).sort(function(a,b){return a.p.last-b.p.last}).slice(0,1).forEach(function(x){
    add({ico:'🧠',col:'sky',title:tr('Quick refresh'),what:tr('Lesson')+' '+x.l.num+': '+x.l.title,why:tr('You mastered this')+' '+ago(x.p.last)+'. '+tr('One quick check keeps it in your memory.'),url:x.l.url+'#check',cta:tr('Refresh →')})});
  // 5. next new lesson
  var nx=flat.filter(function(x){return !(x.p&&x.p.mastered)&&!started(x.p)})[0];
  var any=flat.some(function(x){return x.p});
  if(nx)add({ico:any?'▶️':'🚀',col:'mint',title:any?tr('Next new lesson'):tr('Start here'),what:tr('Lesson')+' '+nx.l.num+': '+nx.l.title,why:any?tr('The next lesson you have not started yet.'):tr('Begin with Learn, then the worked example, then practise.'),url:nx.l.url,cta:tr('Go →')});
  var done=flat.filter(function(x){return x.p&&x.p.mastered}).length;
  var passed=c.units.filter(function(u){var r=pr[u.rid+'/review'];return r&&(r.pct||0)>=REVIEW_PASS}).length;
  return {items:out,done:done,total:flat.length,passed:passed,units:c.units.length};
}

function render(box,map,slug){
  var pr=P(),list=box.querySelector('.nx-list'),isHub=!box.dataset.nxCourse;
  var c=map.filter(function(x){return x.slug===slug})[0];
  if(!c){
    list.innerHTML='<p class="nx-pick-q">'+tr('Which course are you studying?')+'</p><div class="nx-picks">'+map.map(function(x){return '<button type="button" class="nx-pick c-'+x.color+'" data-slug="'+x.slug+'">'+x.emoji+' '+esc(tr(x.title))+'</button>'}).join('')+'</div>';
    list.querySelectorAll('.nx-pick').forEach(function(b){b.onclick=function(){setC(b.dataset.slug);render(box,map,b.dataset.slug)}});return;
  }
  var r=plan(c,pr),h='';
  h+='<div class="nx-stats"><span class="nx-stat">'+c.emoji+' <b>'+esc(tr(c.title))+'</b></span><span class="nx-stat">⭐ '+r.done+' / '+r.total+' '+tr('lessons mastered')+'</span><span class="nx-stat">🏁 '+r.passed+' / '+r.units+' '+tr('unit tests passed')+'</span>'+(isHub?'<button type="button" class="nx-switch">'+tr('Switch course')+'</button>':'')+'</div>';
  if(!r.items.length)h+='<div class="nx-done">🏆 <b>'+tr('Course complete!')+'</b> '+tr('Every lesson mastered and every unit test passed. Try Gold practice or the Go further challenges.')+'</div>';
  h+='<div class="nx-cards">'+r.items.map(function(it,i){return '<a class="nx-card nx-'+it.col+(i===0?' nx-main':'')+'" href="'+it.url+'"><span class="nx-cico">'+it.ico+'</span><span class="nx-cbody"><span class="nx-ctitle">'+(i===0?'<span class="nx-tag">'+tr('Do this first')+'</span>':'')+esc(it.title)+'</span><span class="nx-cwhat">'+esc(it.what)+'</span><span class="nx-cwhy">'+esc(it.why)+'</span></span><span class="nx-cta">'+esc(it.cta)+'</span></a>'}).join('')+'</div>';
  list.innerHTML=h;
  var sw=list.querySelector('.nx-switch');if(sw)sw.onclick=function(){setC('');render(box,map,'')};
}

document.addEventListener('DOMContentLoaded',function(){
  var box=document.querySelector('.nx-box');if(!box)return;
  fetch('/courses-map.json',{cache:'no-cache'}).then(function(r){return r.json()}).then(function(map){
    var slug=box.dataset.nxCourse;
    if(slug)setC(slug);
    else{slug=getC();if(!slug){var pr=P(),best=0;map.forEach(function(c){var a=activity(c,pr);if(a>best){best=a;slug=c.slug}})}}
    render(box,map,slug);
  }).catch(function(){box.style.display='none'});
});
})();
