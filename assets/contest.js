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

  function nm(s) { s = String(s == null ? '' : s); return /[A-Za-z]/.test(s) && !/[؀-ۿ]/.test(s) ? '<bdi dir="ltr">' + esc(s) + '</bdi>' : esc(s); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  /* every visible string in this file goes through tr()/tf() so the contest follows the
     chosen language instead of staying Arabic; the Arabic text is the fallback. */
  function clang() { try { return sessionStorage.getItem('mols.lang') || 'ar'; } catch (e) { return 'ar'; } }
  /* جمل فرع الدمج بالخمس لغات داخل هذا الملف: ملف الترجمة العام أكبر من حد التحرير من الواجهة،
     وهذه الجمل لا تخص إلا المسابقة. لو أُضيفت لاحقًا إلى assets/i18n.js فنسخة الملف هي التي تُعرض. */
  var CN_T = {
    cn_pick_stage: { ar: 'اختر المرحلة', en: 'Choose your stage', fr: 'Choisissez votre niveau', de: 'Wähle deine Stufe', es: 'Elige tu nivel' },
    cn_cur_head_stage: { ar: 'مسابقة {g} — اختر مرحلتك، ولكل مرحلة أسئلتها بمستواها.', en: 'The {g} contest: choose your stage, and every stage has questions at its own level.', fr: 'Le concours {g} : choisissez votre niveau, chaque niveau a ses questions à son propre niveau.', de: 'Der Wettbewerb {g}: Wähle deine Stufe, jede Stufe hat Fragen auf ihrem Niveau.', es: 'El concurso {g}: elige tu nivel, y cada nivel tiene preguntas a su medida.' },
    cert_participation: { ar: 'تحميل شهادة التقدير (JPG)', en: 'Download certificate of appreciation (JPG)', fr: 'Télécharger le certificat de reconnaissance (JPG)', de: 'Anerkennungsurkunde herunterladen (JPG)', es: 'Descargar el certificado de reconocimiento (JPG)' },
    cert_appreciation: { ar: 'شهادة تقدير لأعلى درجة (JPG)', en: 'Top-score certificate of appreciation (JPG)', fr: 'Certificat de reconnaissance du meilleur score (JPG)', de: 'Anerkennungsurkunde für die höchste Punktzahl (JPG)', es: 'Certificado de reconocimiento a la mejor puntuación (JPG)' },
    cert_archive_h: { ar: 'أرشيف الشهادات', en: 'Certificates archive', fr: 'Archives des certificats', de: 'Urkundenarchiv', es: 'Archivo de certificados' },
    cert_archive_sub: { ar: 'شهادات الفائزين في الأسابيع السابقة، محفوظة بالاسم والتاريخ ولا تُحذف.', en: 'Certificates of winners from previous weeks, kept with name and date and never removed.', fr: 'Les certificats des lauréats des semaines précédentes, conservés avec le nom et la date et jamais supprimés.', de: 'Urkunden der Gewinner früherer Wochen, mit Name und Datum aufbewahrt und nie entfernt.', es: 'Certificados de los ganadores de semanas anteriores, guardados con nombre y fecha y nunca eliminados.' },
    cert_prep: { ar: 'جارٍ تجهيز الشهادة…', en: 'Preparing the certificate…', fr: 'Préparation du certificat…', de: 'Urkunde wird erstellt…', es: 'Preparando el certificado…' },
    cert_fail: { ar: 'تعذّر تجهيز الشهادة الآن. جرّب تاني.', en: 'Could not prepare the certificate right now. Please try again.', fr: 'Impossible de préparer le certificat maintenant. Réessayez.', de: 'Die Urkunde konnte gerade nicht erstellt werden. Bitte erneut versuchen.', es: 'No se pudo preparar el certificado ahora. Inténtalo de nuevo.' },
    cn_cur_note_stage: { ar: 'الأسئلة حسب المرحلة، وتختار مرحلتك بعد كده.', en: 'The questions follow your stage, which you pick next.', fr: 'Les questions dépendent de votre niveau, que vous choisissez ensuite.', de: 'Die Fragen richten sich nach deiner Stufe, die du danach wählst.', es: 'Las preguntas dependen de tu nivel, que eliges a continuación.' }
  };
  function tr(k, fb) {
    try { var d = window.molsI18n && window.molsI18n.dict && window.molsI18n.dict[clang()]; if (d && d[k]) return d[k]; } catch (e) {}
    try { var m = CN_T[k]; if (m) { var l = clang(); if (m[l]) return m[l]; } } catch (e) {}
    return fb;
  }
  function tf(k, fb, v) { return String(tr(k, fb)).replace(/\{(\w+)\}/g, function (m, g) { return v[g] == null ? m : v[g]; }); }
  function ranges(t) {
    return esc(t).replace(/(\d+)\s*-\s*(\d+)/g, '<bdi dir="ltr">$1-$2</bdi>');
  }
  function fileName(u) {
    var m = String(u).match(/\/([^\/?#]+)$/);
    return m ? m[1] : String(u);
  }
  function srcHtml(src) {
    if (!src) return '';
    var h = '<div class="cn-srcbox"><span class="cn-srclabel">' + tr('cn_src_label', 'المصدر:') + '</span><div class="cn-srcbody">';
    if (typeof src === 'string') {
      h += '<span class="cn-line cn-ar" dir="rtl">' + esc(src) + '</span>';
    } else {
      if (src.book_ar) h += '<span class="cn-line cn-ar" dir="rtl">' + esc(src.book_ar) + '</span>';
      if (src.book_la) h += '<span class="cn-line cn-la" dir="ltr">' + esc(src.book_la) + '</span>';
      if (src.grade) h += '<span class="cn-line cn-ar" dir="rtl">' + esc(src.grade) + '</span>';
      if (src.term) h += '<span class="cn-line cn-ar" dir="rtl">' + esc(src.term).replace(/(\d{4}\/\d{4})/g, '<bdi dir="ltr">$1</bdi>') + '</span>';
      if (src.lesson) h += '<span class="cn-line cn-la" dir="ltr">' + esc(src.lesson) + '</span>';
      if (src.pages) h += '<span class="cn-line cn-ar" dir="auto">' + tr('cn_src_pages', 'الصفحات: ') + ranges(src.pages) + '</span>';
      if (src.url) h += '<a class="cn-line cn-srcurl" dir="ltr" href="' + esc(src.url) + '" target="_blank" rel="noopener">' + esc(fileName(src.url)) + '</a>';
      if (src.date) h += '<span class="cn-line cn-ar" dir="auto">' + tr('cn_src_read', 'قرئت في ') + esc(src.date) + '</span>';
    }
    return h + '</div></div>';
  }
  function $(sel, el) { return (el || root).querySelector(sel); }
  function school() { var h = document.getElementById('brand-school'); return h ? h.textContent.trim() : ''; }
  function api(payload) {
    return fetch(URL_, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.assign({ mode: 'mols-contest', site: SITE }, track === 'teachers' ? { track: 'teachers' } : {}, payload)) })
      .then(function (r) { return r.json().catch(function () { return { ok: false, why: 'bad' }; }).then(function (j) { j._status = r.status; return j; }); });
  }
  function headText() {
    return track === 'teachers'
      ? { t: tr('cn_teachers_t', 'المسابقة الأسبوعية للمعلمين'), d: tr('cn_teachers_s', 'اختر مادتك من القائمة، ويأتيك اختبار من بنك أسئلتك يتجدد كل أسبوع') }
      : { t: tr('cn_students_t', 'المسابقة الأسبوعية لأحسن قارئ'), d: tr('cn_students_d', 'جاوب أسئلة قصيرة من منهج صفك — المكتبات ومهارات البحث، أو الرياضيات، أو العلوم حسب صفك') };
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
  /* أسبوع المسابقة من السبت إلى الجمعة: معرّف تاريخ السبت هو "أسبوع" الاختبار.
     بيدخل في بذرة اختيار الأسئلة، فيبقى لكل طالب ورق مختلف كل أسبوع، ولو رجع في نفس الأسبوع
     يلاقي نفس الورقة (بس مش هيقدر يعيد، المحاولة واحدة أسبوعيًا). */
  function weekKey() {
    var d = new Date(), back = (d.getDay() + 1) % 7; /* السبت = 6 → 0 */
    var sat = new Date(d.getFullYear(), d.getMonth(), d.getDate() - back);
    return sat.getFullYear() + '-' + (sat.getMonth() + 1) + '-' + sat.getDate();
  }

  function renderSoon() {
    root.innerHTML = '<div class="container">' + head() +
      '<div class="cn-card cn-soon"><span class="cn-badge">' + tr('cn_soon', 'قريبًا') + '</span>' +
      '<p>' + tr('cn_students_s2', 'اقرأ وجاوب أسئلة قصيرة، وأعلى درجة تدخل لوحة الشرف.') + '</p></div></div>';
  }

  function renderBoard(b) {
    if (b && b.archive && b.archive.length) mergeArchive(b.archive);
    var hide = cfg.hidden || [];
    function rows(list, withCert) {
      list = (list || []).filter(function (e) { return hide.indexOf(e.id) < 0; });
      if (!list.length) return '';
      return '<ol class="cn-list">' + list.slice(0, 5).map(function (e, i) {
        return '<li><span class="cn-rk">' + (i + 1) + '</span><span class="cn-nm">' + esc(e.n) + '<small>' + esc(e.c) + '</small></span><span class="cn-sc">' + e.s + '<small>' + tf('cn_out_of', 'من {n}', { n: e.t }) + '</small></span></li>';
      }).join('') + '</ol>' +
        (withCert ? '<p style="margin:10px 0 0">' + certBtnHtml('appreciation', tr('cert_appreciation', 'شهادة تقدير لأعلى درجة (JPG)'), list[0].n, track) + '</p>' : '');
    }
    var cur = rows(b && b.current, true);
    var last = b && b.lastWeek ? rows(b.lastWeek.top) : '';
    var WK = { ar:['أسبوع ',' إلى ',' (السبت – الجمعة)'], en:['Week ',' to ',' (Sat – Fri)'], fr:['Semaine ',' au ',' (sam. – ven.)'], de:['Woche ',' bis ',' (Sa. – Fr.)'], es:['Semana ',' al ',' (sáb. – vie.)'] };
    var lg = 'ar'; try { lg = sessionStorage.getItem('mols.lang') || 'ar'; } catch (e) {}
    var wv = WK[lg] || WK.ar;
    var w = b && b.week ? '<p class="cn-week">' + wv[0] + dmy(b.week.start) + wv[1] + dmy(b.week.end) + wv[2] + '</p>' : '';
    var out = w;
    out += cur ? '<h3 class="cn-h">' + tr('cn_top_week', 'المتصدرون هذا الأسبوع') + '</h3>' + cur : '<p class="cn-empty">' + tr('cn_empty', 'لا توجد نتائج بعد هذا الأسبوع. كن أول المشاركين!') + '</p>';
    if (last) out += '<h3 class="cn-h">' + tr('cn_last_week', 'أبطال الأسبوع الماضي') + '</h3>' + last;
    if (cur || last || (ARCHIVE.weeks || []).length) out += renderArchive();
    if (cur || last) out += '<p class="cn-note cn-board-line"><b>' + tr('cn_opt_head', 'المشاركة اختيارية:') + '</b> ' + tr('cn_opt_body', 'يُعرض اسم الطالب وفصله بعد المشاركة، ويُحذفان بطلب ولي الأمر في أي وقت.') + '</p>';
    return out;
  }

  function renderOpen(b) {
    root.innerHTML = '<div class="container">' + head() + tabsHtml() +
      '<div class="cn-grid"><div class="cn-card" id="cn-main"></div>' +
      '<div class="cn-card" id="cn-board">' + renderBoard(b) + '</div></div></div>';
    bindBoardCerts(); bindArchiveCerts();
    showForm();
    var lgSel = document.getElementById('mols-lang');
    if (lgSel && !lgSel.__cnHook) {
      lgSel.__cnHook = 1;
      lgSel.addEventListener('change', function () {
        if (root.querySelector('#cn-quiz') || root.querySelector('.cn-result')) return;
        try { api({ op: 'board' }).then(function (bb) { renderOpen(bb && bb.week ? bb : null); }).catch(function () { renderOpen(null); }); } catch (e) {}
      });
    }
    [].forEach.call(root.querySelectorAll('.cn-tabs button'), function (bt) {
      bt.addEventListener('click', function () {
        var n = bt.getAttribute('data-t'); if (n === track) return; track = n;
        api({ op: 'board' }).then(function (b) { renderOpen(b && b.week ? b : null); }).catch(function () { renderOpen(null); });
      });
    });
  }
  function tabsHtml() {
    if (!cfg.teachers) return '';
    return '<div class="cn-tabs" role="tablist"><button type="button" role="tab" data-t="students" aria-selected="' + (track === 'students') + '">' + tr('cn_tab_students', 'الطلاب') + '</button><button type="button" role="tab" data-t="teachers" aria-selected="' + (track === 'teachers') + '">' + tr('cn_tab_teachers', 'المعلمون') + '</button></div>';
  }

  function cfgSC() { return (window.SITE && window.SITE.config) || window.SCHOOL_CONFIG || {}; }
  var GK = { 'الأول الابتدائي': 'cn_grade_1', 'الثاني الابتدائي': 'cn_grade_2', 'الثالث الابتدائي': 'cn_grade_3', 'الرابع الابتدائي': 'cn_grade_4', 'الخامس الابتدائي': 'cn_grade_5', 'السادس الابتدائي': 'cn_grade_6',
    'الأول الإعدادي': 'cn_grade_7', 'الثاني الإعدادي': 'cn_grade_8', 'الثالث الإعدادي': 'cn_grade_9', 'الأول الثانوي': 'cn_grade_10', 'الثاني الثانوي': 'cn_grade_11', 'الثالث الثانوي': 'cn_grade_12', 'الدمج': 'cn_grade_inc' };
  /* the option value stays the Arabic class name (that is what the board stores), only the label is localized */
  function gradeOpts() { return '<option value="">' + tr('cn_pick_grade', 'اختر الصف') + '</option>' + ((cfgSC().contestClasses || cfgSC().classes) || []).map(function (c) { return '<option value="' + esc(c) + '">' + (GK[c] ? tr(GK[c], c) : esc(c)) + '</option>'; }).join(''); }
  function subjectOpts() {
    var list = [['math', 'Math'], ['science', 'Science'], ['german', 'German'], ['french', 'French'], ['english', 'English'], ['arabic', tr('cn_subj_arabic', 'العربية')], ['social', tr('cn_subj_social', 'الدراسات الاجتماعية')], ['religion', tr('cn_subj_religion', 'التربية الدينية')], ['ict', tr('cn_subj_ict', 'الحاسب الآلي')], ['art', tr('cn_subj_art', 'التربية الفنية')], ['sport', tr('cn_subj_sport', 'التربية الرياضية')]];
    var opt = tr('cn_optional', 'اختياري');
    return '<option value="">' + tr('cn_pick_subject', 'اختر المادة') + '</option>' + list.map(function (s) { return '<option value="' + s[0] + '">' + s[1] + (s[0] === 'arabic' ? ' (' + opt + ')' : '') + '</option>'; }).join('');
  }
  function secOpts() { var a = cfgSC().sections && cfgSC().sections.length ? cfgSC().sections : ['1', '2']; return '<option value="">' + tr('cn_pick_section', 'اختر الفصل') + '</option>' + a.map(function (c) { return '<option>' + esc(c) + '</option>'; }).join(''); }
  function showForm(err) {
    quizMode(false);
    var m = $('#cn-main'); var T = track === 'teachers';
    m.innerHTML = '<h3 class="cn-h">' + tr('cn_join', 'المشاركة في المسابقة') + '</h3>' +
      '<form id="cn-form" novalidate>' +
      '<label>' + tr('cn_name_lbl', 'الاسم كما سيظهر في لوحة الشرف') + ' <b class="cn-req" aria-hidden="true">*</b><input type="text" id="cn-name" maxlength="40" autocomplete="name" required></label>' +
      (T ? '<label>' + tr('cn_subject_lbl', 'المادة') + ' <b class="cn-req" aria-hidden="true">*</b><select id="cn-subject" required>' + subjectOpts() + '</select></label>' : '<label>' + tr('cn_grade_lbl', 'الصف') + ' <b class="cn-req" aria-hidden="true">*</b><select id="cn-grade" required>' + gradeOpts() + '</select></label><label>' + tr('cn_section_lbl', 'الفصل') + ' <b class="cn-req" aria-hidden="true">*</b><select id="cn-section" required>' + secOpts() + '</select></label>') +
      (T ? '<p class="cn-note">' + tr('cn_note_teachers_short', 'الأسئلة في المادة التي تختارها، تختلف من مشارك لآخر وتتجدد كل أسبوع.') + '</p>' : '<p class="cn-note" id="cn-cur-note" hidden></p>') +
      '<p class="cn-note" id="cn-data-line">' + (T ? tr('cn_data_teachers', 'المحفوظ: الاسم والمادة فقط، ويُحذفان بعد إعلان النتيجة بأسبوع على الأكثر.') : tr('cn_data_students', 'المحفوظ: اسم الطالب وفصله فقط، ويُحذفان بعد إعلان النتيجة بأسبوع على الأكثر.')) + '</p>' +
      (T ? '' : '<p class="cn-note"><b>' + tr('cn_fyi', 'للعلم:') + '</b> ' + tr('cn_fyi_body', 'المشاركة اختيارية، وولي الأمر يقدر يطلب حذف الاسم في أي وقت.') + '</p>') +
      '<p class="cn-err" id="cn-err" role="alert">' + esc(err || '') + '</p>' +
      '<button type="submit" class="btn btn-gold btn-block" id="cn-go">' + tr('cn_start_quiz', 'ابدأ الاختبار') + '</button></form>';
    var n = 1;
    if (!T) {
      var gsel = $('#cn-grade');
      var toggleCur = function () {
        loadCur().then(function (cb) {
          var cid = curIdOf(gsel.value), bank = (cid && cb[cid]) ? cb[cid] : null;
          var on = !!(bank && ((bank.qs && bank.qs.length >= 4) || (bank.subjects || []).some(function (s) { return s.qs && s.qs.length >= 4; })));
          var bx = $('#cn-books'), ad = $('#cn-add'), nt = $('#cn-cur-note'), go = $('#cn-go');
          var picked = !!gsel.value;
          if (bx) { bx.hidden = on || picked; bx.style.display = (on || picked) ? 'none' : ''; }
          if (ad) { ad.hidden = on || picked || n >= 5; ad.style.display = (on || picked) ? 'none' : ''; }
          if (go) go.disabled = picked && !on;
          if (nt) {
            nt.hidden = !picked;
            var gtxt = gsel.options && gsel.options[gsel.selectedIndex] ? gsel.options[gsel.selectedIndex].text : gsel.value;
            nt.textContent = on ? ((bank.pick === 'stage') ? tf('cn_cur_note_stage', 'الأسئلة حسب المرحلة، وتختار مرحلتك بعد كده.', { b: bank.name }) : (bank.subjects && bank.subjects.length > 1) ? tf('cn_cur_note_multi', 'الأسئلة من منهج «{b}»، وتختار المادة بعد كده.', { b: bank.name }) : tf('cn_cur_note_one', 'الأسئلة من منهج «{b}» في {s}.', { b: bank.name, s: (bank.subjects && bank.subjects[0] ? bank.subjects[0].name : tr('cn_lib_subject', 'التربية المكتبية')) }))
              : (picked ? tf('cn_cur_pending', 'أسئلة «{g}» لسه بتتجهز وهتنزل قريبًا. اختار صفًا تاني أو استنى شوية.', { g: gtxt }) : '');
          }
        }).catch(function () {});
      };
      gsel.addEventListener('change', toggleCur); toggleCur();
    }
    $('#cn-form').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var books = [].slice.call(root.querySelectorAll('.cn-book')).map(function (r) { return { t: $('.cn-bt', r).value.trim(), a: $('.cn-ba', r).value.trim() }; }).filter(function (x) { return x.t; });
      var subjSel = T ? $('#cn-subject') : null;
      var subjLabel = subjSel && subjSel.value ? subjSel.options[subjSel.selectedIndex].text.replace(' (' + tr('cn_optional', 'اختياري') + ')', '') : '';
      var data = { op: 'quiz', name: $('#cn-name').value.trim(), subject: subjSel ? subjSel.value : '', klass: T ? subjLabel : ($('#cn-grade').value && $('#cn-section').value ? $('#cn-grade').value + ' - ' + $('#cn-section').value : ''), books: books };
      var cid = T ? '' : curIdOf($('#cn-grade').value);
      var cbk = (CUR && cid && CUR[cid]) ? CUR[cid] : null;
      var e = '';
      if (data.name.length < 3) e = tr('cn_err_name', 'اكتب اسمك كاملًا.');
      else if (T && !data.subject) e = tr('cn_err_subject', 'اختر المادة.');
      else if (!data.klass && !T) e = tr('cn_err_class', 'اختر الصف والفصل.');
      else if (!cbk && !T) e = tr('cn_err_grade_pending', 'أسئلة صفك لسه بتتجهز وهتنزل قريبًا. اختار صفًا تاني أو استنى شوية.');
      if (e) { $('#cn-err').textContent = e; return; }
      var btn = $('#cn-go'); btn.disabled = true; btn.textContent = tr('cn_working', 'جارٍ تجهيز الأسئلة… قد يستغرق دقيقة');
      if (T) data.books = [];
      function workerQuiz() {
      api(data).then(function (r) {
        if (r.ok) return startQuiz(data, r);
        var msg = r.why === 'band' ? tr('cn_err_band', 'الكتب اللي كتبتها لمستوى أعلى من صفك. اختار كتابًا مناسبًا لمستواك، ولو مش عارف اسأل أمين المكتبة.') : r.why === 'already' ? tr('cn_already', 'سجّلنا مشاركتك هذا الأسبوع بالفعل. تعود فرصتك السبت القادم.') :
          (r.why === 'ip' || r.why === 'cap') ? tr('cn_daily', 'عدد المحاولات اليوم كبير. جرّب غدًا من فضلك.') : (r.why === 'busy' ? tr('cn_busy', 'تجهيز الأسئلة مزدحم الآن. جرّب بعد دقائق، وإن استمر فجرّب غدًا. لم تُحتسب محاولتك.') : tr('cn_fail', 'تعذّر تجهيز الأسئلة الآن. جرّب بعد قليل.'));
        showForm(msg);
      }).catch(function () { showForm(tr('cn_offline', 'لا يوجد اتصال بالإنترنت. جرّب مرة أخرى.')); });
      }
      if (T) { workerQuiz(); return; }
      if (cbk) { if (cbk.subjects && cbk.subjects.length > 1) { chooseSubject(data, cbk); return; } startCurQuiz(data, (cbk.subjects && cbk.subjects[0]) || cbk); return; }
      loadBands().then(function (bands) {
        var lvB = levelOf(data.klass), bad = null;
        for (var i = 0; i < books.length; i++) {
          var bnd = bandOf(books[i].t, bands);
          if (bnd !== null && bnd > lvB) { bad = books[i].t; break; }
        }
        if (bad) { btn.disabled = false; btn.textContent = tr('cn_start_quiz', 'ابدأ الاختبار'); $('#cn-err').textContent = tf('cn_err_band_book', 'كتاب «{b}» لمستوى أعلى من صفك. اختار كتابًا مناسبًا لمستواك، ولو مش عارف أي كتاب يناسبك اسأل أمين المكتبة.', { b: bad }); return; }
        loadBanks().then(function (bk) {
          var st = staticQuiz(bk, data, books);
          if (st) { startQuiz(data, st); return; }
          workerQuiz();
        }).catch(function () { workerQuiz(); });
      }).catch(function () { workerQuiz(); });
      loadBanks().then(function (bk) { var st = staticQuiz(bk, data, books); if (st) { startQuiz(data, st); return; } workerQuiz(); }).catch(function () { workerQuiz(); });
    });
  }

  var CUR = null;
  function loadCur() {
    if (CUR) return Promise.resolve(CUR);
    return fetch('data/contest-curriculum.json?_=' + Math.floor(Date.now() / 300000))
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { CUR = (j && j.grades) ? j.grades : {}; return CUR; })
      .catch(function () { return {}; });
  }
  var CUR_ORD = { 'الأول': 1, 'الاول': 1, 'الثاني': 2, 'الثالث': 3, 'الرابع': 4, 'الخامس': 5, 'السادس': 6 };
  function curIdOf(klass) {
    var s = String(klass || '').trim();
    if (/^kg\s*1/i.test(s)) return 'kg1';
    if (/^kg\s*2/i.test(s)) return 'kg2';
    if (/دمج|inclusion|inklusion|inclusi[oó]n/i.test(s)) return 'inc';
    var m = s.match(/^(الأول|الاول|الثاني|الثالث|الرابع|الخامس|السادس)\s+(الابتدائي|الإعدادي|الاعدادي|الثانوي)/);
    if (!m) return '';
    var n = CUR_ORD[m[1]], st = m[2];
    if (/الابتدائي/.test(st)) return 'p' + n;
    if (/عداد/.test(st)) return 'e' + n;
    return 's' + n;
  }
  var BANK = null;
  function loadBanks() {
    if (BANK) return Promise.resolve(BANK);
    return fetch('data/contest-banks.json?_=' + Math.floor(Date.now() / 300000))
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { BANK = j; return j; })
      .catch(function () { return null; });
  }
  function normTitle(s) {
    return String(s || '').replace(/[\u064B-\u065F\u0640]/g, '').replace(/[\u0623\u0625\u0622]/g, '\u0627')
      .replace(/\u0649/g, '\u064A').replace(/\u0629/g, '\u0647').replace(/^\u0627\u0644/, '').replace(/\s+/g, ' ').trim();
  }
  function levelOf(klass) {
    var s = String(klass || '');
    var r0 = s.replace(/[\u0660-\u0669]/g, function (c) { return String(c.charCodeAt(0) - 1632); });
    if (/(^|[^a-z])(kg|k\.g|kindergarten|preschool|pre[- ]?school)([^a-z]|$)/i.test(r0) || /\u0643\u064a\s*\u062c\u064a|\u062a\u0645\u0647\u064a\u062f\u064a|\u062d\u0636\u0627\u0646|\u0631\u0648\u0636|\u0631\u064a\u0627\u0636\s*(\u0627\u0644)?\s*\u0627\u0637\u0641\u0627\u0644/.test(r0)) return 0;
    var g = 0, m = r0.match(/[1-6]/); if (m) g = +m[0];
    if (/\u0627\u0628\u062a\u062f\u0627\u0626/.test(r0)) return g >= 4 ? 2 : 1;
    if (/\u0627\u0639\u062f\u0627\u062f|\u0625\u0639\u062f\u0627\u062f/.test(r0)) return 3;
    if (/\u062b\u0627\u0646\u0648\u064a/.test(r0)) return 4;
    if (g >= 1) return 2;
    return 0;
  }
  function seedOf(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function pickN(list, n, seed) {
    var a = list.slice(), out = [], st = seed || 1;
    while (a.length && out.length < n) { st = (st * 1103515245 + 12345) & 0x7fffffff; out.push(a.splice(st % a.length, 1)[0]); }
    return out;
  }
  function shuffleQs(qs, seed) {
    return qs.map(function (q, qi) {
      var idx = q.o.map(function (_, k) { return k; }), st = (seedOf(String(q.id || qi) + '|' + seed) || 1);
      for (var i = idx.length - 1; i > 0; i--) { st = (st * 1103515245 + 12345) & 0x7fffffff; var j = st % (i + 1), t = idx[i]; idx[i] = idx[j]; idx[j] = t; }
      var o = idx.map(function (k) { return q.o[k]; });
      return { id: q.id, q: q.q, o: o, a: idx.indexOf(q.a) };
    });
  }
  var BANDS = null;
  function loadBands() {
    if (BANDS) return Promise.resolve(BANDS);
    return fetch('data/book-bands.json?_=' + Math.floor(Date.now() / 600000))
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { BANDS = j && j.bands ? j.bands : {}; return BANDS; })
      .catch(function () { return {}; });
  }
  function bandOf(title, bands) {
    var want = normTitle(title);
    if (!want || !bands) return null;
    var keys = Object.keys(bands);
    for (var i = 0; i < keys.length; i++) { if (normTitle(keys[i]) === want) return +bands[keys[i]]; }
    return null;
  }
  function staticQuiz(bk, data, books) {
    if (!bk || !bk.books || !bk.books.length || !books.length) return null;
    var lv = levelOf(data.klass), seed = seedOf(data.name + '|' + data.klass + '|' + (bk.week || '') + '|' + weekKey());
    var items = [];
    for (var i = 0; i < books.length; i++) {
      var want = normTitle(books[i].t), found = null;
      for (var k = 0; k < bk.books.length; k++) { if (normTitle(bk.books[k].t) === want) { found = bk.books[k]; break; } }
      if (!found) return null;
      var rung = found.rungs && (found.rungs[lv] || found.rungs[String(lv)]);
      if (!rung || !rung.qs || rung.qs.length < 4) return null;
      items.push({ title: found.t, src: rung.src || '', questions: pickN(rung.qs, Math.min(5, rung.qs.length), seed + i) });
    }
    return { ok: true, static: true, lv: lv, week: bk.week, token: '', items: items };
  }

  function chooseSubject(data, grade) {
    var subs = grade.subjects || [], m = $('#cn-main'), stg = grade.pick === 'stage';
    m.innerHTML = '<h3 class="cn-h">' + (stg ? tr('cn_pick_stage', 'اختر المرحلة') : tr('cn_pick_subject', 'اختر المادة')) + '</h3><p class="cn-note">' + (stg ? tf('cn_cur_head_stage', 'مسابقة {g} — اختر مرحلتك، ولكل مرحلة أسئلتها بمستواها.', { g: esc(grade.name) }) : tf('cn_cur_head', 'مسابقة {g} — كل مادة أسئلتها من كتابها الرسمي.', { g: esc(grade.name) })) + '</p>' +
      subs.map(function (s, i) { return '<button type="button" class="btn btn-outline btn-block cn-subj" data-i="' + i + '" style="margin-bottom:10px">' + nm(s.name) + '</button>'; }).join('') +
      '<button type="button" class="btn btn-outline cn-add" id="cn-back2">' + tr('cn_back', 'رجوع') + '</button>';
    quizMode(false);
    m.scrollIntoView({ behavior: 'smooth', block: 'start' });
    [].forEach.call(m.querySelectorAll('.cn-subj'), function (bt) {
      bt.addEventListener('click', function () { startCurQuiz(data, subs[+bt.getAttribute('data-i')]); });
    });
    var bk = $('#cn-back2'); if (bk) bk.addEventListener('click', function () { showForm(); });
  }

  function startCurQuiz(data, bank) {
    var seed = seedOf(data.name + '|' + data.klass + '|' + bank.name + '|' + weekKey());
    var qs = shuffleQs(pickN(bank.qs, Math.min(5, bank.qs.length), seed), seed);
    var m = $('#cn-main');
    var html = '<h3 class="cn-h">' + tf('cn_cur_quiz_t', 'مسابقة {b}', { b: nm(bank.name) }) + '</h3>' +
      '<div class="cn-prog" aria-live="polite"><div class="cn-prog-bar"><i id="cn-pbar"></i></div><span id="cn-ptxt"></span></div>' +
      '<p class="cn-note">' + tf('cn_cur_quiz_note', 'الأسئلة من منهج «{b}». محاولة واحدة أسبوعيًا لكل مشارك.', { b: nm(bank.name) }) + '</p><form id="cn-quiz">';
    qs.forEach(function (q, qn) {
      html += '<div class="cn-q"><p dir="auto">' + (qn + 1) + '. ' + esc(q.q) + '</p>';
      q.o.forEach(function (o, k) { html += '<label class="cn-opt"><input type="radio" name="q' + qn + '" value="' + k + '"><span dir="auto">' + esc(o) + '</span></label>'; });
      html += '</div>';
    });
    html += srcHtml(bank.src);
    html += '<p class="cn-err" id="cn-err" role="alert"></p><button type="submit" class="btn btn-gold btn-block" id="cn-fin">' + tr('cn_submit', 'تسليم الإجابات') + '</button></form>';
    m.innerHTML = html; quizMode(true); m.scrollIntoView({ behavior: 'smooth', block: 'start' });
    function prog() { var d = 0; for (var i = 0; i < qs.length; i++) if (root.querySelector('input[name="q' + i + '"]:checked')) d++; $('#cn-pbar').style.width = (d * 100 / qs.length) + '%'; $('#cn-ptxt').textContent = tf('cn_prog', 'سؤال {a} من {b}', { a: Math.min(d + 1, qs.length), b: qs.length }); }
    $('#cn-quiz').addEventListener('change', prog); prog();
    $('#cn-quiz').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var ans = [];
      for (var i = 0; i < qs.length; i++) { var c = root.querySelector('input[name="q' + i + '"]:checked'); if (!c) { $('#cn-err').textContent = tf('cn_err_missing', 'جاوب كل الأسئلة قبل التسليم (ناقص سؤال {n}).', { n: i + 1 }); return; } ans.push(+c.value); }
      var score = 0; qs.forEach(function (q, i) { if (ans[i] === q.a) score++; });
      var b = $('#cn-fin'); b.disabled = true; b.textContent = tr('cn_submitting', 'جارٍ التسليم…');
      try { localStorage.setItem('mols:last', JSON.stringify({ n: data.name, k: data.klass, s: bank.name, sc: score, t: qs.length, ts: Date.now() })); } catch (e) {}
      api({ op: 'boardsub', name: data.name, klass: data.klass, subject: bank.name, score: score, total: qs.length }).then(function (g) {
        showCurResult(data, bank, score, qs.length, g);
        api({ op: 'board' }).then(function (bb) { if (bb && bb.week) { $('#cn-board').innerHTML = renderBoard(bb); bindBoardCerts(); bindArchiveCerts(); } }).catch(function () {});
      }).catch(function () { showCurResult(data, bank, score, qs.length, null); });
    });
  }

  function showCurResult(data, bank, score, total, g) {
    quizMode(false);
    var line = 'نتيجتي في المسابقة الأسبوعية - ' + school() + '\nالاسم: ' + data.name + '\nالصف: ' + data.klass + '\nالمسابقة: منهج ' + bank.name + '\nالنتيجة: ' + score + ' من ' + total;
    var rank = (g && g.ok && g.rank) ? '<p class="cn-cheer">' + tf('cn_cheer', 'أحسنت يا {n}! ترتيبك الآن {r} من {e}.', { n: esc(data.name.split(' ')[0]), r: g.rank, e: g.entries }) + '</p>'
      : '<p class="cn-note">' + (g && g.why === 'already' ? tr('cn_already_short', 'سجّلنا مشاركتك هذا الأسبوع بالفعل.') : tr('cn_offline_grade', 'درجتك محفوظة على جهازك وظاهرة هنا، ولوحة الشرف هتتحدث أول ما الاتصال يرجع.')) + '</p>';
    $('#cn-main').innerHTML = '<div class="cn-result"><div class="cn-big">' + score + '<small>' + tf('cn_out_of', 'من {n}', { n: total }) + '</small></div>' + rank +
      srcHtml(bank.src) +
      '<a class="btn btn-gold btn-block" target="_blank" rel="noopener" href="' + waLink(line) + '">' + tr('cn_send_wa', 'أرسل نتيجتي للأمين') + '</a>' +
      certBtnHtml('participation', tr('cert_participation', 'تحميل شهادة التقدير (JPG)'), data.name, track) + '</div>';
    bindCert($('#cn-main'), 'participation', data.name);
    $('#cn-main').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function waLink(text) { return 'https://wa.me/' + libWa + '?text=' + encodeURIComponent(text); }

  /* ===== شهادات المسابقة: ترسم الاسم والتاريخ على قالب الشهادة وتصدّر JPG على جهاز المشارك.
     القوالب وإحداثيات خانات الاسم والتاريخ في data/cert-template.json، فلو التصميم سلّم قالبًا
     جديدًا بيتغيّر الملف ده بس من غير كود. الأرشيف في data/cert-archive.json: كل أسبوع سطر
     لكل فرع، ومفيش حذف. ===== */
  var AR_MON = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  var ARCHIVE = { weeks: [] };
  function arNum(n) { return String(n).replace(/[0-9]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'[+c]; }); }
  function certToday() { var d = new Date(); return arNum(d.getDate()) + ' ' + AR_MON[d.getMonth()] + ' ' + arNum(d.getFullYear()); }
  function certIso() { var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; }; return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()); }
  function certBtnHtml(kind, label, name, trk, small) {
    var cls = small ? 'btn btn-outline cn-cert cn-cert-sm' : 'btn btn-outline btn-block cn-cert';
    var st = small ? ' style="margin-inline-start:8px;padding:5px 12px;font-size:13px"' : '';
    return '<button type="button" class="' + cls + '"' + st + ' data-cert="' + kind + '"' +
      (name ? ' data-n="' + esc(name) + '"' : '') + (trk ? ' data-t="' + esc(trk) + '"' : '') + ' hidden>' + esc(label) + '</button>';
  }
  function bindCert(scope, kind, fallbackName) {
    if (!window.MolsCert) return;
    var btn = scope.querySelector('.cn-cert[data-cert="' + kind + '"]');
    if (!btn || btn.__bound) return;
    var nm0 = btn.getAttribute('data-n') || fallbackName || '';
    var trk = btn.getAttribute('data-t') || track;
    window.MolsCert.ready().then(function (c) {
      if (!c || !nm0) return;
      btn.hidden = false; btn.__bound = 1;
      btn.addEventListener('click', function () {
        var old = btn.textContent;
        btn.disabled = true; btn.textContent = tr('cert_prep', 'جارٍ تجهيز الشهادة…');
        window.MolsCert.download({ kind: kind, track: trk, name: nm0, date: certToday(), iso: certIso() })
          .then(function (ok) {
            btn.disabled = false; btn.textContent = old;
            if (!ok) { btn.textContent = tr('cert_fail', 'تعذّر تجهيز الشهادة الآن. جرّب تاني.'); setTimeout(function () { btn.textContent = old; }, 4000); }
          });
      });
    }).catch(function () {});
  }
  function bindBoardCerts() { var bd = $('#cn-board'); if (bd) bindCert(bd, 'appreciation'); }
  function dmy2(iso) { var p = String(iso || '').split('-'); return p.length === 3 ? p[2] + '/' + p[1] : iso; }
  /* أرشيف الأسابيع السابقة ييجي من العامل (b.archive) — أسماء الفائزين محفوظة في KV ولا تُحذف.
     ملف data/cert-archive.json يفضل شغال كمان لو حطّينا فيه أسطر بإيدينا. */
  function mergeArchive(list) {
    if (!ARCHIVE.weeks) ARCHIVE.weeks = [];
    var have = {};
    ARCHIVE.weeks.forEach(function (e) { have[(e.week || '') + '|' + (e.track || 'students') + '|' + (e.name || '')] = 1; });
    (list || []).forEach(function (e) {
      if (!e || !e.name) return;
      var trk = (e.track === 't' || e.track === 'teachers') ? 'teachers' : 'students';
      var k = (e.week || '') + '|' + trk + '|' + e.name;
      if (have[k]) return; have[k] = 1;
      ARCHIVE.weeks.push({ week: e.week, name: e.name, klass: e.klass, score: e.score, total: e.total, track: trk });
    });
    ARCHIVE.weeks.sort(function (a, b) { return String(b.week || '').localeCompare(String(a.week || '')); });
  }
  function renderArchive() {
    var list = (ARCHIVE && ARCHIVE.weeks) || [];
    if (!list.length) return '';
    var seen = {}, out = '';
    list.forEach(function (e) { seen[e.week] = seen[e.week] || []; seen[e.week].push(e); });
    var wks = Object.keys(seen).sort().reverse();
    wks.forEach(function (w) {
      out += '<li style="margin:0 0 10px"><b>أسبوع ' + dmy2(w) + '</b><ul style="margin:6px 0 0;padding-inline-start:18px">' +
        seen[w].map(function (e) {
          return '<li>' + esc(e.name) + (e.klass ? ' <small>(' + esc(e.klass) + ')</small>' : '') +
            (e.score != null ? ' <small>' + e.score + (e.total ? '/' + e.total : '') + '</small>' : '') +
            ' ' + certBtnHtml('appreciation', tr('cert_appreciation', 'شهادة تقدير لأعلى درجة (JPG)'), e.name, e.track || 'students', true) + '</li>';
        }).join('') + '</ul></li>';
    });
    return '<details class="cn-archive" style="margin-top:18px;border-top:1px solid var(--line);padding-top:12px">' +
      '<summary style="cursor:pointer;font-weight:800;color:var(--navy);padding:4px 0">' + tr('cert_archive_h', 'أرشيف الشهادات') + ' (' + list.length + ')</summary>' +
      '<p class="cn-note" style="margin:8px 0 10px">' + tr('cert_archive_sub', 'شهادات الفائزين في الأسابيع السابقة، محفوظة بالاسم والتاريخ ولا تُحذف.') + '</p>' +
      '<ul style="list-style:none;padding:0;margin:0">' + out + '</ul></details>';
  }
  function bindArchiveCerts() {
    var ar = root.querySelector('.cn-archive'); if (!ar) return;
    [].forEach.call(ar.querySelectorAll('.cn-cert[data-cert="appreciation"]'), function (b) { bindCert(ar, 'appreciation', b.getAttribute('data-n')); });
  }

  function startQuiz(data, r) {
    var m = $('#cn-main');
    var reviews = r.items.filter(function (x) { return x.status === 'review'; });
    var quizzes = r.items.filter(function (x) { return x.status === 'quiz'; });
    function revBlock() {
      if (!reviews.length) return '';
      return '<div class="cn-review"><b>' + tr('cn_review_head', 'كتب لم نحتسبها:') + '</b><ul>' + reviews.map(function (x) { return '<li>' + esc(x.title) + '</li>'; }).join('') +
        '</ul><p>' + tr('cn_review_body', 'لم نجد لهذه الكتب مصدرًا موثوقًا نبني عليه أسئلة صحيحة، ولن نضع أسئلة بالتخمين، فتم تجاوزها تلقائيًا ولا تدخل في درجتك. جرّب كتابة العنوان كما هو معروف (مثال: «الأيام» وليس «كتاب الأيام»).') + '</p></div>';
    }
    if (!quizzes.length) {
      m.innerHTML = '<h3 class="cn-h">' + tr('cn_notfound', 'لم نجد أسئلة لكتبك') + '</h3>' + revBlock() + '<button type="button" class="btn btn-outline cn-add" id="cn-back">' + tr('cn_back', 'رجوع') + '</button>';
      $('#cn-back').addEventListener('click', function () { showForm(); });
      return;
    }
    var QLG = 'ar'; try { QLG = sessionStorage.getItem('mols.lang') || 'ar'; } catch (e) {}
    var QH = { ar:['الاختبار','مادة'], en:['The quiz','Subject'], fr:['Le test','Matière'], de:['Das Quiz','Fach'], es:['El test','Materia'] };
    var qh = QH[QLG] || QH.ar;
    var subjTxt = (r && r.subject) ? ' — ' + qh[1] + ' ' + nm(r.subject) : '';
    var html = '<h3 class="cn-h">' + qh[0] + subjTxt + '</h3><div class="cn-prog" aria-live="polite"><div class="cn-prog-bar"><i id="cn-pbar"></i></div><span id="cn-ptxt"></span></div><p class="cn-note">' + tr('cn_quiz_note', 'اختر إجابة واحدة لكل سؤال. محاولة واحدة أسبوعيًا لكل مشارك، ولا يمكن إعادة الاختبار قبل السبت القادم.') + '</p><form id="cn-quiz">';
    var qn = 0;
    quizzes.forEach(function (it) {
      html += '<fieldset class="cn-fs"><legend dir="auto">' + esc(it.title) + '</legend>' + (it.src ? '<p class="cn-src">' + tf('cn_wiki_src', 'المصدر: مقالة ويكيبيديا («{s}»)', { s: esc(it.src) }) + '</p>' : '');
      it.questions.forEach(function (q) {
        html += '<div class="cn-q"><p dir="auto">' + (qn + 1) + '. ' + esc(q.q) + '</p>';
        q.o.forEach(function (o, k) { html += '<label class="cn-opt"><input type="radio" name="q' + qn + '" value="' + k + '"><span dir="auto">' + esc(o) + '</span></label>'; });
        html += '</div>'; qn++;
      });
      html += '</fieldset>';
    });
    html += revBlock() + '<p class="cn-err" id="cn-err" role="alert"></p><button type="submit" class="btn btn-gold btn-block" id="cn-fin">' + tr('cn_submit', 'تسليم الإجابات') + '</button></form>';
    m.innerHTML = html;
    quizMode(true);
    m.scrollIntoView({ behavior: 'smooth', block: 'start' });
    function prog() { var d = 0; for (var i = 0; i < qn; i++) if (root.querySelector('input[name="q' + i + '"]:checked')) d++; $('#cn-pbar').style.width = (qn ? d * 100 / qn : 0) + '%'; $('#cn-ptxt').textContent = tf('cn_prog', 'سؤال {a} من {b}', { a: Math.min(d + 1, qn), b: qn }); }
    $('#cn-quiz').addEventListener('change', prog); prog();
    $('#cn-quiz').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var ans = [];
      for (var i = 0; i < qn; i++) { var c = root.querySelector('input[name="q' + i + '"]:checked'); if (!c) { $('#cn-err').textContent = tf('cn_err_missing', 'جاوب كل الأسئلة قبل التسليم (ناقص سؤال {n}).', { n: i + 1 }); return; } ans.push(+c.value); }
      var b = $('#cn-fin'); b.disabled = true; b.textContent = tr('cn_marking', 'جارٍ التصحيح…');
      var payload = r.static
        ? { op: 'gradesub', name: data.name, klass: data.klass, phone: '', lv: r.lv, week: r.week,
            items: r.items.map(function (it, bi) {
              var base = 0; for (var z = 0; z < bi; z++) base += r.items[z].questions.length;
              return { t: it.title, qs: it.questions.map(function (q, qi) { return { id: q.id, a: ans[base + qi] }; }) };
            }) }
        : { op: 'grade', token: r.token, answers: ans };
      api(payload).then(function (g) {
        if (!g.ok) { $('#cn-err').textContent = g.why === 'expired' ? tr('cn_expired', 'انتهت مهلة الاختبار (ساعة واحدة)، وسُجّلت مشاركتك لهذا الأسبوع فلا يمكن إعادة الاختبار قبل السبت القادم. تواصل مع أمين المكتبة إن احتجت مساعدة.') : tr('cn_gradefail', 'تعذّر التصحيح. حاول مرة أخرى.'); b.disabled = false; b.textContent = tr('cn_submit', 'تسليم الإجابات'); return; }
        showResult(data, r, g, ans, reviews);
        api({ op: 'board' }).then(function (bb) { if (bb && bb.week) $('#cn-board').innerHTML = renderBoard(bb); }).catch(function () {});
      }).catch(function () { $('#cn-err').textContent = tr('cn_offline2', 'لا يوجد اتصال. حاول مرة أخرى.'); b.disabled = false; b.textContent = tr('cn_submit', 'تسليم الإجابات'); });
    });
  }

  function showResult(data, r, g, ans, reviews) {
    quizMode(false);
    var books = r.items.map(function (x) { return x.title; }); var TT = track === 'teachers';
    var t = (TT ? 'نتيجتي في مسابقة المعلمين - ' : 'نتيجتي في المسابقة الأسبوعية - ') + school() + '\nالاسم: ' + data.name + '\n' + (TT ? 'المادة: ' + (data.klass || '-') : 'الصف: ' + data.klass) + '\n' + '\n' + (TT ? 'المحاور: ' : 'الكتب: ') + books.join('، ') + '\nالنتيجة: ' + g.score + ' من ' + g.total;
    $('#cn-main').innerHTML = '<div class="cn-result"><div class="cn-big">' + g.score + '<small>' + tf('cn_out_of', 'من {n}', { n: g.total }) + '</small></div>' +
      '<p class="cn-cheer">' + tf('cn_cheer', 'أحسنت يا {n}! ترتيبك الآن {r} من {e}.', { n: esc(data.name.split(' ')[0]), r: g.rank, e: g.entries }) + '</p>' +
      '<p class="cn-note">' + tr('cn_result_note', 'لتأكيد مشاركتك أرسل نتيجتك للأمين عبر واتساب ليتواصل معك إن فزت.') + '</p>' +
      '<a class="btn btn-gold btn-block" target="_blank" rel="noopener" href="' + waLink(t) + '">' + tr('cn_send_wa', 'أرسل نتيجتي للأمين') + '</a>' +
      certBtnHtml('participation', tr('cert_participation', 'تحميل شهادة التقدير (JPG)'), data.name, track) + '</div>';
    bindCert($('#cn-main'), 'participation', data.name);
    $('#cn-main').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function init() {
    guardToTop();
    Promise.all([
      fetch('data/contest.json?_=' + Date.now()).then(function (r) { return r.json(); }).catch(function () { return {}; }),
      fetch('data/portal-data.json').then(function (r) { return r.json(); }).catch(function () { return {}; }),
      fetch('data/cert-archive.json?_=' + Date.now()).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })
    ]).then(function (a) {
      if (a[2] && a[2].weeks && a[2].weeks.length) ARCHIVE = a[2];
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
    a.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8M10 17h4"/></svg><span>' + (open ? tr('cta_contest', 'شارك في مسابقة القراءة') : tr('cn_cta_soon', 'مسابقة القراءة تبدأ قريبًا')) + '</span>';
  }
  init();
})();
