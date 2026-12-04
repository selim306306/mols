/* Shared: applies site/school.config.js to the page. No school-specific text lives in this file. */
(function () {
  var C = window.SCHOOL_CONFIG || {};
  var S = C.school || {};
  var L = C.librarian || {};
  function get(path) {
    return path.split('.').reduce(function (o, k) { return o == null ? o : o[k]; }, C);
  }
  var gov = S.governorate ? 'محافظة ' + S.governorate : '';
  C.derived = {
    libraryName: S.name ? 'مكتبة ' + S.name : 'مكتبة المدرسة',
    gov: gov,
    admin: S.administration || '',
    subtitle: [gov, S.administration].filter(Boolean).join(' - ')
  };
  C.librarian = C.librarian || {};
  C.librarian.line = [L.name ? 'الأستاذ ' + L.name : '', L.title || ''].filter(Boolean).join('، ');
  window.SITE = {
    config: C,
    key: function (n) { return (C.storagePrefix || 'site') + '_' + n; },
    get: get
  };
  var t = (S.shortName ? S.shortName + ' | ' : '') + C.derived.libraryName;
  document.title = t;
  var md = document.querySelector('meta[name="description"]');
  if (md && S.name) md.setAttribute('content', 'البوابة الرسمية لمكتبة ' + S.name + ' - تصفح الفهرس، احجز كتابك، واسأل المساعد الذكي');
  document.querySelectorAll('[data-cfg]').forEach(function (n) {
    var v = get(n.getAttribute('data-cfg'));
    if (v != null && v !== '') n.textContent = v + (n.getAttribute('data-suffix') || '');
  });
  document.querySelectorAll('[data-cfg-src]').forEach(function (n) { var v = get(n.getAttribute('data-cfg-src')); if (v) n.setAttribute('src', v); });
  document.querySelectorAll('[data-cfg-href]').forEach(function (n) { var v = get(n.getAttribute('data-cfg-href')); if (v) n.setAttribute('href', v); });
  document.querySelectorAll('[data-cfg-alt]').forEach(function (n) {
    var v = get(n.getAttribute('data-cfg-alt'));
    if (v) n.setAttribute('alt', (n.getAttribute('data-alt-prefix') || '') + v);
  });
  var F = C.features || {};
  document.querySelectorAll('[data-feature]').forEach(function (n) { if (F[n.getAttribute('data-feature')] === false) n.remove(); });
  var bs = document.getElementById('brand-school'); if (bs) bs.textContent = C.derived.libraryName;
  var bsh = document.getElementById('brand-short'); if (bsh) bsh.textContent = C.derived.subtitle;
  var bgv = document.getElementById('brand-gov'); if (bgv) bgv.textContent = C.derived.gov;
  var bad = document.getElementById('brand-admin'); if (bad) bad.textContent = C.derived.admin;
})();
