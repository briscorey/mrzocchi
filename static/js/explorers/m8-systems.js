window.MZX=window.MZX||{};
window.MZX['m8-systems']=function(el,api){'use strict';
(function(go){if(window.MZ8K)return go(window.MZ8K(el,api));var s=document.querySelector('script[data-m8k]');if(!s){s=document.createElement('script');s.src='/js/explorers/m8-kit.js?v=1';s.setAttribute('data-m8k','');document.head.appendChild(s)}
s.addEventListener('load',function(){go(window.MZ8K(el,api))});s.addEventListener('error',function(){el.innerHTML='<p class="mzx-loading">'+api.T('This explorer could not load.')+'</p>'})})(function(K){
var t=K.t,S=K.S,H=K.H,css=K.css,N=K.N,gcd=K.gcd,F=K.F,clamp=K.clamp,txt=K.txt,plane=K.plane,pt=K.pt,drag=K.drag,task=K.task,seg=K.seg,slider=K.slider,C=K.C,INK=C.ink,RM=K.RM;
css('m8-systems','.mzx-m8-systems .m8-fig{flex:1.5 1 330px}.mzx-m8-systems .m8-eqr{font:800 1.25rem var(--font-display,system-ui);display:flex;align-items:center;gap:.45rem;margin:.15rem 0}.mzx-m8-systems .m8-dot{width:16px;height:16px;border-radius:50%;border:2.5px solid #2A1A0D;flex:none}.mzx-m8-systems .m8-fr{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;font-size:.72em;line-height:1.05;margin:0 .1em}.mzx-m8-systems .m8-fr span+span{border-top:2px solid currentColor}.mzx-m8-systems .m8-st{font:800 1.15rem var(--font-display,system-ui)}.mzx-m8-systems .m8-chk{font-size:.92rem}');
el.classList.add('mzx-m8-systems');
var L=[[[-4,-3],[0,1]],[[-2,1],[3,-4]]],COL=[C.blue,C.red],step=0;
var wrap=H('div',{'class':'m8-main'},el),fig=H('div',{'class':'m8-fig'},wrap),side=H('div',{'class':'m8-side'},wrap);
var svg=S('svg',{viewBox:'0 0 470 470',role:'img','aria-label':t('Two lines on a coordinate grid')},fig);
var G=plane(svg,{x0:-7,x1:7,y0:-7,y1:7,L:26,T:6,W:438,H:438,lab:1});
var g=S('g',{'clip-path':G.clip},svg);
var ul=[],ln=COL.map(function(c,i){ul.push(S('line',{stroke:INK,'stroke-width':i?9:11},g));return S('line',{stroke:c,'stroke-width':i?5:7},g)});
var ix=S('g',{},svg);S('circle',{r:12,fill:C.gold,stroke:INK,'stroke-width':3.5},ix);var ixl=txt(ix,16,-14,'',{'font-size':19,'font-weight':800,fill:INK,stroke:'#fff','stroke-width':5,'paint-order':'stroke'});
var hs=[];L.forEach(function(l,i){l.forEach(function(p,k){var h=S('g',{},svg);S('circle',{r:16,'class':'m8-ring'},h);S('circle',{r:9,fill:'#fff',stroke:COL[i],'stroke-width':5},h);hs.push(h);
 drag(svg,h,function(x,y){mv(i,k,clamp(Math.round(G.ix(x)),-7,7),clamp(Math.round(G.iy(y)),-7,7))},function(dx,dy){mv(i,k,clamp(p[0]+dx,-7,7),clamp(p[1]+dy,-7,7))})})});
function mv(i,k,x,y){var o=L[i][1-k];if(x===o[0]&&y===o[1])return;var p=L[i][k];if(p[0]===x&&p[1]===y)return;p[0]=x;p[1]=y;render()}
var ce=H('div',{'class':'m8-card'},side);H('div',{'class':'m8-lab'},ce,t('The system'));var eqs=[H('div',{'class':'m8-eqr'},ce),H('div',{'class':'m8-eqr'},ce)];
var cs=H('div',{'class':'m8-card'},side);H('div',{'class':'m8-lab'},cs,t('Solution'));var st=H('div',{'class':'m8-st'},cs),chk=H('div',{'class':'m8-chk'},cs);
H('p',{style:'margin:0;font-size:.88rem;font-weight:700;color:#6E5A48'},side,t('Drag the white points to move each line.'));
function fr(n,d){var s=F(n,d);if(s.indexOf('/')<0)return s;var neg=s.charAt(0)==='−',q=s.replace('−','').split('/');return(neg?'−':'')+'<span class="m8-fr"><span>'+q[0]+'</span><span>'+q[1]+'</span></span>'}
function coef(l){var a=l[1][1]-l[0][1],b=l[0][0]-l[1][0];return[a,b,a*l[0][0]+b*l[0][1]]}
function eqH(l){var dx=l[1][0]-l[0][0],dy=l[1][1]-l[0][1];if(!dx)return'x = '+N(l[0][0],0);var bn=l[0][1]*dx-dy*l[0][0],s='y = ';
 if(dy){var ms=F(dy,dx);s+=(ms==='1'?'':ms==='−1'?'−':fr(dy,dx))+'x'}if(bn||!dy)s+=(dy?(bn*dx<0?' − ':' + ')+fr(Math.abs(bn),Math.abs(dx)):fr(bn,dx));return s}
function sol(){var A=coef(L[0]),B=coef(L[1]),D=A[0]*B[1]-B[0]*A[1];if(!D){return(A[0]*B[2]-B[0]*A[2]===0&&A[1]*B[2]-B[1]*A[2]===0)?{inf:1}:{none:1}}return{xn:A[2]*B[1]-B[2]*A[1],yn:A[0]*B[2]-B[0]*A[2],d:D}}
function render(){var s=sol();
 L.forEach(function(l,i){var dx=l[1][0]-l[0][0],dy=l[1][1]-l[0][1],k=30;[ln[i],ul[i]].forEach(function(e){e.setAttribute('x1',G.X(l[0][0]-dx*k));e.setAttribute('y1',G.Y(l[0][1]-dy*k));e.setAttribute('x2',G.X(l[0][0]+dx*k));e.setAttribute('y2',G.Y(l[0][1]+dy*k))});
  eqs[i].innerHTML='<span class="m8-dot" style="background:'+COL[i]+'"></span><span>'+eqH(l)+'</span>';
  l.forEach(function(p,k2){var h=hs[i*2+k2];h.setAttribute('transform','translate('+G.X(p[0])+','+G.Y(p[1])+')');h.setAttribute('aria-label',t('Line {0} point',i+1)+' ('+N(p[0],0)+', '+N(p[1],0)+'). '+t('Use arrow keys to move.'))})});
 ln[1].setAttribute('stroke-dasharray',s.inf?'12 10':'');ul[1].style.display=s.inf?'none':'';
 if(s.d){var x=s.xn/s.d,y=s.yn/s.d,inside=Math.abs(x)<=7&&Math.abs(y)<=7,lab='('+F(s.xn,s.d)+', '+F(s.yn,s.d)+')';ix.style.display=inside?'':'none';ix.setAttribute('transform','translate('+G.X(x)+','+G.Y(y)+')');ixl.textContent=lab;ixl.setAttribute('text-anchor',x>3?'end':'start');ixl.setAttribute('x',x>3?-16:16);
  st.innerHTML=t('One solution')+': <span style="color:#B04F00">x = '+fr(s.xn,s.d)+', y = '+fr(s.yn,s.d)+'</span>';
  chk.innerHTML=(inside?'':t('The lines cross off the grid.')+' ')+t('The lines cross at exactly one point. It makes both equations true.')}
 else{ix.style.display='none';st.innerHTML=s.inf?t('Infinitely many solutions'):t('No solution');chk.innerHTML=s.inf?t('Both equations describe the same line, so every point on it works.'):t('The lines are parallel: same slope, different intercept. They never meet.')}
 tk.reset()}
var tk=task(el,'<span id="m8sys-q"></span>',function(){var s=sol();if(step===0){if(s.d&&s.xn===2*s.d&&s.yn===3*s.d){step=1;setQ();return t('Great — (2, 3) solves both! Part 2: now make the lines parallel.')}return t('Not yet: the lines must cross exactly at (2, 3).')}
 return s.none?true:t('Not parallel yet. Parallel lines have the same slope.')},t('The solution of a system is where the lines cross, because that point is on both lines. Parallel lines (same slope) never cross: no solution.'));
function setQ(){el.querySelector('#m8sys-q').innerHTML=step?t('Part 2: Move the lines so the system has NO solution.'):t('Part 1: Move the lines so the solution of the system is (2, 3).')}
setQ();render()});};
