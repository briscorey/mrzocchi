/* Mr Zocchi — My strengths: a personal dashboard per course.
   Mastery flower (one petal per unit), unit bars, unit tests, Daily 5 streak, strong vs growing topics,
   3 next steps (same idea as nextstep.js), and download / load progress to move between devices. */
(function(){
'use strict';
var PKEY='mz-progress-v1',DKEY='mz-daily',CKEY='mz-course',DAY=864e5,PASS=70,REFRESH=7;
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function tr(s){return (window.T&&typeof T==='function')?T(s):s}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function get(k,def){try{var v=JSON.parse(localStorage.getItem(k));return v&&typeof v==='object'?v:def}catch(e){return def}}
function P(){return get(PKEY,{})}
function Dd(){var d=get(DKEY,{});d.boxes=d.boxes||{};d.history=d.history||{};return d}
function getC(){try{return localStorage.getItem(CKEY)||''}catch(e){return''}}
function setC(v){try{localStorage.setItem(CKEY,v)}catch(e){}}
function pad(n){return (n<10?'0':'')+n}
function ymd(d){d=d||new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
function addDays(s,n){var p=s.split('-'),d=new Date(+p[0],p[1]-1,+p[2]);d.setDate(d.getDate()+n);return ymd(d)}
function ago(t){var d=Math.floor((Date.now()-t)/DAY);return d<=0?tr('today'):d===1?tr('yesterday'):d+' '+tr('days ago')}
var META={l:{},u:{}};try{META=JSON.parse(document.getElementById('mv-meta').textContent)||META}catch(e){}
var COL=['sky','sun','mint','coral','grape','tangerine','lime','pink'];
function ucol(u){var m=META.u[u.rid];return (m&&m.c)||COL[(u.num-1)%COL.length]}

function streak(hist){var t=ymd(),cur=0,d=hist[t]?t:addDays(t,-1);while(hist[d]){cur++;d=addDays(d,-1)}
  var best=0,run=0,prev=null;Object.keys(hist).sort().forEach(function(k){run=(prev&&addDays(prev,1)===k)?run+1:1;best=Math.max(best,run);prev=k});
  return {cur:cur,best:Math.max(best,cur),today:!!hist[t]}}
function started(p){return p&&!p.mastered&&(p.practised||p.best!=null)}
function activity(c,pr){var t=0;c.units.forEach(function(u){u.lessons.forEach(function(l){var p=pr[l.id];if(p)t=Math.max(t,p.last||0,p.visited||0)});var r=pr[u.rid+'/review'];if(r)t=Math.max(t,r.when||0)});return t}

/* ---------- next steps (same priorities as nextstep.js) ---------- */
function plan(c,pr){
  var flat=[];c.units.forEach(function(u){u.lessons.forEach(function(l){flat.push({l:l,u:u,p:pr[l.id]||null})})});
  var out=[],used={};function add(o){if(o&&!used[o.url]&&out.length<3){used[o.url]=1;out.push(o)}}
  flat.filter(function(x){return started(x.p)}).sort(function(a,b){return (b.p.last||b.p.visited||0)-(a.p.last||a.p.visited||0)}).slice(0,1).forEach(function(x){
    add({ico:'🔁',col:'sun',title:tr('Finish what you started'),what:tr('Lesson')+' '+x.l.num+': '+x.l.title,why:x.p.best!=null?tr('Best check score:')+' '+x.p.best+'/5 — '+tr('you need 4 to master it.'):tr('You have practised but not taken the lesson check yet.'),url:x.l.url+(x.p.best!=null?'#learn':'#check'),cta:x.p.best!=null?tr('Review and retry →'):tr('Take the check →')})});
  var last=-1;flat.forEach(function(x,i){if(x.p&&(x.p.mastered||x.p.best!=null||x.p.practised))last=i});
  for(var i=0;i<last;i++){var x=flat[i];if(!x.p||(!x.p.mastered&&!x.p.practised&&x.p.best==null)){add({ico:'🕳️',col:'coral',title:tr('Catch up on a missed lesson'),what:tr('Lesson')+' '+x.l.num+': '+x.l.title,why:tr('You have done later lessons but not this one yet.'),url:x.l.url,cta:tr('Catch up →')});break}}
  c.units.forEach(function(u){if(!u.lessons.every(function(l){return pr[l.id]&&pr[l.id].mastered}))return;var r=pr[u.rid+'/review'];
    if(!r)add({ico:'🏁',col:'grape',title:tr('Take the unit review test'),what:tr('Unit')+' '+u.num+': '+u.title,why:tr('You have mastered every lesson in this unit. Prove it!'),url:u.url+'#unit-review',cta:tr('Start the test →')});
    else if((r.pct||0)<PASS)add({ico:'🏁',col:'grape',title:tr('Retake the unit review test'),what:tr('Unit')+' '+u.num+': '+u.title,why:tr('Best score:')+' '+r.best+'/'+r.total+' — '+tr('aim for 70% or more.'),url:u.url+'#unit-review',cta:tr('Try again →')});
    else if(Date.now()-(r.when||0)>3*REFRESH*DAY)add({ico:'🧠',col:'sky',title:tr('Refresh a whole unit'),what:tr('Unit')+' '+u.num+': '+u.title,why:tr('Last review test')+' '+ago(r.when)+'. '+tr('A new test keeps it fresh.'),url:u.url+'#unit-review',cta:tr('Refresh →')})});
  flat.filter(function(x){return x.p&&x.p.mastered&&x.p.last&&Date.now()-x.p.last>REFRESH*DAY}).sort(function(a,b){return a.p.last-b.p.last}).slice(0,1).forEach(function(x){
    add({ico:'🧠',col:'sky',title:tr('Quick refresh'),what:tr('Lesson')+' '+x.l.num+': '+x.l.title,why:tr('You mastered this')+' '+ago(x.p.last)+'. '+tr('One quick check keeps it in your memory.'),url:x.l.url+'#check',cta:tr('Refresh →')})});
  var nxs=flat.filter(function(x){return !(x.p&&x.p.mastered)&&!started(x.p)}),any=flat.some(function(x){return x.p});
  nxs.slice(0,4).forEach(function(nx,k){add({ico:k?'⏭️':any?'▶️':'🚀',col:k?'sky':'mint',title:k?tr('After that'):any?tr('Next new lesson'):tr('Start here'),what:tr('Lesson')+' '+nx.l.num+': '+nx.l.title,why:k?tr('Keep going in order: each lesson builds on the last.'):any?tr('The next lesson you have not started yet.'):tr('Begin with Learn, then the worked example, then practise.'),url:nx.l.url,cta:tr('Go →')})});
  return out;
}

/* ---------- strong vs growing ---------- */
function sortTopics(c,pr,D){
  var strong=[],growing=[];
  c.units.forEach(function(u){u.lessons.forEach(function(l){var p=pr[l.id],b=D.boxes[l.id];if(!p&&!b)return;
    var slipped=b&&b.box===1&&b.n&&b.ok<b.n;
    if(p&&p.mastered&&!slipped)strong.push({l:l,u:u,s:(p.best||4)*10+(b?b.box:0),note:(b&&b.box>1?tr('Box')+' '+b.box:'')+(p.best!=null?(b&&b.box>1?' · ':'')+p.best+'/5':'')});
    else if(p&&p.mastered&&slipped)growing.push({l:l,u:u,s:1,note:tr('missed in Daily 5')});
    else if(p&&p.best!=null)growing.push({l:l,u:u,s:2+p.best,note:tr('check')+' '+p.best+'/5'});
    else if(p&&p.practised)growing.push({l:l,u:u,s:1.5,note:tr('practised')});
  })});
  strong.sort(function(a,b){return b.s-a.s});growing.sort(function(a,b){return a.s-b.s});
  return {strong:strong,growing:growing};
}

/* ---------- mastery flower ---------- */
function flower(c,pr){
  var n=c.units.length,slot=2*Math.PI/n,r0=44,R=168,w=Math.min(78,95*Math.tan(slot/2*0.8)/0.75);
  var d='M0 -'+r0+'C'+w.toFixed(1)+' -'+(r0+34)+' '+(w*0.92).toFixed(1)+' -'+(R-34)+' 0 -'+R+'C'+(-w*0.92).toFixed(1)+' -'+(R-34)+' '+(-w).toFixed(1)+' -'+(r0+34)+' 0 -'+r0+'Z';
  var tot=0,done=0,h='<svg class="me-flower" viewBox="-215 -215 430 430" role="group" aria-label="'+esc(tr('Mastery map: one petal per unit'))+'"><defs><clipPath id="me-petal"><path d="'+d+'"/></clipPath>'+
    '<pattern id="me-stripe" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="var(--paper-2)"/><rect width="3.5" height="8" fill="currentColor" opacity=".45"/></pattern></defs>'+
    '<circle r="200" class="me-halo"/><circle r="'+(R+6)+'" class="me-ring"/>';
  c.units.forEach(function(u,i){
    var m=0,s=0;u.lessons.forEach(function(l){var p=pr[l.id];if(p&&p.mastered)m++;else if(started(p))s++});tot+=u.lessons.length;done+=m;
    var f=m/u.lessons.length,fs=(m+s)/u.lessons.length,L=R-r0,ang=i*360/n,col=ucol(u),r=pr[u.rid+'/review'],passed=r&&(r.pct||0)>=PASS;
    var a=ang*Math.PI/180,bx=Math.sin(a)*192,by=-Math.cos(a)*192,ex=Math.sin(a)*(R-38),ey=-Math.cos(a)*(R-38);
    var lab=tr('Unit')+' '+u.num+': '+tr(u.title)+' — '+m+' '+tr('of')+' '+u.lessons.length+' '+tr('lessons mastered')+(r?' · '+tr('unit test')+' '+(r.pct||0)+'%':'');
    h+='<a href="'+u.url+'" class="me-petal'+(f===1?' full':'')+'" data-u="'+i+'" aria-label="'+esc(lab)+'" style="--pc:var(--'+col+');color:var(--'+col+')"><title>'+esc(lab)+'</title>'+
      '<g transform="rotate('+ang.toFixed(2)+')"><path d="'+d+'" class="me-pbg"/>'+
      (fs>f?'<rect clip-path="url(#me-petal)" x="-90" y="'+(-(r0+L*fs)).toFixed(1)+'" width="180" height="'+(L*fs+4).toFixed(1)+'" fill="url(#me-stripe)" class="me-fill" style="--d:'+(i*80)+'ms"/>':'')+
      (f>0?'<rect clip-path="url(#me-petal)" x="-90" y="'+(-(r0+L*f)).toFixed(1)+'" width="180" height="'+(L*f+4).toFixed(1)+'" fill="var(--pc)" class="me-fill" style="--d:'+(i*80)+'ms"/>':'')+
      (f===1?'<path d="'+d+'" class="me-shine" clip-path="url(#me-petal)"/>':'')+
      '<path d="'+d+'" class="me-pline"/></g>'+
      '<text x="'+ex.toFixed(1)+'" y="'+ey.toFixed(1)+'" class="me-pemo" text-anchor="middle" dominant-baseline="central">'+u.emoji+'</text>'+
      '<g class="me-tag'+(passed?' passed':'')+'" transform="translate('+bx.toFixed(1)+' '+by.toFixed(1)+')"><circle r="17"/><text text-anchor="middle" dominant-baseline="central">'+(passed?'★':u.num)+'</text></g></a>';
  });
  var pct=tot?Math.round(done/tot*100):0;
  h+='<g class="me-core"><circle r="'+(r0+6)+'"/><text y="-6" text-anchor="middle" class="me-core-n">'+pct+'%</text><text y="18" text-anchor="middle" class="me-core-l">'+esc(tr('mastered'))+'</text></g></svg>';
  return h;
}
function unitBars(c,pr){
  return '<ol class="me-bars">'+c.units.map(function(u,i){
    var m=0,segs=u.lessons.map(function(l){var p=pr[l.id],st=p&&p.mastered?'m':started(p)?'p':'';if(st==='m')m++;
      return '<a href="'+l.url+'" class="me-seg '+st+'" title="'+esc(l.num+' '+l.title)+'" aria-label="'+esc(tr('Lesson')+' '+l.num+': '+l.title+' — '+(st==='m'?tr('mastered'):st==='p'?tr('in progress'):tr('not started')))+'"></a>'}).join('');
    var r=pr[u.rid+'/review'],test=r?'<span class="me-test '+((r.pct||0)>=PASS?'pass':'try')+'" title="'+esc(tr('Unit review test')+': '+r.best+'/'+r.total)+'">🏁 '+(r.pct||0)+'%</span>':
      (m===u.lessons.length?'<a class="me-test ready" href="'+u.url+'#unit-review">🏁 '+esc(tr('Ready!'))+'</a>':'<span class="me-test none" title="'+esc(tr('Unit review test'))+'">🏁 —</span>');
    return '<li class="me-row" data-u="'+i+'" style="--pc:var(--'+ucol(u)+')"><a class="me-row-t" href="'+u.url+'"><span class="me-row-emo" aria-hidden="true">'+u.emoji+'</span><span class="me-row-num">'+esc(tr('Unit'))+' '+u.num+'</span><span class="me-row-title">'+esc(tr(u.title))+'</span></a>'+
      '<span class="me-segs" style="--n:'+u.lessons.length+'">'+segs+'</span><span class="me-row-c">'+m+'/'+u.lessons.length+'</span>'+test+'</li>'}).join('')+'</ol>';
}
function chips(list,kind){
  if(!list.length)return '<p class="me-none">'+esc(kind==='s'?tr('Master a lesson check (4 or 5 out of 5) and it shows up here.'):tr('Nothing growing right now. Start a new lesson!'))+'</p>';
  var max=8,h='<ul class="me-chips">'+list.slice(0,max).map(function(x){return '<li><a class="me-chip '+kind+'" href="'+x.l.url+(kind==='g'?'#learn':'#check')+'" style="--pc:var(--'+ucol(x.u)+')"><span class="me-chip-n">'+esc(x.l.num)+'</span><span class="me-chip-t">'+esc(x.l.title)+'</span>'+(x.note?'<span class="me-chip-note">'+esc(x.note)+'</span>':'')+'</a></li>'}).join('')+'</ul>';
  if(list.length>max)h+='<p class="me-more">+'+(list.length-max)+' '+esc(tr('more'))+'</p>';
  return h;
}

var MAP,root,cur='';
function heroStats(pr,D){
  var h=document.getElementById('me-hero-stats');if(!h)return;var m=0,t=0;MAP.forEach(function(c){c.units.forEach(function(u){u.lessons.forEach(function(l){t++;if(pr[l.id]&&pr[l.id].mastered)m++})})});
  var s=streak(D.history);
  h.innerHTML='<div class="me-hring" style="--p:'+(t?m/t:0)+'"><span><b>'+m+'</b><small>/'+t+'</small></span></div><span class="me-hring-lab">'+esc(tr('lessons mastered in all courses'))+'</span>'+
    '<span class="me-hflame'+(s.cur?'':' cold')+'">🔥 <b>'+s.cur+'</b> '+esc(tr('day streak'))+'</span>';
}
function render(slug,focusTab){
  var pr=P(),D=Dd();heroStats(pr,D);
  var c=MAP.filter(function(x){return x.slug===slug})[0];
  if(!c){var best=0;MAP.forEach(function(x){var a=activity(x,pr);if(a>best){best=a;c=x}});c=c||MAP[0]}
  cur=c.slug;setC(cur);
  var tot=0,m=0,att=0;c.units.forEach(function(u){u.lessons.forEach(function(l){tot++;var p=pr[l.id];if(p&&p.mastered)m++;else if(started(p))att++})});
  var tests=c.units.filter(function(u){var r=pr[u.rid+'/review'];return r&&(r.pct||0)>=PASS}).length,tried=c.units.filter(function(u){return pr[u.rid+'/review']}).length;
  var badges=c.units.filter(function(u){return u.lessons.every(function(l){return pr[l.id]&&pr[l.id].mastered})}).length;
  var s=streak(D.history),poolN=Object.keys(D.boxes).length||Object.keys(pr).filter(function(k){var p=pr[k];return !/\/review$/.test(k)&&p&&(p.mastered||p.practised)}).length;
  var topics=sortTopics(c,pr,D),steps=plan(c,pr);
  var h='<div class="sk-tabs" role="tablist" aria-label="'+esc(tr('Courses'))+'">'+MAP.map(function(x){var on=x.slug===c.slug,k=0,n=0;x.units.forEach(function(u){u.lessons.forEach(function(l){n++;if(pr[l.id]&&pr[l.id].mastered)k++})});
    return '<button type="button" role="tab" id="met-'+x.slug+'" aria-controls="me-panel" aria-selected="'+on+'" tabindex="'+(on?0:-1)+'" class="sk-tab c-'+x.color+(on?' on':'')+'" data-slug="'+x.slug+'"><span class="sk-tab-emo" aria-hidden="true">'+x.emoji+'</span><span class="sk-tab-t">'+esc(tr(x.title))+'</span><span class="sk-tab-n">'+Math.round(n?k/n*100:0)+'%</span></button>'}).join('')+'</div>';
  h+='<div id="me-panel" class="me-panel c-'+c.color+'" role="tabpanel" aria-labelledby="met-'+c.slug+'">';
  h+='<div class="me-tiles">'+
    '<div class="me-tile t1"><span class="me-tile-ico" aria-hidden="true">⭐</span><span class="me-tile-n">'+m+'<small>/'+tot+'</small></span><span class="me-tile-l">'+esc(tr('lessons mastered'))+'</span>'+(att?'<span class="me-tile-x">+'+att+' '+esc(tr('in progress'))+'</span>':'')+'</div>'+
    '<div class="me-tile t2"><span class="me-tile-ico" aria-hidden="true">🏁</span><span class="me-tile-n">'+tests+'<small>/'+c.units.length+'</small></span><span class="me-tile-l">'+esc(tr('unit tests passed'))+'</span>'+(tried>tests?'<span class="me-tile-x">'+(tried-tests)+' '+esc(tr('to retake'))+'</span>':'')+'</div>'+
    '<a class="me-tile t3" href="/daily/"><span class="me-tile-ico" aria-hidden="true">🔥</span><span class="me-tile-n">'+s.cur+'</span><span class="me-tile-l">'+esc(tr('day Daily 5 streak'))+'</span><span class="me-tile-x">'+(s.today?'✅ '+esc(tr('done today')):esc(tr('Best:'))+' '+s.best)+'</span></a>'+
    '<a class="me-tile t4" href="/stickers/"><span class="me-tile-ico" aria-hidden="true">🏅</span><span class="me-tile-n">'+badges+'<small>/'+c.units.length+'</small></span><span class="me-tile-l">'+esc(tr('unit badges'))+'</span><span class="me-tile-x">'+m+' '+esc(tr('stickers'))+'</span></a></div>';
  h+='<section class="me-card me-map" aria-labelledby="me-map-h"><h2 class="me-h" id="me-map-h"><span class="me-hico" aria-hidden="true">🌸</span> '+esc(tr('My mastery map'))+'</h2>'+
    '<p class="me-sub">'+esc(tr('Each petal is a unit. It fills with colour as you master its lessons. Stripes show lessons in progress. ★ means the unit test is passed.'))+'</p>'+
    '<div class="me-map-grid"><div class="me-flower-wrap">'+flower(c,pr)+'</div>'+unitBars(c,pr)+'</div></section>';
  if(poolN&&!s.today)h+='<a class="me-daily" href="/daily/"><span class="me-daily-sun" aria-hidden="true">☀️</span><span><b>'+esc(tr("Today's Daily 5 is ready"))+'</b><span>'+esc(s.cur?tr('Keep your streak going: five quick questions.'):tr('Five quick questions to keep your lessons fresh.'))+'</span></span><span class="nx-cta">'+esc(tr('Go →'))+'</span></a>';
  h+='<section class="me-card me-next" aria-labelledby="me-next-h"><h2 class="me-h" id="me-next-h"><span class="me-hico" aria-hidden="true">🧭</span> '+esc(tr('My 3 next steps'))+'</h2>'+
    (steps.length?'<div class="nx-cards">'+steps.map(function(it,i){return '<a class="nx-card nx-'+it.col+(i===0?' nx-main':'')+'" href="'+it.url+'"><span class="nx-cico" aria-hidden="true">'+it.ico+'</span><span class="nx-cbody"><span class="nx-ctitle">'+(i===0?'<span class="nx-tag">'+esc(tr('Do this first'))+'</span>':'')+esc(it.title)+'</span><span class="nx-cwhat">'+esc(it.what)+'</span><span class="nx-cwhy">'+esc(it.why)+'</span></span><span class="nx-cta">'+esc(it.cta)+'</span></a>'}).join('')+'</div>':
      '<div class="nx-done">🏆 <b>'+esc(tr('Course complete!'))+'</b> '+esc(tr('Every lesson mastered and every unit test passed. Try Gold practice or the Go further challenges.'))+'</div>')+'</section>';
  h+='<div class="me-two"><section class="me-card me-strong" aria-labelledby="me-s-h"><h2 class="me-h" id="me-s-h"><span class="me-hico" aria-hidden="true">💪</span> '+esc(tr('Strong'))+' <small>'+topics.strong.length+'</small></h2><p class="me-sub">'+esc(tr('Mastered and remembered. Revisit now and then to keep them strong.'))+'</p>'+chips(topics.strong,'s')+'</section>'+
    '<section class="me-card me-growing" aria-labelledby="me-g-h"><h2 class="me-h" id="me-g-h"><span class="me-hico" aria-hidden="true">🌱</span> '+esc(tr('Growing'))+' <small>'+topics.growing.length+'</small></h2><p class="me-sub">'+esc(tr('Started but not mastered yet, or missed in Daily 5. A little practice will grow them.'))+'</p>'+chips(topics.growing,'g')+'</section></div>';
  h+='</div>';
  root.innerHTML=h;wire();
  if(focusTab){var t=document.getElementById('met-'+c.slug);if(t)t.focus()}
}
function wire(){
  root.querySelectorAll('.sk-tab').forEach(function(t,i,all){
    t.onclick=function(){render(t.dataset.slug,true)};
    t.onkeydown=function(e){var j=null;if(e.key==='ArrowRight')j=(i+1)%all.length;else if(e.key==='ArrowLeft')j=(i-1+all.length)%all.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=all.length-1;if(j!=null){e.preventDefault();render(all[j].dataset.slug,true)}};
  });
  function hl(i,on){root.querySelectorAll('[data-u="'+i+'"]').forEach(function(n){n.classList.toggle('is-hl',on)})}
  root.querySelectorAll('.me-petal,.me-row').forEach(function(n){var i=n.getAttribute('data-u');
    n.addEventListener('mouseenter',function(){hl(i,true)});n.addEventListener('mouseleave',function(){hl(i,false)});
    n.addEventListener('focusin',function(){hl(i,true)});n.addEventListener('focusout',function(){hl(i,false)})});
}

/* ---------- move progress between devices ---------- */
var ID_RE=/^[a-z0-9-]{1,40}\/u\d{1,2}\/l\d{1,2}$/,RV_RE=/^[a-z0-9-]{1,40}\/u\d{1,2}\/review$/,DATE_RE=/^\d{4}-\d{2}-\d{2}$/;
function num(v,min,max){return typeof v==='number'&&isFinite(v)&&v>=min&&v<=max}
function cleanProgress(src){
  var out={},bad=0;if(!src||typeof src!=='object'||Array.isArray(src))return null;
  Object.keys(src).forEach(function(k){var v=src[k];if(!v||typeof v!=='object'){bad++;return}
    if(ID_RE.test(k)){var o={};if(typeof v.mastered==='boolean')o.mastered=v.mastered;if(num(v.best,0,5))o.best=Math.round(v.best);if(num(v.practised,0,1e6))o.practised=Math.round(v.practised);
      if(num(v.visited,0,4e12))o.visited=v.visited;if(num(v.last,0,4e12))o.last=v.last;
      if(num(v.ladder,0,4e12))o.ladder=v.ladder;if(v.pretest&&typeof v.pretest==='object')o.pretest={when:num(v.pretest.when,0,4e12)?v.pretest.when:0,got:num(v.pretest.got,0,10)?v.pretest.got:0,total:num(v.pretest.total,0,10)?v.pretest.total:0,skipped:v.pretest.skipped?1:0};
      if(Object.keys(o).length)out[k]=o;else bad++}
    else if(RV_RE.test(k)){if(num(v.best,0,100)&&num(v.total,1,100)&&num(v.pct,0,100)){var r={best:v.best,total:v.total,pct:Math.round(v.pct),when:num(v.when,0,4e12)?v.when:Date.now()};
      if(num(v.passedAt,0,4e12))r.passedAt=v.passedAt;if(num(v.tries,0,1e5))r.tries=v.tries;if(num(v.last,0,100))r.last=v.last;
      if(Array.isArray(v.hist))r.hist=v.hist.filter(function(h){return h&&num(h.when,0,4e12)&&num(h.pct,0,100)}).slice(-12).map(function(h){return {when:h.when,pct:Math.round(h.pct)}});
      out[k]=r}else bad++}
    else bad++});
  return {data:out,bad:bad};
}
function cleanDaily(src){
  var out={v:1,boxes:{},history:{}};if(!src||typeof src!=='object')return out;
  if(src.boxes&&typeof src.boxes==='object')Object.keys(src.boxes).forEach(function(k){var b=src.boxes[k];if(ID_RE.test(k)&&b&&num(b.box,1,5)&&DATE_RE.test(b.due||'')){out.boxes[k]={box:Math.round(b.box),due:b.due,seen:num(b.seen,0,4e12)?b.seen:0,ok:num(b.ok,0,1e6)?b.ok:0,n:num(b.n,0,1e6)?b.n:0}}});
  if(src.history&&typeof src.history==='object')Object.keys(src.history).forEach(function(k){var h=src.history[k];if(DATE_RE.test(k)&&h&&num(h.s,0,50)&&num(h.n,0,50))out.history[k]={s:h.s,n:h.n,main:1,x:num(h.x,0,1e4)?h.x:0}});
  if(typeof src.course==='string'&&/^[a-z0-9-]{0,40}$/.test(src.course))out.course=src.course;
  return out;
}
function summary(pr,D){var m=0,r=0;Object.keys(pr).forEach(function(k){if(RV_RE.test(k))r++;else if(pr[k].mastered)m++});return {m:m,r:r,d:Object.keys(D.history||{}).length}}
function merge(a,b){
  var o=JSON.parse(JSON.stringify(a));
  Object.keys(b).forEach(function(k){var x=o[k],y=b[k];if(!x){o[k]=y;return}
    if(RV_RE.test(k)){var h=(x.hist||[]).concat(y.hist||[]),seen={};h=h.filter(function(e){if(seen[e.when])return false;seen[e.when]=1;return true}).sort(function(a,b){return a.when-b.when}).slice(-12);
      var pa=[x.passedAt,y.passedAt].filter(Boolean);
      if((y.pct||0)>(x.pct||0)||((y.pct||0)===(x.pct||0)&&(y.when||0)>(x.when||0)))o[k]=JSON.parse(JSON.stringify(y));
      if(h.length)o[k].hist=h;if(pa.length)o[k].passedAt=Math.min.apply(null,pa);return}
    x.mastered=!!(x.mastered||y.mastered);if(!x.pretest&&y.pretest)x.pretest=y.pretest;['best','practised','visited','last','ladder'].forEach(function(f){if(y[f]!=null)x[f]=Math.max(x[f]||0,y[f])})});
  return o;
}
function mergeDaily(a,b){
  var o=cleanDaily(a);Object.keys(b.boxes).forEach(function(k){var x=o.boxes[k],y=b.boxes[k];if(!x||(y.seen||0)>(x.seen||0))o.boxes[k]=y});
  Object.keys(b.history).forEach(function(k){var x=o.history[k],y=b.history[k];if(!x||y.s>x.s)o.history[k]=y});
  if(!o.course&&b.course)o.course=b.course;if(a&&a.today)o.today=a.today;return o;
}
/* other stores (Mix it up, brain dumps, revision plan, explanations): validated, then merged or replaced */
var XKEYS=['mz-mix','mz-dump','mz-plan','mz-explain'];
function cleanX(k,v){
  if(!v||typeof v!=='object'||Array.isArray(v))return null;
  if(k==='mz-mix'){var o={runs:[],mixups:{}};(Array.isArray(v.runs)?v.runs:[]).slice(-60).forEach(function(r){if(r&&num(r.when,0,4e12)&&num(r.n,1,100)&&num(r.solved,0,100))o.runs.push({when:r.when,course:String(r.course||'').slice(0,40),to:num(r.to,0,20)?r.to:0,n:r.n,spot:num(r.spot,0,100)?r.spot:null,solved:r.solved})});
    Object.keys(v.mixups||{}).forEach(function(m){var a=m.split('>');if(a.length===2&&ID_RE.test(a[0])&&ID_RE.test(a[1])&&num(v.mixups[m],1,1e4))o.mixups[m]=v.mixups[m]});return o}
  if(k==='mz-dump'){var d={};Object.keys(v).forEach(function(rid){if(/^[a-z0-9-]{1,40}\/u\d{1,2}$/.test(rid)&&Array.isArray(v[rid]))d[rid]=v[rid].filter(function(h){return h&&num(h.when,0,4e12)&&num(h.got,0,500)&&num(h.total,1,500)}).slice(-30).map(function(h){return {when:h.when,got:h.got,total:h.total}})});return d}
  if(k==='mz-plan'){if(!DATE_RE.test(v.exam||'')||!Array.isArray(v.tasks)||v.tasks.length>2000)return null;return JSON.parse(JSON.stringify(v))}
  if(k==='mz-explain'){var e={};Object.keys(v).forEach(function(id){if(ID_RE.test(id)&&typeof v[id]==='string')e[id]=v[id].slice(0,4000)});return e}
  return null;
}
function mergeX(k,a,b){
  if(!a)return b;if(!b)return a;
  if(k==='mz-mix'){var seen={},runs=a.runs.concat(b.runs).filter(function(r){if(seen[r.when])return false;seen[r.when]=1;return true}).sort(function(x,y){return x.when-y.when}).slice(-60),m=JSON.parse(JSON.stringify(a.mixups));
    Object.keys(b.mixups).forEach(function(q){m[q]=Math.max(m[q]||0,b.mixups[q])});return {runs:runs,mixups:m}}
  if(k==='mz-dump'){var o=JSON.parse(JSON.stringify(a));Object.keys(b).forEach(function(rid){var s={},l=(o[rid]||[]).concat(b[rid]);o[rid]=l.filter(function(h){if(s[h.when])return false;s[h.when]=1;return true}).sort(function(x,y){return x.when-y.when}).slice(-30)});return o}
  if(k==='mz-plan')return (b.made||0)>(a.made||0)?b:a;
  if(k==='mz-explain'){var e=JSON.parse(JSON.stringify(a));Object.keys(b).forEach(function(id){if(!e[id]||!e[id].trim())e[id]=b[id]});return e}
  return a;
}
function payload(){
  var p={app:'mrzocchi.com',kind:'progress',v:2,exported:new Date().toISOString(),data:{}};
  p.data[PKEY]=P();p.data[DKEY]=get(DKEY,{});p.data[CKEY]=getC();
  XKEYS.forEach(function(k){var v=get(k,null);if(v)p.data[k]=v});
  return p;
}
/* backup code: "MZB1." + base64url(deflate(JSON)), or "MZB1j." + base64url(JSON) where the browser cannot compress */
function b64u(bytes){var s='';for(var i=0;i<bytes.length;i+=8192)s+=String.fromCharCode.apply(null,bytes.subarray(i,i+8192));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function unb64u(t){t=t.replace(/-/g,'+').replace(/_/g,'/');while(t.length%4)t+='=';var s=atob(t),b=new Uint8Array(s.length);for(var i=0;i<s.length;i++)b[i]=s.charCodeAt(i);return b}
function pipe(bytes,stream){return new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer().then(function(b){return new Uint8Array(b)})}
/* codes store times to the minute (much shorter, so more fit in a QR code); restored as milliseconds */
var TS={visited:1,last:1,ladder:1,when:1,passedAt:1,seen:1,made:1};
function squeeze(o,f){if(Array.isArray(o))return o.map(function(x){return squeeze(x,f)});if(o&&typeof o==='object'){var r={};Object.keys(o).forEach(function(k){var v=o[k];r[k]=(TS[k]&&typeof v==='number')?f(v):squeeze(v,f)});return r}return o}
function makeCode(){var pl=payload();pl.data=squeeze(pl.data,function(v){return Math.round(v/6e4)});pl.min=1;var json=new TextEncoder().encode(JSON.stringify(pl));
  if(window.CompressionStream){try{return pipe(json,new CompressionStream('deflate-raw')).then(function(z){return 'MZB1.'+b64u(z)})}catch(e){}}
  return Promise.resolve('MZB1j.'+b64u(json));}
function readCode(text){var m=(''+text).match(/MZB1(j?)\.([A-Za-z0-9_-]+)/);if(!m)return Promise.reject(new Error('nocode'));
  var bytes;try{bytes=unb64u(m[2])}catch(e){return Promise.reject(new Error('bad'))}
  var p=m[1]?Promise.resolve(bytes):(window.DecompressionStream?pipe(bytes,new DecompressionStream('deflate-raw')):Promise.reject(new Error('old')));
  return p.then(function(b){var o=JSON.parse(new TextDecoder().decode(b));if(o&&o.min&&o.data)o.data=squeeze(o.data,function(v){return v*6e4});return o});}
function msg(t,kind){var m=document.getElementById('me-move-msg');if(m){m.className='me-move-msg '+(kind||'');m.textContent=t}}
function download(){
  var pl=payload();try{localStorage.setItem('mz-backup-at',String(Date.now()))}catch(e){}
  var s=summary(pl.data[PKEY],pl.data[DKEY]||{});
  var blob=new Blob([JSON.stringify(pl,null,1)],{type:'application/json'}),a=document.createElement('a');
  a.href=URL.createObjectURL(blob);a.download='mrzocchi-progress-'+ymd()+'.json';document.body.appendChild(a);a.click();
  setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500);
  msg('✅ '+tr('Saved a file with')+' '+s.m+' '+tr('mastered lessons')+', '+s.r+' '+tr('unit tests and')+' '+s.d+' '+tr('Daily 5 days.')+' '+tr('Load it on your other device.'),'ok');
}
function load(file){
  if(!file)return;
  if(file.size>3e6){msg('⚠️ '+tr('That file is too big to be a progress file.'),'bad');return}
  var rd=new FileReader();
  rd.onload=function(){
    var obj;try{obj=JSON.parse(rd.result)}catch(e){msg('⚠️ '+tr('That file is not a progress file (it is not valid JSON).'),'bad');return}
    check(obj,tr('That file was not made by “Download my progress” on mrzocchi.com.'));
  };
  rd.onerror=function(){msg('⚠️ '+tr('Could not read that file.'),'bad')};
  rd.readAsText(file);
}
function check(obj,notOurs){
  if(!obj||obj.app!=='mrzocchi.com'||!obj.data||typeof obj.data!=='object'){msg('⚠️ '+notOurs,'bad');return}
  var cp=cleanProgress(obj.data[PKEY]);if(!cp){msg('⚠️ '+tr('That file has no progress in it.'),'bad');return}
  var cd=cleanDaily(obj.data[DKEY]);
  var fs=summary(cp.data,cd),hs=summary(P(),Dd());
  if(!fs.m&&!fs.r&&!fs.d&&!Object.keys(cp.data).length){msg('⚠️ '+tr('That file has no progress in it.'),'bad');return}
  confirmLoad(obj,cp,cd,fs,hs);
}
function confirmLoad(obj,cp,cd,fs,hs){
  var dlg=document.getElementById('me-dialog'),when=Date.parse(obj.exported);
  var date=isFinite(when)?new Date(when).toLocaleString(undefined,{dateStyle:'medium',timeStyle:'short'}):tr('unknown date');
  dlg.innerHTML='<form method="dialog" class="me-dlg"><h2 id="me-dialog-h" class="me-dlg-h">📦 '+esc(tr('Load this progress?'))+'</h2>'+
    '<p class="me-dlg-date">'+esc(tr('File saved'))+' '+esc(date)+'</p>'+
    '<div class="me-dlg-cmp"><div class="me-dlg-col file"><b>'+esc(tr('In the file'))+'</b><span>⭐ '+fs.m+' '+esc(tr('mastered lessons'))+'</span><span>🏁 '+fs.r+' '+esc(tr('unit tests'))+'</span><span>☀️ '+fs.d+' '+esc(tr('Daily 5 days'))+'</span></div>'+
    '<div class="me-dlg-col here"><b>'+esc(tr('On this device now'))+'</b><span>⭐ '+hs.m+' '+esc(tr('mastered lessons'))+'</span><span>🏁 '+hs.r+' '+esc(tr('unit tests'))+'</span><span>☀️ '+hs.d+' '+esc(tr('Daily 5 days'))+'</span></div></div>'+
    (cp.bad?'<p class="me-dlg-warn">'+cp.bad+' '+esc(tr('entries in the file were damaged and will be skipped.'))+'</p>':'')+
    '<p class="me-dlg-q">'+esc(tr('Merge keeps the best of both. Replace wipes this device and uses the file only.'))+'</p>'+
    '<div class="me-dlg-btns"><button value="merge" class="pq-btn me-dlg-merge">🤝 '+esc(tr('Merge (recommended)'))+'</button><button value="replace" class="pq-btn me-dlg-replace">♻️ '+esc(tr('Replace'))+'</button><button value="cancel" class="pq-btn me-dlg-cancel">'+esc(tr('Cancel'))+'</button></div></form>';
  dlg.onclose=function(){
    var v=dlg.returnValue;document.getElementById('me-file').value='';if(location.hash.indexOf('#restore=')===0)history.replaceState(null,'',location.pathname);
    if(v!=='merge'&&v!=='replace'){msg(tr('Nothing changed.'),'');return}
    try{
      var np=v==='merge'?merge(P(),cp.data):cp.data,nd=v==='merge'?mergeDaily(get(DKEY,{}),cd):cd;
      localStorage.setItem(PKEY,JSON.stringify(np));localStorage.setItem(DKEY,JSON.stringify(nd));
      XKEYS.forEach(function(k){var b=cleanX(k,obj.data[k]);if(!b&&v==='merge')return;
        if(v==='replace'){if(b)localStorage.setItem(k,JSON.stringify(b));else localStorage.removeItem(k);return}
        localStorage.setItem(k,JSON.stringify(mergeX(k,cleanX(k,get(k,null)),b)))});
      var c=obj.data[CKEY];if(typeof c==='string'&&/^[a-z0-9-]{1,40}$/.test(c)&&v==='replace')setC(c);
      var s=summary(np,nd);
      msg('✅ '+tr(v==='merge'?'Progress merged.':'Progress replaced.')+' '+tr('This device now has')+' '+s.m+' '+tr('mastered lessons')+', '+s.r+' '+tr('unit tests and')+' '+s.d+' '+tr('Daily 5 days.'),'ok');
      render(v==='replace'&&c?c:cur);
    }catch(e){msg('⚠️ '+tr('Could not save the progress on this device.'),'bad')}
  };
  dlg.returnValue='';
  if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','');
  var b=dlg.querySelector('.me-dlg-merge');b&&b.focus();
}

document.addEventListener('DOMContentLoaded',function(){
  root=document.getElementById('strengths');if(!root)return;
  var db=document.getElementById('me-download'),fi=document.getElementById('me-file');
  if(db)db.onclick=download;if(fi)fi.onchange=function(){load(fi.files[0])};
  var mk=document.getElementById('me-code-make'),out=document.getElementById('me-code-out'),ta=document.getElementById('me-code'),qr=document.getElementById('me-qr'),cp=document.getElementById('me-code-copy'),rs=document.getElementById('me-restore-go');
  if(mk)mk.onclick=function(){makeCode().then(function(code){out.hidden=false;ta.value=code;try{localStorage.setItem('mz-backup-at',String(Date.now()))}catch(e){}
    var url=location.origin+'/me/#restore='+code;qr.innerHTML='';
    if(window.qrcode&&url.length<=1400){try{var q=qrcode(0,'L');q.addData(url);q.make();qr.innerHTML=q.createSvgTag({cellSize:3,margin:2,scalable:true});qr.querySelector('svg').setAttribute('role','img');qr.querySelector('svg').setAttribute('aria-label',tr('QR code for your backup'));
      qr.insertAdjacentHTML('beforeend','<p>📷 '+esc(tr('Scan this with the camera on your other device to open your backup there.'))+'</p>')}catch(e){}}
    else qr.innerHTML='<p>📋 '+esc(tr('You have a lot of progress, so it is too big for a QR code. Copy the code and send it to yourself instead.'))+'</p>';
    msg('✅ '+tr('Backup code ready. Keep it private: it holds your progress.'),'ok')})};
  if(cp)cp.onclick=function(){ta.select();(navigator.clipboard?navigator.clipboard.writeText(ta.value):Promise.reject()).then(function(){msg('✅ '+tr('Copied! Paste it on your other device, under “Restore from a code”.'),'ok')},function(){document.execCommand('copy')})};
  function restore(text){readCode(text).then(function(obj){check(obj,tr('That is not a backup code from mrzocchi.com.'))},function(e){msg('⚠️ '+tr(e.message==='old'?'This browser is too old to open backup codes. Use the file instead.':'That is not a backup code from mrzocchi.com.'),'bad')})}
  if(rs)rs.onclick=function(){restore(document.getElementById('me-restore').value)};
  function fromHash(){if(location.hash.indexOf('#restore=')===0)setTimeout(function(){restore(location.hash.slice(9))},400)}
  fromHash();window.addEventListener('hashchange',fromHash);
  var lab=document.querySelector('.me-ul');if(lab)lab.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();fi.click()}});
  fetch('/courses-map.json').then(function(r){return r.json()}).then(function(map){MAP=map;render(getC())})
    .catch(function(e){console.warn('[strengths]',e);root.innerHTML='<p class="cx-muted">'+esc(tr('Your dashboard could not load. Check your connection and refresh the page.'))+'</p>'});
});
})();
