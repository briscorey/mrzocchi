window.MZX=window.MZX||{};window.MZX['m-spinner']=function(el,api){
//@KIT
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
