/* Mr Zocchi — keep saved progress safe.
   1) Ask the browser to keep this site's storage (navigator.storage.persist).
   2) iPhone/iPad Safari: Safari can clear a website's saved data after 7 days of Safari use without
      visiting it. Home Screen web apps are exempt, so once a student has progress we suggest adding
      the site to the Home Screen (once, then again after 30 days if dismissed).
   3) Everyone else: a gentle backup reminder every 30 days once there are a few mastered lessons. */
(function(){
'use strict';
var DAY=864e5;
function g(k){try{return localStorage.getItem(k)}catch(e){return null}}
function s(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function tr(t){return (window.T&&typeof T==='function')?T(t):t}
function progress(){try{var p=JSON.parse(g('mz-progress-v1'))||{},n=0,m=0;Object.keys(p).forEach(function(k){if(/\/review$/.test(k))return;var v=p[k];if(v&&(v.mastered||v.practised||v.best!=null))n++;if(v&&v.mastered)m++});return {n:n,m:m}}catch(e){return {n:0,m:0}}}
function standalone(){return (window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true}
function ios(){var u=navigator.userAgent||'';return /iPad|iPhone|iPod/.test(u)||(/Macintosh/.test(u)&&navigator.maxTouchPoints>1)}
function safari(){var u=navigator.userAgent||'';return /Safari/.test(u)&&!/CriOS|FxiOS|EdgiOS|OPiOS/.test(u)}
function banner(kind,html,btns){
  if(document.querySelector('.kp-bar'))return;
  var b=document.createElement('div');b.className='kp-bar kp-'+kind;b.setAttribute('role','region');b.setAttribute('aria-label',tr('Keep your progress safe'));
  b.innerHTML='<img class="kp-zo" src="/img/mascot/hello.svg" alt="" width="54" height="54"><div class="kp-t">'+html+'</div><div class="kp-b">'+btns+'</div>';
  document.body.appendChild(b);
  b.querySelectorAll('[data-k]').forEach(function(x){x.addEventListener('click',function(){s('mz-keep-'+kind,String(Date.now()));b.remove()})});
}
function run(){
  var pr=progress();if(!pr.n)return;
  if(navigator.storage&&navigator.storage.persist&&!g('mz-persist-asked')){s('mz-persist-asked','1');navigator.storage.persisted().then(function(p){if(!p)navigator.storage.persist()}).catch(function(){})}
  if(/\/me\/?$/.test(location.pathname)||/\/(teacher|offline)\//.test(location.pathname))return;
  var now=Date.now();
  if(ios()&&safari()&&!standalone()){
    var last=+g('mz-keep-ios')||0;if(now-last<30*DAY)return;
    banner('ios','<b>⭐ '+tr('Keep your stars safe on this device')+'</b><span>'+tr('Safari can clear saved progress from websites you do not open for a week. Tap Share, then “Add to Home Screen”, and open the site from there.')+'</span>',
      '<a class="kp-btn kp-alt" href="/me/#me-move-h" data-k>'+tr('Make a backup')+'</a><button type="button" class="kp-btn" data-k>'+tr('Got it')+'</button>');
    return;
  }
  if(pr.m>=5){var bk=+g('mz-backup-at')||0,seen=+g('mz-keep-backup')||0;
    if(now-bk>30*DAY&&now-seen>30*DAY)banner('backup','<b>💾 '+tr('Time for a backup?')+'</b><span>'+tr('Your stars are saved only in this browser. A backup code takes ten seconds and protects them if the device changes.')+'</span>',
      '<a class="kp-btn kp-alt" href="/me/#me-move-h" data-k>'+tr('Make a backup')+'</a><button type="button" class="kp-btn" data-k>'+tr('Not now')+'</button>')}
}
/* calm mode switch in the footer */
function motion(){var b=document.querySelector('.footer-motion');if(!b)return;var on=g('mz-motion')==='reduce';
  function show(){b.setAttribute('aria-pressed',String(on));b.textContent='🐢 '+tr(on?'Calm mode: on':'Calm mode: off')}show();
  b.addEventListener('click',function(){on=!on;s('mz-motion',on?'reduce':'');if(on){document.documentElement.setAttribute('data-motion','reduce');show()}else{location.reload()}})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',motion);else motion();
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(run,1500)});else setTimeout(run,1500);
})();
