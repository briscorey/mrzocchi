/* mrzocchi.com — whole-page translation.
   Every visible English string on the site is in /i18n/<lang>.json (English text → translation).
   Choosing a language swaps all text nodes and key attributes; English restores the originals.
   Content added later by scripts (quizzes, games, labs) is translated as it appears. */
(function () {
  var LANGS = [["en", "🇬🇧", "English"], ["zh", "🇨🇳", "中文"], ["ko", "🇰🇷", "한국어"], ["ja", "🇯🇵", "日本語"], ["de", "🇩🇪", "Deutsch"], ["it", "🇮🇹", "Italiano"]];
  var ATTRS = ["placeholder", "title", "aria-label", "alt"];
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, CODE: 1, PRE: 1, NOSCRIPT: 1 };
  var cur = "en", dict = null, cache = {}, busy = false;
  var orig = new WeakMap(), shown = new WeakMap(), origAttr = new WeakMap();

  function norm(s) { return s.replace(/\s+/g, " ").trim(); }
  function has(k) { return Object.prototype.hasOwnProperty.call(dict, k); }
  function look(s, deep) {
    if (cur === "en" || !dict) return null;
    var k = norm(s); if (!k) return null;
    if (has(k)) return dict[k];
    /* numbers inside text: "Day 14.8 of 29.5-day cycle" -> "Day {0} of {1}-day cycle" */
    var nums = [], tk = k.replace(/\d+(?:[.,]\d+)*/g, function (m) { nums.push(m); return "{" + (nums.length - 1) + "}"; });
    if (nums.length && has(tk)) return dict[tk].replace(/\{(\d+)\}/g, function (_, i) { return nums[+i]; });
    /* leading emoji or symbol: "💡 Fact" -> "💡 " + Fact */
    var e = k.match(/^([\p{Extended_Pictographic}\p{S}\p{P}\uFE0F\u200D]+\s*)([\p{L}\p{N}].*)$/u);
    if (e) { var r = look(e[2], deep); if (r != null) return e[1] + r; }
    if (deep) return null;
    /* parts joined by " · " */
    if (k.indexOf(" · ") > 0) { var ps = k.split(" · "), any = false; ps = ps.map(function (x) { var y = look(x, true); if (y != null) any = true; return y == null ? x : y; }); if (any) return ps.join(" · "); }
    /* "Label: value" and "Title | Site" -> translate each part */
    var m = k.match(/^([^:|]{1,48}?)(\s*[:：]\s+|\s+\|\s+|\s+[—–-]\s+)(.+)$/);
    if (m) { var a = look(m[1], true); if (a != null) { var b = look(m[3], false); return a + m[2] + (b != null ? b : m[3]); } }
    return null;
  }
  window.T = function (s) { s = String(s); var t = look(s); if (t == null) return s; return s.match(/^\s*/)[0] + t + s.match(/\s*$/)[0]; };
  window.siteLang = function () { return cur; };

  function skipEl(el) {
    for (var e = el; e && e.nodeType === 1; e = e.parentNode) {
      if (SKIP[e.tagName] || e.getAttribute("translate") === "no" || (e.classList && e.classList.contains("notranslate"))) return true;
      if (e.isContentEditable) return true;
    }
    return false;
  }
  function doText(n) {
    var v = n.nodeValue;
    if (!orig.has(n) || shown.get(n) !== v) orig.set(n, v); // page script changed it → new original
    var o = orig.get(n), t = look(o), out = o;
    if (t != null) { var lead = o.match(/^\s*/)[0], trail = o.match(/\s*$/)[0]; out = lead + t + trail; }
    if (n.nodeValue !== out) n.nodeValue = out;
    shown.set(n, out);
  }
  function doAttrs(el) {
    var store = origAttr.get(el) || {};
    ATTRS.forEach(function (a) {
      if (!el.hasAttribute(a)) return;
      var v = el.getAttribute(a);
      if (!(a in store) || (store[a + "#shown"] !== v)) store[a] = v;
      var t = look(store[a]), out = t == null ? store[a] : t;
      if (v !== out) el.setAttribute(a, out);
      store[a + "#shown"] = out;
    });
    origAttr.set(el, store);
  }
  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { if (!skipEl(root.parentNode)) doText(root); return; }
    if (root.nodeType === 1 && root.tagName === "TEXTAREA") { if (!skipEl(root.parentNode)) doAttrs(root); return; }
    if (root.nodeType !== 1 || skipEl(root)) return;
    doAttrs(root);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
      acceptNode: function (n) { if (n.nodeType === 1) return SKIP[n.tagName] || n.getAttribute("translate") === "no" || (n.classList && n.classList.contains("notranslate")) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; return n.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP; }
    });
    var n; while ((n = w.nextNode())) { if (n.nodeType === 3) doText(n); else doAttrs(n); }
    /* text boxes skip their contents but their placeholder still needs translating */
    if (root.querySelectorAll) root.querySelectorAll("textarea[placeholder]").forEach(function (e) { if (!skipEl(e.parentNode)) doAttrs(e); });
    if (root.tagName === "TEXTAREA" && !skipEl(root.parentNode)) doAttrs(root);
  }
  function translateAll() {
    busy = true;
    walk(document.body);
    if (!orig.has(document)) orig.set(document, document.title);
    var tt = look(orig.get(document));
    if (tt == null && orig.get(document)) tt = orig.get(document).split(" | ").map(function (x) { var y = look(x); return y == null ? x : y; }).join(" | "); document.title = tt == null ? orig.get(document) : tt;
    document.documentElement.lang = cur === "zh" ? "zh-Hans" : cur;
    busy = false;
  }
  /* Fast path: a tiny core file + this page's own shard (built by _build/i18n/shard.py), then the
     full dictionary in the background so text that scripts add later is translated too. */
  function fnv(s) { var b = new TextEncoder().encode(s), h = 0x811c9dc5; for (var i = 0; i < b.length; i++) { h ^= b[i]; h = Math.imul(h, 0x01000193) >>> 0; } return ("0000000" + h.toString(16)).slice(-8); }
  function pagePath() { var p = location.pathname; try { p = decodeURI(p); } catch (e) {} if (/\/index\.html$/.test(p)) p = p.slice(0, -10); if (!/\/$|\.[a-z0-9]+$/i.test(p)) p += "/"; return p; }
  function getJSON(u) { return fetch(u).then(function (r) { if (!r.ok) throw 0; return r.json(); }); }
  var fullP = {};
  function loadFull(l) {
    if (!fullP[l]) fullP[l] = getJSON("/i18n/" + l + ".json").then(function (d) { cache[l] = d; return d; });
    return fullP[l];
  }
  function load(l) {
    if (l === "en") return Promise.resolve(null);
    if (cache[l]) return Promise.resolve(cache[l]);
    var quick = Promise.all([getJSON("/i18n/core/" + l + ".json").catch(function () { return {}; }), getJSON("/i18n/p/" + l + "/" + fnv(pagePath()) + ".json").catch(function () { return {}; })])
      .then(function (a) { var d = Object.assign({}, a[0], a[1]); if (!Object.keys(d).length) throw 0; return d; });
    var later = function () {
      loadFull(l).then(function (d) { if (cur === l && dict !== d) { dict = d; translateAll(); } }).catch(function () {});
    };
    return quick.then(function (d) { setTimeout(function () { if (window.requestIdleCallback) requestIdleCallback(later, { timeout: 2500 }); else later(); }, 900); return d; }, function () { return loadFull(l); });
  }
  function setLang(l, save) {
    return load(l).then(function (d) {
      cur = l; dict = d; translateAll(); paint();
      if (save) try { localStorage.setItem("mz-lang", l); } catch (e) {}
      document.dispatchEvent(new CustomEvent("sitelangchange", { detail: l }));
    }).catch(function () { cur = "en"; dict = null; translateAll(); paint(); });
  }
  function paint() {
    document.querySelectorAll(".lang-pill").forEach(function (b) { b.classList.toggle("lang-pill-active", b.dataset.lang === cur); b.setAttribute("aria-pressed", b.dataset.lang === cur); });
  }
  function buildToggle() {
    if (document.querySelector(".lang-toggle")) return;
    var box = document.createElement("div");
    box.className = "lang-toggle"; box.setAttribute("translate", "no"); box.setAttribute("role", "group"); box.setAttribute("aria-label", "Language");
    LANGS.forEach(function (L) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "lang-pill"; b.dataset.lang = L[0]; b.title = L[2];
      b.innerHTML = '<span class="lang-flag">' + L[1] + '</span><span class="lang-label">' + L[2] + "</span>";
      b.onclick = function () { setLang(L[0], true); };
      box.appendChild(b);
    });
    var site = document.querySelector(".site-header"), nav = site && site.querySelector(".header-nav");
    if (site && nav) { site.insertBefore(box, nav); return; }
    var lab = document.querySelector(".lab-head .head-right");
    if (lab) { lab.insertBefore(box, lab.firstChild); return; }
    var hdr = document.querySelector(".header");
    if (hdr) { box.style.marginLeft = "auto"; box.style.marginRight = ".6rem"; var tgl = hdr.querySelector(".theme-toggle"); tgl ? tgl.parentNode.insertBefore(box, tgl) : hdr.appendChild(box); return; }
    box.style.cssText = "position:fixed;right:12px;bottom:12px;z-index:999;background:#fff"; document.body.appendChild(box);
  }
  function standaloneCss() {
    if (document.querySelector('link[href*="main.css"]')) return;
    var s = document.createElement("style");
    s.textContent = ".lang-toggle{display:flex;align-items:center;gap:2px;padding:3px;border:2px solid #1B1736;border-radius:999px;background:#FFF1D9}.lang-pill{display:flex;align-items:center;gap:4px;border:0;background:none;padding:.3rem .45rem;border-radius:999px;font:700 .72rem system-ui;color:#5A5475;cursor:pointer}.lang-pill:hover{background:#fff;color:#1B1736}.lang-pill-active{background:#FFC83D;color:#1B1736}.lang-flag{font-size:.95rem;line-height:1}.lang-label{display:none}";
    document.head.appendChild(s);
  }
  function observe() {
    new MutationObserver(function (muts) {
      if (busy || cur === "en") return;
      busy = true;
      muts.forEach(function (m) {
        if (m.type === "characterData") { if (!skipEl(m.target.parentNode)) doText(m.target); }
        else if (m.type === "attributes") { if (ATTRS.indexOf(m.attributeName) > -1 && !skipEl(m.target.tagName === "TEXTAREA" ? m.target.parentNode : m.target)) doAttrs(m.target); }
        else m.addedNodes.forEach(function (n) { walk(n); });
      });
      busy = false;
    }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  function init() {
    standaloneCss(); buildToggle(); observe();
    var saved = "en";
    try { saved = localStorage.getItem("mz-lang") || "en"; } catch (e) {}
    var q = new URLSearchParams(location.search).get("lang"); if (q) saved = q;
    if (!LANGS.some(function (L) { return L[0] === saved; })) saved = "en";
    paint(); if (saved !== "en") setLang(saved, false);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();

  /* Offline support: register the service worker (every page loads this file), and hand it the
     files this page already downloaded so they are saved for next time. */
  if ("serviceWorker" in navigator && location.protocol === "https:" || location.hostname === "localhost") {
    window.addEventListener("load", function () {
      if (!("serviceWorker" in navigator)) return;
      navigator.serviceWorker.register("/sw.js").then(function (reg) {
        var send = function () {
          var sw = navigator.serviceWorker.controller || reg.active; if (!sw || !performance.getEntriesByType) return;
          var urls = performance.getEntriesByType("resource").map(function (e) { return e.name; }).filter(function (u) { return u.indexOf(location.origin) === 0; });
          sw.postMessage({ type: "cache-these", urls: urls });
        };
        if (reg.active) send(); else navigator.serviceWorker.addEventListener("controllerchange", send, { once: true });
      }).catch(function () {});
    });
  }
})();
