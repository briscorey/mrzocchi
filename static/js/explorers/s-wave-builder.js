/* s-wave-builder: transverse wave on a rope; amplitude, frequency, wavelength, v = f x wavelength (Grade 8 waves) */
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

window.MZX['s-wave-builder']=function(el,api){var T=api.T;
var K=kit(el,api,'s-wave-builder',{vb:'0 0 480 232',
lead:T('Shake the end of a rope to send a wave along it. Change the amplitude and the frequency. Watch the red bead.'),
alt:T('A wave travelling along a 3 metre rope made of beads.'),
task:T('On the light rope, make waves with a wavelength of exactly 0.5 m.'),
notice:T('A higher frequency squeezed the waves closer together (shorter wavelength), but the speed stayed the same, because speed = frequency × wavelength. The red bead only moved up and down: the wave carried energy along the rope, not the rope itself.'),
css:'.mzx-s-wave-builder .wb-l{font-size:15px}.mzx-s-wave-builder .wb-s{font-size:13px;fill:#6E5A48}@media (max-width:560px){.mzx-s-wave-builder .wb-s{font-size:16px}.mzx-s-wave-builder .wb-l{font-size:19px}}'});
var svg=K.svg,C=K.C,ink=C.ink,i,X0=34,PX=145,Y0=118;
var st={A:15,f:1,v:2},t=0;
S('line',{x1:X0,x2:X0+3*PX,y1:Y0,y2:Y0,stroke:'#D9C9B3','stroke-width':2,'stroke-dasharray':'6 6'},svg);
for(i=0;i<=3;i++){S('line',{x1:X0+i*PX,x2:X0+i*PX,y1:212,y2:220,stroke:ink,'stroke-width':2},svg);S('text',{x:X0+i*PX,y:230,'text-anchor':i===3?'end':i?'middle':'start',class:'wb-s'},svg).textContent=i+' m'}
S('line',{x1:X0,x2:X0+3*PX,y1:212,y2:212,stroke:ink,'stroke-width':2},svg);
var rope=S('polyline',{fill:'none',stroke:C.bronze,'stroke-width':4},svg),gB=S('g',{},svg),beads=[];
for(i=0;i<=60;i++){var red=i===30;beads.push(S('circle',{cx:X0+i*PX/20,cy:Y0,r:red?7:4.5,fill:red?C.red:C.sky,stroke:ink,'stroke-width':red?3:2},gB))}
var hand=S('rect',{x:6,width:22,height:30,rx:6,fill:C.gold,stroke:ink,'stroke-width':3},svg);
var lam=S('g',{},svg),lamL=S('path',{fill:'none',stroke:C.jade,'stroke-width':3},lam),lamT=S('text',{'text-anchor':'middle',class:'wb-l'},lam);
var amp=S('g',{},svg),ampL=S('path',{fill:'none',stroke:C.orange,'stroke-width':3},amp),ampT=S('text',{class:'wb-l'},amp);
var front=S('text',{y:Y0-14,class:'wb-s'},svg);
var r1=K.row(),r2=K.row();
K.slider(r1,{label:T('Amplitude'),min:5,max:30,val:st.A,fmt:function(v){return v+' cm'},on:function(v){st.A=v;draw()}});
var sf=K.slider(r1,{label:T('Frequency'),min:0.5,max:5,step:0.1,val:st.f,fmt:function(v){return nf(v,1)+' Hz'},on:function(v){st.f=v;t=K.rm?100:0;draw()}});
K.seg(r2,T('Rope'),[['2',T('Light rope: 2 m/s')],['1',T('Heavy rope: 1 m/s')]],'2',function(v){st.v=+v;t=K.rm?100:0;draw()});
var L=K.loop(function(dt){t+=dt;draw()}),bw=H('div',{class:'mzx-s-btns'},r2),pb=K.playBtn(bw,L);
K.btn(bw,'⏭ '+T('Step'),function(){L.pause();pb.sync();t+=1/st.f/8;draw()},'mzx-s-alt');
var oF=K.out(T('Frequency')),oW=K.out(T('Wavelength')),oV=K.out(T('Wave speed'));
function y(xm){if(xm>st.v*t)return 0;var lm=st.v/st.f;return st.A/100*PX*Math.sin(2*Math.PI*(st.f*t-xm/lm))}
function draw(){var lm=st.v/st.f,pts=[];
beads.forEach(function(b,k){var xm=k*0.05,yy=Y0-y(xm);b.setAttribute('cy',yy.toFixed(1));pts.push((X0+xm*PX).toFixed(1)+','+yy.toFixed(1))});
rope.setAttribute('points',(X0-12)+','+(Y0-y(0)).toFixed(1)+' '+pts.join(' '));hand.setAttribute('y',(Y0-y(0)-15).toFixed(1));
var fx=st.v*t;front.textContent=fx<3?T('wave front →'):'';front.setAttribute('x',X0+Math.min(fx,3)*PX-4);
var Ap=st.A/100*PX,k0=Math.ceil(st.f*t-0.25-3),x1=null;for(var k=k0;k<k0+80;k++){var xc=lm*(st.f*t-0.25-k);if(xc>=0.35&&xc+lm<=Math.min(3,fx)){x1=xc;break}}
if(x1===null){lam.style.display='none';amp.style.display='none'}else{lam.style.display='';amp.style.display='';
var a=X0+x1*PX,b=X0+(x1+lm)*PX,yt=Y0-Ap-14;lamL.setAttribute('d','M'+a+' '+(yt+8)+'V'+(yt-8)+'M'+a+' '+yt+'H'+b+'M'+b+' '+(yt+8)+'V'+(yt-8));
lamT.setAttribute('x',(a+b)/2);lamT.setAttribute('y',yt-6);lamT.textContent='λ = '+nf(lm,2)+' m';
ampL.setAttribute('d','M'+(a-12)+' '+Y0+'V'+(Y0-Ap)+'M'+(a-18)+' '+Y0+'H'+(a-6)+'M'+(a-18)+' '+(Y0-Ap)+'H'+(a-6));ampT.setAttribute('x',a-34);ampT.setAttribute('y',Y0-Ap/2+5);ampT.textContent='A';ampT.setAttribute('text-anchor','middle')}
oF(nf(st.f,1)+' Hz'+' ('+nf(st.f,1)+' '+T('waves per second')+')');oW(nf(lm,2)+' m');oV(nf(st.f,1)+' Hz × '+nf(lm,2)+' m = '+st.v+' m/s');
if(st.v===2&&Math.abs(lm-0.5)<1e-6)K.win(T('λ = 0.5 m! 4 Hz × 0.5 m = 2 m/s.'))}
t=K.rm?100:0;draw();if(!K.rm)L.play();

};})();
