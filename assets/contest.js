/* المسابقة الأسبوعية لأحسن قارئ — ملف مستقل. الحالة من data/contest.json (enabled). لا يُخزَّن رقم الهاتف على الإنترنت، يُرسل للأمين عبر واتساب فقط. */
(function () {
  'use strict';
  var URL_ = 'https://fehras-ai.selim30630.workers.dev';
  var SITE = ((window.SITE && window.SITE.config.id) || '');
  var root = document.getElementById('contest');
  if (!root) {
    // school without the contest feature: a calm welcome line fills the hero so the gap does not come back
    var host0 = document.querySelector('.hh-copy');
    if (host0 && !host0.querySelector('.cn-welcome')) {
      var w0 = document.createElement('span');
      w0.className = 'cn-cta cn-cta-soon cn-welcome';
      w0.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h7a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4zM20 5h-7a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h7z"/></svg><span>أهلًا بك .. المكتبة في خدمتك</span>';
      host0.appendChild(w0);
    }
    return;
  }
  var cfg = { enabled: false, hidden: [] };
  var libWa = (window.SITE && window.SITE.config.librarian && window.SITE.config.librarian.whatsapp) || '';
  var state = { week: null };
  var track = 'students';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(sel, el) { return (el || root).querySelector(sel); }
  function school() { var h = document.getElementById('brand-school'); return h ? h.textContent.trim() : ''; }
  function api(payload) {
    return fetch(URL_, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.assign({ mode: 'mols-contest', site: SITE }, track === 'teachers' ? { track: 'teachers' } : {}, payload)) })
      .then(function (r) { return r.json().catch(function () { return { ok: false, why: 'bad' }; }).then(function (j) { j._status = r.status; return j; }); });
  }
  function headText() {
    return track === 'teachers'
      ? { t: 'المسابقة الأسبوعية للمعلمين', d: 'اختر مادتك (Math / Science / German / French أو العربية)، ويأتيك اختبار من بنك أسئلتك يتجدد كل أسبوع' }
      : { t: 'المسابقة الأسبوعية لأحسن قارئ', d: 'اقرأ أي عدد من الكتب (كتاب واحد على الأقل) وجاوب أسئلة قصيرة عنها، وتختلف الأسئلة من طالب لآخر' };
  }
  function head() { var x = headText(); return '<div class="section-head"><h2>' + x.t + '</h2><p>' + esc(x.d) + '</p></div>'; }
  var ttQuiz = false, ttContest = false;
  function updateToTop() { var tt = document.getElementById('to-top'); if (tt) tt.classList.toggle('cn-off', ttQuiz || ttContest); }
  function quizMode(on) { var mn = document.querySelector('main'); if (mn) mn.classList.toggle('cn-quiz', !!on); ttQuiz = !!on; updateToTop(); }
  function guardToTop() {
    try {
      var cs = document.getElementById('contest');
      if (!cs || !('IntersectionObserver' in window)) return;
      new IntersectionObserver(function (es) {
        ttContest = es.some(function (e) { return e.isIntersecting; });
        updateToTop();
      }, { threshold: 0.01 }).observe(cs);
    } catch (e) {}
  }
  function dmy(iso) { var p = iso.split('-'); return p[2] + '/' + p[1]; }

  function renderSoon() {
    root.innerHTML = '<div class="container">' + head() +
      '<div class="cn-card cn-soon"><span class="cn-badge">قريبًا</span>' +
      '<p>اقرأ وجاوب أسئلة قصيرة، وأعلى درجة تدخل لوحة الشرف.</p></div></div>';
  }

  function renderBoard(b) {
    var hide = cfg.hidden || [];
    function rows(list) {
      list = (list || []).filter(function (e) { return hide.indexOf(e.id) < 0; });
      if (!list.length) return '';
      return '<ol class="cn-list">' + list.slice(0, 5).map(function (e, i) {
        return '<li><span class="cn-rk">' + (i + 1) + '</span><span class="cn-nm">' + esc(e.n) + '<small>' + esc(e.c) + '</small></span><span class="cn-sc">' + e.s + '<small>من ' + e.t + '</small></span></li>';
      }).join('') + '</ol>';
    }
    var cur = rows(b && b.current);
    var last = b && b.lastWeek ? rows(b.lastWeek.top) : '';
    var WK = { ar:['أسبوع ',' إلى ',' (السبت – الجمعة)'], en:['Week ',' to ',' (Sat – Fri)'], fr:['Semaine ',' au ',' (sam. – ven.)'], de:['Woche ',' bis ',' (Sa. – Fr.)'], es:['Semana ',' al ',' (sáb. – vie.)'] };
    var lg = 'ar'; try { lg = sessionStorage.getItem('mols.lang') || 'ar'; } catch (e) {}
    var wv = WK[lg] || WK.ar;
    var w = b && b.week ? '<p class="cn-week">' + wv[0] + dmy(b.week.start) + wv[1] + dmy(b.week.end) + wv[2] + '</p>' : '';
    var out = w;
    out += cur ? '<h3 class="cn-h">المتصدرون هذا الأسبوع</h3>' + cur : '<p class="cn-empty">لا توجد نتائج بعد هذا الأسبوع. كن أول المشاركين!</p>';
    if (last) out += '<h3 class="cn-h">أبطال الأسبوع الماضي</h3>' + last;
    if (cur || last) out += '<p class="cn-note cn-board-line"><b>المشاركة اختيارية:</b> يُعرض اسم الطالب وفصله بعد المشاركة، ويُحذفان بطلب ولي الأمر في أي وقت.</p>';
    return out;
  }

  function renderOpen(b) {
    root.innerHTML = '<div class="container">' + head() + tabsHtml() +
      '<div class="cn-grid"><div class="cn-card" id="cn-main"></div>' +
      '<div class="cn-card" id="cn-board">' + renderBoard(b) + '</div></div></div>';
    showForm();
    [].forEach.call(root.querySelectorAll('.cn-tabs button'), function (bt) {
      bt.addEventListener('click', function () {
        var n = bt.getAttribute('data-t'); if (n === track) return; track = n;
        api({ op: 'board' }).then(function (b) { renderOpen(b && b.week ? b : null); }).catch(function () { renderOpen(null); });
      });
    });
  }
  function tabsHtml() {
    if (!cfg.teachers) return '';
    return '<div class="cn-tabs" role="tablist"><button type="button" role="tab" data-t="students" aria-selected="' + (track === 'students') + '">الطلاب</button><button type="button" role="tab" data-t="teachers" aria-selected="' + (track === 'teachers') + '">المعلمون</button></div>';
  }

  function bookRow(i) {
    return '<div class="cn-book"><label>اسم الكتاب ' + (i + 1) + (i === 0 ? ' <b class="cn-req" aria-hidden="true">*</b>' : '') + '<input type="text" class="cn-bt" maxlength="80"' + (i === 0 ? ' required' : '') + '></label>' +
      '<label>المؤلف <small>(اختياري)</small><input type="text" class="cn-ba" maxlength="50"></label></div>';
  }
  function cfgSC() { return (window.SITE && window.SITE.config) || window.SCHOOL_CONFIG || {}; }
  function gradeOpts() { return '<option value="">اختر الصف</option>' + ((cfgSC().contestClasses || cfgSC().classes) || []).map(function (c) { return '<option>' + esc(c) + '</option>'; }).join(''); }
  function subjectOpts() {
    var list = [['math', 'Math'], ['science', 'Science'], ['german', 'German'], ['french', 'French'], ['english', 'English'], ['arabic', 'العربية'], ['social', 'الدراسات الاجتماعية'], ['religion', 'التربية الدينية'], ['ict', 'الحاسب الآلي'], ['art', 'التربية الفنية'], ['sport', 'التربية الرياضية']];
    var opt = { ar: 'اختياري', en: 'optional', fr: 'facultatif', de: 'optional', es: 'opcional' }[(document.documentElement.lang || 'ar')] || 'اختياري';
    return '<option value="">اختر المادة</option>' + list.map(function (s) { return '<option value="' + s[0] + '">' + s[1] + (s[0] === 'arabic' ? ' (' + opt + ')' : '') + '</option>'; }).join('');
  }
  function secOpts() { var a = cfgSC().sections && cfgSC().sections.length ? cfgSC().sections : ['1', '2']; return '<option value="">اختر الفصل</option>' + a.map(function (c) { return '<option>' + esc(c) + '</option>'; }).join(''); }
  function showForm(err) {
    quizMode(false);
    var m = $('#cn-main'); var T = track === 'teachers';
    m.innerHTML = '<h3 class="cn-h">المشاركة في المسابقة</h3>' +
      '<form id="cn-form" novalidate>' +
      '<label>الاسم كما سيظهر في لوحة الشرف <b class="cn-req" aria-hidden="true">*</b><input type="text" id="cn-name" maxlength="40" autocomplete="name" required></label>' +
      (T ? '<label>المادة <b class="cn-req" aria-hidden="true">*</b><select id="cn-subject" required>' + subjectOpts() + '</select></label>' : '<label>الصف <b class="cn-req" aria-hidden="true">*</b><select id="cn-grade" required>' + gradeOpts() + '</select></label><label>الفصل <b class="cn-req" aria-hidden="true">*</b><select id="cn-section" required>' + secOpts() + '</select></label>') +
      (T ? '<p class="cn-note">الأسئلة في المادة التي تختارها، تختلف من مشارك لآخر وتتجدد كل أسبوع. لا توجد كتب تكتبها.</p>' : '<div class="cn-books" id="cn-books">' + bookRow(0) + '</div>' +
      '<button type="button" class="btn btn-outline cn-add" id="cn-add">+ كتاب آخر</button>') +
      '<p class="cn-note" id="cn-data-line">' + (T ? 'المحفوظ: الاسم والمادة فقط، ويُحذفان بعد إعلان النتيجة بأسبوع على الأكثر.' : 'المحفوظ: اسم الطالب وفصله فقط، ويُحذفان بعد إعلان النتيجة بأسبوع على الأكثر.') + '</p>' +
      (T ? '' : '<p class="cn-note"><b>للعلم:</b> المشاركة اختيارية، وولي الأمر يقدر يطلب حذف الاسم في أي وقت.</p>') +
      '<p class="cn-err" id="cn-err" role="alert">' + esc(err || '') + '</p>' +
      '<button type="submit" class="btn btn-gold btn-block" id="cn-go">ابدأ الاختبار</button></form>';
    var n = 1;
    if (!T) $('#cn-add').addEventListener('click', function () {
      if (n >= 5) { this.hidden = true; return; }
      $('#cn-books').insertAdjacentHTML('beforeend', bookRow(n)); n++;
      if (n >= 5) this.hidden = true;
    });
    $('#cn-form').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var books = [].slice.call(root.querySelectorAll('.cn-book')).map(function (r) { return { t: $('.cn-bt', r).value.trim(), a: $('.cn-ba', r).value.trim() }; }).filter(function (x) { return x.t; });
      var subjSel = T ? $('#cn-subject') : null;
      var subjLabel = subjSel && subjSel.value ? subjSel.options[subjSel.selectedIndex].text.replace(' (اختياري)', '') : '';
      var data = { op: 'quiz', name: $('#cn-name').value.trim(), subject: subjSel ? subjSel.value : '', klass: T ? subjLabel : ($('#cn-grade').value && $('#cn-section').value ? $('#cn-grade').value + ' - ' + $('#cn-section').value : ''), books: books };
      var e = '';
      if (data.name.length < 3) e = 'اكتب اسمك كاملًا.';
      else if (T && !data.subject) e = 'اختر المادة.';
      else if (!data.klass && !T) e = 'اختر الصف والفصل.';
      else if (!books.length && !T) e = 'اكتب اسم كتاب واحد على الأقل.';
      if (e) { $('#cn-err').textContent = e; return; }
      var btn = $('#cn-go'); btn.disabled = true; btn.textContent = 'جارٍ تجهيز الأسئلة… قد يستغرق دقيقة';
      if (T) data.books = [];
      api(data).then(function (r) {
        if (r.ok) return startQuiz(data, r);
        var msg = r.why === 'already' ? 'سجّلنا مشاركتك هذا الأسبوع بالفعل. تعود فرصتك السبت القادم.' :
          (r.why === 'ip' || r.why === 'cap') ? 'عدد المحاولات اليوم كبير. جرّب غدًا من فضلك.' : (r.why === 'busy' ? 'تجهيز الأسئلة مزدحم الآن. جرّب بعد دقائق، وإن استمر فجرّب غدًا. لم تُحتسب محاولتك.' : 'تعذّر تجهيز الأسئلة الآن. جرّب بعد قليل.');
        showForm(msg);
      }).catch(function () { showForm('لا يوجد اتصال بالإنترنت. جرّب مرة أخرى.'); });
    });
  }

  function waLink(text) { return 'https://wa.me/' + libWa + '?text=' + encodeURIComponent(text); }

  function startQuiz(data, r) {
    var m = $('#cn-main');
    var reviews = r.items.filter(function (x) { return x.status === 'review'; });
    var quizzes = r.items.filter(function (x) { return x.status === 'quiz'; });
    function revBlock() {
      if (!reviews.length) return '';
      return '<div class="cn-review"><b>كتب لم نحتسبها:</b><ul>' + reviews.map(function (x) { return '<li>' + esc(x.title) + '</li>'; }).join('') +
        '</ul><p>لم نجد لهذه الكتب مصدرًا موثوقًا نبني عليه أسئلة صحيحة، ولن نضع أسئلة بالتخمين، فتم تجاوزها تلقائيًا ولا تدخل في درجتك. جرّب كتابة العنوان كما هو معروف (مثال: «الأيام» وليس «كتاب الأيام»).</p></div>';
    }
    if (!quizzes.length) {
      m.innerHTML = '<h3 class="cn-h">لم نجد أسئلة لكتبك</h3>' + revBlock() + '<button type="button" class="btn btn-outline cn-add" id="cn-back">رجوع</button>';
      $('#cn-back').addEventListener('click', function () { showForm(); });
      return;
    }
    var subjTxt = (r && r.subject) ? ' — مادة ' + r.subject : '';
    var html = '<h3 class="cn-h">الاختبار' + esc(subjTxt) + '</h3><div class="cn-prog" aria-live="polite"><div class="cn-prog-bar"><i id="cn-pbar"></i></div><span id="cn-ptxt"></span></div><p class="cn-note">اختر إجابة واحدة لكل سؤال. محاولة واحدة أسبوعيًا لكل مشارك، ولا يمكن إعادة الاختبار قبل السبت القادم.</p><form id="cn-quiz">';
    var qn = 0;
    quizzes.forEach(function (it) {
      html += '<fieldset class="cn-fs"><legend dir="auto">' + esc(it.title) + '</legend>' + (it.src ? '<p class="cn-src">المصدر: مقالة ويكيبيديا («' + esc(it.src) + '»)</p>' : '');
      it.questions.forEach(function (q) {
        html += '<div class="cn-q"><p dir="auto">' + (qn + 1) + '. ' + esc(q.q) + '</p>';
        q.o.forEach(function (o, k) { html += '<label class="cn-opt"><input type="radio" name="q' + qn + '" value="' + k + '"><span dir="auto">' + esc(o) + '</span></label>'; });
        html += '</div>'; qn++;
      });
      html += '</fieldset>';
    });
    html += revBlock() + '<p class="cn-err" id="cn-err" role="alert"></p><button type="submit" class="btn btn-gold btn-block" id="cn-fin">تسليم الإجابات</button></form>';
    m.innerHTML = html;
    quizMode(true);
    m.scrollIntoView({ behavior: 'smooth', block: 'start' });
    function prog() { var d = 0; for (var i = 0; i < qn; i++) if (root.querySelector('input[name="q' + i + '"]:checked')) d++; $('#cn-pbar').style.width = (qn ? d * 100 / qn : 0) + '%'; $('#cn-ptxt').textContent = 'سؤال ' + Math.min(d + 1, qn) + ' من ' + qn; }
    $('#cn-quiz').addEventListener('change', prog); prog();
    $('#cn-quiz').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var ans = [];
      for (var i = 0; i < qn; i++) { var c = root.querySelector('input[name="q' + i + '"]:checked'); if (!c) { $('#cn-err').textContent = 'جاوب كل الأسئلة قبل التسليم (ناقص سؤال ' + (i + 1) + ').'; return; } ans.push(+c.value); }
      var b = $('#cn-fin'); b.disabled = true; b.textContent = 'جارٍ التصحيح…';
      api({ op: 'grade', token: r.token, answers: ans }).then(function (g) {
        if (!g.ok) { $('#cn-err').textContent = g.why === 'expired' ? 'انتهت مهلة الاختبار (ساعة واحدة)، وسُجّلت مشاركتك لهذا الأسبوع فلا يمكن إعادة الاختبار قبل السبت القادم. تواصل مع أمين المكتبة إن احتجت مساعدة.' : 'تعذّر التصحيح. حاول مرة أخرى.'; b.disabled = false; b.textContent = 'تسليم الإجابات'; return; }
        showResult(data, r, g, ans, reviews);
        api({ op: 'board' }).then(function (bb) { if (bb && bb.week) $('#cn-board').innerHTML = renderBoard(bb); }).catch(function () {});
      }).catch(function () { $('#cn-err').textContent = 'لا يوجد اتصال. حاول مرة أخرى.'; b.disabled = false; b.textContent = 'تسليم الإجابات'; });
    });
  }

  function showResult(data, r, g, ans, reviews) {
    quizMode(false);
    var books = r.items.map(function (x) { return x.title; }); var TT = track === 'teachers';
    var t = (TT ? 'نتيجتي في مسابقة المعلمين - ' : 'نتيجتي في المسابقة الأسبوعية - ') + school() + '\nالاسم: ' + data.name + '\n' + (TT ? 'المادة: ' + (data.klass || '-') : 'الصف: ' + data.klass) + '\n' + '\n' + (TT ? 'المحاور: ' : 'الكتب: ') + books.join('، ') + '\nالنتيجة: ' + g.score + ' من ' + g.total;
    $('#cn-main').innerHTML = '<div class="cn-result"><div class="cn-big">' + g.score + '<small>من ' + g.total + '</small></div>' +
      '<p class="cn-cheer">أحسنت يا ' + esc(data.name.split(' ')[0]) + '! ترتيبك الآن ' + g.rank + ' من ' + g.entries + '.</p>' +
      '<p class="cn-note">لتأكيد مشاركتك أرسل نتيجتك للأمين عبر واتساب ليتواصل معك إن فزت.</p>' +
      '<a class="btn btn-gold btn-block" target="_blank" rel="noopener" href="' + waLink(t) + '">أرسل نتيجتي للأمين</a></div>';
    $('#cn-main').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function init() {
    guardToTop();
    Promise.all([
      fetch('data/contest.json?_=' + Date.now()).then(function (r) { return r.json(); }).catch(function () { return {}; }),
      fetch('data/portal-data.json').then(function (r) { return r.json(); }).catch(function () { return {}; })
    ]).then(function (a) {
      cfg.enabled = !!(a[0] && a[0].enabled); cfg.teachers = !!(a[0] && a[0].teachers); cfg.hidden = (a[0] && a[0].hidden) || [];
      var w = a[1] && a[1].librarian && a[1].librarian.whatsapp; if (w) libWa = String(w).replace(/\D/g, '');
      addTag(cfg.enabled); if (!cfg.enabled) return renderSoon();
      api({ op: 'board' }).then(function (b) { renderOpen(b && b.week ? b : null); }).catch(function () { renderOpen(null); });
    });
  }
  function addTag(open) {
    var sec = document.getElementById('contest'); if (!sec) return;
    var host = document.querySelector('.hh-copy'); if (!host) return;
    var a = document.querySelector('.cn-cta');
    if (!a) { a = document.createElement('a'); a.className = 'cn-cta'; a.href = '#contest'; host.appendChild(a); }
    a.classList.toggle('cn-cta-soon', !open);
    a.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8M10 17h4"/></svg><span>' + (open ? 'شارك في مسابقة القراءة' : 'مسابقة القراءة تبدأ قريبًا') + '</span>';
  }
  init();
})();
