/* games-ai.js — shared helpers for the standalone games and AI study tools.
   Theme toggle (site key "mrzocchi-theme"), embed detection, smart "Back to site"
   link, confetti, and Zo on win/summary screens. Never touches game logic:
   it only watches the DOM the games already produce. */
(function () {
  "use strict";
  var KEY = "mrzocchi-theme", root = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function current() { return root.getAttribute("data-theme") === "dark" ? "dark" : "light"; }
  function paint() {
    var d = current() === "dark";
    document.querySelectorAll(".theme-toggle").forEach(function (b) {
      b.textContent = d ? "☀️" : "🌙";
      b.setAttribute("aria-label", d ? "Switch to light mode" : "Switch to dark mode");
    });
  }
  function apply(t) { root.setAttribute("data-theme", t); paint(); }
  apply(get(KEY) || (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));

  function init() {
    var body = document.body;
    var embed = /[?&]embed=1/.test(location.search);
    try { if (window.self !== window.top) embed = true; } catch (e) { embed = true; }
    if (embed) body.classList.add("ga-embed");

    document.querySelectorAll(".theme-toggle").forEach(function (b) {
      b.removeAttribute("onclick");
      b.addEventListener("click", function () { var t = current() === "dark" ? "light" : "dark"; set(KEY, t); apply(t); });
    });
    paint();

    /* "Back to site" goes back to the page the student came from, when it is on this site */
    document.querySelectorAll("a[data-ga-back]").forEach(function (a) {
      try {
        var r = document.referrer && new URL(document.referrer);
        if (r && r.origin === location.origin && r.pathname !== location.pathname) a.href = r.pathname + r.search + r.hash;
      } catch (e) {}
    });

    watchConnect4(); watchReview(); watchClassifier(); keepInView(); watchPractice();
  }

  /* ---------- Confetti ---------- */
  var COLORS = ["#ED7100", "#FFC55E", "#19A887", "#55B6E8", "#E4512F", "#B6CF4C", "#F7A88E", "#2C6E91"];
  function confetti(n) {
    if (reduce) return;
    var box = document.createElement("div"); box.className = "ga-confetti"; box.setAttribute("aria-hidden", "true");
    for (var i = 0; i < (n || 70); i++) {
      var p = document.createElement("i");
      if (i % 3 === 0) p.className = "c";
      p.style.left = (Math.random() * 100) + "%";
      p.style.background = COLORS[i % COLORS.length];
      p.style.setProperty("--dx", (Math.random() * 160 - 80) + "px");
      p.style.setProperty("--rot", (360 + Math.random() * 720) * (Math.random() < .5 ? -1 : 1) + "deg");
      p.style.setProperty("--dur", (1.8 + Math.random() * 1.6) + "s");
      p.style.setProperty("--delay", (Math.random() * .7) + "s");
      box.appendChild(p);
    }
    document.body.appendChild(box);
    setTimeout(function () { box.remove(); }, 4800);
  }

  function zo(pose, alt) {
    var img = document.createElement("img");
    img.className = "ga-win-zo"; img.src = "/img/mascot/" + pose + ".svg"; img.alt = alt || ""; img.width = 132; img.height = 132;
    return img;
  }
  function putZo(host, before, pose) {
    var old = host.querySelector(".ga-win-zo");
    if (old) { if (old.getAttribute("src").indexOf(pose) < 0) old.src = "/img/mascot/" + pose + ".svg"; return; }
    host.insertBefore(zo(pose, pose === "cheer" ? "Zo the fox cheering" : "Zo the fox"), before || host.firstChild);
  }

  /* Join Dots: #winCard gets .show when a game ends */
  function watchConnect4() {
    var wc = document.getElementById("winCard");
    if (!wc || !document.getElementById("bd")) return;
    var was = false;
    new MutationObserver(function () {
      var on = wc.classList.contains("show");
      if (on && !was) {
        var t = (document.getElementById("winT") || {}).textContent || "";
        var aiWon = /AI Wins/i.test(t), draw = /Draw/i.test(t);
        putZo(wc, document.getElementById("winEm"), aiWon ? "encourage" : draw ? "think" : "cheer");
        if (!aiWon && !draw) confetti(80);
      }
      was = on;
    }).observe(wc, { attributes: true, attributeFilter: ["class"] });
  }

  /* Review quiz: .summary appears inside #gameArea */
  function watchReview() {
    var ga = document.getElementById("gameArea");
    if (!ga) return;
    new MutationObserver(function () {
      var s = ga.querySelector(".summary");
      if (!s || s.querySelector(".ga-win-zo")) return;
      var m = ((s.querySelector(".score-big") || {}).textContent || "").match(/(\d+)\s*\/\s*(\d+)/);
      var pct = m ? (+m[1] / Math.max(1, +m[2])) : 0;
      putZo(s, s.querySelector(".summary-emoji"), pct >= .9 ? "trophy" : pct >= .5 ? "cheer" : "encourage");
      if (pct >= .7) confetti(pct >= .9 ? 100 : 60);
    }).observe(ga, { childList: true });
  }

  /* Change Classifier: .results / .sd appear inside #game (it fires its own confetti) */
  function watchClassifier() {
    var g = document.getElementById("game");
    if (!g || !document.getElementById("prog")) return;
    new MutationObserver(function () {
      var r = g.querySelector(".results");
      if (r && !r.querySelector(".ga-win-zo")) {
        var m = ((r.querySelector(".r-score") || {}).textContent || "").match(/(\d+)\s*\/\s*(\d+)/);
        var pct = m ? (+m[1] / Math.max(1, +m[2])) : 0;
        putZo(r, r.firstChild, pct >= .75 ? "trophy" : pct >= .5 ? "cheer" : "encourage");
      }
      var sd = g.querySelector(".sd");
      if (sd && !sd.querySelector(".ga-win-zo")) putZo(sd, sd.firstChild, sd.querySelector(".btn-go") ? "cheer" : "encourage");
    }).observe(g, { childList: true });
  }

  /* AI tools: bring "Zo is thinking" and error cards into view when they appear (helps on phones) */
  function keepInView() {
    if (!document.body.classList.contains("ga-ai")) return;
    ["loading", "err", "errorMsg"].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      new MutationObserver(function () {
        if (!el.classList.contains("show")) return;
        setTimeout(function () {
          var r = el.getBoundingClientRect();
          if (r.height && (r.top > innerHeight - 100 || r.bottom < 60)) el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
        }, 30);
      }).observe(el, { attributes: true, attributeFilter: ["class"] });
    });
  }

  /* Practice Builder results: Zo reacts to the score; confetti for great runs */
  function watchPractice() {
    var ri = document.getElementById("resultsInner");
    if (!ri) return;
    new MutationObserver(function () {
      if (!ri.firstChild || ri.querySelector(".ga-win-zo")) return;
      var pct = 0, m = ((ri.querySelector(".ring-score") || {}).textContent || "").match(/(\d+)\s*\/\s*(\d+)/);
      if (m) pct = +m[1] / Math.max(1, +m[2]);
      else if (ri.querySelector(".ring-score")) pct = .6;
      else { var c = ((ri.querySelector(".ch-stat-val") || {}).textContent || "").match(/(\d+)\s*\/\s*(\d+)/); if (c) pct = +c[1] / Math.max(1, +c[2]); }
      var pb = !!ri.querySelector(".ch-new-pb");
      putZo(ri, ri.firstChild, pct >= .99 ? "trophy" : pct >= .5 ? "cheer" : "encourage");
      if (pct >= .75 || pb) confetti(pct >= .99 ? 100 : 60);
    }).observe(ri, { childList: true });
  }

  window.GA = { confetti: confetti, zo: zo };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
