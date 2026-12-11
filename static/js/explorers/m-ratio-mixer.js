window.MZX=window.MZX||{};window.MZX['m-ratio-mixer']=function(el,api){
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
css('mzx-m-ratio-mixer','.mzx-m-ratio-mixer .rm-tb{border-collapse:separate;border-spacing:0;margin:.5rem auto 0;font-weight:800;background:#fff;border:2px solid #2A1A0D;border-radius:12px;overflow:hidden;font-size:.95rem}.mzx-m-ratio-mixer .rm-tb th,.mzx-m-ratio-mixer .rm-tb td{padding:.3rem .55rem;text-align:center;border-left:1px solid #E8D9C2;color:#2A1A0D}.mzx-m-ratio-mixer .rm-tb th{font-size:.75rem;background:#FFF7EA;text-align:left}.mzx-m-ratio-mixer .rm-tb tr:nth-child(2) td{color:#C25E00}.mzx-m-ratio-mixer .rm-tb tr:nth-child(3) td{color:#2C6E91}.mzx-m-ratio-mixer .rm-tb tr:nth-child(n+2) td,.mzx-m-ratio-mixer .rm-tb tr:nth-child(n+2) th{border-top:1px solid #E8D9C2}.mzx-m-ratio-mixer .rm-tb .hit{background:#B6CF4C}.mzx-m-ratio-mixer .rm-tb .hd td{font-size:.72rem;color:#5a4636!important;background:#FFF7EA}.mzx-m-ratio-mixer .rm-st{text-align:center;font-weight:800;margin:.4rem 0 0}');
el.classList.add('mzx-m-ratio-mixer');
var R=[[2,3],[1,3],[3,2],[1,2],[2,1]],ri=0,rc,rw,c=2,w=2,found={};
head(el,T('Each block is one cup. Mix orange concentrate with water. Can you make a drink that tastes exactly like the recipe?'));
var svg=mksvg(el,480,262,T('Recipe glass and your glass'));
function panel(x0,title){var g=S(svg,'g',{transform:'translate('+x0+',0)'});var t=tx(g,105,22,title,{'text-anchor':'middle','font-size':16});
var stack=S(g,'g');S(g,'path',{d:'M78 40 L86 236 Q87 244 95 244 L165 244 Q173 244 174 236 L182 40',fill:'#fff',stroke:'none'});
var liq=S(g,'path',{stroke:'none'});S(g,'path',{d:'M78 40 L86 236 Q87 244 95 244 L165 244 Q173 244 174 236 L182 40',fill:'none',stroke:INK,'stroke-width':3.5,'stroke-linejoin':'round'});
var sh=S(g,'path',{d:'M92 60 L98 225',stroke:'#fff','stroke-width':5,'stroke-linecap':'round',opacity:.55});
var pc=tx(g,130,258,'',{'text-anchor':'middle','font-size':13});return{t:t,stack:stack,liq:liq,pc:pc}}
var L=panel(0,''),Y=panel(250,T('Your mix'));
var MAXC=24,BH=8;
function mixCol(c,w){if(c+w===0)return'#fff';var f=c/(c+w);return'hsl('+Math.round(48-20*f)+',100%,'+(95-52*f).toFixed(1)+'%)'}
function fill(P,c,w){P.stack.innerHTML='';for(var i=0;i<c+w;i++)S(P.stack,'rect',{x:30,y:236-(i+1)*BH,width:30,height:BH,rx:2,fill:i<c?C.orange:'#BFE3F5',stroke:INK,'stroke-width':1.5});
var n=c+w,top=244-n*(200/MAXC),x0=78+8*(top-40)/204,x1=182-8*(top-40)/204;
P.liq.setAttribute('d',n?'M'+x0+' '+top+'L86 236Q87 244 95 244L165 244Q173 244 174 236L'+x1+' '+top+'Z':'');P.liq.setAttribute('fill',mixCol(c,w));
P.pc.textContent=n?T('concentrate')+': '+c+' '+T('of')+' '+n+' '+T('cups'):T('empty')}
var row=H(el,'div','mzx-row');row.style.justifyContent='center';
var s1=stp(row,T('Concentrate'),function(){return c},function(v){c=cl(v,0,12);draw()},0,12),s2=stp(row,T('Water'),function(){return w},function(v){w=cl(v,0,12);draw()},0,12);
btn(row,T('New recipe'),function(){ri=(ri+1)%R.length;setR()});
var st=H(el,'p','rm-st'),tbw=H(el,'div');tbw.style.overflowX='auto';
var tk=task(el,'');
note(el,T('Multiplying both parts by the same number keeps the taste the same. Adding the same number to both parts changes it: 2 : 3 and 3 : 4 are different drinks.'));
function setR(){rc=R[ri][0];rw=R[ri][1];found={};L.t.textContent=T('Recipe')+' '+rc+' : '+rw;fill(L,rc,rw);tk.reset(T('Make <b>3 different mixes</b> that taste exactly like the recipe (not the recipe itself).'));draw()}
function draw(){fill(Y,c,w);s1.refresh();s2.refresh();
var g=gcd(c,w),same=c*rw===w*rc&&c+w>0,msg;
if(c+w===0)msg=T('Add some cups!');else if(same)msg='✔ '+c+' : '+w+' '+T('tastes the same as')+' '+rc+' : '+rw;else msg=c+' : '+w+' '+T('is')+' '+(c*rw>w*rc?T('stronger'):T('weaker'))+' '+T('than the recipe');
st.innerHTML=msg+(c&&w&&g>1?' <small>('+c+' : '+w+' = '+c/g+' : '+w/g+')</small>':'');st.style.color=same?'#0F7C63':'#2A1A0D';
var h='<table class="rm-tb"><tr class="hd"><th></th>',k;for(k=1;k<=4;k++)h+='<td>×'+k+'</td>';h+='</tr><tr><th>'+T('Concentrate')+'</th>';
for(k=1;k<=4;k++)h+='<td class="'+(same&&c===rc*k?'hit':'')+'">'+rc*k+'</td>';h+='</tr><tr><th>'+T('Water')+'</th>';
for(k=1;k<=4;k++)h+='<td class="'+(same&&c===rc*k?'hit':'')+'">'+rw*k+'</td>';tbw.innerHTML=h+'</tr></table>';
if(same&&c!==rc)found[c+':'+w]=1;var f=Object.keys(found);
if(!tk.ok)tk.set(T('Make <b>3 different mixes</b> that taste exactly like the recipe (not the recipe itself).')+(f.length?' <b>'+f.length+'/3</b>: '+f.join(', ').replace(/:/g,' : '):''));
if(f.length>=3)tk.win(T('Three equivalent ratios! Each one is the recipe with both parts multiplied by the same number.'))}
setR()};
