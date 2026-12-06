
/* small translator for the strings this engine builds (progress text, swatch labels) */
var CN_LANG = (function () { try { return sessionStorage.getItem('mols.lang') || 'ar'; } catch (e) { return 'ar'; } })();
var CN_T = {
  of:     { ar: ' من ', en: ' of ', fr: ' sur ', de: ' von ', es: ' de ' },
  parts:  { ar: 'أجزاء', en: 'parts', fr: 'parties', de: 'Teile', es: 'partes' },
  stars:  { ar: 'نجوم', en: 'stars', fr: 'étoiles', de: 'Sterne', es: 'estrellas' },
  color:  { ar: 'لون ', en: 'Colour ', fr: 'Couleur ', de: 'Farbe ', es: 'Color ' },
  eraser: { ar: 'ممحاة', en: 'Eraser', fr: 'Gomme', de: 'Radierer', es: 'Borrador' },
  sizes:  { ar: 'حجم الفرشاة', en: 'Brush size', fr: 'Taille du pinceau', de: 'Pinselgröße', es: 'Tamaño del pincel' }
};
function cnT(k) { return (CN_T[k] && CN_T[k][CN_LANG]) || CN_T[k].ar; }

/* Touch-first coloring engine. No libraries. */
(function () {
  'use strict';
  var SIZES = [8, 18, 34];
  var STAR = '<svg viewBox="0 0 24 24" width="40" height="40" aria-hidden="true"><polygon points="12,2 15,9 22.5,9.6 17,14.5 18.6,22 12,18 5.4,22 7,14.5 1.5,9.6 9,9" fill="#FDE047" stroke="#B45309" stroke-width="1.5" stroke-linejoin="round"/></svg>';

  function init(root, opts) {
    opts = opts || {};
    var stage = root.querySelector('.stage'), wrap = root.querySelector('.stage-wrap');
    var svg = stage.querySelector('svg.coloring-art');
    var canvas = stage.querySelector('canvas'), ctx = canvas.getContext('2d');
    var overlay = svg.cloneNode(true); overlay.setAttribute('class', 'outline-overlay'); overlay.setAttribute('aria-hidden', 'true');
    [].forEach.call(overlay.querySelectorAll('[data-region]'), function (x) { x.removeAttribute('data-region'); x.removeAttribute('style'); });
    canvas.parentNode.insertBefore(overlay, canvas.nextSibling);
    var regions = [].slice.call(svg.querySelectorAll('.region'));
    var majors = regions.filter(function (r) { return !r.hasAttribute('data-minor'); });
    var PALETTE = opts.palette;
    var VB = svg.viewBox.baseVal, RATIO = VB.width / VB.height;
    var state = { mode: 'region', color: PALETTE[0], size: SIZES[1] };
    var history = [], strokes = [], bravoShown = false;
    var dpr = Math.min(window.devicePixelRatio || 1, 3);

    /* size the stage to the art ratio so nothing is letterboxed */
    function resize() {
      var cs = getComputedStyle(wrap);
      var aw = wrap.clientWidth, ah = wrap.clientHeight;
      var w = aw, h = w / RATIO;
      if (h > ah) { h = ah; w = h * RATIO; }
      stage.style.width = Math.floor(w) + 'px'; stage.style.height = Math.floor(h) + 'px';
      var cw = Math.round(w * dpr), ch = Math.round(h * dpr);
      if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; redraw(); }
    }
    function redraw() { ctx.clearRect(0, 0, canvas.width, canvas.height); strokes.forEach(drawStroke); }
    function drawStroke(s) {
      if (!s.points.length) return;
      ctx.strokeStyle = s.color; ctx.fillStyle = s.color; ctx.lineWidth = s.size * dpr; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      var p0 = s.points[0];
      ctx.beginPath(); ctx.arc(p0.x * dpr, p0.y * dpr, s.size * dpr / 2, 0, 6.2832); ctx.fill();
      ctx.beginPath(); ctx.moveTo(p0.x * dpr, p0.y * dpr);
      for (var i = 1; i < s.points.length; i++) ctx.lineTo(s.points[i].x * dpr, s.points[i].y * dpr);
      ctx.stroke();
    }

    /* feedback: haptic + soft sound */
    var actx = null;
    function tone(freq, t0, dur, vol) {
      try {
        actx = actx || new (window.AudioContext || window.webkitAudioContext)();
        var o = actx.createOscillator(), g = actx.createGain();
        o.type = 'sine'; o.frequency.value = freq; o.connect(g); g.connect(actx.destination);
        var t = actx.currentTime + t0; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.start(t); o.stop(t + dur + .02);
      } catch (e) {}
    }
    function buzz(ms) { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {} }

    /* progress */
    var progN = root.querySelector('.progress__n'), progStars = root.querySelector('.progress__stars'), TOTAL = majors.length;
    var labelEl = root.querySelector('.page-label');
    if (labelEl && opts.stageNo) {
      var ST = { en: ['Stage ', ' · letter ', ' areas'], fr: ['Étape ', ' · lettre ', ' zones'], de: ['Stufe ', ' · Buchstabe ', ' Bereiche'], es: ['Etapa ', ' · letra ', ' zonas'] }[CN_LANG];
      labelEl.textContent = ST
        ? (ST[0] + opts.stageNo + ST[1] + opts.nm + ' · ' + TOTAL + ST[2])
        : ('مرحلة ' + opts.stageNo + ' · حرف ' + opts.nm + ' · ' + TOTAL + ' منطقة');
    }
    if (CN_LANG !== 'ar') {
      var pr = root.querySelector('.progress'); if (pr) pr.setAttribute('dir', 'ltr');
      if (labelEl) labelEl.setAttribute('dir', 'ltr');
    }
    root.querySelector('.progress').addEventListener('pointerdown', function () { var p = root.querySelector('.rule-pop'); p.hidden = !p.hidden; clearTimeout(p._t); p._t = setTimeout(function () { p.hidden = true; }, 4000); });
    function colored() { return majors.filter(function (r) { return r.style.fill; }).length; }
    function updateProgress() {
      var n = colored();
      progN.textContent = n + cnT('of') + TOTAL;
      var earned = n >= TOTAL ? 3 : n * 3 >= TOTAL * 2 ? 2 : n * 3 >= TOTAL ? 1 : 0;
      progStars.innerHTML = [0, 1, 2].map(function (i) { return '<i class="pstar' + (i < earned ? ' on' : '') + '"></i>'; }).join('');
      root.querySelector('.progress').setAttribute('aria-label', CN_LANG === 'ar' ? (n + ' من ' + TOTAL + ' أجزاء، ' + earned + ' من 3 نجوم') : (n + cnT('of') + TOTAL + ' ' + cnT('parts') + ', ' + earned + cnT('of') + '3 ' + cnT('stars')));
      if (n === TOTAL && !bravoShown) { bravoShown = true; markDone(); showBravo(); }
    }
    function markDone() { try { var k = 'colorDone', d = JSON.parse(localStorage.getItem(k) || '{}'); if (opts.key) { d[opts.key] = 1; localStorage.setItem(k, JSON.stringify(d)); } } catch (x) {} }
    var toastEl = root.querySelector('.toast');
    function toast(msg, actLabel, actFn) {
      toastEl.innerHTML = ''; var s = document.createElement('span'); s.textContent = msg; toastEl.appendChild(s);
      if (actLabel) { var b = document.createElement('button'); b.type = 'button'; b.textContent = actLabel; b.addEventListener('click', function () { actFn(); toastEl.hidden = true; }); toastEl.appendChild(b); }
      toastEl.hidden = false; clearTimeout(toastEl._t); toastEl._t = setTimeout(function () { toastEl.hidden = true; }, 6000);
    }
    var bravo = root.querySelector('.bravo');
    function showBravo() {
      root.querySelector('.bravo__stars').innerHTML = STAR + STAR + STAR;
      bravo.hidden = false;
      buzz([60, 40, 60]); tone(523, 0, .18, .12); tone(659, .16, .18, .12); tone(784, .32, .3, .12);
    }

    /* test mode (?test=1): load time + touch metrics, to measure on a real phone */
    var M = { taps: 0, missed: 0, strokes: 0, type: '-', lastMs: 0, maxMs: 0 };
    stage.addEventListener('pointerdown', function (e) {
      M.type = e.pointerType || '-';
      if (state.mode === 'region') {
        if (e.target.classList && e.target.classList.contains('region')) { M.taps++; M.t0 = performance.now(); requestAnimationFrame(function () { M.lastMs = Math.round(performance.now() - M.t0); M.maxMs = Math.max(M.maxMs, M.lastMs); paint(); }); }
        else M.missed++;
      } else M.strokes++;
      paint();
    }, true);
    var testBox = null;
    function paint() {
      if (!testBox || testBox.hidden) return;
      var nav = performance.getEntriesByType ? performance.getEntriesByType('navigation')[0] : null;
      var load = nav ? Math.round(nav.loadEventEnd || nav.domContentLoadedEventEnd) : Math.round(performance.now());
      var sr = stage.getBoundingClientRect();
      testBox.textContent = ['تحميل: ' + load + 'ms', 'مناطق: ' + regions.length + ' (مطلوب ' + TOTAL + ')', 'لمسات على منطقة: ' + M.taps, 'لمسات فاتت (برا المناطق): ' + M.missed, 'ضربات فرشاة: ' + M.strokes,
        'آخر استجابة: ' + M.lastMs + 'ms (أقصى ' + M.maxMs + ')', 'النوع: ' + M.type, 'الشاشة: ' + innerWidth + 'x' + innerHeight + ' @' + (window.devicePixelRatio || 1), 'اللوحة: ' + Math.round(sr.width) + 'x' + Math.round(sr.height)].join('\n');
    }
    if (/[?&]test=1/.test(location.search)) {
      var tb = document.createElement('button'); tb.type = 'button'; tb.className = 'head-btn'; tb.textContent = 'وضع الاختبار';
      testBox = document.createElement('pre'); testBox.className = 'test-box'; testBox.hidden = true;
      tb.addEventListener('click', function () { testBox.hidden = !testBox.hidden; paint(); });
      root.querySelector('.head-btns').appendChild(tb); root.classList.add('testing'); root.appendChild(testBox);
      window.addEventListener('load', function () { setTimeout(paint, 50); });
    }

    /* swatches */
    var swatchWrap = root.querySelector('.swatches');
    PALETTE.forEach(function (c, i) {
      var b = document.createElement('button');
      b.className = 'swatch'; b.type = 'button'; b.style.background = c;
      b.setAttribute('aria-label', c.toUpperCase() === '#FFFFFF' ? cnT('eraser') : cnT('color') + (i + 1));
      if (c.toUpperCase() === '#FFFFFF') b.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="#6B7280" stroke-width="2.6" stroke-linecap="round"/></svg>'; b.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
      b.addEventListener('click', function () {
        state.color = c;
        [].slice.call(swatchWrap.children).forEach(function (o) { o.setAttribute('aria-pressed', 'false'); });
        b.setAttribute('aria-pressed', 'true');
      });
      swatchWrap.appendChild(b);
    });

    function setMode(m) {
      state.mode = m; stage.setAttribute('data-mode', m);
      [].slice.call(root.querySelectorAll('.mode-btn')).forEach(function (o) { o.setAttribute('aria-pressed', o.getAttribute('data-mode') === m ? 'true' : 'false'); });
    }
    var sizeWrap = root.querySelector('.sizes');
    SIZES.forEach(function (s, i) {
      var b = document.createElement('button');
      b.className = 'size-btn'; b.type = 'button'; b.setAttribute('aria-label', (CN_T.sizes && CN_T.sizes[CN_LANG] ? CN_T.sizes[CN_LANG] : 'حجم الفرشاة') + ' ' + (i + 1));
      b.setAttribute('aria-pressed', i === 1 ? 'true' : 'false');
      var dot = document.createElement('span'); dot.className = 'size-dot'; dot.style.width = dot.style.height = (9 + i * 8) + 'px';
      b.appendChild(dot);
      b.addEventListener('click', function () {
        state.size = s; setMode('brush');
        [].slice.call(sizeWrap.children).forEach(function (o) { o.setAttribute('aria-pressed', 'false'); });
        b.setAttribute('aria-pressed', 'true');
      });
      sizeWrap.appendChild(b);
    });
    [].slice.call(root.querySelectorAll('.mode-btn')).forEach(function (b) { b.addEventListener('click', function () { setMode(b.getAttribute('data-mode')); }); });

    /* region fill */
    function fillRegion(el, color) {
      history.push({ type: 'fill', el: el, prev: el.style.fill || '', prevStroke: el.style.stroke || '' });
      var erase = color.toUpperCase() === '#FFFFFF';
      el.style.fill = erase ? '' : color;
      if (el.classList.contains('traced')) { el.style.stroke = erase ? '' : color; el.style.strokeWidth = erase ? '' : '2.4'; }
      el.classList.remove('pop'); void el.getBoundingClientRect(); el.classList.add('pop');
      buzz(15); tone(440 + Math.random() * 220, 0, .09, .06);
      updateProgress();
    }
    regions.forEach(function (el) {
      el.addEventListener('pointerdown', function (e) {
        if (state.mode !== 'region') return;
        e.preventDefault(); fillRegion(el, state.color);
      });
    });

    /* brush */
    var drawing = null;
    function pos(e) { var r = stage.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
    canvas.addEventListener('pointerdown', function (e) {
      if (state.mode !== 'brush') return;
      e.preventDefault();
      try { canvas.setPointerCapture(e.pointerId); } catch (x) {}
      drawing = { color: state.color, size: state.size, points: [pos(e)] };
      drawStroke(drawing);
    });
    canvas.addEventListener('pointermove', function (e) {
      if (!drawing) return;
      e.preventDefault();
      var p = pos(e), last = drawing.points[drawing.points.length - 1];
      if (Math.hypot(p.x - last.x, p.y - last.y) < 1.2) return;
      drawing.points.push(p);
      ctx.strokeStyle = drawing.color; ctx.lineWidth = drawing.size * dpr;
      var pts = drawing.points, n = pts.length;
      ctx.beginPath();
      if (n >= 3) { var a = pts[n - 3], b = pts[n - 2], m1 = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, m2 = { x: (b.x + p.x) / 2, y: (b.y + p.y) / 2 }; ctx.moveTo(m1.x * dpr, m1.y * dpr); ctx.quadraticCurveTo(b.x * dpr, b.y * dpr, m2.x * dpr, m2.y * dpr); }
      else { ctx.moveTo(last.x * dpr, last.y * dpr); ctx.lineTo(p.x * dpr, p.y * dpr); }
      ctx.stroke();
    });
    function endStroke(e) {
      if (!drawing) return;
      strokes.push(drawing); history.push({ type: 'stroke' }); drawing = null;
    }
    canvas.addEventListener('pointerup', endStroke);
    canvas.addEventListener('pointercancel', endStroke);

    /* actions */
    function act(name) {
      if (name === 'undo') {
        var a = history.pop(); if (!a) return;
        if (a.type === 'clear') { a.fills.forEach(function (f) { f.el.style.fill = f.fill; f.el.style.stroke = f.stroke; }); strokes = a.strokes; redraw(); updateProgress(); toast('رجّعنا تلوينك'); return; }
        if (a.type === 'fill') { a.el.style.fill = a.prev; a.el.style.stroke = a.prevStroke; a.el.style.strokeWidth = ''; updateProgress(); } else { strokes.pop(); redraw(); }
      } else if (name === 'clear') {
        var fills = regions.map(function (el) { return { el: el, fill: el.style.fill, stroke: el.style.stroke }; });
        if (!fills.some(function (f) { return f.fill; }) && !strokes.length) return;
        history.push({ type: 'clear', fills: fills, strokes: strokes });
        regions.forEach(function (el) { el.style.fill = ''; el.style.stroke = ''; });
        strokes = []; bravoShown = false; redraw(); updateProgress();
        toast('تم مسح التلوين', 'تراجع', function () { act('undo'); });
      } else if (name === 'save') {
        exportDataURL().then(function (url) { var fn = 'تلوين-' + (opts.nm || 'حرف') + '.png'; var a = document.createElement('a'); a.download = fn; a.href = url; a.click(); showSaved(url, fn); });
      } else if (name === 'print') { window.print();
      } else if (name === 'saved-close') { if (savedEl) savedEl.classList.remove('is-open');
      } else if (name === 'original') { openModal(false);
      } else if (name === 'compare') { bravo.hidden = true; openModal(true);
      } else if (name === 'bravo-close') { bravo.hidden = true; }
    }
    root.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-act]') : null;
      if (b) act(b.getAttribute('data-act'));
    });

    function exportDataURL() {
      return new Promise(function (resolve) {
        var out = document.createElement('canvas'); out.width = VB.width; out.height = VB.height;
        var o = out.getContext('2d'); o.fillStyle = '#FFFDF7'; o.fillRect(0, 0, out.width, out.height);
        var clone = svg.cloneNode(true);
        clone.setAttribute('width', VB.width); clone.setAttribute('height', VB.height);
        var st = document.createElement('style');
        st.textContent = '.region{stroke:#1F2937;stroke-width:3.4;stroke-linejoin:round}.traced{stroke:#fff;stroke-width:1.2}.lines{fill:#1F2937}';
        clone.insertBefore(st, clone.firstChild);
        [].slice.call(clone.querySelectorAll('.region')).forEach(function (el) { if (!el.style.fill) el.setAttribute('fill', '#fff'); });
        var img = new Image();
        img.onload = function () {
          o.drawImage(img, 0, 0, out.width, out.height); o.drawImage(canvas, 0, 0, out.width, out.height);
          var ov = overlay.cloneNode(true); ov.setAttribute('width', VB.width); ov.setAttribute('height', VB.height);
          var st2 = document.createElement('style'); st2.textContent = '.region{fill:none;stroke:#1F2937;stroke-width:3.4;stroke-linejoin:round}.region.traced{stroke:none}.lines{fill:#1F2937}'; ov.insertBefore(st2, ov.firstChild);
          var i2 = new Image();
          i2.onload = function () { o.drawImage(i2, 0, 0, out.width, out.height); resolve(out.toDataURL('image/png')); };
          i2.onerror = function () { resolve(out.toDataURL('image/png')); };
          i2.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(ov));
        };
        img.onerror = function () { resolve(out.toDataURL('image/png')); };
        img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(clone));
      });
    }

    var savedEl = null;
    function showSaved(url, fn) {
      if (!savedEl) { savedEl = document.createElement('div'); savedEl.className = 'color-modal'; savedEl.setAttribute('role', 'dialog'); savedEl.setAttribute('aria-modal', 'true');
        savedEl.innerHTML = '<div class="color-modal__panel saved"><div class="saved__ok"><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></div><h2>اتحفظت الصورة</h2><img class="saved__img" alt="الصورة المحفوظة"><p class="saved__where"></p><div class="row"><button class="act-btn" type="button" data-act="print">طباعة</button><button class="act-btn act-btn--save" type="button" data-act="saved-close">تمام</button></div></div>';
        root.appendChild(savedEl); }
      savedEl.querySelector('.saved__img').src = url;
      savedEl.querySelector('.saved__where').textContent = 'الملف: ' + fn + ' ، في مجلد التنزيلات (Downloads) على الموبايل.';
      savedEl.classList.add('is-open');
    }
    var modal = null;
    function buildModal() {
      if (modal) return modal;
      modal = document.createElement('div'); modal.className = 'color-modal';
      modal.setAttribute('role', 'dialog'); modal.setAttribute('aria-modal', 'true');
      modal.innerHTML =
        '<div class="color-modal__panel"><div class="color-modal__head"><strong class="m-title"></strong>' +
        '<button type="button" class="color-modal__close" aria-label="إغلاق">×</button></div>' +
        '<div class="color-modal__body"><figure class="cmp cmp-ref"><img class="ref-img" alt="الصورة الأصلية الملوّنة"><figcaption>الأصل</figcaption></figure>' +
        '<figure class="cmp cmp-mine"><img class="mine-img" alt="تلوينك"><figcaption>تلوينك</figcaption></figure></div></div>';
      document.body.appendChild(modal);
      modal.querySelector('.color-modal__close').addEventListener('click', function () { modal.classList.remove('is-open'); });
      modal.addEventListener('click', function (e) { if (e.target === modal) modal.classList.remove('is-open'); });
      return modal;
    }
    function openModal(compare) {
      var m = buildModal();
      m.querySelector('.ref-img').src = opts.reference;
      m.querySelector('.m-title').textContent = compare ? 'تلوينك بجانب الأصل' : 'الصورة الأصلية كاملة';
      m.querySelector('.cmp-mine').style.display = compare ? '' : 'none';
      m.querySelector('.color-modal__body').className = 'color-modal__body' + (compare ? '' : ' single');
      if (compare) exportDataURL().then(function (url) { m.querySelector('.mine-img').src = url; });
      m.classList.add('is-open');
    }

    window.addEventListener('resize', resize);
    resize(); updateProgress();
    return { state: state, canvas: canvas, regions: regions, act: act, setMode: setMode, fill: function (id, c) { var el = svg.querySelector('[data-region="' + id + '"]'); if (el) fillRegion(el, c); } };
  }

  /* test hook used for screenshots */
  function selftest(app, q) {
    setTimeout(function () {
      var sw = [].slice.call(document.querySelectorAll('.swatch'));
      var all = app.regions.map(function (r) { return r; });
      var half = q.indexOf('full') >= 0 ? all.length - 2 : Math.floor(all.length * 0.6);
      all.slice(0, half).forEach(function (r) { app.fill(r.getAttribute('data-region'), r.getAttribute('data-orig')); });
      if (q.indexOf('brush') >= 0) {
        app.setMode('brush');
        var canvas = app.canvas, r = canvas.getBoundingClientRect(), cx = r.left + r.width * .5, cy = r.top + r.height * .3;
        canvas.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true, pointerId: 2, isPrimary: true, clientX: cx, clientY: cy }));
        for (var i = 1; i <= 14; i++) canvas.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, pointerId: 2, clientX: cx + i * 4, clientY: cy + i * 8 }));
        canvas.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 2 }));
        app.setMode('region');
      }
      if (q.indexOf('rule') >= 0) document.querySelector('.progress').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
      if (q.indexOf('clearit') >= 0) setTimeout(function () { app.act('clear'); }, 300);
      if (q.indexOf('undoclear') >= 0) setTimeout(function () { app.act('undo'); }, 700);
      if (q.indexOf('saveit') >= 0) setTimeout(function () { app.act('save'); }, 300);
      if (q.indexOf('testopen') >= 0) setTimeout(function () { var b = [].slice.call(document.querySelectorAll('.head-btn')).pop(); b.click(); }, 300);
      if (q.indexOf('compare') >= 0) setTimeout(function () { document.querySelector('.head-btn[data-act="compare"]').click(); }, 300);
      else if (q.indexOf('original') >= 0) setTimeout(function () { document.querySelector('.head-btn[data-act="original"]').click(); }, 300);
    }, 500);
  }
  window.ColorApp = { init: init, selftest: selftest };
})();
