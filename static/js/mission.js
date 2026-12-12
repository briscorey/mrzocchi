/* Mr Zocchi — mission page: /mission/?t=title&d=YYYY-MM-DD&l=<lesson indexes in base 36, dot-separated>&h=<map hash>
   Shows the student's own progress on each lesson (from this device) and links to a mixed practice of the set. */
(function(){
'use strict';
function tr(s){return (window.T&&typeof T==='function')?T(s):s}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var COL={tangerine:'#ED7100',mint:'#19A887',grape:'#2C6E91'};
document.addEventListener('DOMContentLoaded',function(){
  var root=document.getElementById('mission');if(!root)return;
  var q=new URLSearchParams(location.search),title=q.get('t'),due=q.get('d'),ls=(q.get('l')||'').split('.').filter(Boolean).map(function(x){return parseInt(x,36)});
  if(title){root.querySelector('.ms-title').textContent=title;document.title=title+' | Mr Zocchi'}
  if(due&&/^\d{4}-\d{2}-\d{2}$/.test(due)){var p=root.querySelector('.ms-due'),d=new Date(due+'T12:00:00'),days=Math.ceil((d-new Date())/86400000);p.hidden=false;
    p.innerHTML='📅 '+tr('Due')+' <b>'+d.toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'short'})+'</b>'+(days>=0?' · '+(days===0?tr('today'):days+' '+tr('days left')):' · '+tr('past due'))}
  fetch('/courses-map.json').then(function(r){return r.json()}).then(function(map){
    var F=[];map.forEach(function(c){c.units.forEach(function(u){u.lessons.forEach(function(l){F.push({c:c,u:u,l:l})})})});
    var items=ls.map(function(i){return F[i]}).filter(Boolean),body=root.querySelector('.ms-body');
    if(!items.length){body.innerHTML='<p class="cx-muted">'+tr('This mission link is incomplete. Ask your teacher for the link again.')+'</p>';return}
    var pr=window.MZP?MZP.all():{},done=0;
    var html='<ol class="ms-list">'+items.map(function(x,k){var p=pr[x.l.id]||{},st=p.mastered?'done':p.best!=null||p.practised?'going':'todo';if(st==='done')done++;
      return '<li class="ms-item ms-'+st+'" style="--cc:'+(COL[x.c.color]||'#ED7100')+'"><a href="'+esc(x.l.url)+'"><span class="ms-n">'+(k+1)+'</span><span class="ms-t"><small>'+esc(tr(x.c.title))+' · '+tr('Unit')+' '+x.u.num+'</small><b>'+esc(x.l.num)+' '+esc(tr(x.l.title))+'</b></span><span class="ms-s">'+(st==='done'?'⭐ '+tr('Mastered'):st==='going'?'✏️ '+tr('Started')+(p.best!=null?' · '+p.best+'/5':''):'▶️ '+tr('Start'))+'</span></a></li>'}).join('')+'</ol>';
    var pct=Math.round(done/items.length*100);
    html='<div class="ms-prog"><div class="ms-ring" style="--p:'+pct+'"><b>'+done+'</b><small>/ '+items.length+'</small></div><div><b class="ms-pt">'+(done===items.length?'🏆 '+tr('Mission complete!'):tr('Master each lesson to complete the mission.'))+'</b><p class="cx-muted">'+tr('Each lesson: read Learn, try the Step ladder, then get 4 or 5 on the Lesson check.')+'</p></div></div>'+html;
    var ids=ls.map(function(i){return i.toString(36)}).join('.');
    if(items.length>1)html+='<a class="mx-cta ms-mix" href="/mix/?ids='+ids+'"><span class="mx-cta-ico" aria-hidden="true">🔀</span><span class="mx-cta-txt"><b>'+tr('Mix all the mission lessons')+'</b><small>'+tr('When you have done them one by one, practise them shuffled together.')+'</small></span></a>';
    body.innerHTML=html;root.removeAttribute('data-loading');
  });
});
})();
