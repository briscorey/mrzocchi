/* lab-chrome.js — shared frame for the standalone labs (/learn/) and tools (/tools/).
   Load it in <head> (not deferred) so the saved theme is applied before first paint.
   It adds: a slim branded top bar (home logo, Back, lab title, language pills from
   i18n.js, light/dark toggle synced with the main site's "mrzocchi-theme" key),
   a mountain-skyline footer band, and an optional "How to use" panel with Zo,
   filled from <template id="lc-howto"> if the page has one.
   It never touches the simulation's own code or elements. */
(function () {
  var KEY = "mrzocchi-theme", d = document, root = d.documentElement;
  function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  var mq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  function paintBtn(t) {
    var b = d.querySelector(".lc-theme");
    if (!b) return;
    b.textContent = t === "dark" ? "☀️" : "🌙";
    b.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
    b.title = b.getAttribute("aria-label");
  }
  function apply(t, store) {
    root.setAttribute("data-theme", t);
    if (store) try { localStorage.setItem(KEY, t); } catch (e) {}
    paintBtn(t);
    try { d.dispatchEvent(new CustomEvent("lc-themechange", { detail: t })); } catch (e) {}
  }
  apply(saved() || (mq && mq.matches ? "dark" : "light"), false);
  window.addEventListener("storage", function (e) { if (e.key === KEY && e.newValue) apply(e.newValue, false); });
  if (mq && mq.addEventListener) mq.addEventListener("change", function (e) { if (!saved()) apply(e.matches ? "dark" : "light", false); });

  function el(tag, cls, html) { var n = d.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function backInfo() {
    var ref = d.referrer, here = location.pathname;
    try {
      var u = new URL(ref);
      if (u.origin === location.origin && u.pathname !== here) {
        var lesson = /\/courses\/.+\/.+/.test(u.pathname);
        return { href: ref, label: lesson ? "Back to lesson" : "Back", hist: true };
      }
    } catch (e) {}
    return { href: "/courses/", label: "Courses", hist: false };
  }

  function pageTitle() {
    var b = d.body, t = b.getAttribute("data-lab-title");
    if (t) return t;
    var h = d.querySelector(".lab-title h1, .lc-hero h1, h1");
    if (h) t = h.textContent;
    else t = (d.title || "").split("|")[0];
    /* drop a leading emoji so the bar stays calm */
    return t.replace(/^[\s\p{Extended_Pictographic}️‍←-⇿☀-➿]+/u, "").trim();
  }

  function build() {
    var b = d.body;
    if (!b || b.hasAttribute("data-lc-built")) return;
    b.setAttribute("data-lc-built", "");
    b.classList.add("lc");

    var isTool = /\/tools\//.test(location.pathname);
    var back = backInfo();
    var bar = el("header", "lc-bar");
    bar.setAttribute("role", "banner");
    bar.innerHTML =
      '<a class="lc-brand" href="/" aria-label="Mr Zocchi home"><img src="/images/logo.svg" alt="" width="36" height="36"><span>Mr <b>Zocchi</b></span></a>' +
      '<a class="lc-back" href="' + esc(back.href) + '"><span aria-hidden="true">←</span> <span>' + back.label + "</span></a>" +
      '<div class="lc-crumb"><span class="lc-kind' + (isTool ? " is-tool" : "") + '">' + (isTool ? "Tool" : "Virtual lab") + '</span><span class="lc-name"></span></div>' +
      '<div class="lc-lang-slot"></div>' +
      '<button type="button" class="lc-theme"></button>';
    bar.querySelector(".lc-name").textContent = pageTitle();
    var stripe = el("div", "lc-stripe"); stripe.setAttribute("aria-hidden", "true");
    b.insertBefore(stripe, b.firstChild);
    b.insertBefore(bar, stripe);

    bar.querySelector(".lc-theme").addEventListener("click", function () {
      apply(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
    });
    paintBtn(root.getAttribute("data-theme") || "light");
    if (back.hist) bar.querySelector(".lc-back").addEventListener("click", function (e) {
      if (history.length > 1) { e.preventDefault(); history.back(); }
    });

    /* How to use (optional) */
    var tpl = d.getElementById("lc-howto");
    if (tpl) {
      var det = el("details", "lc-howto");
      det.innerHTML = '<summary><img src="/img/mascot/read.svg" alt="" width="46" height="46"><span>' +
        esc(tpl.getAttribute("data-title") || (isTool ? "How to use this tool" : "How to use this lab")) + "</span></summary>";
      var body = el("div", "lc-howto-body");
      body.appendChild(tpl.content ? tpl.content.cloneNode(true) : d.createTextNode(tpl.textContent));
      det.appendChild(body);
      var slot = d.querySelector("[data-lc-howto]");
      if (slot) slot.appendChild(det);
      else {
        var after = d.querySelector(".lc-hero, .lab-head");
        if (after && after.parentNode) after.parentNode.insertBefore(det, after.nextSibling);
        else bar.parentNode.insertBefore(det, stripe.nextSibling);
      }
    }

    /* Footer band */
    var f = el("footer", "lc-foot");
    f.innerHTML = '<div class="lc-ridge" aria-hidden="true"></div><div class="lc-foot-in"><img src="/img/mascot/hike.svg" alt="" width="44" height="44">' +
      '<span>Keep exploring!</span> <a href="/courses/">All courses</a> <a href="/">mrzocchi.com</a></div>';
    b.appendChild(f);
  }

  /* i18n.js builds its language pills during its own init; move them into the bar. */
  function adoptLang() {
    var box = d.querySelector(".lang-toggle"), slot = d.querySelector(".lc-lang-slot");
    if (box && slot && box.parentNode !== slot) { box.style.cssText = ""; slot.appendChild(box); }
  }

  function onReady() { build(); adoptLang(); }
  if (d.readyState !== "loading") onReady();
  else {
    d.addEventListener("readystatechange", function () { if (d.readyState !== "loading") build(); });
    d.addEventListener("DOMContentLoaded", onReady);
  }
  window.addEventListener("load", adoptLang);
})();
