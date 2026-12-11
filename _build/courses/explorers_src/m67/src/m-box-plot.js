window.MZX=window.MZX||{};window.MZX['m-box-plot']=function(el,api){
//@KIT
css('mzx-m-box-plot','.mzx-m-box-plot .bp-ch{display:flex;flex-wrap:wrap;gap:.35rem;justify-content:center;margin:.2rem 0}.mzx-m-box-plot .bp-ch span{background:#fff;border:2px solid #2A1A0D;border-radius:10px;padding:.15rem .5rem;font-weight:800;font-size:.92rem}.mzx-m-box-plot .bp-ch i{font-style:normal;font-size:.72rem;color:#5a4636;margin-right:.25rem}');
el.classList.add('mzx-m-box-plot');
var d=[2,4,5,7,9,11,14];
head(el,T('Drag the dots to change the data. The box plot underneath updates as you go.'));
var svg=mksvg(el,480,246,T('Dot plot with a box plot underneath'));
function X(v){return 40+v*20}
var ax=S(svg,'g');S(ax,'line',{x1:30,y1:150,x2:450,y2:150,stroke:INK,'stroke-width':3});
for(var v=0;v<=20;v++){S(ax,'line',{x1:X(v),y1:150,x2:X(v),y2:v%5?156:160,stroke:INK,'stroke-width':2});if(v%2===0)tx(ax,X(v),175,v,{'text-anchor':'middle','font-size':12.5})}
var bx=S(svg,'g'),dg=S(svg,'g'),dots=[];
var row=H(el,'div','mzx-row');row.style.justifyContent='center';
var add=btn(row,'+ '+T('Add a dot'),function(){if(d.length<15){d.push(10);mk();draw()}}),rem=btn(row,'− '+T('Remove a dot'),function(){if(d.length>5){d.pop();mk();draw()}});
var ch=H(el,'div','bp-ch');
var tk=task(el,T('Make a data set with a <b>median of 10</b> and an <b>IQR of 4</b>.'));
note(el,T('Each part of the box plot holds about a quarter of the data. A long whisker or a wide box means the data are spread out there, not that there are more values.'));
function mk(){dg.innerHTML='';dots=d.map(function(_,i){var g=S(dg,'g',{'class':'k-hd'});S(g,'circle',{r:8.5,fill:C.sky,stroke:INK,'stroke-width':2.5});S(g,'circle',{r:16,fill:'transparent'});
keys(g,T('Data value')+' '+(i+1),function(x,y){d[i]=cl(d[i]+(x||y),0,20);draw()});drag(svg,g,function(q){d[i]=cl(Math.round((q.x-40)/20),0,20);draw()});return g});add.disabled=d.length>=15;rem.disabled=d.length<=5}
function med(a){var n=a.length,h=Math.floor(n/2);return n%2?a[h]:(a[h-1]+a[h])/2}
function draw(){var s=d.slice().sort(function(a,b){return a-b}),n=s.length,h=Math.floor(n/2),q1=med(s.slice(0,h)),q3=med(s.slice(n-h)),m=med(s),mn=s[0],mx=s[n-1],cnt={},mc={};d.forEach(function(v){mc[v]=(mc[v]||0)+1});var top=Math.max.apply(null,Object.keys(mc).map(function(k){return mc[k]})),stp2=top>7?120/(top-1):18;
d.forEach(function(v,i){var k=cnt[v]=(cnt[v]||0)+1;dots[i].setAttribute('transform','translate('+X(v)+','+(139-(k-1)*stp2)+')');dots[i].setAttribute('aria-valuenow',v)});
bx.innerHTML='';var y=212;
[[mn,C.ink],[q1,C.blue],[m,C.red],[q3,C.blue],[mx,C.ink]].forEach(function(o){S(bx,'line',{x1:X(o[0]),y1:150,x2:X(o[0]),y2:y-20,stroke:o[1],'stroke-width':1.5,'stroke-dasharray':'3 4',opacity:.6})});
S(bx,'line',{x1:X(mn),y1:y,x2:X(q1),y2:y,stroke:INK,'stroke-width':3});S(bx,'line',{x1:X(q3),y1:y,x2:X(mx),y2:y,stroke:INK,'stroke-width':3});
[mn,mx].forEach(function(v){S(bx,'line',{x1:X(v),y1:y-12,x2:X(v),y2:y+12,stroke:INK,'stroke-width':3})});
S(bx,'rect',{x:X(q1),y:y-20,width:Math.max(0,X(q3)-X(q1)),height:40,rx:4,fill:C.gold,stroke:INK,'stroke-width':3});
S(bx,'line',{x1:X(m),y1:y-20,x2:X(m),y2:y+20,stroke:C.red,'stroke-width':4});
function c(l,v,col){return'<span><i>'+l+'</i><b style="color:'+(col||'#2A1A0D')+'">'+fmt(v)+'</b></span>'}
ch.innerHTML=c(T('Min'),mn)+c('Q1',q1,'#2C6E91')+c(T('Median'),m,'#C23A1A')+c('Q3',q3,'#2C6E91')+c(T('Max'),mx)+c(T('Range'),mx-mn)+c('IQR',q3-q1,'#90610C')+c('n',n);
if(m===10&&q3-q1===4)tk.win(T('Median 10 and IQR 4: the middle half of your data is squeezed into a box 4 wide.'))}
mk();draw()};
