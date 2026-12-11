window.MZX=window.MZX||{};
window.MZX['m8-pythagoras']=function(el,api){'use strict';
(function(go){if(window.MZ8K)return go(window.MZ8K(el,api));var s=document.querySelector('script[data-m8k]');if(!s){s=document.createElement('script');s.src='/js/explorers/m8-kit.js?v=1';s.setAttribute('data-m8k','');document.head.appendChild(s)}
s.addEventListener('load',function(){go(window.MZ8K(el,api))});s.addEventListener('error',function(){el.innerHTML='<p class="mzx-loading">'+api.T('This explorer could not load.')+'</p>'})})(function(K){
var t=K.t,S=K.S,H=K.H,css=K.css,N=K.N,gcd=K.gcd,F=K.F,clamp=K.clamp,txt=K.txt,plane=K.plane,pt=K.pt,drag=K.drag,task=K.task,seg=K.seg,slider=K.slider,C=K.C,INK=C.ink,RM=K.RM;
css('m8-pythagoras','.mzx-m8-pythagoras .m8-fig{flex:1.5 1 330px}.mzx-m8-pythagoras .m8-eqs{font:800 1.3rem var(--font-display,system-ui);line-height:1.5}.mzx-m8-pythagoras .m8-a{color:#1E4F69}.mzx-m8-pythagoras .m8-b{color:#0E6B55}.mzx-m8-pythagoras .m8-c{color:#B04F00}.mzx-m8-pythagoras .m8-top{margin-bottom:.6rem}');
el.classList.add('mzx-m8-pythagoras');
var a=3,b=4,view='sq',pr=0,anim=0,U=18,CA='#55B6E8',CB='#19A887',CC='#ED7100';
var tp=H('div',{'class':'m8-top'},el);seg(tp,[['sq',t('Squares on the sides')],['pf',t('Proof by rearranging')]],view,function(v){view=v;render()});
var wrap=H('div',{'class':'m8-main'},el),fig=H('div',{'class':'m8-fig'},wrap),side=H('div',{'class':'m8-side'},wrap);
var svg=S('svg',{viewBox:'0 0 470 470',role:'img','aria-label':t('Right triangle with squares on each side')},fig);
var g=S('g',{},svg);
function hd(col){var h=S('g',{},svg);S('circle',{r:18,'class':'m8-ring'},h);S('circle',{r:11,fill:col,stroke:INK,'stroke-width':3.5},h);return h}
var hA=hd(CA),hB=hd(CB);
var ce=H('div',{'class':'m8-card'},side);H('div',{'class':'m8-lab',style:'text-transform:none'},ce,'a² + b² = c²');var eqs=H('div',{'class':'m8-eqs'},ce);
var note=H('p',{style:'margin:0;font-size:.9rem;font-weight:700;color:#6E5A48'},side);
var rb=H('button',{type:'button','class':'mzx-btn'},side,'⇄ '+t('Rearrange the triangles'));rb.style.alignSelf='flex-start';
function X(x){return 26+(x+8)*U}function Y(y){return 6+(16-y)*U}
function P(ps,a2){return S('polygon',Object.assign({points:ps.map(function(q){return X(q[0]).toFixed(1)+','+Y(q[1]).toFixed(1)}).join(' '),stroke:INK,'stroke-width':3,'stroke-linejoin':'round'},a2),g)}
function L(x1,y1,x2,y2,c){S('line',{x1:X(x1),y1:Y(y1),x2:X(x2),y2:Y(y2),stroke:c||'rgba(42,26,13,.28)','stroke-width':1.5},g)}
function lab(x,y,s,sz,col){return txt(g,X(x),Y(y)+sz*.35,s,{'font-size':sz,'font-weight':800,'text-anchor':'middle',fill:col||INK,stroke:'#fff','stroke-width':4,'paint-order':'stroke'})}
function c2(){return a*a+b*b}
function cs(){var n=c2(),r=Math.sqrt(n);return r%1?'√'+n+' ≈ '+N(r,2):'√'+n+' = '+r}
function squares(){var i,c=Math.sqrt(c2()),ux=-a/c,uy=b/c,nx=b/c,ny=a/c;
 P([[0,0],[a,0],[a,-a],[0,-a]],{fill:CA,'fill-opacity':.55});for(i=1;i<a;i++){L(i,0,i,-a);L(0,-i,a,-i)}
 P([[0,0],[0,b],[-b,b],[-b,0]],{fill:CB,'fill-opacity':.55});for(i=1;i<b;i++){L(-i,0,-i,b);L(0,i,-b,i)}
 P([[a,0],[0,b],[b,a+b],[a+b,a]],{fill:CC,'fill-opacity':.45});for(i=1;i<c;i++){L(a+ux*i,uy*i,a+ux*i+nx*c,uy*i+ny*c);L(a+nx*i,ny*i,a+nx*i+ux*c,ny*i+uy*c)}
 P([[0,0],[a,0],[0,b]],{fill:C.gold,'stroke-width':4});S('path',{d:'M'+X(0.7)+','+Y(0)+'V'+Y(0.7)+'H'+X(0),fill:'none',stroke:INK,'stroke-width':2.5},g);
 lab(a/2,-a/2,'a² = '+a*a,Math.max(13,Math.min(20,a*6)));lab(-b/2,b/2,'b² = '+b*b,Math.max(13,Math.min(20,b*6)));lab((a+b)/2,(a+b)/2,'c² = '+c2(),20);
 lab(a/2,0.9,'a = '+a,15,'#1E4F69');lab(0.25,b/2,'b = '+b,15,'#0E6B55').setAttribute('text-anchor','start');
 hA.setAttribute('transform','translate('+X(a)+','+Y(0)+')');hB.setAttribute('transform','translate('+X(0)+','+Y(b)+')')}
function proof(p){var s=a+b,u=400/s,ox=35,oy=435,Q=function(ps,sh,fill,op){return S('polygon',{points:ps.map(function(q){return(ox+(q[0]+sh[0]*p)*u).toFixed(1)+','+(oy-(q[1]+sh[1]*p)*u).toFixed(1)}).join(' '),fill:fill,'fill-opacity':op==null?1:.6,opacity:op==null?1:op,stroke:INK,'stroke-width':3,'stroke-linejoin':'round'},g)},z=[0,0];
 var tl=function(x,y,s2,o){txt(g,ox+x*u,oy-y*u+8,s2,{'font-size':24,'font-weight':800,'text-anchor':'middle',fill:INK,stroke:'#fff','stroke-width':5,'paint-order':'stroke',opacity:o})};
 Q([[0,0],[s,0],[s,s],[0,s]],z,'#FFF7EA');
 Q([[a,0],[s,a],[b,s],[0,b]],z,CC,1-p);Q([[0,0],[a,0],[a,a],[0,a]],z,CA,p);Q([[a,a],[s,a],[s,s],[a,s]],z,CB,p);
 Q([[0,0],[a,0],[0,b]],[0,a],C.gold);Q([[s,0],[s,a],[a,0]],z,C.peach);Q([[s,s],[b,s],[s,a]],[-b,0],C.gold);Q([[0,s],[0,b],[b,s]],[a,-b],C.peach);
 tl(s/2,s/2,'c²',1-p);tl(a/2,a/2,'a²',p);tl(a+b/2,a+b/2,'b²',p)}
function render(){g.innerHTML='';var sq=view==='sq';hA.style.display=hB.style.display=sq?'':'none';rb.style.display=sq?'none':'';
 if(sq)squares();else proof(pr);
 hA.setAttribute('aria-label','a = '+a+'. '+t('Use left and right arrows.'));hB.setAttribute('aria-label','b = '+b+'. '+t('Use up and down arrows.'));
 eqs.innerHTML='<span class="m8-a">'+a+'²</span> + <span class="m8-b">'+b+'²</span> = <span class="m8-c">c²</span><br><span class="m8-a">'+a*a+'</span> + <span class="m8-b">'+b*b+'</span> = <span class="m8-c">'+c2()+'</span><br>c = '+cs();
 note.textContent=sq?t('Drag the blue and green dots to change the legs a and b.'):pr?t('Same big square, same 4 triangles. The space left over is a² + b².'):t('Same big square, same 4 triangles. The space left over is c².');tk.reset()}
rb.onclick=function(){var to=pr?0:1,fr=pr,t0=performance.now();cancelAnimationFrame(anim);if(RM){pr=to;render();return}(function f(n){var k=Math.min(1,(n-t0)/1100),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;pr=fr+(to-fr)*e;render();if(k<1)anim=requestAnimationFrame(f)})(t0)};
drag(svg,hA,function(x){var v=clamp(Math.round((x-26)/U-8),1,8);if(v!==a){a=v;render()}},function(dx){a=clamp(a+dx,1,8);render()});
drag(svg,hB,function(x,y){var v=clamp(Math.round(16-(y-6)/U),1,8);if(v!==b){b=v;render()}},function(dx,dy){b=clamp(b+dy,1,8);render()});
var tk=task(el,t('3, 4, 5 is a right triangle with whole-number sides. Find ANOTHER one where c is a whole number too.'),function(){var c=Math.sqrt(c2());return c%1?t('c = √{0} is not a whole number. Hint: try doubling!',c2()):(a===3&&b===4||a===4&&b===3)?t('That is 3, 4, 5. Find a different one!'):true},t('The two smaller squares always fill exactly the same area as the biggest square: a² + b² = c². Doubling 3, 4, 5 gives 6, 8, 10 — it works too!'));
render()});};
