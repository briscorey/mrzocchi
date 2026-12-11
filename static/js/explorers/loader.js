/* Explorer loader: each explorer file registers window.MZX[name] = function(el, api) and is loaded on demand. */
(function(){
'use strict';
window.MZX=window.MZX||{};
var api={
  T:function(s){return (window.T&&typeof T==='function')?T(s):s},
  reduced:function(){return window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches},
  dark:function(){return document.documentElement.getAttribute('data-theme')==='dark'},
  colors:{ink:'#2A1A0D',orange:'#ED7100',gold:'#FFC55E',bronze:'#90610C',jade:'#19A887',blue:'#2C6E91',red:'#E4512F',sky:'#55B6E8',bamboo:'#B6CF4C',peach:'#F7A88E',cream:'#FFF7EA'},
  done:function(el,msg){try{document.dispatchEvent(new CustomEvent('mz:explore',{detail:{name:el.dataset.explorer,msg:msg}}))}catch(e){}}
};
function boot(el){var n=el.dataset.explorer;if(!n||el.dataset.booted)return;el.dataset.booted=1;
  function run(){try{el.innerHTML='';window.MZX[n](el,api)}catch(e){console.error(e);el.innerHTML='<p class="mzx-loading">'+api.T('This explorer could not load.')+'</p>'}}
  if(window.MZX[n])return run();
  var s=document.createElement('script');s.src='/js/explorers/'+n+'.js?v=1';s.onload=run;s.onerror=function(){el.innerHTML='<p class="mzx-loading">'+api.T('This explorer could not load.')+'</p>'};document.head.appendChild(s)}
function init(){var els=document.querySelectorAll('.mz-explorer');if(!('IntersectionObserver' in window)){els.forEach(boot);return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io.unobserve(e.target);boot(e.target)}})},{rootMargin:'300px'});els.forEach(function(el){io.observe(el)})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
window.MZXapi=api;
})();
