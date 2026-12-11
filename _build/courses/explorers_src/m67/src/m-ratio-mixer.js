window.MZX=window.MZX||{};window.MZX['m-ratio-mixer']=function(el,api){
//@KIT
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
