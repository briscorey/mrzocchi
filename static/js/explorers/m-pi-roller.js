window.MZX=window.MZX||{};window.MZX['m-pi-roller']=function(el,api){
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
el.classList.add('mzx-m-pi-roller');
var d=2,t=0,s=28,x0=60,gy=160,anim=0,PI=Math.PI;
head(el,T('Roll the wheel one full turn. The orange track is its circumference. How many diameters fit along it?'));
var svg=mksvg(el,480,222,T('A circle rolling along a line'));
var dm=S(svg,'g');
S(svg,'line',{x1:10,y1:gy,x2:470,y2:gy,stroke:INK,'stroke-width':3,'stroke-linecap':'round'});
var tr=S(svg,'line',{y1:gy,y2:gy,stroke:C.orange,'stroke-width':7,'stroke-linecap':'round'});
var fin=S(svg,'g');
var wh=S(svg,'g'),cir=S(wh,'circle',{fill:'#fff',stroke:C.orange,'stroke-width':5}),dia=S(wh,'line',{stroke:C.blue,'stroke-width':4,'stroke-linecap':'round'}),hub=S(wh,'circle',{r:4,fill:INK}),dot=S(wh,'circle',{r:6,fill:C.red,stroke:INK,'stroke-width':2});
var row=H(el,'div','mzx-row');
var sd=rng(row,T('Diameter')+' d =',1,4,.5,d,function(v){d=v;t=0;sr.set(0);draw()});
var sr=rng(row,T('Roll'),0,100,1,0,function(v){t=v/100;draw()},function(v){return v+'%'});
var go=btn(row,'',function(){var to=t<1?1:0;if(api.reduced()){t=to;sr.set(t*100);draw();return}cancelAnimationFrame(anim);var f=t,st=performance.now(),dur=1600;(function k(n){var q=Math.min(1,(n-st)/dur);q=q<.5?2*q*q:1-Math.pow(-2*q+2,2)/2;t=f+(to-f)*q;sr.set(Math.round(t*100));draw();if(q<1)anim=requestAnimationFrame(k)})(st)});
var out=H(el,'p','k-eq'),o2=H(el,'p','');o2.style.cssText='text-align:center;font-weight:800;margin:.1rem 0;color:#5a4636';
var tk=task(el,T('A wheel travels about <b>9.42 units</b> in one full turn. Find its diameter, then roll it to check.'));
note(el,T('For every circle, the circumference is a bit more than 3 diameters: exactly π ≈ 3.14 diameters. So C = π × d.'));
function draw(){var r=d/2*s,Cc=PI*d,cx=x0+t*Cc*s,cy=gy-r-2.5;
dm.innerHTML='';for(var j=0;j<3;j++){var a=x0+j*d*s,b=x0+(j+1)*d*s;S(dm,'path',{d:'M'+a+' '+(gy+12)+'v8H'+b+'v-8',fill:'none',stroke:C.blue,'stroke-width':2.5});tx(dm,(a+b)/2,gy+38,(j+1)+'d',{'text-anchor':'middle','font-size':14,fill:'#2C6E91'})}
var e3=x0+3*d*s,eC=x0+Cc*s;S(dm,'path',{d:'M'+e3+' '+(gy+12)+'v8H'+eC+'v-8',fill:'none',stroke:C.red,'stroke-width':2.5});tx(dm,eC+4,gy+38,'+0.14d',{'font-size':12,fill:'#B33A1E'});
fin.innerHTML='';S(fin,'line',{x1:eC,y1:gy-d*s-14,x2:eC,y2:gy+4,stroke:INK,'stroke-width':2,'stroke-dasharray':'4 4'});tx(fin,eC,gy-d*s-20,T('1 turn'),{'text-anchor':'middle','font-size':12});
tr.setAttribute('x1',x0);tr.setAttribute('x2',x0+t*Cc*s);tr.style.display=t>0?'':'none';
cir.setAttribute('r',r);dia.setAttribute('x1',-r);dia.setAttribute('x2',r);dia.setAttribute('y1',0);dia.setAttribute('y2',0);dot.setAttribute('cx',0);dot.setAttribute('cy',r);
wh.setAttribute('transform','translate('+cx+','+cy+') rotate('+(t*360)+')');
out.innerHTML='C = π × <span class="b">'+fmt(d)+'</span> ≈ 3.14 × '+fmt(d)+' ≈ <span class="o">'+fmt(Cc)+'</span> '+T('units');
o2.textContent=T('Rolled so far')+': '+fmt(t*Cc)+' '+T('units')+' = '+fmt(t*PI,2)+' '+T('diameters');
go.textContent=t<1?T('Roll')+' ▶':'◀ '+T('Roll back');
if(d===3&&t===1)tk.win(T('d = 3: one turn rolls 3 × 3.14 ≈ 9.42 units. Diameter = circumference ÷ π.'))}
draw()};
