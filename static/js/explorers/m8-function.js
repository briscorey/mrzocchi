window.MZX=window.MZX||{};
window.MZX['m8-function']=function(el,api){'use strict';
(function(go){if(window.MZ8K)return go(window.MZ8K(el,api));var s=document.querySelector('script[data-m8k]');if(!s){s=document.createElement('script');s.src='/js/explorers/m8-kit.js?v=1';s.setAttribute('data-m8k','');document.head.appendChild(s)}
s.addEventListener('load',function(){go(window.MZ8K(el,api))});s.addEventListener('error',function(){el.innerHTML='<p class="mzx-loading">'+api.T('This explorer could not load.')+'</p>'})})(function(K){
var t=K.t,S=K.S,H=K.H,css=K.css,N=K.N,gcd=K.gcd,F=K.F,clamp=K.clamp,txt=K.txt,plane=K.plane,pt=K.pt,drag=K.drag,task=K.task,seg=K.seg,slider=K.slider,C=K.C,INK=C.ink,RM=K.RM;
css('m8-function','.mzx-m8-function .m8-fig{flex:1.3 1 320px}.mzx-m8-function .m8-st{font:800 1.1rem var(--font-display,system-ui)}.mzx-m8-function .m8-mach{display:flex;align-items:center;gap:.4rem;flex-wrap:wrap;font-weight:800}.mzx-m8-function .m8-box{background:#2C6E91;color:#fff;border:2px solid #2A1A0D;border-radius:10px;padding:.2rem .55rem;box-shadow:2px 2px 0 #2A1A0D}.mzx-m8-function .m8-io{background:#FFF7EA;border:2px solid #2A1A0D;border-radius:99px;padding:.05rem .55rem;font-variant-numeric:tabular-nums}.mzx-m8-function .m8-pairs span{white-space:nowrap}.mzx-m8-function .m8-pairs{font-variant-numeric:tabular-nums;font-size:.95rem}.mzx-m8-function .m8-bad{color:#C2361A}');
el.classList.add('mzx-m8-function');
var PTS=[[1,4],[2,5],[1,6],[4,2],[6,7]],vx=1,RED='#C2361A';
var wrap=H('div',{'class':'m8-main'},el),fig=H('div',{'class':'m8-fig'},wrap),side=H('div',{'class':'m8-side'},wrap);
var svg=S('svg',{viewBox:'0 0 470 500',role:'img','aria-label':t('Points on a grid with a vertical line')},fig);
var G=plane(svg,{x0:0,x1:8,y0:0,y1:8,L:30,T:8,W:432,H:432,lab:1,edge:1,xt:t('x (input)'),yt:t('y (output)')});
var g=S('g',{},svg);
var vl=S('line',{y1:G.Y(8),y2:G.Y(0),stroke:C.blue,'stroke-width':5,'stroke-dasharray':'10 7','stroke-linecap':'round'},g);
var pg=S('g',{},svg);
var vh=S('g',{},svg);S('circle',{cy:0,r:20,'class':'m8-ring'},vh);S('path',{d:'M-15,22 L15,22 L15,6 L0,-8 L-15,6Z',fill:C.blue,stroke:INK,'stroke-width':3,'stroke-linejoin':'round'},vh);
var ps=PTS.map(function(p,i){var h=S('g',{},pg);S('circle',{r:17,'class':'m8-ring'},h);var c=S('circle',{r:10,fill:C.orange,stroke:INK,'stroke-width':3.5},h);h._c=c;
 drag(svg,h,function(x,y){mv(i,clamp(Math.round(G.ix(x)),0,8),clamp(Math.round(G.iy(y)),0,8))},function(dx,dy){mv(i,clamp(p[0]+dx,0,8),clamp(p[1]+dy,0,8))});return h});
function mv(i,x,y){if(PTS.some(function(q,j){return j!==i&&q[0]===x&&q[1]===y}))return;if(PTS[i][0]===x&&PTS[i][1]===y)return;PTS[i][0]=x;PTS[i][1]=y;render()}
drag(svg,vh,function(x){var v=clamp(Math.round(G.ix(x)),0,8);if(v!==vx){vx=v;render()}},function(dx){vx=clamp(vx+dx,0,8);render()},t('Vertical line. Use left and right arrows to slide it.'));
var cs=H('div',{'class':'m8-card'},side);var st=H('div',{'class':'m8-st'},cs),why=H('div',{style:'font-size:.92rem;margin-top:.2rem'},cs);
var cm=H('div',{'class':'m8-card'},side);H('div',{'class':'m8-lab'},cm,t('Function machine'));var mach=H('div',{'class':'m8-mach'},cm);
var cd=H('div',{'class':'m8-card'},side);H('div',{'class':'m8-lab'},cd,t('Mapping diagram'));var ms=S('svg',{viewBox:'0 0 240 170',role:'img','aria-label':t('Mapping diagram from inputs to outputs')},cd);
var pr=H('div',{'class':'m8-pairs',style:'margin-top:.3rem'},cd);
var sw=H('button',{type:'button','class':'m8-sb'},side,'▶ '+t('Sweep the vertical line'));sw.style.alignSelf='flex-start';
function outs(x){return PTS.filter(function(p){return p[0]===x}).map(function(p){return p[1]}).sort(function(a,b){return a-b})}
function bad(){var xs={};PTS.forEach(function(p){xs[p[0]]=(xs[p[0]]||0)+1});return Object.keys(xs).filter(function(k){return xs[k]>1}).map(Number)}
function render(){var B=bad();
 vl.setAttribute('x1',G.X(vx));vl.setAttribute('x2',G.X(vx));vh.setAttribute('transform','translate('+G.X(vx)+','+(G.Y(0)+38)+')');var o=outs(vx);vl.setAttribute('stroke',o.length>1?RED:C.blue);
 PTS.forEach(function(p,i){var h=ps[i],hit=p[0]===vx;h.setAttribute('transform','translate('+G.X(p[0])+','+G.Y(p[1])+')');h._c.setAttribute('fill',hit?(o.length>1?RED:C.jade):(B.indexOf(p[0])>=0?C.peach:C.orange));h._c.setAttribute('r',hit?12:10);h.setAttribute('aria-label',t('Point')+' ('+p[0]+', '+p[1]+'). '+t('Use arrow keys to move.'))});
 if(B.length){st.innerHTML='<span class="m8-bad">✖ '+t('Not a function')+'</span>';why.textContent=t('Input {0} has {1} outputs: {2}.',B[0],outs(B[0]).length,outs(B[0]).join(', '))}
 else{st.innerHTML='<span style="color:#0E6B55">✔ '+t('This is a function')+'</span>';why.textContent=t('Every input has exactly one output.')}
 mach.innerHTML='<span>'+t('input')+'</span><span class="m8-io">'+vx+'</span><span>→</span><span class="m8-box">⚙ '+t('rule')+'</span><span>→</span>'+(o.length?o.map(function(y){return'<span class="m8-io'+(o.length>1?' m8-bad':'')+'">'+y+'</span>'}).join(''):'<i>'+t('no output')+'</i>');
 ms.innerHTML='';var xs=[],ys=[];PTS.forEach(function(p){if(xs.indexOf(p[0])<0)xs.push(p[0]);if(ys.indexOf(p[1])<0)ys.push(p[1])});xs.sort(function(a,b){return a-b});ys.sort(function(a,b){return a-b});
 S('ellipse',{cx:50,cy:85,rx:36,ry:80,fill:'#FFF7EA',stroke:INK,'stroke-width':2.5},ms);S('ellipse',{cx:190,cy:85,rx:36,ry:80,fill:'#FFF7EA',stroke:INK,'stroke-width':2.5},ms);
 function yy(i,n){return 85+(i-(n-1)/2)*Math.min(28,140/n)}
 PTS.forEach(function(p){var b=B.indexOf(p[0])>=0,y1=yy(xs.indexOf(p[0]),xs.length),y2=yy(ys.indexOf(p[1]),ys.length);S('line',{x1:64,y1:y1,x2:166,y2:y2,stroke:b?RED:INK,'stroke-width':b?3.5:2.2},ms);S('path',{d:'M166,'+y2+'l-9,-5v10z',fill:b?RED:INK},ms)});
 xs.forEach(function(x,i){txt(ms,50,yy(i,xs.length)+6,x,{'font-size':17,'font-weight':800,'text-anchor':'middle',fill:B.indexOf(x)>=0?RED:INK})});ys.forEach(function(y,i){txt(ms,190,yy(i,ys.length)+6,y,{'font-size':17,'font-weight':800,'text-anchor':'middle'})});
 pr.innerHTML='{ '+PTS.slice().sort(function(a,b){return a[0]-b[0]||a[1]-b[1]}).map(function(p){return'<span'+(B.indexOf(p[0])>=0?' class="m8-bad"':'')+'>('+p[0]+', '+p[1]+')</span>'}).join(', ')+' }';tk.reset()}
var tm=0;sw.onclick=function(){clearInterval(tm);var B=bad();if(RM){vx=B.length?B[0]:8;render();return}vx=0;render();tm=setInterval(function(){if(vx>=8||outs(vx).length>1){clearInterval(tm);return}vx++;render()},380)};
var tk=task(el,t('Move just ONE point so the relation becomes a function.'),function(){return bad().length?t('Still not a function: a vertical line hits two points at x = {0}.',bad()[0]):true},t('A function never has two points straight above each other, so any vertical line hits the graph at most once.'));
render()});};
