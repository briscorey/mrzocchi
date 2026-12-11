/* Mr Zocchi — Sticker book. One sticker per mastered lesson; every fully mastered unit unlocks a shiny badge.
   Reads localStorage 'mz-progress-v1'. Needs sticker-toast.js (window.MZStick) for the sticker art. */
(function(){
'use strict';
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function tr(s){return (window.T&&typeof T==='function')?T(s):s}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function P(){try{return JSON.parse(localStorage.getItem('mz-progress-v1'))||{}}catch(e){return{}}}
function getC(){try{return localStorage.getItem('mz-course')||''}catch(e){return''}}
function setC(v){try{localStorage.setItem('mz-course',v)}catch(e){}}
function ago(t){var d=Math.floor((Date.now()-t)/864e5);return d<=0?tr('today'):d===1?tr('yesterday'):d+' '+tr('days ago')}
function slotId(id){return 'sk-'+id.replace(/\//g,'-')}
var META={l:{},u:{}};
try{META=JSON.parse(document.getElementById('mv-meta').textContent)||META}catch(e){}

var MAP,pr,root,newest=null,cur='';
function unitColor(u){var m=META.u[u.rid];return MZStick.color(m&&m.c,u.num)}
function mastered(id){return !!(pr[id]&&pr[id].mastered)}
function unitDone(u){return u.lessons.every(function(l){return mastered(l.id)})}
function counts(c){var s=0,t=0,b=0;c.units.forEach(function(u){u.lessons.forEach(function(l){t++;if(mastered(l.id))s++});if(unitDone(u))b++});return {s:s,t:t,b:b,u:c.units.length}}

function sticker(l,u,c){
  var got=mastered(l.id),p=pr[l.id]||{},goal=META.l[l.id],isNew=newest&&newest.l.id===l.id;
  var rot=((MZStick.hash(l.id)%15)-7);
  var art=MZStick.svg({id:l.id,num:l.num,emoji:u.emoji,color:unitColor(u),locked:!got});
  var state=got?tr('Sticker earned'):tr('Not earned yet');
  var back=got?
    '<p class="sk-bkick">⭐ '+esc(tr('Lesson'))+' '+esc(l.num)+(p.best!=null?' · '+p.best+'/5':'')+'</p>':
    '<p class="sk-bkick sk-bkick-off">🔒 '+esc(tr('Lesson'))+' '+esc(l.num)+'</p>';
  back+='<p class="sk-btitle">'+esc(l.title)+'</p>'+(goal?'<p class="sk-goal"><b>'+esc(tr('I can'))+'</b> '+esc(goal)+'</p>':'');
  back+=got?'<a class="sk-go" href="'+l.url+'#check">'+esc(tr('Revisit →'))+'</a><span class="sk-why">'+esc(tr('A quick revisit keeps it fresh.'))+'</span>':
    '<a class="sk-go sk-go-off" href="'+l.url+'">'+esc(tr('Earn it →'))+'</a><span class="sk-why">'+esc(tr('Score 4 or 5 on the lesson check.'))+'</span>';
  return '<li class="sk-slot'+(got?' is-got':' is-locked')+(isNew?' is-newest':'')+'" id="'+slotId(l.id)+'" style="--rot:'+rot+'deg">'+
    '<div class="sk-flip">'+
      '<button type="button" class="sk-front" aria-expanded="false" aria-label="'+esc(tr('Lesson')+' '+l.num+': '+l.title+'. '+state+'. ')+esc(tr('Show details'))+'">'+
        '<span class="sk-art">'+art+'</span>'+(isNew?'<span class="sk-new">'+esc(tr('NEW'))+'</span>':'')+
        '<span class="sk-cap"><b>'+esc(l.num)+'</b> '+esc(l.title)+'</span></button>'+
      '<div class="sk-back" inert>'+back+'<button type="button" class="sk-close" aria-label="'+esc(tr('Flip back'))+'">↩</button></div>'+
    '</div></li>';
}
function badge(u,c){
  var done=unitDone(u),n=u.lessons.length,got=u.lessons.filter(function(l){return mastered(l.id)}).length;
  var src='/img/scenes/'+u.rid.replace('/','-')+'.svg',r=pr[u.rid+'/review'];
  var col=unitColor(u);
  if(done){
    return '<figure class="sk-badge is-on" style="--bc:var(--'+col+')"><div class="sk-badge-frame"><img src="'+src+'" alt="" width="480" height="300" loading="lazy"><span class="sk-holo" aria-hidden="true"></span><span class="sk-glint" aria-hidden="true"></span></div>'+
      '<figcaption class="sk-ribbon"><span>🏅 '+esc(tr('Unit'))+' '+u.num+' '+esc(tr('badge'))+'</span></figcaption>'+
      (r?'<span class="sk-seal'+((r.pct||0)>=70?' pass':'')+'" title="'+esc(tr('Unit review test'))+'">🏁 '+(r.pct||0)+'%</span>':'<a class="sk-seal sk-seal-go" href="'+u.url+'#unit-review">🏁 '+esc(tr('Take the test'))+'</a>')+
      '</figure>';
  }
  return '<figure class="sk-badge is-off"><div class="sk-badge-frame"><img src="'+src+'" alt="" width="480" height="300" loading="lazy"><span class="sk-lock" aria-hidden="true">🔒</span></div>'+
    '<figcaption class="sk-badge-need"><span><b>'+(n-got)+'</b> '+esc(tr(n-got===1?'more sticker to unlock the badge':'more stickers to unlock the badge'))+'</span><span class="sk-mini" style="--p:'+(got/n)+'"><i></i></span></figcaption></figure>';
}
function unitPage(u,c,i){
  var n=u.lessons.length,got=u.lessons.filter(function(l){return mastered(l.id)}).length,done=got===n;
  return '<article class="sk-page'+(done?' is-done':'')+'" style="--uc:var(--'+unitColor(u)+')" aria-labelledby="skp-'+u.rid.replace('/','-')+'">'+
    '<header class="sk-page-head"><span class="sk-page-num">'+esc(tr('Unit'))+' '+u.num+'</span><h3 class="sk-page-title" id="skp-'+u.rid.replace('/','-')+'"><span aria-hidden="true">'+u.emoji+'</span> <a href="'+u.url+'">'+esc(tr(u.title))+'</a></h3>'+
    '<span class="sk-page-count'+(done?' done':'')+'">'+(done?'✨ ':'')+got+' / '+n+'</span></header>'+
    '<div class="sk-page-body">'+badge(u,c)+'<ul class="sk-grid" role="list">'+u.lessons.map(function(l){return sticker(l,u,c)}).join('')+'</ul></div>'+
    '<span class="sk-page-corner" aria-hidden="true">'+(i+1)+'</span></article>';
}
function heroStats(){
  var s=0,t=0,b=0,ub=0;MAP.forEach(function(c){var k=counts(c);s+=k.s;t+=k.t;b+=k.b;ub+=k.u});
  var h=document.getElementById('sk-hero-stats');if(!h)return;
  h.innerHTML='<div class="sk-hstat sk-hs1"><span class="sk-hs-num">'+s+'<small>/'+t+'</small></span><span class="sk-hs-lab">'+esc(tr('stickers'))+'</span></div>'+
    '<div class="sk-hstat sk-hs2"><span class="sk-hs-num">'+b+'<small>/'+ub+'</small></span><span class="sk-hs-lab">'+esc(tr('unit badges'))+'</span></div>';
}
function render(slug,focusTab){
  var c=MAP.filter(function(x){return x.slug===slug})[0]||MAP[0];cur=c.slug;setC(cur);
  var h='';
  if(newest){var nl=newest;
    h+='<div class="sk-newest"><span class="sk-newest-art" aria-hidden="true">'+MZStick.svg({id:nl.l.id,num:nl.l.num,emoji:nl.u.emoji,color:unitColor(nl.u)})+'</span>'+
      '<div class="sk-newest-body"><span class="sk-newest-kick">✨ '+esc(tr('Newest sticker'))+' · '+esc(ago(nl.t))+'</span><b>'+esc(tr('Lesson'))+' '+esc(nl.l.num)+': '+esc(nl.l.title)+'</b><span class="sk-newest-c">'+nl.c.emoji+' '+esc(tr(nl.c.title))+'</span></div>'+
      '<button type="button" class="pq-btn sk-newest-go">'+esc(tr('Show me'))+'</button></div>';
  }
  h+='<div class="sk-tabs" role="tablist" aria-label="'+esc(tr('Courses'))+'">'+MAP.map(function(x){var k=counts(x),on=x.slug===c.slug;
    return '<button type="button" role="tab" id="skt-'+x.slug+'" aria-controls="sk-panel" aria-selected="'+on+'" tabindex="'+(on?0:-1)+'" class="sk-tab c-'+x.color+(on?' on':'')+'" data-slug="'+x.slug+'"><span class="sk-tab-emo" aria-hidden="true">'+x.emoji+'</span><span class="sk-tab-t">'+esc(tr(x.title))+'</span><span class="sk-tab-n">'+k.s+'/'+k.t+'</span></button>'}).join('')+'</div>';
  var k=counts(c);
  h+='<div id="sk-panel" class="sk-panel c-'+c.color+'" role="tabpanel" aria-labelledby="skt-'+c.slug+'">'+
    '<div class="sk-cover"><span class="sk-cover-emo" aria-hidden="true">'+c.emoji+'</span><div class="sk-cover-t"><h2 class="sk-cover-h">'+esc(tr(c.title))+'</h2>'+
    '<p class="sk-cover-sub"><b>'+k.s+'</b> '+esc(tr('of'))+' '+k.t+' '+esc(tr('stickers'))+' · <b>'+k.b+'</b> '+esc(tr('of'))+' '+k.u+' '+esc(tr('unit badges'))+'</p>'+
    '<span class="sk-bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+k.t+'" aria-valuenow="'+k.s+'" aria-label="'+esc(tr('Stickers collected'))+'"><i style="width:'+(k.t?k.s/k.t*100:0)+'%"></i></span></div>'+
    '<a class="sk-cover-go" href="'+c.url+'">'+esc(tr('Open course →'))+'</a></div>'+
    (k.s?'':'<p class="sk-empty">🌱 '+esc(tr('No stickers in this course yet. Open a lesson, practise, then score 4 or 5 on the lesson check to earn your first one!'))+'</p>')+
    '<div class="sk-pages">'+c.units.map(function(u,i){return unitPage(u,c,i)}).join('')+'</div></div>';
  root.innerHTML=h;
  if(!reduce){root.querySelectorAll('.sk-slot.is-got').forEach(function(s,i){s.style.animationDelay=Math.min(i*35,900)+'ms';s.classList.add('pop')})}
  wire();
  if(focusTab){var t=document.getElementById('skt-'+c.slug);if(t)t.focus()}
}
function flip(slot,open,keepFocus){
  var f=slot.querySelector('.sk-front'),b=slot.querySelector('.sk-back');
  slot.classList.toggle('is-flipped',open);f.setAttribute('aria-expanded',open);
  if(open){b.removeAttribute('inert');f.setAttribute('inert','');if(!keepFocus)setTimeout(function(){var a=b.querySelector('.sk-go');a&&a.focus({preventScroll:true})},reduce?0:250)}
  else{b.setAttribute('inert','');f.removeAttribute('inert');if(!keepFocus)f.focus({preventScroll:true})}
}
function wire(){
  root.querySelectorAll('.sk-tab').forEach(function(t,i,all){
    t.onclick=function(){render(t.dataset.slug,true)};
    t.onkeydown=function(e){var j=null;if(e.key==='ArrowRight')j=(i+1)%all.length;else if(e.key==='ArrowLeft')j=(i-1+all.length)%all.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=all.length-1;
      if(j!=null){e.preventDefault();render(all[j].dataset.slug,true)}};
  });
  root.querySelectorAll('.sk-slot').forEach(function(s){
    s.querySelector('.sk-front').onclick=function(){root.querySelectorAll('.sk-slot.is-flipped').forEach(function(o){if(o!==s)flip(o,false,true)});flip(s,true)};
    s.querySelector('.sk-close').onclick=function(){flip(s,false)};
    s.addEventListener('keydown',function(e){if(e.key==='Escape'&&s.classList.contains('is-flipped')){flip(s,false)}});
  });
  var ng=root.querySelector('.sk-newest-go');if(ng)ng.onclick=function(){reveal(newest.l.id)};
}
function reveal(id){
  var x=null;MAP.forEach(function(c){c.units.forEach(function(u){u.lessons.forEach(function(l){if(l.id===id)x=c})})});if(!x)return;
  if(x.slug!==cur)render(x.slug);
  var s=document.getElementById(slotId(id));if(!s)return;
  s.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'});
  s.classList.remove('is-spot');void s.offsetWidth;s.classList.add('is-spot');
  setTimeout(function(){s.querySelector('.sk-front').focus({preventScroll:true})},reduce?0:400);
}
document.addEventListener('DOMContentLoaded',function(){
  root=document.getElementById('sticker-book');if(!root||!window.MZStick)return;
  fetch('/courses-map.json').then(function(r){return r.json()}).then(function(map){
    MAP=map;pr=P();
    MAP.forEach(function(c){c.units.forEach(function(u){u.lessons.forEach(function(l){var p=pr[l.id];if(p&&p.mastered){var t=p.last||p.visited||0;if(!newest||t>newest.t)newest={l:l,u:u,c:c,t:t}}})})});
    heroStats();
    var hash=decodeURIComponent((location.hash||'').slice(1)),start=getC();
    if(hash&&/\/u\d+\/l\d+$/.test(hash))start=hash.split('/')[0];
    if(!start||!MAP.some(function(c){return c.slug===start})){start=newest?newest.c.slug:MAP[0].slug}
    render(start);
    if(hash&&/\/u\d+\/l\d+$/.test(hash))setTimeout(function(){reveal(hash)},60);
  }).catch(function(e){console.warn('[stickers]',e);root.innerHTML='<p class="cx-muted">'+esc(tr('The sticker book could not load. Check your connection and refresh the page.'))+'</p>'});
});
})();
