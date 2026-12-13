/* الصفحة تفتح من فوق، واللينك اللي فيه #قسم يوقف على القسم الصح.
   - من غير hash: منع المتصفح من استرجاع آخر موضع تمرير، والرجوع لأول الصفحة.
   - مع hash: الأقسام في الموقع بتتبني بالجافاسكريبت بعد التحميل، فالقفزة الطبيعية بتحصل
     والقسم لسه فاضي وارتفاعه صفر، وبعد ما المحتوى يكبر القسم بيتزح لتحت. هنا بنعيد القفزة
     بعد ما الصفحة تستقر، وبعد قفل شاشة الدخول كمان.
   ملف مشترك بيركب في كل صفحات الموقع. */
(function () {
  "use strict";
  try { if ("scrollRestoration" in history) history.scrollRestoration = "manual"; } catch (e) {}

  var moved = false, scrolled = false;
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
      var de = getComputedStyle(document.documentElement), b = getComputedStyle(document.body);
      return de.overflowY === "hidden" || b.overflowY === "hidden";
    } catch (e) { return false; }
  }
  function goTop() { if (!moved && window.pageYOffset > 0) { try { window.scrollTo(0, 0); } catch (e) {} } }

  var done = false, tries = 0;
  function jumpOnce() {
    if (done || scrolled) return true;
    var el = target();
    if (!el) return false;   /* القسم لسه ما اترسمش، نجرب تاني بعد شوية */
    if (locked()) return false;
    var r = el.getBoundingClientRect();
    if (Math.abs(r.top) < 6) { done = true; return true; }
    try { el.scrollIntoView({ block: "start" }); } catch (e) { try { el.scrollIntoView(); } catch (e2) {} }
    /* ما نعتبرهاش خلصت غير لما القسم يوصل فعلًا: الصفحة بتكبر بالتدريج، وأول محاولة
       ممكن تقع والصفحة لسه قصيرة فتتنفذ على الفاضي. */
    var r2 = el.getBoundingClientRect();
    if (Math.abs(r2.top) < 40) { done = true; return true; }
    return false;
  }
  function tick() {
    if (!hashId()) { goTop(); return; }
    if (jumpOnce()) return;
    if (tries++ < 90) setTimeout(tick, 150);
  }

  if (window.pageYOffset > 0 && !hashId()) goTop();
  document.addEventListener("DOMContentLoaded", function () { setTimeout(tick, 120); setTimeout(tick, 420); });
  window.addEventListener("load", function () { setTimeout(tick, 100); setTimeout(tick, 500); setTimeout(tick, 1200); });
  window.addEventListener("hashchange", function () { scrolled = false; done = false; tries = 0; setTimeout(tick, 80); });
  window.addEventListener("pageshow", function (e) { if (e && e.persisted) { done = false; tries = 0; tick(); } });
})();
