window.MZX=window.MZX||{};window.MZX['m-percent-bar']=function(el,api){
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
el.classList.add('mzx-m-percent-bar');
var W=80,p=25,x0=40,L=400,round=0,goal=null;
head(el,T('The top of the bar is the percent. The bottom is the amount. Drag the marker.'));
var svg=mksvg(el,480,196,T('Percent bar from 0% to 100%'));
var ticks=S(svg,'g');
S(svg,'rect',{x:x0,y:66,width:L,height:44,rx:8,fill:'#fff',stroke:'none'});
var fl=S(svg,'rect',{x:x0,y:66,height:44,rx:8,fill:C.orange});
var ten=S(svg,'g');
S(svg,'rect',{x:x0,y:66,width:L,height:44,rx:8,fill:'none',stroke:INK,'stroke-width':3.5});
var hd=S(svg,'g',{'class':'k-hd'});
S(hd,'line',{x1:0,y1:52,x2:0,y2:124,stroke:INK,'stroke-width':4});
var b1=S(hd,'rect',{x:-30,y:2,width:60,height:26,rx:8,fill:C.gold,stroke:INK,'stroke-width':2.5}),t1=tx(hd,0,21,'',{'text-anchor':'middle','font-size':16});
var b2=S(hd,'rect',{x:-30,y:148,width:60,height:26,rx:8,fill:C.sky,stroke:INK,'stroke-width':2.5}),t2=tx(hd,0,167,'',{'text-anchor':'middle','font-size':16});
S(hd,'circle',{cx:0,cy:88,r:9,fill:'#fff',stroke:INK,'stroke-width':3});S(hd,'rect',{x:-24,y:0,width:48,height:178,fill:'transparent'});
keys(hd,T('Percent marker'),function(x,y){p=cl(p+(x||y),0,100);draw()});
drag(svg,hd,function(q){p=cl(Math.round((q.x-x0)/L*100),0,100);draw()});
var row=H(el,'div','mzx-row');
var sl=rng(row,T('The whole (100%)'),10,300,10,W,function(v){W=v;draw()});
var out=H(el,'p','k-eq'),how=H(el,'p','');how.style.cssText='text-align:center;margin:.1rem 0;font-weight:700;color:#5a4636';
var tk=task(el,'');
note(el,T('10% is the whole ÷ 10, so every 10% step adds the same amount. To find any percent, build it from 10% and 1% pieces, or multiply by the decimal.'));
var R=[[80,35],[60,15],[250,40],[120,75],[40,85],[200,65],[150,30]];
function next(){var r=R[(round*3+Math.floor(Math.random()*3))%R.length];goal={W:r[0],p:r[1],v:r[0]*r[1]/100};W=goal.W;sl.set(W);p=0;tk.set(T('Round')+' '+(round+1)+'/3: '+T('the whole is')+' <b>'+goal.W+'</b>. '+T('Drag until the bottom shows')+' <b>'+fmt(goal.v)+'</b>. '+T('What percent is that?'));draw()}
function draw(){ticks.innerHTML='';ten.innerHTML='';
for(var k=0;k<=10;k++){var x=x0+k*L/10;S(ticks,'line',{x1:x,y1:58,x2:x,y2:118,stroke:'#B9A78F','stroke-width':1.5});
if(Math.abs(k*10-p)>5&&(k%2===0||(svg.ks||1)<1.25)){tx(ticks,x,48,k*10+'%',{'text-anchor':'middle','font-size':11.5});tx(ticks,x,136,fmt(W*k/10),{'text-anchor':'middle','font-size':11.5})}
if(k<10&&k>0)S(ten,'line',{x1:x,y1:66,x2:x,y2:110,stroke:INK,'stroke-width':1.2,opacity:.35})}
fl.setAttribute('width',Math.max(0,p*L/100));fl.style.display=p?'':'none';
var v=W*p/100;hd.setAttribute('transform','translate('+(x0+p*L/100)+',0)');t1.textContent=p+'%';t2.textContent=fmt(v);
var K=svg.ks||1;[[b1,t1,30,1],[b2,t2,146,0]].forEach(function(o){var w=Math.max(54,o[1].textContent.length*10.5+18)*K,hh=26*K;o[0].setAttribute('width',w);o[0].setAttribute('x',-w/2);o[0].setAttribute('height',hh);o[0].setAttribute('y',o[3]?o[2]-hh:o[2]);o[1].setAttribute('y',o[3]?o[2]-7*K:o[2]+19*K)});
hd.setAttribute('aria-valuenow',p);hd.setAttribute('aria-valuetext',p+'% '+T('of')+' '+W+' = '+fmt(v));
out.innerHTML='<span class="o">'+p+'%</span> '+T('of')+' '+W+' = <span class="b">'+fmt(v)+'</span>';
var tens=Math.floor(p/10),ones=p%10;how.textContent='10% = '+fmt(W/10)+' · 1% = '+fmt(W/100)+' → '+p+'% = '+(tens?tens+' × '+fmt(W/10):'')+(tens&&ones?' + ':'')+(ones?ones+' × '+fmt(W/100):'')+(p?'':'0');
if(goal&&!tk.ok&&W===goal.W&&p===goal.p){var gg=goal;goal=null;round++;if(round>=3)tk.win(T('Three out of three! Percent bars turn a percent into an amount and back again.'));else{tk.set('✔ '+gg.p+'% '+T('of')+' '+gg.W+' = '+fmt(gg.v)+'!');setTimeout(next,1300)}}}
svg.setAttribute('viewBox','0 -14 480 210');svg.redraw=draw;next()};
