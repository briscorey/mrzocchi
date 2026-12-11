/* s-particle-heater: heat or cool water and watch particles + a live heating curve (Grade 6 changes of state) */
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

window.MZX['s-particle-heater']=function(el,api){var T=api.T;
var K=kit(el,api,'s-particle-heater',{vb:'0 0 480 300',
lead:T('Turn the heater up or down. Watch the particles and the heating curve at the same time.'),
alt:T('A beaker of water particles beside a graph of temperature against energy added.'),
task:T('Heat the ice until it is all steam. Watch the thermometer while it melts and while it boils.'),
notice:T('The temperature stayed flat at 0 °C and at 100 °C. During a change of state the energy pulls particles apart instead of speeding them up. Boiling needed far more energy than melting.'),
css:'.mzx-s-particle-heater .ph-t{font-size:15px}.mzx-s-particle-heater .ph-s{font-size:16px;fill:#6E5A48}@media (max-width:560px){.mzx-s-particle-heater .ph-s{font-size:19px}}'});
var svg=K.svg,C=K.C;
// water: J per gram
var SEG=[84,334,418,2257,80],E=[0],i;for(i=0;i<5;i++)E.push(E[i]+SEG[i]);var EMAX=E[5];
function temp(e){if(e<E[1])return -40+e/2.1;if(e<E[2])return 0;if(e<E[3])return (e-E[2])/4.18;if(e<E[4])return 100;return 100+(e-E[4])/2}
function frac(e){var s=1,g=0;if(e>=E[2])s=0;else if(e>E[1])s=1-(e-E[1])/334;if(e>=E[4])g=1;else if(e>E[3])g=(e-E[3])/2257;return [s,1-s-g,g]}
function stateName(e){var t=e<E[1]?0:e<E[2]?1:e<E[3]?2:e<E[4]?3:4;return [T('Solid (ice)'),T('Melting'),T('Liquid (water)'),T('Boiling'),T('Gas (steam)')][t]}
var en=E[1]*0.25,minE=en,maxE=en,started=false;
// --- beaker
var bx1=22,bx2=196,by1=30,by2=232;
var plate=S('rect',{x:10,y:236,width:198,height:16,rx:6,fill:C.bronze,stroke:C.ink,'stroke-width':3},svg);
var flame=S('g',{},svg);
var fl=S('path',{d:'M-14 0C-16 -14 -4 -16 -6 -30C4 -20 16 -14 12 0Z',fill:C.orange,stroke:C.ink,'stroke-width':2.5},flame);
S('path',{d:'M-6 0C-7 -8 0 -10 -1 -16C4 -10 8 -6 6 0Z',fill:C.gold},flame);
var cold=S('g',{},svg);
for(i=0;i<3;i++){var g=S('g',{transform:'translate('+(69+i*40)+',272)'},cold);for(var a=0;a<3;a++)S('line',{x1:-8,y1:0,x2:8,y2:0,transform:'rotate('+a*60+')',stroke:C.blue,'stroke-width':3,'stroke-linecap':'round'},g)}
S('path',{d:'M'+bx1+' '+(by1-8)+'V'+by2+'H'+bx2+'V'+(by1-8),fill:'#EAF6FD',stroke:C.ink,'stroke-width':3.5,'stroke-linejoin':'round'},svg);
var liq=S('rect',{x:bx1+2,y:by2,width:bx2-bx1-4,height:0,fill:'#BFE4F7'},svg);
var pg=S('g',{},svg);
// particles
var N=28,P=[],cols=7,sp=23;
for(i=0;i<N;i++){var r=Math.floor(i/cols),c=i%cols,hx=bx1+(bx2-bx1)/2+(c-3)*sp+(r%2?5:-5),hy=by2-13-r*21;
P.push({hx:hx,hy:hy,x:hx,y:hy,vx:0,vy:0,ph:0,el:S('circle',{r:9,fill:C.sky,stroke:C.ink,'stroke-width':2.5},pg)})}
// --- graph
var gx=250,gy=22,gw=212,gh=214;
function X(e){return gx+e/EMAX*gw}function Y(t){return gy+gh-(t+40)/180*gh}
S('rect',{x:gx,y:gy,width:gw,height:gh,fill:'#FFFDF8',stroke:'none'},svg);
[0,100].forEach(function(t){S('line',{x1:gx,x2:gx+gw,y1:Y(t),y2:Y(t),stroke:'#E3D6C3','stroke-width':1.5,'stroke-dasharray':'4 4'},svg);S('text',{x:gx-6,y:Y(t)+5,'text-anchor':'end',class:'ph-s'},svg).textContent=t+'°'});
S('text',{x:gx-6,y:Y(-40)+5,'text-anchor':'end',class:'ph-s'},svg).textContent='−40°';
S('text',{x:gx-6,y:Y(140)+10,'text-anchor':'end',class:'ph-s'},svg).textContent='140°';
S('path',{d:'M'+gx+' '+gy+'V'+(gy+gh)+'H'+(gx+gw),fill:'none',stroke:C.ink,'stroke-width':3},svg);
S('text',{x:gx+gw/2,y:gy+gh+22,'text-anchor':'middle',class:'ph-s'},svg).textContent=T('Energy added →');

function cpath(a,b){var d='',n=60,k;for(k=0;k<=n;k++){var e=a+(b-a)*k/n;d+=(k?'L':'M')+X(e).toFixed(1)+' '+Y(temp(e)).toFixed(1)}return d}
S('path',{d:cpath(0,EMAX),fill:'none',stroke:'#D9C9B3','stroke-width':3,'stroke-dasharray':'3 5'},svg);
var trail=S('path',{fill:'none',stroke:C.orange,'stroke-width':5,'stroke-linecap':'round','stroke-linejoin':'round'},svg);
var mlab=S('text',{x:X(E[2])+4,y:Y(0)+20,class:'ph-s',opacity:0},svg);mlab.textContent=T('melting');
var blab=S('text',{x:X((E[3]+E[4])/2),y:Y(100)-8,'text-anchor':'middle',class:'ph-s',opacity:0},svg);blab.textContent=T('boiling');
var dot=S('circle',{r:8,fill:C.gold,stroke:C.ink,'stroke-width':3},svg);
// controls
var row=K.row(),pw=[-150,-60,-20,0,20,60,150],L=K.loop(step),heat;
var oT=K.out(T('Temperature')),oS=K.out(T('State')),oE=K.out(T('Energy added'));
function plab(v){var p=pw[v+3];return v<0?T('Cooling')+' '+p+' J/s':v>0?T('Heating')+' +'+p+' J/s':T('Off')}
if(!K.rm){heat=K.slider(row,{label:T('Heater (per gram of water)'),min:-3,max:3,val:0,fmt:plab,on:function(){started=true}});
var br=H('div',{class:'mzx-s-btns'},row);L.play();K.playBtn(br,L)}
else{var br2=H('div',{class:'mzx-s-btns'},row);
K.btn(br2,'− '+T('Remove energy'),function(){bump(-1)},'mzx-s-alt');K.btn(br2,'+ '+T('Add energy'),function(){bump(1)})}
function seg(e){for(var k=0;k<5;k++)if(e<E[k+1]||k===4)return k}
function bump(d){var k=seg(d>0?en+0.01:en-0.01);en=cl(en+d*SEG[k]/4,0,EMAX);en=Math.round(en*1000)/1000;started=true;place();draw()}
function step(dt){if(heat){var p=pw[heat.get()+3];en=cl(en+p*dt,0,EMAX)}move(dt);draw()}
function phases(){var f=frac(en),ns=Math.round(f[0]*N),ng=Math.round(f[2]*N);return [ns,N-ns-ng,ng]}
function liqTop(nl){return by2-Math.ceil(nl/7)*24-2}
function move(dt){var t=temp(en),tk=t+273,q=phases(),top=liqTop(q[1]),amp=1+2.4*(tk-233)/140,vl=22+cl(t,0,100)*0.5,vg=130*Math.sqrt(tk/373);
P.forEach(function(p,k){var ph=k<q[0]?0:k<q[0]+q[1]?1:2;p.ph=ph;
if(ph===0){p.x+=(p.hx-p.x)*Math.min(1,dt*5);p.y+=(p.hy-p.y)*Math.min(1,dt*5);p.dx=(Math.random()-.5)*2*amp;p.dy=(Math.random()-.5)*2*amp;return}
p.dx=p.dy=0;var want=ph===1?vl:vg,s=Math.hypot(p.vx,p.vy)||1;
if(s<1){var a=Math.random()*6.28;p.vx=Math.cos(a);p.vy=Math.sin(a);s=1}
var ns=s+(want-s)*Math.min(1,dt*3);p.vx*=ns/s;p.vy*=ns/s;
if(ph===1){var a2=(Math.random()-.5)*dt*8,c=Math.cos(a2),sn=Math.sin(a2),vx=p.vx;p.vx=vx*c-p.vy*sn;p.vy=vx*sn+p.vy*c;if(p.y<top+9)p.vy+=260*dt}
p.x+=p.vx*dt;p.y+=p.vy*dt;var y1=ph===1&&p.y>top+9?top+9:by1+9;
if(p.x<bx1+10){p.x=bx1+10;p.vx=Math.abs(p.vx)}if(p.x>bx2-10){p.x=bx2-10;p.vx=-Math.abs(p.vx)}
if(p.y>by2-10){p.y=by2-10;p.vy=-Math.abs(p.vy)}if(p.y<y1){p.y=y1;p.vy=Math.abs(p.vy)}});
for(var a=0;a<N;a++)for(var b=a+1;b<N;b++){var A=P[a],B=P[b];if(!A.ph&&!B.ph)continue;var dx=B.x-A.x,dy=B.y-A.y,d=Math.hypot(dx,dy);if(d>0&&d<18){var o=(18-d)/2,ux=dx/d,uy=dy/d,wa=A.ph?1:0,wb=B.ph?1:0,tw=wa+wb;A.x-=ux*o*2*wa/tw;A.y-=uy*o*2*wa/tw;B.x+=ux*o*2*wb/tw;B.y+=uy*o*2*wb/tw;
if(A.ph&&B.ph){var va=A.vx*ux+A.vy*uy,vb=B.vx*ux+B.vy*uy;if(va-vb>0){A.vx+=(vb-va)*ux;A.vy+=(vb-va)*uy;B.vx+=(va-vb)*ux;B.vy+=(va-vb)*uy}}}}}
function place(){var q=phases(),top=liqTop(q[1]),j=0;P.forEach(function(p,k){p.dx=p.dy=0;
if(k<q[0]){p.x=p.hx;p.y=p.hy}else if(k<q[0]+q[1]){var c=j%7,r=Math.floor(j/7);p.x=bx1+18+c*23+(r%2)*9+((k*37)%7)-3;p.y=by2-12-r*23-((k*13)%5);j++}
else{p.x=bx1+14+((k*53)%150);p.y=by1+14+((k*97)%Math.max(30,top-by1-30))}})}
function draw(){var t=temp(en),q=phases(),top=liqTop(q[1]),hot=heat?heat.get():0;
P.forEach(function(p){p.el.setAttribute('cx',(p.x+(p.dx||0)).toFixed(1));p.el.setAttribute('cy',(p.y+(p.dy||0)).toFixed(1));
p.el.setAttribute('fill',p.ph===2?C.peach:p.ph===1?C.sky:'#8FC9EA')});
var hl=q[1]?by2-top:0;liq.setAttribute('y',by2-hl);liq.setAttribute('height',hl);
flame.setAttribute('transform','translate(109,290) scale('+(hot>0?0.55+hot*0.2:0)+')');plate.setAttribute('fill',hot>0?['',C.peach,C.orange,C.red][hot]:hot<0?C.sky:C.bronze);flame.style.display=hot>0?'':'none';cold.style.display=hot<0?'':'none';
if(!started){minE=maxE=en}else{minE=Math.min(minE,en);maxE=Math.max(maxE,en)}
trail.setAttribute('d',maxE-minE>0.5?cpath(minE,maxE):'');
dot.setAttribute('cx',X(en));dot.setAttribute('cy',Y(t));
mlab.setAttribute('opacity',maxE>E[1]?1:0);blab.setAttribute('opacity',maxE>E[3]?1:0);
oT(nf(t,1)+' °C');oS(stateName(en));oE(nf(en)+' J/g');
if(en>=E[4]-0.01&&minE<E[1])K.win(T('All steam! You saw both flat parts of the curve.'))}
place();draw();

};})();
