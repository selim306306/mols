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

  $('#lock-hint').textContent = 'جارٍ التحميل…';
  if (window.PortalFB) initLock(); else window.addEventListener('portalfb', initLock);
})();
