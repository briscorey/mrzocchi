/* s-fma-cart: push a cart with force and friction; F = m a with a ticker-tape trail (Grade 8 Newton's laws) */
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

window.MZX['s-fma-cart']=function(el,api){var T=api.T;
var K=kit(el,api,'s-fma-cart',{vb:'0 0 480 262',
lead:T('Set the push, the friction and the mass of the cart. Press Go and watch the forces, the speed and the dots on the tape.'),
alt:T('A force diagram above a cart on a 12 metre track with a ticker tape.'),
task:T('Load the cart to 5 kg. Then set the forces so it speeds up at exactly 2 m/s² and press Go.'),
notice:T('More net force gave more acceleration; more mass gave less (a = F ÷ m). When the forces were balanced the cart did not speed up or slow down: it stayed still or kept the same speed. The dots spread out more and more while it was speeding up.'),
css:'.mzx-s-fma-cart .fm-l{font-size:15px}.mzx-s-fma-cart .fm-s{font-size:13px;fill:#6E5A48}@media (max-width:560px){.mzx-s-fma-cart .fm-s{font-size:16px}.mzx-s-fma-cart .fm-l{font-size:18px}}'});
var svg=K.svg,C=K.C,ink=C.ink,i,PX=32.5,X0=46;
var st={F:20,f:5,m:2},x=0,v=0,t=0,run=false,dots=[],dt0=0;
// FBD panel
S('rect',{x:6,y:6,width:468,height:108,rx:12,fill:'#FFFDF8',stroke:'#E3D6C3','stroke-width':2},svg);

var box=S('rect',{x:222,y:34,width:36,height:36,rx:6,fill:C.gold,stroke:ink,'stroke-width':3},svg);
function arrowEl(col){var g=S('g',{},svg);return {g:g,l:S('line',{stroke:col,'stroke-width':7,'stroke-linecap':'round'},g),h:S('path',{fill:col,stroke:ink,'stroke-width':2,'stroke-linejoin':'round'},g),t:S('text',{'text-anchor':'middle',class:'fm-l'},g)}}
var aP=arrowEl(C.orange),aF=arrowEl(C.blue),aN=arrowEl(ink);
function setA(a,x1,y,len,lab){var d=len>=0?1:-1,L=Math.abs(len);a.g.style.display=L<1?'none':'';if(L<1)return;var x2=x1+len;a.l.setAttribute('x1',x1);a.l.setAttribute('x2',x2-d*8);a.l.setAttribute('y1',y);a.l.setAttribute('y2',y);
a.h.setAttribute('d','M'+(x2-d*12)+' '+(y-9)+'L'+x2+' '+y+'L'+(x2-d*12)+' '+(y+9)+'Z');a.t.setAttribute('x',x1+d*4);a.t.setAttribute('y',y-16);a.t.setAttribute('text-anchor',d>0?'start':'end');a.t.textContent=lab}
var stat=S('text',{x:240,y:108,'text-anchor':'middle',class:'fm-l'},svg);
// track
S('rect',{x:0,y:192,width:480,height:70,fill:'#EFE3D1'},svg);S('line',{x1:0,x2:480,y1:192,y2:192,stroke:ink,'stroke-width':3},svg);
S('rect',{x:X0,y:204,width:12*PX,height:16,fill:'#fff',stroke:ink,'stroke-width':2},svg);
for(i=0;i<=12;i++){S('line',{x1:X0+i*PX,x2:X0+i*PX,y1:222,y2:230,stroke:ink,'stroke-width':2},svg);if(i%2===0)S('text',{x:X0+i*PX,y:246,'text-anchor':i?'middle':'start',class:'fm-s'},svg).textContent=i+(i?'':' m')}
var gD=S('g',{},svg),cart=S('g',{},svg);
S('rect',{x:-36,y:-34,width:72,height:26,rx:5,fill:C.sky,stroke:ink,'stroke-width':3},cart);S('circle',{cx:-22,cy:-6,r:7,fill:'#555',stroke:ink,'stroke-width':3},cart);S('circle',{cx:22,cy:-6,r:7,fill:'#555',stroke:ink,'stroke-width':3},cart);
var bricks=S('g',{},cart);
// controls
var r1=K.row(),r2=H('div',{class:'mzx-s-btns'},K.ctr);
var sF=K.slider(r1,{label:T('Push'),min:0,max:40,val:st.F,fmt:function(v){return v+' N'},on:function(v){st.F=v;draw()}});
K.slider(r1,{label:T('Friction'),min:0,max:20,val:st.f,fmt:function(v){return v+' N'},on:function(v){st.f=v;draw()}});
K.slider(r1,{label:T('Mass of cart'),min:1,max:10,val:st.m,fmt:function(v){return v+' kg'},on:function(v){st.m=v;draw()}});
var L=K.loop(step);
var go=K.btn(r2,'',function(){if(x>=12)reset();run=!run;run?L.play():L.pause();lab()});
K.btn(r2,'✋ '+T('Stop pushing'),function(){sF.set(0);st.F=0;draw()},'mzx-s-alt');
if(K.rm)K.btn(r2,'⏭ '+T('Step 0.2 s'),function(){adv(0.2);draw()},'mzx-s-alt');
K.btn(r2,'↺ '+T('Reset'),function(){reset()},'mzx-s-alt');
function lab(){go.textContent=run?'❚❚ '+T('Pause'):'▶ '+T('Go')}
var oN=K.out(T('Net force')),oA=K.out(T('Acceleration')),oV=K.out(T('Speed')),oT=K.out(T('Time'));
function forces(){var fr=st.f;if(v<=1e-9&&st.F<=st.f)fr=st.F;return {fr:fr,net:st.F-fr,a:(st.F-fr)/st.m}}
function adv(h){var n=Math.max(1,Math.round(h/0.01)),k;for(k=0;k<n;k++){var q=forces(),dd=h/n;v+=q.a*dd;if(v<0)v=0;x+=v*dd;t+=dd;dt0+=dd;if(dt0>=0.2){dt0-=0.2;dots.push(x)}if(x>=12){x=12;run=false;L.pause();lab();break}}}
function step(dt){adv(dt);draw()}
function reset(){run=false;L.pause();x=0;v=0;t=0;dots=[0];dt0=0;lab();draw()}
function draw(){var q=forces(),s=3.4;
setA(aP,258,52,st.F*s,T('push')+' '+st.F+' N');setA(aF,222,52,-q.fr*s,T('friction')+' '+nf(q.fr)+' N');
var nl=q.net*s;setA(aN,240,84,nl,'');
stat.textContent=Math.abs(q.net)<1e-9?(v>0?T('Balanced: constant speed'):T('Balanced: stays still')):(q.net>0?T('Unbalanced: speeding up →'):T('Unbalanced: slowing down'));

cart.setAttribute('transform','translate('+(X0+x*PX)+',192)');
while(bricks.firstChild)bricks.removeChild(bricks.firstChild);for(i=0;i<st.m-1;i++)S('rect',{x:-32+(i%5)*13,y:-46-Math.floor(i/5)*11,width:12,height:10,rx:2,fill:C.red,stroke:ink,'stroke-width':2},bricks);
while(gD.firstChild)gD.removeChild(gD.firstChild);dots.forEach(function(d){S('circle',{cx:X0+d*PX,cy:212,r:3.5,fill:ink},gD)});
oN(nf(q.net)+' N');oA(nf(q.a,2)+' m/s²');oV(nf(v,2)+' m/s');oT(nf(t,1)+' s');
if(run&&st.m===5&&Math.abs(q.a-2)<1e-6&&v>0)K.win(T('2 m/s²! Net force 10 N ÷ 5 kg = 2 m/s².'))}
reset();

};})();
