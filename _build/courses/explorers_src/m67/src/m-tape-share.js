window.MZX=window.MZX||{};window.MZX['m-tape-share']=function(el,api){
//@KIT
css('mzx-m-tape-share','.mzx-m-tape-share .ts-steps{display:flex;flex-wrap:wrap;gap:.4rem;justify-content:center;margin:.3rem 0}.mzx-m-tape-share .ts-steps span{background:#fff;border:2px solid #2A1A0D;border-radius:10px;padding:.2rem .55rem;font-weight:800;font-size:.95rem}');
el.classList.add('mzx-m-tape-share');
var a=3,b=5,tot=40;
head(el,T('Ava and Leo share some money in a ratio. Each box in the tape diagram is one equal part.'));
var svg=mksvg(el,480,176,T('Tape diagram for Ava and Leo'));
var g=S(svg,'g');
var row=H(el,'div','mzx-row');row.style.justifyContent='center';
var s1=stp(row,'Ava',function(){return a},function(v){a=cl(v,1,6);draw()},1,6),s2=stp(row,'Leo',function(){return b},function(v){b=cl(v,1,6);draw()},1,6);
var row2=H(el,'div','mzx-row');
var sl=rng(row2,T('Total money ($)'),1,120,1,tot,function(v){tot=v;draw()},function(v){return '$'+v});
var steps=H(el,'div','ts-steps');
var tk=task(el,T('Ava and Leo share money in the ratio <b>2 : 5</b>. Leo gets <b>$15 more</b> than Ava. Use the tapes to find the total.'));
note(el,T('Every box is worth the same. Once you know one box, you know everything: the total, each share and the difference.'));
function money(v){var r=Math.round(v*100)/100;return(Math.abs(v-r)>1e-9?'≈ ':'')+'$'+(r%1?r.toFixed(2):r)}
function draw(){s1.refresh();s2.refresh();g.innerHTML='';
var n=a+b,part=tot/n,uw=Math.min(58,330/Math.max(a,b)),x0=70,rows=[['Ava',a,C.orange,42],['Leo',b,C.sky,124]];
rows.forEach(function(R){tx(g,x0-10,R[3]+27,R[0],{'text-anchor':'end','font-size':17});
for(var i=0;i<R[1];i++){S(g,'rect',{x:x0+i*uw,y:R[3],width:uw,height:40,fill:R[2],stroke:INK,'stroke-width':3,rx:3});
tx(g,x0+i*uw+uw/2,R[3]+26,money(part).replace('≈ ',''),{'text-anchor':'middle','font-size':uw<45?11:14})}
var e=x0+R[1]*uw;tx(g,e+10,R[3]+27,'= '+money(R[1]*part),{'font-size':17})});
if(a!==b){var lo=Math.min(a,b),hi=Math.max(a,b),yy=(a<b?124:42)+20,xs=x0+lo*uw,xe=x0+hi*uw;
S(g,'rect',{x:xs+2,y:yy-18,width:xe-xs-4,height:36,fill:'none',stroke:C.red,'stroke-width':2.5,'stroke-dasharray':'6 4',rx:6});
tx(g,(xs+xe)/2,106,(hi-lo)+' '+T('more')+' = '+money((hi-lo)*part),{'text-anchor':'middle','font-size':13,fill:'#B33A1E'})}
tx(g,240,22,T('Total')+': '+n+' '+T('parts')+' = $'+tot,{'text-anchor':'middle','font-size':15});
steps.innerHTML='<span>'+T('Total parts')+': '+a+' + '+b+' = '+n+'</span><span>'+T('One part')+': $'+tot+' ÷ '+n+' = '+money(part)+'</span><span style="color:#C25E00">Ava: '+a+' × '+money(part).replace('≈ ','')+' = '+money(a*part)+'</span><span style="color:#2C6E91">Leo: '+b+' × '+money(part).replace('≈ ','')+' = '+money(b*part)+'</span>';
if(a===2&&b===5&&tot===35)tk.win(T('Total $35: 3 extra boxes are worth $15, so one box is $5 and 7 boxes make $35.'))}
draw()};
