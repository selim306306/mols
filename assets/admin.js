/* ===== Library Portal — admin.js (shared; reads site/school.config.js) ===== */
(function () {
  'use strict';

  var CFG = (window.SITE && window.SITE.config) || {};
  var GH_REPO = CFG.repo || '';
  var SKEY = function (n) { return window.SITE ? window.SITE.key(n) : 'site_' + n; };
  var GH_PATH = 'data/portal-data.json';
  var GH_BRANCH = 'main';
  var LS_DRAFT = SKEY('admin_draft');
  var LS_TOKEN = SKEY('gh_token');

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
  /* ================= sign-in (Google, owner only) ================= */
  var lockCard = $('#lock-card'), adminArea = $('#admin-area');
  var FBX = null;
  function lockMsg(t) { $('#lock-error').textContent = t || ''; }
  function initLock() {
    FBX = window.PortalFB;
    $('#lock-hint').textContent = 'الدخول بحساب Google الخاص بأمين المكتبة فقط. لا توجد كلمة سر في الموقع.';
    if (!FBX || !FBX.enabled) { $('#lock-btn').disabled = true; lockMsg('لوحة التحكم غير مفعّلة بعد: خدمة Firebase لم تُضبط لهذه المدرسة.'); return; }
    FBX.ready.then(function (ok) {
      if (!ok) { lockMsg('تعذّر الاتصال بالخدمة.'); return; }
      FBX.admin.onAuth(function (u) {
        if (!u) { lockCard.hidden = false; adminArea.hidden = true; return; }
        // prove the account is the registered owner: only the owner can read all holds
        FBX.admin.list().then(function () { unlock(); }).catch(function () {
          lockMsg('هذا الحساب (' + u.email + ') غير مسجّل كمدير لهذه المكتبة.');
          FBX.admin.signOut();
        });
      });
    });
  }
  $('#lock-btn').addEventListener('click', function () {
    lockMsg(''); FBX = FBX || window.PortalFB;
    if (FBX && FBX.enabled) FBX.admin.signIn().catch(function (e) { if (e && e.code !== 'auth/popup-closed-by-user') lockMsg('تعذّر تسجيل الدخول.'); });
  });
  $('#logout-link').addEventListener('click', function (e) {
    e.preventDefault();
    if (FBX && FBX.enabled) FBX.admin.signOut().then(function () { location.reload(); }); else location.reload();
  });

  function unlock() {
    lockCard.hidden = true;
    adminArea.hidden = false;
    $('#logout-link').hidden = false;
    loadData();
    renderReservations();
    loadHoldSetting();
    loadAskLog();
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
    $('#f-classes-count').value = st.classes || 0;
    $('#f-honor-student').value = h.student || '';
    $('#f-honor-class').value = h.klass || '';
    $('#f-honor-week').value = h.week || '';
    $('#f-honor-achievement').value = h.achievement || '';
    $('#f-gemini-key').value = c.geminiKey || '';
    var cg = (Array.isArray(c.classes) && c.classes.length) ? c.classes : (CFG.classes || []);
    var cs = (Array.isArray(c.sections) && c.sections.length) ? c.sections : (CFG.sections || []);
    $('#f-classes').value = cg.join('\n');
    $('#f-sections').value = cs.join(', ');
    $('#f-contest').checked = (typeof c.contest === 'boolean') ? c.contest : !(CFG.features && CFG.features.contest === false);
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
      shortName: $('#f-school-short').value.trim() || (CFG.school && CFG.school.shortName) || '',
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
      classes: +$('#f-classes-count').value || 0
    };
    draft.honor = {
      student: $('#f-honor-student').value.trim(),
      klass: $('#f-honor-class').value.trim(),
      week: $('#f-honor-week').value.trim(),
      achievement: $('#f-honor-achievement').value.trim()
    };
    draft.config = {
      geminiKey: $('#f-gemini-key').value.trim(),
      classes: $('#f-classes').value.split('\n').map(function (x) { return x.trim(); }).filter(Boolean),
      sections: $('#f-sections').value.split(/[,،]/).map(function (x) { return x.trim(); }).filter(Boolean),
      contest: !!$('#f-contest').checked
    };
    localStorage.setItem(LS_DRAFT, JSON.stringify(draft));
  }
  function updateDraftStatus() {
    var dirty = JSON.stringify(draft) !== JSON.stringify(data);
    $('#draft-status').textContent = dirty ? 'توجد تعديلات غير منشورة — لا تنسَ النشر' : 'لا توجد تعديلات غير منشورة';
    $('#draft-status').style.color = dirty ? '#b45309' : '';
  }
  $$('#admin-area input, #admin-area select, #admin-area textarea').forEach(function (i) {
    if (i.id === 'f-gh-token' || i.id === 'f-hold-days') return;
    i.addEventListener('input', markDirty);
    i.addEventListener('change', markDirty);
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
  var STATUS = { pending: ['قيد الانتظار', 'badge-pending'], ready: ['تم التجهيز', 'badge-ready'], done: ['تم التسليم', 'badge-done'] };
  var NEXT = { pending: 'ready', ready: 'done', done: 'pending' };
  var rows = [];
  function fmt(t) { var ms = t && t.toMillis ? t.toMillis() : +t; return ms ? new Date(ms).toLocaleDateString('ar-EG', { day: 'numeric', month: 'short' }) : '—'; }
  function loadRows() {
    return FBX.admin.list().then(function (l) {
      rows = [];
      l.forEach(function (h) { (h.items || []).forEach(function (it) { rows.push({ key: h.key, name: h.name, klass: h.klass, it: it }); }); });
      return rows;
    });
  }
  function renderReservations() {
    var wrap = $('#res-table-wrap');
    if (!FBX || !FBX.enabled) { wrap.innerHTML = '<p class="muted">خدمة الحجز غير مفعّلة بعد.</p>'; return; }
    loadRows().then(function (list) {
      $('#res-count').textContent = list.length ? '(' + list.length + ')' : '';
      if (!list.length) { wrap.innerHTML = '<p class="muted">لا توجد حجوزات حاليًا.</p>'; return; }
      var html = '<table class="res-table"><thead><tr><th>الكتاب</th><th>الاسم</th><th>الصف</th><th>ينتهي</th><th>الحالة</th><th></th></tr></thead><tbody>';
      list.forEach(function (r, i) {
        var st = STATUS[r.it.status] || STATUS.pending;
        html += '<tr><td>' + esc(r.it.title) + '</td><td>' + esc(r.name) + '</td><td>' + esc(r.klass) + '</td>' +
          '<td style="white-space:nowrap">' + fmt(r.it.expiresAt) + '</td>' +
          '<td><span class="badge ' + st[1] + '">' + st[0] + '</span></td>' +
          '<td style="white-space:nowrap"><button class="icon-btn" data-res-next="' + i + '" style="width:auto;padding:0 10px;font-size:12.5px;min-height:44px">تقدّم</button> ' +
          '<button class="icon-btn" data-res-del="' + i + '" title="حذف" style="min-height:44px;min-width:44px">×</button></td></tr>';
      });
      wrap.innerHTML = html + '</tbody></table>';
      $$('[data-res-next]').forEach(function (b) { b.addEventListener('click', function () {
        var r = rows[+b.getAttribute('data-res-next')];
        FBX.admin.setStatus(r.key, r.it.bookId, NEXT[r.it.status] || 'ready').then(renderReservations).catch(function () { toast('تعذّر التحديث'); });
      }); });
      $$('[data-res-del]').forEach(function (b) { b.addEventListener('click', function () {
        var r = rows[+b.getAttribute('data-res-del')];
        FBX.admin.removeItem(r.key, r.it.bookId).then(renderReservations).catch(function () { toast('تعذّر الحذف'); });
      }); });
    }).catch(function () { wrap.innerHTML = '<p class="muted">تعذّرت قراءة الحجوزات.</p>'; });
  }
  $('#res-clear-done').addEventListener('click', function () {
    FBX.admin.purgeDone().then(function (n) { toast('حُذف ' + n + ' من المُسلَّمة'); renderReservations(); });
  });
  $('#res-purge').addEventListener('click', function () {
    FBX.admin.purgeExpired().then(function (n) { toast('أُلغي ' + n + ' حجزًا منتهيًا'); renderReservations(); });
  });
  function loadHoldSetting() {
    FBX.admin.getSettings().then(function (s) { $('#f-hold-days').value = s.holdWorkingDays; });
  }
  $('#save-hold').addEventListener('click', function () {
    FBX.admin.saveSettings($('#f-hold-days').value).then(function (d) { $('#f-hold-days').value = d; toast('حُفظت المدة: ' + d + ' أيام عمل'); }).catch(function () { toast('تعذّر الحفظ'); });
  });
  $('#res-csv').addEventListener('click', function () {
    if (!rows.length) { toast('لا توجد حجوزات'); return; }
    var out = [['الكتاب', 'الاسم', 'الصف', 'ينتهي', 'الحالة']];
    rows.forEach(function (r) { out.push([r.it.title, r.name, r.klass, fmt(r.it.expiresAt), (STATUS[r.it.status] || STATUS.pending)[0]]); });
    var csv = '\ufeff' + out.map(function (r) { return r.map(function (c) { return '"' + String(c).replace(/"/g, '""') + '"'; }).join(','); }).join('\r\n');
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
      body: JSON.stringify(Object.assign({ mode: 'mols-stats', op: 'read' }, CFG.workerSite ? { site: CFG.workerSite } : {}))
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


  /* ================= أسئلة المساعد الذكي واستخدام الذكاء الاصطناعي (لأمين المكتبة فقط) =================
     القراءة من Cloudflare Analytics Engine عن طريق العامل، وبوابة الدخول رمز Firebase لحساب أمين المكتبة:
     العامل يتأكد من الرمز عند Firebase نفسه (قواعد Firestore) قبل أن يرجّع أي سؤال. لا سر في أي ملف عام. */
  var AQ_LABEL = {
    'ai-books': ['ردّ بكتب', 'b-ok'], 'ai-none': ['رد بدون كتب', 'b-none'], 'rule': ['رد قاعدة', 'b-none'],
    'fail': ['فشل الرد', 'b-err'], 'busy-ip': ['حد الجهاز', 'b-err'], 'busy-cap': ['حد يومي', 'b-err'],
    'guard': ['سؤال مرفوض', 'b-err'], 'nocatalog': ['فهرس فاضي', 'b-err'], 'error': ['خطأ', 'b-err'], 'long': ['سؤال طويل', 'b-err']
  };
  var AQ_USE = { assistant: 'المساعد الذكي', translate: 'ترجمة رد المساعد', contest: 'توليد أسئلة المسابقة', 'contest-verify': 'مراجعة أسئلة المسابقة', probe: 'تشخيص', ai: 'استخدام آخر' };
  var AQ_STOP = {};
  ('في من على عن الى إلى ما ماذا هل هو هي انا أنا عايز عاوز اريد أريد كتاب كتب عندك عندكم فيه فيها from the a an is of for to and in what who book books about me my do you have any there le la les des un une que qui el los las una de hay ich der die das und ein eine ist was gibt').split(' ').forEach(function (w) { AQ_STOP[w] = 1; });
  var AQ = { rows: [], prov: [], votes: {}, at: '' };
  function aqEsc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function aqDate(ts) {
    try { var d = new Date(String(ts).replace(' ', 'T') + 'Z'); return d.toLocaleString('ar-EG-u-nu-latn', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }); }
    catch (e) { return String(ts || ''); }
  }
  function aqToken() {
    var F = window.PortalFB;
    if (!F || !F.admin || !F.admin.token) return Promise.resolve('');
    try { return Promise.resolve(F.admin.token()).catch(function () { return ''; }); } catch (e) { return Promise.resolve(''); }
  }
  function loadAskLog() {
    var wrap = $('#aq-table-wrap');
    if (!wrap) return;
    wrap.innerHTML = '<p class="muted">جارٍ التحميل…</p>';
    aqToken().then(function (idt) {
      if (!idt) throw new Error('auth');
      return fetch(STATS_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mode: 'mols-stats', op: 'aqlog', idt: idt }) })
        .then(function (r) { return r.json().then(function (j) { return { st: r.status, j: j }; }); });
    }).then(function (res) {
      var j = res.j || {};
      if (res.st !== 200 || j.ok !== true) throw new Error(j.why || 'fail');
      AQ.rows = j.asks || []; AQ.prov = j.prov || []; AQ.votes = {}; AQ.at = j.at || '';
      (j.fb || []).forEach(function (r) {
        var k = r.aid; if (!k) return;
        AQ.votes[k] = AQ.votes[k] || { up: 0, dn: 0 };
        var n = Number(r.n) || 0;
        if (String(r.v) === '1') AQ.votes[k].up += n; else AQ.votes[k].dn += n;
      });
      aqRender();
    }).catch(function (e) {
      var m = e && e.message;
      wrap.innerHTML = '<p class="muted">' + (m === 'auth' ? 'لازم الدخول بحساب أمين المكتبة لعرض الأسئلة.' : m === 'op' ? 'خدمة السجل غير مفعّلة بعد على الخادم.' : 'تعذّر تحميل سجل الأسئلة الآن — جرّب «تحديث».') + '</p>';
    });
  }
  function aqRender() {
    var rows = AQ.rows || [], noRes = 0, msSum = 0, msN = 0, up = 0, dn = 0, words = {};
    rows.forEach(function (r) {
      var nb = Number(r.nbooks) || 0;
      if (!nb) noRes++;
      var ms = Number(r.ms) || 0; if (ms > 0) { msSum += ms; msN++; }
      var v = AQ.votes[r.aid]; if (v) { up += v.up; dn += v.dn; }
      String(r.q || '').replace(/[؟،؛«»\u061F]/g, ' ').split(/[^\u0600-\u06FFA-Za-z\u00C0-\u017F]+/).forEach(function (w) {
        w = w.replace(/^(وال|بال|كال|فال|ال)/, '');
        if (w.length < 3 || AQ_STOP[w] || AQ_STOP[w.toLowerCase()]) return;
        words[w] = (words[w] || 0) + 1;
      });
    });
    $('#aq-n').value = rows.length;
    $('#aq-none').value = noRes;
    $('#aq-ms').value = msN ? Math.round(msSum / msN) : 0;
    $('#aq-votes').value = up + ' / ' + dn;
    var names = {}, roles = { student: 0, teacher: 0, visitor: 0 }, outside = 0;
    rows.forEach(function (r) {
      var nm = String(r.nm || '').trim(); if (nm) names[nm] = 1;
      var rl = String(r.rl || ''); if (roles[rl] !== undefined) roles[rl]++;
      if (String(r.cc || '') && String(r.cc) !== 'EG') outside++;
    });
    var whoEl = $('#aq-who');
    if (whoEl) whoEl.value = Object.keys(names).length + ' اسم · ' + roles.student + ' طالب · ' + roles.teacher + ' معلم · ' + roles.visitor + ' زائر · ' + outside + ' من بره مصر';
    var top = Object.keys(words).sort(function (a, b) { return words[b] - words[a]; }).slice(0, 10);
    $('#aq-top').textContent = 'أكثر ١٠ كلمات في الأسئلة: ' + (top.length ? top.map(function (w) { return w + ' (' + words[w] + ')'; }).join('، ') : 'لا بيانات بعد');
    var ROLE_AR = { student: 'طالب', teacher: 'معلم', visitor: 'زائر' };
    var h = '<table class="aq"><thead><tr><th>التاريخ</th><th>مين</th><th>السؤال</th><th>النتيجة</th><th>كتب</th><th>زمن (مللي)</th><th>التقييم</th></tr></thead><tbody>';
    rows.slice(0, 200).forEach(function (r) {
      var L = AQ_LABEL[r.outcome] || [r.outcome || '—', 'b-none'];
      var v = AQ.votes[r.aid] || { up: 0, dn: 0 };
      h += '<tr><td dir="ltr">' + aqEsc(aqDate(r.timestamp)) + '</td>' +
        '<td>' + (r.nm ? aqEsc(r.nm) : '<small class="muted">—</small>') + (r.rl ? ' <small class="muted">' + aqEsc(ROLE_AR[r.rl] || r.rl) + '</small>' : '') + (String(r.cc || '') && String(r.cc) !== 'EG' ? ' <small class="muted">(بره مصر)</small>' : '') + '</td>' +
        '<td class="q">' + aqEsc(r.q) + (r.books ? '<br><small class="muted">' + aqEsc(r.books) + '</small>' : '') + '</td>' +
        '<td><span class="badge2 ' + L[1] + '">' + aqEsc(L[0]) + '</span>' + (r.why ? ' <small class="muted">' + aqEsc(r.why) + '</small>' : '') + '</td>' +
        '<td>' + (Number(r.nbooks) || 0) + '</td><td dir="ltr">' + (Number(r.ms) || 0) + '</td>' +
        '<td dir="ltr">' + ((v.up || v.dn) ? '👍 ' + v.up + ' · 👎 ' + v.dn : '—') + '</td></tr>';
    });
    h += '</tbody></table>';
    $('#aq-table-wrap').innerHTML = rows.length ? h : '<p class="muted">لا أسئلة مسجّلة في آخر ٣٠ يوماً.</p>';
    var p = '<table class="aq"><thead><tr><th>الاستخدام</th><th>المزوّد</th><th>النتيجة</th><th>مرات</th><th>متوسط الزمن</th></tr></thead><tbody>';
    (AQ.prov || []).forEach(function (r) {
      p += '<tr><td>' + aqEsc(AQ_USE[r.use] || r.use || '—') + '</td><td dir="ltr">' + aqEsc(r.prov) + '</td><td dir="ltr">' + aqEsc(r.res) + '</td><td>' + (Number(r.n) || 0) + '</td><td dir="ltr">' + (Number(r.ms) || 0) + '</td></tr>';
    });
    p += '</tbody></table>';
    $('#prov-table-wrap').innerHTML = (AQ.prov || []).length ? p : '<p class="muted">لا نداءات مسجّلة في آخر ٧ أيام.</p>';
  }
  function aqCsv() {
    if (!AQ.rows.length) { toast('لا يوجد ما يُصدَّر'); return; }
    var head = ['التاريخ', 'الاسم', 'الصفة', 'البلد', 'السؤال', 'اللغة', 'النتيجة', 'السبب', 'عدد الكتب', 'الكتب المرشحة', 'الزمن (مللي)', 'مفيد', 'غير مفيد', 'الموقع'];
    var lines = [head.join(',')];
    AQ.rows.forEach(function (r) {
      var v = AQ.votes[r.aid] || { up: 0, dn: 0 };
      var cells = [aqDate(r.timestamp), r.nm || '', r.rl || '', r.cc === 'EG' ? 'مصر' : (r.cc ? 'بره مصر' : ''), r.q, r.lang, (AQ_LABEL[r.outcome] || [r.outcome || ''])[0], r.why || '', Number(r.nbooks) || 0, r.books || '', Number(r.ms) || 0, v.up, v.dn, r.site || 'mols'];
      lines.push(cells.map(function (c) { var x = String(c == null ? '' : c); return /[",\n]/.test(x) ? '"' + x.replace(/"/g, '""') + '"' : x; }).join(','));
    });
    var blob = new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'assistant-questions-' + new Date().toISOString().slice(0, 10) + '.csv';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
  }
  var aqBtn = $('#aq-refresh'); if (aqBtn) aqBtn.addEventListener('click', loadAskLog);
  var aqCsvBtn = $('#aq-csv'); if (aqCsvBtn) aqCsvBtn.addEventListener('click', aqCsv);


  /* ================= music (mixer) ================= */
  /* الملف بيتنشر على الموقع زي بيانات البوابة بالظبط (نفس مفتاح GitHub)،
     والملفات الصوتية بتترفع على assets/audio/ جوه الريبو نفسه — مفيش هوست خارجي. */
  var MUSIC_PATH = 'data/music.json';
  var MUSIC_DIR = 'assets/audio/';
  var MUSIC_DEFAULT_VOL = 0.35;
  var music = null, mxFile = null, mxBusy = false, mxLib = null;

  function mxMsg(t, bad) {
    var e = $('#mx-status'); if (!e) return;
    e.textContent = t || ''; e.style.color = bad ? '#b3261e' : '';
  }
  function mxPct(v) { return Math.round(v * 100) + '٪'; }
  function mxEsc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function mxSlug(t) {
    return String(t || '').trim().toLowerCase()
      .replace(/[^\w\u0621-\u064A\- ]+/g, '').replace(/\s+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '').slice(0, 48) || 'track';
  }
  function mxRepLabel(r) { return r === 0 ? '∞' : (r === 1 ? 'مرة' : String(r) + ' مرات'); }
  function mxCh() { return (music && music.channels) || []; }

  function mxRender() {
    var box = $('#mx-list'); if (!box || !music) return;
    if (!mxCh().length) { box.innerHTML = '<p class="muted">مفيش تراكات. ضيف تراك تحت.</p>'; return; }
    box.innerHTML = mxCh().map(function (t, i) {
      var rep = (typeof t.repeat === 'number' ? t.repeat : 1);
      var opts = [[1, 'مرة'], [2, 'مرتين'], [3, '٣ مرات'], [5, '٥ مرات'], [10, '١٠ مرات'], [0, '∞ تكرار']]
        .map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === rep ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('');
      var vol = Math.round((t.volume == null ? 1 : t.volume) * 100);
      var st = (t.startAt == null ? 0 : t.startAt);
      var en = (t.endAt == null ? 0 : t.endAt);
      return '<div class="mx-card' + (i === 0 ? ' on' : '') + '" draggable="true" data-i="' + i + '">' +
        '<div class="mx-card-top">' +
          '<span class="mx-grip" aria-hidden="true">⋮⋮</span>' +
          '<b class="mx-name">' + mxEsc(t.title || t.id || 'تراك') + '</b>' +
        '</div>' +
        '<small class="mx-src">' + mxEsc(t.src) + '</small>' +
        '<div class="mx-btns">' +
          '<button type="button" class="mx-btn" data-play="' + i + '">▶ تشغيل</button>' +
          '<button type="button" class="mx-btn mute' + (t.muted ? ' on' : '') + '" data-mute="' + i + '">' + (t.muted ? '🔇 مكتوم' : '🔊 كتم') + '</button>' +
          '<button type="button" class="mx-btn' + (t.solo ? ' on' : '') + '" data-solo="' + i + '">S سولو</button>' +
          (mxCh().length > 1 ? '<button type="button" class="mx-btn del" data-del="' + i + '">🗑 حذف</button>' : '') +
        '</div>' +
        '<details class="mx-card-adv"><summary>إعدادات التراك</summary>' +
          '<label class="mx-field">الصوت<input type="range" class="mx-vol" data-vol="' + i + '" min="0" max="100" step="5" value="' + vol + '" dir="ltr"></label>' +
          '<label class="mx-field">التكرار<select data-rep="' + i + '">' + opts + '</select></label>' +
          '<div class="mx-seg">' +
            '<label>من (ثانية)<input type="number" min="0" step="1" data-start="' + i + '" value="' + st + '" dir="ltr"></label>' +
            '<label>إلى (ثانية)<input type="number" min="0" step="1" data-end="' + i + '" value="' + en + '" dir="ltr"></label>' +
          '</div>' +
          '<p class="mx-hint">«إلى» = 0 يعني لآخر التراك.</p>' +
          '<button type="button" class="mx-btn" data-segplay="' + i + '">▶ سمّع المقطع</button>' +
          '<label class="mx-start" style="margin-top:10px"><input type="radio" name="mx-start" value="' + i + '"' + (i === 0 ? ' checked' : '') + '> يبدأ بيه</label>' +
        '</details>' +
        '</div>';
    }).join('');
  }

  function mxSyncPreview() {
    if (window.MolsMixer && music) window.MolsMixer.configure(music);
  }

  function mxLoad() {
    return fetch(MUSIC_PATH + '?_=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        music = window.MolsMusic ? window.MolsMusic.normalize(j) : (j || { enabled: true, master: MUSIC_DEFAULT_VOL, crossfade: 1.6, mode: 'sequence', channels: [] });
        var en = $('#mx-enabled'), vol = $('#mx-volume');
        if (en) en.checked = music.enabled !== false;
        if (vol) { vol.value = String(Math.round((typeof music.master === 'number' ? music.master : MUSIC_DEFAULT_VOL) * 100)); $('#mx-vol-val').textContent = mxPct(vol.value / 100); }
        if ($('#mx-mode')) $('#mx-mode').value = music.mode === 'mixer' ? 'mixer' : 'sequence';
        if ($('#mx-xfade')) $('#mx-xfade').value = String(typeof music.crossfade === 'number' ? music.crossfade : 1.6);
        mxRender(); mxSyncPreview();
      })
      .catch(function () { mxMsg('تعذّر تحميل إعدادات الموسيقى.', true); });
  }

  function mxGhGet(path) {
    var token = $('#f-gh-token') ? $('#f-gh-token').value.trim() : '';
    if (!token) return Promise.reject(new Error('مفتاح GitHub مطلوب — املأه في تاب «النشر» أولاً'));
    return fetch('https://api.github.com/repos/' + GH_REPO + '/contents/' + path + '?ref=' + GH_BRANCH,
      { headers: { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json' } })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
  }
  function mxGhPut(path, base64, message) {
    var token = $('#f-gh-token') ? $('#f-gh-token').value.trim() : '';
    if (!token) return Promise.reject(new Error('مفتاح GitHub مطلوب — املأه في تاب «النشر» أولاً'));
    var api = 'https://api.github.com/repos/' + GH_REPO + '/contents/' + path;
    var hdr = { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json' };
    return fetch(api + '?ref=' + GH_BRANCH, { headers: hdr })
      .then(function (r) { return r.status === 404 ? {} : r.json(); })
      .then(function (ex) {
        return fetch(api, {
          method: 'PUT',
          headers: Object.assign({ 'Content-Type': 'application/json' }, hdr),
          body: JSON.stringify({ message: message, content: base64, branch: GH_BRANCH, sha: ex.sha })
        });
      })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
  }
  function mxB64(buf) {
    var bytes = new Uint8Array(buf), bin = '', i, CH = 0x8000;
    for (i = 0; i < bytes.length; i += CH) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + CH));
    return btoa(bin);
  }

  function mxPublish() {
    if (!music || mxBusy) return;
    mxBusy = true; mxMsg('جارٍ النشر…');
    var payload = {
      _note: 'إعدادات موسيقى الموقع (ميكسر). لوحة التحكم بتعدّل الملف ده وتنشره، والموقع بيقراه لكل الزوار. master/volume من 0 لـ1، repeat: 0 = تكرار لا نهائي، mode: sequence أو mixer.',
      enabled: music.enabled !== false,
      master: music.master,
      crossfade: music.crossfade,
      mode: music.mode,
      channels: mxCh()
    };
    mxGhPut(MUSIC_PATH, btoa(unescape(encodeURIComponent(JSON.stringify(payload, null, 2)))), 'تحديث موسيقى الموقع من لوحة التحكم')
      .then(function () { mxMsg('اتنشر — التعديل بيظهر للزوار خلال دقيقة تقريباً.'); toast('تم نشر إعدادات الموسيقى'); })
      .catch(function (x) { mxMsg('فشل النشر (' + x.message + ')', true); })
      .then(function () { mxBusy = false; });
  }

  function mxAdd() {
    if (!music || !mxFile || mxBusy) return;
    var title = ($('#mx-new-title').value || '').trim() || mxFile.name.replace(/\.[^.]+$/, '');
    var ext = (mxFile.name.split('.').pop() || 'mp3').toLowerCase();
    if (['mp3', 'm4a', 'ogg', 'wav', 'aac'].indexOf(ext) < 0) { mxMsg('صيغة غير مدعومة — استخدم MP3 أو M4A أو OGG.', true); return; }
    if (mxFile.size > 20 * 1024 * 1024) { mxMsg('الملف أكبر من ٢٠ ميجا — صغّره الأول.', true); return; }
    mxBusy = true; mxMsg('جارٍ رفع الملف…');
    var path = MUSIC_DIR + mxSlug(title) + '.' + ext;
    mxFile.arrayBuffer().then(function (buf) { return mxGhPut(path, mxB64(buf), 'إضافة تراك موسيقى: ' + title); })
      .then(function () {
        mxCh().push({ id: mxSlug(title), title: title, src: path, volume: 1, gain: 1, repeat: 1, loop: false, startAt: 0, autoplay: true, muted: false, solo: false });
        mxRender(); mxSyncPreview();
        mxFile = null; $('#mx-file').value = ''; $('#mx-new-title').value = '';
        $('#mx-file-info').textContent = ''; $('#mx-add').disabled = true;
        mxMsg('اترفع الملف. دوس «حفظ ونشر على الموقع» عشان التراكات تتحدّث للزوار.');
      })
      .catch(function (x) { mxMsg('فشل رفع الملف (' + x.message + ')', true); })
      .then(function () { mxBusy = false; });
  }

  function mxLoadLib() {
    mxMsg('جارٍ قراءة مكتبة الموقع…');
    return mxGhGet(MUSIC_DIR.replace(/\/$/, '')).then(function (list) {
      mxLib = (list || []).filter(function (f) { return f.type === 'file' && /\.(mp3|m4a|ogg|wav|aac)$/i.test(f.name); });
      var sel = $('#mx-lib-sel');
      sel.innerHTML = mxLib.map(function (f, i) {
        var have = mxCh().some(function (t) { return t.src === MUSIC_DIR + f.name; });
        return '<option value="' + i + '"' + (have ? ' disabled' : '') + '>' + mxEsc(f.name) + (have ? ' (مضاف)' : '') + '</option>';
      }).join('');
      sel.hidden = false; $('#mx-lib-add').hidden = false;
      mxMsg(mxLib.length ? 'اختار ملف من المكتبة وأضفه.' : 'مفيش ملفات صوتية في مكتبة الموقع.', !mxLib.length);
    }).catch(function (x) { mxMsg('تعذّر قراءة المكتبة (' + x.message + ')', true); });
  }
  function mxAddFromLib() {
    if (!music || !mxLib) return;
    var i = +$('#mx-lib-sel').value;
    var f = mxLib[i]; if (!f) return;
    var src = MUSIC_DIR + f.name;
    if (mxCh().some(function (t) { return t.src === src; })) { mxMsg('التراك ده مضاف بالفعل.', true); return; }
    mxCh().push({ id: f.name.replace(/\.[^.]+$/, ''), title: f.name.replace(/\.[^.]+$/, ''), src: src, volume: 1, gain: 1, repeat: 1, loop: false, startAt: 0, autoplay: true, muted: false, solo: false });
    mxRender(); mxSyncPreview(); mxMsg('اتضاف من المكتبة. دوس «حفظ ونشر على الموقع».');
  }

  /* ---- معاينة: نفس محرك الموقع. sequence = تراك ورا تراك، mixer = القنوات مع بعض ---- */
  var mxA = null, mxOn = false, mxIdx = 0, mxCount = 0;
  function mxTrack(i) { return mxCh()[i]; }
  function mxNextIdx(from) {
    var t = mxTrack(from) || {}, rep = (typeof t.repeat === 'number' ? t.repeat : 1);
    if (rep === 0) return from;
    if (mxCount < rep) return from;
    mxCount = 0;
    return (from + 1) % mxCh().length;
  }
  function mxNow(t) {
    var e = $('#mx-now'); if (!e) return;
    if (!t) { e.textContent = 'استمع للتشغيل قبل النشر'; return; }
    e.textContent = 'شغّال: ' + (t.title || t.id || '') + ' — تكرار ' + mxRepLabel(typeof t.repeat === 'number' ? t.repeat : 1);
  }
  function mxPlayAt(i) {
    if (!music || !mxCh().length) return;
    if (music.mode === 'mixer') { mxSyncPreview(); window.MolsMixer.start(); mxOn = true; $('#mx-play').textContent = '⏸'; mxNow(mxCh()[0]); return; }
    if (!mxA) { mxA = new Audio(); mxA.preload = 'auto'; mxA.addEventListener('ended', function () { mxPlayAt(mxNextIdx(mxIdx)); }); }
    mxIdx = ((i % mxCh().length) + mxCh().length) % mxCh().length;
    mxCount++;
    var t = mxCh()[mxIdx];
    mxA.src = t.src;
    mxA.volume = Math.max(0, Math.min(1, (music.master || MUSIC_DEFAULT_VOL) * (t.volume == null ? 1 : t.volume) * (typeof t.gain === 'number' ? t.gain : 1)));
    mxA.muted = !!t.muted;
    try { mxA.currentTime = Number(t.startAt) > 0 ? Number(t.startAt) : 0; } catch (e) {}
    var p = mxA.play(); if (p && p.catch) p.catch(function () {});
    mxOn = true; $('#mx-play').textContent = '⏸'; mxNow(t);
  }
  function mxStopPreview() {
    if (mxA) { try { mxA.pause(); } catch (e) {} }
    if (window.MolsMixer) window.MolsMixer.stop();
    mxOn = false; if ($('#mx-play')) $('#mx-play').textContent = '▶';
  }
  function mxToggle() { if (mxOn) { mxStopPreview(); return; } mxPlayAt(0); }
  function mxSkip() { mxCount = 0; if (music && music.mode === 'mixer') { mxPlayAt(0); return; } mxPlayAt((mxIdx + 1) % (mxCh().length || 1)); }

  /* سمّع المقطع: بيشتغل من غير حفظ — من startAt لـ endAt وبس */
  var mxSegA = null;
  function mxPlaySegment(i) {
    var t = mxCh()[i]; if (!t) return;
    if (mxSegA) { try { mxSegA.pause(); } catch (e) {} }
    mxSegA = new Audio();
    mxSegA.src = t.src;
    mxSegA.volume = Math.max(0, Math.min(1, (music.master || MUSIC_DEFAULT_VOL) * (t.volume == null ? 1 : t.volume) * (typeof t.gain === 'number' ? t.gain : 1)));
    var st = Number(t.startAt) > 0 ? Number(t.startAt) : 0;
    var en = Number(t.endAt) > 0 ? Number(t.endAt) : 0;
    mxSegA.addEventListener('loadedmetadata', function () {
      try { mxSegA.currentTime = st; } catch (e) {}
    });
    mxSegA.addEventListener('timeupdate', function () {
      var stopAt = en > 0 ? en : (mxSegA.duration || 0);
      if (mxSegA.currentTime >= stopAt - 0.05) { try { mxSegA.pause(); } catch (e) {} }
    });
    var p = mxSegA.play(); if (p && p.catch) p.catch(function () {});
    var e2 = $('#mx-now'); if (e2) e2.textContent = 'سمّع المقطع: ' + (t.title || t.id || '') + ' — من ' + st + ' إلى ' + (en > 0 ? en : 'النهاية');
  }

  (function mxInit() {
    var panel = $('#panel-music');
    if (!panel) return;
    mxLoad();
    $('#mx-enabled').addEventListener('change', function (e) { if (music) music.enabled = e.target.checked; });
    $('#mx-volume').addEventListener('input', function (e) {
      var v = Math.max(0, Math.min(100, parseInt(e.target.value, 10) || 0)) / 100;
      $('#mx-vol-val').textContent = mxPct(v);
      if (music) { music.master = v; mxSyncPreview(); }
    });
    if ($('#mx-mode')) $('#mx-mode').addEventListener('change', function (e) { if (music) { music.mode = e.target.value; mxStopPreview(); mxSyncPreview(); } });
    if ($('#mx-xfade')) $('#mx-xfade').addEventListener('input', function (e) { if (music) music.crossfade = Math.max(0, Math.min(15, parseFloat(e.target.value) || 0)); });
    $('#mx-list').addEventListener('click', function (e) {
      if (!music) return;
      var t = e.target.closest ? e.target.closest('[data-del],[data-mute],[data-solo],[data-restart],[data-play],[data-segplay]') : null;
      if (!t) return;
      var i;
      if (t.hasAttribute('data-play')) {
        i = +t.getAttribute('data-play');
        if (music.mode === 'mixer' && window.MolsMixer) { mxSyncPreview(); window.MolsMixer.restart(i); mxOn = true; $('#mx-play').textContent = '⏸'; }
        else { mxCount = 0; mxPlayAt(i); }
        mxNow(mxCh()[i]);
        return;
      }
      if (t.hasAttribute('data-segplay')) { mxPlaySegment(+t.getAttribute('data-segplay')); return; }
      if (t.hasAttribute('data-del')) { i = +t.getAttribute('data-del'); if (mxCh().length > 1) { mxCh().splice(i, 1); mxRender(); mxSyncPreview(); } return; }
      if (t.hasAttribute('data-mute')) { i = +t.getAttribute('data-mute'); mxCh()[i].muted = !mxCh()[i].muted; mxRender(); mxSyncPreview(); return; }
      if (t.hasAttribute('data-solo')) { i = +t.getAttribute('data-solo'); mxCh()[i].solo = !mxCh()[i].solo; mxRender(); mxSyncPreview(); return; }
      if (t.hasAttribute('data-restart')) {
        i = +t.getAttribute('data-restart');
        if (music.mode === 'mixer' && window.MolsMixer) { mxSyncPreview(); window.MolsMixer.restart(i); mxOn = true; $('#mx-play').textContent = '⏸'; }
        else { mxCount = 0; mxPlayAt(i); }
        mxNow(mxCh()[i]);
      }
    });
    $('#mx-list').addEventListener('input', function (e) {
      if (!music) return;
      if (e.target.hasAttribute('data-start') || e.target.hasAttribute('data-end')) {
        var si = +e.target.getAttribute('data-start');
        var ei = +e.target.getAttribute('data-end');
        var k2 = isNaN(si) ? ei : si;
        var ch = mxCh()[k2]; if (!ch) return;
        var v = Math.max(0, parseInt(e.target.value, 10) || 0);
        if (!isNaN(si)) ch.startAt = v; else ch.endAt = v;
        return;
      }
      if (!e.target.hasAttribute('data-vol')) return;
      var i = +e.target.getAttribute('data-vol');
      if (!mxCh()[i]) return;
      mxCh()[i].volume = Math.max(0, Math.min(100, parseInt(e.target.value, 10) || 0)) / 100;
      if (music.mode === 'mixer' && window.MolsMixer) window.MolsMixer.setChannel(i, { volume: mxCh()[i].volume });
      else if (mxA && mxOn) { var t = mxCh()[mxIdx] || {}; mxA.volume = Math.max(0, Math.min(1, (music.master || MUSIC_DEFAULT_VOL) * (t.volume == null ? 1 : t.volume) * (t.gain || 1))); }
    });
    $('#mx-list').addEventListener('change', function (e) {
      if (!music) return;
      if (e.target.name === 'mx-start') {
        var i = +e.target.value;
        if (i > 0) { var t = mxCh().splice(i, 1)[0]; mxCh().unshift(t); mxRender(); mxSyncPreview(); }
      } else if (e.target.hasAttribute('data-rep')) {
        var k = +e.target.getAttribute('data-rep');
        if (mxCh()[k]) mxCh()[k].repeat = +e.target.value;
      }
    });
    var dragFrom = -1;
    $('#mx-list').addEventListener('dragstart', function (e) {
      var row = e.target.closest && e.target.closest('.mx-card'); if (!row) return;
      dragFrom = +row.getAttribute('data-i'); row.classList.add('drag');
      try { e.dataTransfer.setData('text/plain', String(dragFrom)); e.dataTransfer.effectAllowed = 'move'; } catch (x) {}
    });
    $('#mx-list').addEventListener('dragend', function (e) {
      var row = e.target.closest && e.target.closest('.mx-card'); if (row) row.classList.remove('drag');
    });
    $('#mx-list').addEventListener('dragover', function (e) { if (dragFrom >= 0) e.preventDefault(); });
    $('#mx-list').addEventListener('drop', function (e) {
      e.preventDefault();
      var row = e.target.closest && e.target.closest('.mx-card'); if (!row || dragFrom < 0 || !music) return;
      var to = +row.getAttribute('data-i');
      if (to === dragFrom) { dragFrom = -1; return; }
      var t = mxCh().splice(dragFrom, 1)[0];
      mxCh().splice(to, 0, t);
      dragFrom = -1; mxRender(); mxSyncPreview();
    });
    var zone = $('#mx-zone'), file = $('#mx-file');
    zone.addEventListener('click', function () { file.click(); });
    file.addEventListener('change', function () {
      mxFile = file.files && file.files[0] ? file.files[0] : null;
      if (!mxFile) { $('#mx-file-info').textContent = ''; $('#mx-add').disabled = true; return; }
      $('#mx-file-info').textContent = mxFile.name + ' — ' + (mxFile.size / 1048576).toFixed(1) + ' ميجا';
      if (!$('#mx-new-title').value.trim()) $('#mx-new-title').value = mxFile.name.replace(/\.[^.]+$/, '');
      $('#mx-add').disabled = false;
    });
    $('#mx-add').addEventListener('click', mxAdd);
    $('#mx-publish').addEventListener('click', mxPublish);
    $('#mx-lib').addEventListener('click', mxLoadLib);
    $('#mx-lib-add').addEventListener('click', mxAddFromLib);
    $('#mx-play').addEventListener('click', mxToggle);
    $('#mx-skip').addEventListener('click', mxSkip);
    $('#mx-mute').addEventListener('click', function () {
      if (!music) return;
      var allMuted = mxCh().every(function (c) { return c.muted; });
      mxCh().forEach(function (c) { c.muted = !allMuted; });
      mxRender(); mxSyncPreview();
      $('#mx-mute').textContent = allMuted ? '🔊' : '🔇';
    });
  })();

  $('#lock-hint').textContent = 'جارٍ التحميل…';
  if (window.PortalFB) initLock(); else window.addEventListener('portalfb', initLock);
})();
