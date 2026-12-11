/* s-energy-pyramid: 10% rule energy pyramid with heat losses (Grade 7 matter and energy in ecosystems) */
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

window.MZX['s-energy-pyramid']=function(el,api){var T=api.T;
var K=kit(el,api,'s-energy-pyramid',{vb:'0 0 480 300',
lead:T('Energy flows up a food chain. At each step only part of the energy is passed on. The rest leaves as heat.'),
alt:T('An energy pyramid from grass at the bottom to a hawk at the top, drawn to scale.'),
task:T('Add the hawk (5 levels). With 10% passed on, how much energy must the grass capture so the hawk gets at least 10 kJ?'),
notice:T('Each level kept only about one tenth of the energy from the level below. The other 90% was used for living and lost as heat. So there is much less energy at the top, which is why there are few top predators and food chains are short.'),
css:'.mzx-s-energy-pyramid .ep-l{font-size:15px}.mzx-s-energy-pyramid .ep-s{font-size:13px;fill:#6E5A48}.mzx-s-energy-pyramid .ep-v{font-size:16px}@media (max-width:560px){.mzx-s-energy-pyramid .ep-l{font-size:19px}.mzx-s-energy-pyramid .ep-s{font-size:15.5px}.mzx-s-energy-pyramid .ep-v{font-size:19px}}'});
var svg=K.svg,C=K.C,ink=C.ink,i;
var LV=[[T('Grass'),T('producer'),C.bamboo],[T('Grasshopper'),T('primary consumer'),C.gold],[T('Frog'),T('secondary consumer'),C.jade],[T('Snake'),T('tertiary consumer'),C.peach],[T('Hawk'),T('top predator'),C.sky]];
var st={e:10000,eff:10,n:4},BH=44,BY=278,CX=262,MW=250;
function icon(k,g){var p=function(d,f,w){return S('path',{d:d,fill:f||'none',stroke:ink,'stroke-width':w||2.5,'stroke-linejoin':'round','stroke-linecap':'round'},g)};
if(k===0){p('M-12 10Q-10 -4 -14 -12M-4 10Q-4 -6 0 -14M4 10Q6 -4 12 -10M10 10Q14 0 18 -4',null,3);S('path',{d:'M-12 10Q-10 -4 -14 -12M-4 10Q-4 -6 0 -14M4 10Q6 -4 12 -10',fill:'none',stroke:C.jade,'stroke-width':1.5},g)}
if(k===1){p('M-14 2Q0 -10 14 0Q0 8 -14 2Z',C.bamboo);p('M-4 4L-10 12M4 3L12 12M8 -2L16 -12')}
if(k===2){p('M-14 8Q-14 -8 0 -8Q14 -8 14 8Z',C.jade);S('circle',{cx:-6,cy:-8,r:4,fill:'#fff',stroke:ink,'stroke-width':2},g);S('circle',{cx:6,cy:-8,r:4,fill:'#fff',stroke:ink,'stroke-width':2},g)}
if(k===3){p('M-16 8Q-8 -6 0 2T16 -4',null,8);S('path',{d:'M-16 8Q-8 -6 0 2T16 -4',fill:'none',stroke:C.peach,'stroke-width':4,'stroke-linecap':'round'},g)}
if(k===4){p('M-18 -2Q-8 -10 0 0Q8 -10 18 -2Q8 -2 0 8Q-8 -2 -18 -2Z',C.bronze)}}
var gP=S('g',{},svg),gB=S('g',{},svg),rows=[];
for(i=0;i<5;i++){var y=BY-(i+1)*(BH+6)+6,g=S('g',{},gB),r={g:g,y:y};
var ic=S('g',{transform:'translate(26,'+(y+BH/2)+')'},g);icon(i,ic);
r.name=S('text',{x:48,y:y+20,class:'ep-l'},g);r.name.textContent=LV[i][0];S('text',{x:48,y:y+37,class:'ep-s'},g).textContent=LV[i][1];
r.bar=S('rect',{y:y,height:BH,rx:8,fill:LV[i][2],stroke:ink,'stroke-width':3},g);r.v=S('text',{y:y+BH/2+6,'text-anchor':'middle',class:'ep-v'},g);
r.heat=S('g',{},g);S('path',{d:'M0 0q4 -5 8 0t8 0t8 0',fill:'none',stroke:C.red,'stroke-width':3,'stroke-linecap':'round'},r.heat);S('path',{d:'M20 -5L27 0L20 5',fill:'none',stroke:C.red,'stroke-width':3,'stroke-linecap':'round','stroke-linejoin':'round'},r.heat);
r.ht=S('text',{x:31,y:-3,class:'ep-s',style:'fill:#C2401F'},r.heat);r.h2=S('text',{x:31,y:12,class:'ep-s'},r.heat);rows.push(r)}
S('text',{x:CX,y:BY+18,'text-anchor':'middle',class:'ep-s'},svg).textContent=T('☀️ energy from sunlight, captured by plants');
function E(k){return st.e*Math.pow(st.eff/100,k)}
function fk(v){return v>=100?nf(v):v>=1?nf(v,1):nf(v,2)}
function draw(){for(i=0;i<5;i++){var r=rows[i],on=i<st.n;r.g.style.display=on?'':'none';if(!on)continue;
var e=E(i),W=Math.max(6,MW*e/st.e);
r.bar.setAttribute('x',CX-W/2);r.bar.setAttribute('width',W);var weak=i===st.n-1&&e<10;r.bar.setAttribute('stroke-dasharray',weak?'6 5':'');r.bar.setAttribute('opacity',weak?.55:1);
r.v.textContent=fk(e)+' kJ'+(weak?' ⚠':'');var inside=W>110;r.v.setAttribute('x',inside?CX:CX+W/2+8);r.v.setAttribute('text-anchor',inside?'middle':'start');
r.heat.setAttribute('transform','translate(384,'+(r.y+BH/2)+')');r.ht.textContent='−'+fk(e*(1-st.eff/100));r.h2.textContent=T('kJ heat')}
var y0=BY-st.n*(BH+6)-8;svg.setAttribute('viewBox','0 '+y0+' 480 '+(300-y0));
var top=E(st.n-1);oT(fk(top)+' kJ');oP(nf(100*top/st.e,top/st.e<0.001?3:2)+'%');oH(fk(st.e-top)+' kJ');
if(st.n===5&&st.eff===10&&top>=10)K.win(T('The hawk survives! The grass needs 100 000 kJ — ten thousand times more.'))}
var r1=K.row(),r2=K.row();
K.slider(r1,{label:T('Energy captured by the grass'),min:1000,max:100000,step:1000,val:st.e,fmt:function(v){return nf(v)+' kJ'},on:function(v){st.e=v;draw()}});
K.slider(r1,{label:T('Energy passed on at each step'),min:5,max:20,val:st.eff,fmt:function(v){return v+'%'},on:function(v){st.eff=v;draw()}});
K.seg(r2,T('Levels in the food chain'),[['3','3'],['4','4'],['5',T('5 (add hawk)')]],st.n,function(v){st.n=+v;draw()});
var oT=K.out(T('Energy reaching the top')),oP=K.out(T('Share of the grass energy')),oH=K.out(T('Lost as heat on the way'));
// packets
var pk=[],sp=0,L=K.loop(function(dt){sp+=dt;if(sp>0.22){sp=0;var c=S('circle',{r:4,fill:C.gold,stroke:ink,'stroke-width':1.5},gP);pk.push({e:c,x:CX+(Math.random()-.5)*120,y:BY-4,lv:0,h:0})}
pk=pk.filter(function(p){if(p.h){p.h+=dt;p.x+=dt*60;p.y-=dt*10;p.e.setAttribute('opacity',Math.max(0,1-p.h));if(p.h>1){p.e.remove();return false}}
else{p.y-=dt*70;p.x+=(CX-p.x)*dt*0.8;var lv=Math.floor((BY-p.y)/(BH+6));if(lv>p.lv){p.lv=lv;if(lv>=st.n||Math.random()>st.eff/100){p.h=0.01;p.e.setAttribute('fill',C.red)}}}
p.e.setAttribute('cx',p.x.toFixed(1));p.e.setAttribute('cy',p.y.toFixed(1));return true})});
draw();if(!K.rm)L.play();

};})();
