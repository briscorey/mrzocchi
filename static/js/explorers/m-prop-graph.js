window.MZX=window.MZX||{};window.MZX['m-prop-graph']=function(el,api){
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
el.classList.add('mzx-m-prop-graph');
var k=1.5,xe=6,R=[[4,10],[2,7],[8,6]],ri=0,x0=50,y0=300;
head(el,T('Drag the orange point (1, k) to change the steepness. Drag the blue point along the line.'));
var svg=mksvg(el,480,336,T('Graph of y = kx'));
function X(x){return x0+x*40}function Y(y){return y0-y*13}
var gr=S(svg,'g');for(var i=0;i<=10;i++){S(gr,'line',{x1:X(i),y1:Y(0),x2:X(i),y2:Y(20),stroke:'#E8D9C2','stroke-width':1});tx(gr,X(i),y0+20,i,{'text-anchor':'middle','font-size':12})}
for(i=0;i<=20;i+=2){S(gr,'line',{x1:X(0),y1:Y(i),x2:X(10),y2:Y(i),stroke:'#E8D9C2','stroke-width':1});tx(gr,x0-8,Y(i)+4,i,{'text-anchor':'end','font-size':12})}
S(gr,'path',{d:'M'+X(0)+' '+Y(20.6)+'V'+Y(0)+'H'+X(10.4),fill:'none',stroke:INK,'stroke-width':3});tx(gr,X(10.4),y0+4,'x',{'font-size':15});tx(gr,x0-4,Y(20.8)-4,'y',{'font-size':15,'text-anchor':'middle'});
var tg=S(svg,'g'),gd=S(svg,'g');
var ln=S(svg,'line',{stroke:C.orange,'stroke-width':5,'stroke-linecap':'round'});
S(svg,'circle',{cx:X(0),cy:Y(0),r:6,fill:INK});
var he=handle(svg,T('Point on the line: left and right arrows move it'),function(x,y){xe=cl(xe+(x||y)*.5,0,Math.min(10,20/k));draw()},C.sky,9);
var hk=handle(svg,T('Point (1, k): up and down arrows change k'),function(x,y){k=cl(k+(y||x)*.25,.25,5);draw()},C.orange,10);
var lk=tx(svg,0,0,'',{'font-size':15,fill:'#C25E00',stroke:'#FFF7EA','stroke-width':4,'paint-order':'stroke'}),le=tx(svg,0,0,'',{'font-size':15,fill:'#2C6E91',stroke:'#FFF7EA','stroke-width':4,'paint-order':'stroke'});
drag(svg,hk,function(q){k=cl(Math.round((y0-q.y)/13*4)/4,.25,5);draw()});
drag(svg,he,function(q){xe=cl(Math.round((q.x-x0)/40*2)/2,0,Math.min(10,20/k));draw()});
var out=H(el,'p','k-eq'),o2=H(el,'p','');o2.style.cssText='text-align:center;font-weight:800;margin:.1rem 0;color:#5a4636';
var tk=task(el,'');
note(el,T('Every proportional graph is a straight line through (0, 0). The point (1, k) shows the unit rate, and y ÷ x = k for every point on the line. A bigger k makes a steeper line.'));
function draw(){var xm=Math.min(10,20/k);xe=Math.min(xe,xm);var ye=k*xe;
ln.setAttribute('x1',X(0));ln.setAttribute('y1',Y(0));ln.setAttribute('x2',X(xm));ln.setAttribute('y2',Y(k*xm));
gd.innerHTML='';S(gd,'path',{d:'M'+X(1)+' '+Y(0)+'V'+Y(k)+'H'+X(0),fill:'none',stroke:C.orange,'stroke-width':2.5,'stroke-dasharray':'5 4'});
if(xe>0)S(gd,'path',{d:'M'+X(xe)+' '+Y(0)+'V'+Y(ye)+'H'+X(0),fill:'none',stroke:C.blue,'stroke-width':2,'stroke-dasharray':'3 4'});
hk.setAttribute('transform','translate('+X(1)+','+Y(k)+')');he.setAttribute('transform','translate('+X(xe)+','+Y(ye)+')');
hk.setAttribute('aria-valuetext','k = '+fmt(k));he.setAttribute('aria-valuetext','('+fmt(xe)+', '+fmt(ye)+')');
lk.setAttribute('x',X(1)+16);lk.setAttribute('y',Y(k)+(k>3?22:-12));lk.setAttribute('text-anchor','start');lk.textContent='(1, '+fmt(k)+')';
var right=xe>7.5;le.setAttribute('x',X(xe)+(right?-14:14));le.setAttribute('y',Y(ye)+(right?-14:20));le.setAttribute('text-anchor',right?'end':'start');le.textContent='('+fmt(xe)+', '+fmt(ye)+')';
out.innerHTML='y = <span class="o">'+fmt(k)+'</span>x';o2.textContent=xe>0?fmt(ye)+' ÷ '+fmt(xe)+' = '+fmt(ye/xe)+' = k':T('Move the blue point away from 0');
tg.innerHTML='';if(!tk.ok&&ri<3){var t=R[ri];S(tg,'path',{d:star(X(t[0]),Y(t[1])),fill:C.gold,stroke:INK,'stroke-width':2.5});
tk.set(T('Round')+' '+(ri+1)+'/3: '+T('make the line pass through the star at')+' <b>('+t[0]+', '+t[1]+')</b>. '+T('What is k?'));
if(Math.abs(k*t[0]-t[1])<1e-9){ri++;if(ri>=3)tk.win(T('k = 2.5, 3.5 and 0.75. To find k from any point, divide: k = y ÷ x.'));else{tk.set('✔ k = '+t[1]+' ÷ '+t[0]+' = '+fmt(k)+'!');setTimeout(draw,1400)}}}}
function star(cx,cy){var p='';for(var i=0;i<10;i++){var r=i%2?6:14,a=Math.PI/5*i-Math.PI/2;p+=(i?'L':'M')+(cx+r*Math.cos(a)).toFixed(1)+' '+(cy+r*Math.sin(a)).toFixed(1)}return p+'Z'}
draw()};
