window.MZX=window.MZX||{};window.MZX['m-integer-arrows']=function(el,api){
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
el.classList.add('mzx-m-integer-arrows');
var a=-8,b=5,found={};
head(el,T('Drag the arrow heads. Adding a positive moves right, adding a negative moves left.'));
var svg=mksvg(el,480,190,T('Number line with two arrows'));
arrowDefs(svg,'mzxIaO',C.orange);arrowDefs(svg,'mzxIaB',C.blue);
function X(v){return 40+(v+10)*20}
var ax=S(svg,'g');S(ax,'line',{x1:24,y1:150,x2:456,y2:150,stroke:INK,'stroke-width':3});
for(var v=-10;v<=10;v++){S(ax,'line',{x1:X(v),y1:144,x2:X(v),y2:156,stroke:INK,'stroke-width':v?2:3.5});if(v%2===0)tx(ax,X(v),174,fmt(v,0),{'text-anchor':'middle','font-size':12.5})}
var gd=S(svg,'g');
var a1=S(svg,'line',{y1:112,y2:112,stroke:C.orange,'stroke-width':6,'marker-end':'url(#mzxIaO)','stroke-linecap':'round'}),a2=S(svg,'line',{y1:70,y2:70,stroke:C.blue,'stroke-width':6,'marker-end':'url(#mzxIaB)','stroke-linecap':'round'});
var l1=tx(svg,0,98,'',{'text-anchor':'middle','font-size':16,fill:'#C25E00'}),l2=tx(svg,0,56,'',{'text-anchor':'middle','font-size':16,fill:'#2C6E91'});
var res=S(svg,'circle',{cy:150,r:8,fill:C.jade,stroke:INK,'stroke-width':2.5});
var h1=handle(svg,T('First number'),function(x,y){setA(a+(x||y))},C.orange,9),h2=handle(svg,T('Where you land'),function(x,y){setS(a+b+(x||y))},C.sky,9);
function setA(v){a=cl(v,Math.max(-10,-10-b),Math.min(10,10-b));draw()}function setS(v){b=cl(v,-10,10)-a;draw()}
drag(svg,h1,function(q){setA(Math.round((q.x-40)/20)-10)});drag(svg,h2,function(q){setS(Math.round((q.x-40)/20)-10)});
var out=H(el,'p','k-eq'),o2=H(el,'p','');o2.style.cssText='text-align:center;font-weight:800;margin:.1rem 0;color:#5a4636';
var tk=task(el,'');
note(el,T('A number plus its opposite is always 0: the second arrow is the same length as the first but points the other way.'));
function PS(v){return v<0?'('+fmt(v,0)+')':fmt(v,0)}
function draw(){var s=a+b;
a1.setAttribute('x1',X(0));a1.setAttribute('x2',X(a)+(a>0?-13:a<0?13:0));a1.style.display=Math.abs(a)>1?'':'none';
a2.setAttribute('x1',X(a));a2.setAttribute('x2',X(s)+(b>0?-13:b<0?13:0));a2.style.display=Math.abs(b)>1?'':'none';
gd.innerHTML='';S(gd,'line',{x1:X(0),y1:150,x2:X(0),y2:112,stroke:INK,'stroke-width':2,'stroke-dasharray':'3 4'});S(gd,'line',{x1:X(a),y1:112,x2:X(a),y2:70,stroke:INK,'stroke-width':2,'stroke-dasharray':'3 4'});S(gd,'line',{x1:X(s),y1:150,x2:X(s),y2:70,stroke:C.jade,'stroke-width':2.5,'stroke-dasharray':'5 4'});
l1.setAttribute('x',X(a/2));l1.textContent=fmt(a,0);l2.setAttribute('x',X(a+b/2));l2.textContent=(b<0?'':'+')+fmt(b,0);
res.setAttribute('cx',X(s));h1.setAttribute('transform','translate('+X(a)+',112)');h2.setAttribute('transform','translate('+X(s)+',70)');
h1.setAttribute('aria-valuenow',a);h2.setAttribute('aria-valuenow',s);
out.innerHTML='<span class="o">'+PS(a)+'</span> + <span class="b">'+PS(b)+'</span> = <span class="j">'+fmt(s,0)+'</span>';
o2.textContent=T('Start at')+' '+fmt(a,0)+', '+(b?T('move')+' '+Math.abs(b)+' '+(b>0?T('right'):T('left')):T('stay'))+' → '+fmt(s,0);
if(s===0&&a!==0)found[PS(a)+' + '+PS(b)]=1;var f=Object.keys(found);
if(!tk.ok)tk.set(T('Make the answer <b>0</b> in <b>three different ways</b>.')+(f.length?' <b>'+f.length+'/3</b>: '+f.join(', '):''));
if(f.length>=3)tk.win(T('Three zero pairs! Each pair is a number and its opposite.'))}
draw()};
