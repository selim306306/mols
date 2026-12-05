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
      gov1:'Port Said', gov2:'North Port Said', by:'Prepared and developed by Mohamed Hamed', school_name:'Makkah Official Language School Library',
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
      var base = orig.get(n), bs = (base || '').trim(), key = TXT[bs];
      if (!key) {
        var pk = null;
        for (var pi = 0; pi < PREKEYS.length; pi++) { var cand = PREKEYS[pi]; if (bs.indexOf(cand) === 0 && (pk === null || cand.length > pk.length)) pk = cand; }
        if (!pk) continue;
        var pv = lang === 'ar' ? base : ((d[PREMAP[pk]] || '') + bs.slice(pk.length));
        if (n.nodeValue !== pv) n.nodeValue = pv;
        continue;
      }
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
      var k = NAV[(a.getAttribute('href') || '').trim().replace(/^\.\.\//, '').replace(/^\.\//, '')];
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
    var dl = { ar:'ar-EG-u-nu-latn', en:'en-GB', fr:'fr-FR', de:'de-DE', es:'es-ES' }[lang] || 'en-GB';
    var dt = document.querySelector('.hdr-c__date');
    if (dt) { try { var d0 = new Date(dt.getAttribute('datetime') || Date.now()); dt.textContent = new Intl.DateTimeFormat(dl, { weekday:'long', day:'numeric', month:'long', year:'numeric' }).format(d0); } catch (e) {} }
    sweep(lang);
    phsweep(lang);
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


  var EXTRA4 = {
    "kd_nums_t": "عالم الطفل",
    "kd_sesame_friends": "الأصوات بتعتمد على صوت الجهاز العربي. بعض الأجهزة ممكن تعرض الكلمة بدل الصوت.",
    "kd_games_t": "الرسومات: Twemoji (حقوق Twitter/X وبرخصة CC-BY 4.0، twemoji.twitter.com). اللعب كله على جهازك، بدون إنترنت وبدون حسابات وبدون أسماء أطفال.",
    "kd_quiet_t": "مراحل تلوين الحروف",
    "kd_quiet_s": "→ ركن الأطفال",
    "kd_sensory_t": "اختار مرحلة وابدأ التلوين",
    "kd_kg_t": "الحروف مرتبة من الأسهل للأصعب حسب عدد المناطق. تقدر تدخل أي مرحلة.",
    "kd_kg_full": "مرحلة 1",
    "kd_name_t": "سهل",
    "kd_letters_t": "0 من 6 حروف",
    "kd_disney_s": "5 منطقة",
    "kd_start_colour": "متوسط",
    "kd_start_play": "0 من 9 حروف",
    "kd_pick_letter": "13 منطقة",
    "in_choose_section": "14 منطقة",
    "kd_draw": "15 منطقة",
    "kd_name_t2": "مرحلة 3",
    "kd_print_sheet": "16 منطقة",
    "kd_print_abc": "19 منطقة",
    "kd_print_nums": "20 منطقة",
    "kd_print_word": "مرحلة 4",
    "kd_open_games": "تحدّي",
    "kd_open_acts": "0 من 5 حروف",
    "kd_open_cards": "22 منطقة",
    "kd_open_sched": "23 منطقة",
    "kd_open_guide": "26 منطقة",
    "kd_open_official": "27 منطقة",
    "kd_open_stories": "ABC (A-Z) | أوراق العمل المطبوعة",
    "kd_open_board": "كل أوراق العمل",
    "kd_open_inclusion": "الطباعة: مقاس A4 • اجعل «الهوامش» افتراضي وألغِ «الرأس والتذييل»",
    "kd_open_all_games": "اطبع",
    "kd_memory_s": "تحميل PDF",
    "kd_all6": "التاريخ:",
    "kd_visual": "Colour the letters  •  لوّن الحرفين",
    "kd_play_note": "Trace and write  •  تتبّع ثم اكتب",
    "kd_sched_t": "Draw something that starts with G  •  ارسم",
    "st_intro": "Circle the letter J j  •  ضع دائرة حول الحرف",
    "kd_links_note": "Draw something that starts with O  •  ارسم",
    "kd_pecs_s": "Circle the letter S s  •  ضع دائرة حول الحرف",
    "kd_play_now": "Draw something that starts with S  •  ارسم",
    "kd_play_colour": "Draw something that starts with T  •  ارسم",
    "kd_play_colour_site": "Circle the letter V v  •  ضع دائرة حول الحرف",
    "in_stories_t": "Draw something that starts with Y  •  ارسم",
    "kd_first_letter_s": "Draw something that starts with Z  •  ارسم",
    "kd_match_s": "مراجعة",
    "kd_word_s": "وصّل كل صورة بالحرف الذي تبدأ به كلمتها",
    "kd_sentence_s": "العب ولوّن | ركن الأطفال — مكتبة المدرسة",
    "kd_games_note": "→ الرئيسية",
    "in_pecs_t": "كل الأنشطة تعمل على الموقع. الورق موجود كزيادة لو حبيت تطبع.",
    "kd_pecs_t": "تلوين وألعاب",
    "kd_print_note": "كوّن كلمة",
    "kd_sched_s": "شخصيات",
    "kd_colour": "١٦ لعبة تعليمية + ٤ أدوات دمج، و٦ ألعاب في قسم الدمج",
    "kd_colour_letters": "المس اللعبة وابدأ. ثلاث مستويات في كل لعبة، وبدون إنترنت بعد ما الصفحة تفتح.",
    "kd_colour_games": "توصيل الحرف بصورته",
    "in_exercises_s": "المس الحرف ثم الصورة اللي تبدأ بيه.",
    "in_tools_s": "عدّ واختار الرقم",
    "ft_contact": "عُدّ الصور واختار الرقم الصح.",
    "kd_letter_pic": "لعبة الذاكرة",
    "in_calm_s": "اقلب البطاقات ودوّر على الحرفين المتشابهين.",
    "kd_arabic_letters": "قراءة ووعي صوتي وعدّ وذاكرة ومتاهة، مع أربع أدوات دمج.",
    "in_calm_steps": "افتح كل الألعاب",
    "kd_calm_s": "رسوماتنا",
    "kd_guide_t": "٢٨ صفحة تلوين",
    "in_nav_t": "تلوين الحروف العربية",
    "kd_disney_t": "٢٨ حرفًا في أربع مراحل من الأسهل للأصعب. تلوين بلمسة الإصبع أو الفرشاة، بدون إنترنت.",
    "kd_our_art": "ابدأ التلوين",
    "kd_kids_corner": "اختر الحرف وابدأ التلوين.",
    "in_six_games": "شاهد المراحل الأربع",
    "kd_see_stages": "تحب تطبع؟ أوراق العمل جاهزة على A4.",
    "kd_characters": "نشاط تفاعلي · ٢٦ حرفًا",
    "kd_characters_s": "المس الحرف اللي الكلمة الإنجليزية بتبدأ بيه. النشاط شغال باللمس على الموبايل وبدون إنترنت.",
    "in_steps4": "نشاط تفاعلي · ١–١٠",
    "kd_sesame_s": "عُدّ الصور واختار الرقم الصح. الأرقام بالعربي (١ ٢ ٣).",
    "kd_sesame_colour_s": "اطبع ورقة الأرقام (١–٢٠)",
    "kd_inclusion_list": "المس الحروف بالترتيب لتكوين الكلمة. الحرف الغلط بيتهزّ وترجع تختار تاني.",
    "kd_world_t": "نشاط تفاعلي · ٥ جمل",
    "kd_sesame_t": "المس الكلمات بالترتيب لتكوين جملة كاملة، وبعدها تسمعها لو الجهاز فيه صوت عربي.",
    "kd_count_t": "اطبع أوراق KG",
    "kd_birdnest_t": "أوراق KG (التمهيدي)",
    "kd_strategy_s": "٨ أوراق للطباعة",
    "ft_about_lib": "٨ أوراق A4 للطباعة لمرحلة KG.",
    "kd_count_s": "أوراق اسم مدرستنا",
    "kd_count_s2": "٣ أوراق A4 للطباعة.",
    "kd_kg_games_s": "الروابط تفتح الموقع الرسمي لصاحب الشخصية. الصور تبقى على موقعه ولا نحفظها هنا.",
    "kd_stories_t": "عالم سمسم: صفحات الأنشطة",
    "kd_stories_s": "صفحات أنشطة وتلوين من «شارع سمسم» للأطفال.",
    "kd_all_sheets": "افتح الصفحة الرسمية",
    "kd_tools_note": "أصدقاء سمسم",
    "kd_all_games16": "صفحة تلوين فيها شخصيات سمسم معًا.",
    "kd_acts_note": "عش الطائر الكبير",
    "kd_make_sentence": "نشاط رسم وتلوين خفيف للصغار.",
    "in_sentence_pics": "ديزني: أوراق تلوين وأنشطة",
    "kd_make_word": "أوراق تلوين وأنشطة من موقع ديزني الرسمي.",
    "kd_memory_t": "كل الأدوات دي تشتغل على الموقع باللمس، والنسخة الورقية موجودة كزيادة لو حبيت تطبع.",
    "in_for_teacher": "بطاقات التواصل بالصور (PECS)",
    "kd_guide_s": "٥٦ بطاقة تواصل جاهزة للطباعة، لكل موقف بطاقته.",
    "in_board_t": "افتح البطاقات",
    "kd_colour_letters2": "الطفل يضغط «أريد» + الشيء، وتعرض الشاشة الطلب.",
    "kd_birdnest_s": "افتح اللوحة",
    "in_audit_t": "قصص قصيرة تتوقّع الموقف وتشرحه قبل ما يحصل.",
    "in_a11y_t": "افتح الأنشطة",
    "st_t": "ترتيب اليوم بالصور، يتعدّل حسب كل طفل.",
    "st_stage1": "افتح الجدول",
    "st_stage2": "ألعاب بصرية بدون صوت",
    "st_stage3": "ألعاب صامتة تناسب من يتوتر من الأصوات.",
    "st_stage4": "افتح الألعاب",
    "kd_prep_s": "دليل غرفة المصادر: كيف تستخدم كل أداة",
    "tagline2": "لمين كل أداة وإزاي تبدأ بخطوة واحدة، ومتى تحتاج متخصصًا.",
    "kd_act12": "↑ العودة لأعلى الصفحة",
    "kd_act10": "معًا .. نبني بالمعرفة",
    "kd_act26": "عن المكتبة",
    "kd_act5": "تواصل مع أمين المكتبة",
    "kd_draw_s": "جميع الحقوق محفوظة © 2026 · تطوير: محمد حامد",
    "kd_games_s": "الأسس العلمية التي يقوم عليها الموقع.",
    "kd_colour_s": "الاستراتيجية وراء الموقع",
    "kd_28": "الوصول العادل",
    "kd_28b": "المكتبة تقدّم مصادرها للطالب في أي وقت وبأي صيغة.",
    "kd_3sheets": "الاستكشاف الذاتي",
    "kd_3sheets_s": "الطالب يبحث ويكتشف بنفسه، لا يستقبل فقط.",
    "kd_56_s": "القراءة للمتعة",
    "kd_8_s": "القراءة للمتعة كل يوم مرتبطة بنتائج أعلى في اختبارات PISA.",
    "kd_8": "الميل إلى الكتاب",
    "ft_top": "نبدأ من المتعة قبل القراءة، وهذه حصة الكيجي.",
    "ft_home_arrow": "المسابقة أداة تحفيز، لا استراتيجية.",
    "kd_back_kids": "المصادر:",
    "in_intro": "بلا صوت، بلا وميض، بلا مؤقتات. كل الصور مرسومة محليًا.",
    "in_teacher_t": "المصادر",
    "in_shared_t": "كل الصور مرسومة محليًا (SVG) والموقع بلا صوت وبلا وميض وبلا مؤقتات. المحتوى للمساندة التعليمية ولا يغني عن تقييم متخصص.",
    "in_a11y_s": "ألعاب",
    "in_motor": "9 منطقة",
    "in_intellectual": "11 منطقة",
    "in_autism": "Draw something that starts with C  •  ارسم",
    "in_sources_t": "الألعاب والتلوين يشتغلوا في الصفحة نفسها على الموبايل والكمبيوتر، بدون تسجيل وبدون تطبيق.",
    "in_quiet_s": "دمج وأصحاب الهمم",
    "in_contrast": "حروف عربي",
    "in_contrast_s": "أرقام",
    "in_key1": "العب الآن",
    "in_guide_s": "اطبع ورقة ABC",
    "in_adhd": "شخصيات من المصدر الرسمي",
    "in_disclaimer": "ارسم وكمّل",
    "in_custom": "عن الموقع | مكتبة المدرسة",
    "in_aplus": "مراجعة الإتاحة",
    "in_aminus": "ما فحصناه وما لم نفحصه",
    "gm_inclusion": "أصحاب الهمم: أدوات مساعدة",
    "gm_voice_note": "الصف:",
    "gm_levels_note": "العب ولوّن على الموقع",
    "cv_sub": "افتح الدليل",
    "cv_all_grades": "لوّن عش «بيج بيرد» بألوانك.",
    "st_h1": "12 منطقة",
    "st_hard": "كوّن جملة",
    "st_easy": "أوراق الحروف للطباعة",
    "st_medium": "افتح القصص",
    "ws_print": "أصعب شوية",
    "ws_name": "Draw something that starts with B  •  ارسم",
    "ws_date": "Write the first letter  •  اكتب الحرف الأول",
    "ws_class": "Draw something that starts with P  •  ارسم",
    "ws_print_note": "Draw something that starts with R  •  ارسم",
    "ws_pdf": "أوراق KG",
    "ab_basis_s": "الاسم:",
    "ab_strategy": "اطبع الورقة على A4 • ورقة عمل مجانية للأطفال",
    "ab_discovery": "Which letter starts the word? Circle it  •  ما الحرف الأول؟",
    "ab_reading_fun": "Draw something that starts with X  •  ارسم",
    "ab_pisa": "Circle the letter Y y  •  ضع دائرة حول الحرف",
    "ab_contest": "ركن الأطفال والأنشطة",
    "ab_sources": "لوّن الحروف",
    "ab_print_motivation": "مسار تمهيدي قبل القراءة: نربط الطفل بالمكتبة من أول سنة، فيعرفها ويحبها قبل ما يتعلم يقرأ.",
    "ab_equity": "على استراتيجية «الميل إلى الكتاب» (Print Motivation)، أول مهارات الاستعداد القرائي الست في برنامج Every Child Ready to Read.",
    "ab_kg": "افتح قسم الدمج",
    "cn_data_teachers": "المحفوظ: الاسم والمادة فقط، ويُحذفان بعد إعلان النتيجة بأسبوع على الأكثر.",
    "cn_data_students": "المحفوظ: اسم الطالب وفصله فقط، ويُحذفان بعد إعلان النتيجة بأسبوع على الأكثر.",
    "cn_err_name": "اكتب اسمك كاملًا.",
    "cn_err_subject": "اختر المادة.",
    "cn_err_class": "اختر الصف والفصل.",
    "cn_err_book": "اكتب اسم كتاب واحد على الأقل.",
    "cn_working": "جارٍ تجهيز الأسئلة… قد يستغرق دقيقة",
    "cn_already": "سجّلنا مشاركتك هذا الأسبوع بالفعل. تعود فرصتك السبت القادم.",
    "cn_offline": "لا يوجد اتصال بالإنترنت. جرّب مرة أخرى.",
    "cn_marking": "جارٍ التصحيح…",
    "cn_expired": "انتهت مهلة الاختبار (ساعة واحدة)، وسُجّلت مشاركتك لهذا الأسبوع فلا يمكن إعادة الاختبار قبل السبت القادم. تواصل مع أمين المكتبة إن احتجت مساعدة.",
    "cn_gradefail": "تعذّر التصحيح. حاول مرة أخرى.",
    "cn_submit": "تسليم الإجابات",
    "cn_offline2": "لا يوجد اتصال. حاول مرة أخرى.",
    "cn_all": "الكل",
    "cn_reserve_book": "احجز هذا الكتاب",
    "rv_already": "هذا الكتاب محجوز باسمك بالفعل.",
    "rv_max": "الحد الأقصى كتابان (2) للطالب في نفس الوقت. ألغِ أحد الحجزين أو سلّم كتابًا ثم احجز.",
    "rv_dup": "يوجد حجز بنفس الاسم والفصل من جهاز آخر. تواصل مع أمين المكتبة.",
    "rv_name": "اكتب الاسم (حرفان على الأقل).",
    "rv_consent": "لازم توافق على الإقرار أولًا قبل إرسال الحجز.",
    "rv_network": "الحجز مش متاح على شبكة المدرسة، جرّب من الموبايل.",
    "rv_pick": "اختر الكتاب.",
    "rv_sendfail": "تعذّر إرسال الحجز الآن. حاول مرة أخرى بعد قليل.",
    "rv_off": "الحجز عبر الموقع غير متاح حاليًا. تواصل مع أمين المكتبة في يوم الحضور.",
    "rv_later": "الحجز غير متاح حاليًا. حاول لاحقًا.",
    "rv_working": "جارٍ تجهيز الحجز…",
    "ai_noindex": "فهرس المكتبة قيد التحديث — سيعمل المساعد بمجرد إضافة الكتب إن شاء الله.",
    "ai_short": "اكتب سؤالك في جملة أقصر (حتى ٣٠٠ حرف).",
    "ai_typing": "يكتب…",
    "ai_limit": "وصل المساعد الذكي لحدّه اليومي من الأسئلة، ارجع إليه غداً بإذن الله. وفي الأثناء تصفّح الفهرس واحجز كتابك مباشرة.",
    "ai_busy": "المساعد الذكي مشغول الآن، حاول بعد قليل. وفي الأثناء تصفّح الفهرس واحجز كتابك مباشرة.",
    "sc_name": "اسم المدرسة",
    "sc_principal": "مدير المدرسة",
    "sc_librarian": "أمين المكتبة",
    "sc_agents": "وكلاء المدرسة",
    "sc_hours": "موعد المكتبة",
    "sc_soon": "ستُضاف بيانات المدرسة قريباً.",
    "close": "إغلاق",
    "ai_welcome": "أهلاً بك في مكتبة المدرسة! 📚 أخبرني: ما الذي تحبه؟ قصص مغامرات؟ علوم؟ تاريخ؟ وسأرشح لك كتاباً من فهرسنا.",
    "ai_ask": "اسأل",
    "ai_title": "المساعد الذكي",
    "rv_tile_t": "حجز الكتب",
    "rv_now": "احجز الآن",
    "rv_again": "حجز كتاب آخر",
    "st_today": "زيارات اليوم",
    "st_res": "حجوزات الموقع",
    "st_ai": "أسئلة المساعد",
  };
  var TXT4 = {
    "عالم الطفل": "kd_nums_t",
    "الأصوات بتعتمد على صوت الجهاز العربي. بعض الأجهزة ممكن تعرض الكلمة بدل الصوت.": "kd_sesame_friends",
    "الرسومات: Twemoji (حقوق Twitter/X وبرخصة CC-BY 4.0، twemoji.twitter.com). اللعب كله على جهازك، بدون إنترنت وبدون حسابات وبدون أسماء أطفال.": "kd_games_t",
    "مراحل تلوين الحروف": "kd_quiet_t",
    "→ ركن الأطفال": "kd_quiet_s",
    "اختار مرحلة وابدأ التلوين": "kd_sensory_t",
    "الحروف مرتبة من الأسهل للأصعب حسب عدد المناطق. تقدر تدخل أي مرحلة.": "kd_kg_t",
    "مرحلة 1": "kd_kg_full",
    "سهل": "kd_name_t",
    "0 من 6 حروف": "kd_letters_t",
    "5 منطقة": "kd_disney_s",
    "متوسط": "kd_start_colour",
    "0 من 9 حروف": "kd_start_play",
    "13 منطقة": "kd_pick_letter",
    "14 منطقة": "in_choose_section",
    "15 منطقة": "kd_draw",
    "مرحلة 3": "kd_name_t2",
    "16 منطقة": "kd_print_sheet",
    "19 منطقة": "kd_print_abc",
    "20 منطقة": "kd_print_nums",
    "مرحلة 4": "kd_print_word",
    "تحدّي": "kd_open_games",
    "0 من 5 حروف": "kd_open_acts",
    "22 منطقة": "kd_open_cards",
    "23 منطقة": "kd_open_sched",
    "26 منطقة": "kd_open_guide",
    "27 منطقة": "kd_open_official",
    "ABC (A-Z) | أوراق العمل المطبوعة": "kd_open_stories",
    "كل أوراق العمل": "kd_open_board",
    "الطباعة: مقاس A4 • اجعل «الهوامش» افتراضي وألغِ «الرأس والتذييل»": "kd_open_inclusion",
    "اطبع": "kd_open_all_games",
    "تحميل PDF": "kd_memory_s",
    "التاريخ:": "kd_all6",
    "Colour the letters  •  لوّن الحرفين": "kd_visual",
    "Trace and write  •  تتبّع ثم اكتب": "kd_play_note",
    "Draw something that starts with G  •  ارسم": "kd_sched_t",
    "Circle the letter J j  •  ضع دائرة حول الحرف": "st_intro",
    "Draw something that starts with O  •  ارسم": "kd_links_note",
    "Circle the letter S s  •  ضع دائرة حول الحرف": "kd_pecs_s",
    "Draw something that starts with S  •  ارسم": "kd_play_now",
    "Draw something that starts with T  •  ارسم": "kd_play_colour",
    "Circle the letter V v  •  ضع دائرة حول الحرف": "kd_play_colour_site",
    "Draw something that starts with Y  •  ارسم": "in_stories_t",
    "Draw something that starts with Z  •  ارسم": "kd_first_letter_s",
    "مراجعة": "kd_match_s",
    "وصّل كل صورة بالحرف الذي تبدأ به كلمتها": "kd_word_s",
    "العب ولوّن | ركن الأطفال — مكتبة المدرسة": "kd_sentence_s",
    "→ الرئيسية": "kd_games_note",
    "كل الأنشطة تعمل على الموقع. الورق موجود كزيادة لو حبيت تطبع.": "in_pecs_t",
    "تلوين وألعاب": "kd_pecs_t",
    "كوّن كلمة": "kd_print_note",
    "شخصيات": "kd_sched_s",
    "١٦ لعبة تعليمية + ٤ أدوات دمج، و٦ ألعاب في قسم الدمج": "kd_colour",
    "المس اللعبة وابدأ. ثلاث مستويات في كل لعبة، وبدون إنترنت بعد ما الصفحة تفتح.": "kd_colour_letters",
    "توصيل الحرف بصورته": "kd_colour_games",
    "المس الحرف ثم الصورة اللي تبدأ بيه.": "in_exercises_s",
    "عدّ واختار الرقم": "in_tools_s",
    "عُدّ الصور واختار الرقم الصح.": "ft_contact",
    "لعبة الذاكرة": "kd_letter_pic",
    "اقلب البطاقات ودوّر على الحرفين المتشابهين.": "in_calm_s",
    "قراءة ووعي صوتي وعدّ وذاكرة ومتاهة، مع أربع أدوات دمج.": "kd_arabic_letters",
    "افتح كل الألعاب": "in_calm_steps",
    "رسوماتنا": "kd_calm_s",
    "٢٨ صفحة تلوين": "kd_guide_t",
    "تلوين الحروف العربية": "in_nav_t",
    "٢٨ حرفًا في أربع مراحل من الأسهل للأصعب. تلوين بلمسة الإصبع أو الفرشاة، بدون إنترنت.": "kd_disney_t",
    "ابدأ التلوين": "kd_our_art",
    "اختر الحرف وابدأ التلوين.": "kd_kids_corner",
    "شاهد المراحل الأربع": "in_six_games",
    "تحب تطبع؟ أوراق العمل جاهزة على A4.": "kd_see_stages",
    "نشاط تفاعلي · ٢٦ حرفًا": "kd_characters",
    "المس الحرف اللي الكلمة الإنجليزية بتبدأ بيه. النشاط شغال باللمس على الموبايل وبدون إنترنت.": "kd_characters_s",
    "نشاط تفاعلي · ١–١٠": "in_steps4",
    "عُدّ الصور واختار الرقم الصح. الأرقام بالعربي (١ ٢ ٣).": "kd_sesame_s",
    "اطبع ورقة الأرقام (١–٢٠)": "kd_sesame_colour_s",
    "المس الحروف بالترتيب لتكوين الكلمة. الحرف الغلط بيتهزّ وترجع تختار تاني.": "kd_inclusion_list",
    "نشاط تفاعلي · ٥ جمل": "kd_world_t",
    "المس الكلمات بالترتيب لتكوين جملة كاملة، وبعدها تسمعها لو الجهاز فيه صوت عربي.": "kd_sesame_t",
    "اطبع أوراق KG": "kd_count_t",
    "أوراق KG (التمهيدي)": "kd_birdnest_t",
    "٨ أوراق للطباعة": "kd_strategy_s",
    "٨ أوراق A4 للطباعة لمرحلة KG.": "ft_about_lib",
    "أوراق اسم مدرستنا": "kd_count_s",
    "٣ أوراق A4 للطباعة.": "kd_count_s2",
    "الروابط تفتح الموقع الرسمي لصاحب الشخصية. الصور تبقى على موقعه ولا نحفظها هنا.": "kd_kg_games_s",
    "عالم سمسم: صفحات الأنشطة": "kd_stories_t",
    "صفحات أنشطة وتلوين من «شارع سمسم» للأطفال.": "kd_stories_s",
    "افتح الصفحة الرسمية": "kd_all_sheets",
    "أصدقاء سمسم": "kd_tools_note",
    "صفحة تلوين فيها شخصيات سمسم معًا.": "kd_all_games16",
    "عش الطائر الكبير": "kd_acts_note",
    "نشاط رسم وتلوين خفيف للصغار.": "kd_make_sentence",
    "ديزني: أوراق تلوين وأنشطة": "in_sentence_pics",
    "أوراق تلوين وأنشطة من موقع ديزني الرسمي.": "kd_make_word",
    "كل الأدوات دي تشتغل على الموقع باللمس، والنسخة الورقية موجودة كزيادة لو حبيت تطبع.": "kd_memory_t",
    "بطاقات التواصل بالصور (PECS)": "in_for_teacher",
    "٥٦ بطاقة تواصل جاهزة للطباعة، لكل موقف بطاقته.": "kd_guide_s",
    "افتح البطاقات": "in_board_t",
    "الطفل يضغط «أريد» + الشيء، وتعرض الشاشة الطلب.": "kd_colour_letters2",
    "افتح اللوحة": "kd_birdnest_s",
    "قصص قصيرة تتوقّع الموقف وتشرحه قبل ما يحصل.": "in_audit_t",
    "افتح الأنشطة": "in_a11y_t",
    "ترتيب اليوم بالصور، يتعدّل حسب كل طفل.": "st_t",
    "افتح الجدول": "st_stage1",
    "ألعاب بصرية بدون صوت": "st_stage2",
    "ألعاب صامتة تناسب من يتوتر من الأصوات.": "st_stage3",
    "افتح الألعاب": "st_stage4",
    "دليل غرفة المصادر: كيف تستخدم كل أداة": "kd_prep_s",
    "لمين كل أداة وإزاي تبدأ بخطوة واحدة، ومتى تحتاج متخصصًا.": "tagline2",
    "↑ العودة لأعلى الصفحة": "kd_act12",
    "معًا .. نبني بالمعرفة": "kd_act10",
    "عن المكتبة": "kd_act26",
    "تواصل مع أمين المكتبة": "kd_act5",
    "جميع الحقوق محفوظة © 2026 · تطوير: محمد حامد": "kd_draw_s",
    "الأسس العلمية التي يقوم عليها الموقع.": "kd_games_s",
    "الاستراتيجية وراء الموقع": "kd_colour_s",
    "الوصول العادل": "kd_28",
    "المكتبة تقدّم مصادرها للطالب في أي وقت وبأي صيغة.": "kd_28b",
    "الاستكشاف الذاتي": "kd_3sheets",
    "الطالب يبحث ويكتشف بنفسه، لا يستقبل فقط.": "kd_3sheets_s",
    "القراءة للمتعة": "kd_56_s",
    "القراءة للمتعة كل يوم مرتبطة بنتائج أعلى في اختبارات PISA.": "kd_8_s",
    "الميل إلى الكتاب": "kd_8",
    "نبدأ من المتعة قبل القراءة، وهذه حصة الكيجي.": "ft_top",
    "المسابقة أداة تحفيز، لا استراتيجية.": "ft_home_arrow",
    "المصادر:": "kd_back_kids",
    "بلا صوت، بلا وميض، بلا مؤقتات. كل الصور مرسومة محليًا.": "in_intro",
    "المصادر": "in_teacher_t",
    "كل الصور مرسومة محليًا (SVG) والموقع بلا صوت وبلا وميض وبلا مؤقتات. المحتوى للمساندة التعليمية ولا يغني عن تقييم متخصص.": "in_shared_t",
    "ألعاب": "in_a11y_s",
    "9 منطقة": "in_motor",
    "11 منطقة": "in_intellectual",
    "Draw something that starts with C  •  ارسم": "in_autism",
    "الألعاب والتلوين يشتغلوا في الصفحة نفسها على الموبايل والكمبيوتر، بدون تسجيل وبدون تطبيق.": "in_sources_t",
    "دمج وأصحاب الهمم": "in_quiet_s",
    "حروف عربي": "in_contrast",
    "أرقام": "in_contrast_s",
    "العب الآن": "in_key1",
    "اطبع ورقة ABC": "in_guide_s",
    "شخصيات من المصدر الرسمي": "in_adhd",
    "ارسم وكمّل": "in_disclaimer",
    "عن الموقع | مكتبة المدرسة": "in_custom",
    "مراجعة الإتاحة": "in_aplus",
    "ما فحصناه وما لم نفحصه": "in_aminus",
    "أصحاب الهمم: أدوات مساعدة": "gm_inclusion",
    "الصف:": "gm_voice_note",
    "العب ولوّن على الموقع": "gm_levels_note",
    "افتح الدليل": "cv_sub",
    "لوّن عش «بيج بيرد» بألوانك.": "cv_all_grades",
    "12 منطقة": "st_h1",
    "كوّن جملة": "st_hard",
    "أوراق الحروف للطباعة": "st_easy",
    "افتح القصص": "st_medium",
    "أصعب شوية": "ws_print",
    "Draw something that starts with B  •  ارسم": "ws_name",
    "Write the first letter  •  اكتب الحرف الأول": "ws_date",
    "Draw something that starts with P  •  ارسم": "ws_class",
    "Draw something that starts with R  •  ارسم": "ws_print_note",
    "أوراق KG": "ws_pdf",
    "الاسم:": "ab_basis_s",
    "اطبع الورقة على A4 • ورقة عمل مجانية للأطفال": "ab_strategy",
    "Which letter starts the word? Circle it  •  ما الحرف الأول؟": "ab_discovery",
    "Draw something that starts with X  •  ارسم": "ab_reading_fun",
    "Circle the letter Y y  •  ضع دائرة حول الحرف": "ab_pisa",
    "ركن الأطفال والأنشطة": "ab_contest",
    "لوّن الحروف": "ab_sources",
    "مسار تمهيدي قبل القراءة: نربط الطفل بالمكتبة من أول سنة، فيعرفها ويحبها قبل ما يتعلم يقرأ.": "ab_print_motivation",
    "على استراتيجية «الميل إلى الكتاب» (Print Motivation)، أول مهارات الاستعداد القرائي الست في برنامج Every Child Ready to Read.": "ab_equity",
    "افتح قسم الدمج": "ab_kg",
    "المحفوظ: الاسم والمادة فقط، ويُحذفان بعد إعلان النتيجة بأسبوع على الأكثر.": "cn_data_teachers",
    "المحفوظ: اسم الطالب وفصله فقط، ويُحذفان بعد إعلان النتيجة بأسبوع على الأكثر.": "cn_data_students",
    "اكتب اسمك كاملًا.": "cn_err_name",
    "اختر المادة.": "cn_err_subject",
    "اختر الصف والفصل.": "cn_err_class",
    "اكتب اسم كتاب واحد على الأقل.": "cn_err_book",
    "جارٍ تجهيز الأسئلة… قد يستغرق دقيقة": "cn_working",
    "سجّلنا مشاركتك هذا الأسبوع بالفعل. تعود فرصتك السبت القادم.": "cn_already",
    "لا يوجد اتصال بالإنترنت. جرّب مرة أخرى.": "cn_offline",
    "جارٍ التصحيح…": "cn_marking",
    "انتهت مهلة الاختبار (ساعة واحدة)، وسُجّلت مشاركتك لهذا الأسبوع فلا يمكن إعادة الاختبار قبل السبت القادم. تواصل مع أمين المكتبة إن احتجت مساعدة.": "cn_expired",
    "تعذّر التصحيح. حاول مرة أخرى.": "cn_gradefail",
    "تسليم الإجابات": "cn_submit",
    "لا يوجد اتصال. حاول مرة أخرى.": "cn_offline2",
    "الكل": "cn_all",
    "احجز هذا الكتاب": "cn_reserve_book",
    "هذا الكتاب محجوز باسمك بالفعل.": "rv_already",
    "الحد الأقصى كتابان (2) للطالب في نفس الوقت. ألغِ أحد الحجزين أو سلّم كتابًا ثم احجز.": "rv_max",
    "يوجد حجز بنفس الاسم والفصل من جهاز آخر. تواصل مع أمين المكتبة.": "rv_dup",
    "اكتب الاسم (حرفان على الأقل).": "rv_name",
    "لازم توافق على الإقرار أولًا قبل إرسال الحجز.": "rv_consent",
    "الحجز مش متاح على شبكة المدرسة، جرّب من الموبايل.": "rv_network",
    "اختر الكتاب.": "rv_pick",
    "تعذّر إرسال الحجز الآن. حاول مرة أخرى بعد قليل.": "rv_sendfail",
    "الحجز عبر الموقع غير متاح حاليًا. تواصل مع أمين المكتبة في يوم الحضور.": "rv_off",
    "الحجز غير متاح حاليًا. حاول لاحقًا.": "rv_later",
    "جارٍ تجهيز الحجز…": "rv_working",
    "فهرس المكتبة قيد التحديث — سيعمل المساعد بمجرد إضافة الكتب إن شاء الله.": "ai_noindex",
    "اكتب سؤالك في جملة أقصر (حتى ٣٠٠ حرف).": "ai_short",
    "يكتب…": "ai_typing",
    "وصل المساعد الذكي لحدّه اليومي من الأسئلة، ارجع إليه غداً بإذن الله. وفي الأثناء تصفّح الفهرس واحجز كتابك مباشرة.": "ai_limit",
    "المساعد الذكي مشغول الآن، حاول بعد قليل. وفي الأثناء تصفّح الفهرس واحجز كتابك مباشرة.": "ai_busy",
    "اسم المدرسة": "sc_name",
    "مدير المدرسة": "sc_principal",
    "أمين المكتبة": "sc_librarian",
    "وكلاء المدرسة": "sc_agents",
    "موعد المكتبة": "sc_hours",
    "ستُضاف بيانات المدرسة قريباً.": "sc_soon",
    "إغلاق": "close",
    "أهلاً بك في مكتبة المدرسة! 📚 أخبرني: ما الذي تحبه؟ قصص مغامرات؟ علوم؟ تاريخ؟ وسأرشح لك كتاباً من فهرسنا.": "ai_welcome",
    "اسأل": "ai_ask",
    "المساعد الذكي": "ai_title",
    "حجز الكتب": "rv_tile_t",
    "احجز الآن": "rv_now",
    "حجز كتاب آخر": "rv_again",
    "زيارات اليوم": "st_today",
    "حجوزات الموقع": "st_res",
    "أسئلة المساعد": "st_ai",
  };
  var PRE4 = {
    "الرقم العام: ": "cn_no_prefix",
    "الرف: ": "cn_shelf_prefix",
    "تأليف: ": "cn_by_prefix",
    "يعرض ": "cn_showing_prefix",
    "أسبوع ": "cn_week_prefix",
    "جاوب كل الأسئلة قبل التسليم (ناقص سؤال ": "cn_missing_q",
  };
  var PH4 = {
    "مثال: أحب القصص عن الفضاء والعلماء…": "ai_ph",
    "ابحث عن الكتاب في الفهرس…": "rv_ph_book",
    "اسم الطالب / المعلم": "rv_ph_name",
  };
  Object.keys(EXTRA4).forEach(function (k) { ['ar','en','fr','de','es'].forEach(function (l) { if (!D[l]) D[l] = {}; if (EXTRA4[k][l]) D[l][k] = EXTRA4[k][l]; }); });
  Object.keys(TXT4).forEach(function (a) { TXT[a] = TXT4[a]; });
  var PREMAP = PRE4;
  var PREKEYS = Object.keys(PREMAP).sort(function (a, b) { return b.length - a.length; });
  function phsweep(lang) {
    var d = D[lang] || D.ar;
    var els = document.querySelectorAll('[placeholder]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      var b = el.getAttribute('data-ph-orig');
      if (b === null) { b = el.getAttribute('placeholder'); el.setAttribute('data-ph-orig', b); }
      var k = PH4[(b || '').trim()];
      if (!k) continue;
      var v = lang === 'ar' ? b : (d[k] || b);
      if (el.getAttribute('placeholder') !== v) el.setAttribute('placeholder', v);
    }
  }

  function boot() { build(); apply(get());
    var t; try { new MutationObserver(function(){ clearTimeout(t); t = setTimeout(function(){ sweep(get()); }, 200); }).observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  window.molsI18n = { apply: apply, dict: D, langs: LANGS };
})();
