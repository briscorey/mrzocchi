/* mrzocchi.com — home page: scroll reveal, topic gallery, labs toggle, "welcome back" card */
(function () {
  'use strict';
  var doc = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function tr(s) { return (typeof window.T === 'function') ? window.T(s) : s; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------- scroll reveal ---------- */
  function reveal() {
    var els = document.querySelectorAll('.hm [data-reveal]');
    if (reduce || !('IntersectionObserver' in window)) return;
    var root = document.querySelector('.hm'); if (!root) return;
    root.classList.add('hm-anim');
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- topic gallery ---------- */
  function gallery() {
    var gal = document.querySelector('.hm-gallery'); if (!gal) return;
    var items = [].slice.call(gal.querySelectorAll('.hm-topic-li'));
    var state = { subject: '', grade: '' };
    var arrows = [].slice.call(document.querySelectorAll('.hm-arrow'));
    function updateArrows() {
      var max = gal.scrollWidth - gal.clientWidth - 4;
      arrows.forEach(function (a) { a.disabled = a.dataset.dir === '-1' ? gal.scrollLeft <= 4 : gal.scrollLeft >= max; });
    }
    function apply() {
      items.forEach(function (li) {
        var ok = (!state.subject || li.dataset.subject === state.subject) && (!state.grade || li.dataset.grade === state.grade);
        li.hidden = !ok;
      });
      gal.scrollTo({ left: 0, behavior: reduce ? 'auto' : 'smooth' });
      setTimeout(updateArrows, 350);
    }
    document.querySelectorAll('.hm-fgroup').forEach(function (g) {
      var key = g.dataset.key;
      g.addEventListener('click', function (e) {
        var b = e.target.closest('.hm-chip'); if (!b) return;
        g.querySelectorAll('.hm-chip').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        state[key] = b.dataset.val; apply();
      });
    });
    arrows.forEach(function (a) {
      a.addEventListener('click', function () {
        gal.scrollBy({ left: (+a.dataset.dir) * Math.max(260, gal.clientWidth * 0.8), behavior: reduce ? 'auto' : 'smooth' });
      });
    });
    gal.addEventListener('scroll', function () { window.requestAnimationFrame(updateArrows); }, { passive: true });
    gal.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); gal.scrollBy({ left: (e.key === 'ArrowRight' ? 1 : -1) * 300, behavior: reduce ? 'auto' : 'smooth' }); }
    });
    updateArrows();
  }

  /* ---------- labs: show 12, reveal the rest ---------- */
  function labs() {
    var list = document.getElementById('hm-labs'), btn = document.getElementById('hm-labs-btn');
    if (!list || !btn) return;
    list.classList.add('is-collapsed'); btn.hidden = false;
    btn.addEventListener('click', function () {
      list.classList.remove('is-collapsed'); btn.setAttribute('aria-expanded', 'true'); btn.parentNode.removeChild(btn);
    });
  }

  /* ---------- welcome back (progress saved by the courses on this device) ---------- */
  function progress() { try { return JSON.parse(localStorage.getItem('mz-progress-v1')) || {}; } catch (e) { return {}; } }
  function welcome() {
    var box = document.getElementById('hm-welcome'); if (!box) return;
    var pr = progress(); if (!Object.keys(pr).length) return;
    fetch('/courses-map.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (map) {
      var best = null, bestT = 0, stars = 0;
      map.forEach(function (c) {
        c.units.forEach(function (u) {
          u.lessons.forEach(function (l) {
            var p = pr[l.id]; if (!p) return;
            if (p.mastered) stars++;
            var t = Math.max(p.last || 0, p.visited || 0);
            if (t >= bestT) { bestT = t; best = c; }
          });
        });
      });
      if (!best) return;
      var flat = [];
      best.units.forEach(function (u) { u.lessons.forEach(function (l) { flat.push({ l: l, u: u, p: pr[l.id] || null }); }); });
      var done = flat.filter(function (x) { return x.p && x.p.mastered; }).length;
      // resume: the most recent started-but-not-mastered lesson, else the first lesson not yet mastered
      var started = flat.filter(function (x) { return x.p && !x.p.mastered; }).sort(function (a, b) { return Math.max(b.p.last || 0, b.p.visited || 0) - Math.max(a.p.last || 0, a.p.visited || 0); });
      var next = started[0] || flat.filter(function (x) { return !(x.p && x.p.mastered); })[0];
      var pct = flat.length ? Math.round(done / flat.length * 100) : 0;
      var h = '<div class="hm-wb-ring" style="--p:' + Math.max(pct, 2) + '" aria-hidden="true"><b>' + pct + '%</b></div>';
      h += '<div class="hm-wb-main"><div class="hm-wb-kick">' + esc(tr('Welcome back!')) + '</div>';
      if (next) {
        h += '<h2 class="hm-wb-title">' + esc(tr('Pick up where you left off')) + '</h2>';
        h += '<div class="hm-wb-what">' + esc(best.emoji + ' ' + tr(best.title)) + ' <span>· ' + esc(tr('Lesson')) + ' ' + esc(next.l.num) + ': ' + esc(tr(next.l.title)) + '</span></div>';
      } else {
        h += '<h2 class="hm-wb-title">' + esc(tr('Course complete!')) + '</h2><div class="hm-wb-what">' + esc(best.emoji + ' ' + tr(best.title)) + '</div>';
      }
      h += '<div class="hm-wb-stats"><span>⭐ ' + stars + ' ' + esc(tr('stars earned')) + '</span><span>📚 ' + done + ' / ' + flat.length + ' ' + esc(tr('lessons mastered')) + '</span></div></div>';
      h += '<div class="hm-wb-acts">';
      if (next) {
        var started1 = next.p && (next.p.practised || next.p.best != null);
        h += '<a class="hm-btn hm-btn-main" href="' + esc(next.l.url + (started1 && next.p.best == null ? '#check' : '')) + '">' + esc(tr('Continue →')) + '</a>';
      } else {
        h += '<a class="hm-btn hm-btn-main" href="' + esc(best.url) + '">' + esc(tr('Open courses →')) + '</a>';
      }
      h += '<a class="hm-wb-link" href="/courses/#next">' + esc(tr('See your full plan')) + '</a></div>';
      box.innerHTML = h; box.hidden = false;
      var bub = document.querySelector('#hm-bubble .hm-bubble-msg'), hi = document.querySelector('#hm-bubble .hm-bubble-hi');
      var hero = document.querySelector('.hm-hero'), cheer = hero && hero.getAttribute('data-zo-cheer'), zo = document.querySelector('img.hm-zo');
      if (cheer && zo) { zo.src = cheer; zo.alt = tr('Zo the fox, cheering'); }
      if (bub && hi) { hi.textContent = tr('Welcome back!'); bub.textContent = tr('Ready for your next step?'); }
    }).catch(function () { /* stay hidden */ });
  }

  function init() { reveal(); gallery(); labs(); welcome(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
