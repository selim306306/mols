/* ===== MOLS Library Portal — admin.js ===== */
(function () {
  'use strict';

  var GH_REPO = 'selim306306/mols';
  var GH_PATH = 'data/portal-data.json';
  var GH_BRANCH = 'main';
  var LS_HASH = 'mols_admin_hash';
  var LS_SALT = 'mols_admin_salt';
  var LS_DRAFT = 'mols_admin_draft';
  var LS_TOKEN = 'mols_gh_token';
  var LS_SESSION = 'mols_admin_session';
  var LS_RES = 'mols_reservations';

  var data = null;       // published data (as loaded)
  var draft = null;      // working copy
  var uploadedBooks = null, uploadedStats = null;

  function $(s) { return document.querySelector(s); }
  function $$(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(function () { t.classList.remove('show'); }, 2400);
  }
  function sha256(text) {
    var enc = new TextEncoder().encode(text);
    return crypto.subtle.digest('SHA-256', enc).then(function (buf) {
      return Array.prototype.map.call(new Uint8Array(buf), function (b) {
        return ('0' + b.toString(16)).slice(-2);
      }).join('');
    });
  }

  /* ================= lock ================= */
  var lockCard = $('#lock-card'), adminArea = $('#admin-area');
  var isSetup = !localStorage.getItem(LS_HASH);

  function initLock() {
    if (sessionStorage.getItem(LS_SESSION) === '1') { unlock(); return; }
    if (isSetup) {
      $('#lock-title').textContent = 'إعداد كلمة السر';
      $('#lock-sub').textContent = 'أول مرة تدخل لوحة التحكم — اختر كلمة سر قوية لا يعرفها غيرك';
      $('#lock-pass2').hidden = false;
      $('#lock-btn').textContent = 'حفظ ودخول';
      $('#lock-pass').autocomplete = 'new-password';
      $('#lock-hint').textContent = 'كلمة السر تُحفظ مشفّرة على جهازك ولا تُرسل لأي مكان.';
    } else {
      $('#lock-hint').textContent = 'نسيت كلمة السر؟ امسح بيانات الموقع من إعدادات المتصفح ثم أعد الإعداد.';
    }
  }
  $('#lock-btn').addEventListener('click', tryUnlock);
  $('#lock-pass').addEventListener('keydown', function (e) { if (e.key === 'Enter') tryUnlock(); });
  $('#lock-pass2').addEventListener('keydown', function (e) { if (e.key === 'Enter') tryUnlock(); });

  function tryUnlock() {
    var p1 = $('#lock-pass').value, p2 = $('#lock-pass2').value;
    var err = $('#lock-error');
    err.textContent = '';
    if (isSetup) {
      if (p1.length < 6) { err.textContent = 'كلمة السر يجب ألا تقل عن 6 أحرف'; return; }
      if (p1 !== p2) { err.textContent = 'كلمتا السر غير متطابقتين'; return; }
      var salt = String(Date.now()) + Math.random().toString(36).slice(2);
      sha256(salt + '::' + p1).then(function (h) {
        localStorage.setItem(LS_SALT, salt);
        localStorage.setItem(LS_HASH, h);
        sessionStorage.setItem(LS_SESSION, '1');
        toast('تم إعداد كلمة السر');
        unlock();
      });
    } else {
      var salt = localStorage.getItem(LS_SALT) || '';
      sha256(salt + '::' + p1).then(function (h) {
        if (h === localStorage.getItem(LS_HASH)) {
          sessionStorage.setItem(LS_SESSION, '1');
          unlock();
        } else {
          err.textContent = 'كلمة السر غير صحيحة';
          $('#lock-pass').select();
        }
      });
    }
  }
  $('#logout-link').addEventListener('click', function (e) {
    e.preventDefault();
    sessionStorage.removeItem(LS_SESSION);
    location.reload();
  });

  function unlock() {
    lockCard.hidden = true;
    adminArea.hidden = false;
    $('#logout-link').hidden = false;
    loadData();
    renderReservations();
  }

  /* ================= data ================= */
  function loadData() {
    var savedDraft = null;
    try { savedDraft = JSON.parse(localStorage.getItem(LS_DRAFT) || 'null'); } catch (x) {}
    fetch('data/portal-data.json?v=' + Date.now()).then(function (r) { return r.json(); }).then(function (d) {
      data = d;
      draft = savedDraft || JSON.parse(JSON.stringify(d));
      fillForms();
      updateDraftStatus();
      var tok = localStorage.getItem(LS_TOKEN);
      if (tok) $('#f-gh-token').value = tok;
    }).catch(function () {
      data = { school: {}, librarian: {}, stats: {}, config: {}, honor: {}, books: [] };
      draft = savedDraft || JSON.parse(JSON.stringify(data));
      fillForms();
    });
  }

  function fillForms() {
    var s = draft.school || {}, l = draft.librarian || {}, st = draft.stats || {},
        h = draft.honor || {}, c = draft.config || {};
    $('#f-school-name').value = s.name || '';
    $('#f-school-short').value = s.shortName || '';
    $('#f-library-days').value = s.libraryDays || '';
    $('#f-principal').value = s.principal || '';
    $('#f-governorate').value = s.governorate || '';
    $('#f-edu-admin').value = s.educationalAdmin || '';
    $('#f-librarian-name').value = l.name || '';
    $('#f-librarian-wa').value = l.whatsapp || '';
    $('#f-books').value = st.books || 0;
    $('#f-loans').value = st.loans || 0;
    $('#f-students').value = st.students || 0;
    $('#f-classes').value = st.classes || 0;
    $('#f-honor-student').value = h.student || '';
    $('#f-honor-class').value = h.klass || '';
    $('#f-honor-week').value = h.week || '';
    $('#f-honor-achievement').value = h.achievement || '';
    $('#f-gemini-key').value = c.geminiKey || '';
    renderDeputies(s.deputies || []);
  }

  function renderDeputies(list) {
    var box = $('#deputies-list');
    box.innerHTML = '';
    (list.length ? list : [{ role: '', name: '' }]).forEach(function (item) {
      var o = (typeof item === 'string') ? { role: '', name: item } : (item || {});
      var row = document.createElement('div');
      row.className = 'deputy-row';
      var roleIn = document.createElement('input');
      roleIn.className = 'dep-role';
      roleIn.value = o.role || '';
      roleIn.placeholder = 'الصفة — مثال: وكيل المرحلة الابتدائية';
      roleIn.addEventListener('input', markDirty);
      var nameIn = document.createElement('input');
      nameIn.className = 'dep-name';
      nameIn.value = o.name || '';
      nameIn.placeholder = 'اسم الوكيل';
      nameIn.addEventListener('input', markDirty);
      var del = document.createElement('button');
      del.type = 'button'; del.className = 'icon-btn'; del.textContent = '×';
      del.title = 'حذف';
      del.addEventListener('click', function () { row.remove(); markDirty(); });
      row.appendChild(roleIn); row.appendChild(nameIn); row.appendChild(del);
      box.appendChild(row);
    });
  }
  $('#add-deputy').addEventListener('click', function () {
    var cur = $$('#deputies-list .deputy-row').map(function (row) {
      return {
        role: row.querySelector('.dep-role').value.trim(),
        name: row.querySelector('.dep-name').value.trim()
      };
    });
    cur.push({ role: '', name: '' });
    renderDeputies(cur);
  });

  /* ================= tabs ================= */
  $$('.admin-tabs button').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('.admin-tabs button').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      $$('.admin-panel').forEach(function (p) { p.classList.remove('on'); });
      $('#panel-' + b.getAttribute('data-tab')).classList.add('on');
    });
  });

  /* ================= draft collection ================= */
  function markDirty() { collect(); updateDraftStatus(); }
  function collect() {
    draft.school = {
      name: $('#f-school-name').value.trim(),
      shortName: $('#f-school-short').value.trim() || 'MOLS',
      principal: $('#f-principal').value.trim(),
      deputies: $$('#deputies-list .deputy-row').map(function (row) {
        var role = row.querySelector('.dep-role').value.trim();
        var name = row.querySelector('.dep-name').value.trim();
        if (!name) return null;
        return role ? { role: role, name: name } : { name: name };
      }).filter(Boolean),
      educationalAdmin: $('#f-edu-admin').value.trim(),
      governorate: $('#f-governorate').value.trim(),
      libraryDays: $('#f-library-days').value.trim()
    };
    draft.librarian = {
      name: $('#f-librarian-name').value.trim(),
      whatsapp: $('#f-librarian-wa').value.trim()
    };
    draft.stats = {
      books: +$('#f-books').value || 0,
      loans: +$('#f-loans').value || 0,
      students: +$('#f-students').value || 0,
      classes: +$('#f-classes').value || 0
    };
    draft.honor = {
      student: $('#f-honor-student').value.trim(),
      klass: $('#f-honor-class').value.trim(),
      week: $('#f-honor-week').value.trim(),
      achievement: $('#f-honor-achievement').value.trim()
    };
    draft.config = { geminiKey: $('#f-gemini-key').value.trim() };
    localStorage.setItem(LS_DRAFT, JSON.stringify(draft));
  }
  function updateDraftStatus() {
    var dirty = JSON.stringify(draft) !== JSON.stringify(data);
    $('#draft-status').textContent = dirty ? 'توجد تعديلات غير منشورة — لا تنسَ النشر' : 'لا توجد تعديلات غير منشورة';
    $('#draft-status').style.color = dirty ? '#b45309' : '';
  }
  $$('#admin-area input, #admin-area select').forEach(function (i) {
    if (i.id === 'f-gh-token') return;
    i.addEventListener('input', markDirty);
  });
  $('#discard-draft').addEventListener('click', function () {
    localStorage.removeItem(LS_DRAFT);
    draft = JSON.parse(JSON.stringify(data));
    fillForms();
    updateDraftStatus();
    toast('تم التراجع');
  });
  $('#clear-honor').addEventListener('click', function () {
    ['f-honor-student', 'f-honor-class', 'f-honor-week', 'f-honor-achievement'].forEach(function (id) { $('#' + id).value = ''; });
    markDirty();
  });

  /* ================= upload from app ================= */
  var zone = $('#upload-zone'), fileInput = $('#upload-file');
  zone.addEventListener('click', function () { fileInput.click(); });
  fileInput.addEventListener('change', function () {
    var f = fileInput.files[0];
    if (!f) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var j = JSON.parse(reader.result);
        var mapped = mapAppExport(j);
        uploadedBooks = mapped.books;
        uploadedStats = mapped.stats;
        var pv = $('#upload-preview');
        pv.hidden = false;
        pv.innerHTML = '<ul>' +
          '<li>كتب مكتشفة: <strong>' + mapped.books.length + '</strong></li>' +
          (mapped.stats.students != null ? '<li>طلاب: <strong>' + mapped.stats.students + '</strong></li>' : '') +
          (mapped.stats.loans != null ? '<li>عمليات إعارة: <strong>' + mapped.stats.loans + '</strong></li>' : '') +
          (mapped.stats.classes != null ? '<li>فصول: <strong>' + mapped.stats.classes + '</strong></li>' : '') +
          (mapped.warnings.length ? '<li class="danger">' + mapped.warnings.map(esc).join('، ') + '</li>' : '') +
          '</ul>';
        $('#apply-upload').hidden = mapped.books.length === 0;
      } catch (x) {
        toast('الملف غير صالح — تأكد أنه ملف JSON من التطبيق');
      }
    };
    reader.readAsText(f);
  });
  function pick(obj, keys) {
    for (var i = 0; i < keys.length; i++) {
      if (obj[keys[i]] != null && obj[keys[i]] !== '') return obj[keys[i]];
    }
    return '';
  }
  function mapAppExport(j) {
    var warnings = [];
    var rawBooks = j.books || j['الكتب'] || j.inventory || j.libraryBooks ||
      (j.data && (j.data.books || j.data['الكتب'])) || [];
    if (!Array.isArray(rawBooks)) { rawBooks = []; warnings.push('لم يُعثر على قائمة كتب في الملف'); }
    var books = rawBooks.map(function (b0) {
      var b = (b0 && typeof b0.v === 'object' && b0.v) ? Object.assign({}, b0, b0.v) : (b0 || {});
      return {
        title: String(pick(b, ['title', 'العنوان', 'اسم الكتاب', 'bookTitle', 'name'])).trim(),
        author: String(pick(b, ['author', 'المؤلف', 'التأليف'])).trim(),
        topic: String(pick(b, ['topic', 'القسم', 'التصنيف', 'الموضوع', 'category', 'section'])).trim(),
        cover: String(pick(b, ['cover', 'الغلاف', 'coverUrl', 'image'])).trim(),
        generalNo: String(pick(b, ['generalNo', 'الرقم العام', 'رقم اليومية', 'accessionNo', 'number', 'no'])).trim(),
        shelf: String(pick(b, ['shelf', 'الرف', 'الموقع', 'location'])).trim(),
        summary: String(pick(b, ['summary', 'الملخص', 'نبذة', 'description'])).trim()
      };
    }).filter(function (b) { return b.title; });
    var stats = {};
    var students = j.students || j.people || j['الطلاب'] || (j.data && j.data.students);
    if (Array.isArray(students)) stats.students = students.length;
    else if (typeof students === 'number') stats.students = students;
    var loans = j.loans || j['الإعارات'] || j.borrowings || (j.data && j.data.loans);
    if (Array.isArray(loans)) stats.loans = loans.length;
    else if (typeof loans === 'number') stats.loans = loans;
    var classes = j.classes || j['الفصول'] || (j.data && j.data.classes);
    if (Array.isArray(classes)) stats.classes = classes.length;
    else if (typeof classes === 'number') stats.classes = classes;
    stats.books = books.length;
    return { books: books, stats: stats, warnings: warnings };
  }
  $('#apply-upload').addEventListener('click', function () {
    if (!uploadedBooks) return;
    draft.books = uploadedBooks;
    var st = draft.stats || {};
    st.books = uploadedStats.books || 0;
    if (uploadedStats.students != null) st.students = uploadedStats.students;
    if (uploadedStats.loans != null) st.loans = uploadedStats.loans;
    if (uploadedStats.classes != null) st.classes = uploadedStats.classes;
    draft.stats = st;
    fillForms();
    markDirty();
    toast('اعتُمدت البيانات — انشرها لتظهر على الموقع');
  });

  /* ================= reservations ================= */
  function getRes() {
    try { return JSON.parse(localStorage.getItem(LS_RES) || '[]'); } catch (x) { return []; }
  }
  function setRes(list) {
    localStorage.setItem(LS_RES, JSON.stringify(list));
    renderReservations();
  }
  var STATUS = { pending: ['قيد الانتظار', 'badge-pending'], ready: ['تم التجهيز', 'badge-ready'], done: ['تم التسليم', 'badge-done'] };
  function renderReservations() {
    var list = getRes().slice().reverse();
    var wrap = $('#res-table-wrap');
    $('#res-count').textContent = list.length ? '(' + list.length + ')' : '';
    if (!list.length) { wrap.innerHTML = '<p class="muted">لا توجد حجوزات مسجلة على هذا الجهاز بعد.</p>'; return; }
    var html = '<table class="res-table"><thead><tr><th>الكتاب</th><th>الاسم</th><th>الصف</th><th>النوع</th><th>التاريخ</th><th>الحالة</th><th></th></tr></thead><tbody>';
    list.forEach(function (r) {
      var st = STATUS[r.status] || STATUS.pending;
      html += '<tr>' +
        '<td>' + esc(r.book) + '</td>' +
        '<td>' + esc(r.name) + '</td>' +
        '<td>' + esc(r.klass || '—') + '</td>' +
        '<td>' + esc(r.type) + '</td>' +
        '<td style="white-space:nowrap">' + esc(r.date) + '</td>' +
        '<td><span class="badge ' + st[1] + '">' + st[0] + '</span></td>' +
        '<td style="white-space:nowrap">' +
          '<button class="icon-btn" data-res-next="' + r.ts + '" title="الحالة التالية" style="width:auto;padding:0 10px;font-size:12.5px">تقدّم</button> ' +
          '<button class="icon-btn" data-res-del="' + r.ts + '" title="حذف">×</button>' +
        '</td></tr>';
    });
    wrap.innerHTML = html + '</tbody></table>';
    $$('[data-res-next]').forEach(function (b) {
      b.addEventListener('click', function () {
        var ts = +b.getAttribute('data-res-next');
        var list = getRes();
        var r = list.find(function (x) { return x.ts === ts; });
        if (!r) return;
        r.status = r.status === 'pending' ? 'ready' : r.status === 'ready' ? 'done' : 'pending';
        setRes(list);
      });
    });
    $$('[data-res-del]').forEach(function (b) {
      b.addEventListener('click', function () {
        var ts = +b.getAttribute('data-res-del');
        setRes(getRes().filter(function (x) { return x.ts !== ts; }));
      });
    });
  }
  $('#res-clear-done').addEventListener('click', function () {
    setRes(getRes().filter(function (r) { return r.status !== 'done'; }));
    toast('حُذفت الحجوزات المُسلَّمة');
  });
  $('#res-csv').addEventListener('click', function () {
    var list = getRes();
    if (!list.length) { toast('لا توجد حجوزات'); return; }
    var rows = [['الكتاب', 'الاسم', 'الصف', 'النوع', 'التاريخ', 'الحالة']];
    list.forEach(function (r) {
      rows.push([r.book, r.name, r.klass || '', r.type, r.date, (STATUS[r.status] || STATUS.pending)[0]]);
    });
    var csv = '﻿' + rows.map(function (r) {
      return r.map(function (c) { return '"' + String(c).replace(/"/g, '""') + '"'; }).join(',');
    }).join('\r\n');
    downloadFile('حجوزات-المكتبة.csv', new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  });

  /* ================= publish ================= */
  function downloadFile(name, blob) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
  }
  $('#download-json').addEventListener('click', function () {
    collect();
    downloadFile('portal-data.json', new Blob([JSON.stringify(draft, null, 2)], { type: 'application/json' }));
    toast('نُزّل الملف — أرسله على واتساب ليُنشر');
  });
  $('#f-gh-token').addEventListener('input', function (e) {
    localStorage.setItem(LS_TOKEN, e.target.value.trim());
  });
  $('#publish-gh').addEventListener('click', function () {
    var token = $('#f-gh-token').value.trim();
    var status = $('#publish-status');
    if (!token) { status.textContent = 'أدخل مفتاح GitHub أولاً'; return; }
    collect();
    status.textContent = 'جارٍ النشر…';
    var content = JSON.stringify(draft, null, 2);
    var b64 = btoa(unescape(encodeURIComponent(content)));
    var api = 'https://api.github.com/repos/' + GH_REPO + '/contents/' + GH_PATH;
    fetch(api + '?ref=' + GH_BRANCH, { headers: { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json' } })
      .then(function (r) { return r.status === 404 ? {} : r.json(); })
      .then(function (existing) {
        return fetch(api, {
          method: 'PUT',
          headers: { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json', 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: 'تحديث بيانات بوابة المكتبة من لوحة التحكم',
            content: b64,
            branch: GH_BRANCH,
            sha: existing.sha
          })
        });
      })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        data = JSON.parse(JSON.stringify(draft));
        localStorage.removeItem(LS_DRAFT);
        updateDraftStatus();
        status.textContent = 'تم النشر بنجاح — ستظهر التعديلات على الموقع خلال دقيقة تقريباً.';
        toast('تم النشر');
      })
      .catch(function (x) {
        status.textContent = 'فشل النشر (' + x.message + ') — تأكد من المفتاح وصلاحياته، أو استخدم طريقة تنزيل الملف.';
      });
  });


  /* ---------- live site stats (read-only, from Worker KV) ---------- */
  var STATS_URL = 'https://fehras-ai.selim30630.workers.dev';
  var SEC_NAMES = { catalog: 'الفهرس', reserve: 'الحجز', ai: 'المساعد الذكي', about: 'عن المدرسة', honor: 'لوحة الشرف' };
  function loadLiveStats() {
    var box = $('#ls-total');
    if (!box) return;
    fetch(STATS_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mode: 'mols-stats', op: 'read' })
    }).then(function (r) { return r.json(); }).then(function (s) {
      if (!s || typeof s.total !== 'number') return;
      $('#ls-total').value = s.total;
      $('#ls-uniq').value = s.uniq;
      $('#ls-today').value = s.today;
      $('#ls-week').value = s.week;
      $('#ls-reserve').value = s.reserve;
      $('#ls-ai').value = s.ai;
      var secs = s.sections || {};
      var parts = Object.keys(secs).map(function (k) { return (SEC_NAMES[k] || k) + ': ' + secs[k]; });
      $('#ls-secs').textContent = 'الأقسام الأكثر فتحاً: ' + (parts.length ? parts.join('، ') : 'لا بيانات بعد');
    }).catch(function () {
      $('#ls-secs').textContent = 'تعذّر جلب الإحصائيات الآن — تحقق من الاتصال.';
    });
  }
  var lsBtn = $('#ls-refresh');
  if (lsBtn) lsBtn.addEventListener('click', loadLiveStats);
  loadLiveStats();

  initLock();
})();
