/* MOLS i18n: header, navigation and home basics.
   Arabic is the default and the source of truth. Other languages are UI-only:
   page content stays Arabic until it is translated section by section. */
(function () {
  var LANGS = [['ar', 'العربية'], ['en', 'English'], ['fr', 'Français'], ['de', 'Deutsch'], ['es', 'Español']];
  var D = {
    ar: {
      cta_contest:'شارك في مسابقة القراءة', sec_hours:'مواعيد وخدمات المكتبة', sec_new:'أحدث الكتب', sec_picks:'مختارات من مكتبتنا', more_all:'عرض الكل', more_reserve:'احجز الآن', card_kids:'ركن الأطفال والألعاب',
      gov1:'محافظة بورسعيد', gov2:'إدارة شمال التعليمية', by:'إعداد وتطوير محمد حامد', school_name:'مكتبة مدرسة مكة المكرمة الرسمية للغات',
      nav_home: 'الرئيسية', nav_catalog: 'الفهرس', nav_ai: 'المساعد الذكي', nav_reserve: 'حجز كتاب',
      nav_honor: 'لوحة الشرف', nav_kids: 'ركن الأطفال', nav_inclusion: 'الدمج وأصحاب الهمم',
      nav_curriculum: 'منهج المكتبة', nav_about_school: 'عن المدرسة', nav_certs: 'الشهادات',
      nav_about_site: 'عن الموقع', tagline: 'بوابتك إلى المعرفة والإبداع',
      hero_l1: 'مكتبتك ..', hero_l2: 'عالم من المعرفة والإبداع', hero_l3: 'اقرأ .. تعلم .. اكتشف',
      search_ph: 'ابحث عن كتاب أو مؤلف أو موضوع ...', lang: 'اللغة'
    },
    en: {
      cta_contest:'Join the reading contest', sec_hours:'Library hours and services', sec_new:'Newest books', sec_picks:'Selections from our library', more_all:'View all', more_reserve:'Reserve now', card_kids:'Kids corner and games',
      gov1:'Port-Saïd', gov2:'Nord', by:'إعداد وتطوير محمد حامد', school_name:'Makkah Official Language School Library',
      nav_home: 'Home', nav_catalog: 'Catalog', nav_ai: 'AI Assistant', nav_reserve: 'Reserve a book',
      nav_honor: 'Honor Board', nav_kids: 'Kids Corner', nav_inclusion: 'Inclusion',
      nav_curriculum: 'Library Curriculum', nav_about_school: 'About the school', nav_certs: 'Certificates',
      nav_about_site: 'About this site', tagline: 'Your gateway to knowledge and creativity',
      hero_l1: 'Your library ..', hero_l2: 'A world of knowledge and creativity', hero_l3: 'Read .. Learn .. Discover',
      search_ph: 'Search for a book, an author or a topic ...', lang: 'Language'
    },
    fr: {
      cta_contest:'Participez au concours de lecture', sec_hours:'Horaires et services', sec_new:'Nouveautés', sec_picks:'Sélection de notre bibliothèque', more_all:'Tout voir', more_reserve:'Réserver', card_kids:'Espace enfants et jeux',
      gov1:'Port-Saïd', gov2:'Nord', by:'Préparé et développé par Mohamed Hamed', school_name:'Bibliothèque de l\'école officielle de langues de La Mecque',
      nav_home: 'Accueil', nav_catalog: 'Catalogue', nav_ai: 'Assistant IA', nav_reserve: 'Réserver un livre',
      nav_honor: "Tableau d'honneur", nav_kids: 'Espace enfants', nav_inclusion: 'Inclusion',
      nav_curriculum: 'Programme de la bibliothèque', nav_about_school: "À propos de l'école", nav_certs: 'Certificats',
      nav_about_site: 'À propos du site', tagline: 'Votre passerelle vers le savoir et la créativité',
      hero_l1: 'Votre bibliothèque ..', hero_l2: 'Un monde de savoir et de créativité', hero_l3: 'Lire .. Apprendre .. Découvrir',
      search_ph: 'Rechercher un livre, un auteur ou un thème ...', lang: 'Langue'
    },
    de: {
      cta_contest:'Am Lese-Wettbewerb teilnehmen', sec_hours:'Öffnungszeiten und Angebote', sec_new:'Neueste Bücher', sec_picks:'Auswahl aus unserer Bibliothek', more_all:'Alle anzeigen', more_reserve:'Jetzt reservieren', card_kids:'Kinderbereich und Spiele',
      gov1:'Port Said', gov2:'Nord', by:'Erstellt und entwickelt von Mohamed Hamed', school_name:'Bibliothek der Offiziellen Sprachschule Mekka',
      nav_home: 'Startseite', nav_catalog: 'Katalog', nav_ai: 'KI-Assistent', nav_reserve: 'Buch reservieren',
      nav_honor: 'Ehrentafel', nav_kids: 'Kinderbereich', nav_inclusion: 'Inklusion',
      nav_curriculum: 'Bibliothekscurriculum', nav_about_school: 'Über die Schule', nav_certs: 'Zertifikate',
      nav_about_site: 'Über diese Website', tagline: 'Ihr Tor zu Wissen und Kreativität',
      hero_l1: 'Ihre Bibliothek ..', hero_l2: 'Eine Welt des Wissens und der Kreativität', hero_l3: 'Lesen .. Lernen .. Entdecken',
      search_ph: 'Buch, Autor oder Thema suchen ...', lang: 'Sprache'
    },
    es: {
      cta_contest:'Participa en el concurso de lectura', sec_hours:'Horarios y servicios', sec_new:'Libros recientes', sec_picks:'Selección de nuestra biblioteca', more_all:'Ver todo', more_reserve:'Reservar ahora', card_kids:'Rincón infantil y juegos',
      gov1:'Port Said', gov2:'Norte', by:'Preparado y desarrollado por Mohamed Hamed', school_name:'Biblioteca de la Escuela Oficial de Idiomas de La Meca',
      nav_home: 'Inicio', nav_catalog: 'Catálogo', nav_ai: 'Asistente IA', nav_reserve: 'Reservar un libro',
      nav_honor: 'Cuadro de honor', nav_kids: 'Rincón infantil', nav_inclusion: 'Inclusión',
      nav_curriculum: 'Plan de la biblioteca', nav_about_school: 'Sobre la escuela', nav_certs: 'Certificados',
      nav_about_site: 'Sobre este sitio', tagline: 'Tu puerta al conocimiento y la creatividad',
      hero_l1: 'Tu biblioteca ..', hero_l2: 'Un mundo de conocimiento y creatividad', hero_l3: 'Leer .. Aprender .. Descubrir',
      search_ph: 'Busca un libro, un autor o un tema ...', lang: 'Idioma'
    }
  };
  var EXTRA = {
  "card_play_t": {
    "ar": "العب ولوّن الآن",
    "en": "Play and colour now",
    "fr": "Jouez et coloriez",
    "de": "Spielen und malen",
    "es": "Juega y colorea"
  },
  "card_play_s": {
    "ar": "١٦ لعبة و٢٨ صفحة تلوين تعمل في الصفحة نفسها — بدون تسجيل وبدون تطبيق",
    "en": "16 games and 28 colouring pages, all inside the page — no sign-up, no app",
    "fr": "16 jeux et 28 pages à colorier, directement dans la page — sans inscription ni application",
    "de": "16 Spiele und 28 Ausmalseiten direkt auf der Seite — ohne Anmeldung, ohne App",
    "es": "16 juegos y 28 láminas para colorear en la misma página — sin registro y sin app"
  },
  "card_kids_s": {
    "ar": "تلوين وألعاب تفاعلية وأوراق عمل لمرحلة KG والمراحل الأولى",
    "en": "Colouring, interactive games and worksheets for KG and the first grades",
    "fr": "Coloriage, jeux interactifs et fiches pour la maternelle et les premières classes",
    "de": "Ausmalen, interaktive Spiele und Arbeitsblätter für KG und die ersten Klassen",
    "es": "Colorear, juegos interactivos y fichas para KG y los primeros grados"
  },
  "card_src_t": {
    "ar": "مصادر التعلم",
    "en": "Learning resources",
    "fr": "Ressources d'apprentissage",
    "de": "Lernmaterialien",
    "es": "Recursos de aprendizaje"
  },
  "card_src_s": {
    "ar": "الدمج وأصحاب الهمم",
    "en": "Inclusion and special needs",
    "fr": "Inclusion et besoins spécifiques",
    "de": "Inklusion und besondere Bedürfnisse",
    "es": "Inclusión y necesidades especiales"
  },
  "card_cur_s": {
    "ar": "المناهج كاملة من KG إلى الثالث الثانوي: أهداف ودروس وشرح وامتحانات",
    "en": "Full curricula from KG to grade 12: objectives, lessons, explanations and exams",
    "fr": "Programmes complets de la maternelle au lycée : objectifs, leçons, explications et examens",
    "de": "Vollständige Lehrpläne von KG bis Klasse 12: Ziele, Lektionen, Erklärungen und Prüfungen",
    "es": "Planes completos de KG a 12.º grado: objetivos, lecciones, explicaciones y exámenes"
  },
  "card_cat_t": {
    "ar": "الفهرس الإلكتروني",
    "en": "Online catalog",
    "fr": "Catalogue en ligne",
    "de": "Online-Katalog",
    "es": "Catálogo en línea"
  },
  "card_cat_s": {
    "ar": "ابحث في مكتبتنا",
    "en": "Search our library",
    "fr": "Cherchez dans notre bibliothèque",
    "de": "In unserer Bibliothek suchen",
    "es": "Busca en nuestra biblioteca"
  },
  "card_res_s": {
    "ar": "احجز كتابك الآن",
    "en": "Reserve your book now",
    "fr": "Réservez votre livre",
    "de": "Reservieren Sie Ihr Buch",
    "es": "Reserva tu libro ahora"
  },
  "card_ai_s": {
    "ar": "اسأل .. واحصل على إجابة",
    "en": "Ask .. get an answer",
    "fr": "Demandez .. obtenez une réponse",
    "de": "Fragen .. Antwort erhalten",
    "es": "Pregunta .. obtén una respuesta"
  },
  "sec_hours_p1": {
    "ar": "أمين المكتبة موجود لاستقبال الحجوزات وتسليم الكتب.",
    "en": "The librarian is here to take reservations and hand over books.",
    "fr": "Le bibliothécaire est là pour les réservations et la remise des livres.",
    "de": "Der Bibliothekar nimmt Reservierungen an und übergibt Bücher.",
    "es": "El bibliotecario recibe reservas y entrega los libros."
  },
  "sec_hours_p2": {
    "ar": "تُجهَّز الكتب المحجوزة للاستلام في هذا اليوم أيضًا.",
    "en": "Reserved books are also prepared for pickup on this day.",
    "fr": "Les livres réservés sont aussi préparés pour le retrait ce jour-là.",
    "de": "Reservierte Bücher werden an diesem Tag auch zur Abholung vorbereitet.",
    "es": "Ese día también se preparan los libros reservados para recogerlos."
  },
  "cta_whatsapp": {
    "ar": "تواصل مع أمين المكتبة عبر واتساب",
    "en": "Contact the librarian on WhatsApp",
    "fr": "Contactez le bibliothécaire sur WhatsApp",
    "de": "Kontaktieren Sie den Bibliothekar über WhatsApp",
    "es": "Contacta con el bibliotecario por WhatsApp"
  },
  "book_details": {
    "ar": "تفاصيل الكتاب",
    "en": "Book details",
    "fr": "Détails du livre",
    "de": "Buchdetails",
    "es": "Detalles del libro"
  },
  "card_basis_t": {
    "ar": "الأسس العلمية للموقع",
    "en": "The research behind this site",
    "fr": "Les fondements scientifiques du site",
    "de": "Die wissenschaftliche Grundlage der Website",
    "es": "Los fundamentos científicos del sitio"
  }
};
  Object.keys(EXTRA).forEach(function (k) { Object.keys(EXTRA[k]).forEach(function (l) { if (D[l]) D[l][k] = EXTRA[k][l]; }); });
  var EXTRA2 = {
  "card_res_t": {
    "ar": "حجز الكتب",
    "en": "Book reservations",
    "fr": "Réservations",
    "de": "Buchreservierungen",
    "es": "Reservas de libros"
  },
  "every_week": {
    "ar": "كل أسبوع",
    "en": "Every week",
    "fr": "Chaque semaine",
    "de": "Jede Woche",
    "es": "Cada semana"
  },
  "for_contact": {
    "ar": "للتواصل",
    "en": "Contact",
    "fr": "Contact",
    "de": "Kontakt",
    "es": "Contacto"
  },
  "librarian": {
    "ar": "أمين المكتبة",
    "en": "Librarian",
    "fr": "Bibliothécaire",
    "de": "Bibliothekar",
    "es": "Bibliotecario"
  },
  "stat_books": {
    "ar": "كتب المكتبة",
    "en": "Library books",
    "fr": "Livres de la bibliothèque",
    "de": "Bücher der Bibliothek",
    "es": "Libros de la biblioteca"
  },
  "stat_visits": {
    "ar": "زيارات الموقع",
    "en": "Site visits",
    "fr": "Visites du site",
    "de": "Website-Besuche",
    "es": "Visitas al sitio"
  },
  "stat_today": {
    "ar": "زيارات اليوم",
    "en": "Today's visits",
    "fr": "Visites aujourd'hui",
    "de": "Besuche heute",
    "es": "Visitas de hoy"
  },
  "stat_res": {
    "ar": "حجوزات الموقع",
    "en": "Site reservations",
    "fr": "Réservations du site",
    "de": "Reservierungen",
    "es": "Reservas del sitio"
  },
  "stat_ai": {
    "ar": "أسئلة المساعد",
    "en": "Assistant questions",
    "fr": "Questions à l'assistant",
    "de": "Fragen an den Assistenten",
    "es": "Preguntas al asistente"
  },
  "reserve_it": {
    "ar": "احجزه الآن",
    "en": "Reserve it now",
    "fr": "Réservez-le",
    "de": "Jetzt reservieren",
    "es": "Resérvalo ahora"
  },
  "empty_latest": {
    "ar": "يظهر هنا أحدث ما يُضاف إلى فهرس المكتبة.",
    "en": "The newest additions to the library catalog appear here.",
    "fr": "Les dernières nouveautés du catalogue apparaissent ici.",
    "de": "Die neuesten Einträge im Katalog erscheinen hier.",
    "es": "Aquí aparecen las últimas novedades del catálogo."
  },
  "note_cards": {
    "ar": "بطاقات تتجدد تلقائياً من فهرس المكتبة الحقيقي",
    "en": "Cards refresh automatically from the real library catalog",
    "fr": "Les fiches se renouvellent automatiquement depuis le vrai catalogue",
    "de": "Die Karten aktualisieren sich automatisch aus dem echten Katalog",
    "es": "Las tarjetas se renuevan automáticamente del catálogo real"
  }
};
  Object.keys(EXTRA2).forEach(function (k) { Object.keys(EXTRA2[k]).forEach(function (l) { if (D[l]) D[l][k] = EXTRA2[k][l]; }); });
  var EXTRA3 = {
  "sec_start": {
    "ar": "ابدأ من هنا",
    "en": "Start here",
    "fr": "Commencez ici",
    "de": "Hier starten",
    "es": "Empieza aquí"
  },
  "sec_results": {
    "ar": "نتائج الفهرس",
    "en": "Catalog results",
    "fr": "Résultats du catalogue",
    "de": "Katalogergebnisse",
    "es": "Resultados del catálogo"
  }
};
  Object.keys(EXTRA3).forEach(function (k) { Object.keys(EXTRA3[k]).forEach(function (l) { if (D[l]) D[l][k] = EXTRA3[k][l]; }); });
  var TXT = {
    'شارك في مسابقة القراءة': 'cta_contest', 'مواعيد وخدمات المكتبة': 'sec_hours',
    'أحدث الكتب': 'sec_new', 'مختارات من مكتبتنا': 'sec_picks', 'عرض الكل': 'more_all',
    'احجز الآن': 'more_reserve', 'ركن الأطفال والألعاب': 'card_kids',
    'العب ولوّن الآن': 'card_play_t',
    '١٦ لعبة و٢٨ صفحة تلوين تعمل في الصفحة نفسها — بدون تسجيل وبدون تطبيق': 'card_play_s',
    'تلوين وألعاب تفاعلية وأوراق عمل لمرحلة KG والمراحل الأولى': 'card_kids_s',
    'مصادر التعلم': 'card_src_t',
    'المناهج كاملة من KG إلى الثالث الثانوي: أهداف ودروس وشرح وامتحانات': 'card_cur_s',
    'الفهرس الإلكتروني': 'card_cat_t',
    'ابحث في مكتبتنا': 'card_cat_s',
    'احجز كتابك الآن': 'card_res_s',
    'اسأل .. واحصل على إجابة': 'card_ai_s',
    'أمين المكتبة موجود لاستقبال الحجوزات وتسليم الكتب.': 'sec_hours_p1',
    'تُجهَّز الكتب المحجوزة للاستلام في هذا اليوم أيضًا.': 'sec_hours_p2',
    'تواصل مع أمين المكتبة عبر واتساب': 'cta_whatsapp',
    'تفاصيل الكتاب': 'book_details',
    'الأسس العلمية للموقع': 'card_basis_t',
    'حجز الكتب': 'card_res_t',
    'كل أسبوع': 'every_week',
    'للتواصل': 'for_contact',
    'أمين المكتبة': 'librarian',
    'كتب المكتبة': 'stat_books',
    'زيارات الموقع': 'stat_visits',
    'زيارات اليوم': 'stat_today',
    'حجوزات الموقع': 'stat_res',
    'أسئلة المساعد': 'stat_ai',
    'احجزه الآن': 'reserve_it',
    'يظهر هنا أحدث ما يُضاف إلى فهرس المكتبة.': 'empty_latest',
    'بطاقات تتجدد تلقائياً من فهرس المكتبة الحقيقي': 'note_cards',
    'ابدأ من هنا': 'sec_start',
    'نتائج الفهرس': 'sec_results',
    'لوحة الشرف': 'nav_honor',
    'عن المدرسة': 'nav_about_school',
    'الشهادات': 'nav_certs',
    'حجز كتاب': 'nav_reserve',
    'المساعد الذكي': 'nav_ai',
    'منهج المكتبة': 'nav_curriculum',
    'الدمج وأصحاب الهمم': 'nav_inclusion',
  };
  var orig = new WeakMap();
  function sweep(lang) {
    var d = D[lang] || D.ar;
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = w.nextNode())) {
      var el = n.parentElement;
      if (!el) continue;
      var tg = el.tagName;
      if (tg === 'SCRIPT' || tg === 'STYLE' || tg === 'OPTION' || tg === 'TITLE') continue;
      if (!orig.has(n)) orig.set(n, n.nodeValue);
      var base = orig.get(n), key = TXT[(base || '').trim()];
      if (!key) continue;
      var v = lang === 'ar' ? base : (d[key] || base.trim());
      if (n.nodeValue !== v) n.nodeValue = v;
    }
  }
  var NAV = {
    'index.html': 'nav_home', 'index.html#catalog': 'nav_catalog', 'index.html#ai': 'nav_ai',
    'index.html#reserve': 'nav_reserve', 'index.html#honor': 'nav_honor', 'kids.html': 'nav_kids',
    'inclusion/inclusion.html': 'nav_inclusion', 'curriculum/index.html': 'nav_curriculum',
    'index.html#about': 'nav_about_school', 'index.html#certs': 'nav_certs', 'about.html': 'nav_about_site'
  };

  function get() { try { return sessionStorage.getItem('mols.lang') || 'ar'; } catch (e) { return 'ar'; } }
  function set(v) { try { sessionStorage.setItem('mols.lang', v); } catch (e) {} }

  function txt(el, v) { if (el && v && el.textContent !== v) el.textContent = v; }

  function apply(lang) {
    var d = D[lang] || D.ar;
    var html = document.documentElement;
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.querySelectorAll('.hdr-c__nav a').forEach(function (a) {
      var k = NAV[(a.getAttribute('href') || '').trim()];
      if (k && d[k]) txt(a, d[k]);
    });
    txt(document.querySelector('.hdr-c__tag'), d.tagline);
    txt(document.querySelector('.hh-l1'), d.hero_l1);
    txt(document.querySelector('.hh-l2'), d.hero_l2);
    txt(document.querySelector('.hh-l3 span'), d.hero_l3);
    var g1 = document.querySelector('.hdr-c__gov span:nth-child(1)');
    var g2 = document.querySelector('.hdr-c__gov span:nth-child(2)');
    txt(g1, d.gov1); txt(g2, d.gov2);
    txt(document.querySelector('.hdr-c__by'), d.by);
    var nm = document.getElementById('hdr-school');
    if (nm && d.school_name) txt(nm, d.school_name);
    var q = document.getElementById('hh-q');
    if (q && d.search_ph) q.setAttribute('placeholder', d.search_ph);
    var top = document.querySelector('.hdr-c__top');
    if (top) top.setAttribute('dir', 'rtl');
    var band = document.querySelector('.hdr-c__band');
    if (band) band.setAttribute('dir', 'rtl');
    var sel = document.getElementById('mols-lang');
    if (sel) { sel.value = lang; sel.setAttribute('aria-label', d.lang || 'Language'); }
    sweep(lang);
    var miss = [];
    Object.keys(D.ar).forEach(function (k) { if (!d[k]) miss.push(k); });
    if (miss.length) { try { console.warn('i18n missing (' + lang + '):', miss.join(',')); } catch (e) {} }
  }

  function build() {
    var host = document.querySelector('.hdr-c__top');
    if (!host || document.getElementById('mols-lang')) return;
    var wrap = document.createElement('div');
    wrap.className = 'mols-langwrap';
    var sel = document.createElement('select');
    sel.id = 'mols-lang';
    sel.setAttribute('aria-label', 'Language');
    LANGS.forEach(function (l) {
      var o = document.createElement('option');
      o.value = l[0]; o.textContent = l[1];
      sel.appendChild(o);
    });
    sel.addEventListener('change', function () { set(sel.value); apply(sel.value); });
    wrap.appendChild(sel);
    host.insertBefore(wrap, host.firstChild);
  }

  function boot() { build(); apply(get());
    var t; try { new MutationObserver(function(){ clearTimeout(t); t = setTimeout(function(){ sweep(get()); }, 200); }).observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  window.molsI18n = { apply: apply, dict: D, langs: LANGS };
})();
