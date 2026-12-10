/* Mr Zocchi maths question generators. Each takes tier 1–3 and returns an item for courses.js */
(function(){
'use strict';
var U=window.MZU,ri=U.ri,pick=U.pick,fr=U.fr,frt=U.frt,gcd=U.gcd,fmt=U.fmt,r=U.r,neg=U.neg;
var G=window.MZG=window.MZG||{};
function sz(t,a,b,c){return t===1?ri(a[0],a[1]):t===2?ri(b[0],b[1]):ri(c[0],c[1])}
function num(q,ans,sol,hint,unit,extra){var o={q:q,type:'num',ans:ans,sol:sol,hint:hint,unit:unit};for(var k in extra)o[k]=extra[k];return o}
function frac(q,n,d,sol,hint){var g=gcd(n,d);return {q:q,type:'frac',ans:[n/g,d/g],sol:sol,hint:hint,show:frt(n,d)}}
var NAMES=['Ava','Leo','Mia','Kai','Zara','Noah','Lina','Omar','Yuki','Sam','Ines','Ravi','Chen','Lucia','Theo','Amara'];
var ITEMS=[['apples','bananas'],['red beads','blue beads'],['boys','girls'],['cats','dogs'],['red cars','blue cars'],['pencils','pens'],['tulips','roses']];

/* ===== GRADE 6 — Area & surface area ===== */
G.areaRect=function(t){var l=sz(t,[3,12],[6,25],[12,60]),w=sz(t,[2,9],[4,15],[8,40]);if(t===3&&Math.random()<.5){var A=l*w;return num('A rectangle has an area of <b>'+A+' cm²</b> and a length of <b>'+l+' cm</b>. How wide is it?',w,'Width = area ÷ length = '+A+' ÷ '+l+' = <b>'+w+' cm</b>','Area = length × width, so divide.','cm')}
  return num('Find the area of a rectangle '+l+' cm long and '+w+' cm wide.',l*w,'A = l × w = '+l+' × '+w+' = <b>'+(l*w)+' cm²</b>','Multiply length by width.','cm²')};
G.areaComposite=function(t){var a=ri(6,14),b=ri(3,8),c=ri(2,a-2),d=ri(2,7);var A=a*b+c*d;
  return num('An L-shaped floor is made of a <b>'+a+' m × '+b+' m</b> rectangle joined to a <b>'+c+' m × '+d+' m</b> rectangle (no overlap). What is the total area?',A,'Split into rectangles: '+a+'×'+b+' = '+(a*b)+', '+c+'×'+d+' = '+(c*d)+'. Total = <b>'+A+' m²</b>','Find each rectangle\'s area, then add.','m²')};
G.areaPara=function(t){var b=sz(t,[3,12],[5,20],[8,30]),h=sz(t,[2,9],[3,15],[5,25]);var s=h+ri(1,5);
  if(t===3){var A=b*h;return num('A parallelogram has area <b>'+A+' cm²</b> and base <b>'+b+' cm</b>. What is its height?',h,'h = A ÷ b = '+A+' ÷ '+b+' = <b>'+h+' cm</b>','A = base × height.','cm')}
  return num('A parallelogram has base <b>'+b+' cm</b>, height <b>'+h+' cm</b> and slanted side <b>'+s+' cm</b>. Find its area.',b*h,'A = base × height = '+b+' × '+h+' = <b>'+(b*h)+' cm²</b>. The slanted side is not needed.','Use the height that is perpendicular to the base — not the slanted side.','cm²')};
G.areaTri=function(t){var b=sz(t,[2,12],[4,20],[5,30]),h=sz(t,[2,10],[3,18],[5,26]);if((b*h)%2&&t===1)b++;var A=b*h/2;
  if(t===3){var b2=ri(4,20)*2,h2=ri(3,15);var A2=b2*h2/2;return num('A triangle has area <b>'+A2+' m²</b> and base <b>'+b2+' m</b>. Find its height.',h2,'h = 2A ÷ b = '+(2*A2)+' ÷ '+b2+' = <b>'+h2+' m</b>','A = ½ × b × h, so h = 2A ÷ b.','m')}
  return num('Find the area of a triangle with base <b>'+b+' cm</b> and height <b>'+h+' cm</b>.',A,'A = ½ × '+b+' × '+h+' = <b>'+fmt(A)+' cm²</b>','A triangle is half of a parallelogram: ½ × base × height.','cm²')};
G.areaTrap=function(t){var a=ri(3,12),b=a+ri(2,10),h=ri(2,12);var A=(a+b)*h/2;
  return num('A trapezoid has parallel sides <b>'+a+' cm</b> and <b>'+b+' cm</b>, and height <b>'+h+' cm</b>. Find its area.',A,'Decompose or use A = ½(a + b)h = ½('+a+' + '+b+') × '+h+' = <b>'+fmt(A)+' cm²</b>','Average the parallel sides, then multiply by the height.','cm²')};
G.saRectPrism=function(t){var l=sz(t,[2,8],[3,12],[4,20]),w=sz(t,[2,6],[2,10],[3,15]),h=sz(t,[2,6],[2,10],[3,15]);var S=2*(l*w+l*h+w*h);
  return num('Find the surface area of a rectangular prism '+l+' cm × '+w+' cm × '+h+' cm.',S,'Faces come in pairs: 2('+l+'×'+w+') + 2('+l+'×'+h+') + 2('+w+'×'+h+') = 2('+(l*w)+' + '+(l*h)+' + '+(w*h)+') = <b>'+S+' cm²</b>','Draw the net: 3 pairs of rectangles.','cm²')};
G.saCube=function(t){var s=sz(t,[2,6],[3,12],[5,20]);if(t===3){return num('A cube has surface area <b>'+(6*s*s)+' cm²</b>. How long is each edge?',s,'One face = '+(6*s*s)+' ÷ 6 = '+(s*s)+' cm², so the edge is √'+(s*s)+' = <b>'+s+' cm</b>','A cube has 6 identical square faces.','cm')}
  return num('Find the surface area of a cube with edge length <b>'+s+' cm</b>.',6*s*s,'6 faces × '+s+'² = 6 × '+(s*s)+' = <b>'+(6*s*s)+' cm²</b>','How many faces does a cube have?','cm²')};
G.saPyramid=function(t){var b=sz(t,[2,8],[4,12],[6,20]),l=sz(t,[3,10],[5,15],[8,25]);var S=b*b+4*(b*l/2);
  return num('A square pyramid has base edge <b>'+b+' cm</b>. Each triangular face has height (slant height) <b>'+l+' cm</b>. Find the surface area.',S,'Base: '+b+'² = '+(b*b)+'. Four triangles: 4 × ½ × '+b+' × '+l+' = '+(2*b*l)+'. Total = <b>'+S+' cm²</b>','Net = 1 square + 4 triangles.','cm²')};
G.volFrac=function(t){var d=pick([2,2,4]);var ln=ri(2,6)*d+ (t>1?d/2:0),wn=ri(1,4),hn=ri(1,3)*d;var L=ln/d,W=wn,H=hn/d;var V=L*W*H;
  var Ls=U.mixed(ln,d),Hs=U.mixed(hn,d);
  return num('A box measures <b>'+Ls+' ft</b> by <b>'+W+' ft</b> by <b>'+Hs+' ft</b>. What is its volume?',V,'V = l × w × h = '+fmt(L)+' × '+W+' × '+fmt(H)+' = <b>'+fmt(V)+' ft³</b>','Change mixed numbers to decimals or improper fractions, then multiply.','ft³',{show:fmt(V)})};
G.squaresCubes=function(t){var n=sz(t,[2,9],[3,12],[4,15]);var c=t>1&&Math.random()<.5;
  return c?num('A cube has edges of <b>'+n+' cm</b>. What is its volume?',n*n*n,n+'³ = '+n+' × '+n+' × '+n+' = <b>'+(n*n*n)+' cm³</b>','Volume of a cube = s³.','cm³'):num('A square has sides of <b>'+n+' m</b>. What is its area?',n*n,n+'² = '+n+' × '+n+' = <b>'+(n*n)+' m²</b>','Area of a square = s².','m²')};

/* ===== Ratios ===== */
function ratioCtx(){var it=pick(ITEMS);return it}
G.ratioWrite=function(t){var it=ratioCtx(),a=ri(2,9),b=ri(2,9);while(a===b)b=ri(2,9);var tot=a+b;
  var kind=t===1?0:ri(0,2);
  if(kind===0)return {q:'There are <b>'+a+' '+it[0]+'</b> and <b>'+b+' '+it[1]+'</b>. Write the ratio of '+it[0]+' to '+it[1]+' (use a colon, like 3:5).',type:'text',ans:[a+':'+b],sol:'First quantity first: <b>'+a+':'+b+'</b>',hint:'Order matters — say it in the order asked.'};
  if(kind===1)return {q:'There are <b>'+a+' '+it[0]+'</b> and <b>'+b+' '+it[1]+'</b>. Write the ratio of '+it[1]+' to the <i>total</i>.',type:'text',ans:[b+':'+tot],sol:'Total = '+a+' + '+b+' = '+tot+'. Ratio = <b>'+b+':'+tot+'</b>',hint:'Find the total first.'};
  return frac('There are '+a+' '+it[0]+' and '+b+' '+it[1]+'. What fraction of them are '+it[0]+'?',a,tot,'Part ÷ whole = '+a+'/'+tot+' = <b>'+frt(a,tot)+'</b>','Fraction = part over total.')};
G.equivRatio=function(t){var a=ri(1,9),b=ri(1,9);while(a===b)b=ri(1,9);var k=sz(t,[2,5],[3,9],[6,15]);
  if(Math.random()<.5)return num('Complete the equivalent ratio: <b>'+a+' : '+b+' = '+(a*k)+' : ?</b>',b*k,a+' was multiplied by '+k+', so '+b+' × '+k+' = <b>'+(b*k)+'</b>','What did the first number get multiplied by?');
  var g=ri(2,6);return {q:'Simplify the ratio <b>'+(a*g)+':'+(b*g)+'</b> fully.',type:'text',ans:[(a/gcd(a,b))+':'+(b/gcd(a,b))],sol:'Divide both by their GCF ('+gcd(a*g,b*g)+'): <b>'+(a/gcd(a,b))+':'+(b/gcd(a,b))+'</b>',hint:'Divide both parts by the same number.'}};
G.ratioTable=function(t){var a=ri(2,8),b=ri(2,12);while(a===b)b=ri(2,12);var k1=ri(2,5),k2=sz(t,[6,10],[7,15],[12,30]);var it=pick([['cups of water','scoops of powder'],['km','minutes'],['eggs','pancakes'],['dollars','stickers']]);
  return num('A ratio table for '+it[0]+' to '+it[1]+':<table class="rt"><tr><th>'+it[0]+'</th><td>'+a+'</td><td>'+(a*k1)+'</td><td>'+(a*k2)+'</td></tr><tr><th>'+it[1]+'</th><td>'+b+'</td><td>'+(b*k1)+'</td><td>?</td></tr></table>Find the missing value.',b*k2,'Scale factor from '+a+' to '+(a*k2)+' is × '+k2+'. So '+b+' × '+k2+' = <b>'+(b*k2)+'</b>','Each column is the first column times the same number.')};
G.ratioShare=function(t){var a=ri(1,7),b=ri(1,7);while(a===b)b=ri(1,7);var k=sz(t,[2,6],[3,12],[5,25]);var tot=(a+b)*k;var n1=pick(NAMES),n2=pick(NAMES.filter(function(x){return x!==n1}));
  var tk=t===3?ri(0,1):0;
  if(tk)return num(n1+' and '+n2+' share stickers in the ratio <b>'+a+':'+b+'</b>. '+n1+' gets <b>'+(a*k)+'</b>. How many stickers are there altogether?',tot,'One part = '+(a*k)+' ÷ '+a+' = '+k+'. Total parts = '+(a+b)+', so '+(a+b)+' × '+k+' = <b>'+tot+'</b>','Find the value of one part.');
  return num(n1+' and '+n2+' share <b>'+tot+'</b> stickers in the ratio <b>'+a+':'+b+'</b>. How many does '+n1+' get?',a*k,'Total parts = '+(a+b)+'. One part = '+tot+' ÷ '+(a+b)+' = '+k+'. '+n1+' gets '+a+' × '+k+' = <b>'+(a*k)+'</b>','Draw a tape diagram with '+(a+b)+' equal parts.')};
G.compareRatio=function(t){var a=ri(2,6),b=ri(3,9),c=ri(2,6),d=ri(3,9);while(a*d===b*c){d=ri(3,9)}
  var A='Recipe A: '+a+' cups of juice to '+b+' cups of water',B='Recipe B: '+c+' cups of juice to '+d+' cups of water';var aS=a/(a+b)>c/(c+d);
  return U.mcq('Which drink tastes more <b>juicy</b>?<br>'+A+'<br>'+B,aS?'Recipe A':'Recipe B',[aS?'Recipe B':'Recipe A','They taste the same'],'Compare juice per cup of water: A = '+r(a/b)+', B = '+r(c/d)+'. <b>'+(aS?'A':'B')+'</b> has more juice per cup of water.','Find juice per 1 cup of water for each, or scale to a common amount of water.')};
G.doubleNumberLine=G.ratioTable;

/* ===== Unit rates & percentages ===== */
G.unitRate=function(t){var u=sz(t,[2,6],[3,9],[4,12]),rate=sz(t,[2,9],[3,15],[4,24])*(t===3?1.5:1);var tot=r(u*rate);var c=pick([['dollars','pounds of apples','per pound'],['km','hours','per hour'],['words','minutes','per minute'],['pages','days','per day']]);
  return num('You get <b>'+fmt(tot)+' '+c[0]+'</b> for <b>'+u+' '+c[1]+'</b>. What is the unit rate in '+c[0]+' '+c[2]+'?',rate,fmt(tot)+' ÷ '+u+' = <b>'+fmt(rate)+'</b> '+c[0]+' '+c[2],'Divide to find the amount for 1.',c[0]+' '+c[2])};
G.bestBuy=function(t){var a=ri(3,8),b=ri(9,16);var pa=r(a*(ri(80,140)/100)),pb=r(b*(ri(80,140)/100));if(Math.abs(pa/a-pb/b)<.01)pb=r(pb+.5);
  var cheapA=pa/a<pb/b;return U.mcq('Which is the better buy?<br>🅰️ '+a+' bottles for $'+pa.toFixed(2)+'<br>🅱️ '+b+' bottles for $'+pb.toFixed(2),cheapA?'🅰️ is cheaper per bottle':'🅱️ is cheaper per bottle',[cheapA?'🅱️ is cheaper per bottle':'🅰️ is cheaper per bottle','They cost the same per bottle'],'Unit prices: A = $'+(pa/a).toFixed(3)+', B = $'+(pb/b).toFixed(3)+' per bottle.','Find the price of 1 bottle for each.')};
G.speed=function(t){var s=sz(t,[3,12],[20,80],[30,120]),h=pick(t===1?[2,3,4]:[2,3,0.5,1.5,4]);var d=s*h;var k=t===1?0:ri(0,2);
  if(k===0)return num('A car travels <b>'+fmt(d)+' km</b> in <b>'+fmt(h)+' hours</b> at a constant speed. What is its speed?',s,'Speed = distance ÷ time = '+fmt(d)+' ÷ '+fmt(h)+' = <b>'+s+' km/h</b>','Speed = distance ÷ time.','km/h');
  if(k===1)return num('A cyclist rides at <b>'+s+' km/h</b> for <b>'+fmt(h)+' hours</b>. How far does she go?',d,'Distance = speed × time = '+s+' × '+fmt(h)+' = <b>'+fmt(d)+' km</b>','Distance = speed × time.','km');
  return num('A train goes <b>'+fmt(d)+' km</b> at <b>'+s+' km/h</b>. How many hours does it take?',h,'Time = distance ÷ speed = '+fmt(d)+' ÷ '+s+' = <b>'+fmt(h)+' h</b>','Time = distance ÷ speed.','hours')};
G.unitConvert=function(t){var c=pick([['m','cm',100],['km','m',1000],['kg','g',1000],['L','mL',1000],['ft','in',12],['yd','ft',3],['h','min',60]]);var v=sz(t,[2,9],[2,30],[1,40])+(t===3?0.5:0);
  if(Math.random()<.5)return num('Convert <b>'+fmt(v)+' '+c[0]+'</b> to '+c[1]+'.',v*c[2],'1 '+c[0]+' = '+c[2]+' '+c[1]+', so '+fmt(v)+' × '+c[2]+' = <b>'+fmt(v*c[2])+' '+c[1]+'</b>','Big unit → small unit: multiply.',c[1]);
  return num('Convert <b>'+fmt(v*c[2])+' '+c[1]+'</b> to '+c[0]+'.',v,fmt(v*c[2])+' ÷ '+c[2]+' = <b>'+fmt(v)+' '+c[0]+'</b>','Small unit → big unit: divide.',c[0])};
G.percentToFrac=function(t){var p=pick(t===1?[10,20,25,50,75]:[5,15,30,35,40,45,60,65,80,12,36,90]);var k=ri(0,1);
  if(k)return frac('Write <b>'+p+'%</b> as a fraction in simplest form.',p,100,p+'% = '+p+'/100 = <b>'+frt(p,100)+'</b>','Percent means “out of 100”.');
  var d=pick([2,4,5,10,20,25,50]);var n=ri(1,d-1);return num('Write <b>'+frt(n,d)+'</b> as a percent.',n/d*100,frt(n,d)+' = '+fmt(n*100/d)+'/100 = <b>'+fmt(n*100/d)+'%</b>','Make the denominator 100.','%')};
G.percentOf=function(t){var p=pick(t===1?[10,25,50,20]:t===2?[5,15,30,40,60,75,80]:[12,35,45,65,8,120,150]);var n=t===1?ri(2,20)*20:ri(2,40)*20;
  return num('Find <b>'+p+'%</b> of <b>'+n+'</b>.',p*n/100,p+'% of '+n+' = '+p+'/100 × '+n+' = <b>'+fmt(p*n/100)+'</b>','Find 10% or 1% first, then scale.')};
G.percentWhole=function(t){var p=pick([10,20,25,40,50,75,30,60]),w=ri(2,20)*20;var part=p*w/100;
  return num('<b>'+fmt(part)+'</b> is <b>'+p+'%</b> of what number?',w,'If '+p+'% = '+fmt(part)+', then 1% = '+fmt(part/p)+' and 100% = <b>'+w+'</b>','Use a double number line: 0% ↔ 0, '+p+'% ↔ '+fmt(part)+', 100% ↔ ?')};

/* ===== Dividing fractions ===== */
G.divMeaning=function(t){var g=ri(2,9),n=ri(2,9)*g;return pick([
  num('<b>'+n+'</b> students are split into teams of <b>'+g+'</b>. How many teams?',n/g,n+' ÷ '+g+' = <b>'+(n/g)+'</b> (how many groups of '+g+'?)','Division can mean “how many groups?”'),
  num('<b>'+n+'</b> pencils are shared equally into <b>'+g+'</b> boxes. How many in each box?',n/g,n+' ÷ '+g+' = <b>'+(n/g)+'</b> (how many in each group?)','Division can mean “how many in each group?”')])};
G.divUnitFrac=function(t){var w=sz(t,[2,6],[2,10],[3,12]),d=ri(2,8);if(Math.random()<.6)return num('How many <b>'+fr(1,d)+'</b>s are in <b>'+w+'</b>? &nbsp;('+w+' ÷ '+fr(1,d)+')',w*d,'Each whole has '+d+' pieces of size '+fr(1,d)+', so '+w+' × '+d+' = <b>'+(w*d)+'</b>','How many '+fr(1,d)+'s fit in 1?');
  return frac('Calculate '+fr(1,d)+' ÷ '+w+'.',1,d*w,'Splitting '+fr(1,d)+' into '+w+' equal parts: '+fr(1,d)+' × '+fr(1,w)+' = <b>'+frt(1,d*w)+'</b>','Dividing by '+w+' is the same as multiplying by '+fr(1,w)+'.')};
G.divFrac=function(t){var a=ri(1,7),b=ri(2,9),c=ri(1,7),d=ri(2,9);if(a>=b)a=b-1||1;if(c>=d)c=d-1||1;
  if(t===3){a=ri(b+1,3*b)}if(a*d===b*c){c=c===1?2:1;if(c>=d)d=c+1}var n=a*d,dd=b*c;
  return frac('Calculate <b>'+fr(a,b)+' ÷ '+fr(c,d)+'</b>.',n,dd,fr(a,b)+' ÷ '+fr(c,d)+' = '+fr(a,b)+' × '+fr(d,c)+' = '+(n>dd&&n%dd?fr(n,dd)+' = ':'')+'<b>'+U.mixed(n,dd)+'</b>','Multiply by the reciprocal of the divisor: flip '+fr(c,d)+' to '+fr(d,c)+'.')};
G.divFracWord=function(t){var d=pick([2,3,4]),c=ri(1,d-1)||1;var each=c/d;var k=ri(3,12);var tot=k*c;var g=gcd(tot,d);
  var tq=frt(tot,d);var ctx=pick([['cups of rice','servings','Each serving uses','cup'],['m of ribbon','bows','Each bow needs','m'],['kg of clay','pots','Each pot needs','kg']]);
  return num('You have <b>'+U.mixed(tot,d)+' '+ctx[0]+'</b>. '+ctx[2]+' <b>'+fr(c,d)+' '+ctx[3]+'</b>. How many '+ctx[1]+' can you make?',k,U.mixed(tot,d)+' ÷ '+fr(c,d)+' = '+fr(tot,d)+' × '+fr(d,c)+' = <b>'+k+'</b>','Ask: how many groups of '+fr(c,d)+' fit in '+U.mixed(tot,d)+'?',ctx[1])};
G.fracArea=function(t){var a=ri(1,3),b=pick([2,3,4]),c=ri(1,3),d=pick([2,3,4,5]);var w=a+ (ri(1,b-1))/b;var wn=Math.round(w*b);var h=c+(ri(1,d-1))/d;var hn=Math.round(h*d);
  if(t===3){return frac('A rectangle has area <b>'+fr(wn*hn,b*d)+' m²</b> and length <b>'+U.mixed(wn,b)+' m</b>. Find its width.',hn,d,'Width = area ÷ length = '+fr(wn*hn,b*d)+' ÷ '+fr(wn,b)+' = <b>'+U.mixed(hn,d)+' m</b>','Area ÷ length = width.')}
  return frac('Find the area of a rectangle <b>'+U.mixed(wn,b)+' m</b> by <b>'+U.mixed(hn,d)+' m</b>.',wn*hn,b*d,fr(wn,b)+' × '+fr(hn,d)+' = <b>'+U.mixed(wn*hn,b*d)+' m²</b>','Change to improper fractions and multiply.')};

/* ===== Base ten ===== */
function dec(t){return t===1?r(ri(10,999)/10,1):t===2?r(ri(100,9999)/100,2):r(ri(1000,99999)/1000,3)}
G.decAddSub=function(t){var a=dec(t),b=dec(t);if(Math.random()<.5){return num('Calculate <b>'+a+' + '+b+'</b>.',r(a+b,3),'Line up the decimal points: '+a+' + '+b+' = <b>'+fmt(r(a+b,3))+'</b>','Line up the decimal points.')}
  if(a<b){var x=a;a=b;b=x}return num('Calculate <b>'+a+' − '+b+'</b>.',r(a-b,3),'Line up the decimal points (add zeros if needed): <b>'+fmt(r(a-b,3))+'</b>','Line up the decimal points.')};
G.decMul=function(t){var a=t===1?r(ri(11,99)/10,1):r(ri(101,999)/100,2),b=t===3?r(ri(11,99)/10,1):ri(2,9);var p=r(a*b,4);
  return num('Calculate <b>'+a+' × '+b+'</b>.',p,'Multiply as whole numbers, then count decimal places: <b>'+fmt(p)+'</b>','Count the total decimal places in the factors.')};
G.decDiv=function(t){var b=t===1?ri(2,9):r(ri(2,9)/10,1);var q=t===1?r(ri(11,99)/10,1):r(ri(11,250)/10,1);var a=r(q*b,3);
  return num('Calculate <b>'+fmt(a)+' ÷ '+b+'</b>.',q,(b<1?'Multiply both by 10: '+fmt(r(a*10,3))+' ÷ '+fmt(b*10)+'. ':'')+'Answer: <b>'+fmt(q)+'</b>','If you divide by a decimal, multiply both numbers by 10 first.')};
G.longDiv=function(t){var b=sz(t,[3,9],[11,25],[12,48]),q=sz(t,[12,99],[21,150],[101,400]);return num('Calculate <b>'+(b*q)+' ÷ '+b+'</b>.',q,(b*q)+' ÷ '+b+' = <b>'+q+'</b> (check: '+q+' × '+b+' = '+(b*q)+')','Use long division; check by multiplying.')};
G.gcf=function(t){var g=sz(t,[2,6],[3,12],[4,15]),a=ri(2,9),b=ri(2,9);while(gcd(a,b)!==1)b=ri(2,9);return num('Find the greatest common factor (GCF) of <b>'+(a*g)+'</b> and <b>'+(b*g)+'</b>.',g,'List factors or use prime factors. The largest shared factor is <b>'+g+'</b>','List the factors of each number and find the biggest one in both lists.')};
G.lcm=function(t){var a=sz(t,[2,6],[3,12],[4,15]),b=sz(t,[2,8],[3,12],[6,20]);while(a===b)b++;return num('Find the least common multiple (LCM) of <b>'+a+'</b> and <b>'+b+'</b>.',U.lcm(a,b),'List multiples until one appears in both lists: <b>'+U.lcm(a,b)+'</b>','List multiples of the bigger number and check which the smaller number divides.')};
G.factorGcf=function(t){var g=ri(2,9),a=ri(1,9),b=ri(1,9);while(gcd(a,b)!==1||a===b)b=ri(1,9);
  return {q:'Use the GCF to rewrite <b>'+(g*a)+' + '+(g*b)+'</b> as a product, like 4(9 + 2).',type:'text',ans:[g+'('+a+'+'+b+')',g+'('+b+'+'+a+')'],sol:'GCF of '+(g*a)+' and '+(g*b)+' is '+g+': <b>'+g+'('+a+' + '+b+')</b>',hint:'Find the GCF, then divide each number by it.'}};

/* ===== Expressions & equations ===== */
G.exponents=function(t){var b=sz(t,[2,6],[2,10],[2,12]),e=sz(t,[2,3],[2,4],[2,5]);if(t===3&&b>6)e=2;var v=Math.pow(b,e);
  if(t>1&&Math.random()<.35){var f=pick([[1,2],[2,3],[1,3],[3,4]]);return frac('Evaluate <b>('+fr(f[0],f[1])+')<sup>2</sup></b>.',f[0]*f[0],f[1]*f[1],'Square top and bottom: <b>'+frt(f[0]*f[0],f[1]*f[1])+'</b>','Multiply the fraction by itself.')}
  return num('Evaluate <b>'+b+'<sup>'+e+'</sup></b>.',v,b+'<sup>'+e+'</sup> = '+Array(e).fill(b).join(' × ')+' = <b>'+v+'</b>','The exponent tells you how many times to multiply the base by itself.')};
G.orderOps=function(t){var a=ri(2,9),b=ri(2,9),c=ri(2,9),d=ri(1,5);var f=t===1?pick([0,1]):pick([0,1,2,3]);var s,v;
  if(f===0){s=a+' + '+b+' × '+c;v=a+b*c}else if(f===1){s='('+a+' + '+b+') × '+c;v=(a+b)*c}else if(f===2){s=a+' + '+b+'<sup>2</sup> − '+d;v=a+b*b-d}else{s=(c*d)+' ÷ '+d+' + '+a+' × ('+b+' − 1)';v=c+a*(b-1)}
  return num('Evaluate <b>'+s+'</b>.',v,'Brackets → exponents → × and ÷ (left to right) → + and − (left to right). Answer: <b>'+v+'</b>','Remember the order: brackets, exponents, multiply/divide, add/subtract.')};
G.writeExpr=function(t){var n=ri(2,12);var opts=[['<i>x</i> + '+n,n+' more than <i>x</i>'],['<i>x</i> − '+n,n+' less than <i>x</i>'],[n+'<i>x</i>',n+' times <i>x</i>'],['<i>x</i> ÷ '+n,'<i>x</i> divided by '+n],[n+' − <i>x</i>','<i>x</i> less than '+n],['2(<i>x</i> + '+n+')','twice the sum of <i>x</i> and '+n]];
  var k=ri(0,t===1?3:5);var right=opts[k][0];var w=opts.filter(function(_,i){return i!==k}).map(function(o){return o[0]});
  return U.mcq('Which expression means “<b>'+opts[k][1]+'</b>”?',right,U.shuffle(w),'“'+opts[k][1]+'” → <b>'+right+'</b>','Watch the order for “less than”: 5 less than x is x − 5.')};
G.evalExpr=function(t){var x=sz(t,[1,9],[2,12],[-5,12]);var a=ri(2,9),b=ri(1,12);var f=ri(0,2);var s,v;
  if(f===0){s=a+'<i>x</i> + '+b;v=a*x+b}else if(f===1){s=a+'(<i>x</i> − '+Math.min(b,x)+')';v=a*(x-Math.min(b,x))}else{s='<i>x</i><sup>2</sup> + '+b;v=x*x+b}
  return num('Evaluate <b>'+s+'</b> when <b><i>x</i> = '+neg(x)+'</b>.',v,'Substitute '+neg(x)+' for <i>x</i>, then use the order of operations: <b>'+neg(v)+'</b>','Replace x with the number, using brackets.')};
G.expandSimple=function(t){var a=ri(2,9),b=ri(1,12);var k=t===1?0:ri(0,1);
  if(k===0)return {q:'Expand <b>'+a+'(<i>x</i> + '+b+')</b>.',type:'text',ans:[a+'x+'+(a*b),(a*b)+'+'+a+'x'],sol:'Multiply each term: '+a+'·<i>x</i> + '+a+'·'+b+' = <b>'+a+'<i>x</i> + '+(a*b)+'</b>',hint:'Multiply the outside number by every term inside.'};
  var c=ri(2,9);return {q:'Simplify <b>'+a+'<i>x</i> + '+b+' + '+c+'<i>x</i></b>.',type:'text',ans:[(a+c)+'x+'+b,b+'+'+(a+c)+'x'],sol:'Combine like terms: ('+a+' + '+c+')<i>x</i> + '+b+' = <b>'+(a+c)+'<i>x</i> + '+b+'</b>',hint:'Only combine terms with the same variable.'}};
G.oneStep=function(t){var x=sz(t,[1,12],[2,30],[2,50]),a=ri(2,12);var f=ri(0,t===1?1:3);var s;
  if(t===3&&Math.random()<.4){var d=pick([2,3,4,5]),n=ri(1,d-1);var xx=ri(2,9)*d;return num('Solve: <b>'+fr(n,d)+'<i>x</i> = '+(xx*n/d)+'</b>',xx,'Multiply both sides by '+fr(d,n)+': <i>x</i> = <b>'+xx+'</b>','Multiply by the reciprocal.')}
  if(f===0){s='<i>x</i> + '+a+' = '+(x+a)}else if(f===1){s='<i>x</i> − '+a+' = '+(x-a)}else if(f===2){s=a+'<i>x</i> = '+(a*x)}else{s='<i>x</i> ÷ '+a+' = '+x;x=x*a}s=s.replace(/= (-\d+)$/,function(m,v){return '= '+neg(+v)})
  return num('Solve: <b>'+s+'</b>',x,'Do the inverse operation to both sides: <b><i>x</i> = '+neg(x)+'</b>','Undo the operation with its inverse.','',{pre:'<i>x</i> ='})};
G.inequalityCheck=function(t){var n=ri(2,20);var sym=pick(['>','<','≥','≤']);var v=n+pick([-2,-1,0,1,2]);
  var ok=sym==='>'?v>n:sym==='<'?v<n:sym==='≥'?v>=n:v<=n;
  return U.mcq('Is <b><i>x</i> = '+v+'</b> a solution of <b><i>x</i> '+sym+' '+n+'</b>?',ok?'Yes':'No',[ok?'No':'Yes'],'Check: is '+v+' '+sym+' '+n+'? <b>'+(ok?'Yes':'No')+'</b>'+(sym==='≥'||sym==='≤'?' (the line under the symbol means “or equal to”)':''),'Substitute the value and check if the statement is true.')};
G.tableRule=function(t){var m=ri(2,9),c=t===1?0:ri(1,10);var xs=[1,2,3,4];var xq=ri(6,15);
  return num('In this table, <i>y</i> depends on <i>x</i>.<table class="rt"><tr><th><i>x</i></th>'+xs.map(function(x){return '<td>'+x+'</td>'}).join('')+'<td>'+xq+'</td></tr><tr><th><i>y</i></th>'+xs.map(function(x){return '<td>'+(m*x+c)+'</td>'}).join('')+'<td>?</td></tr></table>Find the missing <i>y</i>.',m*xq+c,'Rule: <i>y</i> = '+m+'<i>x</i>'+(c?' + '+c:'')+'. When <i>x</i> = '+xq+', <i>y</i> = <b>'+(m*xq+c)+'</b>','How much does y go up each time x goes up by 1?')};

/* ===== Rational numbers ===== */
G.intContext=function(t){var c=pick([['a temperature of '+ri(2,15)+' degrees below zero',function(s){return -+s.match(/\d+/)[0]}],['a depth of '+ri(5,90)+' m below sea level',function(s){return -+s.match(/\d+/)[0]}],['a deposit of $'+ri(5,90),function(s){return +s.match(/\d+/)[0]}],['a loss of '+ri(2,15)+' points',function(s){return -+s.match(/\d+/)[0]}],[''+ri(3,40)+' m above sea level',function(s){return +s.match(/\d+/)[0]}]]);
  var v=c[1](c[0]);return num('Write a number to represent <b>'+c[0]+'</b>.',v,'Below zero, losses and depths are negative; gains and heights are positive: <b>'+neg(v)+'</b>','Is it below zero / a loss (negative) or above / a gain (positive)?')};
G.compareRational=function(t){var a=t===1?ri(-12,12):r(ri(-60,60)/10,1),b=t===1?ri(-12,12):r(ri(-60,60)/10,1);while(a===b)b=t===1?ri(-12,12):r(ri(-60,60)/10,1);
  return U.mcq('Which is greater: <b>'+neg(a)+'</b> or <b>'+neg(b)+'</b>?',neg(Math.max(a,b)),[neg(Math.min(a,b))],'On a number line, the number further right is greater: <b>'+neg(Math.max(a,b))+'</b>','Picture a number line. Further right = greater.')};
G.absValue=function(t){var a=t===1?ri(-20,20):r(ri(-99,99)/10,1);var k=t===3?1:0;
  if(k){var b=ri(-15,-1),c=ri(1,15);return num('Evaluate <b>|'+neg(b)+'| + |'+c+'|</b>.',-b+c,'|'+neg(b)+'| = '+(-b)+' and |'+c+'| = '+c+'. Sum = <b>'+(c-b)+'</b>','Absolute value is the distance from 0.')}
  return num('What is <b>|'+neg(a)+'|</b>?',Math.abs(a),'Distance from 0 = <b>'+fmt(Math.abs(a))+'</b>','Absolute value is always the distance from 0 — never negative.')};
G.coordQuad=function(t){var x=ri(-9,9)||3,y=ri(-9,9)||-2;var q=x>0&&y>0?'Quadrant I':x<0&&y>0?'Quadrant II':x<0&&y<0?'Quadrant III':'Quadrant IV';
  if(t===3)return G.reflectPoint(t);
  return U.mcq('In which quadrant is the point <b>('+neg(x)+', '+neg(y)+')</b>?',q,['Quadrant I','Quadrant II','Quadrant III','Quadrant IV'],'x is '+(x>0?'positive':'negative')+', y is '+(y>0?'positive':'negative')+' → <b>'+q+'</b>','Quadrant I is top right; count anticlockwise.')};
G.reflectPoint=function(t){var x=ri(-9,9)||3,y=ri(-9,9)||-2;var ax=pick(['x','y']);var ans=ax==='x'?[x,-y]:[-x,y];
  return {q:'Reflect <b>('+neg(x)+', '+neg(y)+')</b> across the <b>'+ax+'-axis</b>. Write the new point as (x, y).',type:'pair',ans:ans,sol:'Reflecting across the '+ax+'-axis changes the sign of the '+(ax==='x'?'y':'x')+'-coordinate: <b>('+neg(ans[0])+', '+neg(ans[1])+')</b>',hint:'Across the x-axis: flip up/down. Across the y-axis: flip left/right.'}};
G.coordDistance=function(t){var x=ri(-8,8),y1=ri(-9,9),y2=ri(-9,9);while(y1===y2)y2=ri(-9,9);var h=Math.random()<.5;
  var p1=h?'('+neg(y1)+', '+neg(x)+')':'('+neg(x)+', '+neg(y1)+')',p2=h?'('+neg(y2)+', '+neg(x)+')':'('+neg(x)+', '+neg(y2)+')';
  return num('How far apart are the points <b>'+p1+'</b> and <b>'+p2+'</b>?',Math.abs(y1-y2),'They share a coordinate, so find the difference of the others: |'+neg(y1)+' − '+neg(y2)+'| = <b>'+Math.abs(y1-y2)+'</b> units','If both points are on opposite sides of an axis, add the absolute values.','units')};
G.coordPolygon=function(t){var x1=ri(-8,0),x2=ri(1,8),y1=ri(-8,0),y2=ri(1,8);var w=x2-x1,h=y2-y1;var k=ri(0,1);
  return num('A rectangle has vertices <b>('+neg(x1)+', '+neg(y1)+')</b>, <b>('+x2+', '+neg(y1)+')</b>, <b>('+x2+', '+y2+')</b> and <b>('+neg(x1)+', '+y2+')</b>. Find its '+(k?'area':'perimeter')+'.',k?w*h:2*(w+h),'Width = '+x2+' − '+neg(x1)+' = '+w+', height = '+y2+' − '+neg(y1)+' = '+h+'. '+(k?'Area = '+w+' × '+h+' = <b>'+(w*h)+'</b> square units':'Perimeter = 2('+w+' + '+h+') = <b>'+(2*(w+h))+'</b> units'),'Find the side lengths by subtracting coordinates.',k?'square units':'units')};

/* ===== Statistics ===== */
function data(n,lo,hi){var a=[];for(var i=0;i<n;i++)a.push(ri(lo,hi));return a}
function med(a){var s=a.slice().sort(function(x,y){return x-y}),n=s.length;return n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2}
function listOf(a){return '<span class="dl">'+a.join(', ')+'</span>'}
G.statQuestion=function(t){var good=['How many hours do students in my class sleep each night?','How tall are the trees in the park?','How many pets do students at our school have?','What are the test scores in Grade 6?'],bad=['How tall is Mr Zocchi?','What is the capital of France?','How many days are in this week?','How old is my dog?'];
  if(Math.random()<.5)return U.mcq('Which of these is a <b>statistical question</b>?',pick(good),U.shuffle(bad).slice(0,3),'A statistical question expects <b>variability</b> — many different answers in the data.','Would you expect lots of different answers?');
  return U.mcq('Which of these is <b>NOT</b> a statistical question?',pick(bad),U.shuffle(good).slice(0,3),'It has only one answer — no variability in the data.','Which one has exactly one answer?')};
G.mean=function(t){var n=sz(t,[4,5],[5,7],[6,9]);var a=data(n,t===1?1:2,t===1?12:40);var s=a.reduce(function(x,y){return x+y},0);var rem=s%n;if(t<3&&rem){a[0]+=n-rem;s+=n-rem}
  return num('Find the <b>mean</b> of: '+listOf(a),r(s/n,2),'Sum = '+s+', count = '+n+'. Mean = '+s+' ÷ '+n+' = <b>'+fmt(r(s/n,2))+'</b>','Add them all up and divide by how many there are.','',{tol:.01})};
G.median=function(t){var n=sz(t,[5,5],[5,8],[7,10]);var a=data(n,1,t===1?20:60);
  return num('Find the <b>median</b> of: '+listOf(a),med(a),'In order: '+a.slice().sort(function(x,y){return x-y}).join(', ')+'. Middle value = <b>'+fmt(med(a))+'</b>','Put them in order first. With an even count, average the two middle values.')};
G.range=function(t){var a=data(sz(t,[5,6],[6,8],[7,10]),1,60);return num('Find the <b>range</b> of: '+listOf(a),Math.max.apply(0,a)-Math.min.apply(0,a),'Max − min = '+Math.max.apply(0,a)+' − '+Math.min.apply(0,a)+' = <b>'+(Math.max.apply(0,a)-Math.min.apply(0,a))+'</b>','Biggest minus smallest.')};
G.mad=function(t){var n=pick([4,5,6]);var m=ri(5,20);var a=[];for(var i=0;i<n;i++)a.push(m+ri(-6,6));var s=a.reduce(function(x,y){return x+y},0);var adj=(n-s%n)%n;a[0]+=adj;s+=adj;var mean=s/n;
  var dev=a.map(function(x){return Math.abs(x-mean)});var M=dev.reduce(function(x,y){return x+y},0)/n;
  return num('Find the <b>mean absolute deviation (MAD)</b> of: '+listOf(a),r(M,2),'Mean = '+mean+'. Distances from the mean: '+dev.join(', ')+'. MAD = '+dev.reduce(function(x,y){return x+y},0)+' ÷ '+n+' = <b>'+fmt(r(M,2))+'</b>','1) find the mean, 2) find each distance from it, 3) average those distances.','',{tol:.01})};
G.iqr=function(t){var a=data(pick([7,8,9,11]),1,40).sort(function(x,y){return x-y});var n=a.length,h=Math.floor(n/2);var lo=a.slice(0,h),hi=a.slice(n%2?h+1:h);var q1=med(lo),q3=med(hi);
  return num('Find the <b>interquartile range (IQR)</b> of: '+listOf(a),q3-q1,'Median splits the data. Q1 = median of lower half = '+fmt(q1)+', Q3 = median of upper half = '+fmt(q3)+'. IQR = <b>'+fmt(q3-q1)+'</b>','IQR = Q3 − Q1.')};
G.fiveNumber=function(t){var a=data(pick([7,9,11]),1,50).sort(function(x,y){return x-y});var n=a.length,h=Math.floor(n/2);var q1=med(a.slice(0,h)),q3=med(a.slice(h+1));var w=pick(['minimum','Q1','median','Q3','maximum']);
  var v={minimum:a[0],Q1:q1,median:med(a),Q3:q3,maximum:a[n-1]}[w];
  return num('For a box plot of '+listOf(a)+', what is the <b>'+w+'</b>?',v,'Five-number summary: min '+a[0]+', Q1 '+fmt(q1)+', median '+fmt(med(a))+', Q3 '+fmt(q3)+', max '+a[n-1]+'. <b>'+w+' = '+fmt(v)+'</b>','Order the data, find the median, then the middle of each half.')};
G.centreChoice=function(t){var c=pick([['Most house prices in a town are about $300,000, but one mansion costs $9 million. Which measure best describes a typical price?','The median','The median is not pulled by the extreme value (outlier).'],['Test scores are 70, 72, 74, 75, 76, 78 — no outliers, roughly symmetric. Which measure of centre works well?','The mean','For symmetric data without outliers, the mean uses every value.']]);
  return U.mcq(c[0],c[1],[c[1]==='The median'?'The mean':'The median','The range','The maximum'],c[2],'Outliers pull the mean towards them.')};
G.dotPlotFreq=function(t){var vals=data(ri(10,16),1,6);var v=pick(vals);var f=vals.filter(function(x){return x===v}).length;var counts={};vals.forEach(function(x){counts[x]=(counts[x]||0)+1});
  var plot='<div class="dotplot">'+[1,2,3,4,5,6].map(function(k){return '<div class="dp-col"><div class="dp-dots">'+Array(counts[k]||0).fill('<i></i>').join('')+'</div><span>'+k+'</span></div>'}).join('')+'</div>';
  var mode=+Object.keys(counts).reduce(function(a,b){return counts[a]>=counts[b]?a:b});
  if(Math.random()<.5)return num('The dot plot shows how many books students read last month.'+plot+'How many students read <b>'+v+'</b> books?',f,'Count the dots above '+v+': <b>'+f+'</b>','Each dot is one student.','students');
  return num('The dot plot shows how many books students read.'+plot+'How many students are in the data set altogether?',vals.length,'Count all the dots: <b>'+vals.length+'</b>','Each dot is one student.','students')};
})();
