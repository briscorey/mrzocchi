/* mrzocchi.com service worker — built {{ now.Format "2006-01-02 15:04" }}
   Pages: network first, but fall back to the saved copy after 3.5 s (slow links) or when offline.
   Files (css, js, images, fonts, translations): saved copy first, refreshed in the background.
   "Save for offline" on a course page sends a list of lesson pages; we save each page and the files it uses. */
var V='mz-{{ now.Unix }}';
var PAGES='pages-v1',FILES='files-v1',SAVED='saved-v1';
var CORE=['/','/offline/','/courses/','/daily/','/mix/','/courses-map.json','/courses-items.json','/manifest.webmanifest','/img/app/icon-192.png','/images/logo.svg'];
var SKIP=/^\/(api|ppts|worksheets|archive)\//;
var TIMEOUT=3500,MAXFILES=600,MAXPAGES=300;

self.addEventListener('install',function(e){
  e.waitUntil(caches.open(PAGES).then(function(c){return Promise.all(CORE.map(function(u){return fetch(u,{cache:'reload'}).then(function(r){if(r.ok)return c.put(u,r)}).catch(function(){})}))}).then(function(){return self.skipWaiting()}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return [PAGES,FILES,SAVED].indexOf(k)<0}).map(function(k){return caches.delete(k)}))})
    .then(function(){return caches.open('meta')}).then(function(c){return c.put('/__version',new Response(V))}).then(function(){return self.clients.claim()}));
});
function trim(name,max){return caches.open(name).then(function(c){return c.keys().then(function(ks){if(ks.length<=max)return;return Promise.all(ks.slice(0,ks.length-max).map(function(k){return c.delete(k)}))})})}
function isPage(req,url){return req.mode==='navigate'||(req.headers.get('accept')||'').indexOf('text/html')>=0||/\/$|\.html$/.test(url.pathname)}
function pageKey(url){var p=url.pathname;if(!/\/$|\.[a-z0-9]+$/i.test(p))p+='/';return p}

self.addEventListener('fetch',function(e){
  var req=e.request;if(req.method!=='GET')return;
  var url=new URL(req.url);if(url.origin!==location.origin||SKIP.test(url.pathname))return;
  if(url.pathname==='/sw.js')return;
  if(isPage(req,url)){e.respondWith(page(req,url));return}
  e.respondWith(file(req,e));
});
function page(req,url){
  var key=pageKey(url);
  var net=fetch(req).then(function(r){if(r.ok){var cp=r.clone();caches.open(PAGES).then(function(c){c.put(key,cp);trim(PAGES,MAXPAGES)})}return r});
  var saved=caches.match(key,{ignoreSearch:true});
  return new Promise(function(resolve){
    var done=false;function give(r){if(!done&&r){done=true;resolve(r)}}
    var t=setTimeout(function(){saved.then(give)},TIMEOUT);
    net.then(function(r){clearTimeout(t);give(r)},function(){clearTimeout(t);saved.then(function(r){if(r)give(r);else caches.match('/offline/').then(function(o){give(o||new Response('Offline',{status:503,headers:{'Content-Type':'text/plain'}}))})})});
  });
}
function file(req,e){
  return caches.match(req).then(function(hit){
    var net=fetch(req).then(function(r){if(r.ok&&r.type==='basic'){var cp=r.clone();caches.open(FILES).then(function(c){c.put(req,cp);trim(FILES,MAXFILES)})}return r});
    if(hit){e.waitUntil(net.catch(function(){}));return hit}
    return net.catch(function(){return caches.match(req,{ignoreSearch:true}).then(function(r){return r||new Response('',{status:504})})});
  });
}

/* messages from pages */
function assetsIn(html,base){
  var out=[],re=/(?:src|href)=["']?([^"'\s>]+)/g,m;
  while((m=re.exec(html))){var u;try{u=new URL(m[1],base)}catch(x){continue}
    if(u.origin!==location.origin||SKIP.test(u.pathname))continue;
    if(/\.(css|js|svg|png|jpg|jpeg|webp|woff2|json)$/i.test(u.pathname))out.push(u.pathname+u.search)}
  return out;
}
function saveList(urls,port,label){
  var total=urls.length,doneN=0,seen={};
  return caches.open(SAVED).then(function(sc){return caches.open(SAVED).then(function(fc){
    function one(u){return fetch(u).then(function(r){if(!r.ok)return;var cp=r.clone();return r.text().then(function(h){
        return Promise.all([sc.put(pageKey(new URL(u,location.origin)),cp)].concat(assetsIn(h,location.origin+u).filter(function(a){if(seen[a])return false;seen[a]=1;return true}).map(function(a){return fc.match(a).then(function(hit){if(!hit)return fetch(a).then(function(r2){if(r2.ok)return fc.put(a,r2)}).catch(function(){})})})))})})
      .catch(function(){}).then(function(){doneN++;port&&port.postMessage({type:'progress',done:doneN,total:total})})}
    var i=0;
    /* four at a time */
    function worker(){if(i>=urls.length)return Promise.resolve();var u=urls[i++];return one(u).then(worker)}
    return Promise.all([worker(),worker(),worker(),worker()]);
  })}).then(function(){return caches.open('meta')}).then(function(c){return c.match('/__saved').then(function(r){return r?r.json():{}}).then(function(m){m[label]=Date.now();return c.put('/__saved',new Response(JSON.stringify(m)))})})
    .then(function(){port&&port.postMessage({type:'done',total:total})});
}
self.addEventListener('message',function(e){
  var d=e.data||{},port=e.ports&&e.ports[0];
  if(d.type==='cache-these'&&Array.isArray(d.urls)){
    e.waitUntil(caches.open(FILES).then(function(c){return Promise.all(d.urls.slice(0,80).map(function(u){var x;try{x=new URL(u)}catch(err){return}if(x.origin!==location.origin||SKIP.test(x.pathname))return;
      return c.match(x.pathname+x.search).then(function(hit){if(!hit)return fetch(x.pathname+x.search).then(function(r){if(r.ok)return c.put(x.pathname+x.search,r)}).catch(function(){})})}))}));
  }
  if(d.type==='save'&&Array.isArray(d.urls))e.waitUntil(saveList(d.urls,port,d.label||'saved'));
  if(d.type==='saved-list')e.waitUntil(caches.open('meta').then(function(c){return c.match('/__saved')}).then(function(r){return r?r.json():{}}).then(function(m){port&&port.postMessage({type:'saved-list',saved:m})}));
});
