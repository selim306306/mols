/* Phase 2 helpers: hide zero counters, collapse empty "soon" grids, activity filters, active chip indicator. No dependencies. */
(function () {
  'use strict';
  function $$(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  var dt = document.getElementById('tb-date') || document.querySelector('.tb-date');
  if (dt && !/\d/.test(dt.textContent)) { try { var tn = dt.lastChild; var t = new Date().toLocaleDateString('ar-EG-u-nu-latn', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); if (tn && tn.nodeType === 3) tn.textContent = ' ' + t; else dt.appendChild(document.createTextNode(' ' + t)); } catch (e) {} }
  // 1) counters: never show a zero
  function syncStats() {
    var wrap = document.getElementById('strip-stats'); if (!wrap) return;
    var any = 0;
    $$('.ss', wrap).forEach(function (n) {
      var b = n.querySelector('.lv, .stat-num'); var v = b ? parseInt(String(b.textContent).replace(/[^\d]/g, ''), 10) || 0 : 0;
      if (n.hidden !== !(v > 0)) n.hidden = !(v > 0); if (v > 0) any++;
    });
    var sw = document.querySelector('.strip-wrap'); if (sw && sw.hidden !== !any) sw.hidden = !any;
  }
  if (document.getElementById('strip-stats')) {
    syncStats();
    try { new MutationObserver(syncStats).observe(document.getElementById('strip-stats'), { subtree: true, childList: true, characterData: true, attributes: false }); } catch (e) {}
    setTimeout(syncStats, 1500); setTimeout(syncStats, 4000);
  }
  // 2) activities: collapse grids where everything is "coming soon"
  $$('.col-blk').forEach(function (blk) {
    var g = blk.querySelector('.col-grid'); if (!g) return;
    var sq = $$('.col-sq', g); if (!sq.length) return;
    var soon = sq.filter(function (x) { return x.classList.contains('col-soon'); });
    blk.setAttribute('data-ready', soon.length === sq.length ? '0' : '1');
    if (soon.length === sq.length) {
      var h = blk.querySelector('.col-h'); var p = document.createElement('p');
      p.className = 'col-soonline'; p.textContent = 'قريبًا: ' + sq.length + ' صفحة قيد الإعداد.';
      g.hidden = true; g.parentNode.insertBefore(p, g.nextSibling);
    }
  });
  // 3) filter bar (search by text, section, status)
  var host = document.querySelector('#coloring .col-panel, #coloring');
  var blks = $$('#coloring .col-blk');
  if (host && blks.length) {
    var first = document.querySelector('#coloring .col-chips'); var bar = document.createElement('div'); bar.className = 'col-filter';
    var opts = '<option value="">كل الأقسام</option>' + blks.map(function (b) { var h = b.querySelector('.col-h'); return '<option value="' + b.id + '">' + (h ? h.firstChild.textContent.trim() : b.id) + '</option>'; }).join('');
    bar.innerHTML = '<input type="search" id="cf-q" placeholder="ابحث في الأنشطة" aria-label="بحث في الأنشطة"><select id="cf-sec" aria-label="القسم">' + opts + '</select><select id="cf-st" aria-label="الحالة"><option value="">الكل</option><option value="ready">جاهز للتحميل</option><option value="soon">قريبًا</option></select>';
    (first && first.parentNode ? first.parentNode : host).insertBefore(bar, first || host.firstChild);
    var empty = document.createElement('p'); empty.className = 'col-empty'; empty.hidden = true; empty.textContent = 'لا توجد أنشطة بهذه المواصفات الآن.';
    bar.parentNode.insertBefore(empty, bar.nextSibling);
    var apply = function () {
      var q = bar.querySelector('#cf-q').value.trim().toLowerCase(), sec = bar.querySelector('#cf-sec').value, st = bar.querySelector('#cf-st').value, shown = 0;
      blks.forEach(function (b) {
        var ready = b.getAttribute('data-ready') === '1';
        var text = (b.textContent || '').toLowerCase();
        var ok = (!sec || b.id === sec) && (!st || (st === 'ready') === ready) && (!q || text.indexOf(q) >= 0);
        b.hidden = !ok; if (ok) shown++;
      });
      empty.hidden = shown > 0;
    };
    ['input', 'change'].forEach(function (e) { bar.addEventListener(e, apply); });
  }
  // 4) chips: active indicator follows scroll
  var chips = $$('.col-chip'); if (chips.length && 'IntersectionObserver' in window) {
    var map = {}; chips.forEach(function (c) { var id = (c.getAttribute('href') || '').slice(1); if (id) map[id] = c; });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting && map[en.target.id]) { chips.forEach(function (c) { c.classList.remove('is-active'); c.removeAttribute('aria-current'); }); map[en.target.id].classList.add('is-active'); map[en.target.id].setAttribute('aria-current', 'true'); map[en.target.id].scrollIntoView({ block: 'nearest', inline: 'center' }); } });
    }, { rootMargin: '-20% 0px -65% 0px' });
    Object.keys(map).forEach(function (id) { var t = document.getElementById(id); if (t) io.observe(t); });
  }
})();
