/* ===== استيراد الكتب — صفحة الأدمن (تستخدم ImportCore + نفس دخول Google + نفس نشر portal-data.json) ===== */
(function () {
  'use strict';

  var CFG = (window.SITE && window.SITE.config) || {};
  var GH_REPO = CFG.repo || '';
  var GH_PATH = 'data/portal-data.json';
  var GH_BRANCH = 'main';
  var SKEY = function (n) { return window.SITE ? window.SITE.key(n) : 'site_' + n; };
  var LS_TOKEN = SKEY('gh_token');

  var CORE = window.ImportCore;
  var parsed = null;   // نتيجة buildBooks
  var fileInfo = '';

  function $(s) { return document.querySelector(s); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function msg(sel, text, kind) {
    var el = $(sel);
    el.textContent = text || '';
    el.className = 'imp-msg' + (kind ? ' ' + kind : '');
  }

  /* ================= 1) الدخول ================= */
  var lockCard = $('#lock-card'), area = $('#imp-area');
  var FBX = null;

  function initLock() {
    FBX = window.PortalFB;
    $('#lock-hint').textContent = 'الدخول بحساب Google الخاص بأمين المكتبة فقط.';
    if (!FBX || !FBX.enabled) {
      $('#lock-btn').disabled = true;
      $('#lock-error').textContent = 'الصفحة غير مفعّلة بعد: خدمة Firebase لم تُضبط لهذه المدرسة.';
      return;
    }
    FBX.ready.then(function (ok) {
      if (!ok) { $('#lock-error').textContent = 'تعذّر الاتصال بالخدمة.'; return; }
      FBX.admin.onAuth(function (u) {
        if (!u) { lockCard.hidden = false; area.hidden = true; return; }
        lockCard.hidden = true;
        area.hidden = false;
      });
    }).catch(function () { $('#lock-error').textContent = 'تعذّر الاتصال بالخدمة.'; });
  }

  $('#lock-btn').addEventListener('click', function () {
    $('#lock-error').textContent = '';
    if (FBX && FBX.enabled) {
      FBX.admin.signIn().catch(function (e) {
        if (e && e.code !== 'auth/popup-closed-by-user') $('#lock-error').textContent = 'تعذّر تسجيل الدخول.';
      });
    }
  });

  /* ================= 2) قراءة الملف ================= */
  var drop = $('#drop'), fileInput = $('#file');

  $('#pick').addEventListener('click', function () { fileInput.click(); });
  drop.addEventListener('click', function (e) { if (e.target === drop) fileInput.click(); });
  ['dragenter', 'dragover'].forEach(function (t) {
    drop.addEventListener(t, function (e) { e.preventDefault(); drop.classList.add('over'); });
  });
  ['dragleave', 'drop'].forEach(function (t) {
    drop.addEventListener(t, function (e) { e.preventDefault(); drop.classList.remove('over'); });
  });
  drop.addEventListener('drop', function (e) {
    var f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (f) handleFile(f);
  });
  fileInput.addEventListener('change', function () {
    if (fileInput.files && fileInput.files[0]) handleFile(fileInput.files[0]);
  });

  function handleFile(file) {
    $('#fname').textContent = file.name;
    msg('#file-msg', 'جارٍ قراءة الملف…');
    $('#preview-step').hidden = true;
    $('#done-step').hidden = true;
    parsed = null;

    CORE.readFile(file, window.DOMParser).then(function (out) {
      fileInfo = (out.kind === 'xlsx' ? 'Excel' : 'CSV') + ' — ' + file.name;
      var res = CORE.buildBooks(out.rows);
      parsed = res;
      if (!res.books.length && !res.problems.length) {
        msg('#file-msg', 'الملف فاضي أو مش فيه صفوف بيانات. اتأكد إن الكتب في أول شيت.', 'err');
        return;
      }
      msg('#file-msg', 'تمت القراءة. راجع الأرقام تحت قبل الحفظ.');
      render(res);
      $('#preview-step').hidden = false;
      $('#save').disabled = res.books.length === 0;
      $('#save-note').textContent = res.books.length ? '' : 'مفيش صف سليم يتحفظ.';
      $('#preview-step').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }).catch(function (e) {
      var m = e && e.message === 'xls-old'
        ? 'صيغة .xls القديمة مش مدعومة. افتح الملف في Excel واعمله «حفظ باسم» بصيغة .xlsx أو CSV.'
        : 'مش قادر أقرا الملف (' + (e && e.message ? e.message : 'خطأ') + '). جرّب تصدّره CSV من فهرس.';
      msg('#file-msg', m, 'err');
    });
  }

  /* ================= 3) المعاينة ================= */
  var LABEL = {
    title: 'العنوان', author: 'المؤلف', topic: 'التصنيف', generalNo: 'الرقم العام',
    copies: 'النسخ', status: 'الحالة', shelf: 'الرف', summary: 'الملخص'
  };
  var ORDER = ['title', 'author', 'topic', 'generalNo', 'copies', 'status', 'shelf', 'summary'];

  function render(res) {
    var skipped = res.problems.filter(function (p) { return !p.warn; }).length;
    var warned = res.problems.length - skipped;
    var facts = [
      { n: res.books.length, t: 'كتاب جاهز للحفظ' },
      { n: skipped, t: 'سطر مش هيتحفظ', k: skipped ? 'bad' : '' }
    ];
    if (warned) facts.push({ n: warned, t: 'سطر هيتحفظ مع تنبيه', k: 'warn' });
    facts.push({ n: res.emptyRows, t: 'سطر فاضي (اتخطى)' });
    facts.push({ n: res.totalRows, t: 'إجمالي الصفوف في الملف' });
    $('#facts').innerHTML = facts.map(function (f) {
      return '<div class="imp-fact ' + (f.k || '') + '"><b>' + f.n + '</b>' + f.t + '</div>';
    }).join('');

    var cols = ORDER.filter(function (f) { return res.columns[f] != null; }).map(function (f) {
      return '<code>' + LABEL[f] + '</code>';
    });
    var html = 'الأعمدة اللي اتفهمت: ' + (cols.length ? cols.join(' ') : 'مفيش');
    if (res.unknownColumns && res.unknownColumns.length) {
      html += '<br>أعمدة اتخطت (مش معروفة): ' + res.unknownColumns.map(function (c) { return esc(c); }).join('، ');
    }
    if (res.missing && res.missing.length) {
      html += '<br>أعمدة ناقصة: ' + res.missing.map(function (c) { return LABEL[c] || c; }).join('، ');
    }
    $('#cols').innerHTML = html;

    if (res.problems.length) {
      var rows = res.problems.slice(0, 40).map(function (p) {
        return '<tr><td class="num">' + p.line + '</td><td class="why">' + esc(p.why) + (p.warn ? ' <span class="imp-warn">(هيتحفظ)</span>' : '') + '</td><td>' +
          esc((p.row || []).join(' | ').slice(0, 120)) + '</td></tr>';
      }).join('');
      $('#problems').innerHTML = '<thead><tr><th>السطر</th><th>المشكلة</th><th>محتوى السطر</th></tr></thead><tbody>' + rows + '</tbody>';
      if (res.problems.length > 40) {
        $('#problems').querySelector('tbody').insertAdjacentHTML('beforeend',
          '<tr><td colspan="3">و' + (res.problems.length - 40) + ' سطر كمان فيه مشاكل…</td></tr>');
      }
      $('#problems-block').hidden = false;
    } else {
      $('#problems-block').hidden = true;
    }

    var show = res.books.slice(0, 20).map(function (b) {
      return '<tr><td>' + esc(b.title) + '</td><td>' + esc(b.author) + '</td><td>' + esc(b.topic) + '</td>' +
        '<td class="num">' + esc(b.generalNo) + '</td><td class="num">' + b.copies + '</td><td>' + esc(b.status) + '</td></tr>';
    }).join('');
    $('#books').innerHTML = '<thead><tr><th>العنوان</th><th>المؤلف</th><th>التصنيف</th><th>الرقم العام</th><th>النسخ</th><th>الحالة</th></tr></thead><tbody>' +
      show + (res.books.length > 20 ? '<tr><td colspan="6">و' + (res.books.length - 20) + ' كتاب كمان…</td></tr>' : '') + '</tbody>';

    var tok = localStorage.getItem(LS_TOKEN);
    if (!tok) {
      if (!$('#f-token')) {
        $('#save').insertAdjacentHTML('beforebegin',
          '<div class="imp-token" id="f-token"><span>مفتاح النشر (GitHub):</span>' +
          '<input type="password" id="f-token-in" placeholder="الصق المفتاح — يتخزن على الجهاز بس" autocomplete="off">' +
          '</div>');
        $('#f-token-in').addEventListener('input', function (e) {
          if (e.target.value.trim()) localStorage.setItem(LS_TOKEN, e.target.value.trim());
        });
      }
    } else if ($('#f-token')) {
      $('#f-token').remove();
    }
  }

  /* ================= 4) الحفظ والنشر ================= */
  function b64(str) { return btoa(unescape(encodeURIComponent(str))); }

  function keyOf(b) {
    return String(b.generalNo || '').trim() || ('t:' + String(b.title || '').trim());
  }

  function mergeBooks(published, incoming, mode) {
    if (mode === 'replace') return incoming.slice();
    var out = (published || []).slice();
    var idx = {};
    out.forEach(function (b, i) { idx[keyOf(b)] = i; });
    var added = 0, updated = 0;
    incoming.forEach(function (b) {
      var k = keyOf(b);
      if (idx[k] != null) { out[idx[k]] = b; updated++; }
      else { idx[k] = out.length; out.push(b); added++; }
    });
    return { books: out, added: added, updated: updated };
  }

  $('#save').addEventListener('click', function () {
    if (!parsed || !parsed.books.length) return;
    var token = (($('#f-token-in') && $('#f-token-in').value.trim()) || localStorage.getItem(LS_TOKEN) || '').trim();
    if (!token) { msg('#save-msg', 'محتاج مفتاح النشر الأول (بيتحفظ على جهازك مرة واحدة).', 'err'); return; }
    var mode = (document.querySelector('input[name=mode]:checked') || {}).value || 'merge';
    var btn = $('#save');
    btn.disabled = true;
    msg('#save-msg', 'جارٍ الحفظ…');

    var api = 'https://api.github.com/repos/' + GH_REPO + '/contents/' + GH_PATH;
    var headers = { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json' };

    fetch('../' + GH_PATH + '?t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : { books: [] }; })
      .then(function (live) {
        var published = live && Array.isArray(live.books) ? live.books : [];
        var m = mergeBooks(published, parsed.books, mode);
        var books = Array.isArray(m) ? m : m.books;
        var data = live && typeof live === 'object' ? live : {};
        data.books = books;
        data.stats = data.stats || {};
        data.stats.books = books.length;
        data.stats.loans = data.stats.loans || 0;
        data.stats.students = data.stats.students || 0;
        data.stats.classes = data.stats.classes || 0;

        return fetch(api + '?ref=' + GH_BRANCH, { headers: headers })
          .then(function (r) { return r.status === 404 ? {} : r.json(); })
          .then(function (existing) {
            return fetch(api, {
              method: 'PUT',
              headers: Object.assign({ 'Content-Type': 'application/json' }, headers),
              body: JSON.stringify({
                message: 'استيراد ' + parsed.books.length + ' كتاب من فهرس',
                content: b64(JSON.stringify(data, null, 2)),
                branch: GH_BRANCH,
                sha: existing.sha
              })
            });
          })
          .then(function (r) {
            if (!r.ok) throw new Error('HTTP ' + r.status);
            return { total: books.length, added: Array.isArray(m) ? parsed.books.length : m.added, updated: Array.isArray(m) ? 0 : m.updated };
          });
      })
      .then(function (out) {
        if (FBX && FBX.admin && FBX.admin.log) {
          FBX.admin.log('import-books', 'added=' + out.added + ' total=' + out.total).catch(function () {});
        }
        $('#done-facts').innerHTML =
          '<div class="imp-fact"><b>' + out.total + '</b>كتاب في الفهرس الآن</div>' +
          '<div class="imp-fact"><b>' + out.added + '</b>كتاب جديد اتضاف</div>' +
          (out.updated ? '<div class="imp-fact"><b>' + out.updated + '</b>كتاب اتحدّث</div>' : '') +
          (parsed.problems.length ? '<div class="imp-fact bad"><b>' + parsed.problems.length + '</b>سطر اتخطى</div>' : '');
        $('#done-note').textContent = 'النشر بياخد من دقيقة لدقيقتين لحد ما يظهر على الموقع. بعدها الفهرس والإحصاءات والمساعد الذكي بيشتغلوا لوحدهم.';
        $('#preview-step').hidden = true;
        $('#done-step').hidden = false;
        $('#done-step').scrollIntoView({ behavior: 'smooth', block: 'start' });
      })
      .catch(function (x) {
        msg('#save-msg', 'فشل الحفظ (' + (x && x.message ? x.message : 'خطأ') + '). اتأكد من مفتاح النشر والإنترنت وجرّب تاني — مفيش حاجة اتغيرت على الموقع.', 'err');
        btn.disabled = false;
      });
  });

  /* ================= تشغيل ================= */
  if (!CORE) {
    msg('#file-msg', 'ملف الاستيراد لم يُحمّل — أعد تحميل الصفحة.', 'err');
  }
  if (window.PortalFB) initLock(); else window.addEventListener('portalfb', initLock);
})();
