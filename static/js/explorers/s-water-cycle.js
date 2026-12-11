/* s-water-cycle: trigger water-cycle processes and follow one droplet (Grade 6 water cycle) */
(function(){'use strict';window.MZX=window.MZX||{};
var NS='http://www.w3.org/2000/svg',D=document;
function S(t,a,p){var e=D.createElementNS(NS,t);if(a)for(var k in a)if(a[k]!=null)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
function H(t,a,p,x){var e=D.createElement(t);if(a)for(var k in a){var v=a[k];if(v==null)continue;if(k==='class')e.className=v;else e.setAttribute(k,v)}if(x!=null)e.textContent=x;if(p)p.appendChild(e);return e}
function css(id,s){if(D.getElementById(id))return;var st=D.createElement('style');st.id=id;st.textContent=s;D.head.appendChild(st)}
function cl(v,a,b){return v<a?a:v>b?b:v}
function nf(v,d){d=d||0;return Number(v).toLocaleString(undefined,{minimumFractionDigits:d,maximumFractionDigits:d})}
function spt(svg,e){var p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(svg.getScreenCTM().inverse())}
function drag(svg,t,fn){t.addEventListener('pointerdown',function(e){e.preventDefault();try{t.setPointerCapture(e.pointerId)}catch(x){}fn(spt(svg,e),0);function mv(v){fn(spt(svg,v),1)}function up(){t.removeEventListener('pointermove',mv);t.removeEventListener('pointerup',up);t.removeEventListener('pointercancel',up);fn(null,2)}t.addEventListener('pointermove',mv);t.addEventListener('pointerup',up);t.addEventListener('pointercancel',up)})}
var BASE='.mzx-s{font-family:var(--font-body,system-ui,sans-serif);line-height:1.4;color:#2A1A0D;font-size:1rem}'+
'.mzx-s *{box-sizing:border-box}'+
'.mzx-s-lead{margin:0 0 .65rem!important;font-size:.98rem;color:#4A3524}'+
'.mzx-s-stage{background:#fff;border:2.5px solid #2A1A0D;border-radius:14px;overflow:hidden;position:relative}'+
'.mzx-s svg{touch-action:pan-y;user-select:none;-webkit-user-select:none}'+
'.mzx-s svg text{font-family:var(--font-display,system-ui,sans-serif);font-weight:800;fill:#2A1A0D}'+
'.mzx-s .mzx-s-drag{touch-action:none;cursor:grab}'+
'.mzx-s-ctrls{display:flex;flex-direction:column;gap:.6rem;margin-top:.8rem}'+
'.mzx-s .mzx-row{gap:.6rem 1rem}'+
'.mzx-s .mzx-ctrl{min-width:140px;font-size:.88rem}'+
'.mzx-s-lab{display:flex;justify-content:space-between;gap:.4rem;font:700 .88rem var(--font-body,system-ui)}'+
'.mzx-s-v{font:800 .92rem var(--font-display,system-ui);color:#B35400;white-space:nowrap}'+
'.mzx-s input[type=range]{height:28px;margin:0;cursor:pointer}'+
'.mzx-s-outs{margin-top:.7rem;gap:.5rem!important}'+
'.mzx-s .mzx-out{display:flex;flex-direction:column;line-height:1.15;font-size:1.05rem;padding:.3rem .65rem;flex:1 1 auto;min-width:6.5rem;color:#2A1A0D}'+
'.mzx-s-ol{font:700 .68rem var(--font-body,system-ui);text-transform:uppercase;letter-spacing:.05em;color:#6E5A48}'+
'.mzx-s-segw{display:flex;flex-direction:column;gap:.25rem}'+
'.mzx-s-seg{display:flex;flex-wrap:wrap;gap:.35rem}'+
'.mzx-s-seg button{font:800 .86rem var(--font-body,system-ui);border:2px solid #2A1A0D;border-radius:10px;background:#fff;color:#2A1A0D;padding:.36rem .7rem;cursor:pointer;min-height:36px}'+

'.mzx-s-seg button[aria-checked=true]{background:#FFC55E;box-shadow:2px 2px 0 #2A1A0D}'+
'.mzx-s-btns{display:flex;flex-wrap:wrap;gap:.5rem}'+
'.mzx-s .mzx-btn{min-height:38px}'+
'.mzx-s .mzx-btn.mzx-s-alt{background:#fff}'+
'.mzx-s .mzx-btn:disabled{opacity:.45;cursor:not-allowed;box-shadow:none}'+
'.mzx-s button:focus-visible,.mzx-s input:focus-visible,.mzx-s select:focus-visible,.mzx-s summary:focus-visible,.mzx-s [tabindex]:focus-visible{outline:3px solid #2C6E91;outline-offset:2px}'+
'.mzx-s .mzx-task{margin-top:.8rem;font-size:.95rem}'+
'.mzx-s-tk{font-weight:800}'+
'.mzx-s .mzx-task.mzx-s-done{background:#B6CF4C}'+
'.mzx-s-notice{margin-top:.55rem;border:2px dashed #90610C;border-radius:12px;padding:.35rem .7rem;background:#FFFDF8}'+
'.mzx-s-notice summary{cursor:pointer;font-weight:800;color:#90610C}'+
'.mzx-s-notice p{margin:.35rem 0 .1rem!important;font-size:.93rem}'+
'.mzx-s select{font:700 .9rem var(--font-body,system-ui);border:2px solid #2A1A0D;border-radius:10px;padding:.3rem .5rem;background:#fff;color:#2A1A0D;min-height:36px}'+
'@media (max-width:480px){.mzx-s-seg button{font-size:.8rem;padding:.35rem .5rem}.mzx-s .mzx-out{min-width:calc(50% - .5rem)}.mzx-s .mzx-ctrl{min-width:100%}}';
function kit(el,api,name,o){
var T=api.T;css('mzx-s-base',BASE);if(o.css)css('mzx-css-'+name,o.css);
var R=H('div',{class:'mzx-s mzx-'+name},el);
if(o.lead)H('p',{class:'mzx-s-lead'},R,o.lead);
var stage=H('div',{class:'mzx-s-stage'},R);
var svg=o.vb?S('svg',{viewBox:o.vb,role:'img','aria-label':o.alt||o.lead||''},stage):null;
var ctr=H('div',{class:'mzx-s-ctrls'},R);
var outs=H('div',{class:'mzx-row mzx-s-outs','aria-live':'polite'},R);
var task=H('div',{class:'mzx-task'},R);H('span',{class:'mzx-s-tk'},task,'🎯 '+T('Try this:'));task.appendChild(D.createTextNode(' '+o.task));var ok=H('span',{role:'status'},task);
var det=H('details',{class:'mzx-s-notice'},R);H('summary',null,det,'💡 '+T('What did you notice?'));H('p',null,det,o.notice);
var solved=false,K;
K={T:T,R:R,stage:stage,svg:svg,ctr:ctr,outs:outs,task:task,rm:api.reduced(),C:api.colors,
win:function(m){if(solved)return;solved=true;task.classList.add('mzx-s-done');ok.textContent=' ✅ '+m;api.done(el,m)},
solved:function(){return solved},
row:function(p){return H('div',{class:'mzx-row'},p||ctr)},
slider:function(p,s){var w=H('label',{class:'mzx-ctrl'},p),top=H('span',{class:'mzx-s-lab'},w);H('span',null,top,s.label);var v=H('b',{class:'mzx-s-v'},top);
var i=H('input',{type:'range',min:s.min,max:s.max,step:s.step||1,value:s.val},w);
function up(){var t=s.fmt?s.fmt(+i.value):i.value;v.textContent=t;i.setAttribute('aria-valuetext',t)}
i.addEventListener('input',function(){up();s.on&&s.on(+i.value)});up();
return {el:i,get:function(){return +i.value},set:function(x){i.value=x;up()},up:up}},
out:function(label,p){var b=H('div',{class:'mzx-out'},p||outs);H('span',{class:'mzx-s-ol'},b,label);var v=H('span',null,b);return function(t){if(v.textContent!==t)v.textContent=t}},
btn:function(p,label,fn,cls){var b=H('button',{type:'button',class:'mzx-btn '+(cls||'')},p,label);b.addEventListener('click',fn);return b},
seg:function(p,label,opts,val,on){var w=H('div',{class:'mzx-s-segw'},p);if(label)H('span',{class:'mzx-s-lab'},w,label);var g=H('div',{class:'mzx-s-seg',role:'radiogroup','aria-label':label||''},w),bs=[];
function set(v){bs.forEach(function(b){var c=b.dataset.v===String(v);b.setAttribute('aria-checked',c);b.tabIndex=c?0:-1})}
opts.forEach(function(op,i){var b=H('button',{type:'button',role:'radio'},g,op[1]);b.dataset.v=op[0];bs.push(b);b.addEventListener('click',function(){set(op[0]);on(op[0])});
b.addEventListener('keydown',function(e){var d=(e.key==='ArrowRight'||e.key==='ArrowDown')?1:(e.key==='ArrowLeft'||e.key==='ArrowUp')?-1:0;if(!d)return;e.preventDefault();var n=bs[(i+d+bs.length)%bs.length];n.focus();n.click()})});
set(val);return {set:set,el:g}},
loop:function(fn){var on=false,last=0,vis=true,rq=0;
function f(t){rq=0;if(!on||!vis)return;var dt=last?Math.min(.05,(t-last)/1000):0;last=t;fn(dt);if(on)rq=requestAnimationFrame(f)}
if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis&&on&&!rq){last=0;rq=requestAnimationFrame(f)}}).observe(R);
var O={cb:[],play:function(){if(on)return;on=true;last=0;if(!rq)rq=requestAnimationFrame(f);O.cb.forEach(function(c){c()})},pause:function(){on=false;O.cb.forEach(function(c){c()})},on:function(){return on}};return O},
playBtn:function(p,L,cb){var b=K.btn(p,'',function(){L.on()?L.pause():L.play();lab();cb&&cb()});function lab(){var o=L.on();b.textContent=o?'❚❚ '+T('Pause'):'▶ '+T('Play');b.setAttribute('aria-pressed',o)}lab();b.sync=lab;if(L.cb)L.cb.push(lab);return b}
};return K}

window.MZX['s-water-cycle']=function(el,api){var T=api.T;
var K=kit(el,api,'s-water-cycle',{vb:'0 0 480 300',
lead:T('Press a process to move water. Each one is powered by the Sun ☀️ or by gravity ⬇️. Follow Drip, the droplet with a face.'),
alt:T('A landscape with the sea, a mountain, a tree, a cloud and groundwater. Water moves between them.'),
task:T('Take Drip on a full trip: from the ocean, up into a cloud, down onto the land, and back to the ocean.'),
notice:T('The Sun powered the steps that lifted water up (evaporation and transpiration). Gravity powered the steps that brought it down (precipitation, runoff and groundwater flow). The total amount of water never changed — it just moved between stores.'),
css:'.mzx-s-water-cycle .wc-l{font-size:17px}.mzx-s-water-cycle .wc-n{font-size:15px;fill:#fff}.mzx-s-water-cycle .wc-b{display:flex;flex-wrap:wrap;gap:.45rem}.mzx-s-water-cycle .wc-b .mzx-btn{font-size:.86rem;padding:.35rem .65rem}@media (max-width:560px){.mzx-s-water-cycle .wc-l{font-size:19px}}'});
var svg=K.svg,C=K.C,i,ink=C.ink;
var sky=S('linearGradient',{id:'wcs'+Math.random().toString(36).slice(2),x1:0,y1:0,x2:0,y2:1},svg);S('stop',{offset:0,'stop-color':'#CDEBFA'},sky);S('stop',{offset:1,'stop-color':'#FFF7EA'},sky);
S('rect',{width:480,height:300,fill:'url(#'+sky.id+')'},svg);
var sun=S('g',{transform:'translate(52,48)'},svg);for(i=0;i<8;i++)S('line',{x1:0,y1:-34,x2:0,y2:-44,transform:'rotate('+i*45+')',stroke:ink,'stroke-width':3,'stroke-linecap':'round'},sun);
S('circle',{r:26,fill:C.gold,stroke:ink,'stroke-width':3},sun);
// ground + groundwater
S('path',{d:'M180 228C210 220 240 212 270 196L330 150L372 92L392 78L412 96L440 140L480 162V300H180Z',fill:C.bamboo,stroke:ink,'stroke-width':3,'stroke-linejoin':'round'},svg);
S('path',{d:'M372 92L392 78L412 96L404 104L394 96L384 106Z',fill:'#fff',stroke:ink,'stroke-width':2.5,'stroke-linejoin':'round'},svg);
S('path',{d:'M180 262C260 254 380 252 480 250V300H180Z',fill:'#8E6A45',stroke:ink,'stroke-width':2.5},svg);
var gw=S('g',{},svg);
S('path',{d:'M0 222C40 216 80 228 120 222S170 216 190 224L200 300H0Z',fill:C.blue,stroke:ink,'stroke-width':3},svg);
S('path',{d:'M20 238q10 -6 20 0M80 250q10 -6 20 0M130 236q10 -6 20 0',fill:'none',stroke:'#9FD6F2','stroke-width':3,'stroke-linecap':'round'},svg);
S('path',{d:'M396 108C380 140 360 150 330 176S250 214 196 226',fill:'none',stroke:C.sky,'stroke-width':6,'stroke-linecap':'round'},svg);
var tree=S('g',{transform:'translate(262,190)'},svg);S('rect',{x:-5,y:-6,width:10,height:24,fill:C.bronze,stroke:ink,'stroke-width':2.5},tree);S('circle',{cy:-22,r:20,fill:C.jade,stroke:ink,'stroke-width':3},tree);
var cloud=S('g',{transform:'translate(300,58)'},svg);
S('path',{d:'M-48 14C-62 14 -62 -6 -46 -6C-46 -24 -20 -28 -12 -14C-4 -32 26 -30 28 -10C46 -12 50 14 34 14Z',fill:'#fff',stroke:ink,'stroke-width':3,'stroke-linejoin':'round'},cloud);
var rain=S('g',{opacity:0},svg);for(i=0;i<6;i++)S('line',{x1:290+i*14,y1:84,x2:284+i*14,y2:100,stroke:C.blue,'stroke-width':3,'stroke-linecap':'round'},rain);
var vap=S('g',{},svg);
// stores
var ST={ocean:{x:70,y:262,n:7,name:T('Ocean')},air:{x:150,y:140,n:1,name:T('Water vapour')},cloud:{x:300,y:58,n:1,name:T('Cloud')},land:{x:350,y:200,n:1,name:T('Land')},ground:{x:330,y:282,n:2,name:T('Groundwater')}};
function badge(k,lx,ly,anchor){var s=ST[k],g=S('g',{},svg);s.lab=S('text',{x:lx,y:ly,'text-anchor':anchor||'middle',class:'wc-l'},g);
var c=S('g',{transform:'translate('+(lx+(anchor==='start'?-14:anchor==='end'?14:0))+','+(ly-24)+')'},g);s.c=S('circle',{r:12,fill:C.blue,stroke:ink,'stroke-width':2.5},c);s.t=S('text',{y:5,'text-anchor':'middle',class:'wc-n'},c);s.lab.textContent=s.name}
badge('ocean',60,292);badge('air',150,170);badge('cloud',372,66,'start');badge('land',420,236);badge('ground',300,293,'end');
ST.ground.lab.setAttribute('style','fill:#fff');ST.ocean.lab.setAttribute('style','fill:#fff');
// Drip
var drip=S('g',{},svg),dp=S('g',{},drip);S('path',{d:'M0 -14C6 -4 10 2 10 6A10 10 0 0 1 -10 6C-10 2 -6 -4 0 -14Z',fill:C.sky,stroke:ink,'stroke-width':2.5},dp);
S('circle',{cx:-3.5,cy:4,r:1.8,fill:ink},dp);S('circle',{cx:3.5,cy:4,r:1.8,fill:ink},dp);S('path',{d:'M-3 8q3 3 6 0',fill:'none',stroke:ink,'stroke-width':1.5,'stroke-linecap':'round'},dp);
var flyer=S('g',{opacity:0},svg);S('circle',{r:8,fill:C.sky,stroke:ink,'stroke-width':2.5},flyer);
var at='ocean',seen={},busy=false,lastE='';
var DP={ocean:[120,246],air:[110,128],cloud:[318,56],land:[360,180],ground:[380,276]};
function place(){drip.setAttribute('transform','translate('+DP[at][0]+','+DP[at][1]+')')}
var P=[['evap',T('Evaporation'),'ocean','air','sun'],['trans',T('Transpiration'),'ground','air','sun'],['cond',T('Condensation'),'air','cloud','cool'],['prec',T('Precipitation'),'cloud','land','grav'],['run',T('Runoff'),'land','ocean','grav'],['inf',T('Infiltration'),'land','ground','grav'],['gflow',T('Groundwater flow'),'ground','ocean','grav']];
var ICON={sun:'☀️',cool:'❄️',grav:'⬇️'},PW={sun:T('the Sun'),cool:T('cooling (air rises and cools)'),grav:T('gravity')};
var box=H('div',{class:'wc-b'},K.ctr),BT={};
P.forEach(function(p){BT[p[0]]=K.btn(box,ICON[p[4]]+' '+p[1],function(){go(p)},p[4]==='grav'?'mzx-s-alt':'')});
var oD=K.out(T('Drip is in')),oP=K.out(T('Powered by')),oT=K.out(T('Total water'));
function via(p){if(p[0]==='trans')return [[262,170],[200,110]];if(p[0]==='run')return [[330,176],[230,214]];if(p[0]==='gflow')return [[300,282],[200,276]];if(p[0]==='inf')return [[360,236],[370,262]];return null}
function go(p){if(busy||!ST[p[2]].n)return;var mine=at===p[2];ST[p[2]].n--;lastE=p[4];oP(ICON[p[4]]+' '+PW[p[4]]);
if(p[0]==='prec'){rain.setAttribute('opacity',1);setTimeout(function(){rain.setAttribute('opacity',0)},900)}
var a=mine?DP[p[2]]:[ST[p[2]].x,ST[p[2]].y],b=mine?DP[p[3]]:[ST[p[3]].x,ST[p[3]].y],pts=[a].concat(via(p)||[[(a[0]+b[0])/2,Math.min(a[1],b[1])-30]]).concat([b]);
function fin(){ST[p[3]].n++;if(mine){at=p[3];seen[at]=1;place()}flyer.setAttribute('opacity',0);busy=false;draw();
if(at==='ocean'&&seen.cloud&&(seen.land||seen.ground)){K.win(T('Drip made it all the way round!'))}if(at==='ocean'&&mine)seen={}}
if(K.rm){fin();return}
busy=true;draw();var t0=performance.now(),mover=mine?drip:flyer;if(!mine)flyer.setAttribute('opacity',1);
(function an(now){var f=cl((now-t0)/900,0,1),n=pts.length-1,k=Math.min(n-1,Math.floor(f*n)),u=f*n-k,x=pts[k][0]+(pts[k+1][0]-pts[k][0])*u,y=pts[k][1]+(pts[k+1][1]-pts[k][1])*u;
mover.setAttribute('transform','translate('+x+','+y+')');if(f<1)requestAnimationFrame(an);else fin()})(t0)}
function draw(){Object.keys(ST).forEach(function(k){var s=ST[k];s.t.textContent=s.n});
while(vap.firstChild)vap.removeChild(vap.firstChild);for(i=0;i<ST.air.n;i++){var x=128+(i%5)*22,y=112-Math.floor(i/5)*22;S('path',{d:'M'+x+' '+(y+8)+'q5 -6 0 -12q-5 -6 0 -12',fill:'none',stroke:'#fff','stroke-width':3.5,'stroke-linecap':'round'},vap);S('path',{d:'M'+x+' '+(y+8)+'q5 -6 0 -12q-5 -6 0 -12',fill:'none',stroke:C.blue,'stroke-width':1.5,'stroke-linecap':'round','stroke-dasharray':'2 3'},vap)}
cloud.setAttribute('transform','translate(300,58) scale('+(0.75+Math.min(ST.cloud.n,6)*0.08)+')');
while(gw.firstChild)gw.removeChild(gw.firstChild);for(i=0;i<Math.min(ST.ground.n,10);i++)S('circle',{cx:220+i*24,cy:276+(i%2)*8,r:4,fill:C.sky,stroke:ink,'stroke-width':1.5},gw);
P.forEach(function(p){BT[p[0]].disabled=busy||!ST[p[2]].n});
oD(ST[at].name);oT('12 '+T('drops (never changes)'));sun.setAttribute('opacity',1)}
oP('—');place();draw();

};})();
