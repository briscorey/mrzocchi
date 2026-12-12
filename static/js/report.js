/* Mr Zocchi — progress codes. A student turns their saved progress into a short code to send to the
   teacher; the teacher page turns codes back into a class view. Nothing is uploaded anywhere.
   Code = "MZ1." + base64url(JSON) where JSON = {n:name, k:class, t:time, h:map hash,
     s:{courseSlug:"digits"}  one digit per lesson in map order: 0 none, 1 opened, 2 practised, 3 checked (not yet mastered), 4 mastered
     b:{courseSlug:"best check scores 0-5 per lesson, '.' = none"},
     r:{unitRid: review percent}, d:[current streak, best streak, days done], x:[[lessonIdx, pickedIdx, count]...], m:[mix runs, avg %]}
   Lesson indexes count through courses-map.json (all courses, in order). */
(function(){
'use strict';
var PKEY='mz-progress-v1';
function js(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}}
function fnv(s){var h=0x811c9dc5;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0}return h.toString(36)}
function b64e(s){return btoa(unescape(encodeURIComponent(s))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function b64d(s){s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return decodeURIComponent(escape(atob(s)))}
function flat(map){var out=[];map.forEach(function(c){c.units.forEach(function(u){u.lessons.forEach(function(l){out.push({c:c,u:u,l:l})})})});return out}
function hashOf(map){return fnv(flat(map).map(function(x){return x.l.id}).join(','))}
function status(p){if(!p)return 0;if(p.mastered)return 4;if(p.best!=null)return 3;if(p.practised)return 2;if(p.visited)return 1;return 0}

function encode(map,name,cls){
  var pr=js(PKEY)||{},F=flat(map),idx={};F.forEach(function(x,i){idx[x.l.id]=i});
  var s={},b={},r={};
  map.forEach(function(c){var st='',bs='',any=false;c.units.forEach(function(u){u.lessons.forEach(function(l){var p=pr[l.id];var v=status(p);if(v)any=true;st+=v;bs+=(p&&p.best!=null)?Math.max(0,Math.min(5,p.best)):'.'});
      var rv=pr[u.rid+'/review'];if(rv&&rv.best!=null){r[u.rid]=Math.round(rv.best/(rv.total||10)*100)}});
    if(any){s[c.slug]=st;b[c.slug]=bs}});
  var D=js('mz-daily')||{},hist=D.history||{},days=Object.keys(hist).sort(),cur=0,best=0,run=0,prev=null;
  function ymd(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
  function P(z){var a=z.split('-');return new Date(+a[0],a[1]-1,+a[2])}
  days.forEach(function(k){var pd=prev?P(prev):null;if(pd){pd.setDate(pd.getDate()+1)}run=(pd&&ymd(pd)===k)?run+1:1;best=Math.max(best,run);prev=k});
  var t=new Date();if(!hist[ymd(t)])t.setDate(t.getDate()-1);while(hist[ymd(t)]){cur++;t.setDate(t.getDate()-1)}
  var MX=js('mz-mix')||{},x=[];Object.keys(MX.mixups||{}).forEach(function(k){var a=k.split('>');if(a[0] in idx&&a[1] in idx)x.push([idx[a[0]],idx[a[1]],MX.mixups[k]])});
  x.sort(function(a,b){return b[2]-a[2]});x=x.slice(0,8);
  var runs=(MX.runs||[]),avg=runs.length?Math.round(runs.reduce(function(a,r){return a+r.solved/r.n},0)/runs.length*100):null;
  var o={n:(name||'').trim().slice(0,40),k:(cls||'').trim().slice(0,20),t:Date.now(),h:hashOf(map),s:s,b:b,r:r,d:[cur,Math.max(best,cur),days.length],x:x,m:[runs.length,avg]};
  return 'MZ1.'+b64e(JSON.stringify(o));
}
function decode(code){
  code=(''+code).trim();var m=code.match(/MZ1\.[A-Za-z0-9_-]+/);if(!m)return null;
  try{var o=JSON.parse(b64d(m[0].slice(4)));if(!o||typeof o!=='object'||!o.s)return null;o.code=m[0];return o}catch(e){return null}
}
window.MZReport={encode:encode,decode:decode,flat:flat,hashOf:hashOf};

/* ---------- student share card on /me/ ---------- */
function tr(s){return (window.T&&typeof T==='function')?T(s):s}
document.addEventListener('DOMContentLoaded',function(){
  var box=document.getElementById('me-share');if(!box)return;
  var nm=box.querySelector('#sh-name'),cl=box.querySelector('#sh-class'),out=box.querySelector('.sh-out'),code=box.querySelector('#sh-code'),msg=box.querySelector('.sh-msg');
  try{var sv=JSON.parse(localStorage.getItem('mz-share'))||{};nm.value=sv.n||'';cl.value=sv.k||''}catch(e){}
  box.querySelector('.sh-make').onclick=function(){
    if(!nm.value.trim()){msg.textContent=tr('Type your name first, so your teacher knows who you are.');nm.focus();return}
    try{localStorage.setItem('mz-share',JSON.stringify({n:nm.value,k:cl.value}))}catch(e){}
    fetch('/courses-map.json').then(function(r){return r.json()}).then(function(map){
      code.value=encode(map,nm.value,cl.value);out.hidden=false;msg.textContent='';code.select();
    });
  };
  box.querySelector('.sh-copy').onclick=function(){code.select();var done=function(){msg.textContent='✅ '+tr('Copied! Paste it into the message to your teacher.')};
    if(navigator.clipboard)navigator.clipboard.writeText(code.value).then(done,function(){document.execCommand('copy');done()});else{document.execCommand('copy');done()}};
});
})();
