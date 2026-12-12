/* Mr Zocchi — offline helpers.
   1) Course pages: "Save this course for offline" asks the service worker to save every page of the course.
   2) /offline/: lists the pages saved on this device, grouped by course. */
(function(){
'use strict';
function tr(s){return (window.T&&typeof T==='function')?T(s):s}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var hasSW='serviceWorker' in navigator&&'caches' in window;
function map(){return fetch('/courses-map.json').then(function(r){return r.json()})}
function ask(msg){return navigator.serviceWorker.ready.then(function(reg){return new Promise(function(res){var ch=new MessageChannel();ch.port1.onmessage=function(e){res(e.data)};reg.active.postMessage(msg,[ch.port2])})})}
function savedKeys(){return caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return /^(pages|saved)-/.test(k)}).map(function(k){return caches.open(k).then(function(c){return c.keys()})}))})
  .then(function(lists){var s={};lists.forEach(function(l){l.forEach(function(r){s[new URL(r.url).pathname]=1})});return s})}
function ago(t){var m=Math.round((Date.now()-t)/60000);if(m<2)return tr('just now');if(m<60)return m+' '+tr('min ago');var h=Math.round(m/60);if(h<36)return h+' '+tr('hours ago');return Math.round(h/24)+' '+tr('days ago')}

/* ---------- course page button ---------- */
function initSave(box){
  if(!hasSW)return;box.hidden=false;
  var slug=box.dataset.saveCourse,btn=box.querySelector('.off-btn'),bar=box.querySelector('.off-bar i'),msg=box.querySelector('.off-msg');
  Promise.all([map(),savedKeys()]).then(function(a){
    var c=a[0].filter(function(x){return x.slug===slug})[0];if(!c)return;
    var urls=[c.url];c.units.forEach(function(u){urls.push(u.url);u.lessons.forEach(function(l){urls.push(l.url)})});
    var have=urls.filter(function(u){return a[1][u]}).length;
    function show(n){var p=Math.round(n/urls.length*100);bar.style.width=p+'%';box.style.setProperty('--p',p)}
    show(have);
    if(have===urls.length){box.classList.add('is-saved');btn.textContent=tr('Update saved copy');msg.textContent='✅ '+tr('Saved on this device')+' · '+urls.length+' '+tr('pages')}
    else if(have)msg.textContent=have+' / '+urls.length+' '+tr('pages already saved');
    btn.onclick=function(){
      if(!navigator.onLine){msg.textContent=tr('You need internet to save. Try again when you are online.');return}
      btn.disabled=true;box.classList.add('is-saving');msg.textContent=tr('Saving…');show(0);
      var ch=new MessageChannel();
      ch.port1.onmessage=function(e){var d=e.data||{};
        if(d.type==='progress'){show(d.done);msg.textContent=tr('Saving…')+' '+d.done+' / '+d.total}
        if(d.type==='done'){btn.disabled=false;box.classList.remove('is-saving');box.classList.add('is-saved');btn.textContent=tr('Update saved copy');msg.textContent='✅ '+tr('Saved! This course now works without internet.');show(d.total)}};
      navigator.serviceWorker.ready.then(function(reg){reg.active.postMessage({type:'save',urls:urls,label:slug},[ch.port2])});
    };
  }).catch(function(){box.hidden=true});
}

/* ---------- /offline/ list ---------- */
function initList(root){
  if(!hasSW){root.innerHTML='<p class="cx-muted">'+tr('This browser cannot save pages for offline use.')+'</p>';return}
  Promise.all([map().catch(function(){return []}),savedKeys(),ask({type:'saved-list'}).catch(function(){return {saved:{}}})]).then(function(a){
    var M=a[0],have=a[1],when=(a[2]&&a[2].saved)||{},html='',any=false;
    M.forEach(function(c){
      var lessons=[];c.units.forEach(function(u){u.lessons.forEach(function(l){if(have[l.url])lessons.push({l:l,u:u})})});
      if(!lessons.length&&!have[c.url])return;any=true;
      html+='<article class="off-course c-'+esc(c.color)+'"><header><span class="off-ce">'+c.emoji+'</span><div><h2>'+(have[c.url]?'<a href="'+esc(c.url)+'">'+esc(tr(c.title))+'</a>':esc(tr(c.title)))+'</h2><small>'+lessons.length+' '+tr('lessons saved')+(when[c.slug]?' · '+tr('saved')+' '+ago(when[c.slug]):'')+'</small></div></header>';
      if(lessons.length)html+='<ul>'+lessons.slice(0,60).map(function(x){return '<li><a href="'+esc(x.l.url)+'"><b>'+esc(x.l.num)+'</b> '+esc(tr(x.l.title))+'</a></li>'}).join('')+'</ul>';
      html+='</article>';
    });
    var extra=['/daily/','/mix/','/courses/','/'].filter(function(u){return have[u]});
    if(extra.length){any=true;html='<nav class="off-quick">'+extra.map(function(u){var n={'/daily/':'☀️ Daily 5','/mix/':'🔀 Mix it up','/courses/':'📚 Courses','/':'🏠 Home'}[u];return '<a href="'+u+'">'+tr(n)+'</a>'}).join('')+'</nav>'+html}
    root.innerHTML=any?html:'<p class="cx-muted">'+tr('Nothing is saved on this device yet.')+'</p>';
  });
}

document.addEventListener('DOMContentLoaded',function(){
  document.querySelectorAll('[data-save-course]').forEach(initSave);
  var l=document.getElementById('off-list');if(l)initList(l);
});
})();
