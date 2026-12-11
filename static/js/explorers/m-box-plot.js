window.MZX=window.MZX||{};window.MZX['m-box-plot']=function(el,api){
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
css('mzx-m-box-plot','.mzx-m-box-plot .bp-ch{display:flex;flex-wrap:wrap;gap:.35rem;justify-content:center;margin:.2rem 0}.mzx-m-box-plot .bp-ch span{background:#fff;border:2px solid #2A1A0D;border-radius:10px;padding:.15rem .5rem;font-weight:800;font-size:.92rem}.mzx-m-box-plot .bp-ch i{font-style:normal;font-size:.72rem;color:#5a4636;margin-right:.25rem}');
el.classList.add('mzx-m-box-plot');
var d=[2,4,5,7,9,11,14];
head(el,T('Drag the dots to change the data. The box plot underneath updates as you go.'));
var svg=mksvg(el,480,246,T('Dot plot with a box plot underneath'));
function X(v){return 40+v*20}
var ax=S(svg,'g');S(ax,'line',{x1:30,y1:150,x2:450,y2:150,stroke:INK,'stroke-width':3});
for(var v=0;v<=20;v++){S(ax,'line',{x1:X(v),y1:150,x2:X(v),y2:v%5?156:160,stroke:INK,'stroke-width':2});if(v%2===0)tx(ax,X(v),175,v,{'text-anchor':'middle','font-size':12.5})}
var bx=S(svg,'g'),dg=S(svg,'g'),dots=[];
var row=H(el,'div','mzx-row');row.style.justifyContent='center';
var add=btn(row,'+ '+T('Add a dot'),function(){if(d.length<15){d.push(10);mk();draw()}}),rem=btn(row,'− '+T('Remove a dot'),function(){if(d.length>5){d.pop();mk();draw()}});
var ch=H(el,'div','bp-ch');
var tk=task(el,T('Make a data set with a <b>median of 10</b> and an <b>IQR of 4</b>.'));
note(el,T('Each part of the box plot holds about a quarter of the data. A long whisker or a wide box means the data are spread out there, not that there are more values.'));
function mk(){dg.innerHTML='';dots=d.map(function(_,i){var g=S(dg,'g',{'class':'k-hd'});S(g,'circle',{r:8.5,fill:C.sky,stroke:INK,'stroke-width':2.5});S(g,'circle',{r:16,fill:'transparent'});
keys(g,T('Data value')+' '+(i+1),function(x,y){d[i]=cl(d[i]+(x||y),0,20);draw()});drag(svg,g,function(q){d[i]=cl(Math.round((q.x-40)/20),0,20);draw()});return g});add.disabled=d.length>=15;rem.disabled=d.length<=5}
function med(a){var n=a.length,h=Math.floor(n/2);return n%2?a[h]:(a[h-1]+a[h])/2}
function draw(){var s=d.slice().sort(function(a,b){return a-b}),n=s.length,h=Math.floor(n/2),q1=med(s.slice(0,h)),q3=med(s.slice(n-h)),m=med(s),mn=s[0],mx=s[n-1],cnt={},mc={};d.forEach(function(v){mc[v]=(mc[v]||0)+1});var top=Math.max.apply(null,Object.keys(mc).map(function(k){return mc[k]})),stp2=top>7?120/(top-1):18;
d.forEach(function(v,i){var k=cnt[v]=(cnt[v]||0)+1;dots[i].setAttribute('transform','translate('+X(v)+','+(139-(k-1)*stp2)+')');dots[i].setAttribute('aria-valuenow',v)});
bx.innerHTML='';var y=212;
[[mn,C.ink],[q1,C.blue],[m,C.red],[q3,C.blue],[mx,C.ink]].forEach(function(o){S(bx,'line',{x1:X(o[0]),y1:150,x2:X(o[0]),y2:y-20,stroke:o[1],'stroke-width':1.5,'stroke-dasharray':'3 4',opacity:.6})});
S(bx,'line',{x1:X(mn),y1:y,x2:X(q1),y2:y,stroke:INK,'stroke-width':3});S(bx,'line',{x1:X(q3),y1:y,x2:X(mx),y2:y,stroke:INK,'stroke-width':3});
[mn,mx].forEach(function(v){S(bx,'line',{x1:X(v),y1:y-12,x2:X(v),y2:y+12,stroke:INK,'stroke-width':3})});
S(bx,'rect',{x:X(q1),y:y-20,width:Math.max(0,X(q3)-X(q1)),height:40,rx:4,fill:C.gold,stroke:INK,'stroke-width':3});
S(bx,'line',{x1:X(m),y1:y-20,x2:X(m),y2:y+20,stroke:C.red,'stroke-width':4});
function c(l,v,col){return'<span><i>'+l+'</i><b style="color:'+(col||'#2A1A0D')+'">'+fmt(v)+'</b></span>'}
ch.innerHTML=c(T('Min'),mn)+c('Q1',q1,'#2C6E91')+c(T('Median'),m,'#C23A1A')+c('Q3',q3,'#2C6E91')+c(T('Max'),mx)+c(T('Range'),mx-mn)+c('IQR',q3-q1,'#90610C')+c('n',n);
if(m===10&&q3-q1===4)tk.win(T('Median 10 and IQR 4: the middle half of your data is squeezed into a box 4 wide.'))}
mk();draw()};
