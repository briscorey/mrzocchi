/* Course journey trail map — draws an illustrated mountain landscape with a winding trail,
   one stop per unit, and paints the student's progress from localStorage ('mz-progress-v1').
   Markup comes from layouts/partials/courses/journey.html. */
(function(){
'use strict';
var KEY='mz-progress-v1', PASS=70, NS='http://www.w3.org/2000/svg';
var ANIM_KEY='mz-journey-drawn';
function tr(s){return (typeof window.T==='function')?window.T(s):s}
function load(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}}
var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* deterministic randomness per course so the landscape never "jumps" between visits/resizes */
function hash(s){var h=1779033703;for(var i=0;i<s.length;i++){h=Math.imul(h^s.charCodeAt(i),3432918353);h=h<<13|h>>>19}return h>>>0}
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;var t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function f(n){return Math.round(n*10)/10}

/* ---------- layout ---------- */
function layout(n,W,vertical){
  var L={W:W,stops:[],pts:[],stopAt:[],vertical:vertical};
  if(vertical){
    var top=206,step=172,half=Math.min(W*0.26,150),xl=Math.max(70,W/2-half),xr=Math.min(W-70,W/2+half);
    for(var i=0;i<n;i++)L.stops.push({x:i%2?xr:xl,y:top+i*step,side:i%2?'l':'r'});
    L.start={x:W*0.5,y:104};
    L.end={x:W*0.5,y:top+n*step+6};
    L.H=L.end.y+112;
    L.groundY=150;
  }else if(n<=5){
    var x0=W*0.15,x1=W*0.80,sp=(x1-x0)/(n-1);
    for(var j=0;j<n;j++)L.stops.push({x:x0+j*sp,y:262+(j%2?-26:26),side:'b'});
    L.start={x:Math.max(42,W*0.045),y:330};
    L.end={x:W*0.925,y:200};L.endAbove=true;L.mirror=true;
    L.H=460;L.groundY=250;L.gap=sp;
  }else{
    var k1=Math.ceil(n/2),k2=n-k1,a=W*0.15,b=W*0.86;
    var s1=(b-a)/(k1-1);
    for(var r=0;r<k1;r++)L.stops.push({x:a+r*s1,y:190+(r%2?-22:22),side:'b',row:1});
    var slots=k2+1,a2=W*0.11,s2=(b-a2)/(slots-1);
    for(var q=0;q<k2;q++)L.stops.push({x:b-q*s2,y:505+(q%2?-22:22),side:'b',row:2});
    L.start={x:Math.max(40,W*0.04),y:265};
    L.end={x:b-k2*s2+6,y:505+(k2%2?-22:22)};
    L.H=680;L.groundY=300;L.turn=b;L.gap=Math.min(s1,s2);
  }
  /* path control points: start, wiggle midpoints, stops, end */
  var seq=[L.start].concat(L.stops).concat([L.end]);
  L.pts.push(seq[0]);
  for(var m=1;m<seq.length;m++){
    var p=seq[m-1],c=seq[m];
    if(!vertical&&n>5&&p.row===1&&c.row===2){
      /* the switchback on the right-hand side */
      var tx=Math.min(W-34,L.turn+W*0.075);
      L.pts.push({x:tx,y:p.y+88},{x:tx,y:c.y-100});
    }else{
      var dx=c.x-p.x,dy=c.y-p.y,len=Math.hypot(dx,dy)||1,o=(m%2?1:-1)*(vertical?14:18);
      L.pts.push({x:(p.x+c.x)/2-dy/len*o,y:(p.y+c.y)/2+dx/len*o});
    }
    L.stopAt.push(L.pts.length);L.pts.push(c);
  }
  /* stopAt[i] = index in pts of stop i (last entry = end camp) */
  return L;
}

/* Catmull-Rom -> cubic Bézier pieces (one per pair of points) */
function pieces(P){
  var out=[];
  for(var i=0;i<P.length-1;i++){
    var p0=P[i-1]||P[i],p1=P[i],p2=P[i+1],p3=P[i+2]||p2,t=0.5/3*2;
    var c1={x:p1.x+(p2.x-p0.x)*t/2,y:p1.y+(p2.y-p0.y)*t/2},c2={x:p2.x-(p3.x-p1.x)*t/2,y:p2.y-(p3.y-p1.y)*t/2};
    out.push({a:p1,c1:c1,c2:c2,b:p2,d:'C'+f(c1.x)+' '+f(c1.y)+' '+f(c2.x)+' '+f(c2.y)+' '+f(p2.x)+' '+f(p2.y)});
  }
  return out;
}
function bez(pc,t){var u=1-t;return {x:u*u*u*pc.a.x+3*u*u*t*pc.c1.x+3*u*t*t*pc.c2.x+t*t*t*pc.b.x,y:u*u*u*pc.a.y+3*u*u*t*pc.c1.y+3*u*t*t*pc.c2.y+t*t*t*pc.b.y}}
function joined(pc,from,to){var d='M'+f(pc[from].a.x)+' '+f(pc[from].a.y);for(var i=from;i<to;i++)d+=pc[i].d;return d}

/* ---------- scenery ---------- */
function ridge(W,H,base,lo,hi,count,R,snow){
  var pts=[{x:-20,y:base}],peaks=[],step=W/count;
  for(var i=0;i<count;i++){
    var px=step*(i+.5)+(R()-.5)*step*.5,py=lo+R()*(hi-lo);
    pts.push({x:px-step*.5+R()*step*.15,y:base-(base-py)*(.25+R()*.25)});
    pts.push({x:px,y:py});peaks.push(pts.length-1);
  }
  pts.push({x:W+20,y:base});
  var d='M-20 '+f(H+20)+' L'+pts.map(function(p){return f(p.x)+' '+f(p.y)}).join(' L')+' L'+(W+20)+' '+f(H+20)+'Z';
  var caps='';
  if(snow)peaks.forEach(function(k){var A=pts[k],Lp=pts[k-1],Rp=pts[k+1],t=.26+R()*.08;
    var r1={x:A.x+(Rp.x-A.x)*t,y:A.y+(Rp.y-A.y)*t},l1={x:A.x+(Lp.x-A.x)*t,y:A.y+(Lp.y-A.y)*t};
    var z1={x:r1.x+(l1.x-r1.x)*.33,y:r1.y+(l1.y-r1.y)*.33-9},z2={x:r1.x+(l1.x-r1.x)*.66,y:r1.y+(l1.y-r1.y)*.66+5};
    caps+='<path class="jt-snow" d="M'+[A,r1,z1,z2,l1].map(function(p){return f(p.x)+' '+f(p.y)}).join(' L')+'Z"/>'});
  return {d:d,caps:caps,peaks:peaks.map(function(k){return pts[k]})};
}
function hills(W,H,base,amp,count,R){
  var P=[];for(var i=0;i<=count;i++)P.push({x:-30+i*(W+60)/count,y:base+(R()-.5)*2*amp});
  var pc=pieces(P);return 'M-30 '+f(H+20)+' L'+f(P[0].x)+' '+f(P[0].y)+pc.map(function(p){return p.d}).join('')+' L'+f(W+30)+' '+f(H+20)+'Z';
}
function cloud(x,y,s){return '<path class="jt-cloud" transform="translate('+f(x)+' '+f(y)+') scale('+s+')" d="M0 0a13 13 0 0 1 10-19a19 19 0 0 1 34-7a15 15 0 0 1 25 9a10 10 0 0 1 1 17z"/>'}
function bird(x,y,s){return '<path class="jt-bird" transform="translate('+f(x)+' '+f(y)+') scale('+s+')" d="M0 0q6-7 12 0q6-7 12 0"/>'}
function pine(x,y,s,alt){return '<g class="jt-tree'+(alt?' alt':'')+'" transform="translate('+f(x)+' '+f(y)+') scale('+f(s)+')"><rect class="jt-trunk" x="-3" y="-8" width="6" height="10" rx="1.5"/><path class="jt-pine" d="M0-44L13-20H7L17-6H-17L-7-20H-13Z"/></g>'}
function bush(x,y,s){return '<g class="jt-tree" transform="translate('+f(x)+' '+f(y)+') scale('+f(s)+')"><rect class="jt-trunk" x="-3" y="-10" width="6" height="12" rx="1.5"/><circle class="jt-round" cy="-22" r="14"/></g>'}

function scene(L,seed,done){
  var W=L.W,H=L.H,R=rng(seed),s='',V=L.vertical;
  s+='<defs><linearGradient id="jt-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="jt-sky-a"/><stop offset="1" class="jt-sky-b"/></linearGradient>'+
     '<mask id="jt-draw" maskUnits="userSpaceOnUse" x="0" y="0" width="'+W+'" height="'+H+'"><path class="jt-drawpath" d="'+L.fullD+'" pathLength="1"/></mask></defs>';
  s+='<rect class="jt-skyrect" width="'+W+'" height="'+H+'" fill="url(#jt-sky)"/>';
  /* stars (dark mode only) */
  var st='';for(var i=0;i<26;i++)st+='<circle cx="'+f(R()*W)+'" cy="'+f(R()*(V?150:L.groundY-60))+'" r="'+f(1+R()*1.4)+'"/>';
  s+='<g class="jt-stars">'+st+'</g>';
  /* sun + moon */
  var sx=V?W-58:W*0.73,sy=V?44:62;
  var rays='';for(var k=0;k<12;k++){var an=k*Math.PI/6;rays+='<path d="M'+f(sx+Math.cos(an)*36)+' '+f(sy+Math.sin(an)*36)+'L'+f(sx+Math.cos(an)*46)+' '+f(sy+Math.sin(an)*46)+'"/>'}
  s+='<g class="jt-sun"><g class="jt-rays">'+rays+'</g><circle cx="'+f(sx)+'" cy="'+f(sy)+'" r="26"/></g>';
  s+='<g class="jt-moon"><path d="M'+f(sx+6)+' '+f(sy-24)+'a24 24 0 1 0 18 34a19 19 0 0 1-18-34z"/></g>';
  /* clouds + birds */
  var cl=V?[[0.08,58,.7],[0.5,112,.55]]:[[0.05,70,.9],[0.3,44,.7],[0.52,96,.62],[0.88,120,.8]];
  cl.forEach(function(c){s+=cloud(c[0]*W,c[1],c[2])});
  s+='<g class="jt-birds">'+(V?bird(W*.3,44,.8)+bird(W*.38,58,.6):bird(W*.4,52,1)+bird(W*.445,70,.75)+bird(W*.475,46,.6))+'</g>';
  /* mountains */
  if(V){
    var far=ridge(W,H,150,30,88,3,R,true);s+='<path class="jt-far" d="'+far.d+'"/>'+far.caps;
    s+='<path class="jt-mid" d="'+hills(W,H,136,10,4,R)+'"/>';
    /* rolling meadow bands down the page */
    var band=0;for(var y=210;y<H;y+=300){s+='<path class="jt-'+(band++%2?'front':'meadow')+'" d="'+hills(W,H,y,16,3,R)+'"/>'}
  }else{
    var two=L.stops.length>5;
    var f1=ridge(W,H,two?300:250,two?46:52,two?140:140,two?7:6,R,true);
    s+='<path class="jt-far" d="'+f1.d+'"/>'+f1.caps;
    s+='<path class="jt-mid" d="'+hills(W,H,two?262:232,22,7,R)+'"/>';
    /* summit for the end camp (single row) */
    if(!two){var e=L.end;s+='<path class="jt-summit" d="M'+f(e.x-125)+' '+f(H+20)+' L'+f(e.x-80)+' '+f(e.y+120)+' L'+f(e.x-20)+' '+f(e.y+16)+' L'+f(e.x+24)+' '+f(e.y+12)+' L'+f(e.x+110)+' '+f(e.y+150)+' L'+f(W+30)+' '+f(e.y+190)+' L'+f(W+30)+' '+f(H+20)+'Z"/>'+'<path class="jt-snow" d="M'+f(e.x-20)+' '+f(e.y+16)+' L'+f(e.x+24)+' '+f(e.y+12)+' L'+f(e.x+52)+' '+f(e.y+56)+' L'+f(e.x+30)+' '+f(e.y+46)+' L'+f(e.x+12)+' '+f(e.y+60)+' L'+f(e.x-8)+' '+f(e.y+44)+' L'+f(e.x-36)+' '+f(e.y+58)+'Z"/>'}
    if(two){s+='<path class="jt-front" d="'+hills(W,H,385,26,6,R)+'"/>';s+='<path class="jt-meadow" d="'+hills(W,H,610,14,5,R)+'"/>'}
    else s+='<path class="jt-front" d="'+hills(W,H,340,18,6,R)+'"/>';
  }
  /* trees, avoiding the trail and the stops */
  var samples=[];L.pc.forEach(function(p){for(var t=0;t<=1;t+=.1)samples.push(bez(p,t))});
  var keep=L.stops.map(function(p){return p.side==='b'?{x0:p.x-100,x1:p.x+100,y0:p.y-90,y1:p.y+128}:p.side==='r'?{x0:p.x-60,x1:W,y0:p.y-80,y1:p.y+80}:{x0:0,x1:p.x+60,y0:p.y-80,y1:p.y+80}});
  keep.push({x0:L.end.x-110,x1:L.end.x+110,y0:L.end.y-(L.endAbove?150:90),y1:L.end.y+(L.endAbove?40:90)},{x0:L.start.x-40,x1:L.start.x+60,y0:L.start.y-70,y1:L.start.y+30});
  function ok(x,y){if(samples.some(function(q){return Math.hypot(q.x-x,q.y-y)<38}))return false;return !keep.some(function(b){return x>b.x0&&x<b.x1&&y>b.y0&&y<b.y1})}
  var trees=[],want=V?Math.round(H/70):(L.stops.length>5?30:20),tries=0;
  while(trees.length<want&&tries++<900){
    var tx=14+R()*(W-28),ty=(V?L.groundY+30:L.groundY+16)+R()*(H-(V?L.groundY+30:L.groundY+16)-8);
    if(!ok(tx,ty)||!ok(tx,ty-34)||trees.some(function(t){return Math.hypot(t.x-tx,t.y-ty)<30}))continue;
    trees.push({x:tx,y:ty,s:.6+R()*.45+(ty/H)*.25,k:R()});
  }
  /* grass tufts + flowers: tiny, only kept off the trail */
  var tufts='',fl='',nt=Math.round(W*H/9000),cols=['#E4512F','#FFFFFF','#F7A88E','#FFC55E'];
  for(var g=0,tt=0;g<nt&&tt<nt*6;tt++){
    var gx=8+R()*(W-16),gy=L.groundY+40+R()*(H-L.groundY-50);
    if(samples.some(function(q){return Math.hypot(q.x-gx,q.y-gy)<24}))continue;g++;
    if(R()<.6)tufts+='<path d="M'+f(gx-6)+' '+f(gy)+'l2-8 2 8 2-10 2 10 2-7 2 7"/>';
    else fl+='<circle cx="'+f(gx)+'" cy="'+f(gy)+'" r="3.2" fill="'+cols[Math.floor(R()*cols.length)]+'"/>';
  }
  s+='<g class="jt-tufts">'+tufts+'</g><g class="jt-flowers">'+fl+'</g>';
  trees.sort(function(a,b){return a.y-b.y}).forEach(function(t){s+=t.k<.72?pine(t.x,t.y,t.s,t.k<.3):bush(t.x,t.y,t.s*.9)});
  /* trail: bed, untravelled dashes, travelled solid */
  var reach=L.reach;
  s+='<g class="jt-trail" mask="url(#jt-draw)">';
  s+='<path class="jt-bed-edge" d="'+L.fullD+'"/><path class="jt-bed" d="'+L.fullD+'"/>';
  if(reach<L.pc.length)s+='<path class="jt-dash" d="'+joined(L.pc,reach,L.pc.length)+'"/>';
  if(reach>0)s+='<path class="jt-walked-edge" d="'+joined(L.pc,0,reach)+'"/><path class="jt-walked" d="'+joined(L.pc,0,reach)+'"/>';
  s+='</g>';
  /* trailhead signpost */
  var a=L.start,sg=V?{x:a.x+52,y:a.y+10}:{x:a.x+4,y:a.y-26};
  s+='<g class="jt-sign" transform="translate('+f(sg.x)+' '+f(sg.y)+')"><rect class="jt-post" x="-3" y="-6" width="6" height="34" rx="2"/><path class="jt-board" d="M-26-26h44l9 10-9 10h-44z"/><text x="-3" y="-12" text-anchor="middle">'+esc(tr('Start'))+'</text></g>';
  /* end camp: tent + flag */
  var e2=L.end;
  s+='<g class="jt-camp'+(done?' is-done':'')+'" transform="translate('+f(e2.x)+' '+f(e2.y)+')'+(L.mirror?' scale(-1 1)':'')+'">'+
     '<path class="jt-ground" d="M-82 14h96"/>'+
     '<path class="jt-tent" d="M-74 14L-46-30L-18 14Z"/><path class="jt-tent-door" d="M-46-30L-53 14H-39Z"/>'+
     '<rect class="jt-post" x="-3" y="-66" width="6" height="80" rx="2"/>'+
     '<path class="jt-banner" d="'+(L.mirror?'M-3-64h-40l10 12-10 12h40z':'M3-64h40l-10 12 10 12h-40z')+'"/>'+
     '<circle class="jt-knob" cy="-68" r="4"/></g>';
  return s;
}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

/* ---------- progress ---------- */
function state(stops){
  var pr=load(),cur=-1;
  var st=stops.map(function(li){
    var ids=(li.dataset.ids||'').split(',').filter(Boolean);
    var done=0,touched=false;
    ids.forEach(function(id){var p=pr[id];if(p){if(p.mastered)done++;if(p.mastered||p.practised||p.best!=null||p.visited)touched=true}});
    var r=li.dataset.rid?pr[li.dataset.rid+'/review']:null;
    return {total:ids.length,done:done,touched:touched,all:ids.length>0&&done===ids.length,passed:!!(r&&(r.pct||0)>=PASS)};
  });
  for(var i=0;i<st.length;i++)if(!st[i].all){cur=i;break}
  return {units:st,cur:cur,any:st.some(function(u){return u.touched})};
}

/* ---------- render ---------- */
function render(root,force){
  var map=root.querySelector('.jt-map'),svg=root.querySelector('.jt-svg');
  var lis=[].slice.call(root.querySelectorAll('.jt-stop:not(.jt-end)')),end=root.querySelector('.jt-end');
  var here=root.querySelector('.jt-here');
  var W=Math.round(map.clientWidth);if(!W)return;
  var vertical=W<700;
  var S=state(lis),n=lis.length,courseDone=S.cur<0;
  var sig=W+'|'+JSON.stringify(S);if(!force&&root._sig===sig)return;root._sig=sig;
  var L=layout(n,W,vertical),V2=vertical;
  L.pc=pieces(L.pts);L.fullD=joined(L.pc,0,L.pc.length);
  /* travelled: up to the current stop (or all the way to camp) */
  var hereIdx=courseDone?n:S.cur;
  L.reach=S.any||courseDone?L.stopAt[hereIdx]:0;
  map.classList.toggle('is-v',vertical);map.classList.toggle('is-h',!vertical);
  map.style.height=L.H+'px';
  svg.setAttribute('viewBox','0 0 '+W+' '+L.H);svg.setAttribute('width',W);svg.setAttribute('height',L.H);
  svg.innerHTML=scene(L,hash(root.dataset.course||'mz'),courseDone);
  lis.forEach(function(li,i){
    var p=L.stops[i],u=S.units[i];
    li.style.left=f(p.x)+'px';li.style.top=f(p.y)+'px';
    li.dataset.side=p.side;
    if(!vertical)li.style.setProperty('--lw',Math.round(Math.min(168,L.gap-12))+'px');
    if(vertical)li.style.setProperty('--lw',Math.min(230,Math.round(p.side==='r'?W-p.x-64:p.x-64))+'px');
    /* tooltip placement */
    li.classList.toggle('tip-below',!vertical&&p.y<L.H*0.45);
    li.classList.toggle('tip-l',p.x<190);li.classList.toggle('tip-r',p.x>W-190);
    li.classList.toggle('is-done',u.all);li.classList.toggle('is-passed',u.passed);
    li.classList.toggle('is-current',i===S.cur);
    li.classList.toggle('is-locked',S.cur>=0&&i>S.cur&&!u.touched);
    li.classList.toggle('is-started',u.touched&&!u.all);
    var pct=u.total?Math.round(u.done/u.total*100):0;
    li.querySelector('.jt-ring').style.setProperty('--pct',pct);
    li.querySelector('.jt-done').textContent=u.done;
    li.querySelector('.jt-lc').textContent='⭐ '+u.done+' / '+u.total;
    var go=li.querySelector('.jt-go');
    go.textContent=u.all?tr('Revisit unit →'):u.touched?tr('Keep going →'):tr('Start unit →');
    var badge=li.querySelector('.jt-badge'),num=li.dataset.num,title=li.querySelector('.jt-lt').textContent;
    var bits=[tr('Unit')+' '+num+': '+title,u.done+' / '+u.total+' '+tr('lessons mastered')];
    if(u.passed)bits.push(tr('Review test passed'));
    if(i===S.cur)bits.push(tr('You are here'));
    badge.setAttribute('aria-label',bits.join('. ')+'.');
    if(i===S.cur)badge.setAttribute('aria-current','step');else badge.removeAttribute('aria-current');
  });
  end.style.left=f(L.end.x)+'px';end.style.top=f(L.end.y)+'px';
  end.classList.toggle('is-done',courseDone);end.style.setProperty('--lw',Math.round(vertical?160:Math.min(150,L.gap-26))+'px');end.classList.toggle('lab-above',!!L.endAbove);
  /* hiker */
  var hp=courseDone?(V2?{x:Math.min(L.end.x+92,W-82),y:L.end.y-72}:{x:L.end.x+(L.mirror?-84:-46),y:L.end.y-(L.mirror?24:34)}):L.stops[S.cur];
  here.hidden=false;here.style.left=f(Math.max(96,Math.min(W-96,hp.x)))+'px';here.style.top=f(hp.y)+'px';
  here.classList.toggle('at-camp',courseDone);
  here.querySelector('.jt-here-txt').textContent=courseDone?tr('Summit reached!'):tr('You are here');
  map.classList.add('is-ready');
  /* first view this session: the trail draws itself */
  var first=false;try{first=!sessionStorage.getItem(ANIM_KEY);sessionStorage.setItem(ANIM_KEY,'1')}catch(e){}
  if(first&&!reduce&&!root._animated){root._animated=true;map.classList.add('is-intro');setTimeout(function(){map.classList.remove('is-intro')},2600)}
}

function bind(root){
  root.querySelectorAll('.jt-stop:not(.jt-end)').forEach(function(li){
    li.addEventListener('keydown',function(e){if(e.key==='Escape'){li.classList.add('tip-off')}});
    li.addEventListener('focusout',function(){setTimeout(function(){if(!li.contains(document.activeElement))li.classList.remove('tip-off')},0)});
    li.addEventListener('mouseleave',function(){li.classList.remove('tip-off')});
  });
  var t;var ro=window.ResizeObserver?new ResizeObserver(function(){clearTimeout(t);t=setTimeout(function(){render(root)},60)}):null;
  if(ro)ro.observe(root.querySelector('.jt-map'));else window.addEventListener('resize',function(){clearTimeout(t);t=setTimeout(function(){render(root)},120)});
  window.addEventListener('storage',function(e){if(e.key===KEY)render(root)});
  window.addEventListener('pageshow',function(){render(root)});
  document.addEventListener('visibilitychange',function(){if(!document.hidden)render(root)});
  /* re-run when the site language changes so SVG text follows */
  document.addEventListener('sitelangchange',function(){render(root,true)});
}

function init(){
  var root=document.getElementById('journey');if(!root)return;
  render(root);bind(root);
  window.MZJourney={refresh:function(){render(root,true)}};
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
