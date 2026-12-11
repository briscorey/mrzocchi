/* mrzocchi.com — lesson reading toolkit.
   Key-word highlights + popovers, margin glossary with bilingual key words,
   text size, read aloud (speechSynthesis), easy-read font and focus mode.
   Preferences live in localStorage "mz-reading". Works with static/css/reading.css. */
(function () {
  "use strict";
  var KEY = "mz-reading";
  var LANGS = [["off", "Off"], ["zh", "中文"], ["ko", "한국어"], ["ja", "日本語"], ["de", "Deutsch"], ["it", "Italiano"]];
  var VOICE_LANG = { en: "en-GB", zh: "zh-CN", ko: "ko-KR", ja: "ja-JP", de: "de-DE", it: "it-IT" };
  var HTML_LANG = { zh: "zh-Hans", ko: "ko", ja: "ja", de: "de", it: "it" };
  var reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  function tr(s) { return (typeof window.T === "function") ? window.T(s) : s; }
  function siteLang() { return (typeof window.siteLang === "function") ? window.siteLang() : "en"; }
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function norm(s) { return String(s || "").replace(/\s+/g, " ").trim(); }
  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

  var P = load();
  if (!(P.size >= 0 && P.size <= 2)) P.size = 0;

  var page, learn, article, vocab = [], dicts = {}, pristine = new Map();

  /* ---------- bilingual dictionaries ---------- */
  function startLang() {
    try { var q = new URLSearchParams(location.search).get("lang"); if (q) return q; return localStorage.getItem("mz-lang") || "en"; } catch (e) { return "en"; }
  }
  function biLang() {
    if (P.bi) return P.bi === "off" ? null : P.bi;
    var s = siteLang(); if (s === "en") s = startLang();
    return (s && s !== "en" && VOICE_LANG[s]) ? s : null;
  }
  function getDict(l) {
    if (!l) return Promise.resolve(null);
    if (dicts[l]) return dicts[l];
    dicts[l] = fetch("/i18n/" + l + ".json", { cache: "force-cache" }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).catch(function () { delete dicts[l]; return null; });
    return dicts[l];
  }
  function lookup(d, s) {
    if (!d) return null; s = norm(s);
    if (Object.prototype.hasOwnProperty.call(d, s)) return d[s];
    var lc = s.toLowerCase(); if (Object.prototype.hasOwnProperty.call(d, lc)) return d[lc];
    var cap = s.charAt(0).toUpperCase() + s.slice(1); if (Object.prototype.hasOwnProperty.call(d, cap)) return d[cap];
    return null;
  }
  function trBlock(d, l, v) {
    var t = lookup(d, v[0]), df = lookup(d, v[1]);
    if (!t && !df) return null;
    var box = el("div", "rd-tr notranslate"); box.setAttribute("translate", "no"); box.lang = HTML_LANG[l] || l;
    if (t) box.appendChild(el("b", null, t));
    if (df) box.appendChild(el("span", null, df));
    return box;
  }

  /* ---------- speech ---------- */
  var synth = window.speechSynthesis || null, voices = [];
  function loadVoices() { try { voices = synth ? synth.getVoices() || [] : []; } catch (e) { voices = []; } }
  if (synth) { loadVoices(); try { synth.addEventListener("voiceschanged", loadVoices); } catch (e) {} }
  function pickVoice(lang) {
    if (!voices.length) return null;
    var base = lang.split("-")[0].toLowerCase();
    var pref = base === "en" ? ["en-GB", "en-AU", "en-US", "en"] : [lang, base];
    for (var i = 0; i < pref.length; i++) {
      var p = pref[i].toLowerCase();
      for (var j = 0; j < voices.length; j++) { var vl = (voices[j].lang || "").replace("_", "-").toLowerCase(); if (vl === p || (p.length === 2 && vl.indexOf(p + "-") === 0)) return voices[j]; }
    }
    return null;
  }
  function speakable(s) {
    return String(s)
      .replace(/⅓/g, " one third ").replace(/½/g, " one half ").replace(/¼/g, " one quarter ").replace(/¾/g, " three quarters ")
      .replace(/°C/g, " degrees Celsius ").replace(/°/g, " degrees ").replace(/²/g, " squared ").replace(/³/g, " cubed ").replace(/π/g, " pi ")
      .replace(/\s=\s|=/g, " equals ").replace(/≈/g, " is about ").replace(/×/g, " times ").replace(/÷/g, " divided by ")
      .replace(/(\d)\s*−\s*(\d)/g, "$1 minus $2").replace(/−/g, " negative ").replace(/≤/g, " is less than or equal to ").replace(/≥/g, " is greater than or equal to ")
      .replace(/→/g, ", gives, ").replace(/\s+/g, " ").trim();
  }
  function utter(text, lang) {
    var u = new SpeechSynthesisUtterance(text);
    u.lang = VOICE_LANG[lang] || lang || "en-GB";
    var v = pickVoice(u.lang); if (v) u.voice = v;
    u.rate = 0.92;
    return u;
  }
  function sayOnce(text, lang) {
    if (!synth) { toast(tr("Read aloud is not available in this browser.")); return; }
    stopReading();
    try { synth.cancel(); synth.speak(utter(speakable(text), lang)); } catch (e) {}
  }

  /* ---------- toast ---------- */
  var toastT;
  function toast(msg) {
    var bar = document.querySelector(".rd-bar"); if (!bar) return;
    var t = bar.querySelector(".rd-toast"); if (!t) { t = el("div", "rd-toast"); t.setAttribute("role", "status"); bar.appendChild(t); }
    t.textContent = msg; clearTimeout(toastT); toastT = setTimeout(function () { t.remove(); }, 3200);
  }

  /* ==========================================================================
     Key words in the text
     ========================================================================== */
  function termRe() {
    var terms = vocab.map(function (v, i) { return { t: v[0], i: i }; }).filter(function (x) { return x.t && x.t.length > 1; })
      .sort(function (a, b) { return b.t.length - a.t.length; });
    if (!terms.length) return null;
    return { terms: terms, re: new RegExp("(^|[^A-Za-z0-9])(" + terms.map(function (x) { return esc(x.t); }).join("|") + ")(s|es)?(?![A-Za-z0-9])", "gi") };
  }
  function termIndex(word) {
    var w = norm(word).toLowerCase();
    for (var i = 0; i < vocab.length; i++) {
      var t = vocab[i][0].toLowerCase();
      if (w === t || w === t + "s" || w === t + "es") return i;
    }
    return -1;
  }
  function makeKw(node, i) {
    node.classList.add("rd-kw"); node.dataset.ti = i;
    node.setAttribute("tabindex", "0"); node.setAttribute("role", "button");
    node.setAttribute("aria-haspopup", "dialog"); node.setAttribute("aria-expanded", "false");
  }
  /* the lead's first word carries the drop cap: leave it unmarked */
  function atLeadStart(sc, node) {
    if (!sc.classList.contains("rd-lead")) return false;
    var r = document.createRange(); r.setStart(sc, 0);
    try { r.setEndBefore(node); } catch (e) { return false; }
    return !norm(r.toString());
  }
  function markKeywords() {
    var scopes = learn.querySelectorAll(".rd-kwscope"); if (!scopes.length || !vocab.length) return;
    var seen = {}, deep = siteLang() === "en", R = termRe();
    scopes.forEach(function (sc) {
      if (!pristine.has(sc)) pristine.set(sc, sc.innerHTML); else sc.innerHTML = pristine.get(sc);
      /* 1. bold words that are a key word: mark the element itself (safe for translation) */
      sc.querySelectorAll("b,strong,em,i").forEach(function (b) {
        var i = termIndex(b.textContent); if (i < 0 || b.closest(".fml") || atLeadStart(sc, b)) return;
        makeKw(b, i); seen[i] = true;
      });
    });
    if (!deep || !R) return;
    /* 2. English page: wrap the first plain-text use of each remaining key word */
    scopes.forEach(function (sc) {
      var w = document.createTreeWalker(sc, NodeFilter.SHOW_TEXT, { acceptNode: function (n) { return n.parentNode.closest(".rd-kw,.fml,.fr") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; } });
      var nodes = [], n; while ((n = w.nextNode())) nodes.push(n);
      nodes.forEach(function (tn) {
        var s = tn.nodeValue, m, out = [], last = 0; R.re.lastIndex = 0;
        while ((m = R.re.exec(s))) {
          var start = m.index + m[1].length, word = m[2] + (m[3] || ""), i = termIndex(word);
          if (i < 0 || seen[i] || (start === 0 && atLeadStart(sc, tn))) { if (R.re.lastIndex === m.index) R.re.lastIndex++; continue; }
          seen[i] = true; out.push([start, start + word.length, i]);
        }
        if (!out.length) return;
        var frag = document.createDocumentFragment();
        out.forEach(function (o) {
          frag.appendChild(document.createTextNode(s.slice(last, o[0])));
          var sp = el("span", null, s.slice(o[0], o[1])); makeKw(sp, o[2]); frag.appendChild(sp); last = o[1];
        });
        frag.appendChild(document.createTextNode(s.slice(last)));
        tn.parentNode.replaceChild(frag, tn);
      });
    });
  }

  /* ---------- popover ---------- */
  var pop, popFor = null, popPinned = false, hideT;
  function buildPop() {
    pop = el("div", "rd-pop notranslate"); pop.hidden = true; pop.setAttribute("translate", "no");
    pop.setAttribute("role", "dialog"); pop.id = "rd-pop";
    page.appendChild(pop);
    pop.addEventListener("mouseenter", function () { clearTimeout(hideT); });
    pop.addEventListener("mouseleave", function () { if (!popPinned) hideT = setTimeout(hidePop, 220); });
  }
  function showPop(kw, pinned) {
    var i = +kw.dataset.ti, v = vocab[i]; if (!v) return;
    clearTimeout(hideT);
    if (popFor && popFor !== kw) popFor.setAttribute("aria-expanded", "false");
    popFor = kw; popPinned = !!pinned;
    pop.innerHTML = "";
    var top = el("div", "rd-pop-top"), term = el("div", "rd-pop-term", v[0]); term.lang = "en";
    top.appendChild(term);
    if (synth) { var sb = sayBtn("en", v[0]); top.appendChild(sb); }
    pop.appendChild(top);
    var d = el("p", "rd-pop-def", v[1]); d.lang = "en"; pop.appendChild(d);
    pop.setAttribute("aria-label", v[0]);
    var l = biLang();
    if (l) getDict(l).then(function (dict) { if (popFor !== kw || pop.hidden) return; var b = trBlock(dict, l, v); if (b) { if (synth) { var t = lookup(dict, v[0]); if (t) { var s2 = sayBtn(l, t); s2.style.marginTop = ".35rem"; b.appendChild(s2); } } pop.appendChild(b); place(kw); } });
    pop.hidden = false; kw.setAttribute("aria-expanded", "true");
    kw.setAttribute("aria-controls", "rd-pop");
    place(kw); lightGloss(i, true);
  }
  function place(kw) {
    /* kw may wrap over two lines: anchor to the first line box */
    var r = kw.getClientRects()[0] || kw.getBoundingClientRect(), pw = pop.offsetWidth, ph = pop.offsetHeight;
    var op = pop.offsetParent || document.body, o = op.getBoundingClientRect();
    var vx = r.left + r.width / 2 - pw / 2;
    vx = Math.max(12, Math.min(vx, document.documentElement.clientWidth - pw - 12));
    var vy = r.bottom + 10;
    if (r.bottom + ph + 16 > window.innerHeight && r.top - ph - 10 > 70) vy = r.top - ph - 10;
    pop.style.left = (vx - o.left - op.clientLeft) + "px"; pop.style.top = (vy - o.top - op.clientTop) + "px";
  }
  function hidePop() {
    if (!pop || pop.hidden) return;
    pop.hidden = true; popPinned = false;
    if (popFor) { popFor.setAttribute("aria-expanded", "false"); lightGloss(+popFor.dataset.ti, false); }
    popFor = null;
  }
  function lightGloss(i, on) {
    var g = learn.querySelector('.rd-gl[data-ti="' + i + '"]'); if (g) g.classList.toggle("is-lit", on);
  }
  function bindKeywords() {
    var fine = window.matchMedia && matchMedia("(hover: hover) and (pointer: fine)").matches;
    learn.addEventListener("mouseover", function (e) {
      var k = e.target.closest && e.target.closest(".rd-kw"); if (!k || !fine) return;
      if (popPinned && popFor !== k) return; showPop(k, false);
    });
    learn.addEventListener("mouseout", function (e) {
      var k = e.target.closest && e.target.closest(".rd-kw"); if (!k || popPinned) return;
      if (e.relatedTarget && (k.contains(e.relatedTarget) || pop.contains(e.relatedTarget))) return;
      hideT = setTimeout(hidePop, 260);
    });
    learn.addEventListener("click", function (e) {
      var k = e.target.closest && e.target.closest(".rd-kw"); if (!k) return;
      e.preventDefault();
      if (popFor === k && popPinned) hidePop(); else showPop(k, true);
    });
    learn.addEventListener("keydown", function (e) {
      var k = e.target.closest && e.target.closest(".rd-kw"); if (!k) return;
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (popFor === k && !pop.hidden) hidePop(); else showPop(k, true); }
    });
    learn.addEventListener("focusout", function (e) {
      var k = e.target.closest && e.target.closest(".rd-kw");
      if (k && popFor === k && !(e.relatedTarget && pop.contains(e.relatedTarget))) setTimeout(function () { if (!pop.contains(document.activeElement)) hidePop(); }, 0);
    });
    document.addEventListener("click", function (e) { if (pop && !pop.hidden && !pop.contains(e.target) && !(e.target.closest && e.target.closest(".rd-kw"))) hidePop(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && pop && !pop.hidden) { var k = popFor; hidePop(); if (k) k.focus(); } });
    window.addEventListener("resize", function () { if (popFor && !pop.hidden) place(popFor); });
    /* margin entry lights the word in the text */
    learn.addEventListener("mouseover", function (e) {
      var g = e.target.closest && e.target.closest(".rd-gl"); learn.querySelectorAll(".rd-kw.is-lit").forEach(function (k) { if (!g || k.dataset.ti !== g.dataset.ti) k.classList.remove("is-lit"); });
      if (g) learn.querySelectorAll('.rd-kw[data-ti="' + g.dataset.ti + '"]').forEach(function (k) { k.classList.add("is-lit"); });
    });
  }

  /* ==========================================================================
     Margin glossary
     ========================================================================== */
  function sayBtn(lang, text) {
    var b = el("button", "rd-say"); b.type = "button";
    var lab = lang === "en" ? "EN" : (LANGS.filter(function (x) { return x[0] === lang; })[0] || ["", lang])[1];
    var tag = { en: "EN", zh: "中", ko: "한", ja: "日", de: "DE", it: "IT" }[lang] || lang.toUpperCase();
    b.innerHTML = '<span aria-hidden="true">🔊</span><span class="rd-say-l notranslate" translate="no" aria-hidden="true"></span>'; b.lastChild.textContent = tag;
    b.setAttribute("aria-label", tr("Listen") + ": " + text);
    b.title = tr("Listen") + " (" + lab + ")";
    b.addEventListener("click", function (e) { e.stopPropagation(); sayOnce(text, lang); });
    return b;
  }
  function renderGlossary() {
    var l = biLang();
    learn.querySelectorAll(".rd-gl").forEach(function (g) {
      var i = +g.dataset.ti, v = vocab[i]; if (!v) return;
      var term = g.querySelector(".rd-gl-term"), def = g.querySelector(".rd-gl-def");
      var old = g.querySelector(".rd-tr"); if (old) old.remove();
      var says = g.querySelector(".rd-gl-says"); if (says) says.innerHTML = "";
      if (l) {
        /* keep English visible next to the translation */
        [term, def].forEach(function (x) { x.classList.add("notranslate"); x.setAttribute("translate", "no"); x.lang = "en"; });
        term.textContent = v[0]; def.textContent = v[1];
      } else if (term.classList.contains("notranslate")) {
        [term, def].forEach(function (x) { x.classList.remove("notranslate"); x.removeAttribute("translate"); x.removeAttribute("lang"); });
        term.textContent = v[0]; def.textContent = v[1]; /* i18n re-translates these if the site is not in English */
      }
      if (synth && says) says.appendChild(sayBtn("en", v[0]));
    });
    if (!l) return;
    getDict(l).then(function (d) {
      if (biLang() !== l) return;
      learn.querySelectorAll(".rd-gl").forEach(function (g) {
        var v = vocab[+g.dataset.ti]; if (!v || g.querySelector(".rd-tr")) return;
        var b = trBlock(d, l, v); if (!b) return;
        g.appendChild(b);
        var t = lookup(d, v[0]), says = g.querySelector(".rd-gl-says");
        if (synth && t && says) says.appendChild(sayBtn(l, t));
      });
    });
  }

  /* ==========================================================================
     Read aloud
     ========================================================================== */
  var R = { state: "idle", queue: [], i: 0, watchdog: null, started: false, tok: 0 };
  function blocksToRead() {
    return [].slice.call(learn.querySelectorAll(".rd-lead, .rd-idea .rd-kwscope, .rd-big p, .rd-warn p"));
  }
  function textMap(block) {
    var w = document.createTreeWalker(block, NodeFilter.SHOW_TEXT, { acceptNode: function (n) { return n.parentNode.closest(".rd-say,.rd-n") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; } });
    var map = [], s = "", n; while ((n = w.nextNode())) { map.push([n, s.length]); s += n.nodeValue; }
    return { s: s, map: map };
  }
  function rangeFor(tm, a, b) {
    function at(pos, isEnd) {
      for (var k = 0; k < tm.map.length; k++) {
        var n = tm.map[k][0], o = tm.map[k][1], L = n.nodeValue.length;
        if (isEnd ? (pos > o && pos <= o + L) : (pos >= o && pos < o + L)) return [n, pos - o];
      }
      var lastN = tm.map[tm.map.length - 1][0]; return [lastN, lastN.nodeValue.length];
    }
    try { var r = document.createRange(), x = at(a, false), y = at(b, true); r.setStart(x[0], x[1]); r.setEnd(y[0], y[1]); return r; } catch (e) { return null; }
  }
  function detectLang(s) {
    if (/[぀-ヿ]/.test(s)) return "ja";
    if (/[가-힯]/.test(s)) return "ko";
    if (/[一-鿿]/.test(s)) return siteLang() === "ja" ? "ja" : "zh";
    var sl = siteLang();
    if ((sl === "de" && /[äöüßÄÖÜ]|\b(und|der|die|das|ist|nicht)\b/.test(s)) || (sl === "it" && /[àèéìòù]|\b(il|che|della|sono|non)\b/.test(s))) return sl;
    return "en";
  }
  function buildQueue() {
    var q = [];
    blocksToRead().forEach(function (b) {
      var tm = textMap(b); if (!tm.map.length) return;
      var host = b.closest(".rd-block") || b, m;
      /* split on sentence ends that are followed by a space (keeps 3.14 and e.g. intact) */
      var parts = [], last = 0, sre = /[.!?。！？]+(?=\s|$)|[。！？]/g;
      while ((m = sre.exec(tm.s))) { parts.push([last, m.index + m[0].length]); last = m.index + m[0].length; }
      if (last < tm.s.length) parts.push([last, tm.s.length]);
      parts.forEach(function (p) {
        var a = p[0], z = p[1]; while (a < z && /\s/.test(tm.s[a])) a++;
        var txt = tm.s.slice(a, z); if (!/[\p{L}\p{N}]/u.test(txt)) return;
        q.push({ text: txt, tm: tm, a: a, b: z, host: host, lang: detectLang(txt) });
      });
    });
    return q;
  }
  var hlSupported = !!(window.CSS && CSS.highlights && window.Highlight);
  function markSentence(item) {
    learn.querySelectorAll(".rd-reading").forEach(function (x) { x.classList.remove("rd-reading"); });
    if (!item) { if (hlSupported) CSS.highlights.delete("rd-speak"); setFocusBlock(null); return; }
    item.host.classList.add("rd-reading");
    if (hlSupported) { var r = rangeFor(item.tm, item.a, item.b); if (r) CSS.highlights.set("rd-speak", new Highlight(r)); }
    setFocusBlock(item.host, true);
    var rect = item.host.getBoundingClientRect();
    if (rect.top < 90 || rect.bottom > window.innerHeight - 40) item.host.scrollIntoView({ block: "center", behavior: reduced ? "auto" : "smooth" });
  }
  function speakNext() {
    if (R.state !== "playing") return;
    var item = R.queue[R.i];
    if (!item) { stopReading(); return; }
    markSentence(item);
    var tok = ++R.tok, u = utter(speakable(item.text), item.lang);
    u.onstart = function () { R.started = true; clearTimeout(R.watchdog); };
    u.onend = function () { if (tok === R.tok && R.state === "playing") { R.i++; speakNext(); } };
    u.onerror = function (e) {
      if (tok !== R.tok || (e && (e.error === "interrupted" || e.error === "canceled"))) return;
      clearTimeout(R.watchdog); stopReading(); toast(tr("Sorry — no voice is available on this device."));
    };
    try { synth.speak(u); } catch (e) { stopReading(); return; }
    if (!R.started) { clearTimeout(R.watchdog); R.watchdog = setTimeout(function () { if (!R.started && R.state === "playing") { stopReading(); toast(tr("Sorry — no voice is available on this device.")); } }, 4000); }
  }
  function startReading() {
    if (!synth) { toast(tr("Read aloud is not available in this browser.")); return; }
    hidePop();
    R.tok++; try { synth.cancel(); } catch (e) {}
    R.queue = buildQueue(); R.i = 0; R.started = false;
    if (!R.queue.length) return;
    /* start from the paragraph in focus, if the reader picked one */
    var on = learn.querySelector(".rd-block.rd-on");
    if (on && page.classList.contains("rd-focus")) { var k = R.queue.findIndex(function (x) { return x.host === on; }); if (k > 0) R.i = k; }
    R.state = "playing"; paintPlay(); speakNext();
  }
  function stopReading() {
    clearTimeout(R.watchdog); R.tok++;
    var was = R.state; R.state = "idle";
    if (synth && was !== "idle") { try { synth.cancel(); } catch (e) {} }
    markSentence(null); paintPlay();
  }
  /* pause = stop the voice but keep our place; resume re-reads the current sentence
     (speechSynthesis.pause() is unreliable across browsers) */
  function togglePlay() {
    if (R.state === "idle") startReading();
    else if (R.state === "playing") { R.state = "paused"; R.tok++; clearTimeout(R.watchdog); try { synth.cancel(); } catch (e) {} paintPlay(); }
    else { R.state = "playing"; paintPlay(); speakNext(); }
  }

  /* ==========================================================================
     Focus mode
     ========================================================================== */
  var focusEl = null;
  function setFocusBlock(b, fromSpeech) {
    if (!b && fromSpeech) return;
    if (focusEl === b) return;
    if (focusEl) focusEl.classList.remove("rd-on");
    focusEl = b; if (b) b.classList.add("rd-on");
  }
  function bindFocus() {
    document.addEventListener("pointerover", function (e) {
      if (!page.classList.contains("rd-focus") || R.state === "playing") return;
      var b = e.target.closest && e.target.closest(".rd-block"); if (b) setFocusBlock(b);
    });
    document.addEventListener("focusin", function (e) {
      if (!page.classList.contains("rd-focus")) return;
      var b = e.target.closest && e.target.closest(".rd-block"); if (b) setFocusBlock(b);
    });
  }
  function tagBlocks() {
    var sel = ".rd-lead, .rd-fig, .rd-idea, .rd-big, .rd-warn, .ex-q, .ex-step, .ex-answer, .cx-hero, .cx-card:not(#learn):not(#example), .cx-pager";
    page.querySelectorAll(sel).forEach(function (b) { b.classList.add("rd-block"); });
  }

  /* ==========================================================================
     Toolbar
     ========================================================================== */
  var ui = {};
  function btn(cls, html, label, pressed) {
    var b = el("button", "rd-btn " + cls); b.type = "button"; b.innerHTML = html;
    if (label) { b.setAttribute("aria-label", label); b.title = label; }
    if (pressed != null) b.setAttribute("aria-pressed", pressed ? "true" : "false");
    return b;
  }
  function buildBar() {
    var bar = el("div", "rd-bar"); bar.setAttribute("role", "toolbar"); bar.setAttribute("aria-label", tr("Reading tools"));
    var lab = el("div", "rd-bar-lab"); lab.innerHTML = '<i aria-hidden="true">Aa</i><span></span>'; lab.querySelector("span").textContent = tr("Reading tools");
    bar.appendChild(lab);

    var g1 = el("div", "rd-grp");
    ui.minus = btn("rd-size", "A<small>−</small>", tr("Smaller text"));
    ui.dots = el("span", "rd-dots"); ui.dots.setAttribute("aria-hidden", "true"); ui.dots.innerHTML = "<i></i><i></i><i></i>";
    ui.plus = btn("rd-size", "A<small>+</small>", tr("Bigger text"));
    ui.minus.onclick = function () { setSize(P.size - 1); }; ui.plus.onclick = function () { setSize(P.size + 1); };
    g1.appendChild(ui.minus); g1.appendChild(ui.dots); g1.appendChild(ui.plus);
    bar.appendChild(g1); bar.appendChild(el("span", "rd-sep"));

    var g2 = el("div", "rd-grp");
    ui.play = btn("rd-play", "", null, false); ui.play.onclick = togglePlay;
    ui.stop = btn("rd-stop", '<span class="rd-ico" aria-hidden="true">■</span><span class="rd-hide-sm"></span>', tr("Stop"));
    ui.stop.querySelector(".rd-hide-sm").textContent = tr("Stop"); ui.stop.hidden = true; ui.stop.onclick = stopReading;
    g2.appendChild(ui.play); g2.appendChild(ui.stop);
    bar.appendChild(g2); bar.appendChild(el("span", "rd-sep"));

    var g3 = el("label", "rd-sel-wrap");
    var gl = el("span", null); gl.innerHTML = '<span aria-hidden="true">🌏</span> <span class="rd-hide-sm"></span>'; gl.querySelector(".rd-hide-sm").textContent = tr("Bilingual key words");
    ui.sel = el("select", "rd-sel"); ui.sel.setAttribute("aria-label", tr("Bilingual key words"));
    LANGS.forEach(function (L) { var o = el("option", null, L[0] === "off" ? tr("Off") : L[1]); o.value = L[0]; if (L[0] !== "off") { o.setAttribute("translate", "no"); o.className = "notranslate"; } ui.sel.appendChild(o); });
    ui.sel.onchange = function () { P.bi = ui.sel.value; save(); paintBi(); renderGlossary(); if (popFor && !pop.hidden) showPop(popFor, popPinned); };
    g3.appendChild(gl); g3.appendChild(ui.sel);
    bar.appendChild(g3); bar.appendChild(el("span", "rd-sep"));

    var g4 = el("div", "rd-grp");
    ui.easy = btn("rd-easy-btn", '<span class="rd-ico" aria-hidden="true">🅰</span><span></span>', null, !!P.easy);
    ui.easy.querySelector("span:last-child").textContent = tr("Easy-read font");
    ui.easy.onclick = function () { P.easy = !P.easy; save(); paintToggles(); refit(); };
    ui.focus = btn("rd-focus-btn", '<span class="rd-ico" aria-hidden="true">◎</span><span></span>', null, !!P.focus);
    ui.focus.querySelector("span:last-child").textContent = tr("Focus mode");
    ui.focus.onclick = function () { P.focus = !P.focus; save(); paintToggles(); };
    g4.appendChild(ui.easy); g4.appendChild(ui.focus);
    bar.appendChild(g4);

    page.insertBefore(bar, learn);
    if (!synth) { ui.play.disabled = true; ui.play.title = tr("Read aloud is not available in this browser."); }
    return bar;
  }
  function setSize(n) { P.size = Math.max(0, Math.min(2, n)); save(); paintSize(); refit(); if (popFor && !pop.hidden) place(popFor); }
  function paintSize() {
    if (P.size) page.setAttribute("data-rd-size", P.size); else page.removeAttribute("data-rd-size");
    ui.minus.disabled = P.size <= 0; ui.plus.disabled = P.size >= 2;
    [].forEach.call(ui.dots.children, function (d, k) { d.classList.toggle("on", k <= P.size); });
    ui.dots.parentNode.setAttribute("aria-label", tr("Text size") + " " + (P.size + 1) + " / 3");
  }
  function paintToggles() {
    page.classList.toggle("rd-easy", !!P.easy); ui.easy.setAttribute("aria-pressed", P.easy ? "true" : "false");
    page.classList.toggle("rd-focus", !!P.focus); ui.focus.setAttribute("aria-pressed", P.focus ? "true" : "false");
    if (P.focus && !focusEl) setFocusBlock(learn.querySelector(".rd-lead") || learn.querySelector(".rd-block"));
  }
  function paintBi() { var l = biLang() || "off"; ui.sel.value = l; ui.sel.classList.toggle("on", l !== "off"); }
  function paintPlay() {
    var st = R.state, b = ui.play; if (!b) return;
    b.dataset.state = st;
    var ico = st === "playing" ? "❚❚" : "▶", txt = st === "playing" ? tr("Pause") : st === "paused" ? tr("Resume") : tr("Read aloud");
    b.innerHTML = '<span class="rd-ico" aria-hidden="true">' + ico + '</span><span></span>'; b.lastChild.textContent = txt;
    b.setAttribute("aria-pressed", st === "idle" ? "false" : "true"); b.setAttribute("aria-label", txt);
    ui.stop.hidden = st === "idle";
    var bar = b.closest(".rd-bar"); if (bar) bar.classList.toggle("is-live", st !== "idle");
  }

  /* one-line lead: raised initial instead of a drop cap */
  function fitLead() {
    var l = learn.querySelector(".rd-lead"); if (!l) return;
    l.classList.remove("rd-lead-1");
    var lh = parseFloat(getComputedStyle(l).lineHeight) || 30, r = document.createRange(); r.selectNodeContents(l);
    var rows = {}; [].forEach.call(r.getClientRects(), function (x) { if (x.height && x.height < lh * 1.6) rows[Math.round(x.bottom / (lh * 0.5))] = 1; });
    if (Object.keys(rows).length < 2) l.classList.add("rd-lead-1");
  }
  var fitT; function refit() { clearTimeout(fitT); fitT = setTimeout(fitLead, 80); }

  /* ==========================================================================
     Init
     ========================================================================== */
  function init() {
    page = document.querySelector(".cx-lesson"); learn = document.getElementById("learn");
    if (!page || !learn) return;
    page.classList.add("rd");
    article = learn.querySelector(".rd-article");
    try { var d = JSON.parse(document.getElementById("lesson-data").textContent); vocab = (d && d.vocab) || []; } catch (e) { vocab = []; }
    if (!vocab.length) learn.querySelectorAll(".rd-gl").forEach(function (g) { vocab.push([g.dataset.term, g.dataset.def]); });
    tagBlocks();
    buildPop(); buildBar();
    paintSize(); paintToggles(); paintBi(); paintPlay();
    markKeywords(); bindKeywords(); bindFocus(); renderGlossary();
    document.addEventListener("sitelangchange", function () {
      stopReading(); hidePop();
      markKeywords(); refit();
      paintBi(); renderGlossary();
      /* toolbar labels */
      if (ui.easy) { ui.easy.lastChild.textContent = tr("Easy-read font"); ui.focus.lastChild.textContent = tr("Focus mode"); paintPlay(); }
    });
    fitLead(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitLead);
    window.addEventListener("resize", refit);
    window.addEventListener("pagehide", function () { if (synth) try { synth.cancel(); } catch (e) {} });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
