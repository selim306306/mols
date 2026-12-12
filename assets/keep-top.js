/* الصفحة تفتح من فوق: منع المتصفح من استرجاع آخر موضع تمرير عند إعادة التحميل أو الرجوع،
   إلا لو اللينك فيه #قسم معيّن (ساعتها القسم هو المقصود).
   ملف مشترك بيتركب في كل صفحات الموقع. */
(function () {
  "use strict";
  try { if ("scrollRestoration" in history) history.scrollRestoration = "manual"; } catch (e) {}
  if (location.hash && location.hash.length > 1) return;
  var moved = false;
  ["wheel", "touchstart", "keydown", "pointerdown"].forEach(function (ev) {
    window.addEventListener(ev, function () { moved = true; }, { passive: true, once: true });
  });
  function top() { if (!moved && window.pageYOffset > 0) { try { window.scrollTo(0, 0); } catch (e) {} } }
  if (window.pageYOffset > 0) top();
  document.addEventListener("DOMContentLoaded", function () { top(); setTimeout(top, 60); setTimeout(top, 220); });
  window.addEventListener("load", function () { top(); setTimeout(top, 150); setTimeout(top, 500); });
  window.addEventListener("pageshow", function (e) { if (e && e.persisted) top(); });
})();
