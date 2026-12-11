window.MZX=window.MZX||{};window.MZX['m-parallelogram']=function(el,api){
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
css('mzx-m-parallelogram','.mzx-m-parallelogram .pg-grid line{stroke:#E8D9C2;stroke-width:1}');
el.classList.add('mzx-m-parallelogram');
var b=5,h=3,s=2,t=0,u=30,ox=48,oy=212,anim=0;
head(el,T('Drag the corners to change the parallelogram. Then cut off the triangle and slide it across.'));
var svg=mksvg(el,480,250,T('Parallelogram on a square grid'));
var gg=S(svg,'g',{'class':'pg-grid'});
for(var i=0;i<=14;i++)S(gg,'line',{x1:ox+i*u,y1:oy-6*u-10,x2:ox+i*u,y2:oy});
for(i=0;i<=6;i++)S(gg,'line',{x1:ox,y1:oy-i*u,x2:ox+14*u,y2:oy-i*u});
var trap=S(svg,'path',{fill:C.gold,stroke:INK,'stroke-width':3,'stroke-linejoin':'round'});
var tri=S(svg,'path',{fill:C.orange,stroke:INK,'stroke-width':3,'stroke-linejoin':'round'});
var hl=S(svg,'line',{stroke:C.blue,'stroke-width':3,'stroke-dasharray':'7 5'}),sq=S(svg,'path',{fill:'none',stroke:C.blue,'stroke-width':2.5});
var lb=tx(svg,0,0,'',{'text-anchor':'middle','font-size':16,fill:'#C25E00'}),lh=tx(svg,0,0,'',{'font-size':16,fill:C.blue,stroke:'#FFF7EA','stroke-width':4,'paint-order':'stroke'}),ls=tx(svg,0,0,'',{'font-size':13,'text-anchor':'end'});
function hd(lab,fn){return handle(svg,lab,fn,'#fff')}
var h1=hd(T('Top-left corner: arrows change the lean and the height'),function(x,y){s=cl(s+x*.5,0,Math.min(b,4));h=cl(h+y,1,6);draw()}),h2=hd(T('Bottom-right corner: arrows change the base'),function(x,y){b=cl(b+(x||y),2,10);s=Math.min(s,b);draw()});
function X(x){return ox+x*u}function Y(y){return oy-y*u}
drag(svg,h1,function(p){s=cl(Math.round((p.x-ox)/u*2)/2,0,Math.min(b,4));h=cl(Math.round((oy-p.y)/u),1,6);draw()});
drag(svg,h2,function(p){b=cl(Math.round((p.x-ox)/u-0),2,10);s=Math.min(s,b);draw()});
var row=H(el,'div','mzx-row');
var sl=rng(row,T('Cut and slide'),0,100,1,0,function(v){t=v/100;draw()},function(v){return v+'%'});
var go=btn(row,T('Cut & slide')+' ▶',function(){var to=t<1?1:0;if(api.reduced()){t=to;sl.set(t*100);draw();return}cancelAnimationFrame(anim);var f=t,st=performance.now();(function k(n){var q=Math.min(1,(n-st)/900);q=q<.5?2*q*q:1-Math.pow(-2*q+2,2)/2;t=f+(to-f)*q;sl.set(Math.round(t*100));draw();if(q<1)anim=requestAnimationFrame(k)})(st)});
var out=H(el,'p','k-eq');
var tk=task(el,T('Make a parallelogram with an area of <b>24 square units</b> that is <b>not</b> a rectangle (it must lean).'));
note(el,T('Sliding the triangle never changes the area. The slanted side is not used: only the base and the perpendicular height matter, so A = b × h.'));
function draw(){var dx=t*b;
trap.setAttribute('d','M'+X(s)+' '+Y(0)+'L'+X(b)+' '+Y(0)+'L'+X(b+s)+' '+Y(h)+'L'+X(s)+' '+Y(h)+'Z');
tri.setAttribute('d','M'+X(dx)+' '+Y(0)+'L'+X(s+dx)+' '+Y(0)+'L'+X(s+dx)+' '+Y(h)+'Z');
tri.style.display=s>0?'':'none';
hl.setAttribute('x1',X(s));hl.setAttribute('x2',X(s));hl.setAttribute('y1',Y(0));hl.setAttribute('y2',Y(h));
var k=10;sq.setAttribute('d','M'+(X(s)+k)+' '+Y(0)+'v'+(-k)+'h'+(-k));sq.style.display=s>0?'':'none';
lb.setAttribute('x',X(b/2+(t>.99?s:0)));lb.setAttribute('y',oy+24);lb.textContent=T('base')+' = '+b;
lh.setAttribute('x',X(s)+7);lh.setAttribute('y',Y(h/2)+5);lh.textContent=T('height')+' = '+h;
var sd=Math.sqrt(s*s+h*h);ls.setAttribute('x',X(s/2)-6);ls.setAttribute('y',Y(h/2)-4);ls.textContent=s>0&&t<.05?T('slanted')+' ≈ '+fmt(sd,1):'';
h1.setAttribute('transform','translate('+X(s)+','+Y(h)+')');h2.setAttribute('transform','translate('+X(b)+','+Y(0)+')');
h1.setAttribute('aria-valuetext',T('lean')+' '+s+', '+T('height')+' '+h);h2.setAttribute('aria-valuetext',T('base')+' '+b);
var A=b*h;out.innerHTML=(t>.99&&s>0?T('Rectangle')+': ':'')+'A = <span class="o">'+b+'</span> × <span class="b">'+h+'</span> = <span class="j">'+A+'</span> '+T('square units');
go.textContent=t<1?T('Cut & slide')+' ▶':'◀ '+T('Slide back');
if(A===24&&s>0)tk.win(T('Area 24 with a lean: base × height still works!'))}
draw()};
