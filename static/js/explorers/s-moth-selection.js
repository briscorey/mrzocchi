/* s-moth-selection: peppered moths on clean or sooty bark; you are the bird (Grade 8 natural selection) */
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

window.MZX['s-moth-selection']=function(el,api){var T=api.T;
var K=kit(el,api,'s-moth-selection',{vb:'0 0 480 320',
lead:T('You are a hungry bird. Tap the moths you can spot. The survivors have babies that look like them. Change the bark with pollution.'),
alt:T('Light and dark moths resting on tree bark, with a graph of the share of dark moths over generations.'),
task:T('Make the bark sooty and run generations until more than 80% of the moths are dark.'),
notice:T('No moth changed colour during its life. Birds caught the moths that stood out, so the survivors passed on their colour and it became more common each generation. The population changed, not the individuals. When the air was clean again, the light moths came back.'),
css:'.mzx-s-moth-selection .mo-s{font-size:13px;fill:#6E5A48}.mzx-s-moth-selection .mo-m{cursor:crosshair}@media (max-width:560px){.mzx-s-moth-selection .mo-s{font-size:16px}}'});
var svg=K.svg,C=K.C,ink=C.ink,i,N=20,EAT=10;
var st={pol:0,gen:1,caught:0},moths=[],hist=[],seed=7;
function rnd(){seed=(seed*16807)%2147483647;return (seed-1)/2147483646}
function mix(a,b,f){var p=function(h,k){return parseInt(h.substr(1+2*k,2),16)};return 'rgb('+[0,1,2].map(function(k){return Math.round(p(a,k)+(p(b,k)-p(a,k))*f)}).join(',')+')'}
var bark=S('rect',{width:480,height:232},svg),gT=S('g',{},svg),tex=[];
for(i=0;i<46;i++){var e=S('ellipse',{cx:(i*83)%480,cy:(i*47)%232,rx:10+(i*7)%22,ry:5+(i*5)%9,transform:'rotate('+((i*37)%180)+' '+((i*83)%480)+' '+((i*47)%232)+')'},gT);tex.push([e,i%3])}
var cracks=[];for(i=0;i<9;i++)cracks.push(S('path',{d:'M'+(i*55+10)+' 0q'+(8-i%3*6)+' 60 -4 120t6 112',fill:'none','stroke-width':3},gT));
var gM=S('g',{},svg),gFx=S('g',{},svg);
S('rect',{y:232,width:480,height:88,fill:'#FFFDF8'},svg);S('line',{x1:0,x2:480,y1:232,y2:232,stroke:ink,'stroke-width':3},svg);
var gx=56,gy=244,gw=408,gh=52;S('path',{d:'M'+gx+' '+gy+'V'+(gy+gh)+'H'+(gx+gw),fill:'none',stroke:ink,'stroke-width':2},svg);
[0,50,100].forEach(function(v){S('text',{x:gx-5,y:gy+gh-v/100*gh+4,'text-anchor':'end',class:'mo-s'},svg).textContent=v+'%'});
S('text',{x:gx+gw,y:gy+gh+17,'text-anchor':'end',class:'mo-s'},svg).textContent=T('generations →');S('text',{x:gx+6,y:gy+gh+17,class:'mo-s'},svg).textContent=T('% dark moths');
var line=S('polyline',{fill:'none',stroke:ink,'stroke-width':3,'stroke-linejoin':'round'},svg),gD=S('g',{},svg);
function barkCols(){var f=st.pol/100;return [mix('#D8D2BF','#3A332D',f),mix('#EEEADC','#2C2621',f),mix('#A8A08E','#4A423A',f),mix('#8E8574','#1E1A16',f)]}
function lum(c){var m=c.match(/\d+/g);return (0.3*m[0]+0.59*m[1]+0.11*m[2])/255}
function paintBark(){var c=barkCols();bark.setAttribute('fill',c[0]);tex.forEach(function(t){t[0].setAttribute('fill',t[1]?c[1]:c[2]);t[0].setAttribute('opacity',.85)});cracks.forEach(function(p){p.setAttribute('stroke',c[3])})}
function mothCol(d){return d?'#2B2622':'#E7E2D2'}
function place(list){var pts=[];list.forEach(function(m){var x,y,ok,tries=0;do{x=24+rnd()*432;y=20+rnd()*192;ok=pts.every(function(p){return Math.hypot(p[0]-x,p[1]-y)>38});tries++}while(!ok&&tries<60);pts.push([x,y]);m.x=x;m.y=y;m.r=rnd()*360})}
function drawM(){while(gM.firstChild)gM.removeChild(gM.firstChild);moths.forEach(function(m){if(m.eaten)return;var g=S('g',{class:'mo-m',transform:'translate('+m.x.toFixed(1)+','+m.y.toFixed(1)+') rotate('+m.r.toFixed(0)+')'},gM),c=mothCol(m.d);
S('circle',{r:18,fill:'transparent'},g);S('path',{d:'M0 -2C-6 -10 -18 -8 -17 2C-16 9 -6 8 0 3C6 8 16 9 17 2C18 -8 6 -10 0 -2Z',fill:c,stroke:'rgba(40,32,26,.45)','stroke-width':1},g);
if(!m.d){S('circle',{cx:-9,cy:0,r:1.4,fill:'#4A4038'},g);S('circle',{cx:8,cy:-2,r:1.2,fill:'#4A4038'},g);S('circle',{cx:11,cy:3,r:1,fill:'#4A4038'},g);S('circle',{cx:-12,cy:4,r:1,fill:'#4A4038'},g)}
S('ellipse',{rx:2.2,ry:7,cy:1,fill:m.d?'#1C1815':'#BDB5A2'},g);g.addEventListener('pointerdown',function(e){e.preventDefault();eat(m)})})}
function eat(m){if(m.eaten||st.caught>=EAT)return;m.eaten=true;st.caught++;var p=S('g',{transform:'translate('+m.x+','+m.y+')'},gFx);S('path',{d:'M0 -14L4 -4L14 0L4 4L0 14L-4 4L-14 0L-4 -4Z',fill:C.gold,stroke:ink,'stroke-width':2},p);setTimeout(function(){p.remove()},K.rm?150:400);drawM();info();if(st.caught>=EAT)setTimeout(next,K.rm?50:450)}
function next(){var surv=moths.filter(function(m){return !m.eaten}),kids=[];surv.forEach(function(m){for(var k=0;k<N/surv.length;k++)kids.push({d:rnd()<0.03?!m.d:m.d})});
moths=kids.slice(0,N);place(moths);st.gen++;st.caught=0;rec();drawM();info()}
function rec(){var d=moths.filter(function(m){return m.d}).length/N*100;hist.push(d);if(hist.length>40)hist.shift();drawG();
if(d>80&&st.pol>=60)K.win(T('Over 80% dark! The sooty bark hid the dark moths, so they survived and passed on their colour.'))}
function birds(){var bc=lum(barkCols()[0]),left=moths.filter(function(m){return !m.eaten});
while(st.caught<EAT&&left.length){var w=left.map(function(m){var c=Math.abs(lum(mothCol(m.d)==='#2B2622'?'rgb(43,38,34)':'rgb(231,226,210)')-bc);return 0.06+Math.pow(c,1.6)}),s=w.reduce(function(a,b){return a+b},0),r=rnd()*s,k=0;
while(r>w[k]){r-=w[k];k++}left[k].eaten=true;st.caught++;left.splice(k,1)}next()}
function drawG(){var n=Math.max(10,hist.length),pts=hist.map(function(v,k){return (gx+k/(n-1)*gw).toFixed(1)+','+(gy+gh-v/100*gh).toFixed(1)});line.setAttribute('points',pts.join(' '));
while(gD.firstChild)gD.removeChild(gD.firstChild);hist.forEach(function(v,k){S('circle',{cx:gx+k/(n-1)*gw,cy:gy+gh-v/100*gh,r:3.5,fill:C.orange,stroke:ink,'stroke-width':1.5},gD)})}
var r1=K.row(),r2=H('div',{class:'mzx-s-btns'},K.ctr);
K.slider(r1,{label:T('Air pollution (soot on the bark)'),min:0,max:100,step:5,val:0,fmt:function(v){return v<20?T('Clean')+' '+v+'%':v>70?T('Sooty')+' '+v+'%':v+'%'},on:function(v){st.pol=v;paintBark()}});
K.btn(r2,'🐦 '+T('Birds hunt for you'),birds);
K.btn(r2,'⏩ '+T('Run 5 generations'),function(){for(var k=0;k<5;k++)birds()},'mzx-s-alt');
K.btn(r2,'↺ '+T('Reset'),function(){init()},'mzx-s-alt');
var oG=K.out(T('Generation')),oDk=K.out(T('Dark moths')),oC=K.out(T('Caught this round'));
function info(){var d=moths.filter(function(m){return m.d}).length;oG(String(st.gen));oDk(Math.round(d/N*100)+'% ('+d+' / '+N+')');oC(st.caught+' / '+EAT)}
function init(){seed=7;st.gen=1;st.caught=0;hist=[];moths=[];for(i=0;i<N;i++)moths.push({d:i<4});place(moths);rec();drawM();info()}
paintBark();init();

};})();
