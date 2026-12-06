/* منهج المكتبة — عرض الصفحات من ملفات البيانات. لا اعتماد على أي مورد خارجي. */
(function () {
/* Arabic count phrase: 1 وحدة واحدة، 2 وحدتان، 3-10 وحدات، 11+ وحدة */
function arN(n, few, many, one, two) {
  n = Number(n) || 0;
  if (n === 1) return one || (n + ' ' + many);
  if (n === 2) return two || (n + ' ' + many);
  if (n >= 3 && n <= 10) return n + ' ' + few;
  return n + ' ' + many;
}

  'use strict';

  var DATA = window.CV_GRADES || [];
  var STAGES = [
    { id: 'kg', name: 'رياض الأطفال', note: 'تهيئة الطفل للمكتبة وحب القصة' },
    { id: 'primary', name: 'المرحلة الابتدائية', note: 'من التعرف على المكتبة إلى مهارات البحث' },
    { id: 'prep', name: 'المرحلة الإعدادية', note: 'المراجع والفهارس والبحث الرقمي' },
    { id: 'secondary', name: 'المرحلة الثانوية', note: 'التصنيف والبحث العلمي ومصادر المعلومات' }
  ];

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function grade(id) {
    for (var i = 0; i < DATA.length; i++) if (DATA[i].id === id) return DATA[i];
    return null;
  }
  function hrefFor(id) { return id + '.html'; }

  /* ===== صفحة الصف ===== */
  function renderGrade(root, g) {
    document.title = 'منهج المكتبة — ' + g.name;

    var head = el('header', 'cv-head');
    head.appendChild(el('h1', null, esc('منهج المكتبة — ' + g.name)));
    head.appendChild(el('p', 'sub', esc(g.intro || 'منهج التربية المكتبية للعام الدراسي 2026/2027 — الفصل الدراسي الأول')));
    var meta = el('ul', 'cv-meta');
    var metaItems = ['المادة: التربية المكتبية', 'العام الدراسي: 2026/2027', 'الفصل الدراسي: الأول'];
    metaItems.push(countLessons(g) ? ('عدد الدروس: ' + countLessons(g)) : 'التوزيع الشهري المعتمد فقط');
    metaItems.forEach(function (t) { meta.appendChild(el('li', null, esc(t))); });
    head.appendChild(meta);
    if (g.source) {
      var raw = String(g.source).trim();
      var isPlan = raw.indexOf('توزيع') === 0;
      var rest = isPlan ? raw.replace(/^توزيع\s+منهج\s*/, '') : raw;
      var sp = el('p', 'cv-src');
      sp.appendChild(el('span', 'cv-src-tag ' + (isPlan ? 'plan' : 'book'), isPlan ? 'توزيع منهج' : 'كتاب الوزارة'));
      sp.appendChild(document.createTextNode(' المصدر: ' + rest));
      head.appendChild(sp);
    }
    root.appendChild(head);

    var actions = el('div', 'cv-actions');
    var pbS = el('button', 'cv-btn', 'طباعة للتلاميذ (بدون مفاتيح)');
    pbS.type = 'button';
    pbS.addEventListener('click', function () { printMode('student'); });
    actions.appendChild(pbS);
    var pbT = el('button', 'cv-btn gold', 'طباعة للمعلم (بالمفاتيح)');
    pbT.type = 'button';
    pbT.addEventListener('click', function () { printMode('teacher'); });
    actions.appendChild(pbT);
    var openAll = el('button', 'cv-btn ghost', 'فتح كل الشروح');
    openAll.type = 'button';
    openAll.addEventListener('click', function () { toggleAll(true); });
    actions.appendChild(openAll);
    var closeAll = el('button', 'cv-btn ghost', 'إغلاق كل الشروح');
    closeAll.type = 'button';
    closeAll.addEventListener('click', function () { toggleAll(false); });
    actions.appendChild(closeAll);
    root.appendChild(actions);

    /* الأهداف */
    if (g.objectives) {
      var sec = el('section', 'cv-sec');
      sec.appendChild(el('h2', null, 'أهداف المادة'));
      var grid = el('div', 'cv-obj');
      g.objectives.forEach(function (o) {
        var a = el('article');
        a.appendChild(el('h3', null, esc(o.title)));
        var ul = el('ul');
        (o.items || []).forEach(function (t) { ul.appendChild(el('li', null, esc(t))); });
        a.appendChild(ul);
        grid.appendChild(a);
      });
      sec.appendChild(grid);
      root.appendChild(sec);
    }

    /* التوزيع */
    if (g.distribution && g.distribution.length) {
      var s2 = el('section', 'cv-sec');
      s2.appendChild(el('h2', null, 'خطة التوزيع الزمني'));
      var t = el('table', 'cv-tbl');
      var thead = el('thead');
      thead.innerHTML = '<tr><th>الشهر</th><th>الوحدة</th><th>موضوعات الدرس</th></tr>';
      t.appendChild(thead);
      var tb = el('tbody');
      g.distribution.forEach(function (r) {
        var tr = el('tr');
        tr.appendChild(td('الشهر', r.month || ''));
        tr.appendChild(td('الوحدة', r.unit || ''));
        tr.appendChild(td('موضوعات الدرس', (r.lessons || []).join('، ')));
        tb.appendChild(tr);
      });
      t.appendChild(tb);
      s2.appendChild(t);
      root.appendChild(s2);
    }

    /* الوحدات والدروس */
    (g.units || []).forEach(function (u, ui) {
      var sec = el('section', 'cv-unit');
      sec.appendChild(el('h2', null, esc(u.title || ('الوحدة ' + (ui + 1)))));
      (u.lessons || []).forEach(function (l, li) {
        sec.appendChild(lessonNode(l, ui, li, g));
      });
      root.appendChild(sec);
    });

    /* الامتحانات */
    if (g.exams && g.exams.length) {
      var se = el('section', 'cv-sec');
      se.appendChild(el('h2', null, 'الامتحانات'));
      g.exams.forEach(function (ex) {
        se.appendChild(examNode(ex, g));
      });
      root.appendChild(se);
    }
  }

  function countLessons(g) {
    var n = 0;
    (g.units || []).forEach(function (u) { n += (u.lessons || []).length; });
    return n;
  }
  function td(label, txt) {
    var c = document.createElement('td');
    c.setAttribute('data-label', label);
    c.textContent = txt;
    return c;
  }
  function toggleAll(open) {
    var list = document.querySelectorAll('details.cv-fold');
    for (var i = 0; i < list.length; i++) list[i].open = open;
  }

  function lessonNode(l, ui, li, g) {
    var art = el('article', 'cv-lesson');
    var h = el('h3');
    h.appendChild(el('span', 'num', esc('الدرس ' + (li + 1))));
    h.appendChild(document.createTextNode(l.title));
    art.appendChild(h);

    if (l.outcomes && l.outcomes.length) {
      var ul = el('ul', 'outs');
      l.outcomes.forEach(function (o) { ul.appendChild(el('li', null, esc(o))); });
      art.appendChild(ul);
    }
    if (l.tags && l.tags.length) {
      var tags = el('ul', 'cv-tags');
      l.tags.forEach(function (t) { tags.appendChild(el('li', null, esc(t))); });
      art.appendChild(tags);
    }

    if (l.explain) {
      var d = el('details', 'cv-fold');
      var s = document.createElement('summary');
      s.textContent = 'شرح الدرس للتلاميذ';
      d.appendChild(s);
      var body = el('div', 'cv-fold-body');
      if (l.explain.idea) body.appendChild(el('p', 'cv-idea', esc(l.explain.idea)));
      (l.explain.body || []).forEach(function (p) { body.appendChild(el('p', null, esc(p))); });
      if (l.explain.example) body.appendChild(el('p', 'cv-example', '<b>مثال من مكتبتنا: </b>' + esc(l.explain.example)));
      d.appendChild(body);
      art.appendChild(d);
    }

    art.appendChild(planNode(l, g));

    if (l.quiz && l.quiz.length) {
      var dq = el('details', 'cv-fold');
      var sq = document.createElement('summary');
      sq.textContent = 'أسئلة على الدرس (' + l.quiz.length + ' أسئلة)';
      dq.appendChild(sq);
      var bq = el('div', 'cv-fold-body');
      l.quiz.forEach(function (q, i) { bq.appendChild(questionNode(q, i)); });
      dq.appendChild(bq);
      art.appendChild(dq);
      var kw = el('div', 'cv-key-wrap teacher-only');
      kw.appendChild(keyNode(l.quiz));
      art.appendChild(kw);
    }
    return art;
  }

  function questionNode(q, i) {
    var wrap = el('div', 'cv-q');
    wrap.appendChild(el('p', null, esc((i + 1) + '. ' + q.q)));
    if (q.type === 'tf') {
      wrap.appendChild(el('div', 'tf', '<span>صح</span><span>خطأ</span>'));
    } else if (q.options && q.options.length) {
      var ol = el('ol');
      q.options.forEach(function (o) { ol.appendChild(el('li', null, esc(o))); });
      wrap.appendChild(ol);
    }
    return wrap;
  }

  function keyNode(quiz) {
    var k = el('div', 'cv-key');
    var ol = el('ol');
    quiz.forEach(function (q) {
      var a = q.answer;
      if (Array.isArray(a)) a = a.join('، ');
      ol.appendChild(el('li', null, '<b></b>' + esc(a)));
    });
    k.appendChild(el('p', null, '<b>مفتاح الإجابة</b>'));
    k.appendChild(ol);
    return k;
  }

  function examNode(ex, g) {
    var box = el('article', 'cv-exam');
    var head = el('header');
    head.appendChild(el('h3', null, esc(ex.title)));
    head.appendChild(el('span', 'badge', esc('الزمن: ' + (ex.minutes || 15) + ' دقيقة')));
    head.appendChild(el('span', 'badge', esc('الدرجة: ' + (ex.marks || 10))));
    var btnS = el('button', 'cv-btn gold', 'طباعة الامتحان للتلاميذ');
    btnS.type = 'button';
    btnS.addEventListener('click', function () { printOne(box, 'student'); });
    head.appendChild(btnS);
    var btnT = el('button', 'cv-btn gold', 'طباعة الامتحان للمعلم');
    btnT.type = 'button';
    btnT.addEventListener('click', function () { printOne(box, 'teacher'); });
    head.appendChild(btnT);
    box.appendChild(head);

    var eh = el('div', 'cv-exam-head');
    eh.innerHTML =
      '<div><b>المدرسة:</b> <span data-cfg="school.name">مكتبة المدرسة</span></div>' +
      '<div><b>المادة:</b> التربية المكتبية</div>' +
      '<div><b>الصف:</b> ' + esc(g.name.replace('الصف ', '')) + '</div>' +
      '<div><b>الفصل الدراسي:</b> الأول</div>' +
      '<div><b>الاسم:</b> <span class="cv-name">..............................</span></div>' +
      '<div><b>الفصل:</b> <span class="cv-name">..........</span></div>';
    box.appendChild(eh);

    (ex.questions || []).forEach(function (q, i) { box.appendChild(questionNode(q, i)); });

    if (ex.key && ex.key.length) {
      var kw = el('div', 'cv-key-wrap teacher-only');
      var k = el('div', 'cv-key');
      k.appendChild(el('p', null, '<b>مفتاح الإجابة (للمعلم)</b>'));
      var ol = el('ol');
      ex.key.forEach(function (a) { ol.appendChild(el('li', null, '<b></b>' + esc(a))); });
      k.appendChild(ol);
      kw.appendChild(k);
      box.appendChild(kw);
    }
    return box;
  }

  function printMode(mode) {
    document.body.classList.remove('print-student', 'print-teacher');
    document.body.classList.add('print-' + mode);
    window.print();
  }

  /* خطة تحضير المعلم: مولدة من أهداف الدرس ومثاله داخل المكتبة */
  function toolsFor(l, g) {
    var t = (l.title || '') + ' ' + ((l.explain && l.explain.example) || '') + ' ' + ((l.outcomes || []).join(' '));
    var items = ['السبورة والطباشير', 'بطاقات ورقية للكلمات المفتاحية'];
    if (/فهرس|فهرسة|بطاق/.test(t)) items.push('صندوق الفهارس أو شاشة الفهرس الإلكتروني');
    if (/تصنيف|رف|ترتيب|أرقام|أقسام|دولاب/.test(t)) items.push('عيّنة كتب من أرفف أقسام مختلفة');
    if (/استعار|إعارة/.test(t)) items.push('استمارة استعارة مطبوعة');
    if (/معجم|قاموس|مرجع|مراجع|ببليوجراف|كشاف|مستخلص|موجز|دورية|أطلس|كتاب سنوي|كتب سنوية/.test(t)) items.push('نماذج من المراجع على طاولة العرض');
    if (/بحث|جوجل|إنترنت|رقمي|موقع|حاسب|بيانات|بنك/.test(t)) items.push('حاسب أو جهاز عرض متصل بالإنترنت');
    if (/قصة|حكاية|مطوية|عرض|رسام/.test(t)) items.push('كتاب قصة أو ورق مقوى للأنشطة');
    if (g.stage === 'kg' || g.stage === 'primary') items.push('صور ملونة وأنشطة قصيرة');
    var out = [], seen = {};
    items.forEach(function (x) { if (!seen[x]) { seen[x] = 1; out.push(x); } });
    return out;
  }

  function planNode(l, g) {
    var d = el('details', 'cv-fold cv-plan');
    var sm = document.createElement('summary');
    sm.textContent = 'خطة تحضير المعلم (للمعلم)';
    d.appendChild(sm);
    var b = el('div', 'cv-fold-body');

    b.appendChild(el('h4', null, 'الأهداف السلوكية'));
    var ul = el('ul', 'plan-obj');
    var outs = (l.outcomes && l.outcomes.length) ? l.outcomes : ['يعرف التلميذ موضوع الدرس: ' + (l.title || '')];
    outs.forEach(function (o) {
      var t = String(o);
      ul.appendChild(el('li', null, esc(/^ي/.test(t) ? ('أن يكون التلميذ قادرًا على أن ' + t) : ('أن يكون التلميذ قادرًا على ' + t))));
    });
    b.appendChild(ul);

    b.appendChild(el('h4', null, 'الأدوات والوسائل'));
    var ut = el('ul', 'plan-tools');
    toolsFor(l, g).forEach(function (x) { ut.appendChild(el('li', null, esc(x))); });
    b.appendChild(ut);

    b.appendChild(el('h4', null, 'خطوات الدرس (حصة 35 دقيقة)'));
    var tb = el('table', 'cv-tbl plan-tbl');
    var th = document.createElement('thead');
    th.innerHTML = '<tr><th>الخطوة</th><th>الزمن</th><th>ما يفعله المعلم</th></tr>';
    tb.appendChild(th);
    var tbody = document.createElement('tbody');
    var idea = (l.explain && l.explain.idea) ? l.explain.idea : ('فكرة الدرس: ' + (l.title || ''));
    var ex = (l.explain && l.explain.example) ? l.explain.example : 'ينفّذ نشاطًا عمليًا داخل المكتبة على موضوع الدرس.';
    var rows = [
      ['تمهيد', '5 دقائق', 'سؤال افتتاحي: ماذا تعرف عن «' + (l.title || '') + '»؟ واكتب على السبورة كلمتين من إجابات التلاميذ.'],
      ['عرض', '15 دقيقة', idea + ' ثم اشرح بالتفصيل مع كتاب أو نموذج في يدك.'],
      ['نشاط', '10 دقائق', ex.replace(/^في مكتبتنا\s*/, '')],
      ['تقويم', '5 دقائق', 'اسأل السؤال الأول والثاني من أسئلة الدرس، ثم اطلب من تلميذ أن يشرح الفكرة لزميله في جملتين.'],
      ['واجب', '—', 'يكتب التلميذ ثلاث جمل عن الدرس مع مثال واحد من مكتبة المدرسة.']
    ];
    rows.forEach(function (r) {
      var tr = document.createElement('tr');
      tr.appendChild(td('الخطوة', r[0]));
      tr.appendChild(td('الزمن', r[1]));
      tr.appendChild(td('ما يفعله المعلم', r[2]));
      tbody.appendChild(tr);
    });
    tb.appendChild(tbody);
    b.appendChild(tb);
    b.appendChild(el('p', 'plan-note', 'لو الحصة 45 دقيقة: زوّد العرض إلى 20 دقيقة والنشاط إلى 15 دقيقة. لو الحصة 30 دقيقة: اختصر التمهيد إلى 3 دقائق والعرض إلى 12.'));

    b.appendChild(el('h4', null, 'الربط بمكتبة المدرسة'));
    b.appendChild(el('p', null, 'ينتقل المعلم مع التلاميذ إلى المكتبة وينفّذ النشاط كما هو مكتوب: ' + ex.replace(/^في مكتبتنا\s*/, '')));

    b.appendChild(el('h4', null, 'ملاحظة فروق فردية'));
    var diff = (g.stage === 'kg' || g.stage === 'primary')
      ? 'التلاميذ الذين يقرأون ببطء: اقرأ معهم السؤال بصوت عالٍ واقبل الإجابة الشفهية. والمتفوقون: اطلب منهم مثالًا إضافيًا من رفوف المكتبة.'
      : 'من يجد صعوبة: أعطه السؤال مع خيارين فقط. والمتفوقون: اطلب منهم البحث في الفهرس أو المرجع عن مثال إضافي وتوثيقه.';
    b.appendChild(el('p', null, diff));

    d.appendChild(b);
    return d;
  }

  function printOne(box, mode) {
    document.body.classList.remove('print-student', 'print-teacher');
    document.body.classList.add('print-' + (mode || 'student'));
    var all = document.querySelectorAll('.cv-exam');
    for (var i = 0; i < all.length; i++) all[i].classList.remove('is-print-target');
    box.classList.add('is-print-target');
    box.querySelectorAll('details').forEach(function (d) { d.open = true; });
    document.body.classList.add('print-one');
    window.print();
    window.setTimeout(function () {
      document.body.classList.remove('print-one');
      box.classList.remove('is-print-target');
    }, 400);
  }

  /* ===== صفحة الفهرس ===== */
  function renderHub(root) {
    var head = el('header', 'cv-head');
    head.appendChild(el('h1', null, 'منهج المكتبة'));
    head.appendChild(el('p', 'sub', 'منهج التربية المكتبية 2026/2027 مرتبًا بالمراحل والصفوف: الأهداف، وحدات، دروس، شرح لكل درس للتلاميذ، وامتحانات بمفاتيح إجابة.'));
    var meta = el('ul', 'cv-meta');
    ['المادة: التربية المكتبية', 'العام الدراسي: 2026/2027', 'الفصل الدراسي: الأول']
      .forEach(function (t) { meta.appendChild(el('li', null, esc(t))); });
    head.appendChild(meta);
    root.appendChild(head);

    STAGES.forEach(function (st) {
      var list = DATA.filter(function (g) { return g.stage === st.id; });
      if (!list.length) return;
      var sec = el('section', 'cv-stage');
      sec.appendChild(el('h2', null, esc(st.name)));
      var grid = el('div', 'cv-grid');
      list.forEach(function (g) {
        var a = el('a', 'cv-card');
        a.href = hrefFor(g.id);
        a.appendChild(el('strong', null, esc(g.name)));
        var sub = (g.units && g.units.length)
          ? (arN((g.units || []).length, 'وحدات', 'وحدة', 'وحدة واحدة', 'وحدتان') + ' · ' + arN(countLessons(g), 'دروس', 'درساً', 'درس واحد', 'درسان') + ' · ' + arN((g.exams || []).length, 'امتحانات', 'امتحاناً', 'امتحان واحد', 'امتحانان'))
          : 'التوزيع الشهري المعتمد فقط — الشرح والامتحانات لسه';
        a.appendChild(el('small', null, esc(sub)));
        a.appendChild(el('span', 'go', 'افتح المنهج ←'));
        grid.appendChild(a);
      });
      sec.appendChild(grid);
      root.appendChild(sec);
    });

    var note = el('div', 'cv-note');
    note.innerHTML = '<b>ملاحظة:</b> المحتوى منقول من المناهج التي أرسلها أمين المكتبة (كتب وزارة التربية والتعليم وتعليمات التوجيه)، والشرح والأسئلة مكتوبة للطلاب على كل درس. الصفوف التي لم يصل منهجها بعد تظهر هنا فور وصوله.';
    root.appendChild(note);
  }

  document.addEventListener('DOMContentLoaded', function () {
    var root = document.getElementById('cv-main');
    if (!root) return;
    var gid = root.getAttribute('data-grade');
    if (gid) {
      var g = grade(gid);
      if (g) renderGrade(root, g);
      else root.appendChild(el('p', 'cv-note', 'لم يُضف منهج هذا الصف بعد.'));
    } else {
      renderHub(root);
    }
    var cfg = window.SCHOOL_CONFIG;
    if (cfg && cfg.school && cfg.school.name) {
      var s = document.querySelectorAll('[data-cfg="school.name"]');
      for (var i = 0; i < s.length; i++) s[i].textContent = 'مكتبة ' + cfg.school.name;
    }
    var yr = document.querySelectorAll('[data-cfg="year"]');
    for (var j = 0; j < yr.length; j++) yr[j].textContent = '2026/2027';
  });

  /* فتح كل الشروح قبل الطباعة ثم إعادتها كما كانت */
  var saved = null;
  window.addEventListener('beforeprint', function () {
    saved = [];
    var list = document.querySelectorAll('details.cv-fold');
    for (var i = 0; i < list.length; i++) { saved.push(list[i].open); list[i].open = true; }
  });
  window.addEventListener('afterprint', function () {
    if (!saved) return;
    var list = document.querySelectorAll('details.cv-fold');
    for (var i = 0; i < list.length && i < saved.length; i++) list[i].open = saved[i];
    saved = null;
  });
})();
