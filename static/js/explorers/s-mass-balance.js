/* s-mass-balance: 2H2 + O2 -> 2H2O in a flask on a scale; atoms rearrange, mass is conserved (Grade 7) */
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

window.MZX['s-mass-balance']=function(el,api){var T=api.T;
var K=kit(el,api,'s-mass-balance',{vb:'0 0 480 300',
lead:T('Choose how many hydrogen (H₂) and oxygen (O₂) molecules go in the flask, then make a spark. Watch the atoms and the scale.'),
alt:T('A flask of hydrogen and oxygen molecules on a digital scale.'),
task:T('Find amounts where nothing is left over after the reaction. Keep the lid on and check the scale.'),
notice:T('The atoms were rearranged into new molecules, but no atoms were made or destroyed, so the mass stayed the same. With the lid off, gas escaped and the scale went down. The atoms were not gone; they were in the air.'),
css:'.mzx-s-mass-balance .mb-l{font-size:17px}.mzx-s-mass-balance .mb-s{font-size:15px;fill:#6E5A48}.mzx-s-mass-balance .mb-lcd{font-size:26px;fill:#B6CF4C;font-family:ui-monospace,monospace}.mzx-s-mass-balance .mb-eq{font-size:20px}@media (max-width:560px){.mzx-s-mass-balance .mb-s{font-size:16px}.mzx-s-mass-balance .mb-l{font-size:19px}}'});
var svg=K.svg,C=K.C,ink=C.ink,i,j;
var MASS={H:1,O:16},R={H:8,O:11},FILL={H:'#FFFFFF',O:C.red};
var SH={H2:[['H',-7,0],['H',7,0]],O2:[['O',-10,0],['O',10,0]],H2O:[['O',0,-3],['H',-12,7],['H',12,7]]};
// air region + table
S('rect',{x:282,y:8,width:188,height:104,rx:16,fill:'#F2FAFE',stroke:C.sky,'stroke-width':2.5,'stroke-dasharray':'7 6'},svg);
S('text',{x:376,y:104,'text-anchor':'middle',class:'mb-s'},svg).textContent=T('escaped into the air');
// flask
var body='M132 36V80L62 214Q58 226 72 226H228Q242 226 238 214L168 80V36';
S('path',{d:body+'Z',fill:'#EAF6FD',stroke:'none'},svg);
var gM=S('g',{},svg),gF=S('g',{},svg);
S('path',{d:body,fill:'none',stroke:ink,'stroke-width':4,'stroke-linejoin':'round'},svg);
var lid=S('rect',{x:124,y:18,width:52,height:22,rx:5,fill:C.bronze,stroke:ink,'stroke-width':3},svg);
// scale
S('rect',{x:30,y:228,width:240,height:12,rx:4,fill:'#C9CED3',stroke:ink,'stroke-width':3},svg);
S('path',{d:'M48 240H252L262 292H38Z',fill:C.blue,stroke:ink,'stroke-width':3,'stroke-linejoin':'round'},svg);
S('rect',{x:88,y:250,width:124,height:34,rx:6,fill:'#22301F',stroke:ink,'stroke-width':2.5},svg);
var lcd=S('text',{x:200,y:276,'text-anchor':'end',class:'mb-lcd'},svg);
// atom table
var TX=[290,386,428,468],TY=[140,170,198];
S('text',{x:TX[0],y:TY[0],class:'mb-s'},svg).textContent=T('atoms');
[T('start'),T('flask'),T('air')].forEach(function(s,k){S('text',{x:TX[k+1],y:TY[0],'text-anchor':'end',class:'mb-s'},svg).textContent=s});
var cells={};['H','O'].forEach(function(a,r){var y=TY[r+1];S('circle',{cx:TX[0]+10,cy:y-6,r:R[a]*0.8,fill:FILL[a],stroke:ink,'stroke-width':2.5},svg);S('text',{x:TX[0]+26,y:y,class:'mb-l'},svg).textContent=a;
cells[a]=[1,2,3].map(function(k){return S('text',{x:TX[k],y:y,'text-anchor':'end',class:'mb-l'},svg)})});
S('line',{x1:290,x2:470,y1:TY[0]+8,y2:TY[0]+8,stroke:'#D9C9B3','stroke-width':2},svg);
var eq=S('text',{x:376,y:250,'text-anchor':'middle',class:'mb-eq'},svg);eq.textContent='2H₂ + O₂ → 2H₂O';
var eqn=S('text',{x:376,y:276,'text-anchor':'middle',class:'mb-s'},svg);
// slots inside flask
var SLOTS=[[94,206],[132,206],[170,206],[208,206],[110,178],[150,178],[190,178],[128,150],[172,150],[136,122],[166,122],[150,96]];
for(i=SLOTS.length-1;i>0;i--){j=(i*7+3)%(i+1);var tmp=SLOTS[i];SLOTS[i]=SLOTS[j];SLOTS[j]=tmp}
var st={h:4,o:1,lid:'on'},mols,atoms,startMass,reacted,lidOff,escT=0,tw=null,ph=0;
function mk(type,x,y,list){var m={type:type,x:x,y:y,at:[],where:'flask'};SH[type].forEach(function(s){var a=list?list.shift():{t:s[0],el:S('circle',{r:R[s[0]],fill:FILL[s[0]],stroke:ink,'stroke-width':2.5},gM)};m.at.push(a)});return m}
function reset(){while(gM.firstChild)gM.removeChild(gM.firstChild);mols=[];reacted=false;lidOff=st.lid==='off';tw=null;
var k=0;for(i=0;i<st.h;i++){var s=SLOTS[k++];mols.push(mk('H2',s[0],s[1]))}for(i=0;i<st.o;i++){s=SLOTS[k++];mols.push(mk('O2',s[0],s[1]))}
startMass=mass('flask');spark.disabled=false;eqn.textContent='';layout(1);draw()}
function mass(w){var m=0;mols.forEach(function(x){if(x.where===w||(w==='flask'&&x.where==='leaving'))x.at.forEach(function(a){m+=MASS[a.t]})});return m}
function count(w,t){var n=0;mols.forEach(function(x){if(x.where===w||(w==='flask'&&x.where==='leaving'))x.at.forEach(function(a){if(a.t===t)n++})});return n}
function target(m,k){var s=SH[m.type][k],jx=0,jy=0;if(!K.rm&&m.where!=='leaving'){jx=Math.sin(ph*2+m.x)*1.6;jy=Math.cos(ph*1.7+m.y)*1.6}return [m.x+s[1]+jx,m.y+s[2]+jy]}
function layout(){mols.forEach(function(m){m.at.forEach(function(a,k){var p=target(m,k);a.x=p[0];a.y=p[1]})})}
function react(){if(reacted)return;var H=mols.filter(function(m){return m.type==='H2'&&m.where==='flask'}),O=mols.filter(function(m){return m.type==='O2'&&m.where==='flask'});
var r=Math.min(Math.floor(H.length/2),O.length);reacted=true;spark.disabled=true;eqn.textContent=r?T('reactions')+': '+r:T('Not enough to react');if(!r){draw();return}
var used=[],from=[];
for(i=0;i<r;i++){var h1=H[2*i],h2=H[2*i+1],o=O[i];used.push(h1,h2,o);
var hs=h1.at.concat(h2.at),os=o.at,sl=[[h1.x,h1.y],[h2.x,h2.y]];
[[os[0],hs[0],hs[1]],[os[1],hs[2],hs[3]]].forEach(function(trio,k){var w=mk('H2O',sl[k][0],sl[k][1],trio.slice());mols.push(w)})}
mols=mols.filter(function(m){return used.indexOf(m)<0});
var fl=S('circle',{cx:150,cy:170,r:20,fill:C.gold,opacity:.9},gF);setTimeout(function(){fl.remove()},K.rm?200:500);
mols.forEach(function(m){m.at.forEach(function(a){a.fx=a.x;a.fy=a.y})});tw={t:0,d:K.rm?0:1.2};draw()}
var L=K.loop(function(dt){ph+=dt;
if(lidOff&&!tw){escT+=dt;if(escT>0.8){escT=0;var c=mols.filter(function(m){return m.where==='flask'});if(c.length){c.sort(function(a,b){return a.y-b.y});var m=c[0];m.where='leaving';m.p=0;m.sx=m.x;m.sy=m.y;var na=mols.filter(function(x){return x.where!=='flask'}).length-1;m.ex=312+(na%4)*44;m.ey=34+Math.floor(na/4)%3*24}}}
mols.forEach(function(m){if(m.where==='leaving'){m.p=Math.min(1,m.p+dt*(K.rm?9:1.1));var p=m.p,q;if(p<0.5){q=p*2;m.x=m.sx+(150-m.sx)*q;m.y=m.sy+(40-m.sy)*q}else{q=(p-0.5)*2;m.x=150+(m.ex-150)*q;m.y=40+(m.ey-40)*q-Math.sin(q*3.14)*30}if(p>=1){m.where='air';m.x=m.ex;m.y=m.ey}}});
var tgt;if(tw){tw.t+=dt;var f=tw.d?cl(tw.t/tw.d,0,1):1,e=f<.5?2*f*f:1-Math.pow(-2*f+2,2)/2;mols.forEach(function(m){m.at.forEach(function(a,k){tgt=target(m,k);a.x=a.fx+(tgt[0]-a.fx)*e;a.y=a.fy+(tgt[1]-a.fy)*e})});if(f>=1)tw=null}else layout();
draw()});
function draw(){mols.forEach(function(m){m.at.forEach(function(a){a.el.setAttribute('cx',a.x.toFixed(1));a.el.setAttribute('cy',a.y.toFixed(1))})});
var mf=mass('flask');lcd.textContent=mf+' u';lid.setAttribute('transform',lidOff?'translate(130,-8) rotate(25 150 29)':'');
['H','O'].forEach(function(t){var s=t==='H'?st.h*2:st.o*2;cells[t][0].textContent=s;cells[t][1].textContent=count('flask',t);cells[t][2].textContent=count('air',t)});
oS(startMass+' u');oN(mf+' u'+(mf===startMass?' ✓':' ↓'));
var c={H2:0,O2:0,H2O:0};mols.forEach(function(m){if(m.where!=='air')c[m.type]++});oM('H₂ '+c.H2+' · O₂ '+c.O2+' · H₂O '+c.H2O);
if(reacted&&!tw&&!lidOff&&c.H2+c.O2===0&&mf===startMass)K.win(T('Nothing left over, and not one atom of mass was lost!'))}
var r1=K.row(),r2=K.row(),bw;
K.slider(r1,{label:T('Hydrogen molecules (H₂)'),min:1,max:6,val:st.h,on:function(v){st.h=v;reset()}});
K.slider(r1,{label:T('Oxygen molecules (O₂)'),min:1,max:3,val:st.o,on:function(v){st.o=v;reset()}});
K.seg(r2,T('Lid'),[['on',T('Lid on (closed)')],['off',T('Lid off (open)')]],st.lid,function(v){st.lid=v;lidOff=v==='off';draw()});
bw=H('div',{class:'mzx-s-btns'},r2);var spark=K.btn(bw,'⚡ '+T('Spark!'),react);K.btn(bw,'↺ '+T('Reset'),reset,'mzx-s-alt');
var oS=K.out(T('Mass at start')),oN=K.out(T('Mass on scale now')),oM=K.out(T('Molecules in the flask'));
H('p',{class:'mzx-s-lead',style:'margin:.5rem 0 0!important;font-size:.85rem'},K.outs.parentNode.insertBefore(H('div'),K.task),T('Atom masses: H = 1 u, O = 16 u (u = atomic mass unit).'));
reset();L.play();

};})();
