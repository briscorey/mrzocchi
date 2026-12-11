/* s-predator-prey: rabbits and foxes population cycles over time (Grade 7 interactions) */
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

window.MZX['s-predator-prey']=function(el,api){var T=api.T;
var K=kit(el,api,'s-predator-prey',{vb:'0 0 480 300',
lead:T('Rabbits eat grass and foxes eat rabbits. Press Play and watch both populations change over the years.'),
alt:T('A meadow with rabbits and foxes above a graph of both populations over time.'),
task:T('Run the model and watch the graph. Wait for a rabbit peak followed by a fox peak.'),
notice:T('Fox numbers rose after rabbit numbers (more food), then rabbits fell (more were eaten), then foxes fell (less food). The cycle repeated, with the fox peaks lagging behind the rabbit peaks. More grass made the swings bigger.'),
css:'.mzx-s-predator-prey .pp-s{font-size:14px}@media (max-width:560px){.mzx-s-predator-prey .pp-s{font-size:18px}}'});
var svg=K.svg,C=K.C,ink=C.ink,i;
var P={a:1,b:0.05,h:0.05,c:0.1,m:0.5},st={r0:100,f0:10,K:600},R,F,t,hist,peakR=null,lastR=[],lastF=[];
S('rect',{width:480,height:100,fill:'#DCEFB4'},svg);S('line',{x1:0,x2:480,y1:100,y2:100,stroke:ink,'stroke-width':3},svg);
var gr=S('g',{},svg);for(i=0;i<24;i++)S('path',{d:'M'+(10+i*20)+' 96q2 -10 -2 -14M'+(16+i*20)+' 96q0 -8 4 -12',fill:'none',stroke:'#8DB33A','stroke-width':2.5,'stroke-linecap':'round'},gr);
var gM=S('g',{},svg),rab=[],fox=[];
function rabbit(){var g=S('g',{},gM);S('ellipse',{cx:0,cy:0,rx:9,ry:7,fill:'#fff',stroke:ink,'stroke-width':2},g);S('ellipse',{cx:-3,cy:-10,rx:2.5,ry:6,fill:'#fff',stroke:ink,'stroke-width':2},g);S('ellipse',{cx:3,cy:-10,rx:2.5,ry:6,fill:'#fff',stroke:ink,'stroke-width':2},g);return g}
function foxI(){var g=S('g',{},gM);S('path',{d:'M-12 6L-8 -6L-4 -2H4L8 -6L12 6L0 10Z',fill:C.orange,stroke:ink,'stroke-width':2,'stroke-linejoin':'round'},g);S('path',{d:'M-3 6L0 10L3 6Z',fill:ink},g);return g}
for(i=0;i<40;i++){var e=rabbit();rab.push({e:e,x:14+((i*97)%452),y:28+((i*53)%60),p:i})}
for(i=0;i<30;i++){e=foxI();fox.push({e:e,x:20+((i*131+40)%440),y:30+((i*37)%56),p:i})}
var gx=42,gy=116,gw=394,gh=140,WIN=40;
S('rect',{x:gx,y:gy,width:gw,height:gh,fill:'#FFFDF8'},svg);
var axR=[],axF=[];for(i=0;i<=4;i++){var y=gy+gh-i*gh/4;S('line',{x1:gx,x2:gx+gw,y1:y,y2:y,stroke:'#EADFCD','stroke-dasharray':'3 4'},svg);axR.push(S('text',{x:gx-5,y:y+5,'text-anchor':'end',class:'pp-s',style:'fill:#6E5A48'},svg));axF.push(S('text',{x:gx+gw+5,y:y+5,class:'pp-s',style:'fill:'+C.orange},svg))}
S('path',{d:'M'+gx+' '+gy+'V'+(gy+gh)+'H'+(gx+gw)+'V'+gy,fill:'none',stroke:ink,'stroke-width':2.5},svg);
var lR=S('polyline',{fill:'none',stroke:'#7A6A5A','stroke-width':3.5,'stroke-linejoin':'round'},svg),lF=S('polyline',{fill:'none',stroke:C.orange,'stroke-width':3.5,'stroke-linejoin':'round'},svg);
var t0=S('text',{x:gx,y:gy+gh+18,class:'pp-s'},svg),t1=S('text',{x:gx+gw,y:gy+gh+18,'text-anchor':'end',class:'pp-s'},svg);S('text',{x:gx+gw/2,y:gy+gh+18,'text-anchor':'middle',class:'pp-s'},svg).textContent=T('years');
var lg=S('g',{transform:'translate(96,294)'},svg);S('line',{x1:0,x2:16,y1:-2,y2:-2,stroke:'#7A6A5A','stroke-width':4},lg);S('text',{x:20,y:3,class:'pp-s'},lg).textContent=T('rabbits (left)');
S('line',{x1:160,x2:176,y1:-2,y2:-2,stroke:C.orange,'stroke-width':4},lg);S('text',{x:180,y:3,class:'pp-s'},lg).textContent=T('foxes (right)');
var marks=S('g',{},svg);
function nice(v,steps){for(var k=0;k<steps.length;k++)if(v<=steps[k])return steps[k];return steps[steps.length-1]}
function reset(){R=st.r0;F=st.f0;t=0;hist=[[0,R,F]];peakR=null;lastR=[];lastF=[];while(marks.firstChild)marks.removeChild(marks.firstChild);draw()}
function step(dt){var yrs=dt*2.5,n=Math.ceil(yrs/0.02),h=yrs/n;
for(var k=0;k<n;k++){var fr=P.b*R/(1+P.b*P.h*R),dR=P.a*R*(1-R/st.K)-fr*F,dF=P.c*fr*F-P.m*F;R=Math.max(0,R+dR*h);F=Math.max(0,F+dF*h);if(R<1)R=0;if(F<0.5)F=0;t+=h}
hist.push([t,R,F]);detect();draw()}
function detect(){lastR.push(R);lastF.push(F);if(lastR.length>3){lastR.shift();lastF.shift()}if(lastR.length<3)return;
if(lastR[1]>lastR[0]&&lastR[1]>=lastR[2]&&R>20){peakR=t;mark(t,lastR[1],1)}
if(lastF[1]>lastF[0]&&lastF[1]>=lastF[2]&&F>1){mark(t,lastF[1],0);if(peakR!==null&&t-peakR<10&&t-peakR>0.3)K.win(T('Spotted it! The fox peak came after the rabbit peak.'))}}
var mk=[];function mark(tt,v,isR){mk.push([tt,v,isR])}
function draw(){var t1v=Math.max(WIN,t),ta=t1v-WIN,mr=0,mf=0;hist.forEach(function(p){if(p[0]>=ta){mr=Math.max(mr,p[1]);mf=Math.max(mf,p[2])}});
var sr=nice(mr*1.05,[100,200,400,600,800,1000,1500]),sf=nice(mf*1.05,[10,20,40,60,80,100,150,200]);
for(i=0;i<=4;i++){axR[i].textContent=nf(sr*i/4);axF[i].textContent=nf(sf*i/4)}
function X(tt){return gx+(tt-ta)/WIN*gw}
var pr=[],pf=[];hist.forEach(function(p){if(p[0]>=ta){pr.push(X(p[0]).toFixed(1)+','+(gy+gh-p[1]/sr*gh).toFixed(1));pf.push(X(p[0]).toFixed(1)+','+(gy+gh-p[2]/sf*gh).toFixed(1))}});
lR.setAttribute('points',pr.join(' '));lF.setAttribute('points',pf.join(' '));t0.textContent=nf(ta);t1.textContent=nf(t1v);
while(marks.firstChild)marks.removeChild(marks.firstChild);mk.forEach(function(m){if(m[0]<ta)return;var y=gy+gh-(m[2]?m[1]/sr:m[1]/sf)*gh;S('path',{d:'M'+X(m[0])+' '+(y-12)+'l-5 -8h10z',fill:m[2]?'#7A6A5A':C.orange,stroke:ink,'stroke-width':1.5},marks)});
var nr=Math.min(40,Math.round(R/10)),nfx=Math.min(30,Math.round(F/2)),ph=performance.now()/300;
rab.forEach(function(r,k){r.e.style.display=k<nr?'':'none';var hop=K.rm||!L.on()?0:Math.max(0,Math.sin(ph+r.p))*5;r.e.setAttribute('transform','translate('+r.x+','+(r.y-hop).toFixed(1)+')')});
fox.forEach(function(f,k){f.e.style.display=k<nfx?'':'none';f.e.setAttribute('transform','translate('+f.x+','+f.y+')')});
oY(nf(t,1));oR(nf(R));oF(nf(F))}
var L=K.loop(step),r1=K.row(),r2=K.row();
K.slider(r1,{label:T('Rabbits at start'),min:10,max:300,step:10,val:st.r0,on:function(v){st.r0=v;reset()}});
K.slider(r1,{label:T('Foxes at start'),min:0,max:40,val:st.f0,on:function(v){st.f0=v;reset()}});
K.slider(r1,{label:T('Grass (rabbits it can feed)'),min:300,max:1000,step:50,val:st.K,on:function(v){st.K=v}});
var bw=H('div',{class:'mzx-s-btns'},r2),pb=K.playBtn(bw,L);
K.btn(bw,'🦠 '+T('Disease: half the foxes die'),function(){F=F/2;draw()},'mzx-s-alt');
K.btn(bw,'↺ '+T('Reset'),function(){L.pause();pb.sync();reset()},'mzx-s-alt');
var oY=K.out(T('Year')),oR=K.out(T('Rabbits')),oF=K.out(T('Foxes'));
H('p',{class:'mzx-s-lead',style:'margin:.45rem 0 0!important;font-size:.85rem'},K.R.insertBefore(H('div'),K.task),T('In the meadow: 1 rabbit picture = 10 rabbits, 1 fox picture = 2 foxes.'));
reset();

};})();
