window.MZX=window.MZX||{};window.MZX['m-spinner']=function(el,api){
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
css('mzx-m-spinner','.mzx-m-spinner .sp-st{display:flex;flex-wrap:wrap;gap:.35rem;justify-content:center;margin:.25rem 0;font-weight:800;font-size:.92rem}.mzx-m-spinner .sp-st span{background:#fff;border:2px solid #2A1A0D;border-radius:10px;padding:.15rem .5rem}@media (max-width:520px){.mzx-m-spinner .sp-st{font-size:.8rem;gap:.25rem}}.mzx-m-spinner .mzx-btn.sm{padding:.3rem .6rem;font-size:.85rem}');
el.classList.add('mzx-m-spinner');
var PR=[[T('Equal quarters'),[[1,4],[1,4],[1,4],[1,4]]],[T('Half and quarters'),[[1,2],[1,4],[1,4]]],[T('Thirds'),[[1,3],[1,3],[1,3]]]];
var COL=[C.red,C.blue,C.gold,C.jade],NM=[T('red'),T('blue'),T('yellow'),T('green')],pi=1,Pz,cnt,n,hist,gap10,ang=0,raf=0;
head(el,T('Spin the spinner many times. Compare the bars (what happened) with the dashed lines (the theory).'));
var pr=H(el,'div','mzx-row');pr.style.justifyContent='center';var pb=PR.map(function(p,i){return btn(pr,p[0],function(){pi=i;reset()})});pb.forEach(function(b){b.classList.add('sm')});
var svg=mksvg(el,480,250,T('Spinner and bar chart'));
var wg=S(svg,'g'),arr=S(svg,'g');S(arr,'path',{d:'M-7 0 L0 -78 L7 0Z',fill:INK});S(arr,'circle',{r:10,fill:'#fff',stroke:INK,'stroke-width':3});
var bars=S(svg,'g');
var row=H(el,'div','mzx-row');row.style.justifyContent='center';
var B=[1,10,100,1000].map(function(k){return btn(row,T('Spin')+' ×'+k,function(){spin(k)})});btn(row,T('Reset'),reset).classList.add('sm');
var st=H(el,'div','sp-st');
var svg2=mksvg(el,480,150,T('Relative frequency of red against number of spins'));
var tk=task(el,T('Spin 10 times, then keep going until you reach <b>1000 spins</b>. Watch the biggest gap from the theory.'));
note(el,T('With a few spins the results jump around. With many spins the relative frequency settles close to the theoretical probability. Expected count = probability × number of spins.'));
function reset(){Pz=PR[pi][1];cnt=Pz.map(function(){return 0});n=0;hist=[];gap10=null;pb.forEach(function(b,i){b.setAttribute('aria-pressed',i===pi)});
wg.innerHTML='';var a0=0;Pz.forEach(function(p,i){var a1=a0+p[0]/p[1]*360,s=pt(a0),e=pt(a1);S(wg,'path',{d:'M110 128L'+s+'A92 92 0 '+(a1-a0>180?1:0)+' 1 '+e+'Z',fill:COL[i],stroke:INK,'stroke-width':3,'stroke-linejoin':'round'});var m=pt((a0+a1)/2,58).split(' ');tx(wg,m[0],+m[1]+6,p[0]+'/'+p[1],{'text-anchor':'middle','font-size':16,fill:i===2?INK:'#fff'});a0=a1});
S(wg,'circle',{cx:110,cy:128,r:92,fill:'none',stroke:INK,'stroke-width':4});draw()}
function pt(a,r){r=r||92;var t=(a-90)*Math.PI/180;return(110+r*Math.cos(t)).toFixed(1)+' '+(128+r*Math.sin(t)).toFixed(1)}
function out(a){var a0=0;for(var i=0;i<Pz.length;i++){a0+=Pz[i][0]/Pz[i][1]*360;if(a<a0)return i}return Pz.length-1}
function one(){var a=Math.random()*360,i=out(a);cnt[i]++;n++;if(n<=100||n%10===0)hist.push([n,cnt[0]/n]);if(n===10)gap10=gap();return a}
function gap(){return Math.max.apply(null,Pz.map(function(p,i){return Math.abs(cnt[i]/n-p[0]/p[1])}))}
function spin(k){k=Math.min(k,10000-n);if(k<=0)return;var a;for(var j=0;j<k;j++)a=one();var to=a+720*(k===1&&!api.reduced()?1:0);
if(k===1&&!api.reduced()){var f=ang%360,s0=performance.now();cancelAnimationFrame(raf);(function q(t){var u=Math.min(1,(t-s0)/900);u=1-Math.pow(1-u,3);ang=f+(to-f)*u;arr.setAttribute('transform','translate(110,128) rotate('+ang+')');if(u<1)raf=requestAnimationFrame(q)})(s0)}else ang=a;draw()}
function draw(){arr.setAttribute('transform','translate(110,128) rotate('+ang+')');bars.innerHTML='';
var x0=245,bw=Math.min(52,200/Pz.length),gw=225/Pz.length,top=24,h=180;S(bars,'line',{x1:x0-6,y1:top+h,x2:472,y2:top+h,stroke:INK,'stroke-width':2.5});
[0,.25,.5,.75,1].forEach(function(v){S(bars,'line',{x1:x0-6,y1:top+h-v*h,x2:472,y2:top+h-v*h,stroke:'#E8D9C2','stroke-width':1});tx(bars,x0-10,top+h-v*h+4,v,{'text-anchor':'end','font-size':11})});
Pz.forEach(function(p,i){var x=x0+i*gw+(gw-bw)/2,rf=n?cnt[i]/n:0,th=p[0]/p[1];S(bars,'rect',{x:x,y:top+h-rf*h,width:bw,height:rf*h,fill:COL[i],stroke:INK,'stroke-width':2.5});
S(bars,'line',{x1:x-5,y1:top+h-th*h,x2:x+bw+5,y2:top+h-th*h,stroke:INK,'stroke-width':2.5,'stroke-dasharray':'6 4'});tx(bars,x+bw/2,top+h+18,n?fmt(rf):'–',{'text-anchor':'middle','font-size':12.5})});
st.innerHTML='<span>'+T('Spins')+': '+n+'</span>'+Pz.map(function(p,i){return'<span style="color:'+(i===2?'#90610C':COL[i])+'">'+NM[i]+': '+cnt[i]+' <small>('+T('expected')+' '+fmt(p[0]/p[1]*n,1)+')</small></span>'}).join('')+(n?'<span>'+T('Biggest gap')+': '+fmt(gap(),3)+'</span>':'');
B.forEach(function(b){b.disabled=n>=10000});line();
if(n>=1000&&gap10!=null)tk.win(T('Biggest gap after 10 spins')+': '+fmt(gap10,2)+' → '+T('after')+' '+n+': '+fmt(gap(),3)+'. '+T('More spins, closer to the theory!'))}
function line(){svg2.innerHTML='';var x0=46,w=420,y0=124,h=104,th=Pz[0][0]/Pz[0][1];function X(m){return x0+Math.log10(m)/4*w}function Y(v){return y0-v*h}
[0,.5,1].forEach(function(v){S(svg2,'line',{x1:x0,y1:Y(v),x2:x0+w,y2:Y(v),stroke:'#E8D9C2'});tx(svg2,x0-6,Y(v)+4,v,{'text-anchor':'end','font-size':11})});
[1,10,100,1000,10000].forEach(function(m){tx(svg2,X(m),y0+18,m,{'text-anchor':'middle','font-size':11})});
S(svg2,'line',{x1:x0,y1:Y(th),x2:x0+w,y2:Y(th),stroke:INK,'stroke-width':2,'stroke-dasharray':'6 4'});tx(svg2,x0+w,Y(th)-6,T('theory')+' '+Pz[0][0]+'/'+Pz[0][1],{'text-anchor':'end','font-size':11.5});
tx(svg2,x0,12,T('red: relative frequency as the spins add up'),{'font-size':12});
if(hist.length)S(svg2,'polyline',{points:hist.map(function(q){return X(q[0]).toFixed(1)+','+Y(q[1]).toFixed(1)}).join(' '),fill:'none',stroke:C.red,'stroke-width':3,'stroke-linejoin':'round'});
S(svg2,'line',{x1:x0,y1:y0,x2:x0+w,y2:y0,stroke:INK,'stroke-width':2.5})}
reset()};
