/* s-punnett: build a Punnett square, see ratios, then breed random offspring (Grade 8 heredity) */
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

window.MZX['s-punnett']=function(el,api){var T=api.T;
var K=kit(el,api,'s-punnett',{vb:'0 0 480 270',
lead:T('Click a parent\'s letters to change its alleles. The Punnett square shows every possible offspring. Then breed some real (random) offspring.'),
alt:T('A Punnett square with pea plant offspring and a tally of random offspring.'),
task:T('Choose parents that give a 50% chance of the recessive look (white flowers or wrinkled seeds).'),
notice:T('Each box in the square is one equally likely combination, so the square gives probabilities. With only a few offspring the real counts wobbled away from the expected ratio, but with 100 offspring they came close.'),
css:'.mzx-s-punnett .pu-l{font-size:16px}.mzx-s-punnett .pu-s{font-size:13px;fill:#6E5A48}.mzx-s-punnett .pu-big{font-size:22px}.mzx-s-punnett .pu-al{display:flex;align-items:center;gap:.35rem;font-weight:800}.mzx-s-punnett .pu-al button{font:800 1.15rem var(--font-display,system-ui);width:44px;height:44px;border:2.5px solid #2A1A0D;border-radius:12px;background:#fff;cursor:pointer;box-shadow:2px 2px 0 #2A1A0D}.mzx-s-punnett .pu-al button.dom{background:#FFC55E}@media (max-width:560px){.mzx-s-punnett .pu-s{font-size:15px}.mzx-s-punnett .pu-l{font-size:18px}}'});
var svg=K.svg,C=K.C,ink=C.ink,i;
var TR={fl:{D:'P',r:'p',dom:T('purple flowers'),rec:T('white flowers'),c:['#8E5BB5','#FFFFFF']},sd:{D:'R',r:'r',dom:T('round seeds'),rec:T('wrinkled seeds'),c:[C.bamboo,C.bamboo]}};
var st={tr:'fl',p1:[1,0],p2:[1,0]},kids=[];
function pheno(g,x,y,s,par){var t=TR[st.tr],dom=g>0,gg=S('g',{transform:'translate('+x+','+y+') scale('+s+')'},par);
if(st.tr==='fl'){for(var k=0;k<5;k++)S('ellipse',{cx:0,cy:-7,rx:5,ry:8,transform:'rotate('+k*72+')',fill:dom?t.c[0]:t.c[1],stroke:ink,'stroke-width':2},gg);S('circle',{r:3.5,fill:C.gold,stroke:ink,'stroke-width':1.5},gg)}
else{if(dom)S('circle',{r:10,fill:C.bamboo,stroke:ink,'stroke-width':2.5},gg);else S('path',{d:'M-10 0Q-8 -10 0 -9Q4 -12 8 -6Q12 0 8 6Q4 11 -2 9Q-10 8 -10 0Z',fill:'#C9C36A',stroke:ink,'stroke-width':2.5},gg);if(!dom)S('path',{d:'M-4 -4q3 2 1 6M3 -5q-2 4 2 7',fill:'none',stroke:ink,'stroke-width':1.5},gg)}return gg}
var GX=92,GY=78,CW=78,CH=66,gSq=S('g',{},svg),gR=S('g',{},svg);
S('text',{x:GX+CW,y:22,'text-anchor':'middle',class:'pu-l'},svg).textContent=T('Parent 1');
S('text',{x:24,y:GY+CH,'text-anchor':'middle',class:'pu-l',transform:'rotate(-90 24 '+(GY+CH)+')'},svg).textContent=T('Parent 2');
S('line',{x1:262,x2:262,y1:12,y2:258,stroke:'#E3D6C3','stroke-width':2},svg);
function letter(a){return a?TR[st.tr].D:TR[st.tr].r}
function geno(a,b){return a>=b?letter(a)+letter(b):letter(b)+letter(a)}
function drawSq(){while(gSq.firstChild)gSq.removeChild(gSq.firstChild);
for(i=0;i<2;i++){var hx=GX+i*CW+CW/2;S('circle',{cx:hx,cy:GY-22,r:16,fill:st.p1[i]?C.gold:'#fff',stroke:ink,'stroke-width':2.5},gSq);S('text',{x:hx,y:GY-15,'text-anchor':'middle',class:'pu-big'},gSq).textContent=letter(st.p1[i]);
var hy=GY+i*CH+CH/2;S('circle',{cx:GX-22,cy:hy,r:16,fill:st.p2[i]?C.gold:'#fff',stroke:ink,'stroke-width':2.5},gSq);S('text',{x:GX-22,y:hy+7,'text-anchor':'middle',class:'pu-big'},gSq).textContent=letter(st.p2[i])}
for(var r=0;r<2;r++)for(var c=0;c<2;c++){var g=st.p1[c]+st.p2[r],x=GX+c*CW,y=GY+r*CH;S('rect',{x:x,y:y,width:CW,height:CH,fill:g?'#FFF3D6':'#F1ECF6',stroke:ink,'stroke-width':3},gSq);
S('text',{x:x+CW/2,y:y+24,'text-anchor':'middle',class:'pu-big'},gSq).textContent=geno(st.p1[c],st.p2[r]);pheno(g,x+CW/2,y+46,1,gSq)}
var tt=S('text',{x:GX+CW,y:GY+2*CH+24,'text-anchor':'middle',class:'pu-s'},gSq);tt.textContent=T('each box = 25% chance')}
function probs(){var n=0,gs={};for(var a=0;a<2;a++)for(var b=0;b<2;b++){var g=geno(st.p1[a],st.p2[b]);gs[g]=(gs[g]||0)+1;if(st.p1[a]+st.p2[b])n++}return {dom:n/4,gs:gs}}
function drawR(){while(gR.firstChild)gR.removeChild(gR.firstChild);var p=probs(),t=TR[st.tr],X=278,W=186;
S('text',{x:X,y:26,class:'pu-s'},gR).textContent=T('Expected');bar(X,34,W,p.dom,4,null);
var nd=kids.filter(function(k){return k}).length,n=kids.length;S('text',{x:X,y:92,class:'pu-s'},gR).textContent=T('Your offspring')+': '+n;
if(n)bar(X,100,W,nd/n,null,[nd,n-nd]);else S('text',{x:X,y:120,class:'pu-s'},gR).textContent=T('Press a Breed button');
for(var k=0;k<Math.min(n,100);k++){var cx=X+8+(k%10)*18.5,cy=152+Math.floor(k/10)*11.4;
if(st.tr==='fl')S('circle',{cx:cx,cy:cy,r:5,fill:kids[k]?t.c[0]:'#fff',stroke:ink,'stroke-width':1.5},gR);else S('circle',{cx:cx,cy:cy,r:5,fill:kids[k]?C.bamboo:'#C9C36A',stroke:ink,'stroke-width':1.5,'stroke-dasharray':kids[k]?'':'2 1.5'},gR)}}
function bar(x,y,w,f,den,cnt){var t=TR[st.tr],wd=w*f;S('rect',{x:x,y:y,width:w,height:26,rx:7,fill:st.tr==='fl'?'#fff':'#E6E2A8',stroke:ink,'stroke-width':2.5},gR);
if(wd>0)S('rect',{x:x,y:y,width:wd,height:26,rx:7,fill:st.tr==='fl'?t.c[0]:C.bamboo,stroke:ink,'stroke-width':2.5},gR);
var lab=cnt?cnt[0]+' : '+cnt[1]:(f*4)+' : '+(4-f*4);S('text',{x:x+w/2,y:y+18,'text-anchor':'middle',class:'pu-l',style:'paint-order:stroke;stroke:#fff;stroke-width:4px'},gR).textContent=lab;S('text',{x:x+w,y:y+42,'text-anchor':'end',class:'pu-s'},gR).textContent=Math.round(f*100)+'% '+t.dom}
// controls
var r0=K.row(),r1=K.row(),r2=H('div',{class:'mzx-s-btns'},K.ctr);
K.seg(r0,T('Trait (pea plants)'),[['fl',T('Flower colour: P purple, p white')],['sd',T('Seed shape: R round, r wrinkled')]],st.tr,function(v){st.tr=v;kids=[];all()});
var AB=[];[['p1',T('Parent 1')],['p2',T('Parent 2')]].forEach(function(pp){var w=H('div',{class:'pu-al'},r1);H('span',null,w,pp[1]+':');[0,1].forEach(function(k){var b=H('button',{type:'button'},w);b.addEventListener('click',function(){st[pp[0]][k]^=1;kids=[];all()});AB.push([b,pp[0],k])});var ph=H('span',{style:'font-weight:700;font-size:.85rem;color:#6E5A48'},w);AB.push([ph,pp[0],-1])});
[1,10,100].forEach(function(n){K.btn(r2,'🌱 '+T('Breed')+' '+n,function(){for(var k=0;k<n;k++){if(kids.length>=100)kids.shift();kids.push(st.p1[Math.random()*2|0]+st.p2[Math.random()*2|0]>0)}drawR()})});
K.btn(r2,T('Clear'),function(){kids=[];drawR()},'mzx-s-alt');
var oG=K.out(T('Genotypes')),oP=K.out(T('Looks (phenotypes)'));
function all(){var t=TR[st.tr];AB.forEach(function(a){var g=st[a[1]];if(a[2]<0){a[0].textContent=geno(g[0],g[1])+' → '+(g[0]+g[1]?t.dom:t.rec);return}var on=g[a[2]];a[0].textContent=letter(on);a[0].className=on?'dom':'';a[0].setAttribute('aria-label',(a[1]==='p1'?T('Parent 1'):T('Parent 2'))+' '+T('allele')+' '+(a[2]+1)+': '+letter(on))});
drawSq();drawR();var p=probs();oG(Object.keys(p.gs).sort().map(function(k){return p.gs[k]+' '+k}).join(' : '));oP(p.dom*4+' '+t.dom+' : '+(4-p.dom*4)+' '+t.rec);
if(p.dom===0.5)K.win(T('50%! A hybrid crossed with a recessive parent gives a 1 : 1 ratio.'))}
all();

};})();
