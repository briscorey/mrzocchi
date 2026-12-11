window.MZX=window.MZX||{};
window.MZX['m8-slope-triangles']=function(el,api){'use strict';
(function(go){if(window.MZ8K)return go(window.MZ8K(el,api));var s=document.querySelector('script[data-m8k]');if(!s){s=document.createElement('script');s.src='/js/explorers/m8-kit.js?v=1';s.setAttribute('data-m8k','');document.head.appendChild(s)}
s.addEventListener('load',function(){go(window.MZ8K(el,api))});s.addEventListener('error',function(){el.innerHTML='<p class="mzx-loading">'+api.T('This explorer could not load.')+'</p>'})})(function(K){
var t=K.t,S=K.S,H=K.H,css=K.css,N=K.N,gcd=K.gcd,F=K.F,clamp=K.clamp,txt=K.txt,plane=K.plane,pt=K.pt,drag=K.drag,task=K.task,seg=K.seg,slider=K.slider,C=K.C,INK=C.ink,RM=K.RM;
css('m8-slope-triangles','.mzx-m8-slope-triangles .m8-fig{flex:1.5 1 330px}.mzx-m8-slope-triangles .m8-m{font:800 1.9rem var(--font-display,system-ui);line-height:1.1}.mzx-m8-slope-triangles .m8-fr{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;font-size:.8em;line-height:1.05;margin:0 .15em}.mzx-m8-slope-triangles .m8-fr span+span{border-top:3px solid currentColor}.mzx-m8-slope-triangles .m8-cmp{display:grid;grid-template-columns:auto 1fr;gap:.2rem .6rem;align-items:center}.mzx-m8-slope-triangles .m8-sw{width:18px;height:18px;border:2px solid #2A1A0D;border-radius:5px}');
el.classList.add('mzx-m8-slope-triangles');
var P=[-3,-2],Q=[3,2],j=2,jm=0;
var wrap=H('div',{'class':'m8-main'},el),fig=H('div',{'class':'m8-fig'},wrap),side=H('div',{'class':'m8-side'},wrap);
var svg=S('svg',{viewBox:'0 0 470 470',role:'img','aria-label':t('A line through two points with slope triangles')},fig);
var G=plane(svg,{x0:-7,x1:7,y0:-7,y1:7,L:26,T:6,W:438,H:438,lab:1});
var g=S('g',{'clip-path':G.clip},svg);
var line=S('line',{stroke:INK,'stroke-width':4,'stroke-linecap':'round'},g);
function tri(fill,w){var o={p:S('polygon',{fill:fill,'fill-opacity':.55,stroke:INK,'stroke-width':2.5,'stroke-linejoin':'round'},g),run:S('line',{stroke:C.orange,'stroke-width':w,'stroke-linecap':'round'},g),rise:S('line',{stroke:C.blue,'stroke-width':w,'stroke-linecap':'round'},g)};
 o.rl=txt(svg,0,0,'',{'font-size':19,'font-weight':800,'text-anchor':'middle',fill:'#B04F00',stroke:'#fff','stroke-width':4,'paint-order':'stroke'});o.ul=txt(svg,0,0,'',{'font-size':19,'font-weight':800,fill:'#1E4F69',stroke:'#fff','stroke-width':4,'paint-order':'stroke'});return o}
var big=tri(C.gold,6),mini=tri(C.bamboo,4);
function setTri(o,a,dx,dy,lab){var b=[a[0]+dx,a[1]],c=[a[0]+dx,a[1]+dy];
 o.p.setAttribute('points',[a,b,c].map(function(q){return G.X(q[0])+','+G.Y(q[1])}).join(' '));
 o.run.setAttribute('x1',G.X(a[0]));o.run.setAttribute('x2',G.X(b[0]));o.run.setAttribute('y1',G.Y(a[1]));o.run.setAttribute('y2',G.Y(a[1]));
 o.rise.setAttribute('x1',G.X(b[0]));o.rise.setAttribute('x2',G.X(b[0]));o.rise.setAttribute('y1',G.Y(b[1]));o.rise.setAttribute('y2',G.Y(c[1]));
 var show=dx&&dy;o.p.style.display=o.rise.style.display=o.rl.style.display=o.ul.style.display=show||lab?'':'none';
 o.rl.textContent=(lab?t('run')+' ':'')+N(dx,0);o.rl.setAttribute('x',G.X(a[0]+dx/2));o.rl.setAttribute('y',G.Y(a[1])+(dy>0?22:-10));
 o.ul.textContent=(lab?t('rise')+' ':'')+N(dy,0);o.ul.setAttribute('x',G.X(b[0])+(dx>0?9:-9));o.ul.setAttribute('text-anchor',dx>0?'start':'end');o.ul.setAttribute('y',G.Y(a[1]+dy/2)+6)}
function handle(name,col){var h=S('g',{},svg);S('circle',{r:17,'class':'m8-ring'},h);S('circle',{r:11,fill:col,stroke:INK,'stroke-width':3.5},h);txt(h,0,5,name,{'font-size':13,'font-weight':900,'text-anchor':'middle',fill:INK,'pointer-events':'none'});return h}
var mh=S('g',{},svg);S('circle',{r:14,'class':'m8-ring'},mh);S('rect',{x:-7,y:-7,width:14,height:14,rx:3,fill:C.bamboo,stroke:INK,'stroke-width':3},mh);
var hP=handle('P',C.peach),hQ=handle('Q',C.peach);
var cm=H('div',{'class':'m8-card'},side);H('div',{'class':'m8-lab'},cm,t('Slope'));var mEl=H('div',{'class':'m8-m'},cm),dEl=H('div',{},cm);
var cf=H('div',{'class':'m8-card'},side);H('div',{'class':'m8-lab',style:'text-transform:none'},cf,'m = (y₂ − y₁) ÷ (x₂ − x₁)');var fEl=H('div',{'class':'m8-mono'},cf);
var cc=H('div',{'class':'m8-card m8-cmp'},side);H('span',{'class':'m8-sw',style:'background:#FFC55E'},cc);var c1=H('span',{},cc);H('span',{'class':'m8-sw',style:'background:#B6CF4C'},cc);var c2=H('span',{},cc);
H('p',{style:'margin:0;font-size:.88rem;font-weight:700;color:#6E5A48'},side,t('Drag P and Q. Slide the small green square along the line.'));
function frac(n,d){return'<span class="m8-fr"><span>'+N(n,0)+'</span><span>'+N(d,0)+'</span></span>'}
function P2(q){return'('+N(q[0],0)+', '+N(q[1],0)+')'}
function render(){var dx=Q[0]-P[0],dy=Q[1]-P[1],vx=dx,vy=dy,L=30;
 line.setAttribute('x1',G.X(P[0]-vx*L));line.setAttribute('y1',G.Y(P[1]-vy*L));line.setAttribute('x2',G.X(P[0]+vx*L));line.setAttribute('y2',G.Y(P[1]+vy*L));
 setTri(big,P,dx,dy,1);var gg=gcd(dx,dy),rx=dx/gg,ry=dy/gg;
 var lo=99,hi=-99,i;for(i=-30;i<=30;i++){var x0=P[0]+i*rx,y0=P[1]+i*ry;if(Math.abs(x0)<=7&&Math.abs(y0)<=7&&Math.abs(x0+rx)<=7&&Math.abs(y0+ry)<=7){lo=Math.min(lo,i);hi=Math.max(hi,i)}}if(lo>hi){lo=hi=0}if(!jm&&j>=0&&j<gg){j=gg<=hi?gg:-1>=lo?-1:j}j=clamp(j,lo,hi);
 var a=[P[0]+j*rx,P[1]+j*ry];setTri(mini,a,rx,ry,0);mh.setAttribute('transform','translate('+G.X(a[0])+','+G.Y(a[1])+')');mh.style.display=dx&&dy?'':'none';
 hP.setAttribute('transform','translate('+G.X(P[0])+','+G.Y(P[1])+')');hQ.setAttribute('transform','translate('+G.X(Q[0])+','+G.Y(Q[1])+')');
 hP.setAttribute('aria-label','P '+P2(P)+'. '+t('Use arrow keys to move.'));hQ.setAttribute('aria-label','Q '+P2(Q)+'. '+t('Use arrow keys to move.'));
 if(!dx){mEl.innerHTML=t('undefined');dEl.textContent=t('Vertical line: the run is 0, and we cannot divide by 0.')}
 else{var s=F(dy,dx);mEl.innerHTML='m = '+frac(dy,dx)+(gg>1||dx<0?' = '+(s.indexOf('/')>0?frac(dy/gg*(dx<0?-1:1),Math.abs(dx/gg)):s):'')+(s.indexOf('/')>0?' ≈ '+N(dy/dx):'');
  dEl.textContent=!dy?t('Zero slope: a flat line.'):dy/dx>0?t('Positive: the line goes up to the right.'):t('Negative: the line goes down to the right.')}
 fEl.innerHTML='= ('+N(Q[1],0)+' − '+(P[1]<0?'('+N(P[1],0)+')':P[1])+') ÷ ('+N(Q[0],0)+' − '+(P[0]<0?'('+N(P[0],0)+')':P[0])+')<br>= '+N(dy,0)+' ÷ '+N(dx,0);
 c1.innerHTML=t('Big triangle')+': '+N(dy,0)+' ÷ '+N(dx,0)+(dx?' = <b>'+F(dy,dx)+'</b>':'');c2.innerHTML=t('Small triangle')+': '+N(ry,0)+' ÷ '+N(rx,0)+(dx?' = <b>'+F(ry,rx)+'</b>':'');tk.reset()}
function mover(A,B){return[function(x,y){var u=clamp(Math.round(G.ix(x)),-7,7),v=clamp(Math.round(G.iy(y)),-7,7);if((u!==A[0]||v!==A[1])&&!(u===B[0]&&v===B[1])){A[0]=u;A[1]=v;render()}},
 function(dx,dy){var u=clamp(A[0]+dx,-7,7),v=clamp(A[1]+dy,-7,7);if(!(u===B[0]&&v===B[1])){A[0]=u;A[1]=v;render()}}]}
var mp=mover(P,Q),mq=mover(Q,P);drag(svg,hP,mp[0],mp[1]);drag(svg,hQ,mq[0],mq[1]);
drag(svg,mh,function(x,y){var dx=Q[0]-P[0],dy=Q[1]-P[1],gg=gcd(dx,dy),rx=dx/gg,ry=dy/gg,nj=Math.round(((G.ix(x)-P[0])*rx+(G.iy(y)-P[1])*ry)/(rx*rx+ry*ry));jm=1;if(nj!==j){j=nj;render()}},function(dx,dy){jm=1;j+=(dx||dy);render()},t('Small slope triangle. Use arrow keys to slide it along the line.'));
var tk=task(el,t('Move P and Q to make a line with slope −3/2.'),function(){var dx=Q[0]-P[0],dy=Q[1]-P[1];return dx&&dy*2===-3*dx?true:t('Your slope is {0}. Try a rise of −3 for a run of 2.',dx?F(dy,dx):t('undefined'))},t('Every slope triangle on a line has the same angles (they are similar), so rise ÷ run is the same everywhere: the slope of a line is constant.'));
render()});};
