(function () {
  "use strict";
  var C = window.CAFE || {};
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $all = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var el = function (tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };
  // an element holding both languages, shown by the body's lang class
  var bi = function (tag, cls, vi, en) {
    var e = el(tag, cls);
    e.appendChild(el("span", "t-vi", vi));
    e.appendChild(el("span", "t-en", en));
    return e;
  };

  /* ---------------- language ---------------- */
  var lang = localStorage.getItem("tb-lang") || "vi";
  var langListeners = [];
  function setLang(l) {
    lang = l;
    document.body.classList.toggle("lang-vi", l === "vi");
    document.body.classList.toggle("lang-en", l === "en");
    document.documentElement.lang = l;
    $all(".lang-switch button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === l)); });
    localStorage.setItem("tb-lang", l);
    langListeners.forEach(function (fn) { fn(); });
  }
  $all(".lang-switch button").forEach(function (b) { b.addEventListener("click", function () { setLang(b.dataset.lang); }); });

  /* ---------------- theme ---------------- */
  var themeMeta = $('meta[name="theme-color"]');
  function applyTheme(t) {
    document.documentElement.dataset.theme = t;
    themeMeta.setAttribute("content", t === "dark" ? "#120E0B" : "#F5EFE6");
  }
  applyTheme(document.documentElement.dataset.theme || "light");
  $("[data-theme-toggle]").addEventListener("click", function () {
    var next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem("tb-theme", next);
  });

  /* ---------------- basic info ---------------- */
  $all("[data-tagline-vi]").forEach(function (e) { e.textContent = C.taglineVi || ""; });
  $all("[data-tagline-en]").forEach(function (e) { e.textContent = C.taglineEn || ""; });
  $all("[data-year]").forEach(function (e) { e.textContent = new Date().getFullYear(); });
  $all("[data-address]").forEach(function (e) { e.textContent = C.address || ""; });
  $all("[data-address-short]").forEach(function (e) { e.textContent = (C.address || "").split(",").slice(0, 2).join(","); });

  var mapsQuery = encodeURIComponent(C.mapsQuery || C.address || C.name || "");
  var directions = C.mapsLink || ("https://www.google.com/maps/search/?api=1&query=" + mapsQuery);
  $all("[data-directions]").forEach(function (a) { a.href = directions; });

  var digits = (C.phone || "").replace(/[^\d+]/g, "");
  $all("[data-call]").forEach(function (a) { if (digits) a.href = "tel:" + digits; else a.hidden = true; });
  $all("[data-phone-text]").forEach(function (s) {
    s.textContent = (C.phone || "").replace(/^(\d{4})(\d{3})(\d+)$/, "$1 $2 $3");
  });
  var zaloUrl = C.zaloPhone ? "https://zalo.me/" + C.zaloPhone.replace(/\D/g, "") : "";
  $all("[data-zalo]").forEach(function (a) { if (zaloUrl) a.href = zaloUrl; else a.hidden = true; });
  var showLink = function (sel, url) { $all(sel).forEach(function (a) { if (url) { a.href = url; a.hidden = false; } else a.hidden = true; }); };
  showLink("[data-facebook]", C.facebook);
  showLink("[data-instagram]", C.instagram);
  showLink("[data-grab]", C.grabFood);
  showLink("[data-shopee]", C.shopeeFood);
  if (C.grabFood || C.shopeeFood) $("[data-order-links]").hidden = false;

  var mapBox = $("[data-map]");
  if (mapBox && mapsQuery) {
    var iframe = el("iframe");
    iframe.src = "https://www.google.com/maps?q=" + mapsQuery + "&z=17&output=embed";
    iframe.title = "Map: " + (C.name || "cafe");
    iframe.loading = "lazy";
    iframe.referrerPolicy = "no-referrer-when-downgrade";
    iframe.allowFullscreen = true;
    mapBox.appendChild(iframe);
  }

  /* ---------------- opening hours + live status ---------------- */
  var toMin = function (t) { var p = t.split(":"); return +p[0] * 60 + +p[1]; };
  function vnNow() {
    var parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Ho_Chi_Minh", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false
    }).formatToParts(new Date());
    var get = function (type) { return (parts.find(function (p) { return p.type === type; }) || {}).value; };
    var day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
    return { day: day, min: (+get("hour") % 24) * 60 + +get("minute") };
  }
  function hoursFor(day) { return (C.hours || []).find(function (h) { return h.days.indexOf(day) !== -1; }); }

  var hoursEl = $("[data-hours]");
  (C.hours || []).forEach(function (h) {
    var dt = bi("dt", "", h.vi, h.en);
    var dd = el("dd", "", h.open + " – " + h.close);
    if (h.days.indexOf(vnNow().day) !== -1) { dt.classList.add("today"); dd.classList.add("today"); }
    hoursEl.appendChild(dt);
    hoursEl.appendChild(dd);
  });

  function updateStatus() {
    var now = vnNow();
    var today = hoursFor(now.day);
    var open = today && now.min >= toMin(today.open) && now.min < toMin(today.close);
    var main, sub, pill;
    if (open) {
      pill = lang === "vi" ? "Đang mở cửa" : "Open now";
      main = pill;
      sub = lang === "vi" ? "Đóng cửa lúc " + today.close : "Closes at " + today.close;
    } else {
      var next = today && now.min < toMin(today.open) ? today : hoursFor((now.day + 1) % 7);
      pill = lang === "vi" ? "Đã đóng cửa" : "Closed now";
      main = pill;
      sub = next ? (lang === "vi" ? "Mở lại lúc " + next.open : "Opens at " + next.open) : "";
    }
    $all("[data-open-pill], [data-status-card]").forEach(function (e) { e.classList.toggle("is-open", !!open); });
    $("[data-open-text]").textContent = pill;
    $("[data-status-main]").textContent = main;
    $("[data-status-sub]").textContent = sub;
  }
  langListeners.push(updateStatus);
  setInterval(updateStatus, 60000);

  /* ---------------- hero word rotator ---------------- */
  var words = {
    vi: ["phin sữa đá", "cà phê muối", "nitro coldbrew", "cà phê trứng", "pour-over", "flat white"],
    en: ["a phin coffee", "salted cream coffee", "nitro cold brew", "egg coffee", "a pour-over", "a flat white"]
  };
  var rot = $("[data-rotator]"), wi = 0;
  function showWord(animate) {
    var list = words[lang];
    rot.textContent = list[wi % list.length];
    if (animate && !reduceMotion) { rot.classList.remove("swap"); void rot.offsetWidth; rot.classList.add("swap"); }
  }
  langListeners.push(function () { showWord(false); });
  setInterval(function () { wi++; showWord(true); }, 2600);

  /* ---------------- brew lab + roast slider ---------------- */
  // Roast levels, light (0) to dark (4). Shared with coffee.html through window.TB_ROAST.
  var ROAST = window.TB_ROAST;
  // per method: time at each roast level, and a suggested roast
  var methods = [
    {
      vi: "Phin", en: "Phin", photo: "images/phin-set.jpg", altEn: "Golden phin filter on a glass of coffee",
      descVi: "Cách pha truyền thống của Việt Nam. Quán dùng 70% Robusta, 30% Arabica, rang vừa đậm, nước sôi nhỏ giọt chậm xuống ly. Đậm, đặc, hợp với sữa đặc và đá.",
      descEn: "Vietnam's own way. We use 70% Robusta and 30% Arabica, roasted medium-dark, with hot water dripping slowly into the glass. Strong and thick, made for condensed milk and ice.",
      time: [["6 phút", "6 min"], ["5–6 phút", "5–6 min"], ["5 phút", "5 min"], ["4–5 phút", "4–5 min"], ["4 phút", "4 min"]],
      pick: 75
    },
    {
      vi: "Hand drip", en: "Hand drip", photo: "images/kettle-pour.jpg", altEn: "Barista pouring water from a gooseneck kettle into a pour-over dripper",
      descVi: "Nước nóng được rót chậm qua giấy lọc V60. Quán dùng Arabica và Liberica Việt Nam, rang nhạt đến vừa nhạt, nên hương hoa và trái cây hiện rõ.",
      descEn: "Hot water is poured slowly through a V60 paper filter. We use Vietnamese Arabica and Liberica, roasted light to medium-light, so the floral and fruity notes come through.",
      time: [["3:30–4:00", "3:30–4:00"], ["3:15–3:45", "3:15–3:45"], ["3:00–3:30", "3:00–3:30"], ["2:45–3:15", "2:45–3:15"], ["2:30–3:00", "2:30–3:00"]],
      pick: 12
    },
    {
      vi: "Ủ lạnh nhỏ giọt", en: "Cold drip", photo: "images/cold-drip-tower.jpg", altEn: "Tall wooden cold drip tower by the window",
      descVi: "Nước lạnh chảy chậm qua cà phê trong nhiều giờ. Quán dùng 100% Arabica rang vừa nhạt: êm, ngọt tự nhiên và ít đắng, hợp với ngày nắng Sài Gòn.",
      descEn: "Cold water passes slowly through the coffee for hours. We use 100% Arabica, roasted medium-light: smooth, naturally sweet and low in bitterness, made for hot Saigon days.",
      time: [["10–12 giờ", "10–12 hrs"], ["9–11 giờ", "9–11 hrs"], ["8–10 giờ", "8–10 hrs"], ["7–9 giờ", "7–9 hrs"], ["6–8 giờ", "6–8 hrs"]],
      pick: 25
    },
    {
      vi: "Espresso", en: "Espresso", video: "video/espresso.mp4", photo: "video/espresso-poster.jpg", altEn: "Barista pulling an espresso shot",
      descVi: "Nước nóng được ép qua cà phê xay mịn dưới áp suất cao. Quán dùng 100% Arabica rang vừa: đậm, sánh, là nền của latte, cappuccino và cà phê muối.",
      descEn: "Hot water is pushed through finely ground coffee under high pressure. We use 100% Arabica, roasted medium: rich and syrupy, the base for lattes, cappuccinos and salted cream coffee.",
      time: [["28–32 giây", "28–32 sec"], ["27–30 giây", "27–30 sec"], ["25–30 giây", "25–30 sec"], ["24–28 giây", "24–28 sec"], ["22–26 giây", "22–26 sec"]],
      pick: 50
    }
  ];
  var labTabs = $("[data-lab-tabs]"), labPanel = $("[data-lab-panel]"), labMedia = $("[data-lab-media]");
  var roastIn = $("[data-roast]"), curMethod = 0;
  function roastLevel(v) { return Math.min(4, Math.round(v / 25)); }
  function paintRoast(v) {
    var m = methods[curMethod], lv = roastLevel(v), R = ROAST.levels[lv];
    var box = roastIn.closest(".roast");
    box.style.setProperty("--v", v);
    box.style.setProperty("--bean", ROAST.colorAt(v));
    $("[data-roast-name]").textContent = "";
    $("[data-roast-name]").appendChild(bi("span", null, R.vi, R.en));
    var stats = $("[data-lab-stats]"); stats.textContent = "";
    [["Thời gian", "Time", m.time[lv][0], m.time[lv][1]], ["Độ đậm", "Body", R.bodyVi, R.bodyEn], ["Hương vị", "Notes", R.notesVi, R.notesEn]].forEach(function (s, i) {
      var d = el("div");
      d.appendChild(bi("dt", "", s[0], s[1]));
      var dd = bi("dd", "", s[2], s[3]);
      d.appendChild(dd);
      stats.appendChild(d);
    });
    roastIn.setAttribute("aria-valuetext", lang === "vi" ? R.vi : R.en);
  }
  var lastLv = -1;
  roastIn.addEventListener("input", function () {
    var v = +roastIn.value, lv = roastLevel(v);
    paintRoast(v);
    if (lv !== lastLv) { $all("[data-lab-stats] dd").forEach(function (d) { d.classList.remove("pop"); void d.offsetWidth; d.classList.add("pop"); }); lastLv = lv; }
  });
  langListeners.push(function () { paintRoast(+roastIn.value); });
  function showMethod(i, animate) {
    var m = methods[i]; curMethod = i;
    $all("button", labTabs).forEach(function (b, j) { b.setAttribute("aria-selected", String(i === j)); b.tabIndex = i === j ? 0 : -1; });
    labMedia.textContent = "";
    if (m.video && !reduceMotion) {
      var v = el("video");
      v.muted = true; v.loop = true; v.playsInline = true; v.autoplay = true;
      v.setAttribute("muted", ""); v.setAttribute("playsinline", "");
      v.poster = m.photo; v.preload = "metadata"; v.src = m.video;
      v.setAttribute("aria-label", m.altEn);
      labMedia.appendChild(v);
      var pl = v.play(); if (pl && pl.catch) pl.catch(function () {});
    } else {
      var img = el("img"); img.src = m.photo; img.alt = m.altEn;
      labMedia.appendChild(img);
    }
    var title = $("[data-lab-title]"); title.textContent = "";
    title.appendChild(el("span", "t-vi", m.vi)); title.appendChild(el("span", "t-en", m.en));
    var desc = $("[data-lab-desc]"); desc.textContent = "";
    desc.appendChild(el("span", "t-vi", m.descVi)); desc.appendChild(el("span", "t-en", m.descEn));
    roastIn.closest(".roast").style.setProperty("--pick", m.pick);
    // sweep the bar from light up to this method's suggested roast
    var target = m.pick, from = animate ? 0 : target;
    lastLv = roastLevel(target);
    if (reduceMotion || !animate) { roastIn.value = target; paintRoast(target); }
    else {
      var t0 = null;
      var step = function (ts) {
        if (t0 == null) t0 = ts;
        var k = Math.min(1, (ts - t0) / 900), e = 1 - Math.pow(1 - k, 3);
        var v = Math.round(from + (target - from) * e);
        roastIn.value = v; paintRoast(v);
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
    if (animate) { labPanel.classList.remove("fade"); void labPanel.offsetWidth; labPanel.classList.add("fade"); }
  }
  methods.forEach(function (m, i) {
    var b = bi("button", "", m.vi, m.en);
    b.type = "button"; b.setAttribute("role", "tab");
    b.addEventListener("click", function () { showMethod(i, true); });
    b.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        var n = (i + (e.key === "ArrowRight" ? 1 : methods.length - 1)) % methods.length;
        showMethod(n, true); labTabs.children[n].focus();
      }
    });
    labTabs.appendChild(b);
  });
  showMethod(0, false);

  /* ---------------- menu ---------------- */
  var menu = C.menu || [];
  var menuTabs = $("[data-menu-tabs]"), menuGrid = $("[data-menu-grid]"), menuList = $("[data-menu-list]"), menuNote = $("[data-menu-cat-note]");
  var fmt = function (n) { return n.toLocaleString("vi-VN") + "đ"; };
  function names(it) {
    var n = el("div", "names");
    n.appendChild(el("span", "vi-name", it.vi));
    if (it.en && it.en !== it.vi) n.appendChild(el("span", "en-name", it.en));
    if (it.descVi || it.descEn) n.appendChild(bi("span", "desc", it.descVi || it.descEn, it.descEn || it.descVi));
    return n;
  }
  function priceEl(it) { return it.price ? el("span", "price", fmt(it.price)) : bi("span", "price unknown", "Hỏi quầy", "Ask at the bar"); }
  function showCategory(ci, focus) {
    $all("button", menuTabs).forEach(function (b, j) {
      b.setAttribute("aria-selected", String(j === ci)); b.tabIndex = j === ci ? 0 : -1;
      if (j === ci && focus) b.focus();
    });
    var cat = menu[ci];
    menuNote.textContent = "";
    if (cat.noteVi || cat.noteEn) menuNote.appendChild(bi("span", null, cat.noteVi || cat.noteEn, cat.noteEn || cat.noteVi));
    menuNote.hidden = !(cat.noteVi || cat.noteEn);
    menuGrid.textContent = ""; menuList.textContent = "";
    var k = 0;
    cat.items.forEach(function (it) {
      if (it.photo) {
        var li = el("li", "menu-card");
        li.style.setProperty("--d", (k++ * 0.05) + "s");
        var thumb = el("div", "thumb");
        var img = el("img"); img.src = it.photo; img.alt = it.en || it.vi; img.loading = "lazy";
        thumb.appendChild(img);
        li.appendChild(thumb);
        var body = el("div", "body");
        body.appendChild(names(it));
        body.appendChild(priceEl(it));
        li.appendChild(body);
        menuGrid.appendChild(li);
      } else {
        var row = el("li", "menu-row");
        row.style.setProperty("--d", (k++ * 0.04) + "s");
        row.appendChild(names(it));
        row.appendChild(el("span", "dots"));
        row.appendChild(priceEl(it));
        menuList.appendChild(row);
      }
    });
    menuGrid.hidden = !menuGrid.children.length;
    menuList.hidden = !menuList.children.length;
  }
  menu.forEach(function (c, i) {
    var b = bi("button", "", c.vi, c.en);
    b.type = "button"; b.setAttribute("role", "tab");
    b.addEventListener("click", function () {
      showCategory(i);
      b.scrollIntoView({ block: "nearest", inline: "center", behavior: reduceMotion ? "auto" : "smooth" });
    });
    b.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        showCategory((i + (e.key === "ArrowRight" ? 1 : menu.length - 1)) % menu.length, true);
      }
    });
    menuTabs.appendChild(b);
  });
  if (menu.length) showCategory(0);
  if (C.menuIsDraft) $("[data-draft-note]").hidden = false;
  var vat = $("[data-vat-note]");
  if (vat && (C.menuNoteVi || C.menuNoteEn)) {
    vat.appendChild(bi("span", null, C.menuNoteVi || C.menuNoteEn, C.menuNoteEn || C.menuNoteVi));
    vat.hidden = false;
  }

  /* ---------------- rotating photos ---------------- */
  // A <figure data-rotate="a.jpg, b.jpg, ..."> starts on a different photo each visit
  // and slowly cross-fades through its list while it is on screen.
  var visit = 0;
  try { visit = (parseInt(localStorage.getItem("tb-visit"), 10) || 0) + 1; localStorage.setItem("tb-visit", String(visit)); } catch (e) {}
  $all("[data-rotate]").forEach(function (fig, n) {
    var list = fig.dataset.rotate.split(",").map(function (x) { return x.trim(); }).filter(Boolean);
    var img = $("img", fig);
    if (!img || list.length < 2) return;
    var at = (visit + n) % list.length;
    img.src = list[at];
    if (reduceMotion) return;
    var top = el("img", "rot-top"); top.alt = ""; top.setAttribute("aria-hidden", "true");
    fig.appendChild(top);
    var onScreen = false, timer = null;
    function next() {
      at = (at + 1) % list.length;
      var pre = new Image();
      pre.onload = function () {
        top.src = list[at];
        top.classList.add("show");
        setTimeout(function () { img.src = list[at]; top.classList.remove("show"); }, 1300);
      };
      pre.src = list[at];
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) {
        onScreen = en[0].isIntersecting;
        clearInterval(timer);
        if (onScreen) timer = setInterval(next, 5200 + n * 900);
      }, { threshold: 0.3 }).observe(fig);
    }
  });
  // gallery: a different order on each visit
  (function () {
    var g = $("[data-gallery]");
    if (!g) return;
    var kids = $all(".g-item", g), seed = visit * 9301 + 49297;
    var rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    for (var i = kids.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var t = kids[i]; kids[i] = kids[j]; kids[j] = t; }
    kids.forEach(function (k) { g.appendChild(k); });
  })();

  /* ---------------- gallery lightbox ---------------- */
  var items = $all("[data-gallery] .g-item");
  var lb = $("[data-lightbox]"), lbImg = $("[data-lb-img]"), lbCap = $("[data-lb-caption]"), cur = 0;
  function openAt(i) {
    cur = (i + items.length) % items.length;
    var src = $("img", items[cur]);
    lbImg.src = src.src; lbImg.alt = src.alt; lbCap.textContent = src.alt;
    lbImg.style.animation = "none"; void lbImg.offsetWidth; lbImg.style.animation = "";
    if (!lb.open) lb.showModal();
  }
  items.forEach(function (b, i) { b.addEventListener("click", function () { openAt(i); }); });
  $("[data-lb-close]").addEventListener("click", function () { lb.close(); });
  $("[data-lb-prev]").addEventListener("click", function () { openAt(cur - 1); });
  $("[data-lb-next]").addEventListener("click", function () { openAt(cur + 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) lb.close(); });
  lb.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") openAt(cur + 1);
    if (e.key === "ArrowLeft") openAt(cur - 1);
  });
  var touchX = null;
  lb.addEventListener("touchstart", function (e) { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (touchX == null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) openAt(cur + (dx < 0 ? 1 : -1));
    touchX = null;
  });

  /* ---------------- booking ---------------- */
  var form = $("[data-book-form]"), status = $("[data-form-status]");
  var peopleIn = $("[name=people]", form), peopleOut = $("[data-people-out]");
  $all("[data-step]", form).forEach(function (b) {
    b.addEventListener("click", function () {
      var v = Math.min(30, Math.max(1, +peopleIn.value + +b.dataset.step));
      peopleIn.value = v; peopleOut.textContent = v;
      peopleOut.classList.remove("bump"); void peopleOut.offsetWidth; peopleOut.classList.add("bump");
    });
  });
  var endpoint = (C.bookingEndpoint || "").trim();
  var mode = endpoint ? "sheet" : "zalo";
  $all("[data-mode]").forEach(function (e) { e.hidden = e.dataset.mode !== mode; });

  var success = $("[data-book-success]");
  var dateIn = $("[name=date]", form), timeIn = $("[name=time]", form);
  var localISO = function (d) { return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
  dateIn.min = localISO(new Date());
  var maxDate = new Date(); maxDate.setDate(maxDate.getDate() + 60);
  dateIn.max = localISO(maxDate);

  function t(vi, en) { return lang === "vi" ? vi : en; }
  function setStatus(msg, isError) {
    status.textContent = msg;
    status.classList.toggle("error", !!isError);
  }
  // Is the chosen time inside opening hours (last booking 30 min before closing)?
  function checkTime() {
    if (!dateIn.value || !timeIn.value) return "";
    var day = new Date(dateIn.value + "T12:00:00").getDay();
    var h = hoursFor(day);
    var m = toMin(timeIn.value);
    if (!h) return t("Quán không mở cửa ngày này.", "The cafe is closed that day.");
    if (m < toMin(h.open) || m > toMin(h.close) - 30) {
      var last = toMin(h.close) - 30;
      var lastStr = ("0" + Math.floor(last / 60)).slice(-2) + ":" + ("0" + (last % 60)).slice(-2);
      return t("Vui lòng chọn giờ từ " + h.open + " đến " + lastStr + ".", "Please pick a time between " + h.open + " and " + lastStr + ".");
    }
    return "";
  }
  [dateIn, timeIn].forEach(function (i) { i.addEventListener("change", function () { setStatus(checkTime(), true); }); });

  function niceDate(iso) { var p = iso.split("-"); return p[2] + "/" + p[1] + "/" + p[0]; }

  function sendToZalo(d) {
    var msg =
      "Xin chào " + (C.name || "quán") + ", mình muốn đặt bàn:\n" +
      "• Tên: " + d.name + "\n" +
      "• SĐT: " + d.phone + "\n" +
      "• Ngày: " + niceDate(d.date) + " lúc " + d.time + "\n" +
      "• Số người: " + d.people +
      (d.note ? "\n• Ghi chú: " + d.note : "");
    var done = function () {
      setStatus(t("Đã chép tin nhắn đặt bàn. Hãy dán vào khung chat Zalo của quán và gửi.",
                  "Booking message copied. Paste it into the cafe's Zalo chat and send."));
      if (zaloUrl) window.open(zaloUrl, "_blank", "noopener");
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(msg).then(done, function () { setStatus(msg); });
    else setStatus(msg);
  }

  function sendToSheet(d) {
    form.classList.add("sending");
    setStatus(t("Đang gửi…", "Sending…"));
    // text/plain keeps this a "simple" request, which Google Apps Script accepts from any website
    fetch(endpoint, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(d) })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (!res.ok) throw new Error(res.error || "failed");
        setStatus("");
        $("[data-success-summary]").textContent = t(
          d.people + " người · " + niceDate(d.date) + " lúc " + d.time + " · " + d.name,
          d.people + (d.people > 1 ? " people" : " person") + " · " + niceDate(d.date) + " at " + d.time + " · " + d.name
        );
        success.hidden = false;
      })
      .catch(function () {
        setStatus(t("Chưa gửi được. Vui lòng thử lại, hoặc gọi " + C.phone + ".",
                    "Couldn't send. Please try again, or call " + C.phone + "."), true);
      })
      .then(function () { form.classList.remove("sending"); });
  }

  $("[data-book-again]").addEventListener("click", function () {
    form.reset(); peopleIn.value = 2; peopleOut.textContent = "2";
    success.hidden = true; setStatus("");
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var problem = checkTime();
    if (problem) { setStatus(problem, true); timeIn.focus(); return; }
    var f = new FormData(form);
    var d = {
      name: (f.get("name") || "").trim(),
      phone: (f.get("phone") || "").trim(),
      date: f.get("date"), time: f.get("time"),
      people: +f.get("people"),
      note: (f.get("note") || "").trim(),
      website: f.get("website") || ""
    };
    if (!/^[0-9+()\s.-]{8,20}$/.test(d.phone)) {
      setStatus(t("Số điện thoại chưa đúng.", "That phone number doesn't look right."), true);
      return;
    }
    if (mode === "sheet") sendToSheet(d); else sendToZalo(d);
  });

  /* ---------------- reviews ---------------- */
  (function () {
    var track = $("[data-reviews]");
    if (!track) return;
    var stage = $("[data-rv-stage]"), dotsBox = $("[data-rv-dots]");
    var pid = C.googlePlaceId;
    var reviewsUrl = pid ? "https://search.google.com/local/reviews?placeid=" + encodeURIComponent(pid) : directions;

    var reviews = C.reviews || [];
    var SLOTS = Math.min(3, reviews.length);
    var slides = [];
    function photoBox(src, alt) {
      var f = el("figure", "rv-photo");
      var img = el("img");
      img.src = src; img.alt = alt || ""; img.loading = "lazy";
      f.appendChild(img);
      return f;
    }

    // each visit starts further along the list, so returning guests see new reviews
    var start = 0;
    try {
      start = (parseInt(localStorage.getItem("tb-rv-start"), 10) || 0) % (reviews.length || 1);
      localStorage.setItem("tb-rv-start", String((start + SLOTS) % (reviews.length || 1)));
    } catch (e) {}
    var order = reviews.slice(start).concat(reviews.slice(0, start));

    // 3 slots on the page; the reviews take turns in them
    var slots = [];
    for (var k = 0; k < SLOTS; k++) {
      var a = el("article", "rv" + (k % 2 ? " flip" : ""));
      a.appendChild(photoBox("", ""));
      var card = el("div", "rv-card");
      card.appendChild(el("div", "rv-body"));
      var timer = el("span", "rv-timer");
      card.appendChild(timer);
      a.appendChild(card);
      stage.appendChild(a);
      slides.push(a);
      var pool = order.filter(function (_, i) { return i % SLOTS === k; });
      var slot = { a: a, img: a.querySelector("img"), body: card.querySelector(".rv-body"), timer: timer, pool: pool, at: 0 };
      if (pool.length < 2) timer.hidden = true;
      fill(slot);
      slots.push(slot);
    }

    function fill(slot) {
      var r = slot.pool[slot.at];
      var len = (r.text || r.textEn || "").length;
      slot.a.classList.toggle("long", len > 380);
      slot.a.classList.toggle("mid", len > 240 && len <= 380);
      slot.img.src = r.photo || "images/storefront.jpg";
      var body = slot.body;
      body.textContent = "";
      var n = Math.max(0, Math.min(5, r.stars || 5));
      var st = el("p", "rv-stars", "★★★★★".slice(0, n));
      st.setAttribute("aria-label", n + " / 5");
      body.appendChild(st);
      body.appendChild((r.textVi || r.textEn) ? bi("blockquote", "rv-text", r.textVi || r.text || r.textEn, r.textEn || r.text || r.textVi) : el("blockquote", "rv-text", r.text || ""));
      var who = el("div", "rv-who");
      who.appendChild(el("span", "rv-avatar", r.name ? r.name.trim().charAt(0).toUpperCase() : "G"));
      var nm = el("div");
      if (r.name) nm.appendChild(el("div", "rv-name", r.name));
      else nm.appendChild(bi("div", "rv-name", "Khách của quán", "A guest"));
      nm.appendChild(bi("div", "rv-src", "Đánh giá trên Google" + (r.when ? " · " + r.when : ""), "Review on Google" + (r.when ? " · " + r.when : "")));
      who.appendChild(nm);
      body.appendChild(who);
    }

    // when a slot's timer bar fills up, fade to its next review
    slots.forEach(function (slot) {
      slot.timer.addEventListener("animationend", function () {
        slot.a.classList.add("swap");
        setTimeout(function () {
          slot.at = (slot.at + 1) % slot.pool.length;
          fill(slot);
          slot.a.classList.remove("swap");
          // restart the bar
          slot.a.classList.remove("run"); void slot.timer.offsetWidth;
          if (slot.a.classList.contains("on")) slot.a.classList.add("run");
        }, 450);
      });
    });

    // last slide: write a review
    var cta = el("article", "rv rv-cta" + (SLOTS % 2 ? " flip" : ""));
    cta.appendChild(photoBox("images/balcony-view.jpg", ""));
    var cc = el("div", "rv-card");
    cc.appendChild(bi("h3", null, "Bạn đã ghé quán?", "Been to the cafe?"));
    cc.appendChild(bi("p", null, "Đọc thêm đánh giá, hoặc kể cho mọi người nghe về ly cà phê của bạn.", "Read more reviews, or tell others about your coffee."));
    var btn = el("a", "btn btn-accent magnetic");
    btn.href = reviewsUrl; btn.target = "_blank"; btn.rel = "noopener";
    btn.appendChild(el("span", null, "★"));
    btn.appendChild(bi("span", null, "Đánh giá trên Google", "Google reviews"));
    cc.appendChild(btn);
    cta.appendChild(cc);
    stage.appendChild(cta);
    slides.push(cta);

    if (reduceMotion || slides.length < 2) return;   // keep the plain stacked list

    track.classList.add("scrolly");
    track.style.setProperty("--n", slides.length);
    stage.appendChild(dotsBox);
    var dots = slides.map(function () { var d = el("i"); dotsBox.appendChild(d); return d; });
    var parts = slides.map(function (s) { return { s: s, p: s.querySelector(".rv-photo"), c: s.querySelector(".rv-card"), img: s.querySelector("img") }; });

    var queued = false;
    function render() {
      queued = false;
      var r = track.getBoundingClientRect();
      var span = r.height - innerHeight;
      var prog = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
      var pos = prog * (slides.length - 1);           // 0 .. n-1
      var cur = Math.round(pos);
      parts.forEach(function (o, i) {
        var d = pos - i;                              // <0 coming, >0 leaving
        var ad = Math.abs(d);
        // hold fully visible near the centre, fade over the rest
        var vis = 1 - Math.min(1, Math.max(0, (ad - 0.15) / 0.55));
        var e = vis * vis * (3 - 2 * vis);            // smoothstep
        var dir = d > 0 ? -1 : 1;
        var off = (1 - e);
        o.s.style.opacity = e.toFixed(3);
        var was = o.s.classList.contains("on");
        o.s.classList.toggle("on", i === cur);
        if (was !== (i === cur)) o.s.classList.toggle("run", i === cur);
        o.p.style.transform = "translateY(" + (dir * off * 70).toFixed(1) + "px) scale(" + (1 - off * 0.06).toFixed(3) + ")";
        o.c.style.transform = "translateY(" + (dir * off * 140).toFixed(1) + "px)";
        o.p.style.filter = o.c.style.filter = off > 0.01 ? "blur(" + (off * 6).toFixed(1) + "px)" : "";
        o.img.style.transform = "scale(" + (1.06 + Math.max(-0.05, Math.min(0.05, d * 0.06))).toFixed(3) + ")";
      });
      dots.forEach(function (dt, i) { dt.classList.toggle("on", i === cur); });
    }
    function queue() { if (!queued) { queued = true; requestAnimationFrame(render); } }
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    render();
  })();

  /* ---------------- scroll effects ---------------- */
  var nav = $("[data-nav]"), progress = $(".scroll-progress"), heroMedia = $("[data-parallax]");
  var ticking = false;
  function onScroll() {
    var y = window.scrollY;
    nav.classList.toggle("scrolled", y > 40);
    var max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = "scaleX(" + (max > 0 ? y / max : 0) + ")";
    if (!reduceMotion && y < innerHeight * 1.2) heroMedia.style.transform = "translateY(" + (y * 0.3) + "px)";
    ticking = false;
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  // reveal elements as they come into view (stagger siblings)
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    $all(".reveal").forEach(function (r) {
      var sibs = $all(":scope > .reveal", r.parentElement);
      var idx = sibs.indexOf(r);
      if (!r.style.getPropertyValue("--d") && idx > 0) r.style.setProperty("--d", Math.min(idx * 0.07, 0.5) + "s");
      io.observe(r);
    });
  } else {
    $all(".reveal").forEach(function (r) { r.classList.add("in"); });
  }

  // highlight the nav link of the section on screen
  var links = $all(".nav-links a");
  if ("IntersectionObserver" in window) {
    var sio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $all("main section[id]").forEach(function (s) { sio.observe(s); });
  }

  /* ---------------- pointer effects (desktop only) ---------------- */
  if (!reduceMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    $all(".tilt").forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = "perspective(700px) rotateX(" + (-y * 8) + "deg) rotateY(" + (x * 8) + "deg) translateY(-4px)";
      });
      card.addEventListener("mouseleave", function () { card.style.transform = ""; });
    });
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
