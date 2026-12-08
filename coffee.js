// Script for coffee.html (the "About us / our coffee" page).
(function () {
  "use strict";
  var C = window.CAFE || {}, R = window.TB_ROAST;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $all = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var el = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  var bi = function (tag, cls, vi, en) { var e = el(tag, cls); e.appendChild(el("span", "t-vi", vi)); e.appendChild(el("span", "t-en", en)); return e; };

  /* language + theme (same keys as the home page, so the choice carries over) */
  var lang = localStorage.getItem("tb-lang") || "vi";
  var langListeners = [];
  function setLang(l) {
    lang = l;
    document.body.classList.toggle("lang-vi", l === "vi");
    document.body.classList.toggle("lang-en", l === "en");
    document.documentElement.lang = l;
    $all(".lang-switch button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === l)); });
    localStorage.setItem("tb-lang", l);
    document.title = l === "vi" ? "Về chúng tôi · The Thousand Beans" : "About us · The Thousand Beans";
    langListeners.forEach(function (fn) { fn(); });
  }
  $all(".lang-switch button").forEach(function (b) { b.addEventListener("click", function () { setLang(b.dataset.lang); }); });
  var themeMeta = $('meta[name="theme-color"]');
  function applyTheme(t) { document.documentElement.dataset.theme = t; themeMeta.setAttribute("content", t === "dark" ? "#120E0B" : "#F5EFE6"); }
  applyTheme(document.documentElement.dataset.theme || "light");
  $("[data-theme-toggle]").addEventListener("click", function () {
    var next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next); localStorage.setItem("tb-theme", next);
  });

  /* basic info */
  $all("[data-year]").forEach(function (e) { e.textContent = new Date().getFullYear(); });
  $all("[data-address-short]").forEach(function (e) { e.textContent = (C.address || "").split(",").slice(0, 2).join(","); });
  var directions = C.mapsLink || ("https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(C.mapsQuery || C.address || ""));
  $all("[data-directions]").forEach(function (a) { a.href = directions; });

  /* videos: play only while on screen (saves data and battery) */
  var vids = $all("video[data-autoplay]");
  vids.forEach(function (v) { v.muted = true; });
  if (reduceMotion) {
    vids.forEach(function (v) { v.removeAttribute("autoplay"); v.controls = true; });
  } else if ("IntersectionObserver" in window) {
    var vio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var v = en.target;
        if (en.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        else v.pause();
      });
    }, { threshold: 0.25 });
    vids.forEach(function (v) { vio.observe(v); });
  } else {
    vids.forEach(function (v) { v.play(); });
  }

  /* hand drip beans, from cafe-data.js */
  var hdGrid = $("[data-hd-grid]");
  var hdCat = (C.menu || []).filter(function (c) { return c.id === "handdrip"; })[0];
  if (hdGrid && hdCat) {
    hdCat.items.forEach(function (it) {
      var card = el("article", "hd-card reveal in");
      var top = el("div", "hd-top");
      top.appendChild(el("h3", null, it.en));
      if (it.price) top.appendChild(el("span", "hd-price", Math.round(it.price / 1000) + "k"));
      card.appendChild(top);
      if (it.descVi) card.appendChild(bi("p", "hd-notes", it.descVi, it.descEn));
      var dl = el("dl", "hd-facts");
      [["Vùng", "Region", it.region], ["Sơ chế", "Process", it.process], ["Giống", "Varietal", it.varietal], ["Độ cao", "Altitude", it.altitude]].forEach(function (f) {
        if (!f[2]) return;
        var d = el("div"); d.appendChild(bi("dt", null, f[0], f[1])); d.appendChild(el("dd", null, f[2])); dl.appendChild(d);
      });
      card.appendChild(dl);
      hdGrid.appendChild(card);
    });
  }

  /* roast explorer */
  var rx = $("[data-rx]");
  if (rx && R) {
    var input = $("[data-rx-input]"), roastBox = $(".rx-roast"), barsBox = $("[data-rx-bars]");
    var descs = [
      ["Màu quế nhạt. Chua thanh, hương hoa và trái cây rõ nhất. Quán rang mức này cho hand drip, để vị riêng của từng nông trại lên tiếng.", "Light cinnamon colour. Bright acidity, with the most floral and fruity notes. We roast this light for hand drip, so each farm's own flavour comes through."],
      ["Nâu nhạt. Vẫn còn chua nhẹ, thêm vị ngọt mật ong và cam chanh. Đây là mức rang coldbrew 100% Arabica của quán.", "Light brown. Still a little bright, with honey sweetness and citrus. This is how we roast our 100% Arabica cold brew."],
      ["Nâu vừa. Cân bằng giữa chua và đắng, ngọt caramel và hạt rang. Espresso của quán là 100% Arabica rang vừa.", "Medium brown. Balanced between bright and bitter, with caramel and nutty sweetness. Our espresso is 100% Arabica at this roast."],
      ["Nâu sẫm. Đậm, vị sô-cô-la, hợp với sữa đặc. Blend phin 70% Robusta, 30% Arabica của quán rang ở mức này.", "Dark brown. Full-bodied and chocolatey, lovely with condensed milk. Our 70% Robusta, 30% Arabica phin blend is roasted here."],
      ["Gần như đen, bóng dầu. Đắng gắt, vị khói át đi hương gốc của hạt. Quán không rang đậm đến mức này.", "Almost black and oily. Harsh and smoky, hiding the bean's own flavour. We don't roast this dark."]
    ];
    var goods = [
      [["Hand drip", "Hand drip"]], [["Coldbrew", "Cold brew"], ["Hand drip", "Hand drip"]], [["Espresso", "Espresso"], ["Latte", "Latte"]],
      [["Phin", "Phin"], ["Cà phê sữa", "Milk coffee"]], []
    ];
    var bars = R.taste.map(function (t) {
      var d = el("div");
      d.appendChild(bi("dt", "", t.vi, t.en));
      var dd = el("dd"), fill = el("span"), num = el("b");
      dd.appendChild(fill); d.appendChild(dd); d.appendChild(num);
      barsBox.appendChild(d);
      return { t: t, fill: fill, num: num };
    });
    var lastLv = -1;
    function paint(v) {
      var lv = Math.min(4, Math.round(v / 25)), L = R.levels[lv], col = R.colorAt(v);
      rx.style.setProperty("--v", v);
      rx.style.setProperty("--bean", col);
      roastBox.style.setProperty("--v", v);
      roastBox.style.setProperty("--bean", col);
      bars.forEach(function (b) {
        var val = Math.round(b.t.f(v));
        b.fill.style.width = val + "%";
        b.num.textContent = Math.round(val / 10) + "/10";
      });
      if (lv !== lastLv || !rx.dataset.ready) {
        var lvEl = $("[data-rx-level]"); lvEl.textContent = ""; lvEl.appendChild(bi("span", null, L.vi, L.en));
        var dEl = $("[data-rx-desc]"); dEl.textContent = ""; dEl.appendChild(bi("span", null, descs[lv][0], descs[lv][1]));
        var g = $("[data-rx-good]"); g.textContent = "";
        if (goods[lv].length) {
          g.appendChild(bi("span", "rx-good-label", "Quán dùng cho: ", "We use it for: "));
          goods[lv].forEach(function (x) { g.appendChild(bi("span", "rx-chip", x[0], x[1])); });
        } else g.appendChild(bi("span", "rx-good-label", "Không có trong quán", "Not on our menu"));
        if (lastLv !== -1 && !reduceMotion) { rx.classList.remove("bump"); void rx.offsetWidth; rx.classList.add("bump"); }
        lastLv = lv; rx.dataset.ready = "1";
      }
      input.setAttribute("aria-valuetext", lang === "vi" ? L.vi : L.en);
    }
    input.addEventListener("input", function () { paint(+input.value); });
    langListeners.push(function () { paint(+input.value); });
    paint(+input.value);
    // a one-time sweep from light to dark when the explorer first comes into view, to show it can be dragged
    if (!reduceMotion && "IntersectionObserver" in window) {
      var swept = false;
      var sio = new IntersectionObserver(function (entries) {
        if (swept || !entries[0].isIntersecting) return;
        swept = true; sio.disconnect();
        var t0 = null, from = 0, to = 100, back = 55;
        function step(ts) {
          if (t0 == null) t0 = ts;
          var k = (ts - t0) / 2200;
          var v = k < 0.6 ? from + (to - from) * easeInOut(k / 0.6) : to + (back - to) * easeInOut(Math.min(1, (k - 0.6) / 0.4));
          input.value = Math.round(v); paint(+input.value);
          if (k < 1 && !dragged) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      }, { threshold: 0.5 });
      sio.observe(rx);
    }
    var dragged = false;
    input.addEventListener("pointerdown", function () { dragged = true; });
    input.addEventListener("keydown", function () { dragged = true; });
  }
  function easeInOut(x) { return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; }

  /* scroll progress, nav shadow, reveal */
  var nav = $("[data-nav]"), progress = $(".scroll-progress");
  var ticking = false;
  function onScroll() {
    var y = window.scrollY;
    nav.classList.toggle("scrolled", y > 40);
    var max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = "scaleX(" + (max > 0 ? y / max : 0) + ")";
    ticking = false;
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    $all(".reveal").forEach(function (r) {
      var sibs = $all(":scope > .reveal", r.parentElement), idx = sibs.indexOf(r);
      if (idx > 0) r.style.setProperty("--d", Math.min(idx * 0.07, 0.5) + "s");
      io.observe(r);
    });
  } else {
    $all(".reveal").forEach(function (r) { r.classList.add("in"); });
  }
  var links = $all(".nav-links a[href^='#']");
  if ("IntersectionObserver" in window) {
    var nio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $all("main section[id]").forEach(function (s) { nio.observe(s); });
  }
  if (!reduceMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    $all(".magnetic").forEach(function (btn) {
      btn.addEventListener("mousemove", function (e) {
        var r = btn.getBoundingClientRect();
        btn.style.transform = "translate(" + ((e.clientX - r.left - r.width / 2) * 0.18) + "px," + ((e.clientY - r.top - r.height / 2) * 0.25) + "px)";
      });
      btn.addEventListener("mouseleave", function () { btn.style.transform = ""; });
    });
  }
  setLang(lang);
})();
