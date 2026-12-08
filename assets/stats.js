/* إحصاء المسابقات: reads aggregate numbers from the worker (Analytics Engine). No names, no fake values. */
(function () {
  var URL_ = 'https://fehras-ai.selim30630.workers.dev';
  var SITE = (window.SITE && window.SITE.config && window.SITE.config.id) || 'mols';
  var ALLG = ['KG1', 'KG2', 'الدمج', 'الأول الابتدائي', 'الثاني الابتدائي', 'الثالث الابتدائي', 'الرابع الابتدائي', 'الخامس الابتدائي', 'السادس الابتدائي', 'الأول الإعدادي', 'الثاني الإعدادي', 'الثالث الإعدادي', 'الأول الثانوي', 'الثاني الثانوي', 'الثالث الثانوي'];
  var CFGC = (window.SITE && window.SITE.config && (window.SITE.config.contestClasses || window.SITE.config.classes)) || ALLG;
  var GRADES = CFGC.filter(function (g) { return ALLG.indexOf(g) >= 0; }); if (!GRADES.length) GRADES = ALLG;
  var GKEY = { 'الدمج': 'cn_grade_inc' };
  ALLG.slice(3).forEach(function (g, i) { GKEY[g] = 'cn_grade_' + (i + 1); });
  var SUBJ = [['math', 'Math', 0], ['science', 'Science', 0], ['german', 'German', 0], ['french', 'French', 0], ['english', 'English', 0], ['arabic', 'العربية', 'st_s_arabic'], ['social', 'الدراسات الاجتماعية', 'st_s_social'], ['religion', 'التربية الدينية', 'st_s_religion'], ['ict', 'الحاسب الآلي', 'st_s_ict'], ['art', 'التربية الفنية', 'st_s_art'], ['sport', 'التربية الرياضية', 'st_s_sport']];
  var COL = ['#D9A52C', '#1B4AA0', '#1E9E6A', '#E0603F', '#7A4FC4', '#0E9AB8'];
  var ICONS = [
    '<svg viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
    '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="M3 8l9-4 9 4-9 4-9-4z"/><path d="M7 10v5c0 1.5 2.5 3 5 3s5-1.5 5-3v-5"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>'
  ];
  var data = null, failed = false;
  function lang() { try { return sessionStorage.getItem('mols.lang') || 'ar'; } catch (e) { return 'ar'; } }
  function t(k, fb) { var d = window.molsI18n && window.molsI18n.dict; var l = lang(); return (d && d[l] && d[l][k]) || (d && d.ar && d.ar[k]) || fb; }
  function fmtTime(iso) { try { var d = new Date(iso); return new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Cairo', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false }).format(d); } catch (e) { return String(iso || ''); } }
  function num(n) { try { return new Intl.NumberFormat('en-US').format(n); } catch (e) { return String(n); } }
  function pct(n) { return num(Math.round(n * 10) / 10) + '%'; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function gName(g) { return GKEY[g] ? t(GKEY[g], g) : g; }
  function sName(s) { return s[2] ? t(s[2], s[1]) : s[1]; }
  function rows(items, key, color) {
    var max = 0; items.forEach(function (i) { if (i.v > max) max = i.v; });
    return items.map(function (i, ix) {
      var w = key === 'pct' ? i.v : (max > 0 ? i.v * 100 / max : 0);
      var c = COL[(ix + color) % COL.length];
      return '<div class="st-row"><span class="st-name">' + esc(i.n) + '</span><span class="st-bar"><b style="width:' + Math.max(0, Math.min(100, w)) + '%;background:' + c + '"></b></span><span class="st-val">' + (key === 'pct' ? pct(i.v) : num(i.v)) + '</span></div>';
    }).join('');
  }
  function box(title, dot, html) { return '<section class="st-box"><h3><i style="background:' + dot + '"></i>' + esc(title) + '</h3>' + html + '</section>'; }
  function render() {
    var root = document.getElementById('st-root'); if (!root) return;
    root.querySelectorAll('[data-st]').forEach(function (el) { el.textContent = t(el.getAttribute('data-st'), el.textContent); });
    var tt = data && data.totals ? data.totals : { entries: 0, students: 0, teachers: 0, avg: 0 };
    var st = data && data.students ? data.students : {}, te = data && data.teachers ? data.teachers : {};
    var cards = [['st_c_total', 'إجمالي الدخول', num(tt.entries)], ['st_c_students', 'عدد التلاميذ', num(tt.students)], ['st_c_teachers', 'عدد المعلمين', num(tt.teachers)], ['st_c_avg', 'متوسط النتيجة', pct(tt.avg)]];
    document.getElementById('st-cards').innerHTML = cards.map(function (c, i) {
      return '<div class="st-card st-c' + (i + 1) + '"><span class="st-ic" aria-hidden="true">' + ICONS[i] + '</span><span class="st-num">' + c[2] + '</span><span class="st-lbl">' + esc(t(c[0], c[1])) + '</span></div>';
    }).join('');
    var upd = document.getElementById('st-updated');
    if (upd) upd.textContent = (data && data.updated) ? (t('st_updated', 'آخر تحديث: ') + fmtTime(data.updated)) : '';
    var msg = document.getElementById('st-msg');
    msg.textContent = failed ? t('st_err', 'تعذّر تحميل الإحصاء الآن. حاول مرة أخرى بعد قليل.') : !data ? t('st_loading', 'جارٍ تحميل الأرقام…') : (tt.entries === 0 ? t('st_zero', 'لا توجد بيانات بعد. ستظهر الأرقام هنا مع أول مشاركة في المسابقة.') : '');
    var gi = GRADES.map(function (g) { return { n: gName(g), v: st[g] ? st[g].n : 0 }; });
    var si = SUBJ.map(function (s) { return { n: sName(s), v: te[s[0]] ? te[s[0]].n : 0 }; });
    var ga = GRADES.map(function (g) { return { n: gName(g), v: st[g] ? st[g].avg : 0 }; });
    var sa = SUBJ.map(function (s) { return { n: sName(s), v: te[s[0]] ? te[s[0]].avg : 0 }; });
    document.getElementById('st-blocks').innerHTML =
      box(t('st_sec_students', 'دخول التلاميذ حسب الصف'), COL[1], rows(gi, 'n', 0)) +
      box(t('st_sec_teachers', 'دخول المعلمين حسب المادة'), COL[2], rows(si, 'n', 2)) +
      box(t('st_sec_avg_g', 'متوسط النتيجة لكل صف'), COL[0], rows(ga, 'pct', 1)) +
      box(t('st_sec_avg_s', 'متوسط النتيجة لكل مادة'), COL[3], rows(sa, 'pct', 3));
  }
  function load() {
    fetch(URL_, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mode: 'mols-contest', site: SITE, op: 'stats' }) })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (j && j.ok) { data = j; failed = false; window.__molsStats = j; } else failed = true; render(); })
      .catch(function () { failed = true; render(); });
  }
  function boot() {
    render(); load();
    new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
