window.MZX=window.MZX||{};
window.MZX['m8-distance']=function(el,api){'use strict';
(function(go){if(window.MZ8K)return go(window.MZ8K(el,api));var s=document.querySelector('script[data-m8k]');if(!s){s=document.createElement('script');s.src='/js/explorers/m8-kit.js?v=1';s.setAttribute('data-m8k','');document.head.appendChild(s)}
s.addEventListener('load',function(){go(window.MZ8K(el,api))});s.addEventListener('error',function(){el.innerHTML='<p class="mzx-loading">'+api.T('This explorer could not load.')+'</p>'})})(function(K){
var t=K.t,S=K.S,H=K.H,css=K.css,N=K.N,gcd=K.gcd,F=K.F,clamp=K.clamp,txt=K.txt,plane=K.plane,pt=K.pt,drag=K.drag,task=K.task,seg=K.seg,slider=K.slider,C=K.C,INK=C.ink,RM=K.RM;
css('m8-distance','.mzx-m8-distance .m8-fig{flex:1.5 1 330px}.mzx-m8-distance .m8-st{line-height:1.7;font-variant-numeric:tabular-nums}.mzx-m8-distance .m8-d{font:800 1.6rem var(--font-display,system-ui)}.mzx-m8-distance .m8-o{color:#B04F00}.mzx-m8-distance .m8-u{color:#1E4F69}');
el.classList.add('mzx-m8-distance');
var P=[-4,-2],Q=[3,1];
var wrap=H('div',{'class':'m8-main'},el),fig=H('div',{'class':'m8-fig'},wrap),side=H('div',{'class':'m8-side'},wrap);
var svg=S('svg',{viewBox:'0 0 470 470',role:'img','aria-label':t('Two points on a grid joined by a right triangle')},fig);
var G=plane(svg,{x0:-7,x1:7,y0:-7,y1:7,L:26,T:6,W:438,H:438,lab:1});
var g=S('g',{'clip-path':G.clip},svg);
var tri=S('polygon',{fill:C.gold,'fill-opacity':.45,stroke:'none'},g),run=S('line',{stroke:C.orange,'stroke-width':6,'stroke-linecap':'round'},g),rise=S('line',{stroke:C.blue,'stroke-width':6,'stroke-linecap':'round'},g);
var hu=S('line',{stroke:INK,'stroke-width':9,'stroke-linecap':'round'},g),hy=S('line',{stroke:C.peach,'stroke-width':4,'stroke-linecap':'round'},g),ra=S('path',{fill:'none',stroke:INK,'stroke-width':2.5},g);
var L1=txt(svg,0,0,'',{'font-size':18,'font-weight':800,'text-anchor':'middle',fill:'#B04F00',stroke:'#fff','stroke-width':4,'paint-order':'stroke'}),L2=txt(svg,0,0,'',{'font-size':18,'font-weight':800,fill:'#1E4F69',stroke:'#fff','stroke-width':4,'paint-order':'stroke'}),L3=txt(svg,0,0,'',{'font-size':20,'font-weight':800,'text-anchor':'middle',fill:INK,stroke:'#fff','stroke-width':5,'paint-order':'stroke'});
function hd(n){var h=S('g',{},svg);S('circle',{r:17,'class':'m8-ring'},h);S('circle',{r:11,fill:C.red,stroke:INK,'stroke-width':3.5},h);var l=txt(h,14,-14,'',{'font-size':16,'font-weight':800,fill:INK,stroke:'#fff','stroke-width':4,'paint-order':'stroke'});h._l=l;h._n=n;return h}
var hP=hd('P'),hQ=hd('Q');
var cd=H('div',{'class':'m8-card'},side);H('div',{'class':'m8-lab'},cd,t('Distance from P to Q'));var dd=H('div',{'class':'m8-d'},cd);
var cw=H('div',{'class':'m8-card m8-st'},side);
H('p',{style:'margin:0;font-size:.88rem;font-weight:700;color:#6E5A48'},side,t('Drag P and Q. The legs of the right triangle are the horizontal and vertical differences.'));
function rad(n){var k=1,m=n;for(var i=2;i*i<=m;i++)while(m%(i*i)===0){m/=i*i;k*=i}return m===1?String(k):(k>1?k+'√'+m:'√'+m)}
function br(v){return v<0?'('+N(v,0)+')':N(v,0)}
function d2(){var x=Q[0]-P[0],y=Q[1]-P[1];return x*x+y*y}
function render(){var dx=Q[0]-P[0],dy=Q[1]-P[1],R=[Q[0],P[1]],n=d2(),d=Math.sqrt(n);
 tri.setAttribute('points',[P,R,Q].map(function(q){return G.X(q[0])+','+G.Y(q[1])}).join(' '));
 run.setAttribute('x1',G.X(P[0]));run.setAttribute('x2',G.X(R[0]));run.setAttribute('y1',G.Y(P[1]));run.setAttribute('y2',G.Y(P[1]));
 rise.setAttribute('x1',G.X(R[0]));rise.setAttribute('x2',G.X(R[0]));rise.setAttribute('y1',G.Y(R[1]));rise.setAttribute('y2',G.Y(Q[1]));
 [hu,hy].forEach(function(e){e.setAttribute('x1',G.X(P[0]));e.setAttribute('y1',G.Y(P[1]));e.setAttribute('x2',G.X(Q[0]));e.setAttribute('y2',G.Y(Q[1]))});
 var sx=dx>0?-1:1,sy=dy>0?1:-1;ra.setAttribute('d',dx&&dy?'M'+G.X(R[0]+sx*.6)+','+G.Y(R[1])+'V'+G.Y(R[1]+sy*.6)+'H'+G.X(R[0]):'');
 L1.textContent=dx?N(Math.abs(dx),0):'';L1.setAttribute('x',G.X(P[0]+dx/2));L1.setAttribute('y',G.Y(P[1])+(dy>0?24:-12));
 L2.textContent=dy?N(Math.abs(dy),0):'';L2.setAttribute('x',G.X(R[0])+(dx>0?10:-10));L2.setAttribute('text-anchor',dx>0?'start':'end');L2.setAttribute('y',G.Y(P[1]+dy/2)+6);
 var mx=G.X((P[0]+Q[0])/2),my=G.Y((P[1]+Q[1])/2),len=Math.hypot(dx,dy)||1;L3.textContent=n?'d':'';L3.setAttribute('x',mx-dy/len*20);L3.setAttribute('y',my-dx/len*20+7);
 [hP,hQ].forEach(function(h,i){var q=i?Q:P;h.setAttribute('transform','translate('+G.X(q[0])+','+G.Y(q[1])+')');h._l.textContent=h._n+' ('+N(q[0],0)+', '+N(q[1],0)+')';h._l.setAttribute('text-anchor',q[0]>3?'end':'start');h._l.setAttribute('x',q[0]>3?-14:14);h._l.setAttribute('y',q[1]>5?30:-14);h.setAttribute('aria-label',h._l.textContent+'. '+t('Use arrow keys to move.'))});
 var r=rad(n);dd.innerHTML='d = '+(d%1?'√'+n+(r!=='√'+n?' = '+r:'')+' ≈ ':'')+t((d%1?N(d,2):N(d,0))+' units');
 cw.innerHTML='<span class="m8-o">'+t('across')+' = |'+N(Q[0],0)+' − '+br(P[0])+'| = <b>'+Math.abs(dx)+'</b></span><br><span class="m8-u">'+t('up')+' = |'+N(Q[1],0)+' − '+br(P[1])+'| = <b>'+Math.abs(dy)+'</b></span><br>d² = '+Math.abs(dx)+'² + '+Math.abs(dy)+'² = '+dx*dx+' + '+dy*dy+' = <b>'+n+'</b><br>d = √'+n+(d%1?' ≈ '+N(d,2):' = '+d);tk.reset()}
function mover(A,B){return[function(x,y){var u=clamp(Math.round(G.ix(x)),-7,7),v=clamp(Math.round(G.iy(y)),-7,7);if((u!==A[0]||v!==A[1])&&!(u===B[0]&&v===B[1])){A[0]=u;A[1]=v;render()}},function(dx,dy){var u=clamp(A[0]+dx,-7,7),v=clamp(A[1]+dy,-7,7);if(!(u===B[0]&&v===B[1])){A[0]=u;A[1]=v;render()}}]}
var mp=mover(P,Q),mq=mover(Q,P);drag(svg,hP,mp[0],mp[1]);drag(svg,hQ,mq[0],mq[1]);
var tk=task(el,t('Place P and Q exactly 10 units apart, but NOT on the same horizontal or vertical line.'),function(){var dx=Q[0]-P[0],dy=Q[1]-P[1];if(!dx||!dy)return t('That is along a grid line. Make a slanted distance of 10!');return d2()===100?true:t('The distance is √{0}. You need d² = 100. Which two squares add to 100?',d2())},t('Distance on a grid is just Pythagoras: the legs are the across and up differences. 6² + 8² = 36 + 64 = 100, so d = 10.'));
render()});};
