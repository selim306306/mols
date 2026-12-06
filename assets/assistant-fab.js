/* Shared floating assistant button for every page of the library site.
   Loaded from the three shared chrome scripts (i18n.js, pageui.js, app.js),
   so no page has to be edited. Fixed position, so no layout shifts. */
(function () {
  if (window.__molsFab) return;
  window.__molsFab = 1;

  var L = {
    ar: { t: 'مساعد', aria: 'المساعد الذكي — اسأل عن الكتب أو الموقع' },
    en: { t: 'Assistant', aria: 'Smart assistant — ask about books or the site' },
    fr: { t: 'Assistant', aria: 'Assistant intelligent — posez une question sur les livres ou le site' },
    de: { t: 'Assistent', aria: 'Intelligenter Assistent — Fragen zu Büchern oder zur Website' },
    es: { t: 'Asistente', aria: 'Asistente inteligente — pregunta por los libros o el sitio' }
  };

  function lang() {
    try { return sessionStorage.getItem('mols.lang') || 'ar'; } catch (e) { return 'ar'; }
  }

  function rootUrl() {
    var src = (document.currentScript && document.currentScript.src) || '';
    if (!src) {
      var all = document.querySelectorAll('script[src*="assistant-fab"]');
      if (all.length) src = all[all.length - 1].src;
    }
    if (!src) return './';
    return src.replace(/assets\/[^/]*$/, '');
  }

  var ROOT = rootUrl();

  var css = document.createElement('style');
  css.textContent = [
    '.mols-fab{position:fixed;bottom:22px;right:16px;z-index:95;',
    'display:inline-flex;align-items:center;gap:8px;min-height:48px;box-sizing:border-box;',
    'padding:12px 18px 12px 14px;border-radius:999px;background:#1E66F5;color:#fff;',
    'box-shadow:0 10px 24px rgba(10,26,60,.35);text-decoration:none;',
    'font:700 15px/1 Tajawal,system-ui,-apple-system,"Segoe UI",sans-serif;',
    'letter-spacing:0}',
    '.mols-fab svg{width:20px;height:20px;flex:0 0 20px;display:block}',
    '.mols-fab:active{transform:scale(.97)}',
    '.mols-fab.is-lifted{bottom:82px}',
    '.mols-fab[hidden]{display:none}',
    '@media (prefers-reduced-motion:no-preference){.mols-fab{transition:bottom .18s ease,transform .12s ease}}'
  ].join('');
  (document.head || document.documentElement).appendChild(css);

  var a = document.createElement('a');
  a.className = 'mols-fab';
  a.href = ROOT + 'index.html#ai';
  a.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H8l-4 3v-4.5A8.5 8.5 0 0 1 12.5 3 8.5 8.5 0 0 1 21 11.5z"/></svg><span class="mols-fab__t"></span>';

  function paint() {
    var lg = lang();
    var d = L[lg] || L.ar;
    /* side follows the language, not the page direction: right in Arabic, left in the other four */
    if (lg === 'ar') { a.style.right = '16px'; a.style.left = 'auto'; }
    else { a.style.left = '16px'; a.style.right = 'auto'; }
    a.setAttribute('aria-label', d.aria);
    var sp = a.querySelector('.mols-fab__t');
    if (sp && sp.textContent !== d.t) sp.textContent = d.t;
  }

  function onIndex() {
    var p = location.pathname;
    return /\/$/.test(p) || /\/index\.html$/.test(p);
  }

  a.addEventListener('click', function (e) {
    if (!onIndex()) return; /* inner pages follow the link to index.html#ai */
    var sec = document.getElementById('ai');
    if (!sec) return;
    e.preventDefault();
    sec.scrollIntoView({ behavior: 'smooth', block: 'center' });
    var input = document.getElementById('ai-input');
    if (input) setTimeout(function () { try { input.focus({ preventScroll: true }); } catch (err) { input.focus(); } }, 450);
    if (history.replaceState) history.replaceState(null, '', '#ai');
  });

  function ready() {
    document.body.appendChild(a);
    paint();

    /* follow the site language and its direction */
    var html = document.documentElement;
    if (window.MutationObserver) {
      new MutationObserver(paint).observe(html, { attributes: true, attributeFilter: ['lang', 'dir'] });
    }
    document.addEventListener('mols:lang', paint);

    /* never stack on the back-to-top button */
    var top = document.getElementById('to-top');
    if (top) {
      var lift = function () { a.classList.toggle('is-lifted', !top.hidden); };
      lift();
      if (window.MutationObserver) new MutationObserver(lift).observe(top, { attributes: true, attributeFilter: ['hidden'] });
    }

    /* stay out of the contest panel */
    var contest = document.getElementById('contest');
    if (contest && window.IntersectionObserver) {
      new IntersectionObserver(function (rows) {
        rows.forEach(function (r) { a.hidden = r.isIntersecting; });
      }, { threshold: 0.15 }).observe(contest);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready);
  else ready();
})();
