/* s-heat-flow: two blocks joined by a bar; heat flows hot to cold until equilibrium (Grade 6 heat transfer) */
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

window.MZX['s-heat-flow']=function(el,api){var T=api.T;
var K=kit(el,api,'s-heat-flow',{vb:'0 44 480 256',
lead:T('Two copper blocks are joined by a bar. Set their sizes and temperatures, choose the bar, then press Start.'),
alt:T('Two blocks joined by a bar, with a graph of both temperatures over time.'),
task:T('Join a small 90 °C block to a big 20 °C block with a copper bar. Run it until both match. Is the final temperature closer to 90 or to 20?'),
notice:T('Heat always flowed from the hotter block to the colder one, and it stopped when both had the same temperature. The big block changed less because its energy is shared between more particles. Metals carried heat quickly; wood is an insulator and barely let any through.'),
css:'.mzx-s-heat-flow .hf-big{font-size:22px;paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round}.mzx-s-heat-flow .hf-s{font-size:15px;fill:#6E5A48}@media (max-width:560px){.mzx-s-heat-flow .hf-s{font-size:18px}}'});
var svg=K.svg,C=K.C,i;
var MAT={copper:[T('Copper'),1.6,'#D9824A'],aluminium:[T('Aluminium'),0.94,'#C9CED3'],steel:[T('Steel'),0.2,'#8C949B'],wood:[T('Wood'),0.0006,'#B07A45']};
var st={ta:80,tb:20,ma:1,mb:1,mat:'copper'},TA,TB,t,run=false,hist,q=0,eqDone=false;
function tc(x){var s=[[0,[85,182,232]],[35,[255,247,234]],[65,[255,197,94]],[100,[228,81,47]]],k;for(k=1;k<s.length;k++)if(x<=s[k][0]||k===s.length-1){var a=s[k-1],b=s[k],f=cl((x-a[0])/(b[0]-a[0]),0,1);return 'rgb('+a[1].map(function(v,j){return Math.round(v+(b[1][j]-v)*f)}).join(',')+')'}}
S('rect',{x:0,y:182,width:480,height:10,fill:'#EFE3D1'},svg);S('line',{x1:0,x2:480,y1:182,y2:182,stroke:C.ink,'stroke-width':3},svg);
var bar=S('rect',{x:166,y:137,width:148,height:18,stroke:C.ink,'stroke-width':3},svg);
var chev=S('g',{},svg),chs=[];for(i=0;i<5;i++)chs.push(S('path',{d:'M-5 -6L3 0L-5 6',fill:'none',stroke:C.ink,'stroke-width':3,'stroke-linecap':'round','stroke-linejoin':'round'},chev));
var cv=S('clipPath',{id:'hfc'+Math.random().toString(36).slice(2)},svg);S('rect',{x:168,y:137,width:144,height:18},cv);chev.setAttribute('clip-path','url(#'+cv.id+')');
var flowLab=S('text',{x:240,y:128,'text-anchor':'middle',class:'hf-s'},svg);
function block(){var g=S('g',{},svg);return {g:g,r:S('rect',{rx:8,stroke:C.ink,'stroke-width':3.5},g),dots:S('g',{},g),tx:S('text',{'text-anchor':'middle',class:'hf-big'},g),lb:S('text',{'text-anchor':'middle',class:'hf-s'},g),ds:[]}}
var A=block(),B=block();
function size(m){return m>1?111:70}
function layout(){[[A,st.ma,0],[B,st.mb,1]].forEach(function(o){var b=o[0],s=size(o[1]),x=o[2]?314:166-s,y=182-s;
b.r.setAttribute('x',x);b.r.setAttribute('y',y);b.r.setAttribute('width',s);b.r.setAttribute('height',s);
b.tx.setAttribute('x',x+s/2);b.tx.setAttribute('y',y+s/2+8);b.lb.setAttribute('x',x+s/2);b.lb.setAttribute('y',y-8);b.lb.textContent=o[1]+' kg';
while(b.dots.firstChild)b.dots.removeChild(b.dots.firstChild);b.ds=[];var n=o[1]>1?5:3,sp=s/(n+1);
for(var r=1;r<=n;r++)for(var c=1;c<=n;c++)b.ds.push({x:x+c*sp,y:y+r*sp,e:S('circle',{cx:x+c*sp,cy:y+r*sp,r:4,fill:C.ink,opacity:.28},b.dots)})})}
var gx=48,gy=208,gw=414,gh=74;
S('path',{d:'M'+gx+' '+gy+'V'+(gy+gh)+'H'+(gx+gw),fill:'none',stroke:C.ink,'stroke-width':2.5},svg);
var yl=[0,50,100].map(function(v){var y=gy+gh-v/100*gh;S('line',{x1:gx,x2:gx+gw,y1:y,y2:y,stroke:'#EADFCD','stroke-dasharray':'3 4'},svg);S('text',{x:gx-6,y:y+5,'text-anchor':'end',class:'hf-s'},svg).textContent=v+'°'});
var tmax=S('text',{x:gx+gw,y:gy+gh+17,'text-anchor':'end',class:'hf-s'},svg);S('text',{x:gx,y:gy+gh+17,class:'hf-s'},svg).textContent='0';
var tlab=S('text',{x:gx+gw/2,y:gy+gh+17,'text-anchor':'middle',class:'hf-s'},svg);tlab.textContent=T('time (minutes)');
var la=S('polyline',{fill:'none',stroke:C.red,'stroke-width':4,'stroke-linejoin':'round','stroke-linecap':'round'},svg),lb=S('polyline',{fill:'none',stroke:C.blue,'stroke-width':4,'stroke-linejoin':'round','stroke-linecap':'round'},svg);
// controls
var r1=K.row(),r2=K.row(),r3=H('div',{class:'mzx-s-btns'},K.ctr);
var sa=K.slider(r1,{label:T('Left block starts at'),min:0,max:100,val:st.ta,fmt:function(v){return v+' °C'},on:function(v){st.ta=v;reset()}});
var sb=K.slider(r1,{label:T('Right block starts at'),min:0,max:100,val:st.tb,fmt:function(v){return v+' °C'},on:function(v){st.tb=v;reset()}});
var SZ=[['1',T('Small 1 kg')],['4',T('Big 4 kg')]];
K.seg(r2,T('Left block'),SZ,st.ma,function(v){st.ma=+v;layout();reset()});
K.seg(r2,T('Right block'),SZ,st.mb,function(v){st.mb=+v;layout();reset()});
var mw=H('label',{class:'mzx-s-segw'},r2);H('span',{class:'mzx-s-lab'},mw,T('Bar material'));var sel=H('select',null,mw);
Object.keys(MAT).forEach(function(k){H('option',{value:k},sel,MAT[k][0])});sel.value=st.mat;sel.addEventListener('change',function(){st.mat=sel.value;reset()});
var L=K.loop(step);
var go=K.btn(r3,'',function(){if(eqDone)reset();run=!run;run?L.play():L.pause();lab()});
K.btn(r3,'↺ '+T('Reset'),function(){reset()},'mzx-s-alt');
function lab(){go.textContent=run?'❚❚ '+T('Pause'):'▶ '+T('Start')}
var oA=K.out(T('Left block')),oB=K.out(T('Right block')),oQ=K.out(T('Heat flow')),oE=K.out(T('Energy moved'));
var moved=0;
function reset(){run=false;L.pause();TA=st.ta;TB=st.tb;t=0;moved=0;hist=[[0,TA,TB]];eqDone=false;if(K.rm)L.pause();lab();draw(0)}
function step(dt){var ca=st.ma*385,cb=st.mb*385,G=MAT[st.mat][1],h=dt*100,n=10,k;
for(k=0;k<n;k++){var P=G*(TA-TB),dq=P*h/n;TA-=dq/ca;TB+=dq/cb;moved+=dq}t+=h;
if(!hist.length||t-hist[hist.length-1][0]>=Math.max(3,t/150))hist.push([t,TA,TB]);
if(Math.abs(TA-TB)<0.15){eqDone=true;run=false;L.pause();lab();hist.push([t,TA,TB]);
if(st.ma!==st.mb&&Math.abs(st.ta-st.tb)>=30)K.win(T('Equilibrium! The big block changed temperature the least.'))}
q+=dt*(TA-TB)*(K.rm?0:0.9);draw(G*(TA-TB))}
function draw(P){var ma=Math.round;A.r.setAttribute('fill',tc(TA));B.r.setAttribute('fill',tc(TB));
A.tx.textContent=nf(TA,1)+'°';B.tx.textContent=nf(TB,1)+'°';
[[A,TA],[B,TB]].forEach(function(o){var amp=K.rm?0:0.6+o[1]/25;o[0].ds.forEach(function(d){d.e.setAttribute('cx',(d.x+(Math.random()-.5)*amp).toFixed(1));d.e.setAttribute('cy',(d.y+(Math.random()-.5)*amp).toFixed(1))})});
bar.setAttribute('fill',MAT[st.mat][2]);var dir=TA>=TB?1:-1,mag=Math.abs(TA-TB);
chs.forEach(function(c,j){var x=168+((j*30+q*30)%150+150)%150;c.setAttribute('transform','translate('+x+',146) scale('+dir+',1)');c.setAttribute('opacity',mag<0.2?0:0.35+Math.min(.65,mag/60))});
flowLab.textContent=mag<0.2?T('No heat flow: same temperature'):(dir>0?T('Heat flows →'):T('← Heat flows'));
var span=Math.max(10,t/60*1.15);tmax.textContent=nf(span)+' min';
function pts(j){return hist.map(function(h){return (gx+h[0]/60/span*gw).toFixed(1)+','+(gy+gh-cl(h[j],0,100)/100*gh).toFixed(1)}).join(' ')+' '+(gx+t/60/span*gw).toFixed(1)+','+(gy+gh-cl(j===1?TA:TB,0,100)/100*gh).toFixed(1)}
la.setAttribute('points',pts(1));lb.setAttribute('points',pts(2));
oA(nf(TA,1)+' °C');oB(nf(TB,1)+' °C');oQ(nf(Math.abs(P||0),P&&Math.abs(P)<1?2:0)+' J/s');oE(nf(Math.abs(moved)/1000,1)+' kJ')}
layout();reset();

};})();
