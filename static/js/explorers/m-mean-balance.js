window.MZX=window.MZX||{};window.MZX['m-mean-balance']=function(el,api){
var NS='http://www.w3.org/2000/svg',C=api.colors,T=api.T,INK=C.ink;
function S(p,t,a){var e=document.createElementNS(NS,t);if(a)for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
function H(p,t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;if(p)p.appendChild(e);return e}
function tx(p,x,y,s,a){a=a||{};var fs=a['font-size']||14;delete a['font-size'];var e=S(p,'text',a);if(a.fill)e.style.fill=a.fill;e.style.fontSize='calc('+fs+'px * var(--ks,1))';e.setAttribute('x',x);e.setAttribute('y',y);e.textContent=s;return e}
function mksvg(p,w,h,lab){var s=S(p,'svg',{viewBox:'0 0 '+w+' '+h,role:'img','aria-label':lab});function f(){var r=s.getBoundingClientRect().width;if(r){var v=Math.max(1,Math.min(1.7,.9*w/r));if(Math.abs(v-(s.ks||1))>.01){s.ks=v;s.style.setProperty('--ks',v.toFixed(3));s.redraw&&s.redraw()}}}if(window.ResizeObserver)new ResizeObserver(f).observe(s);setTimeout(f,0);return s}
function css(id,s){if(!document.getElementById(id)){var x=document.createElement('style');x.id=id;x.textContent=s;document.head.appendChild(x)}}
function P(svg,e,g){var p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform((g||svg).getScreenCTM().inverse())}
function drag(svg,n,mv,g,end){n.classList.add('k-grab');n.addEventListener('pointerdown',function(e){e.preventDefault();try{n.setPointerCapture(e.pointerId)}catch(_){}n.classList.add('k-on');var m=function(v){mv(P(svg,v,g))},u=function(){n.classList.remove('k-on');n.removeEventListener('pointermove',m);n.removeEventListener('pointerup',u);n.removeEventListener('pointercancel',u);end&&end()};n.addEventListener('pointermove',m);n.addEventListener('pointerup',u);n.addEventListener('pointercancel',u);m(e)})}
function keys(n,lab,fn){n.setAttribute('tabindex','0');n.setAttribute('role','slider');n.setAttribute('aria-label',lab);n.addEventListener('keydown',function(e){var d={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];if(d){e.preventDefault();fn(d[0],d[1])}})}
function fmt(v,d){d=d==null?2:d;var r=Math.round(v*Math.pow(10,d))/Math.pow(10,d);return String(r).replace('-','−')}
function cl(v,a,b){return Math.max(a,Math.min(b,v))}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=b;b=a%b;a=t}return a||1}
function rng(p,lab,mn,mx,st,v,on,show){var w=H(p,'label','mzx-ctrl');var t=H(w,'span','',lab+' ');var o=H(t,'b','k-val');var i=H(w,'input');i.type='range';i.min=mn;i.max=mx;i.step=st;i.value=v;var f=function(){o.textContent=show?show(+i.value):fmt(+i.value);on(+i.value)};i.addEventListener('input',f);i.set=function(x){i.value=x;o.textContent=show?show(+i.value):fmt(+i.value)};i.set(v);return i}
function stp(p,lab,get,set,mn,mx){var w=H(p,'div','k-step');H(w,'span','k-lab',lab);var a=H(w,'button','k-sb','−'),o=H(w,'b','k-sv'),b=H(w,'button','k-sb','+');a.type=b.type='button';a.setAttribute('aria-label',lab+' − 1');b.setAttribute('aria-label',lab+' + 1');function r(){o.textContent=get();a.disabled=get()<=mn;b.disabled=get()>=mx}a.onclick=function(){set(get()-1);r()};b.onclick=function(){set(get()+1);r()};r();w.refresh=r;return w}
function handle(p,lab,fn,col,r){var g=S(p,'g',{'class':'k-hd'});var c=S(g,'circle',{r:r||10,fill:col||'#fff',stroke:INK,'stroke-width':3});c.style.r='calc('+(r||10)+'px * var(--ks,1))';var h=S(g,'circle',{r:24,fill:'transparent','class':'k-hit'});keys(g,lab,fn);return g}
function btn(p,lab,fn){var b=H(p,'button','mzx-btn',lab);b.type='button';b.onclick=fn;return b}
function task(p,html){var d=H(p,'div','mzx-task');H(d,'span','k-try',T('Try this:')+' ');var s=H(d,'span','',html);var ok=false;return{el:d,set:function(h){s.innerHTML=h},win:function(msg){if(ok)return;ok=true;d.classList.add('k-ok');s.innerHTML='✔ '+msg;api.done(el,msg)},reset:function(h){ok=false;d.classList.remove('k-ok');s.innerHTML=h},get ok(){return ok}}}
function note(p,s){var d=H(p,'details','k-note');H(d,'summary','',T('What did you notice?'));H(d,'p','',s);return d}
function head(p,s){return H(p,'p','k-h',s)}
function arrowDefs(svg,id,col){var d=S(svg,'defs');var m=S(d,'marker',{id:id,viewBox:'0 0 10 10',refX:'7',refY:'5',markerWidth:'4.2',markerHeight:'4.2',orient:'auto-start-reverse'});S(m,'path',{d:'M0 0L10 5L0 10z',fill:col,stroke:INK,'stroke-width':1.2});return d}
css('mzx-m-kit','.mzx-m-kit{font-family:var(--font-body,system-ui);color:#2A1A0D;line-height:1.4}.mzx-m-kit .k-h{font:800 1.08rem/1.3 var(--font-display,system-ui);margin:0 0 .55rem;color:#2A1A0D}.mzx-m-kit svg{max-width:620px;margin:.2rem auto .5rem;overflow:visible}.mzx-m-kit svg text{font-family:var(--font-body,system-ui);fill:#2A1A0D;font-weight:700;pointer-events:none}.mzx-m-kit .k-hd:hover>circle:first-child,.mzx-m-kit .k-hd.k-on>circle:first-child{stroke-width:4;filter:brightness(1.08)}.mzx-m-kit .k-hit{r:calc(24px * var(--ks,1))}.mzx-m-kit .k-grab{cursor:grab;touch-action:none}.mzx-m-kit .k-grab.k-on{cursor:grabbing}.mzx-m-kit [tabindex]:focus{outline:none}.mzx-m-kit [tabindex]:focus-visible{outline:3px solid #2C6E91;outline-offset:3px}.mzx-m-kit g[tabindex]:focus-visible>*:first-child{stroke:#2C6E91}.mzx-m-kit .mzx-row{margin:.35rem 0}.mzx-m-kit .mzx-ctrl{color:#2A1A0D}.mzx-m-kit .mzx-ctrl .k-val{font-family:var(--font-display,system-ui)}.mzx-m-kit .k-step{display:inline-flex;align-items:center;gap:.35rem;background:#fff;border:2px solid #2A1A0D;border-radius:12px;padding:.2rem .35rem}.mzx-m-kit .k-lab{font:800 .78rem var(--font-body,system-ui);letter-spacing:.03em;color:#5a4636;margin-right:.15rem}.mzx-m-kit .k-sb{width:1.9rem;height:1.9rem;border:2px solid #2A1A0D;border-radius:9px;background:#FFC55E;color:#2A1A0D;font:800 1.05rem/1 var(--font-body,system-ui);cursor:pointer;padding:0}.mzx-m-kit .k-sb:disabled{opacity:.35;cursor:default}.mzx-m-kit .k-sv{min-width:1.6rem;text-align:center;font:800 1.1rem var(--font-display,system-ui)}.mzx-m-kit .mzx-out{color:#2A1A0D;font-size:1.05rem}.mzx-m-kit .mzx-out small{font:700 .8rem var(--font-body,system-ui);color:#5a4636}.mzx-m-kit .mzx-task{color:#2A1A0D;transition:background .3s}.mzx-m-kit .mzx-task.k-ok{background:#B6CF4C}.mzx-m-kit .k-try{font-weight:800}.mzx-m-kit .k-note{margin-top:.6rem;border:2px dashed #2A1A0D;border-radius:12px;padding:.4rem .75rem;background:#fff;color:#2A1A0D}.mzx-m-kit .k-note summary{cursor:pointer;font-weight:800}.mzx-m-kit .k-note p{margin:.35rem 0 .1rem}.mzx-m-kit .mzx-btn{margin:0}.mzx-m-kit .mzx-btn[aria-pressed=true]{background:#ED7100;color:#fff}.mzx-m-kit .k-eq{font:800 1.15rem var(--font-display,system-ui);text-align:center;margin:.2rem 0}.mzx-m-kit .nw{white-space:nowrap}.mzx-m-kit .k-eq .o{color:#C25E00}.mzx-m-kit .k-eq .b{color:#2C6E91}.mzx-m-kit .k-eq .j{color:#0F7C63}');
el.classList.add('mzx-m-kit');
el.classList.add('mzx-m-mean-balance');
var d=[4,8,6,10,7],f=3,ang=0,tgt=0,raf=0,phase=0,by=150;
head(el,T('The data sit on a see-saw. Drag the ▲ to find the balance point, and drag the dots to change the data.'));
var svg=mksvg(el,480,236,T('Dot plot on a balance beam'));
function X(v){return 40+v*40}
S(svg,'line',{x1:10,y1:196,x2:470,y2:196,stroke:INK,'stroke-width':3,'stroke-linecap':'round'});
var beam=S(svg,'g');
S(beam,'rect',{x:22,y:by,width:436,height:12,rx:6,fill:C.bronze,stroke:INK,'stroke-width':3});
for(var v=0;v<=10;v++){S(beam,'line',{x1:X(v),y1:by+2,x2:X(v),y2:by+10,stroke:'#fff','stroke-width':2});tx(beam,X(v),by+30,v,{'text-anchor':'middle','font-size':13})}
var mk=S(beam,'g'),dg=S(beam,'g');
var fu=S(svg,'g',{'class':'k-hd'});S(fu,'path',{d:'M0 0 L-20 34 H20Z',fill:C.jade,stroke:INK,'stroke-width':3,'stroke-linejoin':'round'});S(fu,'rect',{x:-26,y:-4,width:52,height:44,fill:'transparent'});
keys(fu,T('Balance point'),function(x,y){f=cl(Math.round((f+(x||y)*.2)*5)/5,0,10);draw()});
drag(svg,fu,function(q){f=cl(Math.round((q.x-40)/40*5)/5,0,10);draw()});
var out=H(el,'p','k-eq'),info=H(el,'p','');info.style.cssText='text-align:center;font-weight:800;margin:.1rem 0;color:#5a4636';
var tk=task(el,'');
note(el,T('The beam balances exactly at the mean: the distances of the dots on the left of it add up to the distances on the right. Drag one dot to 10 and watch how far one outlier pulls the mean.'));
var dots=d.map(function(_,i){var g=S(dg,'g',{'class':'k-hd'});S(g,'circle',{r:11,fill:C.orange,stroke:INK,'stroke-width':3});S(g,'circle',{r:20,fill:'transparent'});
keys(g,T('Data value')+' '+(i+1),function(x,y){d[i]=cl(d[i]+(x||y),0,10);draw()});drag(svg,g,function(q){d[i]=cl(Math.round((q.x-40)/40),0,10);draw()},beam);return g});
function draw(){var n=d.length,sum=d.reduce(function(a,b){return a+b},0),m=sum/n,tq=d.reduce(function(a,b){return a+b-f},0),bal=Math.abs(tq)<1e-9;
var arm=tq>0?458-X(f):X(f)-22,mA=Math.min(8,Math.asin(Math.min(1,30/Math.max(arm,1)))*180/Math.PI);tgt=cl(tq*1.2,-mA,mA);var cnt={};
d.forEach(function(v,i){var k=cnt[v]=(cnt[v]||0)+1;dots[i].setAttribute('transform','translate('+X(v)+','+(by-12-(k-1)*23)+')');dots[i].setAttribute('aria-valuenow',v)});
fu.setAttribute('transform','translate('+X(f)+','+(by+12)+')');fu.setAttribute('aria-valuetext',fmt(f,1));
mk.innerHTML='';if(bal){S(mk,'line',{x1:X(m),y1:by-6,x2:X(m),y2:20,stroke:C.jade,'stroke-width':3,'stroke-dasharray':'6 4'});tx(mk,X(m),16,T('mean')+' = '+fmt(m),{'text-anchor':'middle','font-size':15,fill:'#0F7C63'})}
out.innerHTML='<span class="nw">'+d.join(' + ')+' = '+sum+'</span> &nbsp;→&nbsp; <span class="nw">'+sum+' ÷ '+n+' = <span class="j">'+(phase||bal?fmt(m):'?')+'</span></span>';
info.textContent=bal?'⚖️ '+T('Balanced!'):(tq>0?T('Tips right: move the ▲ right'):T('Tips left: move the ▲ left'));
if(phase===0){tk.set(T('Step 1: drag the green ▲ until the beam <b>balances</b>.'));if(bal){phase=1}}
if(phase===1&&!tk.ok){tk.set(T('Step 2: move the dots so the mean is <b>6</b>, but with <b>no dot on 6</b>.'));if(m===6&&d.indexOf(6)<0&&bal)tk.win(T('Mean 6 with no 6 in the data: the mean is a balance point, not always a data value.'));else if(m===6&&d.indexOf(6)<0)tk.set(T('Mean 6, no dot on 6. Now balance the beam to check!'))}
anim()}
function anim(){if(api.reduced()){ang=tgt;rot();return}cancelAnimationFrame(raf);(function k(){ang+=(tgt-ang)*.18;rot();if(Math.abs(tgt-ang)>.05)raf=requestAnimationFrame(k);else{ang=tgt;rot()}})()}
function rot(){beam.setAttribute('transform','rotate('+ang.toFixed(2)+' '+X(f)+' '+(by+12)+')')}
draw()};
