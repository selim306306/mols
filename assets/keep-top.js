/* الصفحة تفتح من فوق، واللينك اللي فيه #قسم يوقف على القسم الصح.
   - من غير hash: منع المتصفح من استرجاع آخر موضع تمرير، والرجوع لأول الصفحة.
   - مع hash: الأقسام بتتبني بالجافاسكريبت بعد التحميل، فالقفزة الطبيعية بتحصل والقسم لسه
     فاضي وارتفاعه صفر، وبعد ما المحتوى يكبر القسم بيتزح لتحت. هنا بنعيد القفزة بعد ما
     الصفحة تستقر وبعد قفل شاشة الدخول، وبنقيس النتيجة بعد مهلة (التمرير الناعم مش فوري).
   ملف مشترك بيركب في كل صفحات الموقع. */
(function () {
  "use strict";
  try { if ("scrollRestoration" in history) history.scrollRestoration = "manual"; } catch (e) {}

  var moved = false, scrolled = false, done = false, pending = false, tries = 0;

  ["wheel", "touchstart", "keydown", "pointerdown"].forEach(function (ev) {
    window.addEventListener(ev, function () { moved = true; }, { passive: true, once: true });
  });
  ["wheel", "touchmove", "keydown"].forEach(function (ev) {
    window.addEventListener(ev, function () { scrolled = true; }, { passive: true, once: true });
  });

  function hashId() {
    var h = location.hash;
    if (!h || h.length < 2) return "";
    var id = h.slice(1);
    try { id = decodeURIComponent(id); } catch (e) {}
    return id;
  }
  function target() {
    var id = hashId();
    if (!id) return null;
    var el = document.getElementById(id);
    if (el) return el;
    try { return document.querySelector('a[name="' + id.replace(/["\\]/g, "") + '"]'); } catch (e) { return null; }
  }
  function locked() {
    try {
      if (document.documentElement.classList.contains("wl-open")) return true;
      return getComputedStyle(document.documentElement).overflowY === "hidden" ||
             getComputedStyle(document.body).overflowY === "hidden";
    } catch (e) { return false; }
  }
  function goTop() { if (!moved && window.pageYOffset > 0) { try { window.scrollTo(0, 0); } catch (e) {} } }

  function jumpOnce() {
    if (done || scrolled) return true;
    var el = target();
    if (!el) return false;            /* القسم لسه ما اترسمش */
    if (locked()) return false;       /* شاشة الدخول لسه مفتوحة */
    if (pending) return false;
    var r = el.getBoundingClientRect();
    if (Math.abs(r.top) < 60) { done = true; return true; }

    pending = true;
    var de = document.documentElement, bd = document.body;
    var p1 = de.style.scrollBehavior, p2 = bd.style.scrollBehavior;
    de.style.scrollBehavior = "auto"; bd.style.scrollBehavior = "auto";
    var y = Math.max(0, Math.round(r.top + (window.pageYOffset || 0) - 6));
    try { window.scrollTo({ top: y, behavior: "auto" }); } catch (e) { try { window.scrollTo(0, y); } catch (e2) {} }
    setTimeout(function () {
      de.style.scrollBehavior = p1; bd.style.scrollBehavior = p2;
      pending = false;
      var r2 = el.getBoundingClientRect();
      if (Math.abs(r2.top) < 60) done = true;
    }, 450);
    return false;
  }

  function tick() {
    if (!hashId()) { goTop(); return; }
    if (jumpOnce()) return;
    if (tries++ < 120) setTimeout(tick, 150);
  }

  if (window.pageYOffset > 0 && !hashId()) goTop();
  document.addEventListener("DOMContentLoaded", function () { setTimeout(tick, 100); setTimeout(tick, 400); });
  window.addEventListener("load", function () { setTimeout(tick, 100); setTimeout(tick, 500); setTimeout(tick, 1200); });
  window.addEventListener("hashchange", function () { scrolled = false; done = false; pending = false; tries = 0; setTimeout(tick, 80); });
  window.addEventListener("pageshow", function (e) { if (e && e.persisted) { done = false; pending = false; tries = 0; tick(); } });
})();

/* شاشة عرض الشهادة (اللايت‑بوكس): الصفحة اللي وراها بتقفل تمامًا وهي مفتوحة،
   وسحب الصورة بالإيد مابيحرّكش الصفحة (نفس طريقة شاشة الدخول wl-open).
   الملف مشترك وبيتحمّل في كل الصفحات، والكود ده بيشتغل بس في الصفحة اللي فيها #cert-lb. */
(function () {
  "use strict";
  var lb = document.getElementById("cert-lb");
  if (!lb) return;

  if (!document.getElementById("cert-lb-lock")) {
    var st = document.createElement("style");
    st.id = "cert-lb-lock";
    st.textContent =
      "html.cert-lb-open,html.cert-lb-open body{overflow:hidden !important}" +
      ".cert-lb{overscroll-behavior:contain;touch-action:pinch-zoom}" +
      ".cert-lb img{-webkit-user-drag:none;-webkit-touch-callout:none;user-select:none}";
    (document.head || document.documentElement).appendChild(st);
  }

  var locked = false, y = 0;

  function lock() {
    if (locked) return;
    locked = true;
    y = window.pageYOffset || document.documentElement.scrollTop || 0;
    document.documentElement.classList.add("cert-lb-open");
  }

  function unlock() {
    if (!locked) return;
    locked = false;
    document.documentElement.classList.remove("cert-lb-open");
    var de = document.documentElement, bd = document.body;
    var p1 = de.style.scrollBehavior, p2 = bd.style.scrollBehavior;
    de.style.scrollBehavior = "auto";
    bd.style.scrollBehavior = "auto";
    try { window.scrollTo(0, y); } catch (e) {}
    setTimeout(function () { de.style.scrollBehavior = p1; bd.style.scrollBehavior = p2; }, 60);
  }

  function sync() { if (lb.hasAttribute("hidden")) { unlock(); } else { lock(); } }

  /* السحب بالإيد جوه الصورة مش «ضغطة» على الخلفية: لو الإيد اتحركت أكتر من ١٢ بكسل
     الضغطة اللي بتيجي بعدها مابتقفلش الشاشة، عشان الصورة ماتقفلش غلط وقت السحب. */
  var sx = 0, sy = 0, dragged = false;
  function mark(x, y, start) {
    if (start) { sx = x; sy = y; dragged = false; return; }
    if (Math.abs(x - sx) > 12 || Math.abs(y - sy) > 12) dragged = true;
  }
  lb.addEventListener("touchstart", function (e) {
    var t = e.touches && e.touches[0]; if (t) mark(t.clientX, t.clientY, true);
  }, { capture: true, passive: true });
  lb.addEventListener("touchmove", function (e) {
    var t = e.touches && e.touches[0]; if (t) mark(t.clientX, t.clientY, false);
  }, { capture: true, passive: true });
  lb.addEventListener("pointerdown", function (e) { mark(e.clientX, e.clientY, true); }, true);
  lb.addEventListener("pointermove", function (e) { mark(e.clientX, e.clientY, false); }, true);
  lb.addEventListener("click", function (e) {
    if (dragged && e.target === lb) { e.stopPropagation(); e.preventDefault(); }
    dragged = false;
  }, true);

  try {
    new MutationObserver(sync).observe(lb, { attributes: true, attributeFilter: ["hidden"] });
  } catch (e) {}
  /* احتياطي لو المتصفح مافيهوش MutationObserver */
  document.addEventListener("click", function () { setTimeout(sync, 0); }, true);
  window.addEventListener("pageshow", function () { setTimeout(sync, 0); });
  sync();
})();
