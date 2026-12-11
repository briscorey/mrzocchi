/* Mr Zocchi — sticker art + "New sticker!" toast.
   1) window.MZStick: draws die-cut lesson stickers (star, circle, hexagon, shield) as inline SVG.
      Used by the sticker book (stickers.js) and by the toast below.
   2) On lesson pages: listens for the 'mz:check' event from courses.js and, the first time a lesson
      is mastered, peels a new sticker onto the screen (and says so when a whole unit is complete). */
(function(){
'use strict';
function tr(s){return (window.T&&typeof T==='function')?T(s):s}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

var COLORS={mint:'#19A887',coral:'#E4512F',grape:'#2C6E91',sky:'#55B6E8',sun:'#FFC55E',tangerine:'#ED7100',lime:'#B6CF4C',pink:'#F7A88E'};
var CYCLE=['sky','sun','mint','coral','grape','tangerine','lime','pink'];
var SHAPES=['star','circle','hexagon','shield'];
var INK='#2A1A0D';
function hash(s){var h=2166136261;s=String(s);for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function pt(x,y){return {x:x,y:y}}
function lerp(a,b,t){return pt(a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t)}
function f(n){return Math.round(n*100)/100}
function poly(ps){return 'M'+ps.map(function(p){return f(p.x)+' '+f(p.y)}).join('L')+'Z'}
function polar(r,deg){var a=deg*Math.PI/180;return pt(50+r*Math.cos(a),50+r*Math.sin(a))}

/* each shape: outline path, a peel corner (p1,p2 on the edge, a = the tip that folds back), and where the text sits */
var GEO={};
(function(){
  var star=[],i;for(i=0;i<10;i++)star.push(polar(i%2?25:47,-90+i*36));
  var sa=star[4];GEO.star={d:poly(star),peel:{a:sa,p1:lerp(sa,star[3],.42),p2:lerp(sa,star[5],.42)},emoji:45,num:64,ns:14,es:19,round:true};
  GEO.circle={d:'M50 8a42 42 0 1 1 0 84a42 42 0 1 1 0-84Z',circle:true,emoji:43,num:71,ns:17,es:26};
  var hx=[];for(i=0;i<6;i++)hx.push(polar(44,-90+i*60));
  GEO.hexagon={d:poly(hx),peel:{a:hx[1],p1:lerp(hx[1],hx[0],.3),p2:lerp(hx[1],hx[2],.3)},emoji:44,num:70,ns:17,es:26,round:true};
  GEO.shield={d:'M50 6L87 18V47C87 71 70 87 50 95C30 87 13 71 13 47V18Z',peel:{a:pt(87,18),p1:pt(76.6,14.6),p2:pt(87,27.5)},emoji:42,num:68,ns:17,es:25,round:true};
  /* circle peel: chord 31 units out at 45° */
  var c=pt(50,50),r=42,d=31,h=Math.sqrt(r*r-d*d),n=pt(Math.SQRT1_2,Math.SQRT1_2),t=pt(-Math.SQRT1_2,Math.SQRT1_2);
  GEO.circle.peel={a:pt(c.x+r*n.x,c.y+r*n.y),p1:pt(c.x+d*n.x+h*t.x,c.y+d*n.y+h*t.y),p2:pt(c.x+d*n.x-h*t.x,c.y+d*n.y-h*t.y),r:r};
})();
function reflect(p,a,b){var dx=b.x-a.x,dy=b.y-a.y,L=dx*dx+dy*dy,u=((p.x-a.x)*dx+(p.y-a.y)*dy)/L,q=pt(a.x+u*dx,a.y+u*dy);return pt(2*q.x-p.x,2*q.y-p.y)}

var uid=0;
/* opts: {id, num:'3.2', emoji, color:'sky'|hex, shape?, locked?, peel?:true, size?, title?} */
function svg(o){
  o=o||{};var id='mzs'+(++uid);
  var shape=o.shape||SHAPES[hash(o.id||o.num)%SHAPES.length],g=GEO[shape];
  var col=COLORS[o.color]||o.color||COLORS.sun;
  var num=esc(o.num||''),emo=esc(o.emoji||'⭐');
  var label=o.title?'<title>'+esc(o.title)+'</title>':'';
  var vb='-12 -10 124 124';
  if(o.locked){
    return '<svg class="mzs mzs-locked" viewBox="'+vb+'" aria-hidden="true" focusable="false">'+label+
      '<path d="'+g.d+'" fill="var(--sk-ghost,rgba(42,26,13,.04))" stroke="var(--sk-dash,#A8927A)" stroke-width="3" stroke-dasharray="7 6" stroke-linejoin="round"/>'+
      '<text x="50" y="'+(g.num-6)+'" text-anchor="middle" font-family="var(--font-display)" font-weight="800" font-size="'+(g.ns+2)+'" fill="var(--sk-dash,#A8927A)">'+num+'</text></svg>';
  }
  var P=g.peel,peel=o.peel!==false&&P;
  var mask='',flap='',clip='';
  if(peel){
    var mx=(P.p1.x+P.p2.x)/2,my=(P.p1.y+P.p2.y)/2,nx=P.a.x-mx,ny=P.a.y-my,nl=Math.sqrt(nx*nx+ny*ny);nx/=nl;ny/=nl;
    var far=pt(nx*80,ny*80);
    mask='<mask id="'+id+'m" maskUnits="userSpaceOnUse" x="-20" y="-20" width="140" height="140"><rect x="-20" y="-20" width="140" height="140" fill="#fff"/><path d="'+poly([P.p1,P.p2,pt(P.p2.x+far.x,P.p2.y+far.y),pt(P.p1.x+far.x,P.p1.y+far.y)])+'" fill="#000"/></mask>';
    clip=' mask="url(#'+id+'m)"';
    var fd;
    if(g.circle){fd='M'+f(P.p1.x)+' '+f(P.p1.y)+'A'+P.r+' '+P.r+' 0 0 1 '+f(P.p2.x)+' '+f(P.p2.y)+'Z'}
    else{var a2=reflect(P.a,P.p1,P.p2);fd=poly([P.p1,P.p2,a2])}
    flap='<g class="mzs-flap" style="transform-origin:'+f(mx)+'px '+f(my)+'px"><path d="'+fd+'" transform="translate('+f(nx*1.2)+' '+f(ny*1.2)+')" fill="'+INK+'" opacity=".25"/><path d="'+fd+'" fill="url(#'+id+'f)" stroke="'+INK+'" stroke-width="2.4" stroke-linejoin="round"/></g>';
  }
  var lj=' stroke-linejoin="round"';
  return '<svg class="mzs mzs-'+shape+'" viewBox="'+vb+'" aria-hidden="true" focusable="false">'+label+
    '<defs>'+mask+'<linearGradient id="'+id+'f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".55" stop-color="#F2E9DC"/><stop offset="1" stop-color="#D9CBB6"/></linearGradient>'+
    '<linearGradient id="'+id+'g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient>'+
    '<clipPath id="'+id+'c"><path d="'+g.d+'"/></clipPath></defs>'+
    '<g'+clip+'>'+
      '<path d="'+g.d+'" transform="translate(5 5)" fill="'+INK+'" stroke="'+INK+'" stroke-width="14"'+lj+'/>'+
      '<path d="'+g.d+'" fill="#fff" stroke="'+INK+'" stroke-width="15"'+lj+'/>'+
      '<path d="'+g.d+'" fill="#fff" stroke="#fff" stroke-width="9"'+lj+'/>'+
      '<path d="'+g.d+'" fill="'+col+'" stroke="'+INK+'" stroke-width="2.5"'+lj+'/>'+
      '<g clip-path="url(#'+id+'c)"><rect x="0" y="0" width="100" height="58" fill="url(#'+id+'g)"/>'+
        '<path d="M-10 30 Q 50 10 110 34" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="5"/></g>'+
      '<text x="50" y="'+g.emoji+'" text-anchor="middle" dominant-baseline="middle" font-size="'+g.es+'">'+emo+'</text>'+
      '<text x="50" y="'+g.num+'" text-anchor="middle" dominant-baseline="middle" font-family="var(--font-display),system-ui,sans-serif" font-weight="800" font-size="'+g.ns+'" fill="'+INK+'" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">'+num+'</text>'+
    '</g>'+flap+'</svg>';
}
function color(name,unitNum){return name&&COLORS[name]?name:CYCLE[((unitNum||1)-1)%CYCLE.length]}
window.MZStick={svg:svg,hash:hash,COLORS:COLORS,color:color,SHAPES:SHAPES};

/* ---------------- toast (lesson pages) ---------------- */
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var region=null;
function ensureRegion(){
  if(region)return region;
  region=document.createElement('div');region.className='mzt-region';region.setAttribute('aria-live','polite');region.setAttribute('role','status');
  document.body.appendChild(region);return region;
}
function lessonInfo(id){
  var page=document.querySelector('.cx-page')||document.body,uc=(page.className.match(/\bu-([a-z]+)/)||[])[1];
  var h1=document.querySelector('.cx-h1'),badge=document.querySelector('.cx-badge-l');
  var parts=String(id).match(/u(\d+)\/l(\d+)/)||[];
  return {id:id,title:h1?h1.textContent.trim():'',num:badge?badge.textContent.trim():(parts[1]?parts[1]+'.'+parts[2]:''),color:color(uc,+parts[1])};
}
function show(info,unitDone){
  var r=ensureRegion();
  var t=document.createElement('div');t.className='mzt'+(reduce?' mzt-still':'');t.setAttribute('role','group');t.setAttribute('aria-label',tr('New sticker!'));
  t.innerHTML='<div class="mzt-backing" aria-hidden="true"><div class="mzt-sticker">'+svg({id:info.id,num:info.num,emoji:info.emoji||'⭐',color:info.color})+'</div><span class="mzt-gloss"></span></div>'+
    '<div class="mzt-body"><p class="mzt-kick">'+(unitDone?'🏅 '+esc(tr('Unit badge unlocked!')):'✨ '+esc(tr('New sticker!')))+'</p>'+
    '<p class="mzt-title"><b>'+esc(tr('Lesson'))+' '+esc(info.num)+'</b> · '+esc(info.title)+'</p>'+
    (unitDone?'<p class="mzt-sub">'+esc(tr('Every lesson in this unit is mastered. Your shiny badge is waiting.'))+'</p>':'<p class="mzt-sub">'+esc(tr('Lesson mastered. It is now in your sticker book.'))+'</p>')+
    '<a class="mzt-go" href="/stickers/#'+encodeURIComponent(info.id)+'">'+esc(tr('Open my sticker book →'))+'</a></div>'+
    '<button type="button" class="mzt-x" aria-label="'+esc(tr('Close'))+'">×</button>';
  r.appendChild(t);
  var timer,gone=false;
  function close(){if(gone)return;gone=true;clearTimeout(timer);t.classList.add('mzt-out');setTimeout(function(){t.remove()},reduce?10:420)}
  function arm(){clearTimeout(timer);timer=setTimeout(close,9000)}
  t.querySelector('.mzt-x').onclick=close;
  t.addEventListener('mouseenter',function(){clearTimeout(timer)});t.addEventListener('mouseleave',arm);
  t.addEventListener('focusin',function(){clearTimeout(timer)});t.addEventListener('focusout',arm);
  t.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
  requestAnimationFrame(function(){t.classList.add('mzt-in')});
  arm();
  return t;
}
function unitComplete(id,cb){
  var rid=String(id).replace(/\/l\d+$/,'');
  fetch('/courses-map.json').then(function(r){return r.json()}).then(function(map){
    var prog={};try{prog=JSON.parse(localStorage.getItem('mz-progress-v1'))||{}}catch(e){}
    var unit=null,emoji='';map.forEach(function(c){c.units.forEach(function(u){if(u.rid===rid){unit=u;emoji=u.emoji}})});
    cb(!!unit&&unit.lessons.every(function(l){return l.id===id||(prog[l.id]&&prog[l.id].mastered)}),emoji);
  }).catch(function(){cb(false,'')});
}
document.addEventListener('mz:check',function(e){
  var d=e.detail||{};if(!d.firstMastery||!d.id)return;
  var info=lessonInfo(d.id);
  unitComplete(d.id,function(done,emoji){info.emoji=emoji||'⭐';show(info,done)});
});
window.MZStick.toast=show;
})();
