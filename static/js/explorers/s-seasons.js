/* s-seasons: Earth's tilted orbit, noon Sun height and day length for a chosen latitude (Grade 8 seasons) */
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

window.MZX['s-seasons']=function(el,api){var T=api.T;
var K=kit(el,api,'s-seasons',{vb:'0 0 480 300',
lead:T('Drag Earth around its orbit or use the date slider. Pick a latitude and see how high the noon Sun climbs and how long the day lasts.'),
alt:T('Earth orbiting the Sun with a tilted axis, beside a view of the noon Sun from the ground.'),
task:T('Move to 35° S (like Sydney or Cape Town). Find the date when the noon Sun is highest there.'),
notice:T('In summer the noon Sun is higher, so sunlight is concentrated on a smaller area, and the days are longer. The two hemispheres have opposite seasons. With 0° tilt every date looked the same, so the tilt causes the seasons, not the distance. Earth is actually closest to the Sun in early January.'),
css:'.mzx-s-seasons .se-l{font-size:15px}.mzx-s-seasons .se-s{font-size:13px;fill:#6E5A48}@media (max-width:560px){.mzx-s-seasons .se-s{font-size:15px}.mzx-s-seasons .se-l{font-size:17px}}'});
var svg=K.svg,C=K.C,ink=C.ink,i,D2R=Math.PI/180;
var st={d:172,lat:40,tilt:23.5},CX=128,CY=150,RX=108,RY=52;
S('rect',{width:254,height:300,fill:'#1F2A44'},svg);
for(i=0;i<40;i++)S('circle',{cx:(i*97)%250,cy:(i*61)%296,r:i%3?0.8:1.4,fill:'#fff',opacity:.7},svg);
S('ellipse',{cx:CX,cy:CY,rx:RX,ry:RY,fill:'none',stroke:'#9FB3D9','stroke-width':2,'stroke-dasharray':'5 6'},svg);
[[-1,0],[0,1],[1,0],[0,-1]].forEach(function(m,k){var tx=S('text',{x:CX+m[0]*RX,y:CY+(m[0]?32:m[1]*(RY+10)+(m[1]>0?14:-4)),'text-anchor':m[0]<0?'start':m[0]>0?'end':'middle',class:'se-s',style:'fill:#C9D6EE'},svg);
tx.textContent=new Date(2026,[5,8,11,2][k],21).toLocaleDateString(undefined,{month:'short'})});
var sunG=S('g',{transform:'translate('+CX+','+CY+')'},svg);for(i=0;i<8;i++)S('line',{x1:0,y1:-24,x2:0,y2:-31,transform:'rotate('+i*45+')',stroke:C.gold,'stroke-width':3,'stroke-linecap':'round'},sunG);S('circle',{r:19,fill:C.gold,stroke:ink,'stroke-width':3},sunG);
var earth=S('g',{class:'mzx-s-drag',tabindex:0,role:'slider','aria-label':T('Earth position in its orbit')},svg);
S('circle',{r:26,fill:'transparent'},earth);S('circle',{r:15,fill:C.sky,stroke:ink,'stroke-width':3},earth);
var land=S('path',{d:'M-8 -8q6 -4 10 2t-2 8q-6 2 -8 -4zM4 4q5 0 6 5q-4 3 -7 -1z',fill:C.jade},earth);
var night=S('path',{fill:'#0E1526',opacity:.62},earth),axis=S('line',{stroke:ink,'stroke-width':3,'stroke-linecap':'round'},earth),axisN=S('text',{class:'se-s',style:'fill:#fff;font-size:12px','text-anchor':'middle'},earth);
S('circle',{r:15,fill:'none',stroke:ink,'stroke-width':3},earth);
// right panel
S('rect',{x:254,width:226,height:300,fill:'#EAF6FD'},svg);S('rect',{x:254,y:236,width:226,height:64,fill:C.bamboo},svg);S('line',{x1:254,x2:480,y1:236,y2:236,stroke:ink,'stroke-width':3},svg);
var title=S('text',{x:367,y:22,'text-anchor':'middle',class:'se-l'},svg);
S('rect',{x:270,y:32,width:194,height:16,rx:8,fill:'#22305A',stroke:ink,'stroke-width':2},svg);var dayB=S('rect',{y:34,height:12,rx:6,fill:C.gold},svg);var dayT=S('text',{x:367,y:66,'text-anchor':'middle',class:'se-s'},svg);
var OX=316,beam=S('path',{fill:C.gold,opacity:.35},svg),patch=S('line',{y1:237,y2:237,stroke:C.orange,'stroke-width':7,'stroke-linecap':'round'},svg);
var arc=S('path',{fill:'none',stroke:ink,'stroke-width':2.5},svg),angT=S('text',{class:'se-l'},svg),nsun=S('circle',{r:13,fill:C.gold,stroke:ink,'stroke-width':3},svg);
var pr=S('g',{transform:'translate('+OX+',236)'},svg);S('circle',{cy:-26,r:6,fill:C.peach,stroke:ink,'stroke-width':2.5},pr);S('path',{d:'M0 -20V-8M-7 -15H7M0 -8L-5 0M0 -8L5 0',stroke:ink,'stroke-width':2.5,fill:'none','stroke-linecap':'round'},pr);
var spread=S('text',{x:367,y:262,'text-anchor':'middle',class:'se-s',style:'fill:#2A1A0D'},svg),polar=S('text',{x:367,y:150,'text-anchor':'middle',class:'se-l'},svg);
function dec(){return -st.tilt*Math.cos(2*Math.PI*(st.d+10)/365)}
function noon(){var a=90-Math.abs(st.lat-dec());return a}
function dayLen(){var x=-Math.tan(st.lat*D2R)*Math.tan(dec()*D2R);if(x>=1)return 0;if(x<=-1)return 24;return 2*Math.acos(x)/D2R/15}
function latS(v){return Math.abs(v)+'° '+(v>0?T('N'):v<0?T('S'):'')}
function dateS(d){return new Date(2026,0,1+Math.round(d)).toLocaleDateString(undefined,{day:'numeric',month:'short'})}
function season(){if(st.tilt<1)return T('No seasons');var m=(st.d-79+365)%365,q=Math.floor(m/91.3),N=[T('Spring'),T('Summer'),T('Autumn'),T('Winter')],k=st.lat>=0?q:(q+2)%4;return N[Math.min(3,k)]}
function draw(){var th=Math.PI+2*Math.PI*(st.d-172)/365,ex=CX+RX*Math.cos(th),ey=CY-RY*Math.sin(th);earth.setAttribute('transform','translate('+ex.toFixed(1)+','+ey.toFixed(1)+')');
var ph=Math.atan2(CY-ey,CX-ex),r=15,a1=ph+Math.PI/2,a2=ph-Math.PI/2;night.setAttribute('d','M'+(r*Math.cos(a1)).toFixed(2)+' '+(r*Math.sin(a1)).toFixed(2)+'A'+r+' '+r+' 0 0 1 '+(r*Math.cos(a2)).toFixed(2)+' '+(r*Math.sin(a2)).toFixed(2)+'Z');
var tx=Math.sin(st.tilt*D2R),ty=-Math.cos(st.tilt*D2R);axis.setAttribute('x1',-tx*24);axis.setAttribute('y1',-ty*24);axis.setAttribute('x2',tx*24);axis.setAttribute('y2',ty*24);axisN.setAttribute('x',tx*32);axisN.setAttribute('y',ty*32+4);axisN.textContent='N';
earth.setAttribute('aria-valuetext',dateS(st.d));
var al=noon(),dl=dayLen();title.textContent=T('Noon at')+' '+latS(st.lat)+', '+dateS(st.d);
var w=194*dl/24;dayB.setAttribute('x',367-w/2);dayB.setAttribute('width',Math.max(0,w));dayT.textContent=T('daylight')+' '+nf(dl,1)+' h · '+T('night')+' '+nf(24-dl,1)+' h';
var show=al>0.5;[beam,patch,arc,angT,nsun].forEach(function(e){e.style.display=show?'':'none'});polar.textContent=show?'':T('The Sun stays below the horizon');
if(show){var A=(al>90?180-al:al)*D2R,R=140,ux=Math.cos(A),uy=-Math.sin(A),sx=OX+R*ux,sy=236+R*uy,L=16/Math.sin(Math.max(A,0.08));
nsun.setAttribute('cx',sx);nsun.setAttribute('cy',sy);beam.setAttribute('d','M'+(OX-L)+' 236L'+(OX+L)+' 236L'+(OX+L+ux*R)+' '+(236+uy*R)+'L'+(OX-L+ux*R)+' '+(236+uy*R)+'Z');
patch.setAttribute('x1',Math.max(258,OX-L));patch.setAttribute('x2',Math.min(476,OX+L));
var ar=34;arc.setAttribute('d','M'+(OX+ar)+' 236A'+ar+' '+ar+' 0 0 0 '+(OX+ar*Math.cos(A)).toFixed(1)+' '+(236-ar*Math.sin(A)).toFixed(1));
angT.setAttribute('x',OX+(ar+10)*Math.cos(A/2)+2);angT.setAttribute('y',236-(ar+10)*Math.sin(A/2)+6);angT.setAttribute('text-anchor','start');angT.textContent=nf(al,0)+'°';spread.textContent=T('sunlight spread')+' ×'+nf(1/Math.sin(Math.max(A,0.01)),1)}else spread.textContent='';
oA(show?nf(al,0)+'°':T('below horizon'));oD(nf(dl,1)+' h');oS(season());oR(nf(149.6*(1-0.0167*Math.cos(2*Math.PI*(st.d-3)/365)),1)+' '+T('million km'));
if(st.lat<=-30&&st.tilt>=20&&Math.abs(st.d-354)<=10)K.win(T('December! When it is summer in the south, the noon Sun is highest there.'))}
var r1=K.row(),r2=K.row();
var sD=K.slider(r1,{label:T('Date'),min:0,max:364,val:st.d,fmt:dateS,on:function(v){st.d=v;draw()}});
K.slider(r1,{label:T('Latitude'),min:-66,max:66,val:st.lat,fmt:latS,on:function(v){st.lat=v;draw()}});
K.slider(r2,{label:T('Tilt of Earth\'s axis'),min:0,max:35,step:0.5,val:st.tilt,fmt:function(v){return nf(v,1)+'°'},on:function(v){st.tilt=v;draw()}});
var L=K.loop(function(dt){st.d=(st.d+dt*40)%365;sD.set(Math.floor(st.d));draw()}),bw=H('div',{class:'mzx-s-btns'},r2),pb=K.playBtn(bw,L);
var oA=K.out(T('Noon Sun height')),oD=K.out(T('Day length')),oS=K.out(T('Season here')),oR=K.out(T('Distance from Sun'));
drag(svg,earth,function(p,ph){if(ph!==1&&ph!==0)return;L.pause();pb.sync();var th=Math.atan2(-(p.y-CY)/RY,(p.x-CX)/RX),d=172+(th-Math.PI)/(2*Math.PI)*365;st.d=Math.round(((d%365)+365)%365);sD.set(st.d);draw()});
earth.addEventListener('keydown',function(e){var k={ArrowRight:5,ArrowUp:5,ArrowLeft:-5,ArrowDown:-5}[e.key];if(!k)return;e.preventDefault();st.d=(st.d+k+365)%365;sD.set(st.d);draw()});
draw();

};})();
