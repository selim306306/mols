/* ===== Library Portal — app.js (shared; reads site/school.config.js) ===== */
(function () {
  'use strict';

  var DATA_URL = 'data/portal-data.json?v=' + Date.now();
  var state = { data: null, books: [], topic: '', query: '', showcaseIdx: 0, showcaseTimer: null, demo: '' };

  var GRADIENTS = [
    'linear-gradient(150deg,#1f3a5f,#12a594)',
    'linear-gradient(150deg,#4c1d95,#7c3aed)',
    'linear-gradient(150deg,#7c2d12,#f5842a)',
    'linear-gradient(150deg,#134e4a,#12a594)',
    'linear-gradient(150deg,#831843,#db2777)',
    'linear-gradient(150deg,#1e3a8a,#0891b2)',
    'linear-gradient(150deg,#3f3f06,#c9a227)'
  ];

  /* book colour code: computed from the first 3 digits of the class number
     (فهرس المكتبة: 000 أبيض، 100 أصفر، 200 أخضر، 300 برتقالي، 400 أزرق،
      500 أحمر غامق، 600 أحمر فاتح، 700 أسود، 800 رمادي، 900 بنفسجي) */
  var BOOK_COLORS = [
    { k: 0,   hex: '#ffffff', key: 'col_000' },
    { k: 100, hex: '#f2c200', key: 'col_100' },
    { k: 200, hex: '#1f9d55', key: 'col_200' },
    { k: 300, hex: '#ef7c1a', key: 'col_300' },
    { k: 400, hex: '#1d5fbf', key: 'col_400' },
    { k: 500, hex: '#a11212', key: 'col_500' },
    { k: 600, hex: '#e0453f', key: 'col_600' },
    { k: 700, hex: '#1b1b1b', key: 'col_700' },
    { k: 800, hex: '#7b8794', key: 'col_800' },
    { k: 900, hex: '#7b3fbf', key: 'col_900' }
  ];
  /* colour of a book = function of its class number, never a stored value,
     so any new book gets its own colour without touching the code */
  function bookColor(classNo) {
    var digits = String(classNo == null ? '' : classNo).replace(/[^0-9]/g, '');
    if (digits.length < 3) return null;
    var n = parseInt(digits.slice(0, 3), 10);
    if (isNaN(n)) return null;
    var bucket = Math.floor(n / 100) * 100;
    for (var i = 0; i < BOOK_COLORS.length; i++) {
      if (BOOK_COLORS[i].k === bucket) return BOOK_COLORS[i];
    }
    return null;
  }
  var TOPIC_KEYS = { 'الأدب والقصص': 'tp_adab_qisas' };
  function topicLabel(t) {
    var k = TOPIC_KEYS[t];
    return k ? cnT(k, t) : t;
  }

  function $(s) { return document.querySelector(s); }
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------- load ---------- */
  fetch(DATA_URL).then(function (r) { return r.json(); }).then(function (data) {
    state.data = data;
    state.books = Array.isArray(data.books) ? data.books : [];
    applyPublishedConfig(data);
    renderIdentity(data);
    renderStats(data);
    renderShowcase();
    renderTopics();
    renderCatalog();
    renderHonor(data);
    renderAbout(data);
    buildDatalist();
    renderHome(data);
    loadDemoCatalog();
  }).catch(function () {
    $('#catalog-empty').hidden = false;
  });

  /* ---------- identity ---------- */

  /* ---------- Live site stats (visitor counter + usage, via Worker KV) ---------- */
  var CFG = (window.SITE && window.SITE.config) || {};
  var SKEY = function (n) { return window.SITE ? window.SITE.key(n) : 'site_' + n; };
  var STATS_URL = 'https://fehras-ai.selim30630.workers.dev';
  var IS_ADMIN_DEVICE = false;
  try { IS_ADMIN_DEVICE = !!localStorage.getItem(SKEY('admin_hash')); } catch (e0) {}
  function statsPost(payload, cb) {
    try {
      fetch(STATS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.assign({ mode: 'mols-stats' }, CFG.workerSite ? { site: CFG.workerSite } : {}, payload)),
        keepalive: true
      }).then(function (r) { return r.json(); }).then(function (j) { if (cb) cb(j); }).catch(function () {});
    } catch (e1) {}
  }
  function renderLiveStats(s) {
    if (!s || typeof s.total !== 'number') return;
    var map = { 'st-total': s.total, 'st-today': s.today, 'st-reserve': s.reserve, 'st-ai': s.ai };
    Object.keys(map).forEach(function (id) {
      var n = document.getElementById(id);
      if (n) countUp(n, map[id] || 0);
    });
  }
  function statsEvent(t, extra) {
    if (IS_ADMIN_DEVICE) return;
    if (t.indexOf('sec:') === 0) {
      try {
        if (sessionStorage.getItem(SKEY(t))) return;
        sessionStorage.setItem(SKEY(t), '1');
      } catch (e2) {}
    }
    statsPost(Object.assign({ op: 'event', t: t }, extra || {}), function () {
      if (t === 'reserve' || t === 'ai') statsPost({ op: 'read' }, renderLiveStats);
    });
  }
  (function initLiveStats() {
    if (IS_ADMIN_DEVICE) { statsPost({ op: 'read' }, renderLiveStats); return; }
    var nu = 0;
    try {
      if (!localStorage.getItem(SKEY('vid'))) {
        localStorage.setItem(SKEY('vid'), 'v' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8));
        nu = 1;
      }
    } catch (e3) {}
    statsPost({ op: 'visit', nu: nu }, renderLiveStats);
  })();
  /* section-open tracking (once per session per section) */
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a) return;
    var sec = a.getAttribute('href').slice(1);
    if (/^(catalog|reserve|ai|about|honor)$/.test(sec)) statsEvent('sec:' + sec);
  });

  function renderIdentity(d) {
    var school = (d.school && d.school.name) || (CFG.school && CFG.school.name) || '';
    var shortName = (d.school && d.school.shortName) || (CFG.school && CFG.school.shortName) || '';
    ['brand-school', 'hero-school'].forEach(function (id) { var n = document.getElementById(id); if (n) n.textContent = 'مكتبة ' + school; });
    document.title = shortName + ' | مكتبة ' + school;
    var gov = (d.school && d.school.governorate) || (CFG.school && CFG.school.governorate) || '';
    var edu = (d.school && d.school.educationalAdmin) || (CFG.school && CFG.school.administration) || '';
    var govTxt = gov ? 'محافظة ' + gov : '';
    var bs = $('#brand-short');
    if (bs) {
      var sub = [govTxt, edu].filter(Boolean).join(' - ');
      bs.textContent = sub || (shortName + ' Library Portal');
    }
    var bgv = document.getElementById('brand-gov'); if (bgv) bgv.textContent = govTxt;
    var bad = document.getElementById('brand-admin'); if (bad) bad.textContent = edu;
    var fs = $('#footer-school'); if (fs) fs.textContent = school;
    var ao = $('#about-official'); if (ao) ao.hidden = true;
    var days = (d.school && d.school.libraryDays) || '';
    if (days) {
      var many = days.split(' و').length > 2;
      $('#hero-days').textContent = 'أمين المكتبة موجود ' + (many ? 'أيام ' : 'يومي ') + days + ' — تُجهَّز الكتب المحجوزة للاستلام في ' + (many ? 'هذه الأيام' : 'هذين اليومين');
      $('#reserve-days-note').textContent = (many ? 'أيام ' : 'يومي ') + days;
      var dl = days.split(' و').map(function (x) { return x.trim(); }).filter(Boolean);
      var r2 = document.getElementById('svc-day2');
      var d1 = document.querySelector('#svc-list .svc-day');
      if (d1 && dl[0]) d1.textContent = dl[0];
      if (r2) {
        if (dl.length < 2) { r2.remove(); }
        else {
          r2.querySelector('.svc-day').textContent = dl[1];
          for (var di = dl.length - 1; di >= 2; di--) {
            var c = r2.cloneNode(true); c.removeAttribute('id');
            c.querySelector('.svc-day').textContent = dl[di];
            r2.parentNode.insertBefore(c, r2.nextSibling);
          }
          if (many) r2.querySelector('p').textContent = 'تُجهَّز الكتب المحجوزة للاستلام في هذا اليوم أيضًا.';
        }
      }
    }
  }

  /* ---------- stats ---------- */
  function renderStats(d) {
    var s = d.stats || {};
    document.querySelectorAll('.stat-num').forEach(function (n) {
      var key = n.getAttribute('data-stat');
      var target = parseInt(s[key], 10) || 0;
      countUp(n, target);
    });
  }
  function countUp(node, target) {
    if (target <= 0) { node.textContent = '0'; return; }
    var start = null, dur = 1400;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      node.textContent = Math.round(target * eased).toLocaleString('en-US');
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* translate a UI label from the site dictionary (runtime-rendered strings) */
  function cnT(key, fallback) {
    try {
      var l = (window.sessionStorage && sessionStorage.getItem('mols.lang')) || 'ar';
      var d = window.molsI18n && window.molsI18n.dict && window.molsI18n.dict[l];
      return (d && d[key]) || fallback;
    } catch (e) { return fallback; }
  }

  /* ---------- showcase: compact tabs + one card ---------- */
  function renderShowcase() {
    var wrap = $('#showcase'), section = $('#showcase-section');
    if (!wrap || !section) return;
    if (state.showcaseTimer) { clearInterval(state.showcaseTimer); state.showcaseTimer = null; }
    var books = state.books.slice();
    if (!books.length) { section.hidden = true; return; }
    section.hidden = false;

    var withCover = books.filter(function (b) { return b.cover; });
    var pool = withCover.length >= 6 ? withCover : books;

    var tabs = [];
    pool.forEach(function (b) {
      var t = (b.topic || '').trim();
      if (t && tabs.indexOf(t) < 0) tabs.push(t);
    });
    tabs = tabs.slice(0, 7);

    var curTab = '', idx = 0, manual = false;

    function items() {
      if (!curTab) return pool;
      return pool.filter(function (b) { return (b.topic || '').trim() === curTab; });
    }

    wrap.className = 'showcase-v2';
    wrap.innerHTML = '';

    var tabBar = el('div', 'sc-tabs');
    tabBar.setAttribute('role', 'tablist');
    var stage = el('div', 'sc-stage');
    var chev = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">';
    var prev = el('button', 'sc-nav sc-prev', chev + '<polyline points="15 18 9 12 15 6"/></svg>');
    var next = el('button', 'sc-nav sc-next', chev + '<polyline points="9 18 15 12 9 6"/></svg>');
    prev.type = 'button'; next.type = 'button';
    prev.setAttribute('aria-label', 'السابق');
    next.setAttribute('aria-label', 'التالي');
    var card = el('div', 'sc-card');
    var foot = el('div', 'sc-foot');
    var dots = el('div', 'sc-dots');
    var counter = el('span', 'sc-count');
    foot.appendChild(dots);
    foot.appendChild(counter);
    stage.appendChild(prev);
    stage.appendChild(card);
    stage.appendChild(next);
    wrap.appendChild(tabBar);
    wrap.appendChild(stage);
    wrap.appendChild(foot);

    function drawTabs() {
      tabBar.innerHTML = '';
      var all = el('button', 'sc-tab' + (curTab ? '' : ' on'), 'الكل');
      all.type = 'button';
      all.addEventListener('click', function () { pick(''); });
      tabBar.appendChild(all);
      tabs.forEach(function (t) {
        var b = el('button', 'sc-tab' + (curTab === t ? ' on' : ''), esc(topicLabel(t)));
        b.type = 'button';
        b.addEventListener('click', function () { pick(t); });
        tabBar.appendChild(b);
      });
    }

    function pick(t) {
      if (t === curTab) return;
      curTab = t; idx = 0; manual = true;
      stopAuto();
      drawTabs();
      draw();
    }

    function draw() {
      var list = items();
      if (!list.length) { card.hidden = true; foot.hidden = true; return; }
      card.hidden = false; foot.hidden = false;
      if (idx >= list.length) idx = 0;
      var b = list[idx];
      card.innerHTML = '';
      var cover = el('div', 'sc-cover');
      if (b.cover) {
        cover.style.backgroundImage = 'url("' + b.cover + '")';
      } else {
        cover.style.background = GRADIENTS[idx % GRADIENTS.length];
        cover.appendChild(el('span', 'sc-cover-mark', '&#128214;'));
      }
      var body = el('div', 'sc-body');
      if (b.topic) body.appendChild(el('span', 'sc-tag', esc(topicLabel(b.topic))));
      body.appendChild(el('div', 'sc-title', esc(b.title)));
      if (b.author) {
        var au = el('div', 'sc-author');
        au.appendChild(el('span', 'sc-by', cnT('cn_by_prefix', 'تأليف: ')));
        au.appendChild(el('bdi', null, esc(b.author)));
        body.appendChild(au);
      }
      var a = el('a', 'sc-cta', 'احجز الآن');
      a.href = '#reserve';
      a.addEventListener('click', function () { prefillReserve(b.title); });
      body.appendChild(a);
      card.appendChild(cover);
      card.appendChild(body);

      dots.innerHTML = '';
      if (list.length <= 9) {
        list.forEach(function (_, k) {
          var d = el('button', k === idx ? 'on' : '');
          d.type = 'button';
          d.setAttribute('aria-label', 'كتاب ' + (k + 1));
          d.addEventListener('click', function () { manual = true; idx = k; stopAuto(); draw(); });
          dots.appendChild(d);
        });
      }
      counter.textContent = (idx + 1) + ' / ' + list.length;
      state.showcaseIdx = idx;
    }

    function startAuto() {
      stopAuto();
      if (items().length < 2) return;
      state.showcaseTimer = setInterval(function () {
        var n = items().length;
        if (n < 2) return;
        idx = (idx + 1) % n;
        draw();
      }, 7000);
    }
    function stopAuto() { clearInterval(state.showcaseTimer); state.showcaseTimer = null; }

    function step(d) {
      var n = items().length;
      if (!n) return;
      manual = true;
      stopAuto();
      idx = (idx + d + n) % n;
      draw();
    }
    prev.addEventListener('click', function () { step(-1); });
    next.addEventListener('click', function () { step(1); });
    wrap.addEventListener('mouseenter', stopAuto);
    wrap.addEventListener('mouseleave', function () { if (!manual) startAuto(); });

    drawTabs();
    draw();
    startAuto();
  }

  /* ---------- catalog ---------- */
  function bookTopics() {
    var t = {};
    state.books.forEach(function (b) { if (b.topic) t[b.topic] = 1; });
    return Object.keys(t);
  }
  function renderTopics() {
    var box = $('#topic-chips');
    box.innerHTML = '';
    var all = el('button', 'chip on', 'الكل');
    all.addEventListener('click', function () { setTopic('', all); });
    box.appendChild(all);
    bookTopics().forEach(function (t) {
      var c = el('button', 'chip', esc(topicLabel(t)));
      c.addEventListener('click', function () { setTopic(t, c); });
      box.appendChild(c);
    });
  }
  function setTopic(t, btn) {
    state.topic = t;
    document.querySelectorAll('#topic-chips .chip').forEach(function (c) { c.classList.remove('on'); });
    btn.classList.add('on');
    renderCatalog();
  }
  function matches(b) {
    var q = state.query.trim();
    if (state.topic && b.topic !== state.topic) return false;
    if (!q) return true;
    q = q.toLowerCase();
    return [b.title, b.author, b.topic, b.summary].join(' ').toLowerCase().indexOf(q) !== -1;
  }
  function catCard(b, i) {
    var card = el('div', 'book-card');
    var col = bookColor(b.classNo);
    var cover = el('div', 'book-cover' + (b.cover ? ' has-img' : ''));
    cover.style.background = GRADIENTS[i % GRADIENTS.length];
    if (b.cover) {
      var img = el('img'); img.src = b.cover; img.alt = b.title || ''; img.loading = 'lazy';
      img.onerror = function () { img.remove(); cover.classList.remove('has-img'); };
      cover.appendChild(img);
    }
    cover.appendChild(el('span', null, esc((b.title || '؟').trim().charAt(0))));
    card.appendChild(cover);
    if (col) {
      var spine = el('i', 'book-spine');
      spine.style.background = col.hex;
      spine.title = cnT('cn_color_prefix', 'اللون: ') + cnT(col.key, '');
      card.appendChild(spine);
    }
    var body = el('div', 'book-body');
    var tags = el('div', 'book-tags');
    if (b.topic) tags.appendChild(el('span', 'book-topic', esc(topicLabel(b.topic))));
    if (col) {
      var cw = el('span', 'book-color');
      var dot = el('i', 'book-color-dot');
      dot.style.background = col.hex;
      cw.appendChild(dot);
      cw.appendChild(document.createTextNode(cnT('cn_color_prefix', 'اللون: ') + cnT(col.key, '')));
      tags.appendChild(cw);
    }
    if (tags.childNodes.length) body.appendChild(tags);
    body.appendChild(el('div', 'book-title', esc(b.title)));
    if (b.subtitle) body.appendChild(el('div', 'book-sub', esc(b.subtitle)));
    if (b.author) body.appendChild(el('div', 'book-author', esc(cnT('cn_by_prefix', 'تأليف: ') + b.author)));
    var meta = [];
    if (b.generalNo) meta.push('<span class="bm"><span class="bm-k">' + esc(cnT('cn_no_prefix', 'الرقم العام: ').trim()) + '</span> <bdi>' + esc(b.generalNo) + '</bdi></span>');
    if (b.shelf) meta.push('<span class="bm"><span class="bm-k">' + esc(cnT('cn_shelf_prefix', 'الرف: ').trim()) + '</span> <bdi>' + esc(b.shelf) + '</bdi></span>');
    if (meta.length) body.appendChild(el('div', 'book-meta', meta.join(' · ')));
    if (b.summary) body.appendChild(el('p', 'book-summary', esc(b.summary)));
    var btn = el('button', 'btn btn-outline', 'احجز هذا الكتاب');
    btn.addEventListener('click', function () {
      prefillReserve(b.title);
      openReserve();
    });
    body.appendChild(btn);
    card.appendChild(body);
    return card;
  }
  function renderCatalog() {
    var grid = $('#books-grid');
    var secC = $('#catalog');
    if (secC) secC.hidden = !(state.query || state.books.length || state.forced);
    var list = state.books.filter(matches);
    var empty = $('#catalog-empty');
    var count = $('#catalog-count');
    if (!state.books.length) { empty.hidden = false; empty.querySelector('p').textContent = 'الفهرس قيد التحديث — تابعنا قريباً.'; count.textContent = ''; grid.innerHTML = ''; return; }
    if (!list.length) { empty.hidden = false; empty.querySelector('p').textContent = 'لا توجد نتائج مطابقة — جرّب كلمة أخرى.'; count.textContent = ''; grid.innerHTML = ''; return; }
    empty.hidden = true;
    count.textContent = 'يعرض ' + list.length.toLocaleString('en-US') + ' من أصل ' + state.books.length.toLocaleString('en-US') + ' كتاباً';
    if (typeof state.catIdx !== 'number' || state.catIdx > list.length - 1) state.catIdx = 0;
    grid.className = 'cat-pager';
    grid.innerHTML = '';
    var stage = el('div', 'cat-stage');
    var chev = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">';
    var prev = el('button', 'cat-nav cat-prev', chev + '<polyline points="15 18 9 12 15 6"/></svg>');
    var next = el('button', 'cat-nav cat-next', chev + '<polyline points="9 18 15 12 9 6"/></svg>');
    prev.type = 'button'; next.type = 'button';
    prev.setAttribute('aria-label', 'السابق');
    next.setAttribute('aria-label', 'التالي');
    var holder = el('div', 'cat-card');
    stage.appendChild(prev); stage.appendChild(holder); stage.appendChild(next);
    var foot = el('div', 'cat-foot');
    var dots = el('div', 'cat-dots');
    var pos = el('span', 'cat-pos');
    foot.appendChild(dots); foot.appendChild(pos);
    grid.appendChild(stage); grid.appendChild(foot);
    function draw() {
      holder.innerHTML = '';
      holder.appendChild(catCard(list[state.catIdx], state.catIdx));
      dots.innerHTML = '';
      list.forEach(function (_, i) {
        var d = el('button', 'cat-dot' + (i === state.catIdx ? ' on' : ''));
        d.type = 'button';
        d.setAttribute('aria-label', 'الكتاب ' + (i + 1));
        d.addEventListener('click', function () { state.catIdx = i; draw(); });
        dots.appendChild(d);
      });
      pos.textContent = (state.catIdx + 1) + ' / ' + list.length;
    }
    function step(n) { state.catIdx = (state.catIdx + n + list.length) % list.length; draw(); }
    prev.addEventListener('click', function () { step(-1); });
    next.addEventListener('click', function () { step(1); });
    draw();
  }
  // re-render the catalog card when the site language changes, so its labels follow the new language
  document.addEventListener('change', function (e) {
    if (e.target && e.target.id === 'mols-lang') setTimeout(function () { renderCatalog(); }, 80);
  }, true);
  var searchTimer;
  $('#catalog-search').addEventListener('input', function (e) {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(function () { state.query = e.target.value; renderCatalog(); }, 180);
  });

  /* ---------- reservation ---------- */
  function buildDatalist() {
    var dl = $('#books-datalist');
    dl.innerHTML = '';
    state.books.forEach(function (b) {
      var o = el('option'); o.value = b.title; dl.appendChild(o);
    });
  }
  function prefillReserve(title) {
    $('#reserve-book-input').value = title || '';
  }
  var RES_MSG = {
    duplicate: 'هذا الكتاب محجوز باسمك بالفعل.',
    max: 'الحد الأقصى كتابان (2) للطالب في نفس الوقت. ألغِ أحد الحجزين أو سلّم كتابًا ثم احجز.',
    other_device: 'يوجد حجز بنفس الاسم والفصل من جهاز آخر. تواصل مع أمين المكتبة.',
    name: 'اكتب الاسم (حرفان على الأقل).',
    class: 'اختر الصف والفصل.',
    consent: 'لازم توافق على الإقرار أولًا قبل إرسال الحجز.',
    network: 'الحجز مش متاح على شبكة المدرسة، جرّب من الموبايل.',
    book: 'اختر الكتاب.',
    error: 'تعذّر إرسال الحجز الآن. حاول مرة أخرى بعد قليل.'
  };
  function fillClassSelects() {
    var C = window.SCHOOL_CONFIG || {}, g = $('#reserve-grade'), s = $('#reserve-section');
    if (!g || !s) return;
    var kg = g.querySelector('option[value=""]'), ks = s.querySelector('option[value=""]');
    g.innerHTML = ''; if (kg) g.appendChild(kg);
    s.innerHTML = ''; if (ks) s.appendChild(ks);
    (C.classes || []).forEach(function (c) { var o = el('option'); o.value = c; o.textContent = c; g.appendChild(o); });
    (C.sections && C.sections.length ? C.sections : ['1', '2']).forEach(function (c) { var o = el('option'); o.value = c; o.textContent = c; s.appendChild(o); });
  }
  fillClassSelects();
  /* الصفوف والفصول والمسابقة تُدار من لوحة التحكم: قيم data/portal-data.json تغلب ملف الإعدادات */
  function applyPublishedConfig(data) {
    var C = window.SCHOOL_CONFIG, c = (data && data.config) || {};
    if (!C) return;
    var grades = Array.isArray(c.classes) ? c.classes.filter(Boolean) : [];
    var secs = Array.isArray(c.sections) ? c.sections.filter(Boolean) : [];
    var changed = false;
    if (grades.length) { C.classes = grades; changed = true; }
    if (secs.length) { C.sections = secs; changed = true; }
    if (typeof c.contest === 'boolean') {
      C.features = C.features || {};
      C.features.contest = c.contest;
      if (!c.contest) document.querySelectorAll('[data-feature="contest"]').forEach(function (n) { n.remove(); });
    }
    if (changed) fillClassSelects();
  }
  function reserveOff(msg) {
    var f = $('#reserve-form'), o = $('#reserve-off');
    if (o) { o.textContent = msg; o.hidden = !msg; }
    f.querySelectorAll('input,button').forEach(function (x) { x.disabled = !!msg; });
  }
  function reserveSetup() {
    var fb = window.PortalFB;
    if (!fb || !fb.enabled) { reserveOff('الحجز عبر الموقع غير متاح حاليًا. تواصل مع أمين المكتبة في يوم الحضور.'); return; }
    fb.ready.then(function (ok) {
      if (!ok) { reserveOff('الحجز غير متاح حاليًا. حاول لاحقًا.'); return; }
      reserveOff('');
      fb.admin.getSettings().then(function (s) {
        var n = $('#reserve-hold-days'); if (n) { var hv = String(s.holdWorkingDays); n.textContent = pvLang() === 'ar' ? hv.replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }) : hv; }
      });
    });
  }
  (function () {
    var cb = $('#reserve-consent');
    if (!cb) return;
    function resMsgNow(txt) {
      var m = $('#reserve-limit');
      if (!m) { m = el('p', 'res-limit'); m.id = 'reserve-limit'; m.setAttribute('role', 'alert'); var f = $('#reserve-form'); f.insertBefore(m, f.querySelector('button[type=submit]')); }
      m.textContent = txt; m.hidden = false;
    }
    cb.addEventListener('invalid', function () { resMsgNow(RES_MSG.consent); });
    cb.addEventListener('change', function () { var m = $('#reserve-limit'); if (m && cb.checked) m.hidden = true; });
  })();
  reserveOff('جارٍ تجهيز الحجز…');
  window.addEventListener('portalfb', reserveSetup);
  if (window.PortalFB) reserveSetup();
  $('#reserve-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var fb = window.PortalFB;
    if (!fb || !fb.enabled) return;
    var msgEl = $('#reserve-limit');
    if (!msgEl) { msgEl = el('p', 'res-limit'); msgEl.id = 'reserve-limit'; msgEl.setAttribute('role', 'alert'); var f = $('#reserve-form'); f.insertBefore(msgEl, f.querySelector('button[type=submit]')); }
    var book = $('#reserve-book-input').value.trim(), name = $('#reserve-name').value, klass = $('#reserve-grade').value && $('#reserve-section').value ? $('#reserve-grade').value + ' - ' + $('#reserve-section').value : '';
    var consent = $('#reserve-consent').checked;
    if (!book) { msgEl.textContent = RES_MSG.book; msgEl.hidden = false; return; }
    if (!klass) { msgEl.textContent = RES_MSG.class; msgEl.hidden = false; return; }
    if (!consent) { msgEl.textContent = RES_MSG.consent; msgEl.hidden = false; return; }
    var btn = $('#reserve-form button[type=submit]'); btn.disabled = true;
    fb.reserve(name, klass, book, consent).then(function (r) {
      btn.disabled = false;
      if (!r.ok) {
        msgEl.textContent = RES_MSG[r.code] || RES_MSG.error;
        if (r.code === 'network') {
          var wa = (window.SCHOOL_CONFIG && window.SCHOOL_CONFIG.librarian && window.SCHOOL_CONFIG.librarian.whatsapp) || '';
          if (wa) { msgEl.appendChild(document.createTextNode(' ')); var l = el('a'); l.href = 'https://wa.me/' + wa; l.rel = 'noopener'; l.textContent = 'أو راسل أمين المكتبة على واتساب'; msgEl.appendChild(l); }
        }
        msgEl.hidden = false; return;
      }
      msgEl.hidden = true;
      statsEvent('reserve', { book: book, klass: klass, name: name, grade: $('#reserve-grade').value, section: $('#reserve-section').value });   /* الاسم والصف والفصل والكتاب لتنبيه أمين المكتبة على تيليجرام */
      var L0 = pvLang();
      var LOC = { ar: 'ar-EG', en: 'en-GB', fr: 'fr-FR', de: 'de-DE', es: 'es-ES' }[L0] || 'ar-EG';
      var ds = r.expiresAt.toLocaleDateString(LOC, { weekday: 'long', day: 'numeric', month: 'long' });
      var TPL = {
        ar: 'سجّلنا طلب حجز «{b}». يؤكده أمين المكتبة عند حضورك، ويُلغى تلقائيًا بعد نهاية يوم {d} إذا لم تستلمه.',
        en: 'We recorded your reservation for «{b}». The librarian confirms it when you arrive, and it is cancelled automatically after the end of {d} if you do not collect it.',
        fr: 'Nous avons enregistré votre réservation de « {b} ». Le bibliothécaire la confirme à votre arrivée ; elle est annulée automatiquement après la fin du {d} si vous ne la retirez pas.',
        de: 'Wir haben deine Reservierung für «{b}» gespeichert. Die Bibliothek bestätigt sie bei deinem Besuch; sie wird nach Ablauf des {d} automatisch storniert, wenn du sie nicht abholst.',
        es: 'Hemos registrado tu reserva de «{b}». El bibliotecario la confirma cuando llegues y se cancela automáticamente al final del {d} si no la recoges.'
      };
      $('#reserve-done-text').textContent = (TPL[L0] || TPL.ar).split('{b}').join(book).split('{d}').join(ds);
      $('#reserve-form').hidden = true;
      $('#reserve-done').hidden = false;
    });
  });
  $('#reserve-again').addEventListener('click', function () {
    $('#reserve-form').reset();
    $('#reserve-form').hidden = false;
    $('#reserve-done').hidden = true;
  });

  /* ---------- AI assistant (real AI via private Worker, no local fallback) ---------- */
  var AI_URL = 'https://fehras-ai.selim30630.workers.dev';
  var aiBusy = false;
  /* ---------- تعريف الزائر: الاسم والصفة — مرة واحدة لكل جهاز، وبيتبعتوا مع كل سؤال ---------- */
  var PV_TXT = {
    ar: { greet: 'أهلاً يا {name}! 👋 أنا مساعد مكتبة مكة. اسألني عن أي كتاب أو موضوع بتحبه وأنا أدور لك في الفهرس.',
          onb_t: 'أهلاً بيك في مكتبة مكة!', onb_p: 'أنا مساعد المكتبة الذكي. قبل ما نبدأ، اسمك إيه؟', onb_ph: 'اكتب اسمك هنا', onb_go: 'يلا نبدأ', role_q: 'وإنت مين؟', roles: ['طالب', 'معلم', 'زائر'],
          chips: ['كتب عن الفضاء', 'قصص مغامرات', 'كتب علمية للأطفال', 'إزاي أحجز كتاب؟'] },
    en: { greet: 'Hi {name}! 👋 I am the Makkah library assistant. Ask me about any book or topic and I will search our catalogue.',
          onb_t: 'Welcome to the Makkah library!', onb_p: 'I am the library AI assistant. First, what is your name?', onb_ph: 'Type your name', onb_go: 'Let us start', role_q: 'And you are?', roles: ['Student', 'Teacher', 'Visitor'],
          chips: ['Books about space', 'Adventure stories', 'Science books for kids', 'How do I reserve a book?'] },
    fr: { greet: "Bonjour {name} ! 👋 Je suis l'assistant de la bibliothèque de Makkah. Demande-moi un livre ou un sujet et je cherche dans le catalogue.",
          onb_t: 'Bienvenue à la bibliothèque de Makkah !', onb_p: "Je suis l'assistant IA de la bibliothèque. D'abord, quel est ton nom ?", onb_ph: 'Écris ton nom', onb_go: 'Commençons', role_q: 'Et vous êtes ?', roles: ['Élève', 'Enseignant', 'Visiteur'],
          chips: ["Livres sur l'espace", "Histoires d'aventure", "Livres de sciences pour enfants", 'Comment réserver un livre ?'] },
    de: { greet: 'Hallo {name}! 👋 Ich bin der Assistent der Makkah-Bibliothek. Frag mich nach einem Buch oder Thema und ich suche im Katalog.',
          onb_t: 'Willkommen in der Makkah-Bibliothek!', onb_p: 'Ich bin der KI-Assistent der Bibliothek. Wie heißt du?', onb_ph: 'Namen eingeben', onb_go: 'Los geht es', role_q: 'Und du bist?', roles: ['Schüler', 'Lehrer', 'Gast'],
          chips: ['Bücher über das Weltall', 'Abenteuergeschichten', 'Sachbücher für Kinder', 'Wie reserviere ich ein Buch?'] },
    es: { greet: '¡Hola {name}! 👋 Soy el asistente de la biblioteca de Makkah. Pregúntame por un libro o un tema y busco en el catálogo.',
          onb_t: '¡Bienvenido a la biblioteca de Makkah!', onb_p: 'Soy el asistente de IA de la biblioteca. Primero, ¿cómo te llamas?', onb_ph: 'Escribe tu nombre', onb_go: 'Empecemos', role_q: '¿Y tú eres?', roles: ['Estudiante', 'Profesor', 'Visitante'],
          chips: ['Libros sobre el espacio', 'Historias de aventura', 'Libros de ciencia para niños', '¿Cómo reservo un libro?'] }
  };
  function pvLang() { try { return PV_TXT[sessionStorage.getItem('mols.lang') || 'ar'] ? (sessionStorage.getItem('mols.lang') || 'ar') : 'ar'; } catch (e) { return 'ar'; } }
  function pvTxt() { return PV_TXT[pvLang()] || PV_TXT.ar; }
  var PV_K = { nm: 'mols.pv.nm', rl: 'mols.pv.rl' };
  function pvGet(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }
  function pvSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  var visitor = { nm: pvGet(PV_K.nm), rl: pvGet(PV_K.rl) };
  function aiGreet() {
    var box = $('#ai-messages');
    if (!box) return;
    box.innerHTML = '';
    addMsg(pvTxt().greet.replace('{name}', visitor.nm || ''), 'bot');
  }
  /* onboarding texts follow the site language, also when it is switched after the page loaded */
  function onbPaint() {
    var onb = $('#ai-onb');
    if (!onb) return;
    var T = pvTxt();
    try {
      var t1 = onb.querySelector('.ai-onb-top strong'), t2 = onb.querySelector('.ai-onb-top p');
      if (t1 && T.onb_t) t1.textContent = T.onb_t;
      if (t2 && T.onb_p) t2.textContent = T.onb_p;
      var rq = $('#ai-roles span'); if (rq && T.role_q) rq.textContent = T.role_q;
      var gb = $('#ai-name-go'); if (gb && T.onb_go) gb.textContent = T.onb_go;
    } catch (e) {}
    var inp = $('#ai-name');
    if (inp && T.onb_ph) inp.setAttribute('placeholder', T.onb_ph);
    Array.prototype.forEach.call(document.querySelectorAll('#ai-roles button'), function (b, i) {
      if (T.roles && T.roles[i]) b.textContent = T.roles[i];
    });
  }
  document.addEventListener('mols:lang', function () { try { onbPaint(); } catch (e) {} });

  function onbInit() {
    var onb = $('#ai-onb');
    if (!onb) return;
    if (visitor.nm && visitor.rl) { onb.hidden = true; aiGreet(); return; }
    onb.hidden = false;
    onbPaint();
    var inp = $('#ai-name');
    if (visitor.nm) { $('#ai-onb-name').hidden = true; $('#ai-roles').hidden = false; inp.value = visitor.nm; }
    else { try { setTimeout(function () { inp.focus(); }, 400); } catch (e) {} }
    function go() {
      var v = String(inp.value || '').replace(/[^\u0600-\u06FFa-zA-Z\s'’-]/g, '').replace(/\s+/g, ' ').trim().slice(0, 24);
      if (v.length < 2) { inp.classList.add('ai-bad'); try { inp.focus(); } catch (e) {} setTimeout(function () { inp.classList.remove('ai-bad'); }, 900); return; }
      visitor.nm = v; pvSet(PV_K.nm, v);
      $('#ai-onb-name').hidden = true;
      $('#ai-roles').hidden = false;
    }
    $('#ai-name-go').addEventListener('click', go);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); go(); } });
    Array.prototype.forEach.call(document.querySelectorAll('#ai-roles button'), function (b) {
      b.addEventListener('click', function () {
        visitor.rl = b.getAttribute('data-role') || 'visitor';
        pvSet(PV_K.rl, visitor.rl);
        onb.hidden = true;
        aiGreet();
        try { $('#ai-input').focus(); } catch (e) {}
      });
    });
  }
  onbInit();
  var aiForm = $('#ai-form');
  aiForm.addEventListener('submit', function (e) {
    e.preventDefault();
    if (aiBusy) return;
    var onbEl = $('#ai-onb');
    if (onbEl && (!visitor.nm || !visitor.rl)) { onbEl.hidden = false; try { $('#ai-name').focus(); } catch (x) {} return; }
    var input = $('#ai-input');
    var text = input.value.trim();
    if (!text) return;
    var note = $('#ai-note');
    note.hidden = true;
    if (!state.books.length) {
      note.hidden = false;
      note.textContent = 'فهرس المكتبة قيد التحديث — سيعمل المساعد بمجرد إضافة الكتب إن شاء الله.';
      return;
    }
    if (text.length > 300) {
      note.hidden = false;
      note.textContent = 'اكتب سؤالك في جملة أقصر (حتى ٣٠٠ حرف).';
      return;
    }
    addMsg(text, 'user');
    input.value = '';
    aiBusy = true;
    var typing = addMsg('يكتب…', 'bot ai-msg-typing');
    askAI(text).then(function (reply) {
      aiBusy = false;
      typing.remove();
      var botMsg = addMsg(reply.text, 'bot');
      if (reply.aid) addVote(botMsg, reply.aid);
      statsEvent('ai');
      if (reply.books.length) {
        var box = el('div', 'ai-msg ai-msg-bot');
        var rec = el('div', 'ai-rec-books');
        reply.books.forEach(function (b) {
          var row = el('div', 'ai-rec-book');
          if (b.cover) { var im = el('img', 'ai-rec-cover'); im.src = b.cover; im.alt = ''; im.loading = 'lazy'; row.appendChild(im); }
          var mid = el('div', 'ai-rec-mid');
          mid.appendChild(el('strong', null, esc(b.title)));
          if (b.author) mid.appendChild(el('small', null, esc(b.author)));
          if (b.topic) mid.appendChild(el('small', 'ai-rec-topic', esc(b.topic)));
          row.appendChild(mid);
          var a = el('a', null, 'احجزه');
          a.href = '#reserve';
          a.addEventListener('click', function () { prefillReserve(b.title); });
          row.appendChild(a);
          rec.appendChild(row);
        });
        box.appendChild(rec);
        $('#ai-messages').appendChild(box);
        scrollAi();
      }
    }).catch(function (err) {
      aiBusy = false;
      typing.remove();
      if (err && err.limit) {
        addMsg('وصل المساعد الذكي لحدّه اليومي من الأسئلة، ارجع إليه غداً بإذن الله. وفي الأثناء تصفّح الفهرس واحجز كتابك مباشرة.', 'bot');
      } else {
        addAiFallback();
      }
    });
  });
  function addMsg(text, kind) {
    var m = el('div', 'ai-msg ai-msg-' + (kind.indexOf('user') !== -1 ? 'user' : 'bot') + (kind.indexOf('typing') !== -1 ? ' ai-msg-typing' : ''), esc(text));
    $('#ai-messages').appendChild(m);
    scrollAi();
    return m;
  }
  /* تقييم الرد: 👍 / 👎 — يُسجَّل مجهولًا (رقم السؤال فقط) لتحليل جودة ردود المساعد */
  function addVote(msg, aid) {
    var row = el('div', 'ai-vote');
    var up = el('button', 'ai-vote-btn', '👍');
    var dn = el('button', 'ai-vote-btn', '👎');
    up.type = 'button'; dn.type = 'button';
    up.setAttribute('aria-label', 'رد مفيد');
    dn.setAttribute('aria-label', 'رد مش مفيد');
    var done = el('span', 'ai-vote-done', '');
    function send(v) {
      if (row.getAttribute('data-sent')) return;
      row.setAttribute('data-sent', '1');
      up.disabled = true; dn.disabled = true;
      row.classList.add(v > 0 ? 'voted-up' : 'voted-down');
      done.textContent = v > 0 ? 'شكراً، سجّلنا إن الرد مفيد' : 'شكراً، سجّلنا إن الرد مش مفيد';
      try {
        fetch(AI_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ mode: 'mols-stats', op: 'vote', aid: aid, v: v, site: (window.SITE && window.SITE.config && window.SITE.config.id) || '' })
        }).catch(function () {});
      } catch (e) {}
    }
    up.addEventListener('click', function () { send(1); });
    dn.addEventListener('click', function () { send(-1); });
    row.appendChild(up); row.appendChild(dn); row.appendChild(done);
    msg.appendChild(row);
  }
  function scrollAi() {
    var box = $('#ai-messages');
    box.scrollTop = box.scrollHeight;
  }
  function addAiFallback() {
    var box = el('div', 'ai-msg ai-msg-bot');
    box.appendChild(el('span', null, esc('معلش، المساعد مش قادر يرد دلوقتي. جرّب تاني بعد لحظة.')));
    var row = el('div', 'ai-fallback-links');
    var a1 = el('a', null, esc('أوراق العمل'));
    a1.href = 'worksheets.html';
    var a2 = el('a', null, esc('ركن الأطفال'));
    a2.href = 'kids.html';
    row.appendChild(a1);
    row.appendChild(a2);
    box.appendChild(row);
    $('#ai-messages').appendChild(box);
    scrollAi();
  }
  /* بحث محلي في الفهرس: يشتغل لو المساعد رد إن الكتاب مش موجود */
  var AI_GROUPS = [
    ['فضاء', 'فضا', 'كون', 'كواكب', 'كوكب', 'نجوم', 'نجم', 'مجرات', 'مجره', 'شمس', 'قمر', 'فلك'],
    ['بحر', 'بحار', 'محيط', 'محيطات', 'مياه', 'أسماك', 'سمك'],
    ['طقس', 'مناخ', 'رياح', 'أعاصير', 'أمطار', 'سحاب', 'برق', 'رعد'],
    ['زلازل', 'براكين', 'جبال', 'صخور', 'تربة', 'كهوف'],
    ['حيوان', 'حيوانات', 'طيور', 'أسود', 'فيلة', 'حشرات', 'زواحف'],
    ['نبات', 'نباتات', 'زرع', 'حدائق', 'أشجار', 'زهور'],
    ['جسم', 'إنسان', 'أعضاء', 'قلب', 'دماغ', 'صحة', 'تغذية'],
    ['دين', 'أنبياء', 'قرآن', 'سيرة', 'قصص دينية'],
    ['طبخ', 'طعام', 'وصفات', 'مطبخ'],
    ['حاسوب', 'كمبيوتر', 'إنترنت', 'برمجة', 'تقنية', 'معلومات']
  ];
  function aiNorm(s) {
    return String(s || '').toLowerCase()
      .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
      .replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
      .replace(/ؤ/g, 'و').replace(/ئ/g, 'ي');
  }
  function aiLocalBooks(q) {
    var nq = aiNorm(q);
    if (!nq) return [];
    var keys = [];
    AI_GROUPS.forEach(function (g) {
      var hit = g.some(function (w) { return nq.indexOf(aiNorm(w)) !== -1; });
      if (hit) g.forEach(function (w) { var k = aiNorm(w); if (keys.indexOf(k) === -1) keys.push(k); });
    });
    if (!keys.length) {
      nq.split(/[\s،,.؟!?]+/).forEach(function (w) { if (w.length > 2 && keys.indexOf(w) === -1) keys.push(w); });
    }
    var scored = [];
    state.books.forEach(function (b) {
      var hay = aiNorm([b.title, b.topic, b.summary, b.author, b.series].join(' '));
      var nt = aiNorm(b.title);
      var score = 0;
      keys.forEach(function (k) { if (k && hay.indexOf(k) !== -1) score += (nt.indexOf(k) !== -1 ? 3 : 1); });
      if (score > 0) scored.push({ b: b, s: score });
    });
    scored.sort(function (a, b) { return b.s - a.s; });
    var out = [], seen = {};
    scored.forEach(function (x) {
      var k = aiNorm(x.b.title);
      if (out.length < 3 && !seen[k]) { seen[k] = 1; out.push(x.b); }
    });
    return out;
  }
  function askAI(userText) {
    var list = state.books.slice(0, 400);
    var payload = {
      mode: 'mols-pv',
      site: (window.SITE && window.SITE.config && window.SITE.config.id) || '',
      q: userText,
      lang: (function () { try { var L = sessionStorage.getItem('mols.lang') || 'ar'; return { ar: 'العربية', en: 'English', fr: 'français', de: 'Deutsch', es: 'español' }[L] || 'العربية'; } catch (e) { return 'العربية'; } })(),
      nm: visitor.nm || '',
      rl: visitor.rl || 'visitor',
      books: list.map(function (b, i) { return { id: String(i + 1), t: b.title || '', a: b.author || '', c: b.topic || '', s: (b.summary || '').slice(0, 90) }; })
    };
    var ctl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 25000);
    return fetch(AI_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: ctl ? ctl.signal : undefined
    }).then(function (r) {
      clearTimeout(timer);
      if (r.status === 429) { var e = new Error('limit'); e.limit = true; throw e; }
      if (!r.ok) throw new Error('ai ' + r.status);
      return r.json();
    }).then(function (j) {
      if (!j || !j.a) throw new Error('empty');
      var books = [];
      (j.ids || []).forEach(function (id) {
        var b = list[parseInt(id, 10) - 1];
        if (b && books.indexOf(b) === -1) books.push(b);
      });
      if (!books.length) {
        list.forEach(function (b) {
          if (b.title && b.title.length > 2 && j.a.indexOf(b.title) !== -1 && books.indexOf(b) === -1) books.push(b);
        });
      }
      var replyText = j.a;
      if (!books.length) {
        books = aiLocalBooks(userText);
        if (books.length) replyText = 'لقيت لك الكتب دي في فهرس المكتبة:';
      }
      return { text: replyText, books: books.slice(0, 3), aid: j.aid || '' };
    });
  }

  /* ---------- بيانات تجريبية ----------
     كل الكتب المعروضة قبل وصول كتالوج فهرس الرسمي بتتقرأ من ملف واحد منفصل عن الكود:
     data/demo-catalog.json  —  لما يوصل الكتالوج الحقيقي: استبدل books جوه الملف ده
     وغيّر demo إلى false، ومش محتاج تلمس أي كود ولا تصميم. */
  var DEMO_URL = 'data/demo-catalog.json';
  function loadDemoCatalog() {
    if (state.books.length) return;
    fetch(DEMO_URL + '?v=' + Date.now()).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      if (!j || !Array.isArray(j.books) || !j.books.length) return;
      state.books = j.books;
      state.demo = j.demo === false ? '' : (j.demoNote || 'بيانات تجريبية');
      renderShowcase();
      renderTopics();
      renderCatalog();
      buildDatalist();
      renderHome(state.data || {});
      renderDemoNote();
    }).catch(function () {});
  }
  function renderDemoNote() {
    if (!state.demo) return;
    if (!document.getElementById('demo-note-showcase')) {
      var head = document.querySelector('#showcase-section .section-head');
      if (head) {
        var p = el('p', 'muted', esc(state.demo));
        p.id = 'demo-note-showcase'; p.style.marginTop = '8px';
        head.appendChild(p);
      }
    }
    if (!document.getElementById('demo-note-latest')) {
      var le = document.getElementById('latest-empty');
      if (le && le.parentNode) {
        var q = el('p', 'muted', esc(state.demo));
        q.id = 'demo-note-latest'; q.style.margin = '10px 16px 16px'; q.style.textAlign = 'center';
        le.parentNode.insertBefore(q, le.nextSibling);
      }
    }
    if (!document.getElementById('demo-note-catalog')) {
      var ch = document.querySelector('#catalog .section-head');
      if (ch) {
        var r = el('p', 'muted', esc(state.demo));
        r.id = 'demo-note-catalog'; r.style.marginTop = '8px';
        ch.appendChild(r);
      }
    }
  }

  /* ---------- honor board ---------- */
  function renderHonor(d) {
    var h = d.honor || {};
    var card = $('#honor-card');
    if (!h.student) return;
    card.innerHTML =
      '<div class="honor-trophy">🏆</div>' +
      (h.week ? '<div class="honor-week">' + esc(h.week) + '</div>' : '') +
      '<div class="honor-name">' + esc(h.student) + '</div>' +
      (h.klass ? '<div class="honor-class">' + esc(h.klass) + '</div>' : '') +
      (h.achievement ? '<div class="honor-achievement">' + esc(h.achievement) + '</div>' : '');
  }

  /* ---------- about ---------- */
  function renderAbout(d) {
    var s = d.school || {};
    var deputies = (s.deputies || []).map(function (x) {
      if (!x) return '';
      if (typeof x === 'string') return x;
      if (!x.name) return '';
      return x.role ? (x.role + ': ' + x.name) : x.name;
    }).filter(Boolean);
    var items = [
      ['اسم المدرسة', s.name],
      ['مدير المدرسة', s.principal],
      ['أمين المكتبة', d.librarian && d.librarian.name],
      ['وكلاء المدرسة', deputies.join('\n')],
      ['موعد المكتبة', s.libraryDays ? 'يومي ' + s.libraryDays : '']
    ].filter(function (x) { return x[1]; });
    var grid = $('#about-grid');
    grid.innerHTML = '';
    items.forEach(function (x) {
      var it = el('div', 'about-item' + ((x[0] === 'اسم المدرسة' || x[0] === 'وكلاء المدرسة' || x[0] === 'موعد المكتبة') ? ' wide' : ''));
      it.appendChild(el('div', 'about-label', esc(x[0])));
      it.appendChild(el('div', 'about-value', esc(x[1])));
      grid.appendChild(it);
    });
    if (!items.length) {
      grid.appendChild(el('p', 'muted', 'ستُضاف بيانات المدرسة قريباً.'));
    }
  }


  /* ---------- home (portal front page) ---------- */
  function renderHome(d) {
    var dt = $('#tb-date');
    if (dt) { try { dt.textContent = new Date().toLocaleDateString('ar-EG-u-nu-latn', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) {} }
    var sch = (d.school && d.school.name) || '';
    var tn = $('#tb-name'); if (tn && sch) tn.textContent = sch;
    var lib = d.librarian || {};
    var wa = lib.whatsapp ? 'https://wa.me/' + String(lib.whatsapp).replace(/\D/g, '') : '';
    ['svc-wa', 'foot-wa', 'tb-contact'].forEach(function (id) { var a = document.getElementById(id); if (a && wa) { a.href = wa; a.target = '_blank'; a.rel = 'noopener'; } });
    var sn = $('#svc-name'); if (sn && lib.name) sn.textContent = lib.name;
    var lcn = $('#lib-card-name'); if (lcn && lib.name) lcn.textContent = lib.name;
    // stats strip: only real, non-zero numbers
    var s = d.stats || {};
    var realBooks = parseInt(s.books, 10) || 0;
    // في وضع البيانات التجريبية لا نحسب كتب العرض في عدّاد المكتبة (العدّاد للأرقام الحقيقية فقط)
    var count = { books: state.demo ? realBooks : Math.max(realBooks, state.books.length), students: parseInt(s.students, 10) || 0, loans: parseInt(s.loans, 10) || 0 };
    var shown = 0;
    document.querySelectorAll('#strip-stats .ss').forEach(function (n) {
      if (n.querySelector('.lv')) { shown++; n.hidden = false; return; }
      var k = n.getAttribute('data-key');
      if (count[k] > 0) { shown++; countUp(n.querySelector('.stat-num'), count[k]); n.hidden = false; } else { n.hidden = true; }
    });
    var ss = $('#strip-stats'); if (ss) ss.hidden = !shown;
    // latest books: last added, real catalog only
    var box = $('#latest-books'), empty = $('#latest-empty');
    if (box) {
      box.innerHTML = '';
      var last = state.books.slice(-4).reverse();
      last.forEach(function (b, i) {
        var c = el('div', 'lb');
        var cv = el('div', 'lb-cover', '<span>' + esc((b.title || '؟').trim().charAt(0)) + '</span>');
        cv.style.background = GRADIENTS[i % GRADIENTS.length];
        if (b.cover) { var im = el('img'); im.src = b.cover; im.alt = ''; im.loading = 'lazy'; im.onerror = function () { im.remove(); }; cv.appendChild(im); }
        c.appendChild(cv);
        c.appendChild(el('strong', null, esc(b.title)));
        c.appendChild(el('small', null, esc(b.author || b.topic || '')));
        var a = el('a', null, 'تفاصيل الكتاب'); a.href = '#reserve';
        a.addEventListener('click', function () { prefillReserve(b.title); });
        c.appendChild(a);
        box.appendChild(c);
      });
      if (empty) empty.hidden = last.length > 0;
    }
  }
  /* ---------- booking popup + catalog reveal ---------- */
  var resSec = $('#reserve');
  function openReserve() { resSec.classList.remove('closed'); resSec.classList.add('open'); document.body.classList.add('modal-open'); var i = $('#reserve-book-input'); if (i && !i.value) { try { i.focus({ preventScroll: true }); } catch (e) {} } }
  function closeReserve() {
    resSec.classList.remove('open'); resSec.classList.add('closed'); document.body.classList.remove('modal-open');
    if (location.hash === '#reserve') { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} }
  }
  window.addEventListener('hashchange', function () { if (location.hash === '#reserve') openReserve(); });
  if (location.hash === '#reserve') setTimeout(openReserve, 0);
  (function () {
    var cb = el('button', 'res-close', '✕'); cb.type = 'button'; cb.setAttribute('aria-label', 'إغلاق');
    cb.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); closeReserve(); });
    cb.addEventListener('touchend', function (e) { e.preventDefault(); e.stopPropagation(); closeReserve(); }, { passive: false });
    var box = resSec.querySelector('.container'); box.insertBefore(cb, box.firstChild);
    resSec.addEventListener('click', function (e) { if (e.target === resSec) closeReserve(); });
    resSec.addEventListener('touchend', function (e) { if (e.target === resSec) { e.preventDefault(); closeReserve(); } }, { passive: false });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeReserve(); });
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href="#reserve"]');
      if (a) { e.preventDefault(); openReserve(); return; }
      var c = e.target.closest && e.target.closest('a[href="#catalog"]');
      if (c) { state.forced = true; renderCatalog(); }
    });
  })();
  var hs = $('#hh-search');
  if (hs) hs.addEventListener('submit', function (e) {
    e.preventDefault();
    var q = $('#hh-q').value; var cs = $('#catalog-search');
    state.forced = true;
    if (cs) { cs.value = q; state.query = q; }
    renderCatalog();
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
  });

  /* ---------- chrome ---------- */
  var nav = $('#main-nav'), navToggle = $('#nav-toggle');
  if (nav && navToggle) navToggle.addEventListener('click', function () { nav.classList.toggle('open'); });
  if (nav) nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') nav.classList.remove('open'); });
  var toTop = $('#to-top');
  // v66: الزرار العائم ميقفش فوق كروت الفهرس على الموبايل (بيختفي جوه الفهرس ويرجع بعديه)
  function syncTop() {
    if (!toTop) return;
    var show = window.scrollY >= 500;
    toTop.hidden = !show;
    if (!show) return;
    var under = false;
    if (window.innerWidth <= 720) {
      var r = toTop.getBoundingClientRect();
      if (r.width) {
        var cards = document.querySelectorAll('.book-card,.gm-card,.col-sq,.kg-card,.lt-k');
        for (var i = 0; i < cards.length; i++) {
          var q = cards[i].getBoundingClientRect();
          if (q.width && q.height && !(q.bottom < r.top || q.top > r.bottom || q.right < r.left || q.left > r.right)) { under = true; break; }
        }
      }
    }
    toTop.classList.toggle('is-under', under);
  }
  window.addEventListener('scroll', syncTop);
  window.addEventListener('resize', syncTop);
  setTimeout(syncTop, 800);
  toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  document.querySelectorAll('.cat-top a').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
  });
})();

(function () {
  var lb = document.getElementById('cert-lb'); if (!lb) return;
  var im = lb.querySelector('img');
  function certImg() { if (!im) { im = document.createElement('img'); im.alt = 'شهادة التقدير'; lb.appendChild(im); } return im; }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.cert-btn');
    if (b) { certImg().src = b.getAttribute('data-cert'); lb.hidden = false; return; }
    if (e.target === lb || (e.target.closest && e.target.closest('.cert-x'))) { lb.hidden = true; if (im) im.removeAttribute('src'); }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') lb.hidden = true; });
})();

/* bidi: Latin text inside an RTL page keeps its own LTR direction */
(function(){var LAT=/[A-Za-z\u00C0-\u024F]/,AR=/[\u0600-\u06FF]/;
function tag(e){try{var t=(e.textContent||"").trim();if(!t||t.length>400)return;if(AR.test(t))return;if(!LAT.test(t))return;if(e.getAttribute("dir"))return;e.setAttribute("dir","auto")}catch(x){}}
function run(r){(r||document).querySelectorAll("p,li,h1,h2,h3,h4,h5,h6,span,small,label,legend,td,th,figcaption,blockquote,option").forEach(tag)}
window.molsBidi=run;
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){run()});else run();
var tt;try{new MutationObserver(function(){clearTimeout(tt);tt=setTimeout(function(){run()},250)}).observe(document.documentElement,{childList:true,subtree:true})}catch(x){}
})();

/* floating assistant button: one shared component, injected from this file */
(function(){try{if(window.__molsFabLoad)return;window.__molsFabLoad=1;var cs=document.currentScript;var src=cs&&cs.src?cs.src:'';var s=document.createElement('script');s.src=(src?src.replace(/[^/]+$/,'assistant-fab.js'):'assets/assistant-fab.js')+'?v=11';(document.head||document.documentElement).appendChild(s);}catch(e){}})();
