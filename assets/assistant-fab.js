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
    '.mols-fab{position:fixed;bottom:22px;left:16px;z-index:95;',
    'display:inline-flex;align-items:center;gap:8px;min-height:48px;box-sizing:border-box;',
    'padding:12px 18px 12px 14px;border-radius:999px;background:#1E66F5;color:#fff;',
    'box-shadow:0 10px 24px rgba(10,26,60,.35);text-decoration:none;',
    'font:700 15px/1 Tajawal,system-ui,-apple-system,"Segoe UI",sans-serif;',
    'letter-spacing:0}',
    '.mols-fab svg{width:20px;height:20px;flex:0 0 20px;display:block}',
    '.mols-fab:active{transform:scale(.97)}',
    '.mols-fab__mascot{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(100% - 14px);height:46px;width:auto;pointer-events:none;filter:drop-shadow(0 6px 10px rgba(10,26,60,.3))}',
    '@media (max-width:600px){.mols-fab{width:44px;min-height:44px;padding:0;gap:0;justify-content:center;border-radius:50%;bottom:88px}.mols-fab__t{display:none}.mols-fab svg{width:22px;height:22px;flex:0 0 22px}.mols-fab__mascot{height:30px;bottom:calc(100% - 18px)}.mols-fab.is-lifted{bottom:154px}body{padding-bottom:104px}.site-footer{padding-bottom:calc(36px + 72px)}}',
    '.mols-fab.is-lifted{bottom:82px}',
    '.mols-fab[hidden]{display:none}',
    '.mols-fab.is-away{opacity:0;pointer-events:none;transform:scale(.9);animation:none!important}',
    '@media (prefers-reduced-motion:no-preference){.mols-fab{transition:bottom .18s ease,transform .12s ease,opacity .15s ease}}',
    'body{padding-bottom:132px}',
    '.ai-msg,.ai-rec-books,.mols-ai-chips button{unicode-bidi:plaintext;text-align:start}',
    '#ai-input{padding-inline-end:12px;text-align:start}',
    '.site-footer{padding-bottom:calc(36px + 96px)}',
    '@keyframes mols-fab-in{from{opacity:0;transform:scale(.86)}to{opacity:1;transform:scale(1)}}',
    '@keyframes mols-fab-pulse{0%{box-shadow:0 10px 24px rgba(10,26,60,.35),0 0 0 0 rgba(30,102,245,.42)}70%{box-shadow:0 10px 24px rgba(10,26,60,.35),0 0 0 14px rgba(30,102,245,0)}100%{box-shadow:0 10px 24px rgba(10,26,60,.35),0 0 0 0 rgba(30,102,245,0)}}',
    '@media (prefers-reduced-motion:no-preference){.mols-fab{transition:bottom .18s ease,transform .12s ease;animation:mols-fab-in .26s ease-out both}.mols-fab.is-pulse{animation:mols-fab-in .26s ease-out both,mols-fab-pulse 1.4s ease-out .3s 1}}',
    '.mols-fab.is-away{opacity:0!important;pointer-events:none!important;transform:scale(.9)!important;animation:none!important}'
  ].join('');
  (document.head || document.documentElement).appendChild(css);

  var a = document.createElement('a');
  a.className = 'mols-fab';
  a.href = ROOT + 'index.html#ai';
  a.innerHTML = '<img class="mols-fab__mascot" src="' + ROOT + 'assets/img/xm-fab-deer.webp" alt="" aria-hidden="true" decoding="async"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H8l-4 3v-4.5A8.5 8.5 0 0 1 12.5 3 8.5 8.5 0 0 1 21 11.5z"/></svg><span class="mols-fab__t"></span>';

  function paint() {
    var lg = lang();
    var d = L[lg] || L.ar;
    /* desktop keeps the physical bottom-left; on phones the bottom corners belong to the
       music button and the hero search field, so it sits above the music button on the right */
    var narrow = (window.innerWidth || document.documentElement.clientWidth || 0) < 601;
    a.style.left = narrow ? 'auto' : '16px';
    a.style.right = narrow ? '8px' : 'auto';
    a.setAttribute('aria-label', d.aria);
    var sp = a.querySelector('.mols-fab__t');
    if (sp && sp.textContent !== d.t) sp.textContent = d.t;
  }

  /* keep the floating button off anything people tap (search field, its magnifier, buttons,
     links). Raises it in steps until nothing interactive sits under it. */
  function overlaps(x, y) {
    return !(x.right < y.left || x.left > y.right || x.bottom < y.top || x.top > y.bottom);
  }

  function avoidTaps() {
    var mobile = (window.innerWidth || document.documentElement.clientWidth || 0) < 601;
    var lifted = a.classList.contains('is-lifted');
    var base = mobile ? (lifted ? 154 : 88) : (lifted ? 82 : 22);
    var steps = mobile ? [0, 54, 108] : [0, 66, 132];
    var up = mobile ? 14 : 34;                 /* the mascot sticks out above the button */
    var vw = window.innerWidth || 0, vh = window.innerHeight || 0;
    var cands = document.querySelectorAll('a[href],button,input,select,textarea,label,[role="button"],[tabindex]');
    /* the rect is read once and the vertical position is worked out arithmetically, because a
       css transition on bottom would hand back the old position straight after a change */
    var f0 = a.getBoundingClientRect();
    var chosen = base;
    for (var i = 0; i < steps.length; i++) {
      var b = base + steps[i];
      var box = { left: f0.left - 4, right: f0.right + 4, top: vh - b - f0.height - up, bottom: vh - b + 4 };
      var bad = false;
      for (var j = 0; j < cands.length; j++) {
        var el = cands[j];
        if (el === a || a.contains(el) || el.disabled) continue;
        var r = el.getBoundingClientRect();
        if (!r.width || !r.height) continue;
        if (r.bottom < 0 || r.top > vh || r.right < 0 || r.left > vw) continue;
        if (overlaps(box, r)) { bad = true; break; }
      }
      if (!bad) { chosen = b; break; }
      if (i === steps.length - 1) chosen = base;   /* nowhere is clear: stay put rather than fly up */
    }
    a.style.bottom = chosen + 'px';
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


  var CHIPS = {
    ar: ['دوّر على كتاب عن الفضاء', 'إزاي أشارك في المسابقة؟', 'عايز ورقة عمل للصف الأول', 'إيه الجديد في المكتبة؟'],
    en: ['Find a book about space', 'How do I join the contest?', 'A worksheet for grade 1', "What's new in the library?"],
    fr: ['Un livre sur l\'espace', 'Comment participer au concours ?', 'Une fiche pour la 1re classe', 'Quoi de neuf à la bibliothèque ?'],
    de: ['Ein Buch über den Weltraum', 'Wie mache ich beim Wettbewerb mit?', 'Ein Arbeitsblatt für Klasse 1', 'Was ist neu in der Bibliothek?'],
    es: ['Un libro sobre el espacio', '¿Cómo participo en el concurso?', 'Una ficha para primer curso', '¿Qué hay de nuevo en la biblioteca?']
  };

  function buildChips() {
    var form = document.getElementById('ai-form');
    if (!form || document.getElementById('mols-ai-chips')) return;
    var box = document.createElement('div');
    box.id = 'mols-ai-chips';
    box.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;margin:0 0 10px;justify-content:center';
    form.parentNode.insertBefore(box, form);
    paintChips(box);
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-q]');
      if (!b) return;
      var input = document.getElementById('ai-input');
      if (!input) return;
      input.value = b.getAttribute('data-q');
      if (form.requestSubmit) form.requestSubmit(); else form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
    });
  }

  function paintChips(box) {
    var list = CHIPS[lang()] || CHIPS.ar;
    box.innerHTML = '';
    list.forEach(function (q) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('data-q', q);
      b.textContent = q;
      b.style.cssText = 'border:1.5px solid #1E66F5;background:#fff;color:#12224a;border-radius:999px;padding:8px 14px;font:600 13px/1.2 Tajawal,system-ui,sans-serif;cursor:pointer';
      box.appendChild(b);
    });
  }



  var AI_SUB = {
    ar: 'لا تعرف ماذا تقرأ؟ صف اهتماماتك وسيرشّح لك كتباً من مكتبتنا.',
    en: 'Not sure what to read? Describe your interests and it will suggest books from our library.',
    fr: 'Vous ne savez pas quoi lire ? Décrivez vos goûts et il proposera des livres de notre bibliothèque.',
    de: 'Sie wissen nicht, was Sie lesen sollen? Beschreiben Sie Ihre Interessen und es schlägt Bücher aus unserer Bibliothek vor.',
    es: '¿No sabes qué leer? Describe tus intereses y te sugerirá libros de nuestra biblioteca.'
  };

  var PLACEHOLDER = {
    ar: 'مثال: قصص عن الفضاء',
    en: 'e.g. stories about space',
    fr: 'ex. histoires d\'espace',
    de: 'z. B. Bücher über Tiere',
    es: 'p. ej. cuentos de espacio'
  };

  function dirFor(l) { return l === 'ar' ? 'rtl' : 'ltr'; }

  function applyAssistantUi() {
    var l = lang(), d = dirFor(l);
    var box = document.getElementById('ai-messages');
    if (box) {
      box.setAttribute('dir', d);
      Array.prototype.forEach.call(box.children, function (m) { m.setAttribute('dir', d); });
    }
    var input = document.getElementById('ai-input');
    if (input) {
      input.setAttribute('dir', d);
      var ph = PLACEHOLDER[l] || PLACEHOLDER.ar;
      if (input.getAttribute('placeholder') !== ph) input.setAttribute('placeholder', ph);
    }
    var chips = document.getElementById('mols-ai-chips');
    if (chips) {
      chips.setAttribute('dir', d);
      Array.prototype.forEach.call(chips.children, function (c) { c.setAttribute('dir', d); });
    }
    Array.prototype.forEach.call(document.querySelectorAll('.ai-rec-books, .ai-msg'), function (m) { m.setAttribute('dir', d); });
    var sub = document.querySelector('#ai .section-head p');
    if (sub) {
      var st = AI_SUB[l] || AI_SUB.ar;
      if (sub.textContent.trim() !== st) sub.textContent = st;
      sub.setAttribute('dir', d);
    }
  }

  function watchAssistant() {
    applyAssistantUi();
    var box = document.getElementById('ai-messages');
    if (box && window.MutationObserver) {
      new MutationObserver(applyAssistantUi).observe(box, { childList: true });
    }
  }

  function ready() {
    document.body.appendChild(a);
    paint();
    avoidTaps();
    setTimeout(avoidTaps, 400);
    setTimeout(avoidTaps, 1400);
    if (window.addEventListener) window.addEventListener('load', function () { avoidTaps(); setTimeout(avoidTaps, 800); });
    buildChips();
    watchAssistant();
    try { if (!sessionStorage.getItem('mols.fabPulse')) { a.classList.add('is-pulse'); sessionStorage.setItem('mols.fabPulse', '1'); } } catch (e) {}

    /* follow the site language and its direction */
    var html = document.documentElement;
    if (window.MutationObserver) {
      new MutationObserver(function () { paint(); var bx = document.getElementById('mols-ai-chips'); if (bx) paintChips(bx); applyAssistantUi(); }).observe(html, { attributes: true, attributeFilter: ['lang', 'dir'] });
    }
    document.addEventListener('mols:lang', function () { paint(); avoidTaps(); });
    window.addEventListener('resize', function () { paint(); avoidTaps(); });

    /* never stack on the back-to-top button */
    var top = document.getElementById('to-top');
    if (top) {
      var lift = function () { a.classList.toggle('is-lifted', !top.hidden); avoidTaps(); };
      lift();
      if (window.MutationObserver) new MutationObserver(lift).observe(top, { attributes: true, attributeFilter: ['hidden'] });
    }

    /* it is redundant while the assistant itself is on screen */
    ['ai', 'ai-panel'].forEach(function (id) {
      var sec = document.getElementById(id);
      if (sec && window.IntersectionObserver) {
        new IntersectionObserver(function (rows) {
          rows.forEach(function (r) { a.classList.toggle('is-away', r.isIntersecting); });
        }, { threshold: 0.12 }).observe(sec);
      }
    });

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
