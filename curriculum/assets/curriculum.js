/* منهج المكتبة — عرض الصفحات من ملفات البيانات. لا اعتماد على أي مورد خارجي. */
(function () {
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
    ['المادة: التربية المكتبية', 'العام الدراسي: 2026/2027', 'الفصل الدراسي: الأول', 'عدد الدروس: ' + countLessons(g)]
      .forEach(function (t) { meta.appendChild(el('li', null, esc(t))); });
    head.appendChild(meta);
    if (g.source) head.appendChild(el('p', 'cv-src', esc('المصدر: ' + g.source)));
    root.appendChild(head);

    var actions = el('div', 'cv-actions');
    var pb = el('button', 'cv-btn', 'طباعة المنهج (A4)');
    pb.type = 'button';
    pb.addEventListener('click', function () { window.print(); });
    actions.appendChild(pb);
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
        sec.appendChild(lessonNode(l, ui, li));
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

  function lessonNode(l, ui, li) {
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

    if (l.quiz && l.quiz.length) {
      var dq = el('details', 'cv-fold');
      var sq = document.createElement('summary');
      sq.textContent = 'أسئلة على الدرس (' + l.quiz.length + ' أسئلة)';
      dq.appendChild(sq);
      var bq = el('div', 'cv-fold-body');
      l.quiz.forEach(function (q, i) { bq.appendChild(questionNode(q, i)); });
      bq.appendChild(keyNode(l.quiz));
      dq.appendChild(bq);
      art.appendChild(dq);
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
    var btn = el('button', 'cv-btn gold', 'طباعة الامتحان فقط');
    btn.type = 'button';
    btn.addEventListener('click', function () { printOne(box); });
    head.appendChild(btn);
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
      var d = el('details', 'cv-fold');
      var s = document.createElement('summary');
      s.textContent = 'مفتاح الإجابة (للمعلم)';
      d.appendChild(s);
      var b = el('div', 'cv-fold-body');
      var k = el('div', 'cv-key');
      var ol = el('ol');
      ex.key.forEach(function (a) { ol.appendChild(el('li', null, '<b></b>' + esc(a))); });
      k.appendChild(ol);
      b.appendChild(k);
      d.appendChild(b);
      box.appendChild(d);
    }
    return box;
  }

  function printOne(box) {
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
          ? ((g.units || []).length + ' وحدات · ' + countLessons(g) + ' دروس · ' + ((g.exams || []).length) + ' امتحان')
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
