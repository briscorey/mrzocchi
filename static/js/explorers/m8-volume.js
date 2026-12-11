window.MZX=window.MZX||{};
window.MZX['m8-volume']=function(el,api){'use strict';
(function(go){if(window.MZ8K)return go(window.MZ8K(el,api));var s=document.querySelector('script[data-m8k]');if(!s){s=document.createElement('script');s.src='/js/explorers/m8-kit.js?v=1';s.setAttribute('data-m8k','');document.head.appendChild(s)}
s.addEventListener('load',function(){go(window.MZ8K(el,api))});s.addEventListener('error',function(){el.innerHTML='<p class="mzx-loading">'+api.T('This explorer could not load.')+'</p>'})})(function(K){
var t=K.t,S=K.S,H=K.H,css=K.css,N=K.N,gcd=K.gcd,F=K.F,clamp=K.clamp,txt=K.txt,plane=K.plane,pt=K.pt,drag=K.drag,task=K.task,seg=K.seg,slider=K.slider,C=K.C,INK=C.ink,RM=K.RM;
css('m8-volume','.mzx-m8-volume .m8-fig{flex:1.4 1 300px}.mzx-m8-volume .m8-fr{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;font-size:.7em;line-height:1.05;margin:0 .1em}.mzx-m8-volume .m8-fr span+span{border-top:2px solid currentColor}.mzx-m8-volume .m8-vg{display:grid;grid-template-columns:1fr;gap:.5rem}.mzx-m8-volume .m8-vg .m8-card{font-size:.92rem}.mzx-m8-volume .m8-v{font:800 1.12rem var(--font-display,system-ui)}.mzx-m8-volume .m8-fill{font:800 1.1rem var(--font-display,system-ui);color:#1E4F69}.mzx-m8-volume .m8-bar{display:flex;flex-wrap:wrap;gap:.5rem;align-items:center;margin:.5rem 0}.mzx-m8-volume .m8-pour{background:#55B6E8}.mzx-m8-volume button:disabled{opacity:.5;cursor:default}');
el.classList.add('mzx-m8-volume');
var r=3,h=8,mode='cone',n=0,busy=0,SC=17,BASE=318,WATER=C.sky;
var top=H('div',{'class':'m8-bar'},el);
seg(top,[['cone',t('Cone and cylinder')],['sphere',t('Sphere and cylinder')]],mode,function(v){mode=v;if(v==='sphere'){h=2*r}n=0;render()});
var wrap=H('div',{'class':'m8-main'},el),fig=H('div',{'class':'m8-fig'},wrap),side=H('div',{'class':'m8-side'},wrap),cap=H('div',{style:'font-weight:800;color:#6E5A48'},fig);
var svg=S('svg',{viewBox:'0 100 420 274',role:'img','aria-label':t('A cone, a cylinder and a sphere with water')},fig);
var shapes=S('g',{},svg);
var bar=H('div',{'class':'m8-bar'},fig);
var pb=H('button',{type:'button','class':'mzx-btn m8-pour'},bar),eb=H('button',{type:'button','class':'m8-sb'},bar,'↺ '+t('Empty the cylinder')),fl=H('span',{'class':'m8-fill','aria-live':'polite'},bar);
var sr=H('div',{'class':'mzx-row'},side);
var sR=slider(sr,'',1,4,1,r,function(v){r=v;if(mode==='sphere')h=2*r;n=0;render()}),sH=slider(sr,'',2,8,1,h,function(v){h=v;n=0;render()});
var vg=H('div',{'class':'m8-vg'},side),cards=[0,1,2].map(function(){return H('div',{'class':'m8-card'},vg)});
function pi(num,den){var s=F(num,den),q=s.split('/');return(s==='1'?'':q[1]?'<span class="m8-fr"><span>'+q[0]+'</span><span>'+q[1]+'</span></span>':s)+'π'}
function vol(num,den){return pi(num,den)+' ≈ '+N(num/den*Math.PI,1)+' cm³'}
function ell(p,cx,cy,rx,a){return S('ellipse',Object.assign({cx:cx,cy:cy,rx:rx,ry:rx*0.3},a),p)}
var full={};
function cyl(p,cx,lev){var R=r*SC,Hh=h*SC,y0=BASE-Hh;
 S('path',{d:'M'+(cx-R)+','+y0+'V'+BASE+'A'+R+','+R*0.3+' 0 0 0 '+(cx+R)+','+BASE+'V'+y0,fill:'#fff',stroke:INK,'stroke-width':3.5},p);
 if(lev>0){var wy=BASE-Hh*Math.min(lev,1);S('path',{d:'M'+(cx-R)+','+wy+'V'+BASE+'A'+R+','+R*0.3+' 0 0 0 '+(cx+R)+','+BASE+'V'+wy,fill:WATER,stroke:INK,'stroke-width':3.5},p);ell(p,cx,wy,R,{fill:'#8FD0F0',stroke:INK,'stroke-width':2.5})}
 ell(p,cx,y0,R,{fill:'none',stroke:INK,'stroke-width':3.5});
 for(var k=1;k<3;k++){var ty=BASE-Hh*k/3;S('line',{x1:cx+R-12,x2:cx+R,y1:ty,y2:ty,stroke:INK,'stroke-width':2.5},p);txt(p,cx+R+6,ty+5,k+'/3',{'font-size':14,'font-weight':800,fill:'#6E5A48'})}
 txt(p,cx,BASE+R*0.3+22,t('cylinder'),{'font-size':17,'font-weight':800,'text-anchor':'middle'});
 S('line',{x1:cx-R-14,x2:cx-R-14,y1:y0,y2:BASE,stroke:'#6E5A48','stroke-width':2,'stroke-dasharray':'4 3'},p);txt(p,cx-R-20,(y0+BASE)/2+5,'h = '+h,{'font-size':15,'font-weight':800,'text-anchor':'end',fill:'#6E5A48'});
 S('line',{x1:cx,x2:cx+R,y1:y0,y2:y0,stroke:C.orange,'stroke-width':3.5},p);S('circle',{cx:cx,cy:y0,r:3.5,fill:INK},p);txt(p,cx+R+6,y0+5,'r = '+r,{'font-size':15,'font-weight':800,fill:'#B04F00',stroke:'#fff','stroke-width':3,'paint-order':'stroke'})}
function cone(p,cx,cy,water){var R=r*SC,Hh=h*SC,g=S('g',{},p),by=cy-Hh;
 S('path',{d:'M'+(cx-R)+','+by+'L'+cx+','+cy+'L'+(cx+R)+','+by+'Z',fill:water?WATER:'#fff',stroke:INK,'stroke-width':3.5,'stroke-linejoin':'round'},g);
 ell(g,cx,by,R,{fill:water?'#8FD0F0':'#FFF7EA',stroke:INK,'stroke-width':3.5});return g}
function ball(p,cx,cy,water){var R=r*SC,g=S('g',{},p);S('circle',{cx:cx,cy:cy,r:R,fill:water?WATER:'#fff',stroke:INK,'stroke-width':3.5},g);
 S('path',{d:'M'+(cx-R)+','+cy+'A'+R+','+R*0.3+' 0 0 0 '+(cx+R)+','+cy,fill:'none',stroke:INK,'stroke-width':2,'stroke-dasharray':'5 4'},g);S('circle',{cx:cx-R*.4,cy:cy-R*.45,r:R*.14,fill:'#fff',opacity:.7},g);return g}
function draw(lev,pose){shapes.innerHTML='';cap.textContent=mode==='cone'?t('Same radius, same height.'):t('The cylinder just fits around the sphere: h = 2r.');cyl(shapes,300,lev);var R=r*SC,ox=95,oy=mode==='cone'?BASE:BASE-R,g;
 g=mode==='cone'?cone(shapes,ox,oy,!pose||pose.w>0):ball(shapes,ox,oy,!pose||pose.w>0);
 txt(shapes,ox,BASE+R*0.3+22,mode==='cone'?t('cone'):t('sphere'),{'font-size':17,'font-weight':800,'text-anchor':'middle'});
 if(pose){var cyc=mode==='cone'?oy-h*SC*2/3:oy;g.setAttribute('transform','translate('+pose.dx+','+pose.dy+') rotate('+pose.a+' '+ox+' '+cyc+')');
  if(pose.s){var y1=BASE-h*SC-14,y2=BASE-h*SC*Math.min(lev,1);S('rect',{x:296,y:y1,width:8,height:Math.max(0,y2-y1),fill:WATER,stroke:INK,'stroke-width':1.5},shapes)}}}
function render(){var R=r*SC;sR.s.innerHTML=t('Radius')+' r = <b>'+r+' cm</b>';sH.s.innerHTML=t('Height')+' h = <b>'+h+' cm</b>'+(mode==='sphere'?' (= 2r)':'');sR.i.value=r;sH.i.value=h;sH.i.disabled=mode==='sphere';
 pb.textContent='💧 '+(mode==='cone'?t('Pour one cone in'):t('Pour the sphere in'));pb.disabled=!!busy;
 fl.textContent=n?(n>3?t('Overflow! Too much water.'):t('The cylinder is {0} full.',n===3?t('completely'):F(n,3))):t('The cylinder is empty.');if(mode==='cone'&&n)fl.textContent+=' '+t('Cones poured: {0}',n);
 cards[0].innerHTML='<div class="m8-lab">'+t('Cylinder')+'</div>V = πr²h = π × '+r+'² × '+h+'<div class="m8-v">= '+vol(r*r*h,1)+'</div>';
 cards[1].innerHTML='<div class="m8-lab">'+t('Cone')+'</div>V = ⅓πr²h = ⅓ × π × '+r+'² × '+h+'<div class="m8-v">= '+vol(r*r*h,3)+'</div>';
 cards[2].innerHTML='<div class="m8-lab">'+t('Sphere')+'</div>V = ⁴⁄₃πr³ = ⁴⁄₃ × π × '+r+'³<div class="m8-v">= '+vol(4*r*r*r,3)+'</div>';
 cards[1].style.display=mode==='cone'?'':'none';cards[2].style.display=mode==='sphere'?'':'none';
 draw(n/3,null);tk.reset()}
pb.onclick=function(){if(busy)return;var add=mode==='cone'?1:2,from=n/3,to=(n+add)/3;if(RM){n+=add;render();return}busy=1;pb.disabled=true;var cn=mode==='cone',ox=95,t0=performance.now(),D=1800,R=r*SC,H8=h*SC,top=BASE-H8,ccy=cn?BASE-H8*2/3:BASE-R,tx=(cn?300-.3*R-.313*H8:300-R-6)-ox,ty=(cn?top-8-.114*H8:top-R*.5)-ccy,ANG=cn?110:70;
 (function f(now){var k=Math.min(1,(now-t0)/D),e=function(u){return u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2},p;
  if(k<.3){var u=e(k/.3);p={dx:tx*u,dy:ty*u,a:0,w:1};draw(from,p)}else if(k<.8){var v=(k-.3)/.5,a=Math.min(1,v*3);p={dx:tx,dy:ty,a:ANG*e(a),w:1-v,s:v>.15};draw(from+(to-from)*e(Math.max(0,(v-.15)/.85)),p)}
  else{var w=e((k-.8)/.2);p={dx:tx*(1-w),dy:ty*(1-w),a:ANG*(1-w),w:w>.9?1:0};draw(to,p)}
  if(k<1)requestAnimationFrame(f);else{busy=0;n+=add;render()}})(t0)};
eb.onclick=function(){if(!busy){n=0;render()}};
var tk=task(el,t('Pour cones into the cylinder until it is exactly full. How many cones does it take?'),function(){return mode==='cone'&&n===3?true:mode!=='cone'?t('Switch to “Cone and cylinder” for this challenge.'):n>3?t('Too much! Empty it and count again.'):t('Not full yet. Keep pouring.')},t('Three cones fill the cylinder, so a cone is ⅓ of the cylinder: V = ⅓πr²h. A sphere fills ⅔ of the cylinder that fits around it (h = 2r): ⅔ × πr² × 2r = ⁴⁄₃πr³.'));
render()});};
