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
      nav_honor: 'لوحة الشرف', nav_contest: 'المسابقة', nav_kids: 'ركن الأطفال', nav_inclusion: 'الدمج وأصحاب الهمم',
      nav_curriculum: 'منهج المكتبة', nav_about_school: 'عن المدرسة', nav_certs: 'الشهادات',
      nav_about_site: 'عن الموقع', tagline: 'بوابتك إلى المعرفة والإبداع',
      hero_l1: 'مكتبتك ..', hero_l2: 'عالم من المعرفة والإبداع', hero_l3: 'اقرأ .. تعلم .. اكتشف',
      search_ph: 'ابحث عن كتاب أو مؤلف أو موضوع ...', lang: 'اللغة'
    },
    en: {
      cta_contest:'Join the reading contest', sec_hours:'Library hours and services', sec_new:'Newest books', sec_picks:'Selections from our library', more_all:'View all', more_reserve:'Reserve now', card_kids:'Kids corner and games',
      gov1:'Port Said', gov2:'North Port Said Educational Administration', by:'Prepared and developed by Mohamed Hamed', school_name:'Makkah Official Language School Library',
      nav_home: 'Home', nav_catalog: 'Catalog', nav_ai: 'AI Assistant', nav_reserve: 'Reserve a book',
      nav_honor: 'Honor Board', nav_contest: 'Contest', nav_kids: 'Kids Corner', nav_inclusion: 'Inclusion',
      nav_curriculum: 'Library Curriculum', nav_about_school: 'About the school', nav_certs: 'Certificates',
      nav_about_site: 'About this site', tagline: 'Your gateway to knowledge and creativity',
      hero_l1: 'Your library ..', hero_l2: 'A world of knowledge and creativity', hero_l3: 'Read .. Learn .. Discover',
      search_ph: 'Search for a book, an author or a topic ...', lang: 'Language'
    },
    fr: {
      cta_contest:'Participez au concours de lecture', sec_hours:'Horaires et services', sec_new:'Nouveautés', sec_picks:'Sélection de notre bibliothèque', more_all:'Tout voir', more_reserve:'Réserver', card_kids:'Espace enfants et jeux',
      gov1:'Port-Saïd', gov2:"Administration de l'enseignement du Nord de Port-Saïd", by:'Préparé et développé par Mohamed Hamed', school_name:'Bibliothèque de l\'école officielle de langues de La Mecque',
      nav_home: 'Accueil', nav_catalog: 'Catalogue', nav_ai: 'Assistant IA', nav_reserve: 'Réserver un livre',
      nav_honor: "Tableau d'honneur", nav_contest: 'Concours', nav_kids: 'Espace enfants', nav_inclusion: 'Inclusion',
      nav_curriculum: 'Programme de la bibliothèque', nav_about_school: "À propos de l'école", nav_certs: 'Certificats',
      nav_about_site: 'À propos du site', tagline: 'Votre passerelle vers le savoir et la créativité',
      hero_l1: 'Votre bibliothèque ..', hero_l2: 'Un monde de savoir et de créativité', hero_l3: 'Lire .. Apprendre .. Découvrir',
      search_ph: 'Rechercher un livre, un auteur ou un thème ...', lang: 'Langue'
    },
    de: {
      cta_contest:'Am Lese-Wettbewerb teilnehmen', sec_hours:'Öffnungszeiten und Angebote', sec_new:'Neueste Bücher', sec_picks:'Auswahl aus unserer Bibliothek', more_all:'Alle anzeigen', more_reserve:'Jetzt reservieren', card_kids:'Kinderbereich und Spiele',
      gov1:'Port Said', gov2:'Schulverwaltung Nord-Port Said', by:'Erstellt und entwickelt von Mohamed Hamed', school_name:'Bibliothek der Offiziellen Sprachschule Mekka',
      nav_home: 'Startseite', nav_catalog: 'Katalog', nav_ai: 'KI-Assistent', nav_reserve: 'Buch reservieren',
      nav_honor: 'Ehrentafel', nav_contest: 'Wettbewerb', nav_kids: 'Kinderbereich', nav_inclusion: 'Inklusion',
      nav_curriculum: 'Bibliothekscurriculum', nav_about_school: 'Über die Schule', nav_certs: 'Zertifikate',
      nav_about_site: 'Über diese Website', tagline: 'Ihr Tor zu Wissen und Kreativität',
      hero_l1: 'Ihre Bibliothek ..', hero_l2: 'Eine Welt des Wissens und der Kreativität', hero_l3: 'Lesen .. Lernen .. Entdecken',
      search_ph: 'Buch, Autor oder Thema suchen ...', lang: 'Sprache'
    },
    es: {
      cta_contest:'Participa en el concurso de lectura', sec_hours:'Horarios y servicios', sec_new:'Libros recientes', sec_picks:'Selección de nuestra biblioteca', more_all:'Ver todo', more_reserve:'Reservar ahora', card_kids:'Rincón infantil y juegos',
      gov1:'Port Said', gov2:'Administración Educativa del Norte de Port Said', by:'Preparado y desarrollado por Mohamed Hamed', school_name:'Biblioteca de la Escuela Oficial de Idiomas de La Meca',
      nav_home: 'Inicio', nav_catalog: 'Catálogo', nav_ai: 'Asistente IA', nav_reserve: 'Reservar un libro',
      nav_honor: 'Cuadro de honor', nav_contest: 'Concurso', nav_kids: 'Rincón infantil', nav_inclusion: 'Inclusión',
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
    "fr":"Jouez et coloriez",
    "de": "Spielen und malen",
    "es": "Juega y colorea"
  },
  "card_play_s": {
    "ar": "١٦ لعبة و٢٨ صفحة تلوين تعمل في الصفحة نفسها — بدون تسجيل وبدون تطبيق",
    "en": "16 games and 28 colouring pages, all inside the page — no sign-up, no app",
    "fr":"16 jeux et 28 pages à colorier, directement dans la page — sans inscription ni application",
    "de": "16 Spiele und 28 Ausmalseiten direkt auf der Seite — ohne Anmeldung, ohne App",
    "es": "16 juegos y 28 láminas para colorear en la misma página — sin registro y sin app"
  },
  "card_kids_s": {
    "ar": "تلوين وألعاب تفاعلية وأوراق عمل لمرحلة KG والمراحل الأولى",
    "en": "Colouring, interactive games and worksheets for KG and the first grades",
    "fr":"Coloriage, jeux interactifs et fiches pour la maternelle et les premières classes",
    "de": "Ausmalen, interaktive Spiele und Arbeitsblätter für KG und die ersten Klassen",
    "es": "Colorear, juegos interactivos y fichas para KG y los primeros grados"
  },
  "card_src_t": {
    "ar": "مصادر التعلم",
    "en": "Learning resources",
    "fr":"Ressources d'apprentissage",
    "de": "Lernmaterialien",
    "es": "Recursos de aprendizaje"
  },
  "card_src_s": {
    "ar": "الدمج وأصحاب الهمم",
    "en": "Inclusion and special needs",
    "fr":"Inclusion et besoins spécifiques",
    "de": "Inklusion und besondere Bedürfnisse",
    "es": "Inclusión y necesidades especiales"
  },
  "card_cur_s": {
    "ar": "المناهج كاملة من KG إلى الثالث الثانوي: أهداف ودروس وشرح وامتحانات",
    "en": "Full curricula from KG to grade 12: objectives, lessons, explanations and exams",
    "fr":"Programmes complets de la maternelle au lycée : objectifs, leçons, explications et examens",
    "de": "Vollständige Lehrpläne von KG bis Klasse 12: Ziele, Lektionen, Erklärungen und Prüfungen",
    "es": "Planes completos de KG a 12.º grado: objetivos, lecciones, explicaciones y exámenes"
  },
  "card_cat_t": {
    "ar": "الفهرس الإلكتروني",
    "en": "Online catalog",
    "fr":"Catalogue en ligne",
    "de": "Online-Katalog",
    "es": "Catálogo en línea"
  },
  "card_cat_s": {
    "ar": "ابحث في مكتبتنا",
    "en": "Search our library",
    "fr":"Cherchez dans notre bibliothèque",
    "de": "In unserer Bibliothek suchen",
    "es": "Busca en nuestra biblioteca"
  },
  "card_res_s": {
    "ar": "احجز كتابك الآن",
    "en": "Reserve your book now",
    "fr":"Réservez votre livre",
    "de": "Reservieren Sie Ihr Buch",
    "es": "Reserva tu libro ahora"
  },
  "card_ai_s": {
    "ar": "اسأل .. واحصل على إجابة",
    "en": "Ask and get an answer",
    "fr":"Posez votre question, obtenez une réponse",
    "de": "Fragen und Antwort bekommen",
    "es": "Pregunta y obtén una respuesta"
  },
  "sec_hours_p1": {
    "ar": "أمين المكتبة موجود لاستقبال الحجوزات وتسليم الكتب.",
    "en": "The librarian is here to take reservations and hand over books.",
    "fr":"Le bibliothécaire est là pour les réservations et la remise des livres.",
    "de": "Der Bibliothekar nimmt Reservierungen an und übergibt Bücher.",
    "es": "El bibliotecario recibe reservas y entrega los libros."
  },
  "sec_hours_p2": {
    "ar": "تُجهَّز الكتب المحجوزة للاستلام في هذا اليوم أيضًا.",
    "en": "Reserved books are also prepared for pickup on this day.",
    "fr":"Les livres réservés sont aussi préparés pour le retrait ce jour-là.",
    "de": "Reservierte Bücher werden an diesem Tag auch zur Abholung vorbereitet.",
    "es": "Ese día también se preparan los libros reservados para recogerlos."
  },
  "cta_whatsapp": {
    "ar": "تواصل مع أمين المكتبة عبر واتساب",
    "en": "Contact the librarian on WhatsApp",
    "fr":"Contactez le bibliothécaire sur WhatsApp",
    "de": "Kontaktieren Sie den Bibliothekar über WhatsApp",
    "es": "Contacta con el bibliotecario por WhatsApp"
  },
  "book_details": {
    "ar": "تفاصيل الكتاب",
    "en": "Book details",
    "fr":"Détails du livre",
    "de": "Buchdetails",
    "es": "Detalles del libro"
  },
  "card_basis_t": {
    "ar": "الأسس العلمية للموقع",
    "en": "The research behind this site",
    "fr":"Les fondements scientifiques du site",
    "de": "Die wissenschaftliche Grundlage der Website",
    "es": "Los fundamentos científicos del sitio"
  }
};
  Object.keys(EXTRA).forEach(function (k) { Object.keys(EXTRA[k]).forEach(function (l) { if (D[l]) D[l][k] = EXTRA[k][l]; }); });
  var EXTRA2 = {
  "card_res_t": {
    "ar": "حجز الكتب",
    "en": "Book reservations",
    "fr":"Réservations",
    "de": "Buchreservierungen",
    "es": "Reservas de libros"
  },
  "every_week": {
    "ar": "كل أسبوع",
    "en": "Every week",
    "fr":"Chaque semaine",
    "de": "Jede Woche",
    "es": "Cada semana"
  },
  "for_contact": {
    "ar": "للتواصل",
    "en": "Contact",
    "fr":"Contact",
    "de": "Kontakt",
    "es": "Contacto"
  },
  "librarian": {
    "ar": "أمين المكتبة",
    "en": "Librarian",
    "fr":"Bibliothécaire",
    "de": "Bibliothekar",
    "es": "Bibliotecario"
  },
  "stat_books": {
    "ar": "كتب المكتبة",
    "en": "Library books",
    "fr":"Livres de la bibliothèque",
    "de": "Bücher der Bibliothek",
    "es": "Libros de la biblioteca"
  },
  "stat_visits": {
    "ar": "زيارات الموقع",
    "en": "Site visits",
    "fr":"Visites du site",
    "de": "Website-Besuche",
    "es": "Visitas al sitio"
  },
  "stat_today": {
    "ar": "زيارات اليوم",
    "en": "Today's visits",
    "fr":"Visites aujourd'hui",
    "de": "Besuche heute",
    "es": "Visitas de hoy"
  },
  "stat_res": {
    "ar": "حجوزات الموقع",
    "en": "Site reservations",
    "fr":"Réservations du site",
    "de": "Reservierungen",
    "es": "Reservas del sitio"
  },
  "stat_ai": {
    "ar": "أسئلة المساعد",
    "en": "Assistant questions",
    "fr":"Questions à l'assistant",
    "de": "Fragen an den Assistenten",
    "es": "Preguntas al asistente"
  },
  "reserve_it": {
    "ar": "احجزه الآن",
    "en": "Reserve it now",
    "fr":"Réservez-le",
    "de": "Jetzt reservieren",
    "es": "Resérvalo ahora"
  },
  "empty_latest": {
    "ar": "يظهر هنا أحدث ما يُضاف إلى فهرس المكتبة.",
    "en": "The newest additions to the library catalog appear here.",
    "fr":"Les dernières nouveautés du catalogue apparaissent ici.",
    "de": "Die neuesten Einträge im Katalog erscheinen hier.",
    "es": "Aquí aparecen las últimas novedades del catálogo."
  },
  "note_cards": {
    "ar": "بطاقات تتجدد تلقائياً من فهرس المكتبة الحقيقي",
    "en": "Cards refresh automatically from the real library catalog",
    "fr":"Les fiches se renouvellent automatiquement depuis le vrai catalogue",
    "de": "Die Karten aktualisieren sich automatisch aus dem echten Katalog",
    "es": "Las tarjetas se renuevan automáticamente del catálogo real"
  }
};
  Object.keys(EXTRA2).forEach(function (k) { Object.keys(EXTRA2[k]).forEach(function (l) { if (D[l]) D[l][k] = EXTRA2[k][l]; }); });
  var EXTRA3 = {
  "sec_start": {
    "ar": "ابدأ من هنا",
    "en": "Start here",
    "fr":"Commencez ici",
    "de": "Hier starten",
    "es": "Empieza aquí"
  },
  "sec_results": {
    "ar": "نتائج الفهرس",
    "en": "Catalog results",
    "fr":"Résultats du catalogue",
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
    'المسابقة': 'nav_contest',
    'عن المدرسة': 'nav_about_school',
    'الشهادات': 'nav_certs',
    'حجز كتاب': 'nav_reserve',
    'المساعد الذكي': 'nav_ai',
    'منهج المكتبة': 'nav_curriculum',
    'الدمج وأصحاب الهمم': 'nav_inclusion',
  };
  var orig = new WeakMap();
  var DAYS = {
    'الأحد': {en:'Sunday',fr:'dimanche',de:'Sonntag',es:'domingo'},
    'الاثنين': {en:'Monday',fr:'lundi',de:'Montag',es:'lunes'},
    'الثلاثاء': {en:'Tuesday',fr:'mardi',de:'Dienstag',es:'martes'},
    'الأربعاء': {en:'Wednesday',fr:'mercredi',de:'Mittwoch',es:'miércoles'},
    'الخميس': {en:'Thursday',fr:'jeudi',de:'Donnerstag',es:'jueves'},
    'الجمعة': {en:'Friday',fr:'vendredi',de:'Freitag',es:'viernes'},
    'السبت': {en:'Saturday',fr:'samedi',de:'Samstag',es:'sábado'}
  };
  function dayWords(txt, lang) {
    var out = txt;
    var andw = { en:' and ', fr:' et ', de:' und ', es:' y ' }[lang] || ' and ';
    var many = { en:'on ', fr:'le ', de:'am ', es:'los ' }[lang] || 'on ';
    out = out.split('هذين اليومين').join({ en:'on those two days', fr:'ces deux jours-là', de:'an diesen beiden Tagen', es:'esos dos días' }[lang] || 'on those two days');
    out = out.split('هذه الأيام').join({ en:'on those days', fr:'ces jours-là', de:'an diesen Tagen', es:'esos días' }[lang] || 'on those days');
    out = out.replace(/^\s*يومي\s+/, many).replace(/^\s*أيام\s+/, many);
    Object.keys(DAYS).forEach(function (ar) { if (out.indexOf(ar) >= 0) out = out.split(ar).join(DAYS[ar][lang] || DAYS[ar].en); });
    out = out.replace(/\s+و(?=[A-Za-z])/g, andw).replace(/([A-Za-z])\s+و\s+(?=[A-Za-z])/g, '$1' + andw);
    return out.replace(/\s+/g, ' ').trim();
  }

  var INF = [[' من أصل ', ' of '], [' كتاباً', ' books'], ['الرف: ', 'Shelf: '], ['وكيل المرحلة الابتدائية: ', 'Primary stage deputy: '], ['وكيل المدرسة: ', 'School deputy: '], [' — تُجهَّز الكتب المحجوزة للاستلام في هذه الأيام', ' — reserved books are prepared for pickup on those days']];
  var DIGITS = {'\u0660':'0','\u0661':'1','\u0662':'2','\u0663':'3','\u0664':'4','\u0665':'5','\u0666':'6','\u0667':'7','\u0668':'8','\u0669':'9','\u06F0':'0','\u06F1':'1','\u06F2':'2','\u06F3':'3','\u06F4':'4','\u06F5':'5','\u06F6':'6','\u06F7':'7','\u06F8':'8','\u06F9':'9'};
  function latn(s) { return s.replace(/[\u0660-\u0669\u06F0-\u06F9]/g, function (c) { return DIGITS[c] || c; }); }
  var UNIT = {en:['unit','units'],fr:['unité','unités'],de:['Einheit','Einheiten'],es:['unidad','unidades']};
  var LESS = {en:['lesson','lessons'],fr:['leçon','leçons'],de:['Lektion','Lektionen'],es:['lección','lecciones']};
  var EXAM = {en:['exam','exams'],fr:['examen','examens'],de:['Prüfung','Prüfungen'],es:['examen','exámenes']};
  function pick(pair,n){ return n==1?pair[0]:pair[1]; }
  var SLOT = { en: 'Slot N is empty. Tap to choose a card', fr: 'La case N est vide. Touchez pour choisir une carte', de: 'Feld N ist leer. Zum Auswählen einer Karte tippen', es: 'El hueco N está vacío. Toca para elegir una tarjeta' };
  function tr(bs, lang) {
    var d = D[lang] || D.ar, work = bs, out;
    if (lang !== 'ar') {
      var cnt = bs.match(/^([\u0660-\u0669\d]+)\s*وحدات\s*·\s*([\u0660-\u0669\d]+)\s*دروس\s*·\s*([\u0660-\u0669\d]+)\s*امتحان$/);
      if (cnt) {
        var n1=+latn(cnt[1]), n2=+latn(cnt[2]), n3=+latn(cnt[3]);
        return n1+' '+pick(UNIT[lang]||UNIT.en,n1)+' · '+n2+' '+pick(LESS[lang]||LESS.en,n2)+' · '+n3+' '+pick(EXAM[lang]||EXAM.en,n3);
      }
    }
    if (lang !== 'ar') {
      var m1 = bs.match(/^عدد الدروس:\s*([\u0660-\u0669\d]+)$/);
      if (m1) return ({en:'Lessons: ',fr:'Leçons : ',de:'Lektionen: ',es:'Lecciones: '}[lang]||'Lessons: ') + latn(m1[1]);
      var m2 = bs.match(/^الصورة\s*([\u0660-\u0669\d]+)$/);
      if (m2) return ({en:'Picture ',fr:'Image ',de:'Bild ',es:'Imagen '}[lang]||'Picture ') + latn(m2[1]);
      var m4 = bs.match(/^([\u0660-\u0669\d]+)\s*من\s*([\u0660-\u0669\d]+)$/);
      if (m4) return ({en:latn(m4[1]) + ' of ' + latn(m4[2]),fr:latn(m4[1]) + ' sur ' + latn(m4[2]),de:latn(m4[1]) + ' von ' + latn(m4[2]),es:latn(m4[1]) + ' de ' + latn(m4[2])}[lang]||(latn(m4[1]) + ' of ' + latn(m4[2])));
      var mgl = bs.match(/^(.+?)\s*·\s*(سهل|متوسط|صعب)$/);
      if (mgl) {
        var gsub = mgl[1].trim(), gk = TXT[gsub];
        var gsubOut = gk ? (d[gk] || gsub) : gsub;
        var glv = { 'سهل': {en:'Easy',fr:'Facile',de:'Leicht',es:'Fácil'}, 'متوسط': {en:'Medium',fr:'Moyen',de:'Mittel',es:'Medio'}, 'صعب': {en:'Hard',fr:'Difficile',de:'Schwer',es:'Difícil'} }[mgl[2]];
        return gsubOut + ' · ' + ((glv && glv[lang]) || mgl[2]);
      }
      var mrg = bs.match(/^([\u0660-\u0669\d]+)\s*منطقة$/);
      if (mrg) {
        var rgn = latn(mrg[1]);
        var rgu = { en:' region', fr:' zone', de:' Bereich', es:' zona' }[lang] || ' region';
        var rpl = { en:'s', fr:'s', de:'e', es:'s' }[lang] || 's';
        return rgn + rgu + (rgn === '1' ? '' : rpl);
      }
      var mltr = bs.match(/^([\u0660-\u0669\d]+)\s*من\s*([\u0660-\u0669\d]+)\s*حروف$/);
      if (mltr) {
        var l1 = latn(mltr[1]), l2 = latn(mltr[2]);
        return ({ en: l1 + ' of ' + l2 + ' letters', fr: l1 + ' sur ' + l2 + ' lettres', de: l1 + ' von ' + l2 + ' Buchstaben', es: l1 + ' de ' + l2 + ' letras' }[lang] || (l1 + ' of ' + l2 + ' letters'));
      }
      var mbk = bs.match(/^(?:كتاب|الكتاب)\s+([\u0660-\u0669\d]+)$/);
      if (mbk) return ({en:'Book ',fr:'Livre ',de:'Buch ',es:'Libro '}[lang]||'Book ') + latn(mbk[1]);
      var m5 = bs.match(/^المصدر:\s*(.+)$/);
      if (m5) return ({en:'Source: ',fr:'Source : ',de:'Quelle: ',es:'Fuente: '}[lang]||'Source: ') + m5[1];
      var m3 = bs.match(/^الجولة\s*([\u0660-\u0669\d]+)\s*من\s*([\u0660-\u0669\d]+)$/);
      if (m3) return ({en:'Round ' + latn(m3[1]) + ' of ' + latn(m3[2]),fr:'Manche ' + latn(m3[1]) + ' sur ' + latn(m3[2]),de:'Runde ' + latn(m3[1]) + ' von ' + latn(m3[2]),es:'Ronda ' + latn(m3[1]) + ' de ' + latn(m3[2])}[lang]||('Round ' + latn(m3[1]) + ' of ' + latn(m3[2])));
    }
    if (lang !== 'ar' && /^[\u060C\u061B\u061F\s]+$/.test(bs)) return bs.replace(/\u060C/g, ',').replace(/\u061B/g, ';').replace(/\u061F/g, '?');
    for (var ii = 0; ii < INF.length; ii++) work = work.split(INF[ii][0]).join(INF[ii][1]);
    var key = TXT[work] || TXT[bs];
    if (key) out = d[key] || work;
    else {
      var pk = null;
      for (var pi = 0; pi < PREKEYS.length; pi++) { var c = PREKEYS[pi]; if (work.indexOf(c) === 0 && (pk === null || c.length > pk.length)) pk = c; }
      out = pk ? (d[PREMAP[pk]] || '') + work.slice(pk.length) : work;
    }
    if (lang !== 'ar') {
      out = latn(out);
      var slot = out.match(/^الخانة\s*(\d+)\s*فارغة\.\s*اضغط لاختيار بطاقة$/);
      if (slot) out = (SLOT[lang] || SLOT.en).replace('N', slot[1]);
    }
    return out;
  }
  function sweep(lang) {
    var d = D[lang] || D.ar;
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = w.nextNode())) {
      var el = n.parentElement;
      if (!el) continue;
      var tg = el.tagName;
      if (tg === 'SCRIPT' || tg === 'STYLE' || tg === 'TITLE') continue;
      if (tg === 'OPTION' && el.value !== '' && !TXT[((n.nodeValue || '').trim())]) continue;
      if (!orig.has(n)) { if (!/[\u0600-\u06FF]/.test(n.nodeValue || '')) continue; orig.set(n, n.nodeValue); }
      var base = orig.get(n), bs = (base || '').trim();
      if (lang === 'ar') { if (n.nodeValue !== base) n.nodeValue = base; continue; }
      var work = bs;
      if (el.id === 'reserve-days-note') {
        var rn = bs.match(/^(يومي|أيام)\s+(.+)$/);
        if (rn) {
          var rpre = { en: 'on ', fr: 'le ', de: 'am ', es: 'los ' }[lang] || 'on ';
          work = rpre + dayWords(rn[2], lang);
          if (n.nodeValue !== work) n.nodeValue = work;
          continue;
        }
      }
      if (el.id === 'hero-days') {
        var hm = bs.match(/^أمين المكتبة موجود (.+) — تُجهَّز الكتب المحجوزة للاستلام في (.+)$/);
        if (hm) {
          var pre = { en:'The librarian is here ', fr:'Le bibliothécaire est là ', de:'Die Bibliothek ist ', es:'El bibliotecario está ' }[lang] || 'The librarian is here ';
          var mid = { en:' — reserved books are prepared for pickup ', fr:' — les livres réservés sont préparés pour le retrait ', de:' da — reservierte Bücher werden ', es:' — los libros reservados se preparan para recoger ' }[lang] || ' — reserved books are prepared for pickup ';
          var post = { en:'', fr:'', de:' bereitgelegt', es:'' }[lang] || '';
          work = pre + dayWords(hm[1], lang) + mid + dayWords(hm[2], lang) + post;
          if (n.nodeValue !== work) n.nodeValue = work;
          continue;
        }
      }
      for (var ii = 0; ii < INF.length; ii++) work = work.split(INF[ii][0]).join(INF[ii][1]);
      var bnum = work.match(/^([\u0660-\u0669\u06F0-\u06F9]{1,3})\s+من\s+([\u0660-\u0669\u06F0-\u06F9]{1,3})$/);
      if (bnum) {
        var ofw = { en: ' of ', fr: ' sur ', de: ' von ', es: ' de ' }[lang] || ' of ';
        work = bnum[1] + ofw + bnum[2];
      } else {
        work = tr(work, lang);
      }
      var wp = (base.match(/^\s+/) || [''])[0], ws = (base.match(/\s+$/) || [''])[0];
      var padded = wp + work + ws;
      if (n.nodeValue !== padded) n.nodeValue = padded;
    }
  }

  var NAV = {
    'index.html': 'nav_home', 'index.html#catalog': 'nav_catalog', 'index.html#ai': 'nav_ai',
    'index.html#reserve': 'nav_reserve', 'index.html#honor': 'nav_honor', 'index.html#contest': 'nav_contest', 'kids.html': 'nav_kids',
    'inclusion/inclusion.html': 'nav_inclusion', 'curriculum/index.html': 'nav_curriculum',
    'index.html#about': 'nav_about_school', 'index.html#certs': 'nav_certs', 'about.html': 'nav_about_site', 'stats.html': 'nav_stats'
  };

  function get() { try { return sessionStorage.getItem('mols.lang') || 'ar'; } catch (e) { return 'ar'; } }
  function set(v) { try { sessionStorage.setItem('mols.lang', v); } catch (e) {} }

  function txt(el, v) { if (el && v && el.textContent !== v) el.textContent = v; }

  function di18n(lang) {
    var d = D[lang] || D.ar;
    var els = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (!el.hasAttribute('data-i18n-ar')) el.setAttribute('data-i18n-ar', el.textContent);
      var ar = el.getAttribute('data-i18n-ar');
      var k = el.getAttribute('data-i18n');
      var v = lang === 'ar' ? ar : (d[k] || ar);
      if (el.textContent !== v) el.textContent = v;
    }
  }
  function apply(lang) {
    var d = D[lang] || D.ar;
    var html = document.documentElement;
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    var rsvSec = document.getElementById('reserve');
    if (rsvSec) rsvSec.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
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
    document.querySelectorAll('[aria-label],[placeholder],[title]').forEach(function (el) {
      ['aria-label', 'placeholder', 'title'].forEach(function (at) {
        var v = el.getAttribute(at);
        if (!v || !/[\u0600-\u06FF]/.test(v)) return;
        if (!el.hasAttribute('data-ar-' + at)) el.setAttribute('data-ar-' + at, v);
        var base = el.getAttribute('data-ar-' + at);
        var out2 = lang === 'ar' ? base : tr(base, lang);
        if (lang !== 'ar' && out2 === base) return;   /* no translation for this text: keep what the page already set */
        if (out2 && out2 !== v) el.setAttribute(at, out2);
      });
    });
    var top = document.querySelector('.hdr-c__top');
    if (top) top.setAttribute('dir', 'rtl');
    var band = document.querySelector('.hdr-c__band');
    if (band) band.setAttribute('dir', 'rtl');
    var sel = document.getElementById('mols-lang');
    if (sel) { sel.value = lang; sel.setAttribute('aria-label', d.lang || 'Language'); }
    var dl = { ar:'ar-EG-u-nu-latn', en:'en-GB', fr:'fr-FR', de:'de-DE', es:'es-ES' }[lang] || 'en-GB';
    var dt = document.querySelector('.hdr-c__date');
    if (dt) { try { var d0 = new Date(dt.getAttribute('datetime') || Date.now()); dt.textContent = new Intl.DateTimeFormat(dl, { weekday:'long', day:'numeric', month:'long', year:'numeric' }).format(d0); } catch (e) {} }
    var dl = { ar:'ar-EG-u-nu-latn', en:'en-GB', fr:'fr-FR', de:'de-DE', es:'es-ES' }[lang] || 'en-GB';
    var dt = document.querySelector('.hdr-c__date');
    if (dt) { try { var d0 = new Date(dt.getAttribute('datetime') || Date.now()); dt.textContent = new Intl.DateTimeFormat(dl, { weekday:'long', day:'numeric', month:'long', year:'numeric' }).format(d0); } catch (e) {} }
    var dl = { ar:'ar-EG-u-nu-latn', en:'en-GB', fr:'fr-FR', de:'de-DE', es:'es-ES' }[lang] || 'en-GB';
    var dt = document.querySelector('.hdr-c__date');
    if (dt) { try { var d0 = new Date(dt.getAttribute('datetime') || Date.now()); dt.textContent = new Intl.DateTimeFormat(dl, { weekday:'long', day:'numeric', month:'long', year:'numeric' }).format(d0); } catch (e) {} }
    var dl = { ar:'ar-EG-u-nu-latn', en:'en-GB', fr:'fr-FR', de:'de-DE', es:'es-ES' }[lang] || 'en-GB';
    var dt = document.querySelector('.hdr-c__date');
    if (dt) { try { var d0 = new Date(dt.getAttribute('datetime') || Date.now()); dt.textContent = new Intl.DateTimeFormat(dl, { weekday:'long', day:'numeric', month:'long', year:'numeric' }).format(d0); } catch (e) {} }
    var dl = { ar:'ar-EG-u-nu-latn', en:'en-GB', fr:'fr-FR', de:'de-DE', es:'es-ES' }[lang] || 'en-GB';
    var dt = document.querySelector('.hdr-c__date');
    if (dt) { try { var d0 = new Date(dt.getAttribute('datetime') || Date.now()); dt.textContent = new Intl.DateTimeFormat(dl, { weekday:'long', day:'numeric', month:'long', year:'numeric' }).format(d0); } catch (e) {} }
    var dl = { ar:'ar-EG-u-nu-latn', en:'en-GB', fr:'fr-FR', de:'de-DE', es:'es-ES' }[lang] || 'en-GB';
    var dt = document.querySelector('.hdr-c__date');
    if (dt) { try { var d0 = new Date(dt.getAttribute('datetime') || Date.now()); dt.textContent = new Intl.DateTimeFormat(dl, { weekday:'long', day:'numeric', month:'long', year:'numeric' }).format(d0); } catch (e) {} }
    var dl = { ar:'ar-EG-u-nu-latn', en:'en-GB', fr:'fr-FR', de:'de-DE', es:'es-ES' }[lang] || 'en-GB';
    var dt = document.querySelector('.hdr-c__date');
    if (dt) { try { var d0 = new Date(dt.getAttribute('datetime') || Date.now()); dt.textContent = new Intl.DateTimeFormat(dl, { weekday:'long', day:'numeric', month:'long', year:'numeric' }).format(d0); } catch (e) {} }
    di18n(lang);
    sweep(lang);
    phsweep(lang);
    phsweep(lang);
    phsweep(lang);
    phsweep(lang);
    phsweep(lang);
    phsweep(lang);
    phsweep(lang);
    (function () {
      var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
      while ((n = w.nextNode())) {
        var v = n.nodeValue || '', t = v.trim();
        if (t !== '\u060C' && t !== ',') continue;
        var nv = lang === 'ar' ? '\u060C ' : ', ';
        if (v !== nv) n.nodeValue = nv;
      }
    })();
    (function () {
      var ATTRS = ['data-label', 'aria-label', 'alt', 'placeholder', 'title'];
      var AO = window.__molsAttrOrig || (window.__molsAttrOrig = new WeakMap());
      var els = document.querySelectorAll('[data-label],[aria-label],[alt],[placeholder],[title]');
      for (var i = 0; i < els.length; i++) {
        var el = els[i], store = AO.get(el) || {};
        for (var a = 0; a < ATTRS.length; a++) {
          var name = ATTRS[a];
          if (!el.hasAttribute(name)) continue;
          var cur = el.getAttribute(name) || '';
          if (!(name in store)) { if (!/[\u0600-\u06FF]/.test(cur)) continue; store[name] = cur; }
          var base = store[name];
          if (lang === 'ar') { if (cur !== base) el.setAttribute(name, base); continue; }
          var v = tr(base.trim(), lang);
          /* no translation for this text: tr() hands the Arabic original back,
             so keep what the page already set instead of overwriting it */
          if (v && v !== base.trim() && v !== cur) el.setAttribute(name, v);
        }
        AO.set(el, store);
      }
    })();
    if (lang !== 'ar') {
      var dw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), dn;
      while ((dn = dw.nextNode())) {
        var dv = dn.nodeValue || '';
        if (!/[\u0660-\u0669\u06F0-\u06F9]/.test(dv)) continue;
        var nv = latn(dv);
        if (nv !== dv) dn.nodeValue = nv;
      }
    }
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
    sel.addEventListener('change', function () {
      set(sel.value);
      apply(sel.value);
      try { document.dispatchEvent(new CustomEvent('mols:lang', { detail: { lang: sel.value } })); } catch (e) {}
    });
    wrap.appendChild(sel);
    host.insertBefore(wrap, host.firstChild);
  }

  var EXTRA4 = {
    "kd_nums_t": {"ar":"أرقام","en":"Numbers","fr":"Chiffres","de":"Zahlen","es":"Números"},
    "kd_sesame_friends": {"ar":"أصدقاء سمسم","en":"Sesame friends","fr":"Les amis de Sésame","de":"Sesam-Freunde","es":"Amigos de Sésamo"},
    "kd_games_t": {"ar":"ألعاب","en":"Games","fr":"Jeux","de":"Spiele","es":"Juegos"},
    "kd_quiet_t": {"ar":"ألعاب بصرية بدون صوت","en":"Silent visual games","fr":"Jeux visuels sans son","de":"Visuelle Spiele ohne Ton","es":"Juegos visuales sin sonido"},
    "kd_quiet_s": {"ar":"ألعاب صامتة تناسب من يتوتر من الأصوات.","en":"Quiet games for children who find sound stressful.","fr":"Des jeux silencieux pour les enfants que le bruit stresse.","de":"Stille Spiele für Kinder, die Geräusche belasten.","es":"Juegos silenciosos para niños a los que molesta el sonido."},
    "kd_sensory_t": {"ar":"أنشطة حسية وخطوات الهدوء","en":"Sensory activities and calm steps","fr":"Activités sensorielles et étapes de calme","de":"Sinnesaktivitäten und Ruheschritte","es":"Actividades sensoriales y pasos de calma"},
    "kd_kg_t": {"ar":"أوراق KG","en":"KG worksheets","fr":"Fiches de maternelle","de":"KG-Arbeitsblätter","es":"Fichas de KG"},
    "kd_kg_full": {"ar":"أوراق KG (التمهيدي)","en":"KG worksheets (pre-school)","fr":"Fiches de maternelle (préscolaire)","de":"KG-Arbeitsblätter (Vorschule)","es":"Fichas de KG (preescolar)"},
    "kd_name_t": {"ar":"أوراق اسم مدرستنا","en":"Our school name worksheets","fr":"Fiches du nom de notre école","de":"Arbeitsblätter zum Schulnamen","es":"Fichas del nombre de nuestra escuela"},
    "kd_letters_t": {"ar":"أوراق الحروف للطباعة","en":"Printable letter worksheets","fr":"Fiches de lettres à imprimer","de":"Buchstabenblätter zum Ausdrucken","es":"Fichas de letras para imprimir"},
    "kd_disney_s": {"ar":"أوراق تلوين وأنشطة من موقع ديزني الرسمي.","en":"Colouring pages and activities from the official Disney site.","fr":"Coloriages et activités du site officiel de Disney.","de":"Ausmalbilder und Aktivitäten von der offiziellen Disney-Seite.","es":"Dibujos y actividades del sitio oficial de Disney."},
    "kd_start_colour": {"ar":"ابدأ التلوين","en":"Start colouring","fr":"Commencer à colorier","de":"Mit dem Malen beginnen","es":"Empezar a colorear"},
    "kd_start_play": {"ar":"ابدأ اللعب","en":"Start playing","fr":"Commencer à jouer","de":"Spielen starten","es":"Empezar a jugar"},
    "kd_pick_letter": {"ar":"اختر الحرف وابدأ التلوين.","en":"Pick a letter and start colouring.","fr":"Choisissez une lettre et coloriez.","de":"Wähle einen Buchstaben und male.","es":"Elige una letra y colorea."},
    "in_choose_section": {"ar":"اختر القسم","en":"Choose a section","fr":"Choisissez une section","de":"Bereich wählen","es":"Elige una sección"},
    "kd_draw": {"ar":"ارسم وكمّل","en":"Draw and complete","fr":"Dessiner et compléter","de":"Zeichnen und ergänzen","es":"Dibuja y completa"},
    "kd_name_t2": {"ar":"اسم مدرستنا","en":"Our school name","fr":"Le nom de notre école","de":"Unser Schulname","es":"El nombre de nuestra escuela"},
    "kd_print_sheet": {"ar":"اطبع الورقة","en":"Print the sheet","fr":"Imprimer la fiche","de":"Blatt drucken","es":"Imprimir la ficha"},
    "kd_print_abc": {"ar":"اطبع ورقة ABC","en":"Print the ABC sheet","fr":"Imprimer la fiche ABC","de":"ABC-Blatt drucken","es":"Imprimir la ficha ABC"},
    "kd_print_nums": {"ar":"اطبع ورقة الأرقام (١–٢٠)","en":"Print the numbers sheet (1-20)","fr":"Imprimer la fiche des nombres (1-20)","de":"Zahlenblatt drucken (1-20)","es":"Imprimir la ficha de números (1-20)"},
    "kd_print_word": {"ar":"اطبع ورقة كوّن كلمة","en":"Print the build-a-word sheet","fr":"Imprimer la fiche compose un mot","de":"Wörterbau-Blatt drucken","es":"Imprimir la ficha de formar palabras"},
    "kd_open_games": {"ar":"افتح الألعاب","en":"Open the games","fr":"Ouvrir les jeux","de":"Spiele öffnen","es":"Abrir los juegos"},
    "kd_open_acts": {"ar":"افتح الأنشطة","en":"Open the activities","fr":"Ouvrir les activités","de":"Aktivitäten öffnen","es":"Abrir las actividades"},
    "kd_open_cards": {"ar":"افتح البطاقات","en":"Open the cards","fr":"Ouvrir les cartes","de":"Karten öffnen","es":"Abrir las tarjetas"},
    "kd_open_sched": {"ar":"افتح الجدول","en":"Open the schedule","fr":"Ouvrir le planning","de":"Plan öffnen","es":"Abrir el horario"},
    "kd_open_guide": {"ar":"افتح الدليل","en":"Open the guide","fr":"Ouvrir le guide","de":"Leitfaden öffnen","es":"Abrir la guía"},
    "kd_open_official": {"ar":"افتح الصفحة الرسمية","en":"Open the official page","fr":"Ouvrir la page officielle","de":"Offizielle Seite öffnen","es":"Abrir la página oficial"},
    "kd_open_stories": {"ar":"افتح القصص","en":"Open the stories","fr":"Ouvrir les histoires","de":"Geschichten öffnen","es":"Abrir las historias"},
    "kd_open_board": {"ar":"افتح اللوحة","en":"Open the board","fr":"Ouvrir le tableau","de":"Tafel öffnen","es":"Abrir el tablero"},
    "kd_open_inclusion": {"ar":"افتح قسم الدمج","en":"Open the inclusion section","fr":"Ouvrir la section inclusion","de":"Inklusionsbereich öffnen","es":"Abrir la sección de inclusión"},
    "kd_open_all_games": {"ar":"افتح كل الألعاب","en":"Open all games","fr":"Ouvrir tous les jeux","de":"Alle Spiele öffnen","es":"Abrir todos los juegos"},
    "kd_memory_s": {"ar":"اقلب البطاقات ودوّر على الحرفين المتشابهين.","en":"Flip the cards and find the matching pairs.","fr":"Retournez les cartes et trouvez les paires.","de":"Drehe die Karten um und finde die Paare.","es":"Voltea las tarjetas y encuentra las parejas."},
    "kd_all6": {"ar":"الأقسام الستة كاملة","en":"All six sections","fr":"Les six sections","de":"Alle sechs Bereiche","es":"Las seis secciones"},
    "kd_visual": {"ar":"الألعاب البصرية","en":"Visual games","fr":"Jeux visuels","de":"Visuelle Spiele","es":"Juegos visuales"},
    "kd_play_note": {"ar":"الألعاب والتلوين يشتغلوا في الصفحة نفسها على الموبايل والكمبيوتر، بدون تسجيل وبدون تطبيق.","en":"Games and colouring run inside the page on phone and computer, with no sign-up and no app.","fr":"Les jeux et le coloriage fonctionnent dans la page, sur téléphone et ordinateur, sans inscription ni application.","de":"Spiele und Ausmalen laufen direkt auf der Seite, auf Handy und Computer, ohne Anmeldung und ohne App.","es":"Los juegos y el coloreado funcionan dentro de la página, en móvil y ordenador, sin registro ni app."},
    "kd_sched_t": {"ar":"الجدول اليومي البصري","en":"Daily visual schedule","fr":"Planning visuel du jour","de":"Täglicher Bildplan","es":"Horario visual del día"},
    "st_intro": {"ar":"الحروف مرتبة من الأسهل للأصعب حسب عدد المناطق. تقدر تدخل أي مرحلة.","en":"Letters are ordered from easiest to hardest by number of regions. You can start at any stage.","fr":"Les lettres vont de la plus facile à la plus difficile selon le nombre de zones. Vous pouvez entrer à toute étape.","de":"Die Buchstaben sind nach Anzahl der Flächen von leicht bis schwer geordnet. Du kannst jede Stufe wählen.","es":"Las letras van de la más fácil a la más difícil según el número de zonas. Puedes entrar en cualquier etapa."},
    "kd_links_note": {"ar":"الروابط تفتح الموقع الرسمي لصاحب الشخصية. الصور تبقى على موقعه ولا نحفظها هنا.","en":"The links open the official site of the character owner. The images stay on that site and are not stored here.","fr":"Les liens ouvrent le site officiel du personnage. Les images restent sur ce site et ne sont pas stockées ici.","de":"Die Links öffnen die offizielle Seite des Rechteinhabers. Die Bilder bleiben dort und werden hier nicht gespeichert.","es":"Los enlaces abren el sitio oficial del personaje. Las imágenes se quedan en ese sitio y no se guardan aquí."},
    "kd_pecs_s": {"ar":"الطفل يضغط «أريد» + الشيء، وتعرض الشاشة الطلب.","en":"The child taps the want button and the item, and the screen shows the request.","fr":"L enfant touche le bouton je veux et l’objet, et l’écran affiche la demande.","de":"Das Kind tippt auf Ich möchte und den Gegenstand, und der Bildschirm zeigt die Bitte.","es":"El niño toca el botón quiero y el objeto, y la pantalla muestra la petición."},
    "kd_play_now": {"ar":"العب الآن","en":"Play now","fr":"Jouer maintenant","de":"Jetzt spielen","es":"Jugar ahora"},
    "kd_play_colour": {"ar":"العب ولوّن","en":"Play and colour","fr":"Jouer et colorier","de":"Spielen und malen","es":"Jugar y colorear"},
    "kd_play_colour_site": {"ar":"العب ولوّن على الموقع","en":"Play and colour on the site","fr":"Jouer et colorier sur le site","de":"Auf der Seite spielen und malen","es":"Jugar y colorear en el sitio"},
    "in_stories_t": {"ar":"القصص الاجتماعية","en":"Social stories","fr":"Histoires sociales","de":"Soziale Geschichten","es":"Historias sociales"},
    "kd_first_letter_s": {"ar":"المس الحرف اللي الكلمة الإنجليزية بتبدأ بيه. النشاط شغال باللمس على الموبايل وبدون إنترنت.","en":"Tap the letter the English word starts with. The activity works by touch on a phone, with no internet.","fr":"Touchez la lettre par laquelle le mot anglais commence. L activité fonctionne au toucher sur téléphone, sans internet.","de":"Tippe den Buchstaben an, mit dem das englische Wort beginnt. Die Übung funktioniert per Touch am Handy, ohne Internet.","es":"Toca la letra con la que empieza la palabra inglesa. La actividad funciona al tacto en el móvil, sin internet."},
    "kd_match_s": {"ar":"المس الحرف ثم الصورة اللي تبدأ بيه.","en":"Tap the letter, then the picture that starts with it.","fr":"Touchez la lettre, puis l’image qui commence par elle.","de":"Tippe den Buchstaben an, dann das Bild, das damit beginnt.","es":"Toca la letra y luego la imagen que empieza con ella."},
    "kd_word_s": {"ar":"المس الحروف بالترتيب لتكوين الكلمة. الحرف الغلط بيتهزّ وترجع تختار تاني.","en":"Tap the letters in order to build the word. A wrong letter shakes and you choose again.","fr":"Touchez les lettres dans l’ordre pour former le mot. Une mauvaise lettre tremble et vous recommencez.","de":"Tippe die Buchstaben der Reihe nach an. Ein falscher Buchstabe wackelt und du wählst neu.","es":"Toca las letras en orden para formar la palabra. Una letra equivocada se mueve y vuelves a elegir."},
    "kd_sentence_s": {"ar":"المس الكلمات بالترتيب لتكوين جملة كاملة، وبعدها تسمعها لو الجهاز فيه صوت عربي.","en":"Tap the words in order to build a full sentence, then hear it if the device has an Arabic voice.","fr":"Touchez les mots dans l’ordre pour former une phrase, puis écoutez-la si l’appareil a une voix arabe.","de":"Tippe die Wörter der Reihe nach an, um einen Satz zu bilden, und höre ihn, wenn das Gerät eine arabische Stimme hat.","es":"Toca las palabras en orden para formar una frase y luego escúchala si el dispositivo tiene voz árabe."},
    "kd_games_note": {"ar":"المس اللعبة وابدأ. ثلاثة مستويات في كل لعبة، وبدون إنترنت بعد ما الصفحة تفتح.","en":"Tap a game and start. Three levels per game, and no internet once the page is open.","fr":"Touchez un jeu et commencez. Trois niveaux par jeu, sans internet une fois la page ouverte.","de":"Tippe ein Spiel an und starte. Drei Stufen pro Spiel, ohne Internet, sobald die Seite offen ist.","es":"Toca un juego y empieza. Tres niveles por juego, sin internet una vez abierta la página."},
    "in_pecs_t": {"ar":"بطاقات التواصل بالصور","en":"Picture communication cards","fr":"Cartes de communication par images","de":"Bild-Kommunikationskarten","es":"Tarjetas de comunicación con imágenes"},
    "kd_pecs_t": {"ar":"بطاقات التواصل بالصور (PECS)","en":"Picture communication cards (PECS)","fr":"Cartes de communication par images (PECS)","de":"Bildkarten zur Kommunikation (PECS)","es":"Tarjetas de comunicación con imágenes (PECS)"},
    "kd_print_note": {"ar":"تحب تطبع؟ أوراق العمل جاهزة على A4.","en":"Prefer paper? The worksheets are ready for A4.","fr":"Vous préférez le papier ? Les fiches sont prêtes en A4.","de":"Lieber Papier? Die Arbeitsblätter sind für A4 fertig.","es":"¿Prefieres papel? Las fichas están listas en A4."},
    "kd_sched_s": {"ar":"ترتيب اليوم بالصور، يتعدّل حسب كل طفل.","en":"The day in pictures, adjustable for each child.","fr":"La journée en images, adaptable à chaque enfant.","de":"Der Tag in Bildern, für jedes Kind anpassbar.","es":"El día en imágenes, ajustable para cada niño."},
    "kd_colour": {"ar":"تلوين","en":"Colouring","fr":"Coloriage","de":"Ausmalen","es":"Colorear"},
    "kd_colour_letters": {"ar":"تلوين الحروف العربية","en":"Colouring the Arabic letters","fr":"Coloriage des lettres arabes","de":"Arabische Buchstaben ausmalen","es":"Colorear las letras árabes"},
    "kd_colour_games": {"ar":"تلوين وألعاب","en":"Colouring and games","fr":"Coloriage et jeux","de":"Ausmalen und Spiele","es":"Colorear y juegos"},
    "in_exercises_s": {"ar":"تمارين مطابقة وتصنيف وتسلسل وعدّ","en":"Matching, sorting, sequencing and counting exercises","fr":"Exercices d’association, de tri, de séquence et de comptage","de":"Übungen zu Zuordnung, Sortieren, Reihenfolge und Zählen","es":"Ejercicios de asociación, clasificación, secuencia y conteo"},
    "in_tools_s": {"ar":"تواصل بصري وبطاقات وألعاب صامتة","en":"Visual communication, cards and quiet games","fr":"Communication visuelle, cartes et jeux silencieux","de":"Visuelle Kommunikation, Karten und stille Spiele","es":"Comunicación visual, tarjetas y juegos silenciosos"},
    "ft_contact": {"ar":"تواصل مع أمين المكتبة","en":"Contact the librarian","fr":"Contacter le bibliothécaire","de":"Bibliothekar kontaktieren","es":"Contactar con el bibliotecario"},
    "kd_letter_pic": {"ar":"توصيل الحرف بصورته","en":"Match the letter to its picture","fr":"Associer la lettre à son image","de":"Buchstabe und Bild zuordnen","es":"Unir la letra con su imagen"},
    "in_calm_s": {"ar":"جدول بصري وقصص اجتماعية وركن هدوء","en":"Visual schedule, social stories and a calm corner","fr":"Planning visuel, histoires sociales et coin calme","de":"Bildplan, soziale Geschichten und Ruheecke","es":"Horario visual, historias sociales y rincón de calma"},
    "kd_arabic_letters": {"ar":"حروف عربي","en":"Arabic letters","fr":"Lettres arabes","de":"Arabische Buchstaben","es":"Letras árabes"},
    "in_calm_steps": {"ar":"خطوات الهدوء","en":"Calm steps","fr":"Étapes de calme","de":"Ruheschritte","es":"Pasos de calma"},
    "kd_calm_s": {"ar":"خطوات بسيطة للتهدئة، وتنبيه للي بيحتاج متخصص.","en":"Simple steps to calm down, and a note for anyone who needs a specialist.","fr":"Des étapes simples pour se calmer, et un rappel pour ceux qui ont besoin d’un spécialiste.","de":"Einfache Schritte zur Ruhe und ein Hinweis für alle, die Fachhilfe brauchen.","es":"Pasos sencillos para calmarse y un aviso para quien necesite un especialista."},
    "kd_guide_t": {"ar":"دليل غرفة المصادر: كيف تستخدم كل أداة","en":"Resource room guide: how to use each tool","fr":"Guide de la salle de ressources : comment utiliser chaque outil","de":"Leitfaden Ressourcenraum: wie jedes Werkzeug genutzt wird","es":"Guía de la sala de recursos: cómo usar cada herramienta"},
    "in_nav_t": {"ar":"دمج وأصحاب الهمم","en":"Inclusion and special needs","fr":"Inclusion et besoins spécifiques","de":"Inklusion und besondere Bedürfnisse","es":"Inclusión y necesidades especiales"},
    "kd_disney_t": {"ar":"ديزني: أوراق تلوين وأنشطة","en":"Disney: colouring pages and activities","fr":"Disney : coloriages et activités","de":"Disney: Ausmalbilder und Aktivitäten","es":"Disney: dibujos y actividades"},
    "kd_our_art": {"ar":"رسوماتنا","en":"Our drawings","fr":"Nos dessins","de":"Unsere Zeichnungen","es":"Nuestros dibujos"},
    "kd_kids_corner": {"ar":"ركن الأطفال والأنشطة","en":"Kids corner and activities","fr":"Coin des enfants et activités","de":"Kinderecke und Aktivitäten","es":"Rincón infantil y actividades"},
    "in_six_games": {"ar":"ست ألعاب بلا صوت","en":"Six games without sound","fr":"Six jeux sans son","de":"Sechs Spiele ohne Ton","es":"Seis juegos sin sonido"},
    "kd_see_stages": {"ar":"شاهد المراحل الأربع","en":"See the four stages","fr":"Voir les quatre étapes","de":"Die vier Stufen ansehen","es":"Ver las cuatro etapas"},
    "kd_characters": {"ar":"شخصيات","en":"Characters","fr":"Personnages","de":"Figuren","es":"Personajes"},
    "kd_characters_s": {"ar":"شخصيات من المصدر الرسمي","en":"Characters from the official source","fr":"Personnages de la source officielle","de":"Figuren aus offizieller Quelle","es":"Personajes de la fuente oficial"},
    "in_steps4": {"ar":"شريط من أربع خطوات","en":"A strip of four steps","fr":"Une bande de quatre étapes","de":"Ein Streifen mit vier Schritten","es":"Una tira de cuatro pasos"},
    "kd_sesame_s": {"ar":"صفحات أنشطة وتلوين من «شارع سمسم» للأطفال.","en":"Activity and colouring pages from Sesame Street for children.","fr":"Pages d’activités et de coloriage de Sesame Street pour les enfants.","de":"Aktivitäts- und Ausmalseiten von Sesamstraße für Kinder.","es":"Páginas de actividades y dibujos de Barrio Sésamo para niños."},
    "kd_sesame_colour_s": {"ar":"صفحة تلوين فيها شخصيات سمسم معًا.","en":"A colouring page with the Sesame characters together.","fr":"Un coloriage avec les personnages de Sesame réunis.","de":"Eine Ausmalseite mit den Sesam-Figuren zusammen.","es":"Una lámina para colorear con los personajes de Sésamo juntos."},
    "kd_inclusion_list": {"ar":"ضعاف السمع، التوحّد، فرط الحركة، صعوبات التعلّم، إعاقات حركية، ضعف بصري.","en":"Hearing loss, autism, ADHD, learning difficulties, physical disabilities, low vision.","fr":"Déficience auditive, autisme, TDAH, difficultés d’apprentissage, handicaps moteurs, basse vision.","de":"Hörschwäche, Autismus, ADHS, Lernschwierigkeiten, körperliche Behinderungen, Sehschwäche.","es":"Hipoacusia, autismo, TDAH, dificultades de aprendizaje, discapacidad motora, baja visión."},
    "kd_world_t": {"ar":"عالم الطفل","en":"The child world","fr":"Le monde de l’enfant","de":"Die Welt des Kindes","es":"El mundo del niño"},
    "kd_sesame_t": {"ar":"عالم سمسم: صفحات الأنشطة","en":"Sesame Street: activity pages","fr":"Sesame Street : pages d’activités","de":"Sesamstraße: Aktivitätsseiten","es":"Barrio Sésamo: páginas de actividades"},
    "kd_count_t": {"ar":"عدّ واختر الرقم","en":"Count and pick the number","fr":"Compte et choisis le nombre","de":"Zähle und wähle die Zahl","es":"Cuenta y elige el número"},
    "kd_birdnest_t": {"ar":"عش الطائر الكبير","en":"Big Bird nest","fr":"Le nid de Big Bird","de":"Big Birds Nest","es":"El nido de Big Bird"},
    "kd_strategy_s": {"ar":"على استراتيجية «الميل إلى الكتاب» (Print Motivation)، أول مهارات الاستعداد القرائي الست في برنامج Every Child Ready to Read.","en":"Based on the Print Motivation strategy, the first of the six early-reading skills in Every Child Ready to Read.","fr":"Fondé sur la stratégie Print Motivation, la première des six compétences de prélecture du programme Every Child Ready to Read.","de":"Nach der Strategie Print Motivation, der ersten der sechs Vorlese-Fähigkeiten aus Every Child Ready to Read.","es":"Basado en la estrategia motivación por la letra impresa, la primera de las seis destrezas de prelectura de Every Child Ready to Read."},
    "ft_about_lib": {"ar":"عن المكتبة","en":"About the library","fr":"À propos de la bibliothèque","de":"Über die Bibliothek","es":"Sobre la biblioteca"},
    "kd_count_s": {"ar":"عُدّ الصور واختر الرقم الصح.","en":"Count the pictures and pick the right number.","fr":"Comptez les images et choisissez le bon nombre.","de":"Zähle die Bilder und wähle die richtige Zahl.","es":"Cuenta las imágenes y elige el número correcto."},
    "kd_count_s2": {"ar":"عُدّ الصور واختر الرقم الصح. الأرقام بالعربي (١ ٢ ٣).","en":"Count the pictures and pick the right number. Numbers in Arabic (١ ٢ ٣).","fr":"Comptez les images et choisissez le bon nombre. Chiffres en arabe (١ ٢ ٣).","de":"Zähle die Bilder und wähle die richtige Zahl. Zahlen auf Arabisch (١ ٢ ٣).","es":"Cuenta las imágenes y elige el número correcto. Números en árabe (١ ٢ ٣)."},
    "kd_kg_games_s": {"ar":"قراءة ووعي صوتي وعدّ وذاكرة ومتاهة، مع أربع أدوات دمج.","en":"Reading, phonics, counting, memory and a maze, with four inclusion tools.","fr":"Lecture, sons, comptage, mémoire et labyrinthe, avec quatre outils d’inclusion.","de":"Lesen, Laute, Zählen, Gedächtnis und ein Labyrinth, mit vier Inklusionswerkzeugen.","es":"Lectura, sonidos, conteo, memoria y un laberinto, con cuatro herramientas de inclusión."},
    "kd_stories_t": {"ar":"قصص اجتماعية مصوّرة","en":"Illustrated social stories","fr":"Histoires sociales illustrées","de":"Illustrierte soziale Geschichten","es":"Historias sociales ilustradas"},
    "kd_stories_s": {"ar":"قصص قصيرة تتوقّع الموقف وتشرحه قبل ما يحصل.","en":"Short stories that preview and explain a situation before it happens.","fr":"Des histoires courtes qui présentent et expliquent une situation avant qu’elle n’arrive.","de":"Kurze Geschichten, die eine Situation vorher zeigen und erklären.","es":"Historias cortas que anticipan y explican una situación antes de que ocurra."},
    "kd_all_sheets": {"ar":"كل أوراق العمل","en":"All worksheets","fr":"Toutes les fiches","de":"Alle Arbeitsblätter","es":"Todas las fichas"},
    "kd_tools_note": {"ar":"كل الأدوات دي تشتغل على الموقع باللمس، والنسخة الورقية موجودة كزيادة لو حبيت تطبع.","en":"All these tools work on the site by touch, and the paper version is there as an extra if you want to print.","fr":"Tous ces outils fonctionnent sur le site au toucher, et la version papier est là en plus si vous voulez imprimer.","de":"Alle diese Werkzeuge laufen auf der Seite per Touch, und die Papierfassung gibt es zusätzlich zum Ausdrucken.","es":"Todas estas herramientas funcionan en el sitio al tacto, y la versión en papel está como extra si quieres imprimir."},
    "kd_all_games16": {"ar":"كل الألعاب: ٢٨ لعبة","en":"All games: 28 games","fr":"Tous les jeux : 28 jeux","de":"Alle Spiele: 28 Spiele","es":"Todos los juegos: 28 juegos"},
    "kd_acts_note": {"ar":"كل الأنشطة تعمل على الموقع. الورق موجود كزيادة لو حبيت تطبع.","en":"All activities work on the site. Paper is an extra if you want to print.","fr":"Toutes les activités fonctionnent sur le site. Le papier est un extra si vous voulez imprimer.","de":"Alle Aktivitäten laufen auf der Seite. Papier gibt es zusätzlich zum Ausdrucken.","es":"Todas las actividades funcionan en el sitio. El papel es un extra si quieres imprimir."},
    "kd_make_sentence": {"ar":"كوّن جملة","en":"Build a sentence","fr":"Compose une phrase","de":"Satz bilden","es":"Forma una frase"},
    "in_sentence_pics": {"ar":"كوّن جملة بالصور","en":"Build a sentence with pictures","fr":"Compose une phrase avec des images","de":"Satz mit Bildern bilden","es":"Forma una frase con imágenes"},
    "kd_make_word": {"ar":"كوّن كلمة","en":"Build a word","fr":"Compose un mot","de":"Wort bilden","es":"Forma una palabra"},
    "kd_memory_t": {"ar":"لعبة الذاكرة","en":"Memory game","fr":"Jeu de mémoire","de":"Memory-Spiel","es":"Juego de memoria"},
    "in_for_teacher": {"ar":"للمعلم والأم","en":"For teachers and parents","fr":"Pour l’enseignant et les parents","de":"Für Lehrkräfte und Eltern","es":"Para docentes y familias"},
    "kd_guide_s": {"ar":"لمين كل أداة وإزاي تبدأ بخطوة واحدة، ومتى تحتاج متخصصًا.","en":"Who each tool is for, how to start in one step, and when a specialist is needed.","fr":"À qui sert chaque outil, comment commencer en une étape, et quand un spécialiste est nécessaire.","de":"Für wen jedes Werkzeug ist, wie man in einem Schritt beginnt und wann Fachhilfe nötig ist.","es":"Para quién es cada herramienta, cómo empezar en un paso y cuándo hace falta un especialista."},
    "in_board_t": {"ar":"لوحة التواصل على الشاشة","en":"The communication board on screen","fr":"Le tableau de communication à l’écran","de":"Die Kommunikationstafel am Bildschirm","es":"El tablero de comunicación en pantalla"},
    "kd_colour_letters2": {"ar":"لوّن الحروف","en":"Colour the letters","fr":"Coloriez les lettres","de":"Buchstaben ausmalen","es":"Colorea las letras"},
    "kd_birdnest_s": {"ar":"لوّن عش «بيج بيرد» بألوانك.","en":"Colour Big Bird nest in your own colours.","fr":"Coloriez le nid de Big Bird avec vos couleurs.","de":"Male Big Birds Nest in deinen Farben.","es":"Colorea el nido de Big Bird con tus colores."},
    "in_audit_t": {"ar":"ما فحصناه وما لم نفحصه","en":"What we checked and what we did not","fr":"Ce que nous avons vérifié et ce que non","de":"Was wir geprüft haben und was nicht","es":"Lo que comprobamos y lo que no"},
    "in_a11y_t": {"ar":"مراجعة الإتاحة","en":"Accessibility review","fr":"Revue d’accessibilité","de":"Barrierefreiheit prüfen","es":"Revisión de accesibilidad"},
    "st_t": {"ar":"مراحل تلوين الحروف","en":"Letter colouring stages","fr":"Étapes de coloriage des lettres","de":"Malstufen der Buchstaben","es":"Etapas de coloreado de letras"},
    "st_stage1": {"ar":"مرحلة 1","en":"Stage 1","fr":"Étape 1","de":"Stufe 1","es":"Etapa 1"},
    "st_stage2": {"ar":"مرحلة 2","en":"Stage 2","fr":"Étape 2","de":"Stufe 2","es":"Etapa 2"},
    "st_stage3": {"ar":"مرحلة 3","en":"Stage 3","fr":"Étape 3","de":"Stufe 3","es":"Etapa 3"},
    "st_stage4": {"ar":"مرحلة 4","en":"Stage 4","fr":"Étape 4","de":"Stufe 4","es":"Etapa 4"},
    "kd_prep_s": {"ar":"مسار تمهيدي قبل القراءة: نربط الطفل بالمكتبة من أول سنة، فيعرفها ويحبها قبل ما يتعلم يقرأ.","en":"A pre-reading track: we connect the child to the library in the first year, so they know it and love it before learning to read.","fr":"Un parcours de prélecture : nous relions l’enfant à la bibliothèque dès la première année, pour qu’il la connaisse et l’aime avant d’apprendre à lire.","de":"Ein Vorlese-Weg: Wir verbinden das Kind im ersten Jahr mit der Bibliothek, damit es sie kennt und liebt, bevor es lesen lernt.","es":"Un camino de prelectura: conectamos al niño con la biblioteca desde el primer año, para que la conozca y la quiera antes de aprender a leer."},
    "tagline2": {"ar":"معًا .. نبني بالمعرفة","en":"Together we build with knowledge","fr":"Ensemble nous bâtissons par le savoir","de":"Gemeinsam bauen wir mit Wissen","es":"Juntos construimos con conocimiento"},
    "kd_act12": {"ar":"نشاط تفاعلي · ١٢ كلمة","en":"Interactive activity · 12 words","fr":"Activité interactive · 12 mots","de":"Interaktive Übung · 12 Wörter","es":"Actividad interactiva · 12 palabras"},
    "kd_act10": {"ar":"نشاط تفاعلي · ١–١٠","en":"Interactive activity · 1-10","fr":"Activité interactive · 1-10","de":"Interaktive Übung · 1-10","es":"Actividad interactiva · 1-10"},
    "kd_act26": {"ar":"نشاط تفاعلي · ٢٦ حرفًا","en":"Interactive activity · 26 letters","fr":"Activité interactive · 26 lettres","de":"Interaktive Übung · 26 Buchstaben","es":"Actividad interactiva · 26 letras"},
    "kd_act5": {"ar":"نشاط تفاعلي · ٥ جمل","en":"Interactive activity · 5 sentences","fr":"Activité interactive · 5 phrases","de":"Interaktive Übung · 5 Sätze","es":"Actividad interactiva · 5 frases"},
    "kd_draw_s": {"ar":"نشاط رسم وتلوين خفيف للصغار.","en":"A light drawing and colouring activity for little ones.","fr":"Une activité légère de dessin et de coloriage pour les petits.","de":"Eine leichte Zeichen- und Malübung für die Kleinen.","es":"Una actividad ligera de dibujo y coloreado para los pequeños."},
    "kd_games_s": {"ar":"٢٨ لعبة تعليمية + ٤ أدوات دمج، و٦ ألعاب في قسم الدمج","en":"28 educational games plus 4 inclusion tools, and 6 games in the inclusion section.","fr":"28 jeux éducatifs, 4 outils d’inclusion et 6 jeux dans la section inclusion.","de":"28 Lernspiele plus 4 Inklusionswerkzeuge und 6 Spiele im Inklusionsbereich.","es":"28 juegos educativos más 4 herramientas de inclusión y 6 juegos en la sección de inclusión."},
    "kd_colour_s": {"ar":"٢٨ حرفًا في أربع مراحل من الأسهل للأصعب. تلوين بلمسة الإصبع أو الفرشاة، بدون إنترنت.","en":"28 letters in four stages from easiest to hardest. Colour by finger or brush, with no internet.","fr":"28 lettres en quatre étapes, de la plus facile à la plus difficile. Coloriez au doigt ou au pinceau, sans internet.","de":"28 Buchstaben in vier Stufen von leicht bis schwer. Mit Finger oder Pinsel malen, ohne Internet.","es":"28 letras en cuatro etapas de más fácil a más difícil. Colorea con el dedo o el pincel, sin internet."},
    "kd_28": {"ar":"٢٨ صفحة تلوين","en":"28 colouring pages","fr":"28 pages à colorier","de":"28 Ausmalseiten","es":"28 láminas para colorear"},
    "kd_28b": {"ar":"٢٨ صفحة تلوين جاهزة","en":"28 ready colouring pages","fr":"28 pages à colorier prêtes","de":"28 fertige Ausmalseiten","es":"28 láminas para colorear listas"},
    "kd_3sheets": {"ar":"٣ أوراق","en":"3 sheets","fr":"3 fiches","de":"3 Blätter","es":"3 fichas"},
    "kd_3sheets_s": {"ar":"٣ أوراق A4 للطباعة.","en":"3 A4 sheets to print.","fr":"3 fiches A4 à imprimer.","de":"3 A4-Blätter zum Ausdrucken.","es":"3 fichas A4 para imprimir."},
    "kd_56_s": {"ar":"٥٦ بطاقة تواصل جاهزة للطباعة، لكل موقف بطاقته.","en":"56 ready-to-print communication cards, one for each situation.","fr":"56 cartes de communication à imprimer, une par situation.","de":"56 druckfertige Kommunikationskarten, eine für jede Situation.","es":"56 tarjetas de comunicación listas para imprimir, una por situación."},
    "kd_8_s": {"ar":"٨ أوراق A4 للطباعة لمرحلة KG.","en":"8 A4 sheets to print for KG.","fr":"8 fiches A4 à imprimer pour la maternelle.","de":"8 A4-Blätter zum Ausdrucken für KG.","es":"8 fichas A4 para imprimir para KG."},
    "kd_8": {"ar":"٨ أوراق للطباعة","en":"8 sheets to print","fr":"8 fiches à imprimer","de":"8 Blätter zum Ausdrucken","es":"8 fichas para imprimir"},
    "ft_top": {"ar":"↑ العودة لأعلى الصفحة","en":"Back to top","fr":"Retour en haut","de":"Nach oben","es":"Volver arriba"},
    "ft_home_arrow": {"ar":"→ الرئيسية","en":"Home","fr":"Accueil","de":"Startseite","es":"Inicio"},
    "kd_back_kids": {"ar":"→ ركن الأطفال","en":"Kids corner","fr":"Coin des enfants","de":"Kinderecke","es":"Rincón infantil"},
    "in_intro": {"ar":"أدوات تعليم وتواصل لكل طالب، صُمّمت لتناسب احتياجات مختلفة، ولتُستخدم في الفصل وفي البيت.","en":"Teaching and communication tools for every student, made for different needs and for use in class and at home.","fr":"Des outils d’enseignement et de communication pour chaque élève, pensés pour des besoins différents, en classe et à la maison.","de":"Lehr- und Kommunikationswerkzeuge für jede Schülerin und jeden Schüler, für unterschiedliche Bedürfnisse, in Klasse und zu Hause.","es":"Herramientas de enseñanza y comunicación para cada estudiante, pensadas para necesidades distintas, en clase y en casa."},
    "in_teacher_t": {"ar":"أدوات للمعلم والأم","en":"Tools for teachers and parents","fr":"Outils pour l’enseignant et les parents","de":"Werkzeuge für Lehrkräfte und Eltern","es":"Herramientas para docentes y familias"},
    "in_shared_t": {"ar":"أدوات مشتركة","en":"Shared tools","fr":"Outils communs","de":"Gemeinsame Werkzeuge","es":"Herramientas comunes"},
    "in_a11y_s": {"ar":"أزرار كبيرة وتنقّل بلوحة المفاتيح ومفتاح واحد","en":"Large buttons, keyboard navigation and one-key control","fr":"Grands boutons, navigation au clavier et commande à une touche","de":"Große Tasten, Tastaturbedienung und Ein-Tasten-Steuerung","es":"Botones grandes, navegación por teclado y control de una tecla"},
    "in_motor": {"ar":"إعاقات حركية","en":"Physical disabilities","fr":"Handicaps moteurs","de":"Körperliche Behinderungen","es":"Discapacidad motora"},
    "in_intellectual": {"ar":"إعاقة ذهنية وصعوبات تعلّم","en":"Intellectual disability and learning difficulties","fr":"Déficience intellectuelle et difficultés d’apprentissage","de":"Geistige Behinderung und Lernschwierigkeiten","es":"Discapacidad intelectual y dificultades de aprendizaje"},
    "in_autism": {"ar":"التوحّد","en":"Autism","fr":"Autisme","de":"Autismus","es":"Autismo"},
    "in_sources_t": {"ar":"المصادر","en":"Sources","fr":"Sources","de":"Quellen","es":"Fuentes"},
    "in_quiet_s": {"ar":"بلا صوت، بلا وميض، بلا مؤقتات. كل الصور مرسومة محليًا.","en":"No sound, no flashing, no timers. All images are drawn locally.","fr":"Sans son, sans clignotement, sans minuteurs. Toutes les images sont dessinées localement.","de":"Kein Ton, kein Blinken, keine Timer. Alle Bilder sind lokal gezeichnet.","es":"Sin sonido, sin parpadeos, sin temporizadores. Todas las imágenes están dibujadas localmente."},
    "in_contrast": {"ar":"تباين عالٍ","en":"High contrast","fr":"Contraste élevé","de":"Hoher Kontrast","es":"Alto contraste"},
    "in_contrast_s": {"ar":"تباين عالٍ وخط كبير ونص بديل","en":"High contrast, large text and alt text","fr":"Contraste élevé, grand texte et texte alternatif","de":"Hoher Kontrast, große Schrift und Alternativtext","es":"Alto contraste, texto grande y texto alternativo"},
    "in_key1": {"ar":"تنقّل بمفتاح واحد","en":"One-key navigation","fr":"Navigation à une touche","de":"Navigation mit einer Taste","es":"Navegación con una tecla"},
    "in_guide_s": {"ar":"شرح الاستخدام والمصادر وحدودنا","en":"How to use it, the sources, and our limits","fr":"Mode d’emploi, sources et nos limites","de":"Bedienung, Quellen und unsere Grenzen","es":"Cómo usarlo, las fuentes y nuestros límites"},
    "in_adhd": {"ar":"فرط الحركة وتشتت الانتباه","en":"ADHD and attention difficulties","fr":"TDAH et troubles de l’attention","de":"ADHS und Aufmerksamkeitsschwierigkeiten","es":"TDAH y dificultades de atención"},
    "in_disclaimer": {"ar":"كل الصور مرسومة محليًا (SVG) والموقع بلا صوت وبلا وميض وبلا مؤقتات. المحتوى للمساندة التعليمية ولا يغني عن تقييم متخصص.","en":"All images are drawn locally (SVG) and the site has no sound, no flashing and no timers. The content supports teaching and does not replace an assessment by a specialist.","fr":"Toutes les images sont dessinées localement (SVG) et le site est sans son, sans clignotement et sans minuteurs. Le contenu accompagne l’enseignement et ne remplace pas l’évaluation d’un spécialiste.","de":"Alle Bilder sind lokal gezeichnet (SVG), die Seite hat keinen Ton, kein Blinken und keine Timer. Die Inhalte unterstützen den Unterricht und ersetzen keine fachliche Diagnose.","es":"Todas las imágenes están dibujadas localmente (SVG) y el sitio no tiene sonido, parpadeos ni temporizadores. El contenido apoya la enseñanza y no sustituye la valoración de un especialista."},
    "in_custom": {"ar":"يُخصَّص ويُطبع","en":"Made to fit and printed","fr":"Adapté et imprimé","de":"Angepasst und gedruckt","es":"Adaptado e impreso"},
    "in_aplus": {"ar":"أ +","en":"A +","fr":"A +","de":"A +","es":"A +"},
    "in_aminus": {"ar":"أ −","en":"A −","fr":"A −","de":"A −","es":"A −"},
    "gm_inclusion": {"ar":"أصحاب الهمم: أدوات مساعدة","en":"Special needs: helper tools","fr":"Besoins spécifiques : outils d’aide","de":"Besondere Bedürfnisse: Hilfswerkzeuge","es":"Necesidades especiales: herramientas de apoyo"},
    "gm_voice_note": {"ar":"الأصوات بتعتمد على صوت الجهاز العربي. بعض الأجهزة ممكن تعرض الكلمة بدل الصوت.","en":"The sounds use the device Arabic voice. On some devices you may see the word instead of hearing it.","fr":"Les sons utilisent la voix arabe de l’appareil. Sur certains appareils, le mot s’affiche au lieu d’être prononcé.","de":"Die Töne nutzen die arabische Stimme des Geräts. Bei manchen Geräten erscheint das Wort statt des Tons.","es":"Los sonidos usan la voz árabe del dispositivo. En algunos equipos verás la palabra en lugar de oírla."},
    "gm_levels_note": {"ar":"المستويات: المتوسط والصعب بيتفتحوا بعد ٣ جلسات في المستوى اللي قبله، أو المعلم يفتحهم من زر «المعلم» جوه أي لعبة.","en":"Levels: medium and hard open after 3 sessions in the level before, or the teacher opens them from the Teacher button inside any game.","fr":"Niveaux : moyen et difficile s’ouvrent après 3 séances au niveau précédent, ou l’enseignant les ouvre avec le bouton Enseignant dans chaque jeu.","de":"Stufen: Mittel und Schwer öffnen nach 3 Sitzungen in der Stufe davor, oder die Lehrkraft öffnet sie über die Schaltfläche Lehrer in jedem Spiel.","es":"Niveles: medio y difícil se abren tras 3 sesiones en el nivel anterior, o el docente los abre con el botón Docente dentro de cada juego."},
    "cv_sub": {"ar":"مكتبة المدرسة · منهج التربية المكتبية 2026/2027","en":"School library · Library skills curriculum 2026/2027","fr":"Bibliothèque scolaire · Programme d’éducation à la bibliothèque 2026/2027","de":"Schulbibliothek · Lehrplan Bibliothekskunde 2026/2027","es":"Biblioteca escolar · Plan de formación bibliotecaria 2026/2027"},
    "cv_all_grades": {"ar":"كل الصفوف","en":"All grades","fr":"Tous les niveaux","de":"Alle Klassen","es":"Todos los grados"},
    "st_h1": {"ar":"اختار مرحلة وابدأ التلوين","en":"Pick a stage and start colouring","fr":"Choisissez une étape et coloriez","de":"Wähle eine Stufe und male","es":"Elige una etapa y empieza a colorear"},
    "st_hard": {"ar":"تحدّي","en":"Challenge","fr":"Défi","de":"Herausforderung","es":"Reto"},
    "st_easy": {"ar":"سهل","en":"Easy","fr":"Facile","de":"Leicht","es":"Fácil"},
    "st_medium": {"ar":"متوسط","en":"Medium","fr":"Moyen","de":"Mittel","es":"Medio"},
    "ws_print": {"ar":"اطبع","en":"Print","fr":"Imprimer","de":"Drucken","es":"Imprimir"},
    "ws_name": {"ar":"الاسم:","en":"Name:","fr":"Nom :","de":"Name:","es":"Nombre:"},
    "ws_date": {"ar":"التاريخ:","en":"Date:","fr":"Date :","de":"Datum:","es":"Fecha:"},
    "ws_class": {"ar":"الصف:","en":"Class:","fr":"Classe :","de":"Klasse:","es":"Clase:"},
    "ws_print_note": {"ar":"الطباعة: مقاس A4 • اجعل «الهوامش» افتراضي وألغِ «الرأس والتذييل»","en":"Printing: A4 · keep margins at default and turn off headers and footers","fr":"Impression : A4 · gardez les marges par défaut et désactivez en-têtes et pieds de page","de":"Drucken: A4 · Ränder auf Standard lassen und Kopf- und Fußzeilen abschalten","es":"Impresión: A4 · deja los márgenes por defecto y quita encabezados y pies"},
    "ws_pdf": {"ar":"تحميل PDF","en":"Download PDF","fr":"Télécharger le PDF","de":"PDF herunterladen","es":"Descargar PDF"},
    "ab_basis_s": {"ar":"الأسس العلمية التي يقوم عليها الموقع.","en":"The evidence the site is built on.","fr":"Les fondements sur lesquels le site repose.","de":"Die Grundlagen, auf denen die Seite steht.","es":"Los fundamentos en los que se basa el sitio."},
    "ab_strategy": {"ar":"الاستراتيجية وراء الموقع","en":"The strategy behind the site","fr":"La stratégie derrière le site","de":"Die Strategie hinter der Seite","es":"La estrategia detrás del sitio"},
    "ab_discovery": {"ar":"الاستكشاف الذاتي","en":"Self-discovery","fr":"La découverte autonome","de":"Selbstentdeckung","es":"Descubrimiento propio"},
    "ab_reading_fun": {"ar":"القراءة للمتعة","en":"Reading for pleasure","fr":"Lire pour le plaisir","de":"Lesen aus Freude","es":"Leer por placer"},
    "ab_pisa": {"ar":"القراءة للمتعة كل يوم مرتبطة بنتائج أعلى في اختبارات PISA.","en":"Reading for pleasure every day is linked to higher PISA results.","fr":"Lire pour le plaisir chaque jour est lié à de meilleurs résultats PISA.","de":"Tägliches Lesen aus Freude hängt mit besseren PISA-Ergebnissen zusammen.","es":"Leer por placer cada día se relaciona con mejores resultados en PISA."},
    "ab_hours_t": {"ar":"مواعيد المكتبة","en":"Library hours","fr":"Horaires de la bibliothèque","de":"Öffnungszeiten der Bibliothek","es":"Horario de la biblioteca"},
    "ab_hours": {"ar":"أيام استقبال الحجوزات وتسليم الكتب: الاثنين والخميس","en":"Days for reservations and book pickup: Mondays and Thursdays","fr":"Jours de réservation et de remise des livres : les lundis et jeudis","de":"Tage für Reservierungen und Buchausgabe: montags und donnerstags","es":"Días de reservas y entrega de libros: lunes y jueves"},
    "ab_contest": {"ar":"المسابقة أداة تحفيز، لا استراتيجية.","en":"The contest is a motivator, not a strategy.","fr":"Le concours est un levier de motivation, pas une stratégie.","de":"Der Wettbewerb ist ein Antrieb, keine Strategie.","es":"El concurso es un incentivo, no una estrategia."},
    "ab_sources": {"ar":"المكتبة تقدّم مصادرها للطالب في أي وقت وبأي صيغة.","en":"The library gives students its sources at any time and in any format.","fr":"La bibliothèque offre ses ressources aux élèves à tout moment et sous toute forme.","de":"Die Bibliothek bietet ihre Quellen jederzeit und in jedem Format.","es":"La biblioteca ofrece sus fuentes al estudiante en cualquier momento y formato."},
    "ab_print_motivation": {"ar":"الميل إلى الكتاب","en":"Print motivation","fr":"Le goût du livre","de":"Freude am Buch","es":"Motivación por el libro"},
    "ab_equity": {"ar":"الوصول العادل","en":"Fair access","fr":"Un accès équitable","de":"Fairer Zugang","es":"Acceso equitativo"},
    "ab_kg": {"ar":"نبدأ من المتعة قبل القراءة، وهذه حصة الكيجي.","en":"We start with pleasure before reading, and this is the KG lesson.","fr":"Nous commençons par le plaisir avant la lecture, et c’est la séance de maternelle.","de":"Wir beginnen mit Freude vor dem Lesen, und das ist die KG-Stunde.","es":"Empezamos por el placer antes que la lectura, y esta es la clase de KG."},
    "cn_data_teachers": {"ar":"المحفوظ: الاسم والمادة فقط، ويُحذفان بعد إعلان النتيجة بأسبوع على الأكثر.","en":"Stored: name and subject only, deleted at most a week after the result is announced.","fr":"Conservé : le nom et la matière uniquement, supprimés au plus tard une semaine après l’annonce du résultat.","de":"Gespeichert: nur Name und Fach, gelöscht spätestens eine Woche nach Bekanntgabe des Ergebnisses.","es":"Guardado: solo el nombre y la materia, y se borran como máximo una semana después de anunciar el resultado."},
    "cn_note_teachers": {"ar":"الأسئلة في المادة التي تختارها، تختلف من مشارك لآخر وتتجدد كل أسبوع. لا توجد كتب تكتبها.","en":"The questions are in the subject you choose, they differ from one participant to another and are renewed every week. There are no books to type.","fr":"Les questions portent sur la matière que vous choisissez, elles diffèrent d’un participant à l’autre et changent chaque semaine. Aucun livre à saisir.","de":"Die Fragen betreffen das gewählte Fach, sie unterscheiden sich von Teilnehmer zu Teilnehmer und werden jede Woche erneuert. Es sind keine Bücher einzugeben.","es":"Las preguntas son de la materia que elijas, cambian de un participante a otro y se renuevan cada semana. No hay libros que escribir."},
    "cn_note_teachers_short": {"ar":"الأسئلة في المادة التي تختارها، تختلف من مشارك لآخر وتتجدد كل أسبوع.","en":"The questions are in the subject you choose, they differ from one participant to another and are renewed every week.","fr":"Les questions portent sur la matière que vous choisissez, elles diffèrent d’un participant à l’autre et changent chaque semaine.","de":"Die Fragen betreffen das gewählte Fach, sie unterscheiden sich von Teilnehmer zu Teilnehmer und werden jede Woche erneuert.","es":"Las preguntas son de la materia que elijas, cambian de un participante a otro y se renuevan cada semana."},
    "cn_src_prefix": {"ar":"المصدر: مقالة ويكيبيديا («","en":"Source: Wikipedia article (","fr":"Source : article Wikipédia (","de":"Quelle: Wikipedia-Artikel (","es":"Fuente: artículo de Wikipedia ("},
    "cn_data_students": {"ar":"المحفوظ: اسم الطالب وفصله فقط، ويُحذفان بعد إعلان النتيجة بأسبوع على الأكثر.","en":"Stored: the student name and class only, deleted at most a week after the result is announced.","fr":"Conservé : le nom de l’élève et sa classe uniquement, supprimés au plus tard une semaine après l’annonce du résultat.","de":"Gespeichert: nur Name und Klasse der Schülerin oder des Schülers, gelöscht spätestens eine Woche nach Bekanntgabe des Ergebnisses.","es":"Guardado: solo el nombre del estudiante y su clase, y se borran como máximo una semana después de anunciar el resultado."},
    "cn_err_name": {"ar":"اكتب اسمك كاملًا.","en":"Write your full name.","fr":"Écrivez votre nom complet.","de":"Schreibe deinen vollständigen Namen.","es":"Escribe tu nombre completo."},
    "cn_err_subject": {"ar":"اختر المادة.","en":"Choose the subject.","fr":"Choisissez la matière.","de":"Wähle das Fach.","es":"Elige la materia."},
    "cn_err_class": {"ar":"اختر الصف والفصل.","en":"Choose the grade and the class.","fr":"Choisissez le niveau et la classe.","de":"Wähle Klasse und Gruppe.","es":"Elige el grado y la clase."},
    "cn_err_book": {"ar":"اكتب اسم كتاب واحد على الأقل.","en":"Write at least one book title.","fr":"Écrivez au moins un titre de livre.","de":"Gib mindestens einen Buchtitel ein.","es":"Escribe al menos un título de libro."},
    "cn_working": {"ar":"جارٍ تجهيز الأسئلة… قد يستغرق دقيقة","en":"Preparing the questions… this can take a minute","fr":"Préparation des questions… cela peut prendre une minute","de":"Fragen werden vorbereitet… das kann eine Minute dauern","es":"Preparando las preguntas… puede tardar un minuto"},
    "cn_already": {"ar":"سجّلنا مشاركتك هذا الأسبوع بالفعل. تعود فرصتك السبت القادم.","en":"We already have your entry this week. Your next chance is Saturday.","fr":"Nous avons déjà votre participation cette semaine. Votre prochance chance est samedi.","de":"Wir haben deinen Beitrag diese Woche schon. Deine nächste Chance ist Samstag.","es":"Ya tenemos tu participación esta semana. Tu próxima oportunidad es el sábado."},
    "cn_offline": {"ar":"لا يوجد اتصال بالإنترنت. جرّب مرة أخرى.","en":"No internet connection. Try again.","fr":"Pas de connexion internet. Réessayez.","de":"Keine Internetverbindung. Versuche es erneut.","es":"Sin conexión a internet. Inténtalo otra vez."},
    "cn_marking": {"ar":"جارٍ التصحيح…","en":"Marking…","fr":"Correction…","de":"Wird korrigiert…","es":"Corrigiendo…"},
    "cn_expired": {"ar":"انتهت مهلة الاختبار (ساعة واحدة)، وسُجّلت مشاركتك لهذا الأسبوع فلا يمكن إعادة الاختبار قبل السبت القادم. تواصل مع أمين المكتبة إن احتجت مساعدة.","en":"The quiz time is over (one hour) and your entry this week is recorded, so the quiz cannot be retaken before next Saturday. Contact the librarian if you need help.","fr":"Le temps du test est écoulé (une heure) et votre participation est enregistrée, le test ne peut pas être refait avant samedi prochain. Contactez le bibliothécaire si besoin.","de":"Die Quizzeit ist vorbei (eine Stunde) und dein Beitrag ist gespeichert; das Quiz kann vor dem nächsten Samstag nicht wiederholt werden. Melde dich bei Bedarf bei der Bibliothek.","es":"El tiempo del test ha terminado (una hora) y tu participación está registrada, así que no se puede repetir antes del próximo sábado. Contacta con el bibliotecario si necesitas ayuda."},
    "cn_gradefail": {"ar":"تعذّر التصحيح. حاول مرة أخرى.","en":"Marking failed. Try again.","fr":"La correction a échoué. Réessayez.","de":"Korrektur fehlgeschlagen. Versuche es erneut.","es":"No se pudo corregir. Inténtalo otra vez."},
    "cn_submit": {"ar":"تسليم الإجابات","en":"Submit answers","fr":"Envoyer les réponses","de":"Antworten abgeben","es":"Enviar respuestas"},
    "cn_offline2": {"ar":"لا يوجد اتصال. حاول مرة أخرى.","en":"No connection. Try again.","fr":"Pas de connexion. Réessayez.","de":"Keine Verbindung. Versuche es erneut.","es":"Sin conexión. Inténtalo otra vez."},
    "cn_all": {"ar":"الكل","en":"All","fr":"Tout","de":"Alle","es":"Todo"},
    "cn_reserve_book": {"ar":"احجز هذا الكتاب","en":"Reserve this book","fr":"Réserver ce livre","de":"Dieses Buch reservieren","es":"Reservar este libro"},
    "rv_already": {"ar":"هذا الكتاب محجوز باسمك بالفعل.","en":"You have already reserved this book.","fr":"Vous avez déjà réservé ce livre.","de":"Du hast dieses Buch schon reserviert.","es":"Ya has reservado este libro."},
    "rv_max": {"ar":"الحد الأقصى كتابان (2) للطالب في نفس الوقت. ألغِ أحد الحجزين أو سلّم كتابًا ثم احجز.","en":"Two books maximum per student at a time. Cancel one reservation or return a book, then reserve.","fr":"Deux livres maximum par élève à la fois. Annulez une réservation ou rendez un livre, puis réservez.","de":"Höchstens zwei Bücher gleichzeitig pro Schülerin oder Schüler. Storniere eine Reservierung oder gib ein Buch zurück und reserviere dann.","es":"Máximo dos libros por estudiante a la vez. Cancela una reserva o devuelve un libro y luego reserva."},
    "rv_dup": {"ar":"يوجد حجز بنفس الاسم والفصل من جهاز آخر. تواصل مع أمين المكتبة.","en":"A reservation with the same name and class exists from another device. Contact the librarian.","fr":"Une réservation avec le même nom et la même classe existe depuis un autre appareil. Contactez le bibliothécaire.","de":"Eine Reservierung mit gleichem Namen und gleicher Klasse gibt es von einem anderen Gerät. Melde dich bei der Bibliothek.","es":"Hay una reserva con el mismo nombre y clase desde otro dispositivo. Contacta con el bibliotecario."},
    "rv_name": {"ar":"اكتب الاسم (حرفان على الأقل).","en":"Write the name (at least two letters).","fr":"Écrivez le nom (au moins deux lettres).","de":"Gib den Namen ein (mindestens zwei Buchstaben).","es":"Escribe el nombre (al menos dos letras)."},
    "rv_consent": {"ar":"لازم توافق على الإقرار أولًا قبل إرسال الحجز.","en":"You must accept the statement before sending the reservation.","fr":"Vous devez accepter la déclaration avant d’envoyer la réservation.","de":"Du musst die Erklärung akzeptieren, bevor du die Reservierung sendest.","es":"Debes aceptar la declaración antes de enviar la reserva."},
    "rv_network": {"ar":"الحجز مش متاح على شبكة المدرسة، جرّب من الموبايل.","en":"Reservations are not available on the school network. Try from your phone.","fr":"Les réservations ne sont pas disponibles sur le réseau de l’école. Essayez depuis votre téléphone.","de":"Reservierungen sind im Schulnetz nicht verfügbar. Versuche es am Handy.","es":"Las reservas no están disponibles en la red del colegio. Prueba desde tu móvil."},
    "rv_pick": {"ar":"اختر الكتاب.","en":"Choose the book.","fr":"Choisissez le livre.","de":"Wähle das Buch.","es":"Elige el libro."},
    "rv_sendfail": {"ar":"تعذّر إرسال الحجز الآن. حاول مرة أخرى بعد قليل.","en":"The reservation could not be sent. Try again shortly.","fr":"La réservation n’a pas pu être envoyée. Réessayez bientôt.","de":"Die Reservierung konnte nicht gesendet werden. Versuche es gleich noch einmal.","es":"No se pudo enviar la reserva. Inténtalo de nuevo en un momento."},
    "rv_off": {"ar":"الحجز عبر الموقع غير متاح حاليًا. تواصل مع أمين المكتبة في يوم الحضور.","en":"Reservations on the site are not available right now. Contact the librarian on the day you come.","fr":"Les réservations sur le site ne sont pas disponibles pour le moment. Contactez le bibliothécaire le jour de votre venue.","de":"Reservierungen über die Seite sind gerade nicht möglich. Melde dich am Tag deines Besuchs bei der Bibliothek.","es":"Las reservas en el sitio no están disponibles ahora. Contacta con el bibliotecario el día que vengas."},
    "rv_later": {"ar":"الحجز غير متاح حاليًا. حاول لاحقًا.","en":"Reservations are not available right now. Try later.","fr":"Les réservations ne sont pas disponibles pour le moment. Réessayez plus tard.","de":"Reservierungen sind gerade nicht möglich. Versuche es später.","es":"Las reservas no están disponibles ahora. Inténtalo más tarde."},
    "rv_working": {"ar":"جارٍ تجهيز الحجز…","en":"Preparing the reservation…","fr":"Préparation de la réservation…","de":"Reservierung wird vorbereitet…","es":"Preparando la reserva…"},
    "ai_noindex": {"ar":"فهرس المكتبة قيد التحديث — سيعمل المساعد بمجرد إضافة الكتب إن شاء الله.","en":"The library catalog is being updated. The assistant will work as soon as the books are added, God willing.","fr":"Le catalogue est en cours de mise à jour. L assistant fonctionnera dès que les livres seront ajoutés, si Dieu le veut.","de":"Der Katalog wird gerade aktualisiert. Der Assistent arbeitet, sobald die Bücher eingetragen sind, so Gott will.","es":"El catálogo se está actualizando. El asistente funcionará en cuanto se añadan los libros, si Dios quiere."},
    "ai_short": {"ar":"اكتب سؤالك في جملة أقصر (حتى ٣٠٠ حرف).","en":"Write your question in a shorter sentence (up to 300 characters).","fr":"Écrivez votre question en une phrase plus courte (300 caractères maximum).","de":"Schreibe deine Frage kürzer (bis 300 Zeichen).","es":"Escribe tu pregunta en una frase más corta (hasta 300 caracteres)."},
    "ai_typing": {"ar":"يكتب…","en":"Typing…","fr":"Écrit…","de":"Schreibt…","es":"Escribiendo…"},
    "ai_limit": {"ar":"وصل المساعد الذكي لحدّه اليومي من الأسئلة، ارجع إليه غداً بإذن الله. وفي الأثناء تصفّح الفهرس واحجز كتابك مباشرة.","en":"The assistant has reached its daily question limit. Come back tomorrow, God willing. Meanwhile browse the catalog and reserve your book directly.","fr":"L assistant a atteint sa limite quotidienne de questions. Revenez demain, si Dieu le veut. En attendant, parcourez le catalogue et réservez votre livre directement.","de":"Der Assistent hat sein Tageslimit erreicht. Komm morgen wieder, so Gott will. Sieh dich inzwischen im Katalog um und reserviere dein Buch direkt.","es":"El asistente ha llegado a su límite diario de preguntas. Vuelve mañana, si Dios quiere. Mientras tanto, mira el catálogo y reserva tu libro directamente."},
    "ai_busy": {"ar":"المساعد الذكي مشغول الآن، حاول بعد قليل. وفي الأثناء تصفّح الفهرس واحجز كتابك مباشرة.","en":"The assistant is busy right now, try again shortly. Meanwhile browse the catalog and reserve your book directly.","fr":"L assistant est occupé, réessayez bientôt. En attendant, parcourez le catalogue et réservez votre livre directement.","de":"Der Assistent ist gerade beschäftigt, versuche es gleich noch einmal. Sieh dich inzwischen im Katalog um und reserviere dein Buch direkt.","es":"El asistente está ocupado, inténtalo de nuevo en un momento. Mientras tanto, mira el catálogo y reserva tu libro directamente."},
    "sc_name": {"ar":"اسم المدرسة","en":"School name","fr":"Nom de l’école","de":"Schulname","es":"Nombre del colegio"},
    "sc_principal": {"ar":"مدير المدرسة","en":"School principal","fr":"Directeur de l’école","de":"Schulleitung","es":"Director del colegio"},
    "sc_librarian": {"ar":"أمين المكتبة","en":"Librarian","fr":"Bibliothécaire","de":"Bibliothek","es":"Bibliotecario"},
    "sc_agents": {"ar":"وكلاء المدرسة","en":"School deputies","fr":"Adjoints de direction","de":"Stellvertretende Schulleitung","es":"Subdirección"},
    "sc_hours": {"ar":"موعد المكتبة","en":"Library hours","fr":"Horaires de la bibliothèque","de":"Öffnungszeiten der Bibliothek","es":"Horario de la biblioteca"},
    "sc_soon": {"ar":"ستُضاف بيانات المدرسة قريباً.","en":"School data will be added soon.","fr":"Les données de l’école seront ajoutées bientôt.","de":"Schuldaten werden bald ergänzt.","es":"Los datos del colegio se añadirán pronto."},
    "close": {"ar":"إغلاق","en":"Close","fr":"Fermer","de":"Schließen","es":"Cerrar"},
    "ai_welcome": {"ar":"أهلاً بك في مكتبة المدرسة! 📚 أخبرني: ما الذي تحبه؟ قصص مغامرات؟ علوم؟ تاريخ؟ وسأرشح لك كتاباً من فهرسنا.","en":"Welcome to the school library! 📚 Tell me what you like: adventure stories? science? history? I will suggest a book from our catalog.","fr":"Bienvenue à la bibliothèque de l’école ! 📚 Dites-moi ce que vous aimez : histoires d’aventure ? sciences ? histoire ? Je vous proposerai un livre de notre catalogue.","de":"Willkommen in der Schulbibliothek! 📚 Sag mir, was du magst: Abenteuergeschichten? Wissenschaft? Geschichte? Ich schlage dir ein Buch aus unserem Katalog vor.","es":"¡Bienvenido a la biblioteca escolar! 📚 Dime qué te gusta: ¿historias de aventuras? ¿ciencia? ¿historia? Te recomendaré un libro de nuestro catálogo."},
    "ai_ask": {"ar":"اسأل","en":"Ask","fr":"Demander","de":"Fragen","es":"Preguntar"},
    "ai_title": {"ar":"المساعد الذكي","en":"AI Assistant","fr":"Assistant IA","de":"KI-Assistent","es":"Asistente IA"},
    "rv_tile_t": {"ar":"حجز الكتب","en":"Book reservations","fr":"Réservations de livres","de":"Buchreservierungen","es":"Reservas de libros"},
    "rv_now": {"ar":"احجز الآن","en":"Reserve now","fr":"Réserver","de":"Jetzt reservieren","es":"Reservar ahora"},
    "rv_again": {"ar":"حجز كتاب آخر","en":"Reserve another book","fr":"Réserver un autre livre","de":"Weiteres Buch reservieren","es":"Reservar otro libro"},
    "st_today": {"ar":"زيارات اليوم","en":"Visits today","fr":"Visites aujourd hui","de":"Besuche heute","es":"Visitas hoy"},
    "st_res": {"ar":"حجوزات الموقع","en":"Site reservations","fr":"Réservations du site","de":"Reservierungen der Seite","es":"Reservas del sitio"},
    "st_ai": {"ar":"أسئلة المساعد","en":"Assistant questions","fr":"Questions à l’assistant","de":"Fragen an den Assistenten","es":"Preguntas al asistente"},
    "cn_welcome_soon": {"ar":"أهلًا بك .. المكتبة في خدمتك","en":"Welcome .. the library is at your service","fr":"Bienvenue .. la bibliothèque est à votre service","de":"Willkommen .. die Bibliothek ist für dich da","es":"Bienvenido .. la biblioteca está a tu servicio"},
    "cn_soon": {"ar":"قريبًا","en":"Soon","fr":"Bientôt","de":"Demnächst","es":"Pronto"},
    "cn_students_s2": {"ar":"اقرأ وجاوب أسئلة قصيرة، وأعلى درجة تدخل لوحة الشرف.","en":"Read and answer short questions, and the highest score enters the honour board.","fr":"Lisez et répondez à de courtes questions, et le meilleur score entre au tableau d’honneur.","de":"Lies und beantworte kurze Fragen; die höchste Punktzahl kommt auf die Ehrentafel.","es":"Lee y responde preguntas cortas, y la puntuación más alta entra en el cuadro de honor."},
    "cn_top_week": {"ar":"المتصدرون هذا الأسبوع","en":"This week leaders","fr":"Les meneurs de cette semaine","de":"Spitzenreiter dieser Woche","es":"Líderes de esta semana"},
    "cn_empty": {"ar":"لا توجد نتائج بعد هذا الأسبوع. كن أول المشاركين!","en":"No results yet this week. Be the first to take part!","fr":"Pas encore de résultats cette semaine. Soyez le premier à participer !","de":"Noch keine Ergebnisse diese Woche. Sei der Erste!","es":"Aún no hay resultados esta semana. ¡Sé el primero en participar!"},
    "cn_last_week": {"ar":"أبطال الأسبوع الماضي","en":"Last week champions","fr":"Les champions de la semaine dernière","de":"Die Helden der letzten Woche","es":"Campeones de la semana pasada"},
    "cn_opt_head": {"ar":"المشاركة اختيارية:","en":"Taking part is optional:","fr":"La participation est facultative :","de":"Die Teilnahme ist freiwillig:","es":"La participación es opcional:"},
    "cn_opt_body": {"ar":"يُعرض اسم الطالب وفصله بعد المشاركة، ويُحذفان بطلب ولي الأمر في أي وقت.","en":"The student name and class are shown after taking part, and are deleted at the parent request at any time.","fr":"Le nom de l’élève et sa classe sont affichés après la participation, et supprimés à la demande des parents à tout moment.","de":"Name und Klasse werden nach der Teilnahme gezeigt und auf Wunsch der Eltern jederzeit gelöscht.","es":"El nombre y la clase se muestran tras participar y se borran a petición de la familia en cualquier momento."},
    "cn_tab_students": {"ar":"الطلاب","en":"Students","fr":"Élèves","de":"Schüler","es":"Estudiantes"},
    "cn_tab_teachers": {"ar":"المعلمون","en":"Teachers","fr":"Enseignants","de":"Lehrkräfte","es":"Docentes"},
    "cn_book_lbl": {"ar":"اسم الكتاب","en":"Book title","fr":"Titre du livre","de":"Buchtitel","es":"Título del libro"},
    "cn_author_lbl": {"ar":"المؤلف","en":"Author","fr":"Auteur","de":"Autor","es":"Autor"},
    "cn_opt_suffix": {"ar":"(اختياري)","en":" (optional)","fr":" (facultatif)","de":" (optional)","es":" (opcional)"},
    "cn_pick_grade": {"ar":"اختر الصف","en":"Choose the grade","fr":"Choisissez le niveau","de":"Klasse wählen","es":"Elige el grado"},
    "cn_pick_subject": {"ar":"اختر المادة","en":"Choose the subject","fr":"Choisissez la matière","de":"Fach wählen","es":"Elige la materia"},
    "cn_pick_section": {"ar":"اختر الفصل","en":"Choose the class","fr":"Choisissez la classe","de":"Gruppe wählen","es":"Elige la clase"},
    "cn_join": {"ar":"المشاركة في المسابقة","en":"Take part in the contest","fr":"Participer au concours","de":"Am Wettbewerb teilnehmen","es":"Participar en el concurso"},
    "cn_name_lbl": {"ar":"الاسم كما سيظهر في لوحة الشرف","en":"Name as it will appear on the honour board ","fr":"Nom tel qu’il apparaîtra au tableau d’honneur ","de":"Name, wie er auf der Ehrentafel erscheint ","es":"Nombre como aparecerá en el cuadro de honor "},
    "cn_subject_lbl": {"ar":"المادة","en":"Subject","fr":"Matière","de":"Fach","es":"Materia"},
    "cn_grade_lbl": {"ar":"الصف","en":"Grade ","fr":"Niveau ","de":"Klasse ","es":"Grado "},
    "cn_section_lbl": {"ar":"الفصل","en":"Class ","fr":"Classe ","de":"Gruppe ","es":"Clase "},
    "cn_add_book": {"ar":"+ كتاب آخر","en":"+ Another book","fr":"+ Un autre livre","de":"+ Weiteres Buch","es":"+ Otro libro"},
    "cn_fyi": {"ar":"للعلم:","en":"Please note: ","fr":"À savoir : ","de":"Hinweis: ","es":"Aviso: "},
    "cn_fyi_body": {"ar":"المشاركة اختيارية، وولي الأمر يقدر يطلب حذف الاسم في أي وقت.","en":"Taking part is optional, and a parent can ask to delete the name at any time.","fr":"La participation est facultative et un parent peut demander la suppression du nom à tout moment.","de":"Die Teilnahme ist freiwillig, und Eltern können jederzeit die Löschung des Namens verlangen.","es":"La participación es opcional y la familia puede pedir borrar el nombre en cualquier momento."},
    "cn_start_quiz": {"ar":"ابدأ الاختبار","en":"Start the quiz","fr":"Commencer le test","de":"Quiz starten","es":"Empezar el test"},
    "cn_daily": {"ar":"عدد المحاولات اليوم كبير. جرّب غدًا من فضلك.","en":"Too many attempts today. Please try tomorrow.","fr":"Trop de tentatives aujourd hui. Réessayez demain.","de":"Zu viele Versuche heute. Versuche es bitte morgen.","es":"Demasiados intentos hoy. Prueba mañana."},
    "cn_busy": {"ar":"تجهيز الأسئلة مزدحم الآن. جرّب بعد دقائق، وإن استمر فجرّب غدًا. لم تُحتسب محاولتك.","en":"Question preparation is busy now. Try in a few minutes, and if it continues try tomorrow. Your attempt was not counted.","fr":"La préparation des questions est saturée. Réessayez dans quelques minutes, sinon demain. Votre tentative n’a pas été comptée.","de":"Die Fragenerstellung ist gerade ausgelastet. Versuche es in ein paar Minuten, sonst morgen. Dein Versuch wurde nicht gezählt.","es":"La preparación de preguntas está saturada. Prueba en unos minutos y, si sigue, mañana. Tu intento no se contó."},
    "cn_fail": {"ar":"تعذّر تجهيز الأسئلة الآن. جرّب بعد قليل.","en":"The questions could not be prepared now. Try again shortly.","fr":"Les questions n’ont pas pu être préparées. Réessayez bientôt.","de":"Die Fragen konnten nicht erstellt werden. Versuche es gleich noch einmal.","es":"No se pudieron preparar las preguntas. Inténtalo en un momento."},
    "cn_review_head": {"ar":"كتب لم نحتسبها:","en":"Books we did not count:","fr":"Livres non comptés :","de":"Nicht gezählte Bücher:","es":"Libros no contados:"},
    "cn_notfound": {"ar":"لم نجد أسئلة لكتبك","en":"We found no questions for your books","fr":"Nous n’avons pas trouvé de questions pour vos livres","de":"Wir haben keine Fragen zu deinen Büchern gefunden","es":"No encontramos preguntas para tus libros"},
    "cn_back": {"ar":"رجوع","en":"Back","fr":"Retour","de":"Zurück","es":"Volver"},
    "cn_quiz_t": {"ar":"الاختبار","en":"The quiz","fr":"Le test","de":"Das Quiz","es":"El test"},
    "cn_quiz_note": {"ar":"اختر إجابة واحدة لكل سؤال. محاولة واحدة أسبوعيًا لكل مشارك، ولا يمكن إعادة الاختبار قبل السبت القادم.","en":"Choose one answer per question. One attempt a week per participant, and the quiz cannot be retaken before next Saturday.","fr":"Choisissez une réponse par question. Une tentative par semaine et par participant, sans possibilité de refaire avant samedi prochain.","de":"Wähle eine Antwort pro Frage. Ein Versuch pro Woche und Teilnehmer; vor dem nächsten Samstag ist keine Wiederholung möglich.","es":"Elige una respuesta por pregunta. Un intento por semana y participante, y no se puede repetir antes del próximo sábado."},
    "cn_result_note": {"ar":"لتأكيد مشاركتك أرسل نتيجتك للأمين عبر واتساب ليتواصل معك إن فزت.","en":"To confirm your entry, send your result to the librarian on WhatsApp so he can contact you if you win.","fr":"Pour confirmer votre participation, envoyez votre résultat au bibliothécaire sur WhatsApp afin qu’il vous contacte en cas de victoire.","de":"Um deine Teilnahme zu bestätigen, sende dein Ergebnis per WhatsApp an die Bibliothek, damit man dich bei einem Gewinn kontaktiert.","es":"Para confirmar tu participación, envía tu resultado al bibliotecario por WhatsApp para que te contacte si ganas."},
    "cn_send_wa": {"ar":"أرسل نتيجتي للأمين","en":"Send my result to the librarian","fr":"Envoyer mon résultat au bibliothécaire","de":"Mein Ergebnis an die Bibliothek senden","es":"Enviar mi resultado al bibliotecario"},
    "cn_cta": {"ar":"شارك في مسابقة القراءة","en":"Join the reading contest","fr":"Participez au concours de lecture","de":"Mach beim Lesewettbewerb mit","es":"Participa en el concurso de lectura"},
    "cn_cta_soon": {"ar":"مسابقة القراءة تبدأ قريبًا","en":"The reading contest starts soon","fr":"Le concours de lecture commence bientôt","de":"Der Lesewettbewerb startet bald","es":"El concurso de lectura empieza pronto"},
    "bd_details": {"ar":"تفاصيل الكتاب","en":"Book details","fr":"Détails du livre","de":"Buchdetails","es":"Detalles del libro"},
    "wd_mon": {"ar":"الاثنين","en":"Monday","fr":"lundi","de":"Montag","es":"lunes"},
    "wd_thu": {"ar":"الخميس","en":"Thursday","fr":"jeudi","de":"Donnerstag","es":"jueves"},
    "lib_days": {"ar":"أمين المكتبة موجود يومي الاثنين والخميس — تُجهَّز الكتب المحجوزة للاستلام في هذه الأيام","en":"The librarian is here on Monday and Thursday — reserved books are prepared for pickup on those days","fr":"Le bibliothécaire est là lundi et jeudi — les livres réservés sont préparés pour le retrait ces jours-là","de":"Die Bibliothek ist Montag und Donnerstag da — reservierte Bücher werden an diesen Tagen bereitgelegt","es":"El bibliotecario está lunes y jueves — los libros reservados se preparan para recoger esos días"},
    "skip_link": {"ar":"تخطَّ إلى المحتوى","en":"Skip to content","fr":"Aller au contenu","de":"Zum Inhalt springen","es":"Saltar al contenido"},
    "in_h1": {"ar":"الدمج وذوو الهمم","en":"Inclusion and special needs","fr":"Inclusion et besoins spécifiques","de":"Inklusion und besondere Bedürfnisse","es":"Inclusión y necesidades especiales"},
    "nav_home_dup": {"ar":"الرئيسية","en":"Home","fr":"Accueil","de":"Startseite","es":"Inicio"},
    "nav_kids_dup": {"ar":"ركن الأطفال","en":"Kids corner","fr":"Coin des enfants","de":"Kinderecke","es":"Rincón infantil"},
    "in_deaf": {"ar":"ضعاف السمع","en":"Hearing loss","fr":"Déficience auditive","de":"Hörschwäche","es":"Hipoacusia"},
    "in_lowvision": {"ar":"ضعف بصري","en":"Low vision","fr":"Basse vision","de":"Sehschwäche","es":"Baja visión"},
    "in_adhd_s": {"ar":"مؤشرات في الفصل واستراتيجيات وتنظيم بصري","en":"Classroom cues, strategies and visual organisation","fr":"Repères en classe, stratégies et organisation visuelle","de":"Hinweise im Unterricht, Strategien und visuelle Ordnung","es":"Señales en clase, estrategias y organización visual"},
    "in_56": {"ar":"56 بطاقة للطباعة","en":"56 printable cards","fr":"56 cartes à imprimer","de":"56 Karten zum Ausdrucken","es":"56 tarjetas para imprimir"},
    "in_8stories": {"ar":"8 قصص مصوّرة قصيرة","en":"8 short illustrated stories","fr":"8 courtes histoires illustrées","de":"8 kurze Bildergeschichten","es":"8 historias cortas ilustradas"},
    "back_lib": {"ar":"العودة إلى موقع المكتبة","en":"Back to the library site","fr":"Retour au site de la bibliothèque","de":"Zurück zur Bibliotheksseite","es":"Volver al sitio de la biblioteca"},
    "cn_teachers_t": {"ar":"المسابقة الأسبوعية للمعلمين","en":"The weekly teachers contest","fr":"Le concours hebdomadaire des enseignants","de":"Der wöchentliche Lehrkräfte-Wettbewerb","es":"El concurso semanal de docentes"},
    "cn_teachers_s": {"ar":"اختر مادتك من القائمة، ويأتيك اختبار من بنك أسئلتك يتجدد كل أسبوع","en":"Choose your subject from the list and you get a quiz from your subject question bank that renews every week","fr":"Choisissez votre matière dans la liste et recevez un test tiré de la banque de questions de votre matière, renouvelé chaque semaine","de":"Wähle dein Fach aus der Liste und du bekommst ein Quiz aus dem Fragenpool deines Fachs, das jede Woche neu ist","es":"Elige tu materia de la lista y recibirás un test del banco de preguntas de tu materia, que se renueva cada semana"},
    "cn_students_t": {"ar":"المسابقة الأسبوعية لأحسن قارئ","en":"The weekly best reader contest","fr":"Le concours hebdomadaire du meilleur lecteur","de":"Der wöchentliche Wettbewerb um die beste Leserin und den besten Leser","es":"El concurso semanal del mejor lector"},
    "cn_students_s": {"ar":"اقرأ أي عدد من الكتب (كتاب واحد على الأقل) وجاوب أسئلة قصيرة عنها، وتختلف الأسئلة من طالب لآخر","en":"Read any number of books (at least one), answer short questions about them, and the questions differ from one student to another","fr":"Lisez autant de livres que vous voulez (au moins un), répondez à de courtes questions, et les questions diffèrent d’un élève à l’autre","de":"Lies beliebig viele Bücher (mindestens eines), beantworte kurze Fragen dazu; die Fragen unterscheiden sich von Schüler zu Schüler","es":"Lee los libros que quieras (al menos uno), responde preguntas cortas sobre ellos, y las preguntas cambian de un estudiante a otro"},
    "cn_no_prefix": {"ar":"الرقم العام: ","en":"Accession no.: ","fr":"N° général : ","de":"Inv.-Nr.: ","es":"N.º general: "},
    "cn_shelf_prefix": {"ar":"الرف: ","en":"Shelf: ","fr":"Rayon : ","de":"Regal: ","es":"Estante: "},
    "cn_by_prefix": {"ar":"تأليف: ","en":"By: ","fr":"Auteur : ","de":"Von: ","es":"Autor: "},
    "cn_section_prefix": {"ar":"القسم: ","en":"Section: ","fr":"Section : ","de":"Bereich: ","es":"Sección: "},
    "cn_color_prefix": {"ar":"اللون: ","en":"Colour: ","fr":"Couleur : ","de":"Farbe: ","es":"Color: "},
    "col_000": {"ar":"أبيض","en":"White","fr":"Blanc","de":"Weiß","es":"Blanco"},
    "col_100": {"ar":"أصفر","en":"Yellow","fr":"Jaune","de":"Gelb","es":"Amarillo"},
    "col_200": {"ar":"أخضر","en":"Green","fr":"Vert","de":"Grün","es":"Verde"},
    "col_300": {"ar":"برتقالي","en":"Orange","fr":"Orange","de":"Orange","es":"Naranja"},
    "col_400": {"ar":"أزرق","en":"Blue","fr":"Bleu","de":"Blau","es":"Azul"},
    "col_500": {"ar":"أحمر غامق","en":"Dark red","fr":"Rouge foncé","de":"Dunkelrot","es":"Rojo oscuro"},
    "col_600": {"ar":"أحمر فاتح","en":"Light red","fr":"Rouge clair","de":"Hellrot","es":"Rojo claro"},
    "col_700": {"ar":"أسود","en":"Black","fr":"Noir","de":"Schwarz","es":"Negro"},
    "col_800": {"ar":"رمادي","en":"Grey","fr":"Gris","de":"Grau","es":"Gris"},
    "col_900": {"ar":"بنفسجي","en":"Purple","fr":"Violet","de":"Violett","es":"Morado"},
    "tp_adab_qisas": {"ar":"الأدب والقصص","en":"Literature and stories","fr":"Littérature et récits","de":"Literatur und Geschichten","es":"Literatura y relatos"},
    "cn_showing_prefix": {"ar":"يعرض ","en":"Showing ","fr":"Affichage : ","de":"Anzeige: ","es":"Mostrando "},
    "cn_week_prefix": {"ar":"أسبوع ","en":"Week ","fr":"Semaine ","de":"Woche ","es":"Semana "},
    "cn_book_prefix": {"ar":"اسم الكتاب ","en":"Book title ","fr":"Titre du livre ","de":"Buchtitel ","es":"Título del libro "},
    "lib_here_prefix": {"ar":"أمين المكتبة موجود ","en":"The librarian is here ","fr":"Le bibliothécaire est là ","de":"Die Bibliothek ist da ","es":"El bibliotecario está "},
    "cn_missing_q": {"ar":"جاوب كل الأسئلة قبل التسليم (ناقص سؤال ","en":"Answer every question before submitting (missing question ","fr":"Répondez à toutes les questions avant d’envoyer (question manquante ","de":"Beantworte alle Fragen vor dem Abgeben (fehlende Frage ","es":"Responde todas las preguntas antes de enviar (falta la pregunta "},
    "gm_colouring": {"ar":"تلوين","en":"Colouring","fr":"Coloriage","de":"Malen","es":"Colorear"},
    "gm_t1": {"ar":"توصيل الحرف بصورته","en":"Letter to picture","fr":"Lettre et image","de":"Buchstabe und Bild","es":"Letra e imagen"},
    "gm_round": {"ar":"جولة","en":"Round","fr":"Manche","de":"Runde","es":"Ronda"},
    "gm_hard": {"ar":"صعب","en":"Hard","fr":"Difficile","de":"Schwer","es":"Difícil"},
    "gm_locked_p": {"ar":"المستوى ده بيتفتح بعد ٣ جلسات في المستوى اللي قبله (","en":"This level opens after 3 sessions in the level before it (","fr":"Ce niveau s’ouvre après 3 séances dans le niveau précédent (","de":"Diese Stufe öffnet nach 3 Sitzungen in der Stufe davor (","es":"Este nivel se abre tras 3 sesiones en el nivel anterior ("},
    "gm_locked_s": {"ar":"/٣)، أو المعلم يفتحه.","en":"/3), or the teacher opens it.","fr":"/3), ou l’enseignant l’ouvre.","de":"/3), oder die Lehrkraft öffnet sie.","es":"/3), o el docente lo abre."},
    "gm_teacher_open": {"ar":"🔓 المعلم: مفتوح","en":"🔓 Teacher: open","fr":"🔓 Enseignant : ouvert","de":"🔓 Lehrkraft: offen","es":"🔓 Docente: abierto"},
    "gm_teacher_btn": {"ar":"🔑 المعلم","en":"🔑 Teacher","fr":"🔑 Enseignant","de":"🔑 Lehrkraft","es":"🔑 Docente"},
    "gm_teacher_for": {"ar":"للمعلم أو ولي الأمر:","en":"For the teacher or parent:","fr":"Pour l’enseignant ou le parent :","de":"Für Lehrkraft oder Eltern:","es":"Para el docente o la familia:"},
    "gm_collected": {"ar":"جمعت","en":"You collected","fr":"Vous avez","de":"Du hast","es":"Has conseguido"},
    "gm_stars_of": {"ar":"نجوم من","en":"stars out of","fr":"étoiles sur","de":"Sterne von","es":"estrellas de"},
    "gm_noaudio": {"ar":"الصوت مش متاح على الجهاز ده","en":"Sound is not available on this device","fr":"Le son n’est pas disponible sur cet appareil","de":"Ton ist auf diesem Gerät nicht verfügbar","es":"El sonido no está disponible en este dispositivo"},
    "gm_memory_hint": {"ar":"دوّر على الصورتين المتشابهتين","en":"Find the two matching pictures","fr":"Trouvez les deux images identiques","de":"Finde die beiden gleichen Bilder","es":"Encuentra las dos imágenes iguales"},
    "gm_maze_hint": {"ar":"حرّك صباعك من الأرنب للجزرة","en":"Move your finger from the rabbit to the carrot","fr":"Déplacez votre doigt du lapin à la carotte","de":"Ziehe deinen Finger vom Hasen zur Karotte","es":"Mueve el dedo del conejo a la zanahoria"},
    "gm_g1": {"ar":"وصّل الحرف بصورته: المس الحرف ثم الصورة","en":"Match the letter to its picture: tap the letter, then the picture","fr":"Associez la lettre à son image : touchez la lettre puis l’image","de":"Ordne den Buchstaben dem Bild zu: tippe den Buchstaben, dann das Bild","es":"Une la letra con su imagen: toca la letra y luego la imagen"},
    "gm_g2": {"ar":"المس الحرف:","en":"Tap the letter:","fr":"Touchez la lettre :","de":"Tippe den Buchstaben:","es":"Toca la letra:"},
    "gm_g3": {"ar":"مين بيبدأ بنفس صوت الصورة دي؟","en":"Which one starts with the same sound as this picture?","fr":"Lequel commence par le même son que cette image ?","de":"Welches beginnt mit demselben Laut wie dieses Bild?","es":"¿Cuál empieza con el mismo sonido que esta imagen?"},
    "gm_g4": {"ar":"الصوت بيشتغل لو الجهاز فيه صوت عربي. لو مفيش، بتظهر كلمة معاها الحرف.","en":"Sound works if the device has an Arabic voice. If not, a word appears with the letter.","fr":"Le son fonctionne si l’appareil a une voix arabe. Sinon, un mot apparaît avec la lettre.","de":"Ton läuft, wenn das Gerät eine arabische Stimme hat. Sonst erscheint ein Wort mit dem Buchstaben.","es":"El sonido funciona si el dispositivo tiene voz árabe. Si no, aparece una palabra con la letra."},
    "gm_g5": {"ar":"اسمع الحرف واختار","en":"Hear the letter and choose","fr":"Écoutez la lettre et choisissez","de":"Höre den Buchstaben und wähle","es":"Escucha la letra y elige"},
    "gm_g6": {"ar":"إيه الحرف الناقص؟","en":"Which letter is missing?","fr":"Quelle lettre manque ?","de":"Welcher Buchstabe fehlt?","es":"¿Qué letra falta?"},
    "gm_g8": {"ar":"وصّل الرقم بعدد الأشياء","en":"Match the number to the count of things","fr":"Associez le nombre à la quantité d’objets","de":"Ordne die Zahl der Anzahl der Dinge zu","es":"Une el número con la cantidad de objetos"},
    "gm_g9": {"ar":"وصّل الصورة بظلها","en":"Match the picture to its shadow","fr":"Associez l’image à son ombre","de":"Ordne das Bild seinem Schatten zu","es":"Une la imagen con su sombra"},
    "gm_g10": {"ar":"مين الدخيل؟ (مش من نفس النوع)","en":"Which one does not belong? (a different kind)","fr":"Lequel n’appartient pas ? (d’une autre sorte)","de":"Was gehört nicht dazu? (andere Art)","es":"¿Cuál no pertenece? (de otro tipo)"},
    "gm_g11": {"ar":"رتّب الصور: إيه اللي حصل الأول؟","en":"Put the pictures in order: what happened first?","fr":"Mettez les images dans l’ordre : qu’est-ce qui s’est passé d’abord ?","de":"Bringe die Bilder in Reihenfolge: Was ist zuerst passiert?","es":"Ordena las imágenes: ¿qué pasó primero?"},
    "gm_disclaimer": {"ar":"أداة مساعدة للمعلم وولي الأمر، مش تشخيص ولا علاج. تتعدل حسب كل طفل. بدون أي بيانات شخصية.","en":"A helper for the teacher and parent, not a diagnosis or treatment. Adjustable for each child. With no personal data.","fr":"Un outil pour l’enseignant et le parent, pas un diagnostic ni un traitement. Adaptable à chaque enfant. Sans aucune donnée personnelle.","de":"Ein Helfer für Lehrkraft und Eltern, keine Diagnose und keine Behandlung. Für jedes Kind anpassbar. Ohne personenbezogene Daten.","es":"Una ayuda para el docente y la familia, no un diagnóstico ni un tratamiento. Ajustable para cada niño. Sin datos personales."},
    "gm_arrived": {"ar":"وصلنا","en":"We arrived","fr":"Nous sommes arrivés","de":"Wir sind da","es":"Hemos llegado"},
    "gm_lesson": {"ar":"حصة","en":"Lesson","fr":"Cours","de":"Unterricht","es":"Clase"},
    "gm_break": {"ar":"فسحة","en":"Break","fr":"Récréation","de":"Pause","es":"Recreo"},
    "gm_activity": {"ar":"نشاط","en":"Activity","fr":"Activité","de":"Aktivität","es":"Actividad"},
    "gm_library": {"ar":"مكتبة","en":"Library","fr":"Bibliothèque","de":"Bibliothek","es":"Biblioteca"},
    "gm_water": {"ar":"ماء","en":"Water","fr":"Eau","de":"Wasser","es":"Agua"},
    "gm_toilet": {"ar":"حمام","en":"Toilet","fr":"Toilettes","de":"Toilette","es":"Baño"},
    "gm_food": {"ar":"أكل","en":"Food","fr":"Manger","de":"Essen","es":"Comida"},
    "gm_rest": {"ar":"راحة","en":"Rest","fr":"Repos","de":"Ruhe","es":"Descanso"},
    "gm_help": {"ar":"مساعدة","en":"Help","fr":"Aide","de":"Hilfe","es":"Ayuda"},
    "gm_yes": {"ar":"أيوه","en":"Yes","fr":"Oui","de":"Ja","es":"Sí"},
    "gm_no": {"ar":"لأ","en":"No","fr":"Non","de":"Nein","es":"No"},
    "gm_i_play": {"ar":"ألعب","en":"I play","fr":"Je joue","de":"Ich spiele","es":"Yo juego"},
    "gm_i_want": {"ar":"أنا عايز:","en":"I want:","fr":"Je veux :","de":"Ich möchte:","es":"Yo quiero:"},
    "gm_i_want2": {"ar":"أنا عايز","en":"I want","fr":"Je veux","de":"Ich möchte","es":"Yo quiero"},
    "gm_reading": {"ar":"قراءة","en":"Reading","fr":"Lecture","de":"Lesen","es":"Lectura"},
    "gm_play": {"ar":"لعب","en":"Play","fr":"Jeu","de":"Spielen","es":"Juego"},
    "gm_done": {"ar":"🏁 خلاص","en":"🏁 Done","fr":"🏁 Terminé","de":"🏁 Fertig","es":"🏁 Fin"},
    "gm_feel_note": {"ar":"أداة مساعدة، مش تشخيص ولا علاج. بطاقات الصور تتغير حسب الطفل.","en":"A helper, not a diagnosis or treatment. The picture cards change with each child.","fr":"Un outil, pas un diagnostic ni un traitement. Les cartes changent selon l’enfant.","de":"Ein Helfer, keine Diagnose und keine Behandlung. Die Bildkarten ändern sich je nach Kind.","es":"Una ayuda, no un diagnóstico ni un tratamiento. Las tarjetas cambian según el niño."},
    "gm_happy": {"ar":"فرحان","en":"Happy","fr":"Content","de":"Fröhlich","es":"Contento"},
    "gm_happy_act": {"ar":"أقول لحد إني فرحان","en":"Tell someone I am happy","fr":"Dire à quelqu un que je suis content","de":"Jemandem sagen, dass ich fröhlich bin","es":"Decir a alguien que estoy contento"},
    "gm_sad": {"ar":"زعلان","en":"Sad","fr":"Triste","de":"Traurig","es":"Triste"},
    "gm_sad_act": {"ar":"أطلب حضن أو مكان هادي","en":"Ask for a hug or a quiet place","fr":"Demander un câlin ou un endroit calme","de":"Um eine Umarmung oder einen ruhigen Ort bitten","es":"Pedir un abrazo o un lugar tranquilo"},
    "gm_upset": {"ar":"متضايق","en":"Upset","fr":"Contrarié","de":"Bedrückt","es":"Molesto"},
    "gm_upset_act": {"ar":"آخد نفس عميق وأعدّ لحد ٥","en":"Take a deep breath and count to 5","fr":"Respirer profondément et compter jusqu’à 5","de":"Tief einatmen und bis 5 zählen","es":"Respirar hondo y contar hasta 5"},
    "gm_afraid": {"ar":"خايف","en":"Afraid","fr":"Effrayé","de":"Ängstlich","es":"Asustado"},
    "gm_afraid_act": {"ar":"أقف جنب حد أعرفه","en":"Stand next to someone I know","fr":"Me tenir à côté de quelqu un que je connais","de":"Neben jemanden stellen, den ich kenne","es":"Ponerme junto a alguien que conozco"},
    "gm_tired": {"ar":"تعبان","en":"Tired","fr":"Fatigué","de":"Müde","es":"Cansado"},
    "gm_tired_act": {"ar":"أطلب راحة","en":"Ask for a rest","fr":"Demander une pause","de":"Um eine Pause bitten","es":"Pedir un descanso"},
    "gm_excited": {"ar":"متحمس","en":"Excited","fr":"Excité","de":"Aufgeregt","es":"Emocionado"},
    "gm_excited_act": {"ar":"أستنى دوري","en":"Wait for my turn","fr":"Attendre mon tour","de":"Auf meine Reihe warten","es":"Esperar mi turno"},
    "gm_me": {"ar":"أنا","en":"Me","fr":"Moi","de":"Ich","es":"Yo"},
    "gm_can": {"ar":"ممكن:","en":"can:","fr":"peut :","de":"kann:","es":"puede:"},
    "gm_t2": {"ar":"صيد الحرف","en":"Letter hunt","fr":"Chasse à la lettre","de":"Buchstabenjagd","es":"Caza de letras"},
    "gm_t3": {"ar":"مين يبدأ بنفس الصوت؟","en":"Same starting sound","fr":"Même son initial","de":"Gleicher Anfangslaut","es":"Mismo sonido inicial"},
    "gm_c1": {"ar":"وعي صوتي","en":"Phonological awareness","fr":"Conscience phonologique","de":"Phonologische Bewusstheit","es":"Conciencia fonológica"},
    "gm_t4": {"ar":"اسمع واختار","en":"Listen and choose","fr":"Écouter et choisir","de":"Hören und wählen","es":"Escucha y elige"},
    "gm_c2": {"ar":"تمييز سمعي","en":"Auditory discrimination","fr":"Discrimination auditive","de":"Auditive Unterscheidung","es":"Discriminación auditiva"},
    "gm_t5": {"ar":"كلمة ناقصة بالصورة","en":"Missing letter in a word","fr":"Lettre manquante","de":"Fehlender Buchstabe","es":"Letra que falta"},
    "gm_c3": {"ar":"استعداد قرائي","en":"Reading readiness","fr":"Préparation à la lecture","de":"Lesereife","es":"Preparación lectora"},
    "gm_t6": {"ar":"العد","en":"Counting","fr":"Comptage","de":"Zählen","es":"Conteo"},
    "gm_t7": {"ar":"الرقم والكمية","en":"Number and quantity","fr":"Nombre et quantité","de":"Zahl und Menge","es":"Número y cantidad"},
    "gm_c4": {"ar":"ربط عددي","en":"Number sense","fr":"Sens du nombre","de":"Zahlverständnis","es":"Sentido numérico"},
    "gm_t8": {"ar":"الأشكال والظلال","en":"Shapes and shadows","fr":"Formes et ombres","de":"Formen und Schatten","es":"Formas y sombras"},
    "gm_c5": {"ar":"إدراك بصري","en":"Visual perception","fr":"Perception visuelle","de":"Visuelle Wahrnehmung","es":"Percepción visual"},
    "gm_t9": {"ar":"مين الدخيل؟","en":"Which one does not belong?","fr":"Lequel n’appartient pas ?","de":"Was gehört nicht dazu?","es":"¿Cuál no pertenece?"},
    "gm_c6": {"ar":"تصنيف","en":"Sorting","fr":"Tri","de":"Sortieren","es":"Clasificar"},
    "gm_c7": {"ar":"ذاكرة","en":"Memory","fr":"Mémoire","de":"Gedächtnis","es":"Memoria"},
    "gm_t10": {"ar":"إيه اللي حصل الأول؟","en":"What happened first?","fr":"Qu est-ce qui s’est passé d’abord ?","de":"Was ist zuerst passiert?","es":"¿Qué pasó primero?"},
    "gm_c8": {"ar":"تسلسل","en":"Sequencing","fr":"Séquence","de":"Reihenfolge","es":"Secuencia"},
    "gm_t11": {"ar":"متاهة بالإصبع","en":"Finger maze","fr":"Labyrinthe au doigt","de":"Fingerlabyrinth","es":"Laberinto con el dedo"},
    "gm_c9": {"ar":"تآزر بصري حركي","en":"Visual-motor coordination","fr":"Coordination visuo-motrice","de":"Visuomotorische Koordination","es":"Coordinación visomotora"},
    "gm_t12": {"ar":"جدول الصور اليومي","en":"Daily picture schedule","fr":"Planning visuel du jour","de":"Bildplan für den Tag","es":"Horario visual del día"},
    "gm_t13": {"ar":"أدوات الدمج","en":"Inclusion tools","fr":"Outils d’inclusion","de":"Inklusionswerkzeuge","es":"Herramientas de inclusión"},
    "gm_t14": {"ar":"جاهز للتغيير","en":"Ready to change","fr":"Prêt à changer","de":"Bereit zur Änderung","es":"Listo para cambiar"},
    "gm_t15": {"ar":"بطاقات المشاعر","en":"Feelings cards","fr":"Cartes des émotions","de":"Gefühlskarten","es":"Tarjetas de emociones"},
    "rv_consent_text": {"ar": "أنا ولي أمر الطالب/الطالبة، وأوافق على حفظ اسمه وفصله وبيانات الكتاب المحجوز لتنفيذ الحجز والإعارة من مكتبة المدرسة فقط، وأعلم أن إشعار الحجز قد يصل إلى أمين المكتبة على تطبيق تيليجرام، وأن بيانات الحجز تُحذف من الموقع عند تسليم الكتاب أو إلغاء الحجز أو انتهاء مدته.", "en": "I am the student's guardian and I agree to the storage of the student's name, class and reserved book to carry out the reservation and lending at the school library only. I understand that the reservation notice may reach the librarian on Telegram, and that the reservation data is deleted from the site when the book is handed over, the reservation is cancelled or its period ends.", "fr": "Je suis le tuteur ou la tutrice de l’élève et j’accepte l’enregistrement de son nom, de sa classe et du livre réservé pour la réservation et le prêt à la bibliothèque de l’école uniquement. Je sais que la notification de réservation peut parvenir au bibliothécaire sur Telegram et que les données de réservation sont supprimées du site lors de la remise du livre, de l’annulation de la réservation ou à la fin de son délai.", "de": "Ich bin die Erziehungsberechtigte bzw. der Erziehungsberechtigte der Schülerin oder des Schülers und stimme der Speicherung von Name, Klasse und reserviertem Buch zu, ausschließlich für die Reservierung und Ausleihe in der Schulbibliothek. Mir ist bekannt, dass die Reservierungsbenachrichtigung den Bibliothekar über Telegram erreichen kann und dass die Reservierungsdaten auf der Website gelöscht werden, sobald das Buch ausgehändigt, die Reservierung storniert oder die Frist abgelaufen ist.", "es": "Soy el tutor o la tutora del estudiante y acepto el registro de su nombre, su clase y el libro reservado únicamente para la reserva y el préstamo en la biblioteca escolar. Entiendo que el aviso de reserva puede llegar al bibliotecario por Telegram y que los datos de la reserva se eliminan del sitio cuando se entrega el libro, se cancela la reserva o termina su plazo."},
    "rv_sub": {"ar": "اختر كتابك وسنجهزه لك لاستلامه من المكتبة", "en": "Choose your book and we will prepare it for collection from the library", "fr": "Choisissez votre livre : nous le préparons pour le retrait à la bibliothèque", "de": "Wähle dein Buch: Wir bereiten es zur Abholung in der Bibliothek vor", "es": "Elige tu libro: lo preparamos para que lo recojas en la biblioteca"},
    "rv_h2": {"ar": "حجز كتاب", "en": "Reserve a book", "fr": "Réserver un livre", "de": "Buch reservieren", "es": "Reservar un libro"},
    "rv_book": {"ar": "الكتاب", "en": "Book", "fr": "Livre", "de": "Buch", "es": "Libro"},
    "rv_name": {"ar": "الاسم", "en": "Name", "fr": "Nom", "de": "Name", "es": "Nombre"},
    "rv_grade": {"ar": "الصف", "en": "Grade", "fr": "Niveau", "de": "Klasse", "es": "Grado"},
    "rv_class": {"ar": "الفصل", "en": "Class", "fr": "Classe", "de": "Gruppe", "es": "Grupo"},
    "rv_send": {"ar": "إرسال الحجز", "en": "Send the reservation", "fr": "Envoyer la réservation", "de": "Reservierung senden", "es": "Enviar la reserva"},
    "rv_hint1": {"ar": "الحجز طلب مبدئي: الاسم والفصل فقط، بدون رقم هاتف. يؤكده أمين المكتبة عند حضورك بعد مراجعة المخزون، ويُلغى تلقائيًا بعد ", "en": "A reservation is a first request: name and class only, no phone number. The librarian confirms it when you arrive after checking the stock, and it is cancelled automatically after ", "fr": "La réservation est une demande préalable : nom et classe uniquement, sans numéro de téléphone. Le bibliothécaire la confirme à votre arrivée après vérification du stock, et elle est annulée automatiquement après ", "de": "Eine Reservierung ist eine Voranfrage: nur Name und Klasse, keine Telefonnummer. Die Bibliothek bestätigt sie bei deinem Besuch nach Prüfung des Bestands; sie wird automatisch storniert nach ", "es": "La reserva es una solicitud previa: solo nombre y clase, sin número de teléfono. El bibliotecario la confirma cuando llegues tras revisar el stock, y se cancela automáticamente después de "},
    "rv_hint2": {"ar": " أيام عمل. الحد الأقصى كتابان لكل طالب.", "en": " working days. Maximum two books per student.", "fr": " jours ouvrés. Deux livres maximum par élève.", "de": " Arbeitstagen. Höchstens zwei Bücher pro Schülerin oder Schüler.", "es": " días laborables. Máximo dos libros por alumno."},
    "rv_data": {"ar": "الحجز بيتحفظ في قاعدة بيانات المكتبة على Firebase، وبياناته (اسم الطالب والصف والكتاب) بتوصل لأمين المكتبة على بوت تيليجرام المكتبة عشان يجهّز الكتاب، ومش بتظهر لأي حد تاني. البيانات بتُحذف عند تسليم الكتاب أو إلغاء الحجز أو انتهاء مدته.", "en": "The reservation is stored in the library database on Firebase. Its details (student name, class and book) reach the librarian on the library's Telegram bot so the book can be prepared, and are not shown to anyone else. The data is deleted when the book is handed over, the reservation is cancelled or its period ends.", "fr": "La réservation est enregistrée dans la base de données de la bibliothèque sur Firebase. Ses données (nom de l’élève, classe et livre) parviennent au bibliothécaire via le bot Telegram de la bibliothèque pour préparer le livre, et ne sont montrées à personne d’autre. Les données sont supprimées lors de la remise du livre, de l’annulation de la réservation ou à la fin de son délai.", "de": "Die Reservierung wird in der Bibliotheksdatenbank bei Firebase gespeichert. Ihre Angaben (Name, Klasse und Buch) erreichen den Bibliothekar über den Telegram-Bot der Bibliothek, damit das Buch vorbereitet werden kann, und werden niemand sonst angezeigt. Die Daten werden gelöscht, sobald das Buch ausgehändigt, die Reservierung storniert oder die Frist abgelaufen ist.", "es": "La reserva se guarda en la base de datos de la biblioteca en Firebase. Sus datos (nombre del estudiante, clase y libro) llegan al bibliotecario por el bot de Telegram de la biblioteca para preparar el libro, y no se muestran a nadie más. Los datos se eliminan cuando se entrega el libro, se cancela la reserva o termina su plazo."},
    "rv_done_t": {"ar": "تم تسجيل حجزك", "en": "Your reservation is recorded", "fr": "Votre réservation est enregistrée", "de": "Deine Reservierung ist gespeichert", "es": "Tu reserva está registrada"},
    "rv_again": {"ar": "حجز كتاب آخر", "en": "Reserve another book", "fr": "Réserver un autre livre", "de": "Ein weiteres Buch reservieren", "es": "Reservar otro libro"},
  };
  var TXT4 = {
    "عالم الطفل": "kd_world_t",
    "الأصوات بتعتمد على صوت الجهاز العربي. بعض الأجهزة ممكن تعرض الكلمة بدل الصوت.": "gm_voice_note",
    "الرسومات: Twemoji (حقوق Twitter/X وبرخصة CC-BY 4.0، twemoji.twitter.com). اللعب كله على جهازك، بدون إنترنت وبدون حسابات وبدون أسماء أطفال.": "kd_games_t",
    "مراحل تلوين الحروف": "st_t",
    "→ ركن الأطفال": "kd_back_kids",
    "اختار مرحلة وابدأ التلوين": "st_h1",
    "الحروف مرتبة من الأسهل للأصعب حسب عدد المناطق. تقدر تدخل أي مرحلة.": "st_intro",
    "مرحلة 1": "st_stage1",
    "سهل": "st_easy",
    "0 من 6 حروف": "kd_letters_t",
    "5 منطقة": "kd_disney_s",
    "متوسط": "st_medium",
    "0 من 9 حروف": "kd_start_play",
    "13 منطقة": "kd_pick_letter",
    "14 منطقة": "in_choose_section",
    "15 منطقة": "kd_draw",
    "مرحلة 3": "st_stage3",
    "16 منطقة": "kd_print_sheet",
    "19 منطقة": "kd_print_abc",
    "20 منطقة": "kd_print_nums",
    "مرحلة 4": "st_stage4",
    "تحدّي": "st_hard",
    "0 من 5 حروف": "kd_open_acts",
    "22 منطقة": "kd_open_cards",
    "23 منطقة": "kd_open_sched",
    "26 منطقة": "kd_open_guide",
    "27 منطقة": "kd_open_official",
    "ABC (A-Z) | أوراق العمل المطبوعة": "kd_open_stories",
    "كل أوراق العمل": "kd_all_sheets",
    "الطباعة: مقاس A4 • اجعل «الهوامش» افتراضي وألغِ «الرأس والتذييل»": "ws_print_note",
    "اطبع": "ws_print",
    "تحميل PDF": "ws_pdf",
    "التاريخ:": "ws_date",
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
    "→ الرئيسية": "ft_home_arrow",
    "كل الأنشطة تعمل على الموقع. الورق موجود كزيادة لو حبيت تطبع.": "kd_acts_note",
    "تلوين وألعاب": "kd_colour_games",
    "كوّن كلمة": "kd_make_word",
    "شخصيات": "kd_characters",
    "٢٨ لعبة تعليمية + ٤ أدوات دمج، و٦ ألعاب في قسم الدمج": "kd_games_s",
    "المس اللعبة وابدأ. ثلاثة مستويات في كل لعبة، وبدون إنترنت بعد ما الصفحة تفتح.": "kd_games_note",
    "توصيل الحرف بصورته": "gm_t1",
    "المس الحرف ثم الصورة اللي تبدأ بيه.": "kd_match_s",
    "عدّ واختر الرقم": "kd_count_t",
    "عُدّ الصور واختر الرقم الصح.": "kd_count_s",
    "لعبة الذاكرة": "kd_memory_t",
    "اقلب البطاقات ودوّر على الحرفين المتشابهين.": "kd_memory_s",
    "قراءة ووعي صوتي وعدّ وذاكرة ومتاهة، مع أربع أدوات دمج.": "kd_kg_games_s",
    "افتح كل الألعاب": "kd_open_all_games",
    "رسوماتنا": "kd_our_art",
    "٢٨ صفحة تلوين": "kd_28",
    "تلوين الحروف العربية": "kd_colour_letters",
    "٢٨ حرفًا في أربع مراحل من الأسهل للأصعب. تلوين بلمسة الإصبع أو الفرشاة، بدون إنترنت.": "kd_colour_s",
    "ابدأ التلوين": "kd_start_colour",
    "اختر الحرف وابدأ التلوين.": "kd_pick_letter",
    "شاهد المراحل الأربع": "kd_see_stages",
    "تحب تطبع؟ أوراق العمل جاهزة على A4.": "kd_print_note",
    "نشاط تفاعلي · ٢٦ حرفًا": "kd_act26",
    "المس الحرف اللي الكلمة الإنجليزية بتبدأ بيه. النشاط شغال باللمس على الموبايل وبدون إنترنت.": "kd_first_letter_s",
    "نشاط تفاعلي · ١–١٠": "kd_act10",
    "عُدّ الصور واختر الرقم الصح. الأرقام بالعربي (١ ٢ ٣).": "kd_count_s2",
    "اطبع ورقة الأرقام (١–٢٠)": "kd_print_nums",
    "المس الحروف بالترتيب لتكوين الكلمة. الحرف الغلط بيتهزّ وترجع تختار تاني.": "kd_word_s",
    "نشاط تفاعلي · ٥ جمل": "kd_act5",
    "المس الكلمات بالترتيب لتكوين جملة كاملة، وبعدها تسمعها لو الجهاز فيه صوت عربي.": "kd_sentence_s",
    "اطبع أوراق KG": "kd_count_t",
    "أوراق KG (التمهيدي)": "kd_kg_full",
    "٨ أوراق للطباعة": "kd_8",
    "٨ أوراق A4 للطباعة لمرحلة KG.": "kd_8_s",
    "أوراق اسم مدرستنا": "kd_name_t",
    "٣ أوراق A4 للطباعة.": "kd_3sheets_s",
    "الروابط تفتح الموقع الرسمي لصاحب الشخصية. الصور تبقى على موقعه ولا نحفظها هنا.": "kd_links_note",
    "عالم سمسم: صفحات الأنشطة": "kd_sesame_t",
    "صفحات أنشطة وتلوين من «شارع سمسم» للأطفال.": "kd_sesame_s",
    "افتح الصفحة الرسمية": "kd_open_official",
    "أصدقاء سمسم": "kd_sesame_friends",
    "صفحة تلوين فيها شخصيات سمسم معًا.": "kd_sesame_colour_s",
    "عش الطائر الكبير": "kd_birdnest_t",
    "نشاط رسم وتلوين خفيف للصغار.": "kd_draw_s",
    "ديزني: أوراق تلوين وأنشطة": "kd_disney_t",
    "أوراق تلوين وأنشطة من موقع ديزني الرسمي.": "kd_disney_s",
    "كل الأدوات دي تشتغل على الموقع باللمس، والنسخة الورقية موجودة كزيادة لو حبيت تطبع.": "kd_tools_note",
    "بطاقات التواصل بالصور (PECS)": "kd_pecs_t",
    "٥٦ بطاقة تواصل جاهزة للطباعة، لكل موقف بطاقته.": "kd_56_s",
    "افتح البطاقات": "kd_open_cards",
    "الطفل يضغط «أريد» + الشيء، وتعرض الشاشة الطلب.": "kd_pecs_s",
    "افتح اللوحة": "kd_open_board",
    "قصص قصيرة تتوقّع الموقف وتشرحه قبل ما يحصل.": "kd_stories_s",
    "افتح الأنشطة": "kd_open_acts",
    "ترتيب اليوم بالصور، يتعدّل حسب كل طفل.": "kd_sched_s",
    "افتح الجدول": "kd_open_sched",
    "ألعاب بصرية بدون صوت": "kd_quiet_t",
    "ألعاب صامتة تناسب من يتوتر من الأصوات.": "kd_quiet_s",
    "افتح الألعاب": "kd_open_games",
    "دليل غرفة المصادر: كيف تستخدم كل أداة": "kd_guide_t",
    "لمين كل أداة وإزاي تبدأ بخطوة واحدة، ومتى تحتاج متخصصًا.": "kd_guide_s",
    "↑ العودة لأعلى الصفحة": "ft_top",
    "معًا .. نبني بالمعرفة": "tagline2",
    "عن المكتبة": "ft_about_lib",
    "تواصل مع أمين المكتبة": "ft_contact",
    "جميع الحقوق محفوظة © 2026 · تطوير: محمد حامد": "kd_draw_s",
    "الأسس العلمية التي يقوم عليها الموقع.": "ab_basis_s",
    "الاستراتيجية وراء الموقع": "ab_strategy",
    "الوصول العادل": "ab_equity",
    "المكتبة تقدّم مصادرها للطالب في أي وقت وبأي صيغة.": "ab_sources",
    "الاستكشاف الذاتي": "ab_discovery",
    "الطالب يبحث ويكتشف بنفسه، لا يستقبل فقط.": "kd_3sheets_s",
    "القراءة للمتعة": "ab_reading_fun",
    "القراءة للمتعة كل يوم مرتبطة بنتائج أعلى في اختبارات PISA.": "ab_pisa",
    "الميل إلى الكتاب": "ab_print_motivation",
    "نبدأ من المتعة قبل القراءة، وهذه حصة الكيجي.": "ab_kg",
    "مواعيد المكتبة": "ab_hours_t",
    "أيام استقبال الحجوزات وتسليم الكتب: الاثنين والخميس": "ab_hours",
    "المسابقة أداة تحفيز، لا استراتيجية.": "ab_contest",
    "المصادر:": "kd_back_kids",
    "بلا صوت، بلا وميض، بلا مؤقتات. كل الصور مرسومة محليًا.": "in_quiet_s",
    "المصادر": "in_sources_t",
    "كل الصور مرسومة محليًا (SVG) والموقع بلا صوت وبلا وميض وبلا مؤقتات. المحتوى للمساندة التعليمية ولا يغني عن تقييم متخصص.": "in_disclaimer",
    "ألعاب": "kd_games_t",
    "9 منطقة": "in_motor",
    "11 منطقة": "in_intellectual",
    "Draw something that starts with C  •  ارسم": "in_autism",
    "الألعاب والتلوين يشتغلوا في الصفحة نفسها على الموبايل والكمبيوتر، بدون تسجيل وبدون تطبيق.": "kd_play_note",
    "دمج وأصحاب الهمم": "in_nav_t",
    "حروف عربي": "kd_arabic_letters",
    "أرقام": "kd_nums_t",
    "العب الآن": "kd_play_now",
    "اطبع ورقة ABC": "kd_print_abc",
    "شخصيات من المصدر الرسمي": "kd_characters_s",
    "ارسم وكمّل": "kd_draw",
    "عن الموقع | مكتبة المدرسة": "in_custom",
    "مراجعة الإتاحة": "in_a11y_t",
    "ما فحصناه وما لم نفحصه": "in_audit_t",
    "أصحاب الهمم: أدوات مساعدة": "gm_inclusion",
    "الصف:": "ws_class",
    "العب ولوّن على الموقع": "kd_play_colour_site",
    "افتح الدليل": "kd_open_guide",
    "لوّن عش «بيج بيرد» بألوانك.": "kd_birdnest_s",
    "12 منطقة": "st_h1",
    "كوّن جملة": "kd_make_sentence",
    "أوراق الحروف للطباعة": "kd_letters_t",
    "افتح القصص": "kd_open_stories",
    "أصعب شوية": "ws_print",
    "Draw something that starts with B  •  ارسم": "ws_name",
    "Write the first letter  •  اكتب الحرف الأول": "ws_date",
    "Draw something that starts with P  •  ارسم": "ws_class",
    "Draw something that starts with R  •  ارسم": "ws_print_note",
    "أوراق KG": "kd_kg_t",
    "الاسم:": "ws_name",
    "اطبع الورقة على A4 • ورقة عمل مجانية للأطفال": "ab_strategy",
    "Which letter starts the word? Circle it  •  ما الحرف الأول؟": "ab_discovery",
    "Draw something that starts with X  •  ارسم": "ab_reading_fun",
    "Circle the letter Y y  •  ضع دائرة حول الحرف": "ab_pisa",
    "ركن الأطفال والأنشطة": "kd_kids_corner",
    "لوّن الحروف": "kd_colour_letters2",
    "مسار تمهيدي قبل القراءة: نربط الطفل بالمكتبة من أول سنة، فيعرفها ويحبها قبل ما يتعلم يقرأ.": "kd_prep_s",
    "على استراتيجية «الميل إلى الكتاب» (Print Motivation)، أول مهارات الاستعداد القرائي الست في برنامج Every Child Ready to Read.": "kd_strategy_s",
    "افتح قسم الدمج": "kd_open_inclusion",
    "المحفوظ: الاسم والمادة فقط، ويُحذفان بعد إعلان النتيجة بأسبوع على الأكثر.": "cn_data_teachers",
    "الأسئلة في المادة التي تختارها، تختلف من مشارك لآخر وتتجدد كل أسبوع. لا توجد كتب تكتبها.": "cn_note_teachers",
    "الأسئلة في المادة التي تختارها، تختلف من مشارك لآخر وتتجدد كل أسبوع.": "cn_note_teachers_short",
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
    "أنشطة حسية وخطوات الهدوء": "kd_sensory_t",
    "ابدأ اللعب": "kd_start_play",
    "اختر القسم": "in_choose_section",
    "اسم مدرستنا": "kd_name_t2",
    "اطبع الورقة": "kd_print_sheet",
    "اطبع ورقة كوّن كلمة": "kd_print_word",
    "الأقسام الستة كاملة": "kd_all6",
    "الألعاب البصرية": "kd_visual",
    "الجدول اليومي البصري": "kd_sched_t",
    "العب ولوّن": "kd_play_colour",
    "القصص الاجتماعية": "in_stories_t",
    "بطاقات التواصل بالصور": "in_pecs_t",
    "تلوين": "gm_colouring",
    "تمارين مطابقة وتصنيف وتسلسل وعدّ": "in_exercises_s",
    "تواصل بصري وبطاقات وألعاب صامتة": "in_tools_s",
    "جدول بصري وقصص اجتماعية وركن هدوء": "in_calm_s",
    "خطوات الهدوء": "in_calm_steps",
    "خطوات بسيطة للتهدئة، وتنبيه للي بيحتاج متخصص.": "kd_calm_s",
    "ست ألعاب بلا صوت": "in_six_games",
    "شريط من أربع خطوات": "in_steps4",
    "ضعاف السمع، التوحّد، فرط الحركة، صعوبات التعلّم، إعاقات حركية، ضعف بصري.": "kd_inclusion_list",
    "قصص اجتماعية مصوّرة": "kd_stories_t",
    "كل الألعاب: ٢٨ لعبة": "kd_all_games16",
    "كوّن جملة بالصور": "in_sentence_pics",
    "للمعلم والأم": "in_for_teacher",
    "لوحة التواصل على الشاشة": "in_board_t",
    "مرحلة 2": "st_stage2",
    "نشاط تفاعلي · ١٢ كلمة": "kd_act12",
    "٢٨ صفحة تلوين جاهزة": "kd_28b",
    "٣ أوراق": "kd_3sheets",
    "أدوات تعليم وتواصل لكل طالب، صُمّمت لتناسب احتياجات مختلفة، ولتُستخدم في الفصل وفي البيت.": "in_intro",
    "أدوات للمعلم والأم": "in_teacher_t",
    "أدوات مشتركة": "in_shared_t",
    "أزرار كبيرة وتنقّل بلوحة المفاتيح ومفتاح واحد": "in_a11y_s",
    "إعاقات حركية": "in_motor",
    "إعاقة ذهنية وصعوبات تعلّم": "in_intellectual",
    "التوحّد": "in_autism",
    "تباين عالٍ": "in_contrast",
    "تباين عالٍ وخط كبير ونص بديل": "in_contrast_s",
    "تنقّل بمفتاح واحد": "in_key1",
    "شرح الاستخدام والمصادر وحدودنا": "in_guide_s",
    "فرط الحركة وتشتت الانتباه": "in_adhd",
    "يُخصَّص ويُطبع": "in_custom",
    "أ +": "in_aplus",
    "أ −": "in_aminus",
    "المستويات: المتوسط والصعب بيتفتحوا بعد ٣ جلسات في المستوى اللي قبله، أو المعلم يفتحهم من زر «المعلم» جوه أي لعبة.": "gm_levels_note",
    "مكتبة المدرسة · منهج التربية المكتبية 2026/2027": "cv_sub",
    "كل الصفوف": "cv_all_grades",
    "أهلًا بك .. المكتبة في خدمتك": "cn_welcome_soon",
    "قريبًا": "cn_soon",
    "اقرأ وجاوب أسئلة قصيرة، وأعلى درجة تدخل لوحة الشرف.": "cn_students_s2",
    "المتصدرون هذا الأسبوع": "cn_top_week",
    "لا توجد نتائج بعد هذا الأسبوع. كن أول المشاركين!": "cn_empty",
    "أبطال الأسبوع الماضي": "cn_last_week",
    "المشاركة اختيارية:": "cn_opt_head",
    "يُعرض اسم الطالب وفصله بعد المشاركة، ويُحذفان بطلب ولي الأمر في أي وقت.": "cn_opt_body",
    "الطلاب": "cn_tab_students",
    "المعلمون": "cn_tab_teachers",
    "اسم الكتاب": "cn_book_lbl",
    "المؤلف": "cn_author_lbl",
    "(اختياري)": "cn_opt_suffix",
    "اختر الصف": "cn_pick_grade",
    "اختر المادة": "cn_pick_subject",
    "اختر الفصل": "cn_pick_section",
    "المشاركة في المسابقة": "cn_join",
    "الاسم كما سيظهر في لوحة الشرف": "cn_name_lbl",
    "المادة": "cn_subject_lbl",
    "الصف": "cn_grade_lbl",
    "الفصل": "cn_section_lbl",
    "+ كتاب آخر": "cn_add_book",
    "للعلم:": "cn_fyi",
    "المشاركة اختيارية، وولي الأمر يقدر يطلب حذف الاسم في أي وقت.": "cn_fyi_body",
    "ابدأ الاختبار": "cn_start_quiz",
    "عدد المحاولات اليوم كبير. جرّب غدًا من فضلك.": "cn_daily",
    "تجهيز الأسئلة مزدحم الآن. جرّب بعد دقائق، وإن استمر فجرّب غدًا. لم تُحتسب محاولتك.": "cn_busy",
    "تعذّر تجهيز الأسئلة الآن. جرّب بعد قليل.": "cn_fail",
    "كتب لم نحتسبها:": "cn_review_head",
    "لم نجد أسئلة لكتبك": "cn_notfound",
    "رجوع": "cn_back",
    "الاختبار": "cn_quiz_t",
    "اختر إجابة واحدة لكل سؤال. محاولة واحدة أسبوعيًا لكل مشارك، ولا يمكن إعادة الاختبار قبل السبت القادم.": "cn_quiz_note",
    "لتأكيد مشاركتك أرسل نتيجتك للأمين عبر واتساب ليتواصل معك إن فزت.": "cn_result_note",
    "أرسل نتيجتي للأمين": "cn_send_wa",
    "شارك في مسابقة القراءة": "cn_cta",
    "مسابقة القراءة تبدأ قريبًا": "cn_cta_soon",
    "تفاصيل الكتاب": "bd_details",
    "الاثنين": "wd_mon",
    "الخميس": "wd_thu",
    "أمين المكتبة موجود يومي الاثنين والخميس — تُجهَّز الكتب المحجوزة للاستلام في هذه الأيام": "lib_days",
    "تخطَّ إلى المحتوى": "skip_link",
    "الدمج وذوو الهمم": "in_h1",
    "الرئيسية": "nav_home_dup",
    "ركن الأطفال": "nav_kids_dup",
    "ضعاف السمع": "in_deaf",
    "ضعف بصري": "in_lowvision",
    "مؤشرات في الفصل واستراتيجيات وتنظيم بصري": "in_adhd_s",
    "56 بطاقة للطباعة": "in_56",
    "8 قصص مصوّرة قصيرة": "in_8stories",
    "العودة إلى موقع المكتبة": "back_lib",
    "المسابقة الأسبوعية للمعلمين": "cn_teachers_t",
    "اختر مادتك من القائمة، ويأتيك اختبار من بنك أسئلتك يتجدد كل أسبوع": "cn_teachers_s",
    "المسابقة الأسبوعية لأحسن قارئ": "cn_students_t",
    "اقرأ أي عدد من الكتب (كتاب واحد على الأقل) وجاوب أسئلة قصيرة عنها، وتختلف الأسئلة من طالب لآخر": "cn_students_s",
    "جولة": "gm_round",
    "صعب": "gm_hard",
    "المستوى ده بيتفتح بعد ٣ جلسات في المستوى اللي قبله (": "gm_locked_p",
    "/٣)، أو المعلم يفتحه.": "gm_locked_s",
    "🔓 المعلم: مفتوح": "gm_teacher_open",
    "🔑 المعلم": "gm_teacher_btn",
    "للمعلم أو ولي الأمر:": "gm_teacher_for",
    "جمعت": "gm_collected",
    "نجوم من": "gm_stars_of",
    "الصوت مش متاح على الجهاز ده": "gm_noaudio",
    "دوّر على الصورتين المتشابهتين": "gm_memory_hint",
    "حرّك صباعك من الأرنب للجزرة": "gm_maze_hint",
    "وصّل الحرف بصورته: المس الحرف ثم الصورة": "gm_g1",
    "المس الحرف:": "gm_g2",
    "مين بيبدأ بنفس صوت الصورة دي؟": "gm_g3",
    "الصوت بيشتغل لو الجهاز فيه صوت عربي. لو مفيش، بتظهر كلمة معاها الحرف.": "gm_g4",
    "اسمع الحرف واختار": "gm_g5",
    "إيه الحرف الناقص؟": "gm_g6",
    "وصّل الرقم بعدد الأشياء": "gm_g8",
    "وصّل الصورة بظلها": "gm_g9",
    "مين الدخيل؟ (مش من نفس النوع)": "gm_g10",
    "رتّب الصور: إيه اللي حصل الأول؟": "gm_g11",
    "أداة مساعدة للمعلم وولي الأمر، مش تشخيص ولا علاج. تتعدل حسب كل طفل. بدون أي بيانات شخصية.": "gm_disclaimer",
    "وصلنا": "gm_arrived",
    "حصة": "gm_lesson",
    "فسحة": "gm_break",
    "نشاط": "gm_activity",
    "مكتبة": "gm_library",
    "ماء": "gm_water",
    "حمام": "gm_toilet",
    "أكل": "gm_food",
    "راحة": "gm_rest",
    "مساعدة": "gm_help",
    "أيوه": "gm_yes",
    "لأ": "gm_no",
    "ألعب": "gm_i_play",
    "أنا عايز:": "gm_i_want",
    "أنا عايز": "gm_i_want2",
    "قراءة": "gm_reading",
    "لعب": "gm_play",
    "🏁 خلاص": "gm_done",
    "أداة مساعدة، مش تشخيص ولا علاج. بطاقات الصور تتغير حسب الطفل.": "gm_feel_note",
    "فرحان": "gm_happy",
    "أقول لحد إني فرحان": "gm_happy_act",
    "زعلان": "gm_sad",
    "أطلب حضن أو مكان هادي": "gm_sad_act",
    "متضايق": "gm_upset",
    "آخد نفس عميق وأعدّ لحد ٥": "gm_upset_act",
    "خايف": "gm_afraid",
    "أقف جنب حد أعرفه": "gm_afraid_act",
    "تعبان": "gm_tired",
    "أطلب راحة": "gm_tired_act",
    "متحمس": "gm_excited",
    "أستنى دوري": "gm_excited_act",
    "أنا": "gm_me",
    "ممكن:": "gm_can",
    "صيد الحرف": "gm_t2",
    "مين يبدأ بنفس الصوت؟": "gm_t3",
    "وعي صوتي": "gm_c1",
    "اسمع واختار": "gm_t4",
    "تمييز سمعي": "gm_c2",
    "كلمة ناقصة بالصورة": "gm_t5",
    "استعداد قرائي": "gm_c3",
    "العد": "gm_t6",
    "الرقم والكمية": "gm_t7",
    "ربط عددي": "gm_c4",
    "الأشكال والظلال": "gm_t8",
    "إدراك بصري": "gm_c5",
    "مين الدخيل؟": "gm_t9",
    "تصنيف": "gm_c6",
    "ذاكرة": "gm_c7",
    "إيه اللي حصل الأول؟": "gm_t10",
    "تسلسل": "gm_c8",
    "متاهة بالإصبع": "gm_t11",
    "تآزر بصري حركي": "gm_c9",
    "جدول الصور اليومي": "gm_t12",
    "أدوات الدمج": "gm_t13",
    "جاهز للتغيير": "gm_t14",
    "بطاقات المشاعر": "gm_t15",
    "أنا ولي أمر الطالب/الطالبة، وأوافق على حفظ اسمه وفصله وبيانات الكتاب المحجوز لتنفيذ الحجز والإعارة من مكتبة المدرسة فقط، وأعلم أن إشعار الحجز قد يصل إلى أمين المكتبة على تطبيق تيليجرام، وأن بيانات الحجز تُحذف من الموقع عند تسليم الكتاب أو إلغاء الحجز أو انتهاء مدته.": "rv_consent_text",
  };
  var PRE4 = {
    "الرقم العام: ": "cn_no_prefix",
    "المصدر: مقالة ويكيبيديا («": "cn_src_prefix",
    "الرف: ": "cn_shelf_prefix",
    "تأليف: ": "cn_by_prefix",
    "يعرض ": "cn_showing_prefix",
    "أسبوع ": "cn_week_prefix",
    "جاوب كل الأسئلة قبل التسليم (ناقص سؤال ": "cn_missing_q",
    "أمين المكتبة موجود ": "lib_here_prefix",
    "اسم الكتاب ": "cn_book_prefix",
  };
  var PH4 = {
    "مثال: أحب القصص عن الفضاء والعلماء…": "ai_ph",
    "ابحث عن الكتاب في الفهرس…": "rv_ph_book",
    "اسم الطالب / المعلم": "rv_ph_name",
  };;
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


  var X5 = {
    "rs_title": {ar:"نتائج البحث في فهرس المكتبة",en:"Library catalog search results",fr:"Résultats de recherche du catalogue",de:"Suchergebnisse im Bibliothekskatalog",es:"Resultados de búsqueda del catálogo"},
    "with_instinct": {ar:"بالاشتراك مع Instinct",en:"In partnership with Instinct",fr:"En partenariat avec Instinct",de:"In Partnerschaft mit Instinct",es:"En colaboración con Instinct"},
    "nav_catalog_dup": {ar:"الفهرس",en:"Catalog",fr:"Catalogue",de:"Katalog",es:"Catálogo"},
    "nav_about_site_dup": {ar:"عن الموقع",en:"About the site",fr:"À propos du site",de:"Über die Seite",es:"Sobre el sitio"},
  };
  Object.keys(X5).forEach(function (k) { ['ar','en','fr','de','es'].forEach(function (l) { if (D[l] && X5[k][l]) D[l][k] = X5[k][l]; }); TXT[X5[k].ar] = k; });


  var X6 = {
    "tp_novels": {ar:"روايات",en:"Novels",fr:"Romans",de:"Romane",es:"Novelas"},
    "tp_bio": {ar:"سير ذاتية",en:"Biographies",fr:"Biographies",de:"Biografien",es:"Biografías"},
    "tp_plays": {ar:"مسرحيات",en:"Plays",fr:"Théâtre",de:"Theaterstücke",es:"Obras de teatro"},
    "tp_studies": {ar:"دراسات",en:"Studies",fr:"Études",de:"Studien",es:"Estudios"},
    "tp_articles": {ar:"مقالات",en:"Articles",fr:"Articles",de:"Artikel",es:"Artículos"},
    "tp_poetry": {ar:"شعر",en:"Poetry",fr:"Poésie",de:"Lyrik",es:"Poesía"},
    "tp_children": {ar:"أدب أطفال",en:"Children's literature",fr:"Littérature jeunesse",de:"Kinderliteratur",es:"Literatura infantil"},
    "tp_from_lib": {ar:"من المكتبة",en:"From the library",fr:"De la bibliothèque",de:"Aus der Bibliothek",es:"De la biblioteca"},
    "dm_note": {ar:"بيانات تجريبية لعرض الأقسام — تُستبدل بكتالوج المكتبة الرسمي",en:"Sample data to show the sections — it will be replaced by the official library catalog",fr:"Données d exemple pour présenter les sections — elles seront remplacées par le catalogue officiel",de:"Beispieldaten für die Bereiche — sie werden durch den offiziellen Katalog ersetzt",es:"Datos de ejemplo para mostrar las secciones — se sustituirán por el catálogo oficial"},
    "dm_short": {ar:"بيانات تجريبية",en:"Sample data",fr:"Données d exemple",de:"Beispieldaten",es:"Datos de ejemplo"},
    "cat_updating": {ar:"الفهرس قيد التحديث — تابعنا قريباً.",en:"The catalog is being updated — check back soon.",fr:"Le catalogue est en cours de mise à jour — revenez bientôt.",de:"Der Katalog wird aktualisiert — schau bald wieder vorbei.",es:"El catálogo se está actualizando — vuelve pronto."},
    "cat_noresults": {ar:"لا توجد نتائج مطابقة — جرّب كلمة أخرى.",en:"No matching results — try another word.",fr:"Aucun résultat — essayez un autre mot.",de:"Keine Treffer — versuche ein anderes Wort.",es:"Sin resultados — prueba otra palabra."},
    "st1": {ar:"المكتبة ... قلب المدرسة",en:"The library ... the heart of the school",fr:"La bibliothèque ... le cœur de l école",de:"Die Bibliothek ... das Herz der Schule",es:"La biblioteca ... el corazón de la escuela"},
    "st2": {ar:"ومنبع المعرفة",en:"and the source of knowledge",fr:"et la source du savoir",de:"und die Quelle des Wissens",es:"y la fuente del saber"},
    "st3": {ar:"كتب المكتبة",en:"Library books",fr:"Livres de la bibliothèque",de:"Bücher der Bibliothek",es:"Libros de la biblioteca"},
  };
  Object.keys(X6).forEach(function (k) { ['ar','en','fr','de','es'].forEach(function (l) { if (D[l] && X6[k][l]) D[l][k] = X6[k][l]; }); TXT[X6[k].ar] = k; });
  var X7 = {
    "ic_sorry": {ar:"آسف",en:"Sorry",fr:"Pardon",de:"Entschuldigung",es:"Perdón"},
    "ic_stop": {ar:"أتوقف",en:"I stop",fr:"Je m arrête",de:"Ich höre auf",es:"Me detengo"},
    "ic_need": {ar:"أحتاج",en:"I need",fr:"J ai besoin",de:"Ich brauche",es:"Necesito"},
    "ic_want": {ar:"أريد",en:"I want",fr:"Je veux",de:"Ich möchte",es:"Quiero"},
    "ic_basic": {ar:"أساسية",en:"Core",fr:"De base",de:"Basis",es:"Básicas"},
    "ic_break_req": {ar:"أطلب استراحة",en:"I ask for a break",fr:"Je demande une pause",de:"Ich bitte um eine Pause",es:"Pido un descanso"},
    "ic_again": {ar:"أعد من فضلك",en:"Again, please",fr:"Encore, s il te plaît",de:"Noch einmal, bitte",es:"Otra vez, por favor"},
    "ic_ready": {ar:"أعود حين أكون جاهزًا",en:"I come back when I am ready",fr:"Je reviens quand je suis prêt",de:"Ich komme zurück, wenn ich bereit bin",es:"Vuelvo cuando estoy listo"},
    "ic_more": {ar:"أكثر",en:"More",fr:"Plus",de:"Mehr",es:"Más"},
    "ic_pain": {ar:"ألم",en:"Pain",fr:"Douleur",de:"Schmerz",es:"Dolor"},
    "ic_colours": {ar:"ألوان",en:"Colours",fr:"Couleurs",de:"Farben",es:"Colores"},
    "ic_deaf": {ar:"أنا ضعيف السمع",en:"I am hard of hearing",fr:"Je suis malentendant",de:"Ich bin schwerhörig",es:"Soy hipoacúsico"},
    "ic_call_mate": {ar:"أنادي زميلي",en:"I call my classmate",fr:"J appelle mon camarade",de:"Ich rufe meinen Mitschüler",es:"Llamo a mi compañero"},
    "ic_you": {ar:"أنت",en:"You",fr:"Toi",de:"Du",es:"Tú"},
    "ic_breathe": {ar:"أهدأ وآخذ نفسًا",en:"I calm down and take a breath",fr:"Je me calme et je respire",de:"Ich beruhige mich und atme",es:"Me calmo y respiro"},
    "ic_find_pair": {ar:"ابحث عن الصورة المطابقة",en:"Find the matching picture",fr:"Trouve l image identique",de:"Finde das gleiche Bild",es:"Encuentra la imagen igual"},
    "ic_find_pair2": {ar:"ابحث عن الصورة المطابقة.",en:"Find the matching picture.",fr:"Trouve l image identique.",de:"Finde das gleiche Bild.",es:"Encuentra la imagen igual."},
    "ic_pick_diff": {ar:"اختر الصورة المختلفة.",en:"Choose the different picture.",fr:"Choisis l image différente.",de:"Wähle das andere Bild.",es:"Elige la imagen diferente."},
    "ic_pick_card": {ar:"اختر بطاقة",en:"Pick a card",fr:"Choisis une carte",de:"Wähle eine Karte",es:"Elige una tarjeta"},
    "ic_rest": {ar:"استراحة",en:"Break",fr:"Pause",de:"Pause",es:"Descanso"},
    "ic_print_strip": {ar:"اطبع الشريط",en:"Print the strip",fr:"Imprimer la bande",de:"Streifen drucken",es:"Imprimir la tira"},
    "ic_print_blank": {ar:"اطبع فارغًا",en:"Print blank",fr:"Imprimer vide",de:"Leer drucken",es:"Imprimir en blanco"},
    "ic_print_all": {ar:"اطبع كل البطاقات",en:"Print all cards",fr:"Imprimer toutes les cartes",de:"Alle Karten drucken",es:"Imprimir todas las tarjetas"},
    "ic_print_as_is": {ar:"اطبع كما هو",en:"Print as it is",fr:"Imprimer tel quel",de:"So drucken",es:"Imprimir tal cual"},
    "ic_read_pick": {ar:"اقرأ واختر الكلمة المناسبة.",en:"Read and choose the right word.",fr:"Lis et choisis le bon mot.",de:"Lies und wähle das richtige Wort.",es:"Lee y elige la palabra correcta."},
    "ic_write_me": {ar:"اكتب لي",en:"Write to me",fr:"Écris-moi",de:"Schreib mir",es:"Escríbeme"},
    "ic_now_next": {ar:"الآن ثم بعد ذلك",en:"Now, then next",fr:"Maintenant, puis après",de:"Jetzt, dann danach",es:"Ahora, luego después"},
    "ic_queue_line": {ar:"الأطفال يقفون في صف واحد.",en:"The children stand in one line.",fr:"Les enfants se tiennent en une seule file.",de:"Die Kinder stehen in einer Reihe.",es:"Los niños se ponen en una fila."},
    "ic_quiet_games": {ar:"الألعاب البصرية الصامتة",en:"Silent visual games",fr:"Jeux visuels silencieux",de:"Stille visuelle Spiele",es:"Juegos visuales silenciosos"},
    "ic_permission": {ar:"الاستئذان",en:"Asking permission",fr:"Demander la permission",de:"Um Erlaubnis bitten",es:"Pedir permiso"},
    "ic_join_play": {ar:"الاشتراك في اللعب",en:"Joining in play",fr:"Participer au jeu",de:"Beim Spielen mitmachen",es:"Unirse al juego"},
    "ic_cards": {ar:"البطاقات",en:"The cards",fr:"Les cartes",de:"Die Karten",es:"Las tarjetas"},
    "ic_home": {ar:"البيت",en:"Home",fr:"Maison",de:"Zuhause",es:"Casa"},
    "ic_sorting": {ar:"التصنيف",en:"Sorting",fr:"Tri",de:"Sortieren",es:"Clasificar"},
    "ic_visual_org": {ar:"التنظيم البصري",en:"Visual organisation",fr:"Organisation visuelle",de:"Visuelle Ordnung",es:"Organización visual"},
    "ic_visual_sched": {ar:"الجدول البصري",en:"Visual schedule",fr:"Planning visuel",de:"Bildplan",es:"Horario visual"},
    "ic_everyone": {ar:"الجميع",en:"Everyone",fr:"Tout le monde",de:"Alle",es:"Todos"},
    "ic_bus": {ar:"الحافلة",en:"Bus",fr:"Bus",de:"Bus",es:"Autobús"},
    "ic_queue": {ar:"الطابور",en:"Lining up",fr:"File d attente",de:"Anstehen",es:"Hacer fila"},
    "ic_count_objects": {ar:"العدّ بالأشياء",en:"Counting things",fr:"Compter les objets",de:"Dinge zählen",es:"Contar objetos"},
    "ic_catalog": {ar:"الفهرس",en:"Catalog",fr:"Catalogue",de:"Katalog",es:"Catálogo"},
    "ic_list": {ar:"القائمة",en:"List",fr:"Liste",de:"Liste",es:"Lista"},
    "ic_photo_stories": {ar:"القصص الاجتماعية المصوّرة",en:"Illustrated social stories",fr:"Histoires sociales illustrées",de:"Illustrierte soziale Geschichten",es:"Historias sociales ilustradas"},
    "ic_library": {ar:"المكتبة",en:"Library",fr:"Bibliothèque",de:"Bibliothek",es:"Biblioteca"},
    "ic_wait": {ar:"انتظر",en:"Wait",fr:"Attends",de:"Warte",es:"Espera"},
    "ic_finished": {ar:"انتهيت",en:"Finished",fr:"Terminé",de:"Fertig",es:"Terminado"},
    "ic_look_at_me": {ar:"انظر إليّ",en:"Look at me",fr:"Regarde-moi",de:"Schau mich an",es:"Mírame"},
    "ic_by_sign": {ar:"بالإشارة",en:"By signing",fr:"Par signes",de:"Mit Gebärden",es:"Con señas"},
    "ic_slowly": {ar:"ببطء",en:"Slowly",fr:"Lentement",de:"Langsam",es:"Despacio"},
    "ic_comm_cards": {ar:"بطاقات التواصل",en:"Communication cards",fr:"Cartes de communication",de:"Kommunikationskarten",es:"Tarjetas de comunicación"},
    "ic_blank_cards": {ar:"بطاقات فارغة",en:"Blank cards",fr:"Cartes vides",de:"Leere Karten",es:"Tarjetas en blanco"},
    "ic_control": {ar:"تحكم",en:"Control",fr:"Contrôle",de:"Steuerung",es:"Control"},
    "ic_back": {ar:"تراجع",en:"Back",fr:"Retour",de:"Zurück",es:"Volver"},
    "ic_sequencing": {ar:"ترتيب الأحداث",en:"Sequencing",fr:"Séquence",de:"Reihenfolge",es:"Secuencia"},
    "ic_one_step": {ar:"تعليمات بخطوة واحدة",en:"One-step instructions",fr:"Consignes en une étape",de:"Anweisungen in einem Schritt",es:"Instrucciones de un paso"},
    "ic_self_check": {ar:"تقييم ذاتي",en:"Self-check",fr:"Auto-évaluation",de:"Selbstkontrolle",es:"Autoevaluación"},
    "ic_keyboard": {ar:"تنقّل بلوحة المفاتيح",en:"Keyboard navigation",fr:"Navigation au clavier",de:"Tastaturbedienung",es:"Navegación por teclado"},
    "ic_communicate": {ar:"تواصل",en:"Communication",fr:"Communication",de:"Kommunikation",es:"Comunicación"},
    "ic_stop2": {ar:"توقف",en:"Stop",fr:"Stop",de:"Stopp",es:"Para"},
    "ic_day_sched": {ar:"جدول اليوم",en:"The day schedule",fr:"Le planning du jour",de:"Der Tagesplan",es:"El horario del día"},
    "ic_try_board": {ar:"جرّب لوحة التواصل على الشاشة",en:"Try the communication board on screen",fr:"Essayez le tableau de communication à l écran",de:"Probiere die Kommunikationstafel am Bildschirm",es:"Prueba el tablero de comunicación en pantalla"},
    "ic_sad": {ar:"حزين",en:"Sad",fr:"Triste",de:"Traurig",es:"Triste"},
    "ic_bag": {ar:"حقيبة",en:"Bag",fr:"Sac",de:"Tasche",es:"Mochila"},
    "ic_toilet": {ar:"حمّام",en:"Toilet",fr:"Toilettes",de:"Toilette",es:"Baño"},
    "ic_afraid": {ar:"خائف",en:"Afraid",fr:"Effrayé",de:"Ängstlich",es:"Asustado"},
    "ic_my_turn": {ar:"دوري",en:"My turn",fr:"Mon tour",de:"Ich bin dran",es:"Mi turno"},
    "ic_maybe": {ar:"ربما",en:"Maybe",fr:"Peut-être",de:"Vielleicht",es:"Quizás"},
    "ic_put_order": {ar:"رتّب الأحداث",en:"Put in order",fr:"Remets dans l ordre",de:"In Reihenfolge bringen",es:"Pon en orden"},
    "ic_order_pics": {ar:"رتّب صور القصة.",en:"Put the story pictures in order.",fr:"Remets les images de l histoire dans l ordre.",de:"Bringe die Bilder der Geschichte in Reihenfolge.",es:"Ordena las imágenes de la historia."},
    "ic_six_games": {ar:"ست ألعاب بلا صوت وبلا مؤقّت",en:"Six games without sound and without a timer",fr:"Six jeux sans son et sans minuteur",de:"Sechs Spiele ohne Ton und ohne Timer",es:"Seis juegos sin sonido y sin temporizador"},
    "ic_happy": {ar:"سعيد",en:"Happy",fr:"Content",de:"Fröhlich",es:"Contento"},
    "ic_thanks": {ar:"شكرًا",en:"Thank you",fr:"Merci",de:"Danke",es:"Gracias"},
    "ic_queue2": {ar:"طابور",en:"Queue",fr:"File",de:"Reihe",es:"Fila"},
    "ic_food": {ar:"طعام",en:"Food",fr:"Manger",de:"Essen",es:"Comida"},
    "ic_count_pick": {ar:"عدّ الأشياء واختر الرقم.",en:"Count the things and choose the number.",fr:"Compte les objets et choisis le nombre.",de:"Zähle die Dinge und wähle die Zahl.",es:"Cuenta los objetos y elige el número."},
    "ic_angry": {ar:"غاضب",en:"Angry",fr:"En colère",de:"Wütend",es:"Enfadado"},
    "ic_wash": {ar:"غسل اليدين",en:"Washing hands",fr:"Se laver les mains",de:"Hände waschen",es:"Lavarse las manos"},
    "ic_idea": {ar:"فكرة",en:"Idea",fr:"Idée",de:"Idee",es:"Idea"},
    "ic_pen": {ar:"قلم",en:"Pen",fr:"Stylo",de:"Stift",es:"Bolígrafo"},
    "ic_book": {ar:"كتاب",en:"Book",fr:"Livre",de:"Buch",es:"Libro"},
    "ic_ask_help": {ar:"كيف أطلب المساعدة",en:"How do I ask for help",fr:"Comment demander de l aide",de:"Wie ich um Hilfe bitte",es:"Cómo pedir ayuda"},
    "ic_how_use": {ar:"كيف تستخدم كل أداة",en:"How to use every tool",fr:"Comment utiliser chaque outil",de:"Wie jedes Werkzeug genutzt wird",es:"Cómo usar cada herramienta"},
    "ic_no_cards": {ar:"لم تختر بطاقات بعد.",en:"No cards chosen yet.",fr:"Aucune carte choisie.",de:"Noch keine Karten gewählt.",es:"Aún no hay tarjetas elegidas."},
    "ic_board": {ar:"لوحة التواصل",en:"The communication board",fr:"Le tableau de communication",de:"Die Kommunikationstafel",es:"El tablero de comunicación"},
    "ic_tired": {ar:"متعب",en:"Tired",fr:"Fatigué",de:"Müde",es:"Cansado"},
    "ic_school": {ar:"مدرسة",en:"School",fr:"École",de:"Schule",es:"Escuela"},
    "ic_confused": {ar:"مرتبك",en:"Confused",fr:"Perdu",de:"Verwirrt",es:"Confundido"},
    "ic_hello": {ar:"مرحبًا",en:"Hello",fr:"Bonjour",de:"Hallo",es:"Hola"},
    "ic_clear_all": {ar:"مسح الكل",en:"Clear all",fr:"Tout effacer",de:"Alles löschen",es:"Borrar todo"},
    "ic_feelings": {ar:"مشاعر",en:"Feelings",fr:"Émotions",de:"Gefühle",es:"Emociones"},
    "ic_matching": {ar:"مطابقة",en:"Matching",fr:"Association",de:"Zuordnung",es:"Asociación"},
    "ic_match_pics": {ar:"مطابقة الصور",en:"Picture matching",fr:"Association d images",de:"Bilder zuordnen",es:"Asociar imágenes"},
    "ic_scissors": {ar:"مقص",en:"Scissors",fr:"Ciseaux",de:"Schere",es:"Tijeras"},
    "ic_please": {ar:"من فضلك",en:"Please",fr:"S il te plaît",de:"Bitte",es:"Por favor"},
    "ic_share": {ar:"نتشارك",en:"We share",fr:"Nous partageons",de:"Wir teilen",es:"Compartimos"},
    "ic_yes": {ar:"نعم",en:"Yes",fr:"Oui",de:"Ja",es:"Sí"},
    "ic_play_together": {ar:"نلعب معًا",en:"We play together",fr:"Nous jouons ensemble",de:"Wir spielen zusammen",es:"Jugamos juntos"},
    "ic_sleep": {ar:"نوم",en:"Sleep",fr:"Sommeil",de:"Schlafen",es:"Dormir"},
    "ic_quiet": {ar:"هدوء",en:"Quiet",fr:"Calme",de:"Ruhe",es:"Silencio"},
    "ic_school_meal": {ar:"وجبة المدرسة",en:"School meal",fr:"Repas scolaire",de:"Schulessen",es:"Comida escolar"},
    "ic_paper": {ar:"ورقة",en:"Paper",fr:"Feuille",de:"Papier",es:"Papel"},
  };
  Object.keys(X7).forEach(function (k) { ['ar','en','fr','de','es'].forEach(function (l) { if (D[l] && X7[k][l]) D[l][k] = X7[k][l]; }); TXT[X7[k].ar] = k; });

  var X8 = {
    "footer_school": {ar:"مدرسة مكة المكرمة الرسمية للغات",en:"Makkah Official Language School",fr:"École officielle de langues de La Mecque",de:"Offizielle Sprachschule Mekka",es:"Escuela Oficial de Idiomas de La Meca"}
  };
  Object.keys(X8).forEach(function (k) { ['ar','en','fr','de','es'].forEach(function (l) { if (D[l] && X8[k][l]) D[l][k] = X8[k][l]; }); TXT[X8[k].ar] = k; });

  var X9 = {
    "about_sources_lbl": {ar:"المصادر:",en:"Sources:",fr:"Sources :",de:"Quellen:",es:"Fuentes:"}
  };
  Object.keys(X9).forEach(function (k) { ['ar','en','fr','de','es'].forEach(function (l) { if (D[l] && X9[k][l]) D[l][k] = X9[k][l]; }); TXT[X9[k].ar] = k; });

  var X10 = {
    "ic_no": {ar:"لا",en:"No",fr:"Non",de:"Nein",es:"No"},
    "ic_social_h": {ar:"اجتماعية",en:"Social",fr:"Social",de:"Sozial",es:"Social"},
    "ic_not_understood": {ar:"لم أفهم",en:"I don't understand",fr:"Je ne comprends pas",de:"Ich verstehe nicht",es:"No entiendo"},
    "cards_lead": {ar:"56 بطاقة مرسومة بأسلوب بطاقات PECS: صورة واحدة واضحة وكلمة واحدة. اطبعها على ورق A4 (12 بطاقة في الصفحة)، ثم قصّها وغلّفها.",en:"56 cards drawn in PECS style: one clear picture and one word. Print them on A4 paper (12 cards per page), then cut and laminate them.",fr:"56 cartes dessinées dans le style PECS : une image claire et un mot. Imprimez-les sur du papier A4 (12 cartes par page), puis découpez et plastifiez.",de:"56 Karten im PECS-Stil: ein klares Bild und ein Wort. Auf A4 drucken (12 Karten pro Seite), dann schneiden und laminieren.",es:"56 tarjetas dibujadas al estilo PECS: una imagen clara y una palabra. Imprímelas en papel A4 (12 tarjetas por página), luego recórtalas y plastifícalas."},
    "cards_hcp_btn": {ar:"نسخة تباين عالٍ للطباعة",en:"High-contrast print version",fr:"Version imprimable à fort contraste",de:"Druckversion mit hohem Kontrast",es:"Versión imprimible de alto contraste"},
    "cards_order": {ar:"ترتيب الطباعة: صفحات حسب الفئة (أساسية، تحكم، مشاعر، مدرسة، اجتماعية، تواصل) وفي آخرها صفحة بطاقات فارغة تكتب عليها كلمة جديدة أو تلصق صورة حقيقية لطفلك.",en:"Print order: one page set per category (basics, control, feelings, school, social, communication), and a blank card page at the end for a new word or a real photo of your child.",fr:"Ordre d impression : des pages par catégorie (bases, contrôle, émotions, école, social, communication) et, à la fin, une page de cartes vierges pour un nouveau mot ou une vraie photo de votre enfant.",de:"Druckreihenfolge: Seiten nach Kategorie (Basis, Kontrolle, Gefühle, Schule, Sozial, Kommunikation) und am Ende eine Seite mit leeren Karten für ein neues Wort oder ein echtes Foto Ihres Kindes.",es:"Orden de impresión: páginas por categoría (básicas, control, emociones, escuela, social, comunicación) y al final una página de tarjetas en blanco para una palabra nueva o una foto real de tu hijo."}
  };
  Object.keys(X10).forEach(function (k) { ['ar','en','fr','de','es'].forEach(function (l) { if (D[l] && X10[k][l]) D[l][k] = X10[k][l]; }); TXT[X10[k].ar] = k; });

  var X11 = {
    "dp_001": {ar:"شريط من أربع خطوات يُطبع ويُعلّق في ركن الهدوء. يُقرأ مع الطفل وهو هادئ، لا وقت الانفعال.",en:"A four-step strip to print and hang in the calm corner. Read it with the child while calm, not in the middle of a meltdown.",fr:"Une bande de quatre étapes à imprimer et à afficher dans le coin calme. À lire avec l enfant quand il est calme, pas pendant la crise.",de:"Ein Streifen mit vier Schritten zum Ausdrucken und Aufhängen in der Ruheecke. Mit dem Kind lesen, wenn es ruhig ist, nicht mitten im Ausbruch.",es:"Una tira de cuatro pasos para imprimir y colgar en el rincón de calma. Se lee con el niño cuando está tranquilo, no durante el berrinche."},
    "dp_002": {ar:"اضغط البطاقات لتكوين جملة قصيرة، ثم اعرض الشاشة للمعلم أو الأم. لا يوجد صوت: الجملة مكتوبة ومصوّرة.",en:"Tap the cards to build a short sentence, then show the screen to the teacher or mother. There is no sound: the sentence is written and pictured.",fr:"Touchez les cartes pour former une phrase courte, puis montrez l écran à l enseignant ou à la mère. Pas de son : la phrase est écrite et illustrée.",de:"Tippe die Karten an, um einen kurzen Satz zu bilden, und zeige den Bildschirm der Lehrkraft oder der Mutter. Kein Ton: der Satz ist geschrieben und bebildert.",es:"Toca las tarjetas para formar una frase corta y muestra la pantalla al docente o a la madre. Sin sonido: la frase está escrita e ilustrada."},
    "dp_003": {ar:"مثال: «أريد» ثم «ماء». أو «أنا» ثم «أحتاج» ثم «استراحة».",en:"Example: I want, then water. Or I, then need, then a break.",fr:"Exemple : Je veux, puis eau. Ou moi, puis besoin, puis une pause.",de:"Beispiel: Ich möchte, dann Wasser. Oder ich, dann brauchen, dann eine Pause.",es:"Ejemplo: Quiero, luego agua. O yo, luego necesito, luego un descanso."},
    "dp_004": {ar:"جملتي",en:"My sentence",fr:"Ma phrase",de:"Mein Satz",es:"Mi frase"},
    "dp_005": {ar:"عرض بملء الشاشة",en:"Full-screen view",fr:"Affichage plein écran",de:"Vollbildansicht",es:"Vista a pantalla completa"},
    "dp_006": {ar:"ست ألعاب بدون أي صوت وبدون مؤقت. كل لعبة لها مستويان، والأخطاء لا تُحتسب ولا تُسجَّل.",en:"Six games with no sound and no timer. Each game has two levels, and mistakes are neither counted nor recorded.",fr:"Six jeux sans son et sans minuteur. Chaque jeu a deux niveaux, et les erreurs ne sont ni comptées ni enregistrées.",de:"Sechs Spiele ohne Ton und ohne Timer. Jedes Spiel hat zwei Stufen, Fehler werden weder gezählt noch gespeichert.",es:"Seis juegos sin sonido y sin temporizador. Cada juego tiene dos niveles, y los errores no se cuentan ni se registran."},
    "dp_007": {ar:"أين المختلف؟",en:"Which one is different?",fr:"Lequel est différent ?",de:"Was ist anders?",es:"¿Cuál es diferente?"},
    "dp_008": {ar:"ضع الصورة في مجموعتها.",en:"Put the picture in its group.",fr:"Placez l image dans son groupe.",de:"Ordne das Bild seiner Gruppe zu.",es:"Pon la imagen en su grupo."},
    "dp_009": {ar:"الكلمة والصورة",en:"Word and picture",fr:"Le mot et l image",de:"Wort und Bild",es:"Palabra e imagen"},
    "dp_010": {ar:"الأزرار كبيرة، وتعمل بالفأرة أو اللمس أو لوحة المفاتيح (Tab ثم Enter)، أو بمفتاح واحد: فعّل «تنقّل بمفتاح واحد» من الشريط أعلى الصفحة، ثم Space للانتقال بين الاختيارات وEnter للاختيار.",en:"The buttons are large and work with a mouse, touch or keyboard (Tab then Enter), or with a single switch: turn on one-key navigation from the bar at the top of the page, then Space to move between choices and Enter to choose.",fr:"Les boutons sont grands et fonctionnent à la souris, au toucher ou au clavier (Tab puis Entrée), ou avec un contacteur unique : activez la navigation à une touche depuis la barre en haut de la page, puis Espace pour passer d un choix à l autre et Entrée pour choisir.",de:"Die Tasten sind groß und funktionieren mit Maus, Touch oder Tastatur (Tab, dann Enter) oder mit einem einzelnen Taster: Aktiviere die Ein-Tasten-Navigation in der Leiste oben, dann Space zum Wechseln und Enter zum Auswählen.",es:"Los botones son grandes y funcionan con ratón, tacto o teclado (Tab y luego Enter), o con un pulsador único: activa la navegación con una tecla desde la barra superior, luego Espacio para pasar entre opciones y Enter para elegir."},
    "dp_011": {ar:"اضغط على أي خانة لاختيار بطاقة. يُحفظ الجدول على هذا الجهاز فقط. للطباعة الفارغة اضغط «اطبع فارغًا» ثم الصق البطاقات المطبوعة.",en:"Tap any slot to choose a card. The schedule is saved on this device only. To print a blank one, press print blank and then stick the printed cards on.",fr:"Touchez une case pour choisir une carte. Le planning est enregistré sur cet appareil uniquement. Pour imprimer une version vierge, appuyez sur imprimer vierge puis collez les cartes imprimées.",de:"Tippe ein Feld an, um eine Karte zu wählen. Der Plan wird nur auf diesem Gerät gespeichert. Für eine leere Version auf Leer drucken tippen und dann die gedruckten Karten aufkleben.",es:"Toca una casilla para elegir una tarjeta. El horario se guarda solo en este dispositivo. Para imprimir uno en blanco, pulsa imprimir en blanco y pega las tarjetas impresas."},
    "dp_012": {ar:"امسح الجدول",en:"Clear the schedule",fr:"Effacer le planning",de:"Plan löschen",es:"Borrar el horario"},
    "dp_013": {ar:"الآن",en:"Now",fr:"Maintenant",de:"Jetzt",es:"Ahora"},
    "dp_014": {ar:"اضغط لاختيار بطاقة",en:"Tap to choose a card",fr:"Touchez pour choisir une carte",de:"Tippen, um eine Karte zu wählen",es:"Toca para elegir una tarjeta"},
    "dp_015": {ar:"بعد ذلك",en:"Then",fr:"Ensuite",de:"Danach",es:"Después"},
    "dp_016": {ar:"طريقة الاستخدام:",en:"How to use it:",fr:"Mode d emploi :",de:"So wird es benutzt:",es:"Cómo usarlo:"},
    "dp_017": {ar:"ابدأ بثلاث خانات فقط، ثم زدها حسب قدرة الطفل. بعد كل نشاط يضع الطفل علامة ✓ بنفسه أو ينقل البطاقة إلى «انتهى». حذّر مسبقًا (بصورة أو ورقة) قبل أي تغيير في الجدول.",en:"Start with three slots only, then add more as the child manages. After each activity the child ticks it or moves the card to done. Warn in advance (with a picture or a slip of paper) before any change to the schedule.",fr:"Commencez avec trois cases seulement, puis ajoutez-en selon les capacités de l enfant. Après chaque activité, l enfant coche lui-même ou déplace la carte vers terminé. Prévenez à l avance (par une image ou un papier) avant tout changement du planning.",de:"Beginne mit nur drei Feldern und erweitere sie nach den Möglichkeiten des Kindes. Nach jeder Aktivität hakt das Kind selbst ab oder legt die Karte auf fertig. Vor jeder Änderung am Plan vorher ankündigen (mit Bild oder Zettel).",es:"Empieza con tres casillas solo y añade más según lo que logre el niño. Tras cada actividad, el niño marca ✓ él mismo o mueve la tarjeta a terminado. Avisa con antelación (con una imagen o un papel) antes de cualquier cambio en el horario."},
    "dp_018": {ar:"8 قصص قصيرة عن مواقف مدرسية. كل قصة صفحة واحدة، وفي كل صورة جملة واحدة بخط كبير، ولا شيء فيها يعتمد على الصوت.",en:"8 short stories about school situations. Each story is one page, each picture has one sentence in large type, and nothing depends on sound.",fr:"8 histoires courtes sur des situations scolaires. Chaque histoire tient sur une page, chaque image a une phrase en gros caractères, et rien ne dépend du son.",de:"8 kurze Geschichten über Schulsituationen. Jede Geschichte ist eine Seite, jedes Bild hat einen Satz in großer Schrift, und nichts hängt vom Ton ab.",es:"8 historias cortas sobre situaciones escolares. Cada historia ocupa una página, cada imagen lleva una frase en letra grande, y nada depende del sonido."},
    "dp_019": {ar:"قصة عن الوقوف في الطابور قبل الدخول إلى الفصل.",en:"A story about standing in line before entering the classroom.",fr:"Une histoire sur la file d attente avant d entrer en classe.",de:"Eine Geschichte über das Anstehen vor dem Klassenraum.",es:"Una historia sobre hacer fila antes de entrar al aula."},
    "dp_020": {ar:"قصة عن اختيار كتاب والجلوس في المكتبة.",en:"A story about choosing a book and sitting in the library.",fr:"Une histoire sur le choix d un livre et le fait de s asseoir à la bibliothèque.",de:"Eine Geschichte über das Aussuchen eines Buchs und das Sitzen in der Bibliothek.",es:"Una historia sobre elegir un libro y sentarse en la biblioteca."},
    "dp_021": {ar:"قصة عن طلب الخروج من الفصل بطريقة هادئة وواضحة.",en:"A story about asking to leave the classroom in a calm, clear way.",fr:"Une histoire sur la demande de sortir de classe de façon calme et claire.",de:"Eine Geschichte darüber, ruhig und klar zu fragen, das Klassenzimmer zu verlassen.",es:"Una historia sobre pedir salir del aula de forma tranquila y clara."},
    "dp_022": {ar:"قصة عن الانضمام إلى زملاء يلعبون في الاستراحة.",en:"A story about joining classmates who are playing at break.",fr:"Une histoire sur le fait de rejoindre des camarades qui jouent à la récréation.",de:"Eine Geschichte darüber, sich in der Pause zu spielenden Mitschülern zu gesellen.",es:"Una historia sobre unirse a compañeros que juegan en el recreo."},
    "dp_023": {ar:"قصة عن طلب المساعدة عندما لا أعرف ماذا أفعل.",en:"A story about asking for help when I do not know what to do.",fr:"Une histoire sur le fait de demander de l aide quand je ne sais pas quoi faire.",de:"Eine Geschichte darüber, um Hilfe zu bitten, wenn ich nicht weiß, was ich tun soll.",es:"Una historia sobre pedir ayuda cuando no sé qué hacer."},
    "dp_024": {ar:"عندما لا أفهم",en:"When I do not understand",fr:"Quand je ne comprends pas",de:"Wenn ich nicht verstehe",es:"Cuando no entiendo"},
    "dp_025": {ar:"قصة لضعاف السمع: ماذا أفعل إذا لم أفهم ما قيل.",en:"A story for children with hearing loss: what to do if I did not understand what was said.",fr:"Une histoire pour les enfants malentendants : que faire si je n ai pas compris ce qui a été dit.",de:"Eine Geschichte für Kinder mit Hörverlust: was tun, wenn ich nicht verstanden habe, was gesagt wurde.",es:"Una historia para niños con pérdida auditiva: qué hacer si no entendí lo que se dijo."},
    "dp_026": {ar:"عندما تنتهي الحصة",en:"When the lesson ends",fr:"Quand la séance se termine",de:"Wenn die Stunde endet",es:"Cuando termina la clase"},
    "dp_027": {ar:"قصة عن إشارة بصرية لانتهاء الحصة بدل الاعتماد على صوت الجرس.",en:"A story about a visual signal for the end of the lesson instead of relying on the bell.",fr:"Une histoire sur un signal visuel de fin de séance au lieu de compter sur la sonnerie.",de:"Eine Geschichte über ein sichtbares Zeichen für das Ende der Stunde statt der Klingel.",es:"Una historia sobre una señal visual del final de la clase en lugar del timbre."},
    "dp_028": {ar:"قصة عن لفت انتباه زميل بطريقة لطيفة وبصرية.",en:"A story about getting a classmate s attention in a kind, visual way.",fr:"Une histoire sur le fait d attirer l attention d un camarade de façon douce et visuelle.",de:"Eine Geschichte darüber, auf freundliche, sichtbare Weise die Aufmerksamkeit eines Mitschülers zu bekommen.",es:"Una historia sobre llamar la atención de un compañero de forma amable y visual."},
    "dp_029": {ar:"كيف تُكتب القصة الاجتماعية؟",en:"How is a social story written?",fr:"Comment écrire une histoire sociale ?",de:"Wie wird eine soziale Geschichte geschrieben?",es:"¿Cómo se escribe una historia social?"},
    "dp_030": {ar:"بحسب معايير Social Stories 10.3 لكارول غراي، تُكتب القصة بصيغة المتكلم وبنبرة إيجابية، وعدد الجمل الوصفية أكبر من جمل التوجيه (جملة توجيه واحدة على الأقل ثلاث جمل وصفية). لكتابة قصة جديدة لطفل بعينه، ابدأ بملاحظة الموقف وما يحتاجه الطفل فعلًا. راجع",en:"Under Carol Gray s Social Stories 10.3 criteria, the story is written in the first person and in a positive tone, with more descriptive sentences than directive ones (at least three descriptive sentences for each directive). To write a new story for a particular child, start by observing the situation and what the child actually needs. See",fr:"Selon les critères Social Stories 10.3 de Carol Gray, l histoire s écrit à la première personne et sur un ton positif, avec plus de phrases descriptives que directives (au moins trois phrases descriptives pour une directive). Pour écrire une nouvelle histoire pour un enfant précis, commencez par observer la situation et ce dont l enfant a réellement besoin. Voir",de:"Nach den Kriterien Social Stories 10.3 von Carol Gray wird die Geschichte in der Ich-Form und in positivem Ton geschrieben, mit mehr beschreibenden als anweisenden Sätzen (mindestens drei beschreibende Sätze je Anweisung). Für eine neue Geschichte zu einem bestimmten Kind zuerst die Situation beobachten und was das Kind wirklich braucht. Siehe",es:"Según los criterios Social Stories 10.3 de Carol Gray, la historia se escribe en primera persona y con tono positivo, con más frases descriptivas que directivas (al menos tres descriptivas por cada directiva). Para escribir una historia nueva para un niño concreto, empieza observando la situación y lo que el niño necesita de verdad. Ver"},
    "dp_031": {ar:"الأزرار كبيرة، والمساحات بينها واسعة، وكل شيء يعمل دون فأرة.",en:"The buttons are large, the gaps between them are wide, and everything works without a mouse.",fr:"Les boutons sont grands, les espaces entre eux sont larges, et tout fonctionne sans souris.",de:"Die Tasten sind groß, die Abstände weit, und alles funktioniert ohne Maus.",es:"Los botones son grandes, los espacios entre ellos amplios, y todo funciona sin ratón."},
    "dp_032": {ar:"ما هو متاح",en:"What is available",fr:"Ce qui est disponible",de:"Was verfügbar ist",es:"Lo que hay disponible"},
    "dp_033": {ar:"ما تم تنفيذه في هذه الصفحات",en:"What has been done on these pages",fr:"Ce qui a été mis en place sur ces pages",de:"Was auf diesen Seiten umgesetzt ist",es:"Lo que se ha implementado en estas páginas"},
    "dp_034": {ar:"أزرار اللعب بحجم 150 بكسل تقريبًا، والحد الأدنى في الموقع 56 بكسل، أكبر بكثير من حد WCAG 2.2 (24 بكسل).",en:"Game buttons are about 150 px, and the site minimum is 56 px, well above the WCAG 2.2 minimum of 24 px.",fr:"Les boutons de jeu font environ 150 px, et le minimum du site est de 56 px, bien au-dessus du minimum WCAG 2.2 (24 px).",de:"Spieltasten sind etwa 150 px groß, das Minimum der Seite ist 56 px, deutlich über dem WCAG-2.2-Minimum von 24 px.",es:"Los botones de juego miden unos 150 px y el mínimo del sitio es 56 px, muy por encima del mínimo de WCAG 2.2 (24 px)."},
    "dp_035": {ar:"كل الأزرار تعمل بلوحة المفاتيح: Tab للتنقل وEnter أو Space للضغط.",en:"All buttons work with the keyboard: Tab to move and Enter or Space to press.",fr:"Tous les boutons fonctionnent au clavier : Tab pour se déplacer, Entrée ou Espace pour valider.",de:"Alle Tasten funktionieren mit der Tastatur: Tab zum Wechseln, Enter oder Space zum Auslösen.",es:"Todos los botones funcionan con el teclado: Tab para moverse y Enter o Espacio para pulsar."},
    "dp_036": {ar:"التنقل بمفتاح واحد:",en:"One-key navigation:",fr:"Navigation à une touche :",de:"Ein-Tasten-Navigation:",es:"Navegación con una tecla:"},
    "dp_037": {ar:"فعّل الزر من الشريط أعلى الصفحة. Space ينقل بين الاختيارات وEnter يختار. هذا لا يغني عن مفتاح خارجي (switch) مع جهاز مناسب.",en:"Turn the button on from the bar at the top of the page. Space moves between choices and Enter chooses. This does not replace an external switch with a suitable device.",fr:"Activez le bouton depuis la barre en haut de la page. Espace passe d un choix à l autre et Entrée valide. Cela ne remplace pas un contacteur externe avec un appareil adapté.",de:"Aktiviere die Taste in der Leiste oben. Space wechselt zwischen den Auswahlmöglichkeiten, Enter wählt. Das ersetzt keinen externen Taster mit passendem Gerät.",es:"Activa el botón desde la barra superior. Espacio pasa entre opciones y Enter elige. Esto no sustituye a un pulsador externo con un dispositivo adecuado."},
    "dp_038": {ar:"لا يوجد سحب وإفلات، ولا ضغط مطوّل، ولا مؤقت.",en:"There is no drag and drop, no long press, and no timer.",fr:"Pas de glisser-déposer, pas d appui long, pas de minuteur.",de:"Kein Ziehen und Ablegen, kein langes Drücken, kein Timer.",es:"No hay arrastrar y soltar, ni pulsación larga, ni temporizador."},
    "dp_039": {ar:"لوحة التواصل تسمح بتكوين جملة بضغطات قليلة.",en:"The communication board lets you build a sentence with a few taps.",fr:"Le tableau de communication permet de former une phrase en quelques touchers.",de:"Die Kommunikationstafel erlaubt einen Satz mit wenigen Tippern.",es:"El tablero de comunicación permite formar una frase con pocos toques."},
    "dp_040": {ar:"ما يحتاج متخصصًا",en:"What needs a specialist",fr:"Ce qui demande un spécialiste",de:"Was Fachleute braucht",es:"Lo que necesita un especialista"},
    "dp_041": {ar:"اختيار طريقة الوصول (مفتاح، تتبع العين، شاشة لمس) وتثبيت الجهاز: أخصائي علاج وظيفي أو أخصائي AAC.",en:"Choosing the access method (switch, eye tracking, touch screen) and mounting the device: an occupational therapist or an AAC specialist.",fr:"Le choix du mode d accès (contacteur, suivi oculaire, écran tactile) et la fixation de l appareil : un ergothérapeute ou un spécialiste de la CAA.",de:"Die Wahl des Zugangs (Taster, Eye-Tracking, Touchscreen) und die Gerätemontage: Ergotherapie oder eine Fachkraft für UK.",es:"Elegir el método de acceso (pulsador, seguimiento ocular, pantalla táctil) y montar el dispositivo: terapia ocupacional o especialista en CAA."},
    "dp_042": {ar:"وضع الجلوس والأدوات المساعدة: علاج طبيعي أو وظيفي.",en:"Seating position and assistive tools: physiotherapy or occupational therapy.",fr:"La position assise et les aides techniques : kinésithérapie ou ergothérapie.",de:"Sitzposition und Hilfsmittel: Physiotherapie oder Ergotherapie.",es:"La postura sentada y las ayudas técnicas: fisioterapia o terapia ocupacional."},
    "dp_043": {ar:"لم نختبر الموقع مع مفتاح خارجي أو قارئ شاشة حقيقي.",en:"We have not tested the site with an external switch or a real screen reader.",fr:"Nous n avons pas testé le site avec un contacteur externe ni un lecteur d écran réel.",de:"Wir haben die Seite nicht mit einem externen Taster oder einem echten Screenreader getestet.",es:"No hemos probado el sitio con un pulsador externo ni con un lector de pantalla real."},
    "dp_044": {ar:"WCAG 2.2, W3C Recommendation (ديسمبر 2024)",en:"WCAG 2.2, W3C Recommendation (December 2024)",fr:"WCAG 2.2, recommandation W3C (décembre 2024)",de:"WCAG 2.2, W3C-Empfehlung (Dezember 2024)",es:"WCAG 2.2, recomendación del W3C (diciembre de 2024)"},
    "dp_045": {ar:"تباين عالٍ، خط كبير، ونص بديل لكل صورة.",en:"High contrast, large type, and alternative text for every image.",fr:"Contraste élevé, grandes caractères et texte alternatif pour chaque image.",de:"Hoher Kontrast, große Schrift und Alternativtext für jedes Bild.",es:"Alto contraste, letra grande y texto alternativo para cada imagen."},
    "dp_046": {ar:"استخدم أزرار «أ +» و«أ −» و«تباين عالٍ» في الشريط أعلى كل صفحة. اختيارك يُحفظ على هذا الجهاز.",en:"Use the A+, A− and high contrast buttons in the bar at the top of every page. Your choice is saved on this device.",fr:"Utilisez les boutons A+, A− et contraste élevé dans la barre en haut de chaque page. Votre choix est enregistré sur cet appareil.",de:"Nutze die Tasten A+, A− und hoher Kontrast in der Leiste oben auf jeder Seite. Deine Wahl wird auf diesem Gerät gespeichert.",es:"Usa los botones A+, A− y alto contraste en la barra superior de cada página. Tu elección se guarda en este dispositivo."},
    "dp_047": {ar:"مثال على قصة بخط كبير",en:"A sample story in large type",fr:"Exemple d histoire en gros caractères",de:"Beispielgeschichte in großer Schrift",es:"Ejemplo de historia en letra grande"},
    "dp_048": {ar:"في المدرسة يوجد طابور كل صباح.",en:"At school there is a line every morning.",fr:"À l école, il y a une file chaque matin.",de:"In der Schule gibt es jeden Morgen eine Reihe.",es:"En la escuela hay una fila cada mañana."},
    "dp_049": {ar:"المعلمة ترفع علمًا ملونًا. هذه إشارة البدء.",en:"The teacher raises a coloured flag. That is the signal to start.",fr:"L enseignante lève un drapeau coloré. C est le signal de départ.",de:"Die Lehrerin hebt eine farbige Fahne. Das ist das Startsignal.",es:"La maestra levanta una bandera de colores. Esa es la señal de empezar."},
    "dp_050": {ar:"أدوات",en:"Tools",fr:"Outils",de:"Werkzeuge",es:"Herramientas"},
    "dp_051": {ar:"ما تم تنفيذه",en:"What has been done",fr:"Ce qui a été fait",de:"Was umgesetzt ist",es:"Lo que se ha hecho"},
    "dp_052": {ar:"تباين النص أعلى من 4.5:1 (انظر",en:"Text contrast is above 4.5:1 (see",fr:"Le contraste du texte dépasse 4,5:1 (voir",de:"Der Textkontrast liegt über 4,5:1 (siehe",es:"El contraste del texto supera 4,5:1 (ver"},
    "dp_053": {ar:")، ونسخة بتباين عالٍ للشاشة وللطباعة (أصفر وأسود).",en:"), and a high-contrast version for screen and print (yellow and black).",fr:"), et une version à fort contraste pour l écran et l impression (jaune et noir).",de:"), und eine kontrastreiche Version für Bildschirm und Druck (gelb und schwarz).",es:"), y una versión de alto contraste para pantalla e impresión (amarillo y negro)."},
    "dp_054": {ar:"كل صورة لها نص بديل يصف ما فيها، وكل قصة جملتها نصية يقرؤها قارئ الشاشة.",en:"Every image has alternative text describing it, and every story sentence is text that a screen reader can read.",fr:"Chaque image a un texte alternatif qui la décrit, et chaque phrase d histoire est du texte lisible par un lecteur d écran.",de:"Jedes Bild hat einen Alternativtext, der es beschreibt, und jeder Satz einer Geschichte ist Text, den ein Screenreader liest.",es:"Cada imagen tiene texto alternativo que la describe, y cada frase de las historias es texto que un lector de pantalla puede leer."},
    "dp_055": {ar:"الخط يتكبّر حتى 180٪ دون أن تتكسّر الصفحة.",en:"The text scales up to 180% without the page breaking.",fr:"Le texte s agrandit jusqu à 180 % sans que la page se casse.",de:"Die Schrift lässt sich bis 180 % vergrößern, ohne dass die Seite bricht.",es:"El texto se amplía hasta el 180 % sin que la página se rompa."},
    "dp_056": {ar:"الصور بسيطة بخطوط عريضة وأشكال واضحة.",en:"The images are simple, with thick lines and clear shapes.",fr:"Les images sont simples, avec des traits épais et des formes claires.",de:"Die Bilder sind einfach, mit dicken Linien und klaren Formen.",es:"Las imágenes son sencillas, con trazos gruesos y formas claras."},
    "dp_057": {ar:"قياس حدة الإبصار واختيار حجم الخط: طبيب عيون أو أخصائي ضعف بصر.",en:"Measuring visual acuity and choosing the type size: an eye doctor or a low-vision specialist.",fr:"Mesurer l acuité visuelle et choisir la taille du texte : un ophtalmologue ou un spécialiste de la basse vision.",de:"Sehschärfe messen und Schriftgröße wählen: Augenarzt oder Fachkraft für Sehbehinderung.",es:"Medir la agudeza visual y elegir el tamaño de letra: oftalmólogo o especialista en baja visión."},
    "dp_058": {ar:"الطالب الكفيف يحتاج برايل ومواد ملموسة. هذه المواد بصرية في أساسها، والنص البديل لا يغني عن ذلك.",en:"A blind student needs braille and tactile materials. These materials are visual at heart, and alternative text does not replace that.",fr:"Un élève aveugle a besoin de braille et de matériel tactile. Ces supports sont visuels par nature, et le texte alternatif ne remplace pas cela.",de:"Ein blinder Schüler braucht Braille und tastbare Materialien. Diese Materialien sind im Kern visuell, und Alternativtext ersetzt das nicht.",es:"Un estudiante ciego necesita braille y materiales táctiles. Estos materiales son visuales de base, y el texto alternativo no sustituye eso."},
    "dp_059": {ar:"لم نختبر الموقع مع قارئ شاشة حقيقي (NVDA أو VoiceOver).",en:"We have not tested the site with a real screen reader (NVDA or VoiceOver).",fr:"Nous n avons pas testé le site avec un lecteur d écran réel (NVDA ou VoiceOver).",de:"Wir haben die Seite nicht mit einem echten Screenreader getestet (NVDA oder VoiceOver).",es:"No hemos probado el sitio con un lector de pantalla real (NVDA o VoiceOver)."},
    "dp_060": {ar:"الروتين الواضح والصور وتقليل المثيرات الحسية تساعد على التوقّع والاستقلال.",en:"A clear routine, pictures and fewer sensory triggers help predictability and independence.",fr:"Une routine claire, des images et moins de stimulations sensorielles favorisent la prévisibilité et l autonomie.",de:"Klare Abläufe, Bilder und weniger Sinnesreize helfen bei Vorhersehbarkeit und Selbstständigkeit.",es:"Una rutina clara, imágenes y menos estímulos sensoriales ayudan a la previsibilidad y la autonomía."},
    "dp_061": {ar:"أدوات جاهزة",en:"Ready-made tools",fr:"Outils prêts à l emploi",de:"Fertige Werkzeuge",es:"Herramientas listas"},
    "dp_062": {ar:"كيف تستخدمها",en:"How to use them",fr:"Comment les utiliser",de:"So werden sie genutzt",es:"Cómo usarlas"},
    "dp_063": {ar:"الجدول البصري:",en:"Visual schedule:",fr:"Planning visuel :",de:"Bildplan:",es:"Horario visual:"},
    "dp_064": {ar:"يبدأ بخطوتين («الآن» ثم «بعد ذلك») ثم يتوسع. أخبر الطفل بأي تغيير قبل حدوثه.",en:"Start with two steps (now, then) and expand from there. Tell the child about any change before it happens.",fr:"Commencez par deux étapes (maintenant, puis ensuite) et élargissez ensuite. Prévenez l enfant de tout changement avant qu il ait lieu.",de:"Mit zwei Schritten beginnen (jetzt, dann) und dann erweitern. Das Kind vor jeder Änderung informieren.",es:"Empieza con dos pasos (ahora, después) y amplía después. Avisa al niño de cualquier cambio antes de que ocurra."},
    "dp_065": {ar:"القصص الاجتماعية:",en:"Social stories:",fr:"Histoires sociales :",de:"Soziale Geschichten:",es:"Historias sociales:"},
    "dp_066": {ar:"تُقرأ قبل الموقف. جمل قصيرة، وصف أكثر من توجيه.",en:"Read before the situation. Short sentences, more description than direction.",fr:"À lire avant la situation. Phrases courtes, plus de description que de consigne.",de:"Vor der Situation lesen. Kurze Sätze, mehr Beschreibung als Anweisung.",es:"Se leen antes de la situación. Frases cortas, más descripción que instrucción."},
    "dp_067": {ar:"التنظيم البصري (TEACCH):",en:"Visual structure (TEACCH):",fr:"Structuration visuelle (TEACCH) :",de:"Visuelle Strukturierung (TEACCH):",es:"Estructuración visual (TEACCH):"},
    "dp_068": {ar:"مكان واضح لكل نشاط، وبداية ونهاية واضحتان لكل مهمة، وصندوق «انتهى».",en:"A clear place for each activity, a clear start and end for each task, and a finished box.",fr:"Une place claire pour chaque activité, un début et une fin clairs pour chaque tâche, et une boîte terminé.",de:"Ein klarer Platz für jede Aktivität, klarer Anfang und klares Ende jeder Aufgabe und eine Fertig-Box.",es:"Un lugar claro para cada actividad, un inicio y un final claros para cada tarea, y una caja de terminado."},
    "dp_069": {ar:"البيئة:",en:"The environment:",fr:"L environnement :",de:"Die Umgebung:",es:"El entorno:"},
    "dp_070": {ar:"أضواء هادئة، مكان بعيد عن الضوضاء، وبدائل لما يزعجه حسيًا. هذه الصفحات بلا صوت ولا حركة.",en:"Calm lighting, a place away from noise, and alternatives for what bothers the child sensorially. These pages have no sound and no movement.",fr:"Un éclairage doux, un endroit loin du bruit et des solutions de remplacement pour ce qui le gêne sensoriellement. Ces pages sont sans son et sans animation.",de:"Ruhiges Licht, ein Platz abseits von Lärm und Alternativen für sinnlich Störendes. Diese Seiten haben keinen Ton und keine Bewegung.",es:"Luz suave, un lugar lejos del ruido y alternativas a lo que le molesta sensorialmente. Estas páginas no tienen sonido ni movimiento."},
    "dp_071": {ar:"تشخيص التوحّد وتحديد مستوى الدعم: فريق متخصص (طب نفسي أطفال، أخصائي نفسي، أخصائي تخاطب).",en:"Diagnosing autism and setting the support level: a specialist team (child psychiatry, psychologist, speech therapist).",fr:"Le diagnostic de l autisme et le niveau de soutien : une équipe spécialisée (pédopsychiatrie, psychologue, orthophoniste).",de:"Autismus-Diagnose und Unterstützungsbedarf: ein Fachteam (Kinderpsychiatrie, Psychologie, Sprachtherapie).",es:"El diagnóstico del autismo y el nivel de apoyo: un equipo especializado (psiquiatría infantil, psicología, logopedia)."},
    "dp_072": {ar:"اختيار نظام بديل للكلام (PECS كاملًا) يحتاج مدربًا. البطاقات هنا مواد مساعدة وليست بروتوكول PECS الكامل.",en:"Choosing a full alternative communication system (full PECS) needs a trainer. The cards here are support materials, not the full PECS protocol.",fr:"Le choix d un système de communication alternative complet (PECS complet) demande un formateur. Les cartes ici sont des supports, pas le protocole PECS complet.",de:"Die Wahl eines vollständigen alternativen Kommunikationssystems (vollständiges PECS) braucht eine Trainerin. Die Karten hier sind Hilfsmaterial, nicht das vollständige PECS-Protokoll.",es:"Elegir un sistema alternativo de comunicación completo (PECS completo) requiere un formador. Las tarjetas de aquí son material de apoyo, no el protocolo PECS completo."},
    "dp_073": {ar:"سلوكيات التحدي الشديدة: خطة فردية.",en:"Severe challenging behaviour: an individual plan.",fr:"Comportements difficiles sévères : un plan individuel.",de:"Schwere herausfordernde Verhaltensweisen: ein individueller Plan.",es:"Conductas difíciles graves: un plan individual."},
    "dp_074": {ar:"Rule-based account of Social Stories (PMC, يتناول مراجعات Gray 2022)",en:"Rule-based account of Social Stories (PMC, covering Gray 2022 reviews)",fr:"Rule-based account of Social Stories (PMC, couvrant les revues de Gray 2022)",de:"Rule-based account of Social Stories (PMC, mit Bezug auf Gray 2022)",es:"Rule-based account of Social Stories (PMC, con las revisiones de Gray 2022)"},
    "dp_075": {ar:"Carol Gray, Social Stories 10.3 (عرض تقديمي لكارول غراي)",en:"Carol Gray, Social Stories 10.3 (Carol Gray s own presentation)",fr:"Carol Gray, Social Stories 10.3 (présentation de Carol Gray)",de:"Carol Gray, Social Stories 10.3 (Präsentation von Carol Gray)",es:"Carol Gray, Social Stories 10.3 (presentación de Carol Gray)"},
    "dp_076": {ar:"ضعاف السمع والصم",en:"Children with hearing loss and deaf children",fr:"Enfants malentendants et sourds",de:"Kinder mit Hörverlust und gehörlose Kinder",es:"Niños con pérdida auditiva y niños sordos"},
    "dp_077": {ar:"هذا القسم يعمل بالنظر. كل شيء مكتوب أو مصوّر، ولا يوجد صوت يحمل معنى.",en:"This section works by sight. Everything is written or pictured, and no sound carries meaning.",fr:"Cette section fonctionne par la vue. Tout est écrit ou illustré, et aucun son ne porte de sens.",de:"Dieser Bereich funktioniert über das Sehen. Alles ist geschrieben oder bebildert, kein Ton trägt Bedeutung.",es:"Esta sección funciona con la vista. Todo está escrito o ilustrado, y ningún sonido lleva significado."},
    "dp_078": {ar:"بطاقات التواصل الخاصة بالسمع",en:"Communication cards for hearing",fr:"Cartes de communication pour l audition",de:"Kommunikationskarten für das Hören",es:"Tarjetas de comunicación para la audición"},
    "dp_079": {ar:"في فئة «تواصل»: لم أفهم، أعد من فضلك، اكتب لي، ببطء، انظر إليّ، أنا ضعيف السمع، بالإشارة. يرفعها الطالب بدل أن يصمت أو يتظاهر بالفهم.",en:"In the communication category: I do not understand, please repeat, write for me, slowly, look at me, I have hearing loss, use signs. The student raises them instead of staying silent or pretending to understand.",fr:"Dans la catégorie communication : je n ai pas compris, répétez s il vous plaît, écrivez-moi, lentement, regardez-moi, je suis malentendant, en signes. L élève les montre au lieu de se taire ou de faire semblant de comprendre.",de:"In der Kategorie Kommunikation: Ich habe nicht verstanden, bitte wiederholen, schreib mir, langsam, schau mich an, ich bin schwerhörig, mit Gebärden. Der Schüler zeigt sie, statt zu schweigen oder Verstehen vorzutäuschen.",es:"En la categoría comunicación: no entendí, repite por favor, escríbeme, despacio, mírame, tengo pérdida auditiva, con signos. El alumno las muestra en lugar de callar o fingir que entiende."},
    "dp_080": {ar:"نصائح قصيرة",en:"Short tips",fr:"Conseils courts",de:"Kurze Tipps",es:"Consejos breves"},
    "dp_081": {ar:"انظر إلى الطالب قبل أن تتحدث، وقِف في الضوء، ولا تتحدث وأنت تكتب على السبورة وظهرك له.",en:"Look at the student before you speak, stand in the light, and do not talk while writing on the board with your back turned.",fr:"Regardez l élève avant de parler, placez-vous dans la lumière, et ne parlez pas en écrivant au tableau dos tourné.",de:"Schau den Schüler an, bevor du sprichst, steh im Licht und sprich nicht mit dem Rücken zur Klasse beim Schreiben.",es:"Mira al alumno antes de hablar, sitúate en la luz y no hables mientras escribes en la pizarra de espaldas."},
    "dp_082": {ar:"اكتب الكلمات الجديدة وأرِ الصورة قبل الشرح.",en:"Write the new words and show the picture before explaining.",fr:"Écrivez les mots nouveaux et montrez l image avant d expliquer.",de:"Schreib die neuen Wörter auf und zeig das Bild vor der Erklärung.",es:"Escribe las palabras nuevas y muestra la imagen antes de explicar."},
    "dp_083": {ar:"لفت الانتباه بلمسة على الكتف أو بتلويح، لا بالنداء.",en:"Get attention with a touch on the shoulder or a wave, not by calling out.",fr:"Attirez l attention par une touche sur l épaule ou un geste, pas en appelant.",de:"Aufmerksamkeit mit einer Berührung der Schulter oder einem Winken holen, nicht durch Rufen.",es:"Llama la atención con un toque en el hombro o un gesto, no gritando."},
    "dp_084": {ar:"استخدم إشارات مرئية لبدء الحصة وانتهائها بدل الجرس وحده.",en:"Use visual signals for the start and end of the lesson instead of the bell alone.",fr:"Utilisez des signaux visuels pour le début et la fin de la séance au lieu de la seule sonnerie.",de:"Nutze sichtbare Zeichen für Beginn und Ende der Stunde statt nur der Klingel.",es:"Usa señales visuales para el inicio y el final de la clase en lugar del timbre solo."},
    "dp_085": {ar:"الصور تدعم التواصل ولا تحل محل اللغة. لغة الإشارة وحق الطفل فيها مبكرًا أساس مهم، وتوصي به المنظمات المعنية بالصم (انظر المصادر).",en:"Pictures support communication and do not replace language. Sign language, and the child s right to it early, is an important foundation, and deaf organisations recommend it (see sources).",fr:"Les images soutiennent la communication et ne remplacent pas la langue. La langue des signes, et le droit de l enfant à l acquérir tôt, est une base importante, recommandée par les organisations de sourds (voir sources).",de:"Bilder unterstützen Kommunikation und ersetzen keine Sprache. Gebärdensprache und das frühe Recht des Kindes darauf sind eine wichtige Grundlage, die Gehörlosenverbände empfehlen (siehe Quellen).",es:"Las imágenes apoyan la comunicación y no sustituyen al lenguaje. La lengua de signos, y el derecho del niño a ella pronto, es una base importante que recomiendan las organizaciones de personas sordas (ver fuentes)."},
    "dp_086": {ar:"اختبار السمع وتحديد المعينات السمعية: أخصائي سمعيات.",en:"Hearing testing and fitting hearing aids: an audiologist.",fr:"Le test auditif et l appareillage : un audioprothésiste ou un audiologiste.",de:"Hörtest und Hörgeräteanpassung: Audiologie.",es:"Prueba auditiva y adaptación de audífonos: audiología."},
    "dp_087": {ar:"تعليم لغة الإشارة المصرية: مترجم أو مدرس أصم معتمد. هذه الأدوات رسوم ثابتة ولا تعلّم الإشارة نفسها.",en:"Teaching Egyptian Sign Language: a certified interpreter or deaf teacher. These tools are static drawings and do not teach the signs themselves.",fr:"L enseignement de la langue des signes égyptienne : un interprète certifié ou un enseignant sourd. Ces outils sont des dessins fixes et n enseignent pas les signes eux-mêmes.",de:"Ägyptische Gebärdensprache lehren: zertifizierte Dolmetscher oder gehörlose Lehrkräfte. Diese Werkzeuge sind feste Zeichnungen und lehren die Gebärden nicht selbst.",es:"Enseñar la lengua de signos egipcia: intérprete certificado o docente sordo. Estas herramientas son dibujos fijos y no enseñan los signos en sí."},
    "dp_088": {ar:"فيديو إشارة لكل بطاقة: يحتاج مصوّرًا ومترجمًا، ولم نختلقه.",en:"A sign video for each card: needs a camera operator and an interpreter, and we did not make one up.",fr:"Une vidéo de signe pour chaque carte : il faut un cadreur et un interprète, et nous n en avons pas inventé.",de:"Ein Gebärdenvideo zu jeder Karte: braucht Kamera und Dolmetschen, und wir haben keines erfunden.",es:"Un vídeo de signos para cada tarjeta: requiere cámara e intérprete, y no lo hemos inventado."},
    "dp_089": {ar:"وزارة التربية والتعليم المصرية: أسبوع الأصم العربي، 12000 طالب من ذوي الإعاقة السمعية (2021)",en:"Egyptian Ministry of Education: Arab Deaf Week, 12,000 students with hearing disabilities (2021)",fr:"Ministère égyptien de l Éducation : Semaine arabe du sourd, 12 000 élèves ayant une déficience auditive (2021)",de:"Ägyptisches Bildungsministerium: Arabische Woche der Gehörlosen, 12.000 Schüler mit Hörbehinderung (2021)",es:"Ministerio de Educación egipcio: Semana Árabe del Sordo, 12.000 estudiantes con discapacidad auditiva (2021)"},
    "dp_090": {ar:"وزارة التربية والتعليم: لقاء الوزير بمؤسس منصة «كلمني إشارة» لتطوير مناهج رقمية للطلاب الصم (2023)",en:"Ministry of Education: the minister met the founder of the Kalemni Eshara platform to develop digital curricula for deaf students (2023)",fr:"Ministère de l Éducation : le ministre a rencontré le fondateur de la plateforme Kalemni Eshara pour développer des programmes numériques destinés aux élèves sourds (2023)",de:"Bildungsministerium: Der Minister traf den Gründer der Plattform Kalemni Eshara, um digitale Lehrpläne für gehörlose Schüler zu entwickeln (2023)",es:"Ministerio de Educación: el ministro se reunió con el fundador de la plataforma Kalemni Eshara para desarrollar currículos digitales para estudiantes sordos (2023)"},
    "dp_091": {ar:"المجلس القومي للأشخاص ذوي الإعاقة: المدرسة الإلكترونية لذوي الإعاقة السمعية",en:"National Council for Persons with Disabilities: the e-school for people with hearing disabilities",fr:"Conseil national pour les personnes handicapées : l école en ligne pour les personnes ayant une déficience auditive",de:"Nationalrat für Menschen mit Behinderungen: die E-Schule für Menschen mit Hörbehinderung",es:"Consejo Nacional para Personas con Discapacidad: la escuela electrónica para personas con discapacidad auditiva"},
    "dp_092": {ar:"المعجم الإشاري التعليمي الموحد للصم (Digynovia / isharat)",en:"The unified educational sign lexicon for the deaf (Digynovia / isharat)",fr:"Le lexique éducatif unifié des signes pour les sourds (Digynovia / isharat)",de:"Das einheitliche Bildungsgebärdenlexikon für Gehörlose (Digynovia / isharat)",es:"El léxico educativo unificado de signos para personas sordas (Digynovia / isharat)"},
    "dp_093": {ar:"لغة بسيطة، خطوة صغيرة في كل مرة، تكرار ممتع، وصور كبيرة.",en:"Simple language, one small step at a time, enjoyable repetition, and large pictures.",fr:"Un langage simple, un petit pas à la fois, une répétition plaisante et de grandes images.",de:"Einfache Sprache, ein kleiner Schritt nach dem anderen, freudiges Wiederholen und große Bilder.",es:"Lenguaje sencillo, un paso pequeño cada vez, repetición amena e imágenes grandes."},
    "dp_094": {ar:"تمارين إدراكية مبسّطة",en:"Simplified cognitive exercises",fr:"Exercices cognitifs simplifiés",de:"Vereinfachte kognitive Übungen",es:"Ejercicios cognitivos simplificados"},
    "dp_095": {ar:"ضع الصورة في مجموعتها",en:"Put the picture in its group",fr:"Placez l image dans son groupe",de:"Ordne das Bild seiner Gruppe zu",es:"Pon la imagen en su grupo"},
    "dp_096": {ar:"عدّ بالأشياء",en:"Counting with objects",fr:"Compter avec des objets",de:"Mit Gegenständen zählen",es:"Contar con objetos"},
    "dp_097": {ar:"عدّ ثم اختر الرقم",en:"Count, then pick the number",fr:"Comptez puis choisissez le nombre",de:"Zählen und dann die Zahl wählen",es:"Cuenta y luego elige el número"},
    "dp_098": {ar:"قراءة كلمة واحدة",en:"Reading one word",fr:"Lire un mot",de:"Ein Wort lesen",es:"Leer una palabra"},
    "dp_099": {ar:"أدوات أخرى",en:"Other tools",fr:"Autres outils",de:"Weitere Werkzeuge",es:"Otras herramientas"},
    "dp_100": {ar:"أسس الاستخدام",en:"How to use it well",fr:"Les bases de l usage",de:"Grundlagen der Nutzung",es:"Bases de uso"},
    "dp_101": {ar:"قسّم المهمة إلى خطوات صغيرة وعلّم خطوة واحدة، ثم اربط الخطوات.",en:"Break the task into small steps, teach one step, then link the steps.",fr:"Décomposez la tâche en petites étapes, enseignez une étape, puis reliez les étapes.",de:"Die Aufgabe in kleine Schritte teilen, einen Schritt lehren, dann die Schritte verbinden.",es:"Divide la tarea en pasos pequeños, enseña un paso y luego une los pasos."},
    "dp_102": {ar:"اعرض مثالًا ثم دع الطفل يجرّب، وقلّل المساعدة تدريجيًا.",en:"Show an example, then let the child try, and reduce help gradually.",fr:"Montrez un exemple, laissez l enfant essayer, et réduisez l aide progressivement.",de:"Ein Beispiel zeigen, das Kind ausprobieren lassen und die Hilfe schrittweise verringern.",es:"Muestra un ejemplo, deja que el niño lo intente y reduce la ayuda poco a poco."},
    "dp_103": {ar:"كرّر نفس اللعبة على أيام مختلفة. التكرار جزء من التعلّم.",en:"Repeat the same game on different days. Repetition is part of learning.",fr:"Répétez le même jeu des jours différents. La répétition fait partie de l apprentissage.",de:"Dasselbe Spiel an verschiedenen Tagen wiederholen. Wiederholung gehört zum Lernen.",es:"Repite el mismo juego en días distintos. La repetición es parte del aprendizaje."},
    "dp_104": {ar:"جملة واحدة في السطر، وكلمات مألوفة. القصص الاجتماعية هنا مكتوبة بهذا الشكل.",en:"One sentence per line, and familiar words. The social stories here are written that way.",fr:"Une phrase par ligne, des mots familiers. Les histoires sociales ici sont écrites ainsi.",de:"Ein Satz pro Zeile, vertraute Wörter. Die sozialen Geschichten hier sind so geschrieben.",es:"Una frase por línea y palabras conocidas. Las historias sociales de aquí están escritas así."},
    "dp_105": {ar:"لصعوبات القراءة: خط واضح بدون زخرفة، حروف كبيرة، مسافات واسعة بين الأسطر. موجود في أزرار تكبير الخط أعلى الصفحة.",en:"For reading difficulties: a clear unadorned font, large letters, wide line spacing. Available in the text size buttons at the top of the page.",fr:"Pour les difficultés de lecture : une police claire sans fioritures, de grandes lettres, un interligne large. Disponible dans les boutons de taille de texte en haut de la page.",de:"Bei Leseschwierigkeiten: klare Schrift ohne Schnörkel, große Buchstaben, weiter Zeilenabstand. Über die Schriftgrößentasten oben auf der Seite.",es:"Para dificultades de lectura: fuente clara sin adornos, letras grandes y espaciado amplio. Disponible en los botones de tamaño de texto de la parte superior."},
    "dp_106": {ar:"لصعوبات النطق: استخدم",en:"For speech difficulties: use",fr:"Pour les difficultés d élocution : utilisez",de:"Bei Sprechschwierigkeiten: nutze",es:"Para dificultades del habla: usa"},
    "dp_107": {ar:"كي يطلب الطفل بالصور حتى يتحسن الكلام.",en:"so the child can request with pictures until speech improves.",fr:"pour que l enfant demande avec des images jusqu à ce que la parole s améliore.",de:"damit das Kind mit Bildern bittet, bis die Sprache besser wird.",es:"para que el niño pida con imágenes hasta que mejore el habla."},
    "dp_108": {ar:"تقييم القدرات والتشخيص: فريق تقييم متعدد التخصصات.",en:"Assessing abilities and diagnosis: a multidisciplinary assessment team.",fr:"L évaluation des capacités et le diagnostic : une équipe pluridisciplinaire.",de:"Fähigkeitsprüfung und Diagnose: ein multidisziplinäres Team.",es:"Evaluación de capacidades y diagnóstico: un equipo multidisciplinar."},
    "dp_109": {ar:"خطة تعليمية فردية وتحديد مستوى المنهج.",en:"An individual education plan and deciding the curriculum level.",fr:"Un plan éducatif individualisé et la détermination du niveau du programme.",de:"Ein individueller Förderplan und die Festlegung des Curriculum-Niveaus.",es:"Un plan educativo individualizado y la determinación del nivel del currículo."},
    "dp_110": {ar:"علاج النطق وصعوبات القراءة الشديدة: أخصائي تخاطب أو صعوبات تعلّم.",en:"Speech therapy and severe reading difficulties: a speech therapist or a learning difficulties specialist.",fr:"L orthophonie et les difficultés de lecture sévères : un orthophoniste ou un spécialiste des troubles de l apprentissage.",de:"Logopädie und schwere Leseschwierigkeiten: Sprachtherapie oder Fachkraft für Lernschwierigkeiten.",es:"Logopedia y dificultades graves de lectura: logopeda o especialista en dificultades de aprendizaje."},
    "dp_111": {ar:"لم نختبر هذه الألعاب مع أطفال حقيقيين، فاضبط المستوى بملاحظتك.",en:"We have not tested these games with real children, so set the level from your own observation.",fr:"Nous n avons pas testé ces jeux avec de vrais enfants ; ajustez le niveau selon votre observation.",de:"Wir haben diese Spiele nicht mit echten Kindern getestet; richte die Stufe nach deiner Beobachtung ein.",es:"No hemos probado estos juegos con niños reales; ajusta el nivel según tu observación."},
  };
  Object.keys(X11).forEach(function (k) { ['ar','en','fr','de','es'].forEach(function (l) { if (D[l] && X11[k][l]) D[l][k] = X11[k][l]; }); TXT[X11[k].ar] = k; });

  var X12 = {
    "dq_001": {ar:"ما فحصناه فعلًا، وما لم نفحصه. المرجع: WCAG 2.2.",en:"What we actually checked, and what we did not. Reference: WCAG 2.2.",fr:"Ce que nous avons réellement vérifié, et ce que nous n avons pas vérifié. Référence : WCAG 2.2.",de:"Was wir tatsächlich geprüft haben und was nicht. Referenz: WCAG 2.2.",es:"Lo que hemos comprobado de verdad y lo que no. Referencia: WCAG 2.2."},
    "dq_002": {ar:"البند",en:"Item",fr:"Critère",de:"Punkt",es:"Criterio"},
    "dq_003": {ar:"الحالة وطريقة الفحص",en:"Status and how it was checked",fr:"État et méthode de vérification",de:"Stand und Prüfmethode",es:"Estado y método de comprobación"},
    "dq_004": {ar:"تم فحصه حسابيًا (الجدول أدناه). في كل صفحة زر «تباين عالٍ». فحص يدوي بالعين على لقطات شاشة.",en:"Checked by calculation (table below). Every page has a high contrast button. Checked by eye on screenshots.",fr:"Vérifié par calcul (tableau ci-dessous). Chaque page a un bouton contraste élevé. Vérification à l œil sur captures d écran.",de:"Rechnerisch geprüft (Tabelle unten). Jede Seite hat eine Taste für hohen Kontrast. Sichtprüfung an Screenshots.",es:"Comprobado por cálculo (tabla abajo). Cada página tiene un botón de alto contraste. Revisado a ojo en capturas de pantalla."},
    "dq_005": {ar:"خط كبير",en:"Large type",fr:"Grands caractères",de:"Große Schrift",es:"Letra grande"},
    "dq_006": {ar:"الخط الأساسي 18 بكسل، وأزرار «أ +» حتى 180٪. عناوين القصص 32 بكسل. فُحص على لقطات الشاشة.",en:"Base text is 18 px, and the A+ buttons go up to 180%. Story headings are 32 px. Checked on screenshots.",fr:"Le texte de base est de 18 px, et les boutons A+ vont jusqu à 180 %. Les titres des histoires font 32 px. Vérifié sur captures d écran.",de:"Grundschrift 18 px, die A+-Tasten gehen bis 180 %. Geschichtenüberschriften sind 32 px. An Screenshots geprüft.",es:"El texto base es de 18 px y los botones A+ llegan al 180 %. Los títulos de las historias son de 32 px. Comprobado en capturas."},
    "dq_007": {ar:"أزرار كبيرة",en:"Large buttons",fr:"Grands boutons",de:"Große Tasten",es:"Botones grandes"},
    "dq_008": {ar:"الحد الأدنى 56×56 بكسل لكل الأزرار، وأزرار اللعب نحو 150 بكسل. (WCAG 2.2 معيار 2.5.8 يطلب 24 بكسل كحد أدنى.) فُحص في ملف CSS.",en:"Minimum 56×56 px for all buttons, and game buttons about 150 px. (WCAG 2.2 criterion 2.5.8 asks for 24 px as a minimum.) Checked in the CSS file.",fr:"Minimum 56×56 px pour tous les boutons, et les boutons de jeu environ 150 px. (Le critère 2.5.8 de WCAG 2.2 demande 24 px au minimum.) Vérifié dans le fichier CSS.",de:"Mindestens 56×56 px für alle Tasten, Spieltasten etwa 150 px. (WCAG 2.2, Kriterium 2.5.8 verlangt mindestens 24 px.) In der CSS-Datei geprüft.",es:"Mínimo 56×56 px para todos los botones y unos 150 px en los de juego. (El criterio 2.5.8 de WCAG 2.2 pide 24 px como mínimo.) Comprobado en el archivo CSS."},
    "dq_009": {ar:"كل الأدوات أزرار وروابط حقيقية. حلقة تركيز برتقالية سميكة (WCAG 2.4.7 / 2.4.11). وصلة «تخطَّ إلى المحتوى». فُحصت بنية الصفحات آليًا ولم تُجرَّب يدويًا على كل لعبة.",en:"All tools are real buttons and links. A thick orange focus ring (WCAG 2.4.7 / 2.4.11). A skip to content link. Page structure was checked automatically and not tried by hand in every game.",fr:"Tous les outils sont de vrais boutons et liens. Un anneau de focus orange épais (WCAG 2.4.7 / 2.4.11). Un lien aller au contenu. La structure des pages a été vérifiée automatiquement, pas essayée à la main dans chaque jeu.",de:"Alle Werkzeuge sind echte Tasten und Links. Ein dicker oranger Fokusring (WCAG 2.4.7 / 2.4.11). Ein Link zum Inhalt springen. Die Seitenstruktur wurde automatisch geprüft, nicht in jedem Spiel von Hand getestet.",es:"Todas las herramientas son botones y enlaces reales. Un anillo de foco naranja grueso (WCAG 2.4.7 / 2.4.11). Un enlace saltar al contenido. La estructura se comprobó automáticamente, no se probó a mano en cada juego."},
    "dq_010": {ar:"نص بديل لكل صورة",en:"Alternative text for every image",fr:"Texte alternatif pour chaque image",de:"Alternativtext für jedes Bild",es:"Texto alternativo para cada imagen"},
    "dq_011": {ar:"كل صور صفحات HTML لها سمة alt: وصف في الصور المعبّرة، وفارغة عمدًا في الزخرفية المكررة بجوار نص. كل ملف SVG فيه title وaria-label. فُحص آليًا، والعدد يتغير مع كل إضافة فلم نثبته هنا.",en:"Every image in the HTML pages has an alt attribute: a description where it carries meaning, and deliberately empty where it is decorative and repeated next to text. Every SVG file has a title and aria-label. Checked automatically, and the count changes with each addition so we did not fix a number here.",fr:"Toutes les images des pages HTML ont un attribut alt : une description quand elle porte du sens, vide volontairement quand elle est décorative et répétée à côté d un texte. Chaque fichier SVG a un title et un aria-label. Vérifié automatiquement ; le nombre change à chaque ajout, nous ne l avons donc pas figé ici.",de:"Alle Bilder in den HTML-Seiten haben ein alt-Attribut: eine Beschreibung, wo es Bedeutung trägt, und bewusst leer, wo es dekorativ und neben Text wiederholt ist. Jede SVG-Datei hat title und aria-label. Automatisch geprüft; die Zahl ändert sich mit jedem Zusatz, deshalb steht hier keine feste Zahl.",es:"Todas las imágenes de las páginas HTML tienen atributo alt: descripción cuando aporta significado, y vacío a propósito cuando es decorativa y se repite junto a un texto. Cada archivo SVG tiene title y aria-label. Comprobado automáticamente; el número cambia con cada añadido, así que no lo fijamos aquí."},
    "dq_012": {ar:"لا وميض ولا حركة",en:"No flashing and no motion",fr:"Ni clignotement ni animation",de:"Kein Flackern, keine Bewegung",es:"Sin parpadeos ni movimiento"},
    "dq_013": {ar:"لا @keyframes ولا animation ولا transition ولا مؤقتات (setTimeout/setInterval) في أي ملف. WCAG 2.3.1 مُحقَّق.",en:"No @keyframes, no animation, no transition and no timers (setTimeout/setInterval) in any file. WCAG 2.3.1 is met.",fr:"Aucun @keyframes, aucune animation, aucune transition et aucun minuteur (setTimeout/setInterval) dans aucun fichier. WCAG 2.3.1 est respecté.",de:"Keine @keyframes, keine animation, keine transition und keine Timer (setTimeout/setInterval) in irgendeiner Datei. WCAG 2.3.1 ist erfüllt.",es:"Sin @keyframes, sin animation, sin transition y sin temporizadores (setTimeout/setInterval) en ningún archivo. Se cumple WCAG 2.3.1."},
    "dq_014": {ar:"لا اعتماد على الصوت",en:"No reliance on sound",fr:"Aucune dépendance au son",de:"Keine Abhängigkeit vom Ton",es:"Sin depender del sonido"},
    "dq_015": {ar:"لا audio ولا video ولا Audio API ولا speechSynthesis. الجرس في القصص يُستبدل بإشارة مرئية. فُحص آليًا.",en:"No audio, no video, no Audio API and no speechSynthesis. The bell in the stories is replaced by a visual signal. Checked automatically.",fr:"Ni audio, ni vidéo, ni Audio API, ni speechSynthesis. La sonnerie des histoires est remplacée par un signal visuel. Vérifié automatiquement.",de:"Kein audio, kein video, keine Audio-API und kein speechSynthesis. Die Klingel in den Geschichten ist durch ein sichtbares Zeichen ersetzt. Automatisch geprüft.",es:"Sin audio, sin vídeo, sin Audio API y sin speechSynthesis. El timbre de las historias se sustituye por una señal visual. Comprobado automáticamente."},
    "dq_016": {ar:"لا سحب وإفلات",en:"No drag and drop",fr:"Pas de glisser-déposer",de:"Kein Ziehen und Ablegen",es:"Sin arrastrar y soltar"},
    "dq_017": {ar:"كل التفاعلات بضغطة واحدة (WCAG 2.5.7).",en:"Every interaction is a single press (WCAG 2.5.7).",fr:"Toutes les interactions se font d un seul appui (WCAG 2.5.7).",de:"Alle Interaktionen sind ein einzelner Tipp (WCAG 2.5.7).",es:"Todas las interacciones son una sola pulsación (WCAG 2.5.7)."},
    "dq_018": {ar:"مفيش موارد خارجية",en:"No external resources",fr:"Aucune ressource externe",de:"Keine externen Ressourcen",es:"Sin recursos externos"},
    "dq_019": {ar:"لا صور ولا خطوط ولا سكربتات من الإنترنت. خط Tajawal محلي. الروابط الخارجية الوحيدة هي المصادر في صفحة المعلم والأقسام.",en:"No images, fonts or scripts from the internet. The Tajawal font is local. The only external links are the sources listed on the teacher page and on the section pages.",fr:"Aucune image, police ou script venant d internet. La police Tajawal est locale. Les seuls liens externes sont les sources citées sur la page enseignant et dans les pages des sections.",de:"Keine Bilder, Schriften oder Skripte aus dem Internet. Die Schrift Tajawal ist lokal. Externe Links gibt es nur zu den Quellen, die auf der Lehrerseite und auf den Bereichsseiten genannt sind.",es:"Sin imágenes, fuentes ni scripts de internet. La fuente Tajawal es local. Los únicos enlaces externos son las fuentes citadas en la página del docente y en las páginas de las secciones."},
    "dq_020": {ar:"RTL والمصطلحات",en:"RTL and terminology",fr:"RTL et terminologie",de:"RTL und Begriffe",es:"RTL y terminología"},
    "dq_021": {ar:"كل الصفحات lang=ar dir=rtl. المصطلحات: «ذوو الهمم»، «ضعاف السمع»، «الصم».",en:"All pages are lang=ar dir=rtl. Terminology: people of determination, children with hearing loss, deaf.",fr:"Toutes les pages sont lang=ar dir=rtl. Terminologie : personnes en situation de handicap, malentendants, sourds.",de:"Alle Seiten sind lang=ar dir=rtl. Begriffe: Menschen mit Beeinträchtigung, Kinder mit Hörverlust, gehörlos.",es:"Todas las páginas son lang=ar dir=rtl. Terminología: personas con capacidades diferentes, con pérdida auditiva, sordas."},
    "dq_022": {ar:"قياسات التباين",en:"Contrast measurements",fr:"Mesures de contraste",de:"Kontrastmessungen",es:"Mediciones de contraste"},
    "dq_023": {ar:"الزوج",en:"Pair",fr:"Paire",de:"Paar",es:"Par"},
    "dq_024": {ar:"النسبة",en:"Ratio",fr:"Rapport",de:"Verhältnis",es:"Relación"},
    "dq_025": {ar:"المطلوب",en:"Required",fr:"Exigé",de:"Erforderlich",es:"Exigido"},
    "dq_026": {ar:"نص عادي #111 على أبيض",en:"Normal text #111 on white",fr:"Texte normal #111 sur blanc",de:"Normaltext #111 auf Weiß",es:"Texto normal #111 sobre blanco"},
    "dq_027": {ar:"الحد الأدنى 4.5:1",en:"Minimum 4.5:1",fr:"Minimum 4,5:1",de:"Mindestens 4,5:1",es:"Mínimo 4,5:1"},
    "dq_028": {ar:"رابط #0a3a8a على أبيض",en:"Link #0a3a8a on white",fr:"Lien #0a3a8a sur blanc",de:"Link #0a3a8a auf Weiß",es:"Enlace #0a3a8a sobre blanco"},
    "dq_029": {ar:"ترويسة: ذهبي على كحلي",en:"Header: gold on navy",fr:"En-tête : or sur bleu marine",de:"Kopfbereich: Gold auf Marineblau",es:"Encabezado: dorado sobre azul marino"},
    "dq_030": {ar:"تغذية راجعة صحيحة (أخضر غامق) على أبيض",en:"Correct feedback (dark green) on white",fr:"Retour correct (vert foncé) sur blanc",de:"Richtiges Feedback (dunkelgrün) auf Weiß",es:"Respuesta correcta (verde oscuro) sobre blanco"},
    "dq_031": {ar:"تغذية راجعة خطأ (بني غامق) على أبيض",en:"Wrong feedback (dark brown) on white",fr:"Retour incorrect (brun foncé) sur blanc",de:"Falsches Feedback (dunkelbraun) auf Weiß",es:"Respuesta incorrecta (marrón oscuro) sobre blanco"},
    "dq_032": {ar:"وضع التباين العالي: أبيض على أسود",en:"High contrast mode: white on black",fr:"Mode fort contraste : blanc sur noir",de:"Hoher Kontrast: Weiß auf Schwarz",es:"Modo de alto contraste: blanco sobre negro"},
    "dq_033": {ar:"وضع التباين العالي: روابط صفراء على أسود",en:"High contrast mode: yellow links on black",fr:"Mode fort contraste : liens jaunes sur noir",de:"Hoher Kontrast: gelbe Links auf Schwarz",es:"Modo de alto contraste: enlaces amarillos sobre negro"},
    "dq_034": {ar:"ما لم نفحصه",en:"What we did not check",fr:"Ce que nous n avons pas vérifié",de:"Was wir nicht geprüft haben",es:"Lo que no hemos comprobado"},
    "dq_035": {ar:"قارئ شاشة حقيقي (NVDA, VoiceOver, TalkBack).",en:"A real screen reader (NVDA, VoiceOver, TalkBack).",fr:"Un vrai lecteur d écran (NVDA, VoiceOver, TalkBack).",de:"Einen echten Screenreader (NVDA, VoiceOver, TalkBack).",es:"Un lector de pantalla real (NVDA, VoiceOver, TalkBack)."},
    "dq_036": {ar:"مفتاح خارجي (switch) أو تتبع العين.",en:"An external switch or eye tracking.",fr:"Un contacteur externe ou le suivi oculaire.",de:"Einen externen Taster oder Eye-Tracking.",es:"Un pulsador externo o seguimiento ocular."},
    "dq_037": {ar:"اختبار مع طلاب حقيقيين من الفئات المذكورة.",en:"Testing with real students from the groups mentioned.",fr:"Un test avec de vrais élèves des groupes cités.",de:"Tests mit echten Schülern der genannten Gruppen.",es:"Pruebas con estudiantes reales de los grupos citados."},
    "dq_038": {ar:"تباين ألوان الرسوم نفسها (الوجوه والأشياء) لمن لديه عمى ألوان: الرسوم لا تعتمد على اللون وحده، لكننا لم نختبرها بمحاكي عمى الألوان.",en:"Colour contrast inside the drawings themselves (faces and objects) for colour-blind users: the drawings do not rely on colour alone, but we have not tested them with a colour-blindness simulator.",fr:"Le contraste des couleurs dans les dessins eux-mêmes (visages et objets) pour les daltoniens : les dessins ne reposent pas sur la couleur seule, mais nous ne les avons pas testés avec un simulateur de daltonisme.",de:"Farbkontraste in den Zeichnungen selbst (Gesichter und Dinge) für farbfehlsichtige Nutzer: Die Zeichnungen beruhen nicht allein auf Farbe, aber wir haben sie nicht mit einem Farbfehlsichtigkeits-Simulator geprüft.",es:"El contraste de color dentro de los dibujos (caras y objetos) para personas con daltonismo: los dibujos no dependen solo del color, pero no los hemos probado con un simulador de daltonismo."},
    "dq_039": {ar:"كيف تبدأ بخطوات صغيرة، وما الذي يحتاج متخصصًا، ومن أين أتت المعلومات.",en:"How to start with small steps, what needs a specialist, and where the information came from.",fr:"Comment commencer par de petits pas, ce qui demande un spécialiste, et d où viennent les informations.",de:"Wie man mit kleinen Schritten beginnt, was Fachleute braucht und woher die Informationen kommen.",es:"Cómo empezar con pasos pequeños, qué necesita un especialista y de dónde viene la información."},
    "dq_040": {ar:"اسأل: ما الذي يحتاجه الطالب فعلًا اليوم؟ اختر أداة واحدة فقط.",en:"Ask: what does the student actually need today? Choose one tool only.",fr:"Demandez : de quoi l élève a-t-il vraiment besoin aujourd hui ? Choisissez un seul outil.",de:"Frag: Was braucht der Schüler heute wirklich? Wähle nur ein Werkzeug.",es:"Pregunta: ¿qué necesita el alumno de verdad hoy? Elige una sola herramienta."},
    "dq_041": {ar:"جرّبها أسبوعًا وراقب: هل يستخدمها بنفسه؟ هل يرتاح أم يتوتر؟",en:"Try it for a week and watch: does he use it himself? Does he relax or get tense?",fr:"Essayez-la une semaine et observez : l utilise-t-il seul ? Se détend-il ou se tend-il ?",de:"Eine Woche ausprobieren und beobachten: nutzt er es selbst? Wird er ruhiger oder angespannter?",es:"Pruébala una semana y observa: ¿la usa él solo? ¿Se relaja o se tensa?"},
    "dq_042": {ar:"أضف أداة ثانية. لا تُدخل أكثر من تغيير واحد في الأسبوع.",en:"Add a second tool. Do not introduce more than one change per week.",fr:"Ajoutez un deuxième outil. N introduisez pas plus d un changement par semaine.",de:"Füge ein zweites Werkzeug hinzu. Nicht mehr als eine Änderung pro Woche.",es:"Añade una segunda herramienta. No introduzcas más de un cambio por semana."},
    "dq_043": {ar:"الأداة",en:"Tool",fr:"Outil",de:"Werkzeug",es:"Herramienta"},
    "dq_044": {ar:"لمن",en:"For whom",fr:"Pour qui",de:"Für wen",es:"Para quién"},
    "dq_045": {ar:"الاستخدام",en:"Use",fr:"Usage",de:"Anwendung",es:"Uso"},
    "dq_046": {ar:"من لا يتكلم أو يتكلم قليلًا، وضعاف السمع",en:"Children who do not speak or speak little, and children with hearing loss",fr:"Ceux qui ne parlent pas ou parlent peu, et les malentendants",de:"Kinder, die nicht oder wenig sprechen, und Kinder mit Hörverlust",es:"Quienes no hablan o hablan poco, y con pérdida auditiva"},
    "dq_047": {ar:"ابدأ بـ 3 إلى 5 بطاقات لأشياء يحبها الطفل. عند طلبه الشيء بالبطاقة، أعطه إياه فورًا. أضف بطاقات تدريجيًا.",en:"Start with 3 to 5 cards for things the child loves. When he asks for the thing with a card, give it at once. Add cards gradually.",fr:"Commencez par 3 à 5 cartes d objets que l enfant aime. Quand il demande l objet avec une carte, donnez-le-lui tout de suite. Ajoutez des cartes progressivement.",de:"Beginne mit 3 bis 5 Karten für Dinge, die das Kind mag. Wenn es das Ding mit einer Karte erbittet, sofort geben. Karten schrittweise ergänzen.",es:"Empieza con 3 a 5 tarjetas de cosas que al niño le gustan. Cuando pida la cosa con la tarjeta, dásela de inmediato. Añade tarjetas poco a poco."},
    "dq_048": {ar:"الطفل يضغط بطاقات «أريد» + شيء، ثم يعرض الشاشة.",en:"The child taps the want card plus an item, then shows the screen.",fr:"L enfant touche la carte je veux + un objet, puis montre l écran.",de:"Das Kind tippt die Karte Ich möchte + einen Gegenstand und zeigt den Bildschirm.",es:"El niño toca la tarjeta quiero + un objeto y muestra la pantalla."},
    "dq_049": {ar:"التوحّد، وكل من يحتاج توقّع الموقف",en:"Autism, and anyone who needs to predict the situation",fr:"L autisme, et tous ceux qui ont besoin d anticiper la situation",de:"Autismus und alle, die die Situation vorhersehen müssen",es:"El autismo y quienes necesitan anticipar la situación"},
    "dq_050": {ar:"اقرأها قبل الموقف بهدوء. كررها حسب الحاجة.",en:"Read it calmly before the situation. Repeat as needed.",fr:"Lisez-la calmement avant la situation. Répétez au besoin.",de:"Ruhig vor der Situation lesen. Bei Bedarf wiederholen.",es:"Léela con calma antes de la situación. Repítela según haga falta."},
    "dq_051": {ar:"التوحّد، الإعاقة الذهنية، فرط الحركة وتشتت الانتباه",en:"Autism, intellectual disability, ADHD",fr:"L autisme, la déficience intellectuelle, le TDAH",de:"Autismus, geistige Behinderung, ADHS",es:"El autismo, la discapacidad intelectual, el TDAH"},
    "dq_052": {ar:"اطبع فارغًا أو خصصه على الشاشة. أخبر الطفل بالتغييرات قبل حدوثها.",en:"Print it blank or fill it on screen. Tell the child about changes before they happen.",fr:"Imprimez-le vierge ou remplissez-le à l écran. Prévenez l enfant des changements avant qu ils arrivent.",de:"Leer drucken oder am Bildschirm füllen. Das Kind vor Änderungen informieren.",es:"Imprímelo en blanco o rellénalo en pantalla. Avisa al niño de los cambios antes de que ocurran."},
    "dq_053": {ar:"الألعاب",en:"Games",fr:"Jeux",de:"Spiele",es:"Juegos"},
    "dq_054": {ar:"لا مؤقت ولا أخطاء محتسبة. اجلس بجانب الطفل ولا تستعجله.",en:"No timer and no counted mistakes. Sit beside the child and do not rush him.",fr:"Pas de minuteur et pas d erreurs comptées. Asseyez-vous à côté de l enfant sans le presser.",de:"Kein Timer und keine gezählten Fehler. Setz dich neben das Kind und drängle es nicht.",es:"Sin temporizador y sin errores contados. Siéntate junto al niño y no lo apresures."},
    "dq_055": {ar:"من ينفعل بسرعة، وفرط الحركة والاندفاع",en:"Children who get upset quickly, and hyperactivity with impulsivity",fr:"Ceux qui s emportent vite, et l hyperactivité avec impulsivité",de:"Kinder, die schnell aus der Fassung geraten, und Hyperaktivität mit Impulsivität",es:"Quienes se alteran rápido, y la hiperactividad con impulsividad"},
    "dq_056": {ar:"علّقها في ركن الهدوء وتدرّبوا عليها وهو هادئ.",en:"Hang it in the calm corner and practise it while he is calm.",fr:"Affichez-la dans le coin calme et entraînez-vous quand il est calme.",de:"In der Ruheecke aufhängen und üben, solange es ruhig ist.",es:"Cuélgalo en el rincón de calma y practícalo cuando esté tranquilo."},
    "dq_057": {ar:"لغة محترمة",en:"Respectful language",fr:"Un langage respectueux",de:"Respektvolle Sprache",es:"Lenguaje respetuoso"},
    "dq_058": {ar:"نقول «ذوو الهمم» و«ضعاف السمع» أو «الصم»، ونخاطب الطالب باسمه أولًا.",en:"We say people of determination, children with hearing loss or deaf, and we address the student by name first.",fr:"Nous disons personnes en situation de handicap, malentendants ou sourds, et nous nous adressons d abord à l élève par son nom.",de:"Wir sagen Menschen mit Beeinträchtigung, Kinder mit Hörverlust oder gehörlos, und sprechen den Schüler zuerst mit Namen an.",es:"Decimos personas con capacidades diferentes, con pérdida auditiva o sordas, y nos dirigimos al alumno primero por su nombre."},
    "dq_059": {ar:"نتحدث عن الاحتياج والدعم، لا عن الشفقة أو المجاملة.",en:"We talk about the need and the support, not pity or flattery.",fr:"Nous parlons du besoin et du soutien, pas de pitié ni de complaisance.",de:"Wir sprechen über Bedarf und Unterstützung, nicht über Mitleid oder Gefälligkeiten.",es:"Hablamos de la necesidad y el apoyo, no de lástima ni de halagos."},
    "dq_060": {ar:"نتوقع من الطالب ما يناسب قدرته، ونحتفل بما أنجزه فعلًا.",en:"We expect what fits the student s ability, and celebrate what he actually achieved.",fr:"Nous attendons de l élève ce qui correspond à ses capacités, et nous célébrons ce qu il a réellement accompli.",de:"Wir erwarten, was zur Fähigkeit des Schülers passt, und feiern, was er wirklich geschafft hat.",es:"Esperamos lo que corresponde a la capacidad del alumno y celebramos lo que logró de verdad."},
    "dq_061": {ar:"ما نعتمد عليه",en:"What we rely on",fr:"Ce sur quoi nous nous appuyons",de:"Worauf wir uns stützen",es:"En qué nos apoyamos"},
    "dq_062": {ar:"بطاقات PECS:",en:"PECS cards:",fr:"Cartes PECS :",de:"PECS-Karten:",es:"Tarjetas PECS:"},
    "dq_063": {ar:"مراجعات 2024 تدعم أثر التواصل بالصور، وتبين أن التطبيق الناجح يحتاج تدريب القائمين عليه ودعمًا مستمرًا.",en:"2024 reviews support the effect of picture communication and show that successful use needs training for those who run it and ongoing support.",fr:"Les revues de 2024 soutiennent l effet de la communication par images et montrent qu une mise en œuvre réussie demande de former ceux qui l appliquent et un soutien continu.",de:"Übersichten von 2024 stützen die Wirkung von Bildkommunikation und zeigen, dass erfolgreiche Anwendung Schulung der Beteiligten und laufende Unterstützung braucht.",es:"Las revisiones de 2024 respaldan el efecto de la comunicación con imágenes y muestran que su uso exitoso requiere formación de quienes la aplican y apoyo continuo."},
    "dq_064": {ar:"معايير كارول غراي 10.3.",en:"Carol Gray s 10.3 criteria.",fr:"Les critères 10.3 de Carol Gray.",de:"Carol Grays Kriterien 10.3.",es:"Los criterios 10.3 de Carol Gray."},
    "dq_065": {ar:"TEACCH والتنظيم البصري:",en:"TEACCH and visual structure:",fr:"TEACCH et la structuration visuelle :",de:"TEACCH und visuelle Strukturierung:",es:"TEACCH y estructuración visual:"},
    "dq_066": {ar:"مراجعات حديثة للجداول البصرية والتعليم المنظم.",en:"Recent reviews of visual schedules and structured teaching.",fr:"Des revues récentes sur les plannings visuels et l enseignement structuré.",de:"Neuere Übersichten zu Bildplänen und strukturiertem Unterrichten.",es:"Revisiones recientes sobre horarios visuales y enseñanza estructurada."},
    "dq_067": {ar:"تقديم المحتوى بأكثر من طريقة، وأكثر من وسيلة للاستجابة (إرشادات 3.0 من CAST).",en:"Presenting content in more than one way, and more than one means of response (CAST guidelines 3.0).",fr:"Présenter le contenu de plusieurs façons, et plus d un moyen de réponse (recommandations CAST 3.0).",de:"Inhalte auf mehr als eine Weise anbieten und mehr als einen Weg zur Antwort (CAST-Richtlinien 3.0).",es:"Presentar el contenido de más de una forma y más de un medio de respuesta (pautas CAST 3.0)."},
    "dq_068": {ar:"حجم الهدف، ووضوح التركيز، وعدم الاعتماد على السحب، وغيرها.",en:"Target size, visible focus, not relying on dragging, and more.",fr:"La taille de la cible, la visibilité du focus, l absence de glisser-déposer, entre autres.",de:"Zielgröße, sichtbarer Fokus, kein Ziehen und mehr.",es:"El tamaño del objetivo, la visibilidad del foco, no depender de arrastrar, y más."},
    "dq_069": {ar:"حدود صريحة",en:"Clear limits",fr:"Des limites claires",de:"Klare Grenzen",es:"Límites claros"},
    "dq_070": {ar:"هذه أدوات مساندة، وليست تقييمًا ولا علاجًا ولا بديلًا عن أخصائي.",en:"These are support tools, not an assessment, a treatment, or a substitute for a specialist.",fr:"Ce sont des outils de soutien, pas une évaluation, un traitement, ni un remplacement d un spécialiste.",de:"Das sind unterstützende Werkzeuge, keine Diagnostik, keine Behandlung und kein Ersatz für Fachleute.",es:"Son herramientas de apoyo, no una evaluación, un tratamiento ni un sustituto de un especialista."},
    "dq_071": {ar:"لم تُختبر مع أطفال أو مع تقنيات مساعدة حقيقية. اضبطها بملاحظتك.",en:"They have not been tested with children or with real assistive technology. Adjust them from your own observation.",fr:"Ils n ont pas été testés avec des enfants ni avec de vraies technologies d assistance. Ajustez-les selon votre observation.",de:"Sie wurden nicht mit Kindern oder echter Assistenztechnik getestet. Nach eigener Beobachtung anpassen.",es:"No se han probado con niños ni con tecnología de apoyo real. Ajusta según tu observación."},
    "dq_072": {ar:"لا توجد فيديوهات لغة إشارة: تحتاج مصوّرًا ومترجمًا معتمدًا.",en:"There are no sign language videos: they need a camera operator and a certified interpreter.",fr:"Il n y a pas de vidéos en langue des signes : il faut un cadreur et un interprète certifié.",de:"Es gibt keine Gebärdensprachvideos: sie brauchen Kamera und zertifiziertes Dolmetschen.",es:"No hay vídeos en lengua de signos: requieren cámara e intérprete certificado."},
    "dq_073": {ar:"أدلة PECS ومعظم أدلة الجداول البصرية مأخوذة من دراسات على التوحّد. استعمالها مع غيرهم منطقي لكنه أقل توثيقًا.",en:"PECS guides and most visual schedule guides come from studies on autism. Using them with others is reasonable but less documented.",fr:"Les guides PECS et la plupart des guides de plannings visuels viennent d études sur l autisme. Les utiliser avec d autres est logique mais moins documenté.",de:"PECS-Leitfäden und die meisten Leitfäden zu Bildplänen stammen aus Studien zu Autismus. Die Nutzung bei anderen ist sinnvoll, aber weniger belegt.",es:"Las guías PECS y la mayoría de las de horarios visuales vienen de estudios sobre autismo. Usarlas con otros es razonable pero está menos documentado."},
    "dq_074": {ar:"لم نجد ضمن بحثنا مرجعًا مصريًا رسميًا يحدد منهجًا بعينه لهذه الأدوات. ما ورد من مصادر مصرية يخص تعليم الصم والمنصات.",en:"In our search we did not find an official Egyptian reference setting out a particular approach for these tools. The Egyptian sources we found concern deaf education and platforms.",fr:"Dans nos recherches, nous n avons pas trouvé de référence égyptienne officielle fixant une approche précise pour ces outils. Les sources égyptiennes trouvées concernent l éducation des sourds et les plateformes.",de:"In unserer Suche fanden wir keine offizielle ägyptische Quelle, die für diese Werkzeuge ein bestimmtes Vorgehen festlegt. Die ägyptischen Quellen betreffen Gehörlosenbildung und Plattformen.",es:"En nuestra búsqueda no encontramos una referencia egipcia oficial que fije un enfoque concreto para estas herramientas. Las fuentes egipcias halladas tratan de educación de sordos y plataformas."},
    "dq_075": {ar:"كل المصادر",en:"All sources",fr:"Toutes les sources",de:"Alle Quellen",es:"Todas las fuentes"},
    "dq_076": {ar:"Disability Inclusive Education in Egypt (Humanity & Inclusion، 2022)",en:"Disability Inclusive Education in Egypt (Humanity & Inclusion, 2022)",fr:"Disability Inclusive Education in Egypt (Humanity & Inclusion, 2022)",de:"Disability Inclusive Education in Egypt (Humanity & Inclusion, 2022)",es:"Disability Inclusive Education in Egypt (Humanity & Inclusion, 2022)"},
    "dq_077": {ar:"تاريخ الاطلاع على المصادر: 4 ديسمبر 2026.",en:"Sources accessed on 4 December 2026.",fr:"Sources consultées le 4 décembre 2026.",de:"Quellen abgerufen am 4. Dezember 2026.",es:"Fuentes consultadas el 4 de diciembre de 2026."},
  };
  Object.keys(X12).forEach(function (k) { ['ar','en','fr','de','es'].forEach(function (l) { if (D[l] && X12[k][l]) D[l][k] = X12[k][l]; }); TXT[X12[k].ar] = k; });

  var X13 = {
    "dr_001": {ar:"فرط الحركة وتشتت الانتباه (ADHD)",en:"ADHD",fr:"Le TDAH",de:"ADHS",es:"El TDAH"},
    "dr_002": {ar:"الحركة الزائدة والاندفاع ليسا سوء أدب. الطفل يحتاج تعليمات أقصر، وبيئة أقل تشتيتًا، وحركة مسموح بها في وقتها، ومتابعة يومية قصيرة بين البيت والمدرسة.",en:"Hyperactivity and impulsivity are not bad manners. The child needs shorter instructions, a less distracting environment, movement allowed at the right time, and a short daily follow-up between home and school.",fr:"L hyperactivité et l impulsivité ne sont pas de l impolitesse. L enfant a besoin de consignes plus courtes, d un environnement moins distrayant, de mouvement autorisé au bon moment, et d un suivi quotidien court entre la maison et l école.",de:"Hyperaktivität und Impulsivität sind keine Unhöflichkeit. Das Kind braucht kürzere Anweisungen, eine weniger ablenkende Umgebung, erlaubte Bewegung zur richtigen Zeit und eine kurze tägliche Rückmeldung zwischen Elternhaus und Schule.",es:"La hiperactividad y la impulsividad no son mala educación. El niño necesita instrucciones más cortas, un entorno con menos distracciones, movimiento permitido en su momento y un seguimiento diario breve entre casa y escuela."},
    "dr_003": {ar:"«الآن» ثم «بعد ذلك»، ويُطبع",en:"Now, then, and it prints",fr:"Maintenant, puis ensuite, et il s imprime",de:"Jetzt, dann, und es lässt sich drucken",es:"Ahora, luego después, y se imprime"},
    "dr_004": {ar:"أربع خطوات تُعلَّق في مكان واضح",en:"Four steps to hang in a clear place",fr:"Quatre étapes à afficher dans un endroit visible",de:"Vier Schritte zum Aufhängen an einem klaren Platz",es:"Cuatro pasos para colgar en un lugar visible"},
    "dr_005": {ar:"كل الأدوات هنا بلا صوت وبلا مؤقتات. المؤقّت يزيد التوتر عند الطفل الاندفاعي، فنستبدله بعدد المهام: «فاضل ثلاث مسائل» بدل «فاضل خمس دقائق».",en:"All the tools here have no sound and no timers. A timer raises tension in an impulsive child, so we replace it with a count of tasks: three problems left instead of five minutes left.",fr:"Tous les outils ici sont sans son et sans minuteur. Le minuteur augmente la tension chez l enfant impulsif, nous le remplaçons par un nombre de tâches : trois exercices restants au lieu de cinq minutes restantes.",de:"Alle Werkzeuge hier haben keinen Ton und keine Timer. Ein Timer erhöht die Spannung beim impulsiven Kind, deshalb ersetzen wir ihn durch eine Aufgabenzahl: noch drei Aufgaben statt noch fünf Minuten.",es:"Todas las herramientas de aquí no tienen sonido ni temporizadores. El temporizador aumenta la tensión en el niño impulsivo, así que lo sustituimos por un número de tareas: quedan tres ejercicios en lugar de quedan cinco minutos."},
    "dr_006": {ar:"كيف يظهر في الفصل",en:"How it shows up in class",fr:"Comment cela se manifeste en classe",de:"Wie es sich im Unterricht zeigt",es:"Cómo se manifiesta en clase"},
    "dr_007": {ar:"يظهر اضطراب فرط الحركة وتشتت الانتباه على ثلاث صور: تشتت انتباه غالب، أو فرط حركة واندفاع غالب، أو الاثنان معًا. ولكل صورة خطوة أولى. هذا الجدول وصف لما يراه المعلم، وليس تشخيصًا.",en:"ADHD shows up in three forms: mostly inattention, mostly hyperactivity and impulsivity, or both together. Each form has a first step. This table describes what the teacher sees; it is not a diagnosis.",fr:"Le TDAH se présente sous trois formes : plutôt inattention, plutôt hyperactivité et impulsivité, ou les deux ensemble. Chaque forme a une première étape. Ce tableau décrit ce que voit l enseignant ; ce n est pas un diagnostic.",de:"ADHS zeigt sich in drei Formen: überwiegend Unaufmerksamkeit, überwiegend Hyperaktivität und Impulsivität oder beides zusammen. Jede Form hat einen ersten Schritt. Diese Tabelle beschreibt, was die Lehrkraft sieht; sie ist keine Diagnose.",es:"El TDAH se manifiesta de tres formas: sobre todo desatención, sobre todo hiperactividad e impulsividad, o ambas juntas. Cada forma tiene un primer paso. Esta tabla describe lo que ve el docente; no es un diagnóstico."},
    "dr_008": {ar:"العلامة",en:"Sign",fr:"Le signe",de:"Zeichen",es:"Señal"},
    "dr_009": {ar:"كيف تبدو في الحصة",en:"What it looks like in the lesson",fr:"À quoi cela ressemble en classe",de:"Wie es in der Stunde aussieht",es:"Cómo se ve en la clase"},
    "dr_010": {ar:"أول خطوة للمعلم",en:"The teacher s first step",fr:"La première étape pour l enseignant",de:"Der erste Schritt für die Lehrkraft",es:"El primer paso para el docente"},
    "dr_011": {ar:"سرحان وانتباه بعيد",en:"Daydreaming and drifting attention",fr:"Rêverie et attention qui s échappe",de:"Verträumtheit und abschweifende Aufmerksamkeit",es:"Soñar despierto y atención que se escapa"},
    "dr_012": {ar:"ينظر إلى السبورة، ثم يسأل بعد الشرح: نعمل إيه؟ أو ينسى الخطوة الأولى.",en:"He looks at the board, then asks after the explanation: what do we do? Or forgets the first step.",fr:"Il regarde le tableau, puis demande après l explication : on fait quoi ? Ou oublie la première étape.",de:"Er schaut an die Tafel und fragt nach der Erklärung: Was machen wir? Oder vergisst den ersten Schritt.",es:"Mira la pizarra y luego pregunta tras la explicación: ¿qué hacemos? O olvida el primer paso."},
    "dr_013": {ar:"قف قريبًا منه، نادِه باسمه، واطلب منه أن يعيد التعليمات بجملته.",en:"Stand near him, say his name, and ask him to repeat the instructions in his own words.",fr:"Tenez-vous près de lui, dites son nom et demandez-lui de répéter la consigne avec ses mots.",de:"Stell dich nah zu ihm, nenne seinen Namen und bitte ihn, die Anweisung mit eigenen Worten zu wiederholen.",es:"Ponte cerca, di su nombre y pídele que repita las instrucciones con sus palabras."},
    "dr_014": {ar:"مهمة تبدأ ولا تنتهي",en:"A task that starts and never ends",fr:"Une tâche qui commence sans finir",de:"Eine Aufgabe, die beginnt und nicht endet",es:"Una tarea que empieza y no termina"},
    "dr_015": {ar:"يبدأ المسائل ويتوقف عند الثالثة ويرسم على الورقة، أو يسلّم الورقة فارغة.",en:"He starts the problems, stops at the third, draws on the sheet, or hands it in empty.",fr:"Il commence les exercices, s arrête au troisième, dessine sur la feuille, ou rend la feuille vide.",de:"Er beginnt die Aufgaben, hört bei der dritten auf, malt auf das Blatt oder gibt es leer ab.",es:"Empieza los ejercicios, se detiene en el tercero, dibuja en la hoja o la entrega vacía."},
    "dr_016": {ar:"قسّم الورقة: خمس مسائل الآن، ثم راحة. وعلّم نهاية المهمة بعلامة واضحة.",en:"Split the sheet: five problems now, then a break. Mark the end of the task with a clear sign.",fr:"Découpez la feuille : cinq exercices maintenant, puis une pause. Marquez la fin de la tâche par un signe clair.",de:"Teile das Blatt: fünf Aufgaben jetzt, dann eine Pause. Markiere das Ende der Aufgabe mit einem klaren Zeichen.",es:"Divide la hoja: cinco ejercicios ahora y luego un descanso. Marca el final de la tarea con una señal clara."},
    "dr_017": {ar:"أدوات مفقودة",en:"Missing tools",fr:"Matériel perdu",de:"Fehlende Sachen",es:"Material perdido"},
    "dr_018": {ar:"قلم ضائع، كراسة في البيت، واجب غير مسجّل، وبحث في الشنطة كل صباح.",en:"A lost pen, an exercise book at home, homework not written down, and a search through the bag every morning.",fr:"Un stylo perdu, un cahier à la maison, un devoir non noté, et une fouille du cartable chaque matin.",de:"Ein verlorener Stift, ein Heft zu Hause, nicht notierte Hausaufgaben und jeden Morgen Suchen in der Tasche.",es:"Un bolígrafo perdido, un cuaderno en casa, deberes sin apuntar y una búsqueda en la mochila cada mañana."},
    "dr_019": {ar:"مجلد واحد للواجب، وقائمة مصوّرة على الدرج، وقلم احتياطي في المدرسة.",en:"One homework folder, a picture list on the desk, and a spare pen at school.",fr:"Un seul classeur de devoirs, une liste illustrée sur le bureau, et un stylo de rechange à l école.",de:"Eine Hausaufgabenmappe, eine Bildliste am Tisch und ein Ersatzstift in der Schule.",es:"Una carpeta única para los deberes, una lista con imágenes en el pupitre y un bolígrafo de repuesto en la escuela."},
    "dr_020": {ar:"حركة لا تتوقف",en:"Movement that does not stop",fr:"Un mouvement qui ne s arrête pas",de:"Bewegung, die nicht aufhört",es:"Movimiento que no para"},
    "dr_021": {ar:"يتحرك على الكرسي، يقف بلا إذن، يلعب بالقلم، ويخرج من مكانه لسبب صغير.",en:"He wriggles on the chair, stands without permission, plays with the pen, and leaves his place for a small reason.",fr:"Il bouge sur la chaise, se lève sans permission, joue avec son stylo et quitte sa place pour peu de chose.",de:"Er rutscht auf dem Stuhl, steht ohne Erlaubnis auf, spielt mit dem Stift und verlässt den Platz wegen Kleinigkeiten.",es:"Se mueve en la silla, se levanta sin permiso, juega con el bolígrafo y deja su sitio por poca cosa."},
    "dr_022": {ar:"أعطه حركة مشروعة: يوزّع الأوراق، يمسح السبورة، يحضر شيئًا من الدولاب.",en:"Give him allowed movement: hand out papers, wipe the board, fetch something from the cupboard.",fr:"Donnez-lui un mouvement autorisé : distribuer les feuilles, effacer le tableau, aller chercher quelque chose au placard.",de:"Gib ihm erlaubte Bewegung: Blätter austeilen, die Tafel wischen, etwas aus dem Schrank holen.",es:"Dale movimiento permitido: repartir hojas, borrar la pizarra, traer algo del armario."},
    "dr_023": {ar:"مقاطعة متكررة",en:"Frequent interrupting",fr:"Interruptions fréquentes",de:"Häufiges Unterbrechen",es:"Interrupciones frecuentes"},
    "dr_024": {ar:"يقطع الشرح، ويجيب قبل نهاية السؤال، ويأخذ شيئًا من زميله بلا استئذان.",en:"He cuts into the explanation, answers before the question ends, and takes something from a classmate without asking.",fr:"Il coupe l explication, répond avant la fin de la question et prend quelque chose à un camarade sans demander.",de:"Er unterbricht die Erklärung, antwortet vor dem Ende der Frage und nimmt einem Mitschüler etwas ohne zu fragen.",es:"Interrumpe la explicación, responde antes de que acabe la pregunta y toma algo de un compañero sin pedir."},
    "dr_025": {ar:"اتفق معه على إشارة للانتظار، وامدحه في اللحظة التي انتظر فيها فعلًا.",en:"Agree a waiting signal with him, and praise him at the moment he actually waited.",fr:"Convenez avec lui d un signal d attente, et félicitez-le au moment où il a réellement attendu.",de:"Vereinbare mit ihm ein Wartezeichen und lobe ihn in dem Moment, in dem er wirklich gewartet hat.",es:"Acuerda con él una señal para esperar y felicítalo en el momento en que de verdad esperó."},
    "dr_026": {ar:"صعوبة في الدور",en:"Difficulty taking turns",fr:"Difficulté à attendre son tour",de:"Schwierigkeiten beim Abwechseln",es:"Dificultad para esperar el turno"},
    "dr_027": {ar:"في اللعبة أو الطابور يسبق أو يدفع، ولا يحتمل الانتظار.",en:"In a game or a line he goes first or pushes, and cannot bear waiting.",fr:"Dans un jeu ou une file, il passe devant ou pousse, et ne supporte pas d attendre.",de:"Im Spiel oder in der Reihe drängelt oder schiebt er und kann nicht warten.",es:"En un juego o una fila se adelanta o empuja, y no soporta esperar."},
    "dr_028": {ar:"ابدأ بأدوار قصيرة جدًا (بطاقتين)، ثم أطِل المدة تدريجيًا.",en:"Start with very short turns (two cards), then lengthen them gradually.",fr:"Commencez par des tours très courts (deux cartes), puis allongez progressivement.",de:"Mit sehr kurzen Runden beginnen (zwei Karten) und sie dann schrittweise verlängern.",es:"Empieza con turnos muy cortos (dos tarjetas) y alárgalos poco a poco."},
    "dr_029": {ar:"التفرقة بين ADHD والنشاط العادي",en:"Telling ADHD apart from ordinary activity",fr:"Distinguer le TDAH d une agitation ordinaire",de:"ADHS von normaler Unruhe unterscheiden",es:"Distinguir el TDAH de la actividad normal"},
    "dr_030": {ar:"كل الأطفال يتحركون ويسرحون أحيانًا. الفرق ليس في نوع السلوك، بل في المدة والأماكن والأثر.",en:"All children move and daydream sometimes. The difference is not the kind of behaviour but the duration, the places and the effect.",fr:"Tous les enfants bougent et rêvent parfois. La différence n est pas la nature du comportement, mais la durée, les lieux et l impact.",de:"Alle Kinder bewegen sich und träumen manchmal. Der Unterschied liegt nicht in der Art des Verhaltens, sondern in Dauer, Orten und Wirkung.",es:"Todos los niños se mueven y sueñan despiertos a veces. La diferencia no está en el tipo de conducta, sino en la duración, los lugares y el efecto."},
    "dr_031": {ar:"السؤال",en:"Question",fr:"Question",de:"Frage",es:"Pregunta"},
    "dr_032": {ar:"نشاط عادي",en:"Ordinary activity",fr:"Agitation ordinaire",de:"Normale Unruhe",es:"Actividad normal"},
    "dr_033": {ar:"ما يجعل المعلم يفكر في ADHD",en:"What makes the teacher think of ADHD",fr:"Ce qui fait penser au TDAH",de:"Was an ADHS denken lässt",es:"Lo que hace pensar en TDAH"},
    "dr_034": {ar:"المدة",en:"Duration",fr:"Durée",de:"Dauer",es:"Duración"},
    "dr_035": {ar:"يظهر في يوم أو أسبوع مرتبط بموقف: نوم قليل، خلاف في البيت، امتحان.",en:"It appears for a day or a week tied to an event: little sleep, a row at home, an exam.",fr:"Cela apparaît un jour ou une semaine, lié à un événement : peu de sommeil, une dispute à la maison, un examen.",de:"Es zeigt sich einen Tag oder eine Woche, an ein Ereignis gebunden: wenig Schlaf, Streit zu Hause, eine Prüfung.",es:"Aparece un día o una semana ligado a algo: poco sueño, una discusión en casa, un examen."},
    "dr_036": {ar:"نمط مستمر لأشهر (ستة على الأقل)، وغير مرتبط بيوم أو موقف.",en:"A steady pattern for months (at least six), not tied to a day or an event.",fr:"Un schéma continu pendant des mois (six au moins), sans lien avec un jour ou un événement.",de:"Ein gleichbleibendes Muster über Monate (mindestens sechs), nicht an einen Tag oder ein Ereignis gebunden.",es:"Un patrón constante durante meses (al menos seis), sin relación con un día o un suceso."},
    "dr_037": {ar:"الأماكن",en:"Places",fr:"Les lieux",de:"Orte",es:"Los lugares"},
    "dr_038": {ar:"يظهر في مكان واحد، أو في وقت اللعب الحر فقط.",en:"It appears in one place, or only during free play.",fr:"Cela apparaît dans un seul lieu, ou seulement pendant le jeu libre.",de:"Es zeigt sich an einem Ort oder nur beim freien Spiel.",es:"Aparece en un solo lugar, o solo durante el juego libre."},
    "dr_039": {ar:"يظهر في البيت والمدرسة معًا، وفي الأنشطة التي يحبها أيضًا.",en:"It appears at home and at school together, and in activities he enjoys too.",fr:"Cela apparaît à la maison et à l école ensemble, et aussi dans les activités qu il aime.",de:"Es zeigt sich zu Hause und in der Schule zugleich, auch bei Aktivitäten, die es mag.",es:"Aparece en casa y en la escuela a la vez, y también en actividades que le gustan."},
    "dr_040": {ar:"الأثر",en:"Effect",fr:"L impact",de:"Wirkung",es:"El efecto"},
    "dr_041": {ar:"يتحسن حين تكون المهمة ممتعة أو قصيرة.",en:"It improves when the task is enjoyable or short.",fr:"Cela s améliore quand la tâche est plaisante ou courte.",de:"Es bessert sich, wenn die Aufgabe Freude macht oder kurz ist.",es:"Mejora cuando la tarea es amena o corta."},
    "dr_042": {ar:"يترك أثرًا حقيقيًا: درجات، خلافات متكررة، شكوى من أكثر من معلم، وفقدان ثقة.",en:"It leaves a real mark: grades, repeated rows, complaints from more than one teacher, and lost confidence.",fr:"Il laisse une trace réelle : notes, disputes répétées, plaintes de plusieurs enseignants et perte de confiance.",de:"Es hinterlässt echte Spuren: Noten, wiederholte Konflikte, Beschwerden von mehr als einer Lehrkraft und verlorenes Vertrauen.",es:"Deja una huella real: notas, discusiones repetidas, quejas de más de un docente y pérdida de confianza."},
    "dr_043": {ar:"السن",en:"Age",fr:"L âge",de:"Alter",es:"La edad"},
    "dr_044": {ar:"طفل في السادسة لا يجلس ثلاثين دقيقة، وهذا طبيعي لسنه.",en:"A six-year-old does not sit for thirty minutes, and that is normal for his age.",fr:"Un enfant de six ans ne reste pas assis trente minutes, et c est normal pour son âge.",de:"Ein sechsjähriges Kind sitzt keine dreißig Minuten, und das ist für sein Alter normal.",es:"Un niño de seis años no se queda sentado treinta minutos, y eso es normal para su edad."},
    "dr_045": {ar:"السلوك أقل بكثير من المتوقع لسنه، ويستمر بعد أن يكبر أقرانه عنه.",en:"The behaviour is far below what is expected for his age, and continues after his peers grow out of it.",fr:"Le comportement est bien en dessous de ce qu on attend pour son âge, et persiste quand ses camarades le dépassent.",de:"Das Verhalten liegt weit unter dem für sein Alter Erwarteten und bleibt, wenn Gleichaltrige darüber hinauswachsen.",es:"La conducta está muy por debajo de lo esperado para su edad y continúa cuando sus compañeros ya la superan."},
    "dr_046": {ar:"سبب آخر",en:"Another cause",fr:"Une autre cause",de:"Eine andere Ursache",es:"Otra causa"},
    "dr_047": {ar:"التشتت يبدأ بعد قلق أو حزن أو تغيّر في النوم، ويزول بزوال السبب.",en:"The distraction starts after anxiety, sadness or a change in sleep, and goes away when the cause does.",fr:"La distraction commence après une anxiété, une tristesse ou un changement de sommeil, et disparaît avec la cause.",de:"Die Unruhe beginnt nach Angst, Traurigkeit oder verändertem Schlaf und verschwindet mit der Ursache.",es:"La distracción empieza tras ansiedad, tristeza o un cambio en el sueño, y desaparece cuando la causa desaparece."},
    "dr_048": {ar:"الأعراض قديمة من الطفولة المبكرة، ولا ترتبط بمزاج يوم أو حدث.",en:"The symptoms are long-standing from early childhood, and not tied to a day s mood or an event.",fr:"Les symptômes sont anciens, depuis la petite enfance, et ne dépendent pas de l humeur du jour ni d un événement.",de:"Die Symptome bestehen seit der frühen Kindheit und hängen nicht von der Tagesstimmung oder einem Ereignis ab.",es:"Los síntomas vienen de la primera infancia y no dependen del ánimo del día ni de un suceso."},
    "dr_049": {ar:"معايير الأطباء (DSM-5 التي يعتمد عليها AAP وNICE): أعراض مستمرة ستة أشهر على الأقل، ظهرت قبل سن الثانية عشرة، وموجودة في مكانين مهمين على الأقل، وتسبب أثرًا حقيقيًا في التعليم أو العلاقات. المدرسة تراقب وتنقل ما تراه، ولا تشخّص.",en:"Doctors criteria (DSM-5, which the AAP and NICE use): symptoms lasting at least six months, appearing before age twelve, present in at least two important settings, and causing a real effect on learning or relationships. The school observes and reports what it sees; it does not diagnose.",fr:"Les critères médicaux (DSM-5, utilisé par l AAP et le NICE) : des symptômes pendant au moins six mois, apparus avant douze ans, présents dans au moins deux contextes importants, et causant un effet réel sur les apprentissages ou les relations. L école observe et rapporte ce qu elle voit ; elle ne diagnostique pas.",de:"Die ärztlichen Kriterien (DSM-5, auf das AAP und NICE sich stützen): Symptome über mindestens sechs Monate, vor dem zwölften Lebensjahr aufgetreten, in mindestens zwei wichtigen Lebensbereichen vorhanden und mit echter Wirkung auf Lernen oder Beziehungen. Die Schule beobachtet und berichtet, was sie sieht; sie diagnostiziert nicht.",es:"Los criterios médicos (DSM-5, que usan la AAP y el NICE): síntomas durante al menos seis meses, aparecidos antes de los doce años, presentes en al menos dos ámbitos importantes y con un efecto real en el aprendizaje o las relaciones. La escuela observa y comunica lo que ve; no diagnostica."},
    "dr_050": {ar:"تعديلات في البيئة",en:"Changes to the environment",fr:"Des adaptations de l environnement",de:"Anpassungen der Umgebung",es:"Cambios en el entorno"},
    "dr_051": {ar:"مقعد قريب من المعلم، بعيد عن الباب والشباك وحركة الفصل.",en:"A seat near the teacher, away from the door, the window and classroom traffic.",fr:"Une place près de l enseignant, loin de la porte, de la fenêtre et des allées et venues.",de:"Ein Platz nah an der Lehrkraft, weg von Tür, Fenster und Klassenverkehr.",es:"Un asiento cerca del docente, lejos de la puerta, la ventana y el trasiego del aula."},
    "dr_052": {ar:"الجدار أمامه شبه فارغ: كل ما يُعلَّق على الحائط يشتّت الانتباه.",en:"The wall in front of him is almost bare: anything hung on the wall pulls attention.",fr:"Le mur devant lui est presque vide : tout ce qui est accroché attire l attention.",de:"Die Wand vor ihm ist fast leer: Alles an der Wand zieht Aufmerksamkeit.",es:"La pared frente a él está casi vacía: todo lo que se cuelga atrae la atención."},
    "dr_053": {ar:"روتين ثابت مكتوب بالصور على السبورة، بنفس الترتيب كل يوم.",en:"A fixed routine written with pictures on the board, in the same order every day.",fr:"Une routine fixe écrite avec des images au tableau, dans le même ordre chaque jour.",de:"Ein fester Ablauf mit Bildern an der Tafel, jeden Tag in derselben Reihenfolge.",es:"Una rutina fija escrita con imágenes en la pizarra, en el mismo orden cada día."},
    "dr_054": {ar:"تحذير قبل الانتقال: «بعد دقيقتين نغلق الكتاب»، مع إشارة بصرية على السبورة.",en:"A warning before transitions: we close the book in two minutes, with a visual signal on the board.",fr:"Un avertissement avant la transition : on ferme le livre dans deux minutes, avec un signal visuel au tableau.",de:"Eine Warnung vor Übergängen: In zwei Minuten schließen wir das Buch, mit einem sichtbaren Zeichen an der Tafel.",es:"Un aviso antes del cambio: dentro de dos minutos cerramos el libro, con una señal visual en la pizarra."},
    "dr_055": {ar:"حركة مسموحة: مهمتان حركة في اليوم، وراحة قصيرة بعد كل مهمة طويلة. الانتباه عند هؤلاء الأطفال يستهلك جهدًا أكبر.",en:"Allowed movement: two movement jobs a day, and a short break after each long task. Attention costs these children more effort.",fr:"Mouvement autorisé : deux missions de mouvement par jour, et une courte pause après chaque tâche longue. L attention coûte plus d effort à ces enfants.",de:"Erlaubte Bewegung: zwei Bewegungsaufgaben am Tag und eine kurze Pause nach jeder langen Aufgabe. Aufmerksamkeit kostet diese Kinder mehr Kraft.",es:"Movimiento permitido: dos encargos de movimiento al día y un descanso corto tras cada tarea larga. La atención les cuesta más esfuerzo a estos niños."},
    "dr_056": {ar:"أدوات تحت يده: قلم احتياطي، ومسطرة، ومنظّم أوراق. الأداة التي يحركها بيده (كالكرة الصغيرة) تنفع طفلًا وتشتّت آخر، فجرّبها مع الطفل نفسه.",en:"Tools within reach: a spare pen, a ruler, a paper organiser. A hand-held object (like a small ball) helps one child and distracts another, so try it with the individual child.",fr:"Du matériel à portée de main : un stylo de rechange, une règle, un organiseur de feuilles. Un objet à manipuler (comme une petite balle) aide un enfant et en distrait un autre : essayez-le avec l enfant concerné.",de:"Dinge in Reichweite: Ersatzstift, Lineal, Blattordner. Ein Gegenstand in der Hand (etwa ein kleiner Ball) hilft dem einen Kind und lenkt ein anderes ab, deshalb mit dem einzelnen Kind ausprobieren.",es:"Material a mano: un bolígrafo de repuesto, una regla, un organizador de hojas. Un objeto para las manos (como una pelota pequeña) ayuda a un niño y distrae a otro, así que pruébalo con ese niño."},
    "dr_057": {ar:"تقليل الضوضاء الخلفية، وإبعاد المقعد عن مصادر الأصوات المتكررة.",en:"Reduce background noise, and keep the seat away from repeated sound sources.",fr:"Réduire le bruit de fond, et éloigner la place des sources de bruit répétées.",de:"Hintergrundgeräusche verringern und den Platz von wiederkehrenden Geräuschquellen entfernen.",es:"Reducir el ruido de fondo y alejar el asiento de las fuentes de sonido repetidas."},
    "dr_058": {ar:"صندوق «انتهى» لتسليم الأوراق، فلا يحتاج الطفل أن يقف ليعرف أين يضع ورقته.",en:"A finished box for handing in papers, so the child does not need to get up to know where his paper goes.",fr:"Une boîte terminé pour rendre les feuilles, afin que l enfant n ait pas à se lever pour savoir où mettre sa feuille.",de:"Eine Fertig-Box für abgegebene Blätter, damit das Kind nicht aufstehen muss, um zu wissen, wohin sein Blatt gehört.",es:"Una caja de terminado para entregar las hojas, así el niño no necesita levantarse para saber dónde poner la suya."},
    "dr_059": {ar:"استراتيجيات قابلة للتنفيذ",en:"Strategies you can carry out",fr:"Des stratégies applicables",de:"Umsetzbare Strategien",es:"Estrategias aplicables"},
    "dr_060": {ar:"الاستراتيجية",en:"Strategy",fr:"Stratégie",de:"Strategie",es:"Estrategia"},
    "dr_061": {ar:"كيف تنفّذها",en:"How to carry it out",fr:"Comment la mettre en œuvre",de:"Wie du sie umsetzt",es:"Cómo llevarla a cabo"},
    "dr_062": {ar:"لماذا تنفع",en:"Why it helps",fr:"Pourquoi cela aide",de:"Warum es hilft",es:"Por qué ayuda"},
    "dr_063": {ar:"قل الخطوة الأولى فقط، ثم اسأله: ما أول شيء ستفعله؟ وانتظر الإجابة قبل أن تكمل.",en:"Say only the first step, then ask: what is the first thing you will do? And wait for the answer before continuing.",fr:"Dites seulement la première étape, puis demandez : quelle est la première chose que tu vas faire ? Et attendez la réponse avant de continuer.",de:"Sag nur den ersten Schritt, dann frag: Was machst du zuerst? Und warte auf die Antwort, bevor du weitermachst.",es:"Di solo el primer paso y pregunta: ¿qué vas a hacer primero? Y espera la respuesta antes de seguir."},
    "dr_064": {ar:"التعليمات الطويلة تُفقد في منتصفها، والتأكيد يكشف الفهم قبل البدء.",en:"Long instructions get lost in the middle, and asking back shows understanding before he starts.",fr:"Les consignes longues se perdent au milieu, et la reformulation révèle la compréhension avant de commencer.",de:"Lange Anweisungen gehen in der Mitte verloren, und das Nachfragen zeigt das Verständnis vor dem Beginn.",es:"Las instrucciones largas se pierden por la mitad, y repetirlas muestra la comprensión antes de empezar."},
    "dr_065": {ar:"مهمة مقسّمة بنهاية واضحة",en:"A task split with a clear end",fr:"Une tâche découpée avec une fin claire",de:"Eine geteilte Aufgabe mit klarem Ende",es:"Una tarea dividida con un final claro"},
    "dr_066": {ar:"خمس مسائل في كل مرة، وعلامة ✓ بعد كل جزء، وعلامة كبيرة على نهاية المهمة.",en:"Five problems at a time, a tick after each part, and a big mark at the end of the task.",fr:"Cinq exercices à la fois, une coche après chaque partie, et une grande marque à la fin de la tâche.",de:"Fünf Aufgaben auf einmal, ein Haken nach jedem Teil und ein großes Zeichen am Ende der Aufgabe.",es:"Cinco ejercicios cada vez, una marca ✓ tras cada parte y una marca grande al final de la tarea."},
    "dr_067": {ar:"البداية والنهاية الواضحتان تقلّلان التسويف والتشتت.",en:"A clear start and end reduce delay and distraction.",fr:"Un début et une fin clairs réduisent l ajournement et la distraction.",de:"Klarer Anfang und klares Ende verringern Aufschieben und Ablenkung.",es:"Un inicio y un final claros reducen la dilación y la distracción."},
    "dr_068": {ar:"بطاقة التقرير اليومي",en:"The daily report card",fr:"La fiche de suivi quotidien",de:"Die Tagesrückmeldekarte",es:"La tarjeta de informe diario"},
    "dr_069": {ar:"ثلاثة أهداف فقط: يبدأ في أول دقيقة، يرفع يده، ينهي المهمة. المعلم يعلّم على البطاقة كل حصة، والبيت يكافئ على نفس البطاقة.",en:"Only three goals: starts in the first minute, raises his hand, finishes the task. The teacher marks the card each lesson, and home rewards on the same card.",fr:"Trois objectifs seulement : commencer dans la première minute, lever la main, terminer la tâche. L enseignant coche la fiche à chaque cours, et la maison récompense selon la même fiche.",de:"Nur drei Ziele: in der ersten Minute beginnen, die Hand heben, die Aufgabe beenden. Die Lehrkraft markiert die Karte in jeder Stunde, das Elternhaus belohnt nach derselben Karte.",es:"Solo tres objetivos: empezar en el primer minuto, levantar la mano, terminar la tarea. El docente marca la tarjeta cada clase y la casa premia con la misma tarjeta."},
    "dr_070": {ar:"التغذية الراجعة اليومية القصيرة تربط البيت بالمدرسة، وهي جزء من إدارة الفصل السلوكية التي يوصي بها CDC.",en:"Short daily feedback links home and school, and is part of the classroom behaviour management the CDC recommends.",fr:"Un retour quotidien court relie la maison et l école, et fait partie de la gestion comportementale de classe recommandée par le CDC.",de:"Kurze tägliche Rückmeldung verbindet Elternhaus und Schule und gehört zum empfohlenen Klassenmanagement des CDC.",es:"La retroalimentación diaria breve une casa y escuela, y forma parte del manejo conductual del aula que recomienda el CDC."},
    "dr_071": {ar:"مدح فوري ومحدد",en:"Immediate, specific praise",fr:"Des éloges immédiats et précis",de:"Sofortiges, konkretes Lob",es:"Elogio inmediato y concreto"},
    "dr_072": {ar:"قل الفعل نفسه: «بدأت تكتب قبل أن أطلب»، لا «شاطر».",en:"Name the act itself: you started writing before I asked, not good boy.",fr:"Nommez l acte : tu as commencé à écrire avant que je le demande, pas gentil.",de:"Benenne die Handlung: Du hast angefangen zu schreiben, bevor ich es sagte, nicht brav.",es:"Nombra el acto: empezaste a escribir antes de que lo pidiera, no qué bueno."},
    "dr_073": {ar:"المدح المحدد يعلّم الطفل أي سلوك يتكرر.",en:"Specific praise teaches the child which behaviour to repeat.",fr:"L éloge précis apprend à l enfant quel comportement répéter.",de:"Konkretes Lob zeigt dem Kind, welches Verhalten sich wiederholen soll.",es:"El elogio concreto enseña al niño qué conducta repetir."},
    "dr_074": {ar:"حركة مشروعة",en:"Allowed movement",fr:"Mouvement autorisé",de:"Erlaubte Bewegung",es:"Movimiento permitido"},
    "dr_075": {ar:"مهمتان حركة في اليوم (توزيع الكتب، مسح السبورة)، وراحة قصيرة بعد كل مهمة طويلة.",en:"Two movement jobs a day (handing out books, wiping the board), and a short break after each long task.",fr:"Deux missions de mouvement par jour (distribuer les livres, effacer le tableau), et une courte pause après chaque tâche longue.",de:"Zwei Bewegungsaufgaben am Tag (Bücher austeilen, Tafel wischen) und eine kurze Pause nach jeder langen Aufgabe.",es:"Dos encargos de movimiento al día (repartir libros, borrar la pizarra) y un descanso corto tras cada tarea larga."},
    "dr_076": {ar:"الحركة الممنوعة تتحول حركة عشوائية، وحين يكون للحركة مكان ووقت تقل.",en:"Forbidden movement turns into random movement, and when movement has a place and a time it decreases.",fr:"Le mouvement interdit devient un mouvement désordonné ; quand il a un lieu et un moment, il diminue.",de:"Verbotene Bewegung wird zu ungeordneter Bewegung; hat Bewegung Ort und Zeit, nimmt sie ab.",es:"El movimiento prohibido se vuelve desordenado; cuando tiene lugar y momento, disminuye."},
    "dr_077": {ar:"تنظيم الأدوات",en:"Organising materials",fr:"Organiser le matériel",de:"Material ordnen",es:"Organizar el material"},
    "dr_078": {ar:"مجلد واحد للواجب، وقائمة مصوّرة على الدرج، وصندوق «انتهى» للأوراق.",en:"One homework folder, a picture list on the desk, and a finished box for papers.",fr:"Un seul classeur de devoirs, une liste illustrée sur le bureau, et une boîte terminé pour les feuilles.",de:"Eine Hausaufgabenmappe, eine Bildliste am Tisch und eine Fertig-Box für Blätter.",es:"Una carpeta única para los deberes, una lista con imágenes en el pupitre y una caja de terminado para las hojas."},
    "dr_079": {ar:"يقلّل الوقت الضائع في البحث، والفقدان الذي يستهلك انتباه الطفل والمعلم.",en:"It cuts the time lost searching, and the losses that drain the child s and the teacher s attention.",fr:"Cela réduit le temps perdu à chercher, et les pertes qui épuisent l attention de l enfant et de l enseignant.",de:"Es verringert die Suchzeit und die Verluste, die Aufmerksamkeit von Kind und Lehrkraft binden.",es:"Reduce el tiempo perdido buscando y las pérdidas que consumen la atención del niño y del docente."},
    "dr_080": {ar:"الطفل يعلّم ✓ على قائمته بنفسه بعد كل مهمة، لا المعلم.",en:"The child ticks his own list after each task, not the teacher.",fr:"L enfant coche lui-même sa liste après chaque tâche, pas l enseignant.",de:"Das Kind hakt seine Liste nach jeder Aufgabe selbst ab, nicht die Lehrkraft.",es:"El niño marca ✓ su propia lista tras cada tarea, no el docente."},
    "dr_081": {ar:"مراقبة الطفل لنفسه من الاستراتيجيات التي جُرّبت في دراسات مدرسية.",en:"A child monitoring himself is among the strategies tried in school studies.",fr:"L auto-surveillance de l enfant fait partie des stratégies testées dans des études scolaires.",de:"Selbstbeobachtung des Kindes gehört zu den in Schulstudien erprobten Strategien.",es:"Que el niño se observe a sí mismo es una de las estrategias probadas en estudios escolares."},
    "dr_082": {ar:"اختيار في إظهار الفهم",en:"A choice in showing understanding",fr:"Un choix dans la manière de montrer la compréhension",de:"Eine Wahl beim Zeigen des Verständnisses",es:"Una opción para mostrar la comprensión"},
    "dr_083": {ar:"شفوي أو كتابي أو رسم أو عمل يدوي، حسب المهارة المطلوبة.",en:"Oral, written, drawing or hands-on, depending on the skill required.",fr:"Oral, écrit, dessin ou manipulation, selon la compétence visée.",de:"Mündlich, schriftlich, zeichnerisch oder praktisch, je nach geforderter Fähigkeit.",es:"Oral, escrito, dibujo o manual, según la destreza requerida."},
    "dr_084": {ar:"تقديم أكثر من وسيلة للاستجابة يقلّل حاجز الكتابة الطويلة.",en:"Offering more than one way to respond lowers the barrier of long writing.",fr:"Offrir plus d un moyen de réponse réduit l obstacle de l écriture longue.",de:"Mehr als ein Antwortweg senkt die Hürde langen Schreibens.",es:"Ofrecer más de una forma de responder reduce la barrera de la escritura larga."},
    "dr_085": {ar:"مكمّلات صغيرة",en:"Small add-ons",fr:"De petits compléments",de:"Kleine Ergänzungen",es:"Pequeños complementos"},
    "dr_086": {ar:"مراجعة القواعد قبل النشاط الحر، لا بعد الخطأ.",en:"Review the rules before free activity, not after a mistake.",fr:"Revoir les règles avant l activité libre, pas après une erreur.",de:"Regeln vor der freien Aktivität wiederholen, nicht nach einem Fehler.",es:"Repasa las normas antes de la actividad libre, no después del error."},
    "dr_087": {ar:"رسالة قصيرة للبيت مرة أو مرتين في الأسبوع، لا كل يوم: ما نجح، وما يحتاج متابعة.",en:"A short note home once or twice a week, not every day: what worked and what needs follow-up.",fr:"Un court message à la maison une ou deux fois par semaine, pas chaque jour : ce qui a marché et ce qui demande un suivi.",de:"Eine kurze Nachricht nach Hause ein- oder zweimal pro Woche, nicht täglich: was geklappt hat und was weiter beobachtet werden muss.",es:"Una nota breve a casa una o dos veces por semana, no cada día: qué funcionó y qué necesita seguimiento."},
    "dr_088": {ar:"«ابدأ بأصعب مادة وهو مرتاح» أفضل من ترتيب المذاكرة من الأسهل.",en:"Start with the hardest subject while he is fresh is better than ordering homework from easiest up.",fr:"Commencer par la matière la plus difficile quand il est reposé vaut mieux que d ordonner le travail du plus facile au plus dur.",de:"Mit dem schwersten Fach beginnen, solange es frisch ist, ist besser als die Hausaufgaben vom Leichtesten aufzubauen.",es:"Empezar por la materia más difícil cuando está descansado es mejor que ordenar el estudio de lo más fácil a lo más difícil."},
    "dr_089": {ar:"«الآن» ثم «بعد ذلك»: بطاقتان كبيرتان على المكتب تتغيّران مع كل خطوة.",en:"Now, then: two large cards on the desk that change with each step.",fr:"Maintenant, puis ensuite : deux grandes cartes sur le bureau qui changent à chaque étape.",de:"Jetzt, dann: zwei große Karten auf dem Tisch, die mit jedem Schritt wechseln.",es:"Ahora, luego después: dos tarjetas grandes en el pupitre que cambian con cada paso."},
    "dr_090": {ar:"يُطبع بهذا الشكل.",en:"It prints like this.",fr:"Il s imprime ainsi.",de:"Es druckt so.",es:"Se imprime así."},
    "dr_091": {ar:"قائمة مهام مصوّرة من ثلاث إلى خمس خطوات، كل خطوة صورة وكلمة واحدة، والطفل يشطب المنتهي بنفسه.",en:"A picture task list of three to five steps, each step a picture and one word, and the child crosses off what is done himself.",fr:"Une liste de tâches illustrée de trois à cinq étapes, chaque étape une image et un mot, et l enfant barre lui-même ce qui est fait.",de:"Eine Bild-Aufgabenliste mit drei bis fünf Schritten, jeder Schritt ein Bild und ein Wort, und das Kind streicht Erledigtes selbst.",es:"Una lista de tareas con imágenes de tres a cinco pasos, cada paso una imagen y una palabra, y el niño tacha él mismo lo hecho."},
    "dr_092": {ar:"درج أو صندوق لكل مادة، وبثلاثة ألوان فقط. الألوان الكثيرة تصبح تشتيتًا.",en:"A drawer or box per subject, and only three colours. Too many colours become a distraction.",fr:"Un tiroir ou une boîte par matière, et trois couleurs seulement. Trop de couleurs deviennent une distraction.",de:"Eine Schublade oder Box pro Fach und nur drei Farben. Zu viele Farben werden zur Ablenkung.",es:"Un cajón o caja por asignatura, y solo tres colores. Demasiados colores se vuelven distracción."},
    "dr_093": {ar:"ورقة واحدة للواجب بدل عدة كراسات: مكان واحد يعرف الطفل أنه يبحث فيه.",en:"One homework sheet instead of several notebooks: a single place the child knows to look in.",fr:"Une seule feuille de devoirs au lieu de plusieurs cahiers : un seul endroit où l enfant sait chercher.",de:"Ein Hausaufgabenblatt statt mehrerer Hefte: ein Ort, an dem das Kind sicher sucht.",es:"Una sola hoja de deberes en lugar de varios cuadernos: un único lugar donde el niño sabe buscar."},
    "dr_094": {ar:"شريط",en:"Strip",fr:"Bande",de:"Streifen",es:"Tira"},
    "dr_095": {ar:"يُعلَّق في مكان يراه الطفل قبل أن يحتاجه.",en:"Hang it where the child sees it before he needs it.",fr:"À afficher là où l enfant le voit avant d en avoir besoin.",de:"Dort aufhängen, wo das Kind es sieht, bevor es es braucht.",es:"Cuélgalo donde el niño lo vea antes de necesitarlo."},
    "dr_096": {ar:"الحركة والاندفاع، وليس النشاط فقط",en:"Movement and impulsivity, not just activity",fr:"Le mouvement et l impulsivité, pas seulement l agitation",de:"Bewegung und Impulsivität, nicht nur Aktivität",es:"El movimiento y la impulsividad, no solo la actividad"},
    "dr_097": {ar:"فرط الحركة ليس نشاطًا زائدًا فقط. الاندفاع هو أن يتحرك الطفل قبل أن يفكر: يقاطع، ويأخذ، ويقفز إلى النتيجة، ويجرّب ما يضرّه. وهذه الصورة هي الأصعب في الفصل، لأنها تُقرأ كأنها قلة أدب.",en:"Hyperactivity is not only extra activity. Impulsivity is moving before thinking: interrupting, grabbing, jumping to the answer, trying what harms him. This is the hardest form in class, because it reads as bad manners.",fr:"L hyperactivité n est pas seulement une agitation excessive. L impulsivité, c est bouger avant de penser : interrompre, prendre, sauter à la réponse, essayer ce qui lui nuit. C est la forme la plus difficile en classe, car elle se lit comme de l impolitesse.",de:"Hyperaktivität ist nicht nur vermehrte Aktivität. Impulsivität heißt, sich zu bewegen, bevor man denkt: unterbrechen, nehmen, zur Antwort springen, ausprobieren, was schadet. Diese Form ist im Unterricht am schwierigsten, weil sie wie Unhöflichkeit wirkt.",es:"La hiperactividad no es solo actividad excesiva. La impulsividad es moverse antes de pensar: interrumpir, coger, saltar a la respuesta, probar lo que le hace daño. Esta forma es la más difícil en clase, porque se lee como mala educación."},
    "dr_098": {ar:"قاعدة قبل الحركة: بطاقة على المكتب تسأل «هل هذا وقته؟» بإجابتين: انتظر، أو اسأل.",en:"A rule before moving: a card on the desk asking is this the time? with two answers: wait, or ask.",fr:"Une règle avant de bouger : une carte sur le bureau demandant est-ce le moment ? avec deux réponses : attendre, ou demander.",de:"Eine Regel vor der Bewegung: eine Karte auf dem Tisch mit der Frage Ist das jetzt dran? und zwei Antworten: warten oder fragen.",es:"Una norma antes de moverse: una tarjeta en el pupitre que pregunta ¿es el momento? con dos respuestas: esperar o preguntar."},
    "dr_099": {ar:"تدريب الانتظار بالتدريج: بطاقتان في اللعبة، ثم ثلاث، ثم دور كامل.",en:"Training waiting gradually: two cards in the game, then three, then a full turn.",fr:"Entraîner l attente progressivement : deux cartes au jeu, puis trois, puis un tour complet.",de:"Warten schrittweise üben: zwei Karten im Spiel, dann drei, dann eine ganze Runde.",es:"Entrenar la espera poco a poco: dos tarjetas en el juego, luego tres, luego un turno completo."},
    "dr_100": {ar:"إشارة خاصة بين المعلم والطفل (لمسة على الكتف أو كلمة متفق عليها) تعني «اهدأ الآن»، بلا كلام أمام الفصل.",en:"A private signal between teacher and child (a touch on the shoulder or an agreed word) meaning settle now, with no words in front of the class.",fr:"Un signal privé entre l enseignant et l enfant (une touche sur l épaule ou un mot convenu) signifiant calme-toi maintenant, sans parole devant la classe.",de:"Ein eigenes Zeichen zwischen Lehrkraft und Kind (Berührung der Schulter oder ein vereinbartes Wort) für jetzt ruhig, ohne Worte vor der Klasse.",es:"Una señal privada entre docente y niño (un toque en el hombro o una palabra acordada) que significa tranquilo ahora, sin hablar delante de la clase."},
    "dr_101": {ar:"حركة مشروعة قبل الأنشطة الحرة، لا بعد العقاب.",en:"Allowed movement before free activities, not after punishment.",fr:"Un mouvement autorisé avant les activités libres, pas après une punition.",de:"Erlaubte Bewegung vor freien Aktivitäten, nicht nach einer Strafe.",es:"Movimiento permitido antes de las actividades libres, no después del castigo."},
    "dr_102": {ar:"لا يُستخدم الحرمان من الحركة عقابًا: الطفل الذي يُمنع من الحركة يتحرك أكثر.",en:"Taking movement away is not used as a punishment: a child kept from moving moves more.",fr:"Priver de mouvement n est pas utilisé comme punition : un enfant empêché de bouger bouge davantage.",de:"Bewegungsentzug wird nicht als Strafe genutzt: Ein Kind, dem Bewegung verboten wird, bewegt sich mehr.",es:"Quitar el movimiento no se usa como castigo: un niño al que se le impide moverse se mueve más."},
    "dr_103": {ar:"حد صريح:",en:"A clear limit:",fr:"Une limite claire :",de:"Eine klare Grenze:",es:"Un límite claro:"},
    "dr_104": {ar:"مراجعة 2025 لست وعشرين تجربة مدرسية عشوائية وجدت أثرًا واضحًا على الانتباه والأداء الدراسي والمهارات الاجتماعية، وأثرًا غير واضح على فرط الحركة والاندفاع نفسه. أي أن ترتيب الفصل والتعليمات والتقييم اليومي يساعد الطفل على التعلّم، لكنها لا «تعالج» فرط الحركة. قرار التشخيص والدواء لطبيب.",en:"A 2025 review of twenty-six randomised school trials found a clear effect on attention, academic performance and social skills, and an unclear effect on hyperactivity and impulsivity themselves. So classroom arrangement, instructions and daily feedback help the child learn, but they do not treat hyperactivity. Diagnosis and medication are a doctor s decision.",fr:"Une revue de 2025 portant sur vingt-six essais scolaires randomisés a trouvé un effet net sur l attention, les résultats scolaires et les compétences sociales, et un effet incertain sur l hyperactivité et l impulsivité elles-mêmes. L organisation de la classe, les consignes et le suivi quotidien aident donc l enfant à apprendre, mais ne traitent pas l hyperactivité. Le diagnostic et le médicament relèvent du médecin.",de:"Eine Übersicht von 2025 über sechsundzwanzig randomisierte Schultests fand eine klare Wirkung auf Aufmerksamkeit, schulische Leistung und soziale Fähigkeiten, aber eine unklare Wirkung auf Hyperaktivität und Impulsivität selbst. Klassenordnung, Anweisungen und tägliche Rückmeldung helfen dem Kind beim Lernen, behandeln die Hyperaktivität aber nicht. Diagnose und Medikament sind ärztliche Entscheidungen.",es:"Una revisión de 2025 de veintiséis ensayos escolares aleatorizados encontró un efecto claro en la atención, el rendimiento académico y las habilidades sociales, y un efecto poco claro en la hiperactividad y la impulsividad en sí. Así que el orden del aula, las instrucciones y el seguimiento diario ayudan al niño a aprender, pero no tratan la hiperactividad. El diagnóstico y la medicación son decisión médica."},
    "dr_105": {ar:"التشخيص: طبيب نفسي أو طبيب أطفال أو أخصائي نفسي مؤهل. لا يوجد اختبار واحد، والتشخيص لا يُبنى على مقياس أو ملاحظة واحدة.",en:"Diagnosis: a psychiatrist, a paediatrician or a qualified psychologist. There is no single test, and diagnosis is not built on one scale or one observation.",fr:"Le diagnostic : un psychiatre, un pédiatre ou un psychologue qualifié. Il n y a pas de test unique, et le diagnostic ne repose pas sur une échelle ou une observation.",de:"Diagnose: Psychiatrie, Kinderarzt oder qualifizierte Psychologie. Es gibt keinen einzelnen Test, und die Diagnose stützt sich nicht auf eine Skala oder eine Beobachtung.",es:"El diagnóstico: psiquiatra, pediatra o psicólogo cualificado. No hay una prueba única, y el diagnóstico no se basa en una escala ni en una observación."},
    "dr_106": {ar:"إرشادات NICE تنص على عدم إجراء فحص جماعي في المدارس، وعلى أن التشخيص يحتاج أعراضًا في أكثر من مكان وأثرًا متوسطًا على الأقل. المدرسة تنقل ما تراه، ولا تشخّص.",en:"NICE guidance says there should be no whole-class screening in schools, and that diagnosis needs symptoms in more than one setting and at least a moderate effect. The school reports what it sees; it does not diagnose.",fr:"Les recommandations NICE indiquent qu il ne faut pas faire de dépistage collectif à l école, et que le diagnostic exige des symptômes dans plus d un contexte et un impact au moins modéré. L école rapporte ce qu elle voit ; elle ne diagnostique pas.",de:"Die NICE-Leitlinie sagt, dass es kein Screening der ganzen Klasse geben soll und dass die Diagnose Symptome in mehr als einem Bereich und mindestens eine mittlere Beeinträchtigung braucht. Die Schule berichtet, was sie sieht; sie diagnostiziert nicht.",es:"La guía NICE indica que no debe hacerse cribado a toda la clase en la escuela, y que el diagnóstico requiere síntomas en más de un ámbito y un efecto al menos moderado. La escuela comunica lo que ve; no diagnostica."},
    "dr_107": {ar:"أعراض تشبه ADHD وتحتاج فحصًا: اضطراب النوم، والقلق، والاكتئاب، وصعوبات التعلم، وضعف السمع أو البصر.",en:"Symptoms that look like ADHD and need checking: sleep disorder, anxiety, depression, learning difficulties, and hearing or vision problems.",fr:"Des symptômes qui ressemblent au TDAH et demandent un examen : troubles du sommeil, anxiété, dépression, difficultés d apprentissage, et problèmes d audition ou de vue.",de:"Symptome, die wie ADHS aussehen und abgeklärt werden müssen: Schlafstörung, Angst, Depression, Lernschwierigkeiten sowie Hör- oder Sehprobleme.",es:"Síntomas que parecen TDAH y requieren revisión: trastorno del sueño, ansiedad, depresión, dificultades de aprendizaje y problemas de audición o visión."},
    "dr_108": {ar:"قرار الدواء والمتابعة: طبيب.",en:"The decision on medication and follow-up: a doctor.",fr:"La décision de médicament et le suivi : un médecin.",de:"Die Entscheidung über Medikament und Nachsorge: ein Arzt.",es:"La decisión sobre medicación y seguimiento: un médico."},
    "dr_109": {ar:"سلوك عدواني شديد أو خطر على نفسه أو على غيره: خطة فردية مع أخصائي.",en:"Severe aggressive behaviour, or danger to himself or others: an individual plan with a specialist.",fr:"Un comportement agressif sévère, ou un danger pour lui-même ou les autres : un plan individuel avec un spécialiste.",de:"Schwer aggressives Verhalten oder Gefahr für sich oder andere: ein individueller Plan mit Fachleuten.",es:"Conducta agresiva grave, o peligro para sí mismo o para otros: un plan individual con un especialista."},
    "dr_110": {ar:"لم نختبر هذه الصفحات مع طلاب حقيقيين، ولا توجد أداة هنا تشخّص ADHD.",en:"We have not tested these pages with real students, and no tool here diagnoses ADHD.",fr:"Nous n avons pas testé ces pages avec de vrais élèves, et aucun outil ici ne diagnostique le TDAH.",de:"Wir haben diese Seiten nicht mit echten Schülern getestet, und kein Werkzeug hier diagnostiziert ADHS.",es:"No hemos probado estas páginas con estudiantes reales, y ninguna herramienta de aquí diagnostica el TDAH."},
    "dr_111": {ar:"للدمج الرسمي في المدارس المصرية: وزارة التربية والتعليم تطلب تقريرًا طبيًا شاملًا واختبار ذكاء معتمدًا من جهة حكومية للطلاب المتقدمين لنظام الدمج، والشروط تتغير كل عام. اسأل الإدارة العامة للدمج التعليمي عن شروط العام الحالي.",en:"For official inclusion in Egyptian schools: the Ministry of Education asks for a comprehensive medical report and an intelligence test certified by a government body for students applying to the inclusion system, and the conditions change every year. Ask the general administration for educational inclusion about the current year s conditions.",fr:"Pour l inclusion officielle dans les écoles égyptiennes : le ministère de l Éducation demande un rapport médical complet et un test d intelligence certifié par un organisme public pour les élèves qui demandent le système d inclusion, et les conditions changent chaque année. Renseignez-vous auprès de l administration générale de l inclusion éducative pour l année en cours.",de:"Für die offizielle Inklusion an ägyptischen Schulen: Das Bildungsministerium verlangt einen umfassenden medizinischen Bericht und einen von einer staatlichen Stelle zertifizierten Intelligenztest für Schüler, die das Inklusionssystem beantragen; die Bedingungen ändern sich jedes Jahr. Frage bei der Generalverwaltung für schulische Inklusion nach den Bedingungen des laufenden Jahres.",es:"Para la inclusión oficial en las escuelas egipcias: el Ministerio de Educación pide un informe médico completo y una prueba de inteligencia certificada por un organismo estatal para los alumnos que solicitan el sistema de inclusión, y las condiciones cambian cada año. Pregunta a la administración general de inclusión educativa por las condiciones del año en curso."},
    "dr_112": {ar:"CDC: ADHD in the Classroom (محدَّث 21 أكتوبر 2026)",en:"CDC: ADHD in the Classroom (updated 21 October 2026)",fr:"CDC : ADHD in the Classroom (mis à jour le 21 octobre 2026)",de:"CDC: ADHD in the Classroom (aktualisiert am 21. Oktober 2026)",es:"CDC: ADHD in the Classroom (actualizado el 21 de octubre de 2026)"},
    "dr_113": {ar:"CDC: Symptoms of ADHD (محدَّث 1 يونيو 2026)",en:"CDC: Symptoms of ADHD (updated 1 June 2026)",fr:"CDC : Symptoms of ADHD (mis à jour le 1er juin 2026)",de:"CDC: Symptoms of ADHD (aktualisiert am 1. Juni 2026)",es:"CDC: Symptoms of ADHD (actualizado el 1 de junio de 2026)"},
    "dr_114": {ar:"CDC: Diagnosing ADHD (محدَّث 21 أكتوبر 2026)",en:"CDC: Diagnosing ADHD (updated 21 October 2026)",fr:"CDC : Diagnosing ADHD (mis à jour le 21 octobre 2026)",de:"CDC: Diagnosing ADHD (aktualisiert am 21. Oktober 2026)",es:"CDC: Diagnosing ADHD (actualizado el 21 de octubre de 2026)"},
    "dr_115": {ar:"NICE NG87: ADHD diagnosis and management, recommendations (1.2.3، 1.3.3، 1.3.5)",en:"NICE NG87: ADHD diagnosis and management, recommendations (1.2.3, 1.3.3, 1.3.5)",fr:"NICE NG87 : ADHD diagnosis and management, recommandations (1.2.3, 1.3.3, 1.3.5)",de:"NICE NG87: ADHD diagnosis and management, Empfehlungen (1.2.3, 1.3.3, 1.3.5)",es:"NICE NG87: ADHD diagnosis and management, recomendaciones (1.2.3, 1.3.3, 1.3.5)"},
    "dr_116": {ar:"المصري اليوم: التعليم تحدد التقارير الطبية المطلوبة لقبول الطلاب ذوي الإعاقة بنظام الدمج (15 أكتوبر 2026)",en:"Al-Masry Al-Youm: the Ministry of Education sets the medical reports required to admit students with disabilities to the inclusion system (15 October 2026)",fr:"Al-Masry Al-Youm : le ministère de l Éducation fixe les rapports médicaux exigés pour admettre les élèves en situation de handicap dans le système d inclusion (15 octobre 2026)",de:"Al-Masry Al-Youm: Das Bildungsministerium legt die medizinischen Berichte fest, die für die Aufnahme von Schülern mit Behinderung ins Inklusionssystem nötig sind (15. Oktober 2026)",es:"Al-Masry Al-Youm: el Ministerio de Educación fija los informes médicos exigidos para admitir a estudiantes con discapacidad en el sistema de inclusión (15 de octubre de 2026)"},
    "dr_117": {ar:"تاريخ الاطلاع على المصادر: 5 ديسمبر 2026.",en:"Sources accessed on 5 December 2026.",fr:"Sources consultées le 5 décembre 2026.",de:"Quellen abgerufen am 5. Dezember 2026.",es:"Fuentes consultadas el 5 de diciembre de 2026."},
  };
  Object.keys(X13).forEach(function (k) { ['ar','en','fr','de','es'].forEach(function (l) { if (D[l] && X13[k][l]) D[l][k] = X13[k][l]; }); TXT[X13[k].ar] = k; });

  var X14 = {
    "ui_logo_alt": {ar:"شعار المدرسة",en:"School logo",fr:"Logo de l école",de:"Schullogo",es:"Logotipo de la escuela"},
    "ui_main_menu": {ar:"القائمة الرئيسية",en:"Main menu",fr:"Menu principal",de:"Hauptmenü",es:"Menú principal"},
    "ui_nav_inclusion": {ar:"أقسام الدمج",en:"Inclusion sections",fr:"Sections d inclusion",de:"Inklusionsbereiche",es:"Secciones de inclusión"},
    "ui_display_tools": {ar:"أدوات العرض",en:"Display tools",fr:"Outils d affichage",de:"Anzeigewerkzeuge",es:"Herramientas de visualización"},
    "ui_font_smaller": {ar:"تصغير الخط",en:"Smaller text",fr:"Réduire le texte",de:"Schrift kleiner",es:"Texto más pequeño"},
    "ui_font_larger": {ar:"تكبير الخط",en:"Larger text",fr:"Agrandir le texte",de:"Schrift größer",es:"Texto más grande"},
    "ui_card_cats": {ar:"فئات البطاقات",en:"Card categories",fr:"Catégories de cartes",de:"Kartenkategorien",es:"Categorías de tarjetas"},
    "ui_to_top": {ar:"العودة للأعلى",en:"Back to top",fr:"Retour en haut",de:"Nach oben",es:"Volver arriba"},
    "ab_strat_aria": {ar:"الاستراتيجية التي يقوم عليها الموقع",en:"The strategy behind the site",fr:"La stratégie du site",de:"Die Strategie hinter der Website",es:"La estrategia del sitio"}
  };
  Object.keys(X14).forEach(function (k) { ['ar','en','fr','de','es'].forEach(function (l) { if (D[l] && X14[k][l]) D[l][k] = X14[k][l]; }); TXT[X14[k].ar] = k; });

  var X15 = {
    "cv_sub":{ar:"منهج التربية المكتبية 2026/2027 مرتبًا بالمراحل والصفوف: الأهداف، وحدات، دروس، شرح لكل درس للتلاميذ، وامتحانات بمفاتيح إجابة.",en:"The library-education curriculum for 2026/2027, arranged by stage and grade: goals, units, lessons, an explanation of every lesson for students, and exams with answer keys.",fr:"Le programme d éducation documentaire 2026/2027, classé par cycle et par classe : objectifs, unités, leçons, une explication de chaque leçon pour les élèves, et des examens avec corrigés.",de:"Der Lehrplan für Bibliothekskunde 2026/2027, nach Stufen und Klassen geordnet: Ziele, Einheiten, Lektionen, eine Erklärung jeder Lektion für die Schülerinnen und Schüler sowie Prüfungen mit Lösungen.",es:"El plan de educación bibliotecaria 2026/2027, ordenado por etapas y grados: objetivos, unidades, lecciones, una explicación de cada lección para los estudiantes y exámenes con claves de respuestas."},
    "cv_subject":{ar:"المادة: التربية المكتبية",en:"Subject: Library education",fr:"Matière : Éducation documentaire",de:"Fach: Bibliothekskunde",es:"Materia: Educación bibliotecaria"},
    "cv_year":{ar:"العام الدراسي: 2026/2027",en:"School year: 2026/2027",fr:"Année scolaire : 2026/2027",de:"Schuljahr: 2026/2027",es:"Curso escolar: 2026/2027"},
    "cv_term":{ar:"الفصل الدراسي: الأول",en:"Term: first",fr:"Trimestre : premier",de:"Halbjahr: erstes",es:"Trimestre: primero"},
    "cv_stage_kg":{ar:"رياض الأطفال",en:"Kindergarten",fr:"Maternelle",de:"Kindergarten",es:"Jardín de infancia"},
    "cv_stage_pri":{ar:"المرحلة الابتدائية",en:"Primary stage",fr:"Cycle primaire",de:"Grundstufe",es:"Etapa primaria"},
    "cv_stage_prep":{ar:"المرحلة الإعدادية",en:"Preparatory stage",fr:"Cycle préparatoire",de:"Mittelstufe",es:"Etapa preparatoria"},
    "cv_stage_sec":{ar:"المرحلة الثانوية",en:"Secondary stage",fr:"Cycle secondaire",de:"Oberstufe",es:"Etapa secundaria"},
    "cv_open":{ar:"افتح المنهج ←",en:"Open the curriculum →",fr:"Ouvrir le programme →",de:"Lehrplan öffnen →",es:"Abrir el plan →"},
    "cv_note":{ar:"ملاحظة:",en:"Note:",fr:"Remarque :",de:"Hinweis:",es:"Nota:"},
    "cv_month":{ar:"التوزيع الشهري المعتمد فقط — الشرح والامتحانات لسه",en:"Approved monthly plan only — the explanations and exams are not ready yet",fr:"Seule la répartition mensuelle approuvée — les explications et les examens ne sont pas encore prêts",de:"Nur die genehmigte Monatsverteilung — Erklärungen und Prüfungen folgen noch",es:"Solo la distribución mensual aprobada: las explicaciones y los exámenes aún no están"},
    "cv_src":{ar:"المحتوى منقول من المناهج التي أرسلها أمين المكتبة (كتب وزارة التربية والتعليم وتعليمات التوجيه)، والشرح والأسئلة مكتوبة للطلاب على كل درس. الصفوف التي لم يصل منهجها بعد تظهر هنا فور وصوله.",en:"The content is taken from the curricula sent by the librarian (Ministry of Education books and guidance notes), and the explanations and questions are written for students for every lesson. Grades whose curriculum has not arrived yet appear here as soon as it does.",fr:"Le contenu provient des programmes envoyés par le bibliothécaire (manuels du ministère de l Éducation et notes d orientation) ; les explications et les questions sont rédigées pour les élèves, leçon par leçon. Les classes dont le programme n est pas encore arrivé apparaissent ici dès sa réception.",de:"Die Inhalte stammen aus den vom Bibliothekar gesendeten Lehrplänen (Bücher des Bildungsministeriums und Hinweise der Schulaufsicht); die Erklärungen und Fragen sind für die Schülerinnen und Schüler zu jeder Lektion geschrieben. Klassen, deren Lehrplan noch nicht vorliegt, erscheinen hier, sobald er eintrifft.",es:"El contenido procede de los planes enviados por el bibliotecario (libros del Ministerio de Educación e indicaciones de la inspección); las explicaciones y preguntas están escritas para los estudiantes en cada lección. Los grados cuyo plan aún no ha llegado aparecen aquí en cuanto llegue."},
    "cv_stages_aria":{ar:"مراحل المنهج",en:"Curriculum stages",fr:"Cycles du programme",de:"Lehrplanstufen",es:"Etapas del plan"},
    "kg_letter_prompt":{ar:"المس الحرف اللي الكلمة بتبدأ بيه",en:"Tap the letter the word starts with",fr:"Touchez la lettre par laquelle le mot commence",de:"Tippe den Buchstaben an, mit dem das Wort beginnt",es:"Toca la letra con la que empieza la palabra"},
    "kg_count_prompt":{ar:"عُدّ الصور واختر الرقم",en:"Count the pictures and choose the number",fr:"Comptez les images et choisissez le nombre",de:"Zähle die Bilder und wähle die Zahl",es:"Cuenta las imágenes y elige el número"},
    "kg_word_prompt":{ar:"كوّن الكلمة: المس الحروف بالترتيب",en:"Build the word: tap the letters in order",fr:"Formez le mot : touchez les lettres dans l ordre",de:"Bilde das Wort: tippe die Buchstaben der Reihe nach an",es:"Forma la palabra: toca las letras en orden"},
    "kg_sent_prompt":{ar:"كوّن الجملة: المس الكلمات بالترتيب",en:"Build the sentence: tap the words in order",fr:"Formez la phrase : touchez les mots dans l ordre",de:"Bilde den Satz: tippe die Wörter der Reihe nach an",es:"Forma la frase: toca las palabras en orden"},
    "kg_tabs_aria":{ar:"أقسام الأنشطة وأوراق العمل",en:"Activity and worksheet sections",fr:"Sections d activités et de fiches",de:"Bereiche für Aktivitäten und Arbeitsblätter",es:"Secciones de actividades y fichas"},
    "kg_search_aria":{ar:"بحث في الأنشطة",en:"Search activities",fr:"Rechercher dans les activités",de:"Aktivitäten durchsuchen",es:"Buscar en las actividades"},
    "kg_section_aria":{ar:"القسم",en:"Section",fr:"Section",de:"Bereich",es:"Sección"},
    "kg_chips_aria":{ar:"أقسام KG",en:"KG sections",fr:"Sections KG",de:"KG-Bereiche",es:"Secciones de KG"},
    "kg_search_ph":{ar:"ابحث في الأنشطة",en:"Search activities",fr:"Rechercher des activités",de:"Aktivitäten suchen",es:"Buscar actividades"},
    "ix_ai_prompt":{ar:"لا تعرف ماذا تقرأ؟ صف اهتماماتك وسيرشّح لك كتباً من مكتبتنا",en:"Not sure what to read? Describe your interests and we will suggest books from our library.",fr:"Vous ne savez pas quoi lire ? Décrivez vos goûts et nous vous proposerons des livres de notre bibliothèque.",de:"Sie wissen nicht, was Sie lesen sollen? Beschreiben Sie Ihre Interessen, und wir schlagen Bücher aus unserer Bibliothek vor.",es:"¿No sabes qué leer? Cuéntanos qué te interesa y te sugeriremos libros de nuestra biblioteca."},
    "ix_ai_welcome":{ar:"أهلاً بك في مكتبة المدرسة! 📚 أخبرني: ما الذي تحبه؟ قصص مغامرات؟ علوم؟ تاريخ؟ وسأرشح لك books من فهرسنا.",en:"Welcome to the school library! 📚 Tell me: what do you like? Adventure stories? Science? History? I will suggest books from our catalogue.",fr:"Bienvenue à la bibliothèque de l école ! 📚 Dites-moi : qu aimez-vous ? Des récits d aventure ? Les sciences ? L histoire ? Je vous proposerai des livres de notre catalogue.",de:"Willkommen in der Schulbibliothek! 📚 Sag mir: Was magst du? Abenteuergeschichten? Naturwissenschaften? Geschichte? Ich schlage dir Bücher aus unserem Katalog vor.",es:"¡Bienvenido a la biblioteca escolar! 📚 Dime: ¿qué te gusta? ¿Historias de aventuras? ¿Ciencias? ¿Historia? Te recomendaré libros de nuestro catálogo."},
    "ix_honor_h2":{ar:"لوحة الشرف الأسبوعية",en:"Weekly honour board",fr:"Tableau d honneur hebdomadaire",de:"Wöchentliche Ehrentafel",es:"Cuadro de honor semanal"},
    "ix_honor_p":{ar:"نجم القراءة لهذا الأسبوع",en:"Reading star of the week",fr:"L étoile de la lecture de la semaine",de:"Lese-Star der Woche",es:"Estrella de la lectura de la semana"},
    "ix_honor_empty":{ar:"تُعلن لوحة الشرف قريباً — اقرأ أكثر ليكون اسمك هنا! 🏆",en:"The honour board will be announced soon — read more so your name appears here! 🏆",fr:"Le tableau d honneur sera annoncé bientôt — lisez davantage pour que votre nom figure ici ! 🏆",de:"Die Ehrentafel wird bald bekannt gegeben — lies mehr, damit dein Name hier steht! 🏆",es:"El cuadro de honor se anunciará pronto: lee más para que tu nombre aparezca aquí. 🏆"},
    "ix_about_h2":{ar:"عن المدرسة والمكتبة",en:"About the school and the library",fr:"À propos de l école et de la bibliothèque",de:"Über die Schule und die Bibliothek",es:"Sobre la escuela y la biblioteca"},
    "ix_days":{ar:"يومي الاثنين والخميس",en:"Mondays and Thursdays",fr:"Les lundis et jeudis",de:"Montags und donnerstags",es:"Lunes y jueves"},
    "ix_certs_h2":{ar:"شهادات وإنجازات أمين المكتبة",en:"Librarian certificates and achievements",fr:"Certificats et réalisations du bibliothécaire",de:"Zeugnisse und Leistungen des Bibliothekars",es:"Certificados y logros del bibliotecario"},
    "ix_certs_p":{ar:"الأستاذ محمد حامد، أخصائي مكتبات",en:"Mr Mohamed Hamed, librarian",fr:"M. Mohamed Hamed, bibliothécaire",de:"Herr Mohamed Hamed, Bibliothekar",es:"Sr. Mohamed Hamed, bibliotecario"},
    "ix_ach_h3":{ar:"إنجازات موثّقة",en:"Documented achievements",fr:"Réalisations documentées",de:"Belegte Leistungen",es:"Logros documentados"},
    "ix_ach1":{ar:"المركز الخامس على مستوى الجمهورية في مسابقة الأخصائي المثالي، العام الدراسي 2023 / 2024.",en:"Fifth place nationwide in the Ideal Librarian competition, school year 2023 / 2024.",fr:"Cinquième place au niveau national au concours du bibliothécaire modèle, année scolaire 2023 / 2024.",de:"Fünfter Platz landesweit im Wettbewerb Vorbildlicher Bibliothekar, Schuljahr 2023 / 2024.",es:"Quinto puesto a nivel nacional en el concurso del bibliotecario modelo, curso 2023 / 2024."},
    "ix_ach2":{ar:"إتمام تدريب eLibraryUSA، إبريل 2026.",en:"Completed the eLibraryUSA training, April 2026.",fr:"Formation eLibraryUSA terminée, avril 2026.",de:"eLibraryUSA-Schulung abgeschlossen, April 2026.",es:"Formación eLibraryUSA completada, abril de 2026."},
    "ix_ach3":{ar:"المشاركة في برنامج المهارات الرقمية للجمهور المتخصص، المركز الأمريكي بالقاهرة، 25 و26 إبريل 2026.",en:"Took part in the digital skills programme for specialist audiences, the American Center in Cairo, 25 and 26 April 2026.",fr:"Participation au programme de compétences numériques pour publics spécialisés, Centre américain du Caire, 25 et 26 avril 2026.",de:"Teilnahme am Programm Digitale Kompetenzen für Fachpublikum, Amerikanisches Zentrum in Kairo, 25. und 26. April 2026.",es:"Participación en el programa de competencias digitales para públicos especializados, Centro Americano de El Cairo, 25 y 26 de abril de 2026."},
"ix_ach4":{ar:"شهادة مشاركة في مسابقة المدينة الباسلة، وزارة التربية والتعليم، ديسمبر 2026.",en:"Certificate of participation in the El-Madina El-Basela competition, Ministry of Education, December 2026.",fr:"Certificat de participation au concours El-Madina El-Basela, ministere de l Education, decembre 2026.",de:"Teilnahmebescheinigung am Wettbewerb El-Madina El-Basela, Bildungsministerium, Dezember 2026.",es:"Certificado de participacion en el concurso El-Madina El-Basela, Ministerio de Educacion, diciembre de 2026."},
"ix_ach5":{ar:"شهادة تقدير في مسابقة لغة الضاد، وزارة التربية والتعليم، ديسمبر 2026.",en:"Certificate of appreciation in the Lughat al-Dad competition, Ministry of Education, December 2026.",fr:"Certificat de distinction au concours Lughat al-Dad, ministere de l Education, decembre 2026.",de:"Anerkennungsurkunde im Wettbewerb Lughat al-Dad, Bildungsministerium, Dezember 2026.",es:"Certificado de reconocimiento en el concurso Lughat al-Dad, Ministerio de Educacion, diciembre de 2026."},
"ix_ach6":{ar:"شهادة تقدير في المسابقة المعرفية «بلا استثناء… لأن الحقوق لا تُجزّأ»، وزارة التربية والتعليم، اليوم العالمي لحقوق الإنسان، ديسمبر 2026.",en:"Certificate of appreciation in the knowledge competition 'No exception… because rights cannot be divided', Ministry of Education, Human Rights Day, December 2026.",fr:"Certificat de distinction au concours de connaissances « Sans exception… car les droits ne se divisent pas », ministère de l'Éducation, Journée des droits de l'homme, décembre 2026.",de:"Anerkennungsurkunde im Wissenswettbewerb „Ohne Ausnahme… denn Rechte sind unteilbar“, Bildungsministerium, Tag der Menschenrechte, Dezember 2026.",es:"Certificado de reconocimiento en el concurso de conocimientos «Sin excepción… porque los derechos no se dividen», Ministerio de Educación, Día de los Derechos Humanos, diciembre de 2026."},
    "ix_cert_hint":{ar:"اضغط على أي شهادة لتكبيرها.",en:"Tap any certificate to enlarge it.",fr:"Touchez un certificat pour l agrandir.",de:"Tippe ein Zeugnis an, um es zu vergrößern.",es:"Toca cualquier certificado para ampliarlo."},
    "ix_cap1":{ar:"شهادة شكر وتقدير: المركز الخامس، الأخصائي المثالي 2023 / 2024",en:"Certificate of appreciation: fifth place, Ideal Librarian 2023 / 2024",fr:"Certificat de remerciement : cinquième place, bibliothécaire modèle 2023 / 2024",de:"Anerkennungsurkunde: fünfter Platz, Vorbildlicher Bibliothekar 2023 / 2024",es:"Certificado de agradecimiento: quinto puesto, bibliotecario modelo 2023 / 2024"},
    "ix_cap2":{ar:"شهادة إتمام تدريب eLibraryUSA",en:"eLibraryUSA training completion certificate",fr:"Certificat de fin de formation eLibraryUSA",de:"Teilnahmebescheinigung eLibraryUSA",es:"Certificado de finalización de la formación eLibraryUSA"},
    "ix_cap3":{ar:"شهادة مشاركة: المهارات الرقمية، المركز الأمريكي بالقاهرة",en:"Certificate of participation: digital skills, the American Center in Cairo",fr:"Certificat de participation : compétences numériques, Centre américain du Caire",de:"Teilnahmebescheinigung: Digitale Kompetenzen, Amerikanisches Zentrum in Kairo",es:"Certificado de participación: competencias digitales, Centro Americano de El Cairo"},
"ix_cap4":{ar:"شهادة مشاركة: مسابقة المدينة الباسلة — وزارة التربية والتعليم",en:"Certificate of participation: El-Madina El-Basela competition, Ministry of Education",fr:"Certificat de participation : concours El-Madina El-Basela, ministere de l Education",de:"Teilnahmebescheinigung: Wettbewerb El-Madina El-Basela, Bildungsministerium",es:"Certificado de participacion: concurso El-Madina El-Basela, Ministerio de Educacion"},
"ix_cap5":{ar:"شهادة تقدير: مسابقة لغة الضاد — وزارة التربية والتعليم",en:"Certificate of appreciation: Lughat al-Dad competition, Ministry of Education",fr:"Certificat de distinction : concours Lughat al-Dad, ministere de l Education",de:"Anerkennungsurkunde: Wettbewerb Lughat al-Dad, Bildungsministerium",es:"Certificado de reconocimiento: concurso Lughat al-Dad, Ministerio de Educacion"},
"ix_cap6":{ar:"شهادة تقدير: المسابقة المعرفية «بلا استثناء… لأن الحقوق لا تُجزّأ» — وزارة التربية والتعليم",en:"Certificate of appreciation: knowledge competition 'No exception… because rights cannot be divided', Ministry of Education",fr:"Certificat de distinction : concours de connaissances « Sans exception… car les droits ne se divisent pas », ministère de l'Éducation",de:"Anerkennungsurkunde: Wissenswettbewerb „Ohne Ausnahme… denn Rechte sind unteilbar“, Bildungsministerium",es:"Certificado de reconocimiento: concurso de conocimientos «Sin excepción… porque los derechos no se dividen», Ministerio de Educación"},
    "ix_search_aria":{ar:"بحث في الفهرس",en:"Search the catalogue",fr:"Rechercher dans le catalogue",de:"Im Katalog suchen",es:"Buscar en el catálogo"},
    "ix_search_btn":{ar:"بحث",en:"Search",fr:"Rechercher",de:"Suchen",es:"Buscar"},
    "ix_feat_aria":{ar:"أقسام مميزة",en:"Featured sections",fr:"Sections en vedette",de:"Ausgewählte Bereiche",es:"Secciones destacadas"},
    "ix_tiles_aria":{ar:"خدمات المكتبة",en:"Library services",fr:"Services de la bibliothèque",de:"Bibliotheksdienste",es:"Servicios de la biblioteca"},
    "ix_grp1":{ar:"مجموعة 1",en:"Group 1",fr:"Groupe 1",de:"Gruppe 1",es:"Grupo 1"},
    "ix_grp2":{ar:"مجموعة 2",en:"Group 2",fr:"Groupe 2",de:"Gruppe 2",es:"Grupo 2"},
    "ix_grp3":{ar:"مجموعة 3",en:"Group 3",fr:"Groupe 3",de:"Gruppe 3",es:"Grupo 3"},
    "ix_grp4":{ar:"مجموعة 4",en:"Group 4",fr:"Groupe 4",de:"Gruppe 4",es:"Grupo 4"},
    "ix_grp5":{ar:"مجموعة 5",en:"Group 5",fr:"Groupe 5",de:"Gruppe 5",es:"Grupo 5"},
    "ix_zoom1":{ar:"تكبير شهادة الشكر والتقدير",en:"Enlarge the certificate of appreciation",fr:"Agrandir le certificat de remerciement",de:"Anerkennungsurkunde vergrößern",es:"Ampliar el certificado de agradecimiento"},
    "ix_zoom2":{ar:"تكبير شهادة eLibraryUSA",en:"Enlarge the eLibraryUSA certificate",fr:"Agrandir le certificat eLibraryUSA",de:"eLibraryUSA-Urkunde vergrößern",es:"Ampliar el certificado eLibraryUSA"},
    "ix_zoom3":{ar:"تكبير شهادة المركز الأمريكي بالقاهرة",en:"Enlarge the American Center in Cairo certificate",fr:"Agrandir le certificat du Centre américain du Caire",de:"Urkunde des Amerikanischen Zentrums in Kairo vergrößern",es:"Ampliar el certificado del Centro Americano de El Cairo"},
"ix_zoom4":{ar:"تكبير شهادة مشاركة مسابقة المدينة الباسلة",en:"Enlarge the El-Madina El-Basela participation certificate",fr:"Agrandir le certificat de participation au concours El-Madina El-Basela",de:"Teilnahmebescheinigung El-Madina El-Basela vergroessern",es:"Ampliar el certificado de participacion El-Madina El-Basela"},
"ix_zoom5":{ar:"تكبير شهادة تقدير مسابقة لغة الضاد",en:"Enlarge the Lughat al-Dad appreciation certificate",fr:"Agrandir le certificat de distinction Lughat al-Dad",de:"Anerkennungsurkunde Lughat al-Dad vergroessern",es:"Ampliar el certificado de reconocimiento Lughat al-Dad"},
"ix_zoom6":{ar:"تكبير شهادة تقدير المسابقة المعرفية لحقوق الإنسان",en:"Enlarge the human-rights knowledge competition certificate",fr:"Agrandir le certificat du concours de connaissances sur les droits de l'homme",de:"Urkunde des Menschenrechts-Wissenswettbewerbs vergrößern",es:"Ampliar el certificado del concurso de conocimientos sobre derechos humanos"},
    "ix_alt1":{ar:"شهادة شكر وتقدير من الإدارة العامة للمكتبات: المركز الخامس في مسابقة الأخصائي المثالي",en:"Certificate of appreciation from the General Administration of Libraries: fifth place in the Ideal Librarian competition",fr:"Certificat de remerciement de la direction générale des bibliothèques : cinquième place au concours du bibliothécaire modèle",de:"Anerkennungsurkunde der Generalverwaltung der Bibliotheken: fünfter Platz im Wettbewerb Vorbildlicher Bibliothekar",es:"Certificado de agradecimiento de la Dirección General de Bibliotecas: quinto puesto en el concurso del bibliotecario modelo"},
    "ix_alt2":{ar:"شهادة إتمام تدريب eLibraryUSA",en:"eLibraryUSA training completion certificate",fr:"Certificat de fin de formation eLibraryUSA",de:"Teilnahmebescheinigung eLibraryUSA",es:"Certificado de finalización de la formación eLibraryUSA"},
    "ix_alt3":{ar:"شهادة مشاركة من المركز الأمريكي بالقاهرة في المهارات الرقمية",en:"Certificate of participation from the American Center in Cairo in digital skills",fr:"Certificat de participation du Centre américain du Caire en compétences numériques",de:"Teilnahmebescheinigung des Amerikanischen Zentrums in Kairo für Digitale Kompetenzen",es:"Certificado de participación del Centro Americano de El Cairo en competencias digitales"},
"ix_alt4":{ar:"شهادة مشاركة من وزارة التربية والتعليم في مسابقة المدينة الباسلة",en:"Certificate of participation from the Ministry of Education in the El-Madina El-Basela competition",fr:"Certificat de participation du ministere de l Education au concours El-Madina El-Basela",de:"Teilnahmebescheinigung des Bildungsministeriums am Wettbewerb El-Madina El-Basela",es:"Certificado de participacion del Ministerio de Educacion en el concurso El-Madina El-Basela"},
"ix_alt5":{ar:"شهادة تقدير من وزارة التربية والتعليم في مسابقة لغة الضاد",en:"Certificate of appreciation from the Ministry of Education in the Lughat al-Dad competition",fr:"Certificat de distinction du ministere de l Education au concours Lughat al-Dad",de:"Anerkennungsurkunde des Bildungsministeriums im Wettbewerb Lughat al-Dad",es:"Certificado de reconocimiento del Ministerio de Educacion en el concurso Lughat al-Dad"},
"ix_alt6":{ar:"شهادة تقدير من وزارة التربية والتعليم في المسابقة المعرفية «بلا استثناء… لأن الحقوق لا تُجزّأ» بمناسبة اليوم العالمي لحقوق الإنسان",en:"Certificate of appreciation from the Ministry of Education in the knowledge competition 'No exception… because rights cannot be divided', on Human Rights Day",fr:"Certificat de distinction du ministère de l'Éducation au concours de connaissances « Sans exception… car les droits ne se divisent pas », à l'occasion de la Journée des droits de l'homme",de:"Anerkennungsurkunde des Bildungsministeriums im Wissenswettbewerb „Ohne Ausnahme… denn Rechte sind unteilbar“, anlässlich des Tags der Menschenrechte",es:"Certificado de reconocimiento del Ministerio de Educación en el concurso de conocimientos «Sin excepción… porque los derechos no se dividen», con motivo del Día de los Derechos Humanos"},
    "ix_ph1":{ar:"اكتب اسم كتاب أو مؤلف أو موضوع…",en:"Type a book title, author or subject…",fr:"Saisissez un titre, un auteur ou un sujet…",de:"Buchtitel, Autor oder Thema eingeben…",es:"Escribe un título, autor o tema…"},
    "ix_ph2":{ar:"مثال: أحب القصص عن الفضاء والعلماء…",en:"Example: I like stories about space and scientists…",fr:"Exemple : j aime les histoires sur l espace et les scientifiques…",de:"Beispiel: Ich mag Geschichten über das Weltall und Wissenschaftler…",es:"Ejemplo: me gustan las historias sobre el espacio y los científicos…"},
    "ix_ph3":{ar:"ابحث عن الكتاب في الفهرس…",en:"Search for the book in the catalogue…",fr:"Cherchez le livre dans le catalogue…",de:"Suche das Buch im Katalog…",es:"Busca el libro en el catálogo…"},
    "ix_ph4":{ar:"اسم الطالب / المعلم",en:"Student / teacher name",fr:"Nom de l élève / de l enseignant",de:"Name der Schülerin oder des Schülers / der Lehrkraft",es:"Nombre del estudiante / docente"}
  };
  Object.keys(X15).forEach(function (k) { ['ar','en','fr','de','es'].forEach(function (l) { if (D[l] && X15[k][l]) D[l][k] = X15[k][l]; }); TXT[X15[k].ar] = k; });

  function boot() { build(); apply(get());
    var t; try { new MutationObserver(function(){ clearTimeout(t); t = setTimeout(function(){ sweep(get()); }, 200); }).observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  // Sections rendered after boot (contest CTA, library cards) need the same pass.
  window.addEventListener('load', function () { setTimeout(function () { try { apply(get()); } catch (e) {} }, 500); });

  /* X16: chrome strings that live outside the shared header (skip link, back links,
     curriculum print buttons, inclusion a11y toggles, worksheets index link).
     sweep() matches these by their Arabic text, so every page that loads this file picks them up. */
  var X16 = {
    "x16_skip":{ar:"تخطَّ إلى المحتوى",en:"Skip to content",fr:"Aller au contenu",de:"Zum Inhalt springen",es:"Ir al contenido"},
    "x16_back_home":{ar:"رجوع للصفحة الرئيسية",en:"Back to the home page",fr:"Retour à la page d'accueil",de:"Zurück zur Startseite",es:"Volver a la página principal"},
    "x16_print_students":{ar:"طباعة للتلاميذ (بدون مفاتيح)",en:"Print for students (no answer keys)",fr:"Imprimer pour les élèves (sans corrigés)",de:"Für Schüler drucken (ohne Lösungen)",es:"Imprimir para alumnos (sin claves)"},
    "x16_print_teacher":{ar:"طباعة للمعلم (بالمفاتيح)",en:"Print for the teacher (with answer keys)",fr:"Imprimer pour l'enseignant (avec corrigés)",de:"Für die Lehrkraft drucken (mit Lösungen)",es:"Imprimir para el docente (con claves)"},
    "x16_open_all":{ar:"فتح كل الشروح",en:"Open all explanations",fr:"Ouvrir toutes les explications",de:"Alle Erklärungen öffnen",es:"Abrir todas las explicaciones"},
    "x16_close_all":{ar:"إغلاق كل الشروح",en:"Close all explanations",fr:"Fermer toutes les explications",de:"Alle Erklärungen schließen",es:"Cerrar todas las explicaciones"},
    "x16_exam_students":{ar:"طباعة الامتحان للتلاميذ",en:"Print the test for students",fr:"Imprimer l'examen pour les élèves",de:"Test für Schüler drucken",es:"Imprimir el examen para alumnos"},
    "x16_exam_teacher":{ar:"طباعة الامتحان للمعلم",en:"Print the test for the teacher",fr:"Imprimer l'examen pour l'enseignant",de:"Test für die Lehrkraft drucken",es:"Imprimir el examen para el docente"},
    "x16_all_classes":{ar:"كل الصفوف",en:"All classes",fr:"Toutes les classes",de:"Alle Klassen",es:"Todas las clases"},
    "x16_contrast":{ar:"تباين عالٍ",en:"High contrast",fr:"Contraste élevé",de:"Hoher Kontrast",es:"Alto contraste"},
    "x16_onekey":{ar:"تنقّل بمفتاح واحد",en:"Single-key navigation",fr:"Navigation à une touche",de:"Navigation mit einer Taste",es:"Navegación con una tecla"},
    "x16_all_ws":{ar:"كل أوراق العمل",en:"All worksheets",fr:"Toutes les fiches",de:"Alle Arbeitsblätter",es:"Todas las hojas"},
    "x16_print_story2":{ar:"اطبع القصة",en:"Print the story",fr:"Imprimer l'histoire",de:"Geschichte drucken",es:"Imprimir la historia"},
    "x16_all_stories2":{ar:"كل القصص",en:"All stories",fr:"Toutes les histoires",de:"Alle Geschichten",es:"Todas las historias"},
    "x16_next_story2":{ar:"القصة التالية",en:"Next story",fr:"Histoire suivante",de:"Nächste Geschichte",es:"Historia siguiente"},
    "x16_prev_story2":{ar:"القصة السابقة",en:"Previous story",fr:"Histoire précédente",de:"Vorherige Geschichte",es:"Historia anterior"},
    "x16_all_games2":{ar:"كل الألعاب",en:"All games",fr:"Tous les jeux",de:"Alle Spiele",es:"Todos los juegos"},
    "x16_next2":{ar:"التالي",en:"Next",fr:"Suivant",de:"Weiter",es:"Siguiente"},
    "x16_level2":{ar:"المستوى",en:"Level",fr:"Niveau",de:"Stufe",es:"Nivel"},
    "x16_play_area":{ar:"منطقة اللعب",en:"Play area",fr:"Zone de jeu",de:"Spielfläche",es:"Zona de juego"},
    "x16_cv_plan":{ar:"خطة التوزيع الزمني",en:"Timeline plan",fr:"Plan de répartition",de:"Zeitplan",es:"Plan de distribución"},
    "x16_cv_month":{ar:"الشهر",en:"Month",fr:"Mois",de:"Monat",es:"Mes"},
    "x16_cv_unit":{ar:"الوحدة",en:"Unit",fr:"Unité",de:"Einheit",es:"Unidad"},
    "x16_cv_topics":{ar:"موضوعات الدرس",en:"Lesson topics",fr:"Thèmes de la leçon",de:"Unterrichtsthemen",es:"Temas de la lección"},
    "x16_inc_sec":{ar:"قسم الدمج",en:"Inclusion section",fr:"Section inclusion",de:"Bereich Inklusion",es:"Sección de inclusión"},
    "x16_all_ws2":{ar:"كل أوراق العمل",en:"All worksheets",fr:"Toutes les fiches",de:"Alle Arbeitsblätter",es:"Todas las hojas"},
    "x16_back_lib":{ar:"العودة إلى موقع المكتبة",en:"Back to the library site",fr:"Retour au site de la bibliothèque",de:"Zurück zur Bibliotheksseite",es:"Volver al sitio de la biblioteca"},
    "x16_all_stories":{ar:"كل القصص",en:"All stories",fr:"Toutes les histoires",de:"Alle Geschichten",es:"Todas las historias"},
    "x16_print_story":{ar:"اطبع القصة",en:"Print the story",fr:"Imprimer l'histoire",de:"Geschichte drucken",es:"Imprimir la historia"},
    "x16_next_story":{ar:"القصة التالية",en:"Next story",fr:"Histoire suivante",de:"Nächste Geschichte",es:"Historia siguiente"},
    "x16_prev_story":{ar:"القصة السابقة",en:"Previous story",fr:"Histoire précédente",de:"Vorherige Geschichte",es:"Historia anterior"},
    "x16_all_games":{ar:"كل الألعاب",en:"All games",fr:"Tous les jeux",de:"Alle Spiele",es:"Todos los juegos"},
    "x16_next":{ar:"التالي",en:"Next",fr:"Suivant",de:"Weiter",es:"Siguiente"},
    "x16_level":{ar:"المستوى",en:"Level",fr:"Niveau",de:"Stufe",es:"Nivel"},
    "x16_lang":{ar:"اللغة",en:"Language",fr:"Langue",de:"Sprache",es:"Idioma"}
  };
  Object.keys(X16).forEach(function (k) { ['ar','en','fr','de','es'].forEach(function (l) { if (D[l] && X16[k][l]) D[l][k] = X16[k][l]; }); TXT[X16[k].ar] = k; });
  var X17 = {
    "ai_err":{ar:"معلش، المساعد مش قادر يرد دلوقتي. جرّب تاني بعد لحظة.",en:"Sorry, the assistant can't answer right now. Try again in a moment.",fr:"Désolé, l'assistant ne peut pas répondre maintenant. Réessayez dans un instant.",de:"Entschuldigung, der Assistent kann gerade nicht antworten. Versuchen Sie es gleich noch einmal.",es:"Lo siento, el asistente no puede responder ahora. Inténtalo de nuevo en un momento."},
    "ai_err_ws":{ar:"أوراق العمل",en:"Worksheets",fr:"Fiches",de:"Arbeitsblätter",es:"Fichas"}
  };
  Object.keys(X17).forEach(function (k) { ['ar','en','fr','de','es'].forEach(function (l) { if (D[l] && X17[k][l]) D[l][k] = X17[k][l]; }); TXT[X17[k].ar] = k; });
  /* X18: the contest section's own strings (quiz heading, progress, source lines, subject
     names, result lines) so each language reads the contest in its own words. */
  var X18 = {
    "cn_src_label": {"ar": "المصدر:", "en": "Source:", "fr":"Source :", "de": "Quelle:", "es": "Fuente:"},
    "cn_src_pages": {"ar": "الصفحات: ", "en": "Pages: ", "fr":"Pages : ", "de": "Seiten: ", "es": "Páginas: "},
    "cn_src_read": {"ar": "قرئت في ", "en": "Read on ", "fr":"Lu le ", "de": "Gelesen am ", "es": "Leído el "},
    "cn_students_d": {"ar": "جاوب أسئلة قصيرة من منهج صفك — المكتبات ومهارات البحث، أو الرياضيات، أو العلوم حسب صفك", "en": "Answer short questions from your grade curriculum: library and research skills, or maths, or science, depending on your grade", "fr":"Répondez à de courtes questions du programme de votre classe : bibliothèque et recherche, ou mathématiques, ou sciences, selon votre classe", "de": "Beantworte kurze Fragen aus dem Lehrplan deiner Klasse: Bibliothek und Recherche oder Mathematik oder Naturwissenschaften, je nach Klasse", "es": "Responde preguntas cortas del currículo de tu curso: biblioteca e investigación, o matemáticas, o ciencias, según tu curso"},
    "cn_subj_arabic": {"ar": "العربية", "en": "Arabic", "fr":"Arabe", "de": "Arabisch", "es": "Árabe"},
    "cn_subj_social": {"ar": "الدراسات الاجتماعية", "en": "Social studies", "fr":"Sciences sociales", "de": "Sozialkunde", "es": "Estudios sociales"},
    "cn_subj_religion": {"ar": "التربية الدينية", "en": "Religious education", "fr":"Éducation religieuse", "de": "Religionsunterricht", "es": "Educación religiosa"},
    "cn_subj_ict": {"ar": "الحاسب الآلي", "en": "Computer studies", "fr":"Informatique", "de": "Informatik", "es": "Informática"},
    "cn_subj_art": {"ar": "التربية الفنية", "en": "Art", "fr":"Arts plastiques", "de": "Kunst", "es": "Arte"},
    "cn_subj_sport": {"ar": "التربية الرياضية", "en": "Physical education", "fr":"Éducation physique", "de": "Sport", "es": "Educación física"},
    "cn_optional": {"ar": "اختياري", "en": "optional", "fr":"facultatif", "de": "optional", "es": "opcional"},
    "cn_cur_note_multi": {"ar": "الأسئلة من منهج «{b}»، وتختار المادة بعد كده.", "en": "The questions come from the «{b}» curriculum, and you pick the subject after that.", "fr":"Les questions viennent du programme « {b} », et vous choisissez la matière ensuite.", "de": "Die Fragen stammen aus dem Lehrplan „{b}“, das Fach wählst du danach.", "es": "Las preguntas vienen del currículo «{b}» y después eliges la materia."},
    "cn_cur_note_one": {"ar": "الأسئلة من منهج «{b}» في {s}.", "en": "The questions come from the «{b}» curriculum, in {s}.", "fr":"Les questions viennent du programme « {b} », en {s}.", "de": "Die Fragen stammen aus dem Lehrplan „{b}“, in {s}.", "es": "Las preguntas vienen del currículo «{b}», en {s}."},
    "cn_cur_pending": {"ar": "أسئلة «{g}» لسه بتتجهز وهتنزل قريبًا. اختار صفًا تاني أو استنى شوية.", "en": "The «{g}» questions are still being prepared and will appear soon. Choose another grade or wait a little.", "fr":"Les questions de « {g} » sont en préparation et arriveront bientôt. Choisissez une autre classe ou patientez un peu.", "de": "Die Fragen für „{g}“ werden noch vorbereitet und erscheinen bald. Wähle eine andere Klasse oder warte kurz.", "es": "Las preguntas de «{g}» aún se preparan y aparecerán pronto. Elige otro curso o espera un poco."},
    "cn_err_grade_pending": {"ar": "أسئلة صفك لسه بتتجهز وهتنزل قريبًا. اختار صفًا تاني أو استنى شوية.", "en": "Your grade questions are still being prepared and will appear soon. Choose another grade or wait a little.", "fr":"Les questions de votre classe sont en préparation et arriveront bientôt. Choisissez une autre classe ou patientez un peu.", "de": "Die Fragen deiner Klasse werden noch vorbereitet und erscheinen bald. Wähle eine andere Klasse oder warte kurz.", "es": "Las preguntas de tu curso aún se preparan y aparecerán pronto. Elige otro curso o espera un poco."},
    "cn_err_band": {"ar": "الكتب اللي كتبتها لمستوى أعلى من صفك. اختار كتابًا مناسبًا لمستواك، ولو مش عارف اسأل أمين المكتبة.", "en": "The books you entered are above your grade level. Choose a book that suits your level, and ask the librarian if you are not sure.", "fr":"Les livres saisis dépassent le niveau de votre classe. Choisissez un livre adapté à votre niveau, et demandez au bibliothécaire si vous hésitez.", "de": "Die eingegebenen Bücher liegen über deinem Klassenniveau. Wähle ein Buch, das zu deinem Niveau passt, und frag die Bibliothek, wenn du unsicher bist.", "es": "Los libros que escribiste están por encima de tu curso. Elige un libro adecuado a tu nivel y pregunta al bibliotecario si no estás seguro."},
    "cn_err_band_book": {"ar": "كتاب «{b}» لمستوى أعلى من صفك. اختار كتابًا مناسبًا لمستواك، ولو مش عارف أي كتاب يناسبك اسأل أمين المكتبة.", "en": "The book «{b}» is above your grade level. Choose one that suits your level, and ask the librarian if you are not sure which.", "fr":"Le livre « {b} » dépasse le niveau de votre classe. Choisissez-en un adapté à votre niveau, et demandez au bibliothécaire si vous hésitez.", "de": "Das Buch „{b}“ liegt über deinem Klassenniveau. Wähle eines, das zu deinem Niveau passt, und frag die Bibliothek, wenn du unsicher bist.", "es": "El libro «{b}» está por encima de tu curso. Elige uno adecuado a tu nivel y pregunta al bibliotecario si no sabes cuál."},
    "cn_cur_head": {"ar": "مسابقة {g} — كل مادة أسئلتها من كتابها الرسمي.", "en": "The {g} contest: the questions of every subject come from its official book.", "fr":"Le concours {g} : les questions de chaque matière viennent de son livre officiel.", "de": "Der Wettbewerb {g}: Die Fragen jedes Fachs stammen aus seinem offiziellen Buch.", "es": "El concurso {g}: las preguntas de cada materia vienen de su libro oficial."},
    "cn_cur_quiz_t": {"ar": "مسابقة {b}", "en": "The {b} contest", "fr":"Le concours {b}", "de": "Der Wettbewerb {b}", "es": "El concurso {b}"},
    "cn_cur_quiz_note": {"ar": "الأسئلة من منهج «{b}». محاولة واحدة أسبوعيًا لكل مشارك.", "en": "The questions come from the «{b}» curriculum. One attempt a week per participant.", "fr":"Les questions viennent du programme « {b} ». Une tentative par semaine et par participant.", "de": "Die Fragen stammen aus dem Lehrplan „{b}“. Ein Versuch pro Woche und Teilnehmer.", "es": "Las preguntas vienen del currículo «{b}». Un intento por semana y participante."},
    "cn_prog": {"ar": "سؤال {a} من {b}", "en": "Question {a} of {b}", "fr":"Question {a} sur {b}", "de": "Frage {a} von {b}", "es": "Pregunta {a} de {b}"},
    "cn_err_missing": {"ar": "جاوب كل الأسئلة قبل التسليم (ناقص سؤال {n}).", "en": "Answer every question before submitting (question {n} is missing).", "fr":"Répondez à toutes les questions avant d’envoyer (la question {n} manque).", "de": "Beantworte alle Fragen vor dem Abgeben (Frage {n} fehlt).", "es": "Responde todas las preguntas antes de enviar (falta la pregunta {n})."},
    "cn_submitting": {"ar": "جارٍ التسليم…", "en": "Submitting…", "fr":"Envoi…", "de": "Wird gesendet…", "es": "Enviando…"},
    "cn_cheer": {"ar": "أحسنت يا {n}! ترتيبك الآن {r} من {e}.", "en": "Well done, {n}! You are now ranked {r} of {e}.", "fr":"Bravo {n} ! Vous êtes maintenant {r} sur {e}.", "de": "Gut gemacht, {n}! Du liegst jetzt auf Platz {r} von {e}.", "es": "¡Bien hecho, {n}! Ahora estás en el puesto {r} de {e}."},
    "cn_already_short": {"ar": "سجّلنا مشاركتك هذا الأسبوع بالفعل.", "en": "We have already recorded your entry this week.", "fr":"Nous avons déjà enregistré votre participation cette semaine.", "de": "Wir haben deine Teilnahme diese Woche bereits gespeichert.", "es": "Ya hemos registrado tu participación esta semana."},
    "cn_offline_grade": {"ar": "درجتك محفوظة على جهازك وظاهرة هنا، ولوحة الشرف هتتحدث أول ما الاتصال يرجع.", "en": "Your score is saved on your device and shown here; the board updates as soon as the connection is back.", "fr":"Votre score est enregistré sur votre appareil et affiché ici ; le tableau se mettra à jour dès le retour de la connexion.", "de": "Deine Punktzahl ist auf deinem Gerät gespeichert und hier sichtbar; die Rangliste aktualisiert sich, sobald die Verbindung wieder da ist.", "es": "Tu puntuación está guardada en tu dispositivo y se muestra aquí; la tabla se actualizará en cuanto vuelva la conexión."},
    "cn_out_of": {"ar": "من {n}", "en": "of {n}", "fr":"sur {n}", "de": "von {n}", "es": "de {n}"},
    "cn_wiki_src": {"ar": "المصدر: مقالة ويكيبيديا («{s}»)", "en": "Source: Wikipedia article («{s}»)", "fr":"Source : article Wikipédia (« {s} »)", "de": "Quelle: Wikipedia-Artikel („{s}“)", "es": "Fuente: artículo de Wikipedia («{s}»)"},
    "cn_review_body": {"ar": "لم نجد لهذه الكتب مصدرًا موثوقًا نبني عليه أسئلة صحيحة، ولن نضع أسئلة بالتخمين، فتم تجاوزها تلقائيًا ولا تدخل في درجتك. جرّب كتابة العنوان كما هو معروف (مثال: «الأيام» وليس «كتاب الأيام»).", "en": "We found no trustworthy source to build correct questions on for these books, and we do not add guessed questions, so they were skipped automatically and do not count in your score. Try writing the title as it is known (for example «The Days», not «The Book of Days»).", "fr":"Nous n’avons trouvé aucune source fiable pour bâtir des questions justes sur ces livres, et nous n’ajoutons pas de questions devinées : ils ont donc été écartés automatiquement et ne comptent pas dans votre score. Essayez d’écrire le titre tel qu’il est connu (par exemple « Les Jours », et non « Le livre des jours »).", "de": "Für diese Bücher haben wir keine verlässliche Quelle gefunden, auf die wir richtige Fragen stützen könnten, und geratene Fragen gibt es bei uns nicht; sie wurden deshalb automatisch übersprungen und zählen nicht zu deiner Punktzahl. Schreib den Titel so, wie er bekannt ist (zum Beispiel „Die Tage“, nicht „Das Buch der Tage“).", "es": "No encontramos una fuente fiable para construir preguntas correctas sobre estos libros, y no ponemos preguntas adivinadas, así que se omitieron automáticamente y no cuentan en tu puntuación. Prueba a escribir el título tal como se conoce (por ejemplo «Los días», no «El libro de los días»)."},
    "cn_lib_subject": {"ar": "التربية المكتبية", "en": "Library skills", "fr":"Éducation documentaire", "de": "Bibliothekskunde", "es": "Educación documental"}
  };
  Object.keys(X18).forEach(function (k) { ['ar','en','fr','de','es'].forEach(function (l) { if (!D[l]) D[l] = {}; if (X18[k][l]) D[l][k] = X18[k][l]; }); TXT[X18[k].ar] = k; });
  /* X19: the school's class names, shown in the student form in the reader's language;
     the option value stays the Arabic name because that is what the board stores. */
  var X19 = {
    "cn_grade_1": {"ar": "الأول الابتدائي", "en": "Primary 1", "fr":"Primaire 1", "de": "Grundschule 1", "es": "Primaria 1"},
    "cn_grade_2": {"ar": "الثاني الابتدائي", "en": "Primary 2", "fr":"Primaire 2", "de": "Grundschule 2", "es": "Primaria 2"},
    "cn_grade_3": {"ar": "الثالث الابتدائي", "en": "Primary 3", "fr":"Primaire 3", "de": "Grundschule 3", "es": "Primaria 3"},
    "cn_grade_4": {"ar": "الرابع الابتدائي", "en": "Primary 4", "fr":"Primaire 4", "de": "Grundschule 4", "es": "Primaria 4"},
    "cn_grade_5": {"ar": "الخامس الابتدائي", "en": "Primary 5", "fr":"Primaire 5", "de": "Grundschule 5", "es": "Primaria 5"},
    "cn_grade_6": {"ar": "السادس الابتدائي", "en": "Primary 6", "fr":"Primaire 6", "de": "Grundschule 6", "es": "Primaria 6"},
    "cn_grade_7": {"ar": "الأول الإعدادي", "en": "Preparatory 1", "fr":"Préparatoire 1", "de": "Mittelstufe 1", "es": "Preparatoria 1"},
    "cn_grade_8": {"ar": "الثاني الإعدادي", "en": "Preparatory 2", "fr":"Préparatoire 2", "de": "Mittelstufe 2", "es": "Preparatoria 2"},
    "cn_grade_9": {"ar": "الثالث الإعدادي", "en": "Preparatory 3", "fr":"Préparatoire 3", "de": "Mittelstufe 3", "es": "Preparatoria 3"},
    "cn_grade_10": {"ar": "الأول الثانوي", "en": "Secondary 1", "fr":"Secondaire 1", "de": "Oberstufe 1", "es": "Secundaria 1"},
    "cn_grade_11": {"ar": "الثاني الثانوي", "en": "Secondary 2", "fr":"Secondaire 2", "de": "Oberstufe 2", "es": "Secundaria 2"},
    "cn_grade_12": {"ar": "الثالث الثانوي", "en": "Secondary 3", "fr":"Secondaire 3", "de": "Oberstufe 3", "es": "Secundaria 3"},
    "cn_grade_inc": {"ar": "الدمج", "en": "Inclusion", "fr":"Inclusion", "de": "Inklusion", "es": "Inclusión"}
  };
  /* X22: leftover UI labels found by the live sweep (nav arrows, kids filters, book dots) */
  var X22 = {
    "nav_prev": {"ar": "السابق", "en": "Previous", "fr": "Précédent", "de": "Zurück", "es": "Anterior"},
    "nav_next": {"ar": "التالي", "en": "Next", "fr": "Suivant", "de": "Weiter", "es": "Siguiente"},
    "kids_all_sections": {"ar": "كل الأقسام", "en": "All sections", "fr": "Toutes les sections", "de": "Alle Bereiche", "es": "Todas las secciones"},
    "kga_prompt2": {"ar": "عُدّ الصور واختار الرقم", "en": "Count the pictures and choose the number", "fr": "Comptez les images et choisissez le nombre", "de": "Zähle die Bilder und wähle die Zahl", "es": "Cuenta las imágenes y elige el número"},
    "kd_links_note2": {"ar": "الروابط تفتح الموقع الرسمي لصاحب الشخصية. الصور تبقى على موقعها ولا نحفظها هنا.", "en": "The links open the official site of the character owner. The images stay on that site and are not stored here.", "fr": "Les liens ouvrent le site officiel du personnage. Les images restent sur ce site et ne sont pas stockées ici.", "de": "Die Links öffnen die offizielle Seite des Rechteinhabers. Die Bilder bleiben dort und werden hier nicht gespeichert.", "es": "Los enlaces abren el sitio oficial del personaje. Las imágenes se quedan en ese sitio y no se guardan aquí."},
  };
  /* X23: games pages (games/index.html, games/memory.html) */
  var X23 = {
    "gm_sub_reading": {"ar": "قراءة", "en": "Reading", "fr": "Lecture", "de": "Lesen", "es": "Lectura"},
    "gm_sub_phon": {"ar": "وعي صوتي", "en": "Phonological awareness", "fr": "Conscience phonologique", "de": "Phonologisches Bewusstsein", "es": "Conciencia fonológica"},
    "gm_sub_aud": {"ar": "تمييز سمعي", "en": "Listening skills", "fr": "Discrimination auditive", "de": "Hörunterscheidung", "es": "Discriminación auditiva"},
    "gm_sub_ready": {"ar": "استعداد قرائي", "en": "Reading readiness", "fr": "Préparation à la lecture", "de": "Lesereife", "es": "Preparación lectora"},
    "gm_sub_count": {"ar": "العد", "en": "Counting", "fr": "Comptage", "de": "Zählen", "es": "Conteo"},
    "gm_sub_num": {"ar": "ربط عددي", "en": "Number matching", "fr": "Association de nombres", "de": "Zahlen zuordnen", "es": "Asociación de números"},
    "gm_sub_colors": {"ar": "ألوان", "en": "Colours", "fr": "Couleurs", "de": "Farben", "es": "Colores"},
    "gm_sub_visual": {"ar": "إدراك بصري", "en": "Visual perception", "fr": "Perception visuelle", "de": "Visuelle Wahrnehmung", "es": "Percepción visual"},
    "gm_sub_sort": {"ar": "تصنيف", "en": "Sorting", "fr": "Tri", "de": "Sortieren", "es": "Clasificación"},
    "gm_sub_mem": {"ar": "ذاكرة", "en": "Memory", "fr": "Mémoire", "de": "Gedächtnis", "es": "Memoria"},
    "gm_sub_seq": {"ar": "تسلسل", "en": "Sequencing", "fr": "Séquence", "de": "Reihenfolge", "es": "Secuencias"},
    "gm_sub_motor": {"ar": "تآزر بصري حركي", "en": "Visual-motor coordination", "fr": "Coordination visuo-motrice", "de": "Auge-Hand-Koordination", "es": "Coordinación visomotora"},
    "gm_count_pick": {"ar": "عدّ واختار الرقم", "en": "Count and pick the number", "fr": "Compter et choisir le nombre", "de": "Zählen und die Zahl wählen", "es": "Cuenta y elige el número"},
    "gm_colors": {"ar": "الألوان", "en": "Colours", "fr": "Couleurs", "de": "Farben", "es": "Colores"},
    "gm_mem_title": {"ar": "لعبة الذاكرة بالحروف", "en": "Letter memory game", "fr": "Jeu de mémoire des lettres", "de": "Buchstaben-Memory", "es": "Juego de memoria de letras"},
    "gm_mem_how": {"ar": "اقلب بطاقتين، ولو الحرفين زي بعض يفضلوا مفتوحين.", "en": "Flip two cards; if the letters match, they stay open.", "fr": "Retournez deux cartes ; si les lettres sont identiques, elles restent visibles.", "de": "Drehe zwei Karten um; passen die Buchstaben, bleiben sie offen.", "es": "Voltea dos cartas; si las letras coinciden, se quedan abiertas."},
    "gm_tries": {"ar": "المحاولات:", "en": "Attempts:", "fr": "Essais :", "de": "Versuche:", "es": "Intentos:"},
    "gm_restart": {"ar": "ابدأ من جديد", "en": "Start again", "fr": "Recommencer", "de": "Neu starten", "es": "Empezar de nuevo"},
    "gm_back_site": {"ar": "رجوع إلى الموقع", "en": "Back to the site", "fr": "Retour au site", "de": "Zurück zur Website", "es": "Volver al sitio"},
    "gm_back_lib": {"ar": "رجوع للمكتبة", "en": "Back to the library", "fr": "Retour à la bibliothèque", "de": "Zurück zur Bibliothek", "es": "Volver a la biblioteca"},
    "gm_cards": {"ar": "بطاقات اللعبة", "en": "Game cards", "fr": "Cartes du jeu", "de": "Spielkarten", "es": "Cartas del juego"},
    "gm_card_flipped": {"ar": "بطاقة مقلوبة", "en": "Flipped card", "fr": "Carte retournée", "de": "Umgedrehte Karte", "es": "Carta volteada"},
  };
  Object.keys(X23).forEach(function (k) { ['ar','en','fr','de','es'].forEach(function (l) { if (!D[l]) D[l] = {}; if (X23[k][l]) D[l][k] = X23[k][l]; }); TXT[X23[k].ar] = k; });
  Object.keys(X22).forEach(function (k) { ['ar','en','fr','de','es'].forEach(function (l) { if (!D[l]) D[l] = {}; if (X22[k][l]) D[l][k] = X22[k][l]; }); TXT[X22[k].ar] = k; });
  Object.keys(X19).forEach(function (k) { ['ar','en','fr','de','es'].forEach(function (l) { if (!D[l]) D[l] = {}; if (X19[k][l]) D[l][k] = X19[k][l]; }); TXT[X19[k].ar] = k; });
  /* X20: contest statistics page (stats.html) */
  var X20 = {
    "nav_stats": {"ar": "إحصاء المسابقات", "en": "Contest statistics", "fr": "Statistiques des concours", "de": "Wettbewerbsstatistik", "es": "Estadísticas de concursos"},
    "st_title": {"ar": "إحصاء المسابقات", "en": "Contest statistics", "fr": "Statistiques des concours", "de": "Wettbewerbsstatistik", "es": "Estadísticas de concursos"},
    "st_sub": {"ar": "أرقام حقيقية من المشاركات الفعلية في المسابقات الأسبوعية، مجمّعة بدون أي أسماء.", "en": "Real numbers from actual entries in the weekly contests, grouped with no names.", "fr": "Chiffres réels issus des participations aux concours hebdomadaires, regroupés sans aucun nom.", "de": "Echte Zahlen aus den tatsächlichen Teilnahmen an den Wochenwettbewerben, ohne Namen zusammengefasst.", "es": "Cifras reales de las participaciones en los concursos semanales, agrupadas sin ningún nombre."},
    "st_c_total": {"ar": "إجمالي الدخول", "en": "Total entries", "fr": "Total des participations", "de": "Teilnahmen gesamt", "es": "Total de participaciones"},
    "st_c_students": {"ar": "عدد التلاميذ", "en": "Students", "fr": "Élèves", "de": "Schüler", "es": "Alumnos"},
    "st_c_teachers": {"ar": "عدد المعلمين", "en": "Teachers", "fr": "Enseignants", "de": "Lehrkräfte", "es": "Docentes"},
    "st_c_avg": {"ar": "متوسط النتيجة", "en": "Average score", "fr": "Score moyen", "de": "Durchschnittsergebnis", "es": "Resultado medio"},
    "st_sec_students": {"ar": "دخول التلاميذ حسب الصف", "en": "Student entries by grade", "fr": "Participations des élèves par classe", "de": "Schülerteilnahmen nach Klasse", "es": "Participaciones de alumnos por grado"},
    "st_sec_teachers": {"ar": "دخول المعلمين حسب المادة", "en": "Teacher entries by subject", "fr": "Participations des enseignants par matière", "de": "Lehrerteilnahmen nach Fach", "es": "Participaciones de docentes por materia"},
    "st_sec_avg_g": {"ar": "متوسط النتيجة لكل صف", "en": "Average score per grade", "fr": "Score moyen par classe", "de": "Durchschnitt pro Klasse", "es": "Resultado medio por grado"},
    "st_sec_avg_s": {"ar": "متوسط النتيجة لكل مادة", "en": "Average score per subject", "fr": "Score moyen par matière", "de": "Durchschnitt pro Fach", "es": "Resultado medio por materia"},
    "st_updated": {"ar": "آخر تحديث: ", "en": "Last updated: ", "fr":"Dernière mise à jour : ", "de": "Zuletzt aktualisiert: ", "es": "Última actualización: "},
"st_live": {"ar": "الأرقام محدثة لحظة الفتح", "en": "Numbers are up to date as of this page load", "fr": "Chiffres à jour à l'ouverture de la page", "de": "Zahlen aktuell beim Öffnen der Seite", "es": "Cifras actualizadas al abrir la página"},
    "st_zero": {"ar": "لا توجد بيانات بعد. ستظهر الأرقام هنا مع أول مشاركة في المسابقة.", "en": "No data yet. The numbers will appear here with the first contest entry.", "fr": "Pas encore de données. Les chiffres apparaîtront ici dès la première participation.", "de": "Noch keine Daten. Die Zahlen erscheinen hier mit der ersten Teilnahme.", "es": "Aún no hay datos. Las cifras aparecerán aquí con la primera participación."},
    "st_err": {"ar": "تعذّر تحميل الإحصاء الآن. حاول مرة أخرى بعد قليل.", "en": "The statistics could not be loaded right now. Please try again shortly.", "fr": "Les statistiques sont indisponibles pour le moment. Réessayez dans un instant.", "de": "Die Statistik kann gerade nicht geladen werden. Bitte versuche es gleich noch einmal.", "es": "No se pudieron cargar las estadísticas ahora. Inténtalo de nuevo en un momento."},
    "st_loading": {"ar": "جارٍ تحميل الأرقام…", "en": "Loading the numbers…", "fr": "Chargement des chiffres…", "de": "Zahlen werden geladen…", "es": "Cargando las cifras…"},
    "st_unit": {"ar": "دخول", "en": "entries", "fr": "participations", "de": "Teilnahmen", "es": "participaciones"},
    "st_agg": {"ar": "أرقام مجمّعة فقط، بدون أسماء تلاميذ أو معلمين.", "en": "Aggregate numbers only, no student or teacher names.", "fr": "Chiffres regroupés uniquement, sans noms d'élèves ni d'enseignants.", "de": "Nur zusammengefasste Zahlen, keine Namen von Schülern oder Lehrkräften.", "es": "Solo cifras agrupadas, sin nombres de alumnos ni docentes."},
    "st_s_arabic": {"ar": "العربية", "en": "Arabic", "fr": "Arabe", "de": "Arabisch", "es": "Árabe"},
    "st_s_social": {"ar": "الدراسات الاجتماعية", "en": "Social studies", "fr": "Études sociales", "de": "Sozialkunde", "es": "Estudios sociales"},
    "st_s_religion": {"ar": "التربية الدينية", "en": "Religious education", "fr": "Éducation religieuse", "de": "Religionsunterricht", "es": "Educación religiosa"},
    "st_s_ict": {"ar": "الحاسب الآلي", "en": "Computing", "fr": "Informatique", "de": "Informatik", "es": "Informática"},
    "st_s_art": {"ar": "التربية الفنية", "en": "Art", "fr": "Arts plastiques", "de": "Kunst", "es": "Educación artística"},
    "st_s_sport": {"ar": "التربية الرياضية", "en": "Physical education", "fr": "Éducation physique", "de": "Sport", "es": "Educación física"}
  };
  Object.keys(X20).forEach(function (k) { ['ar','en','fr','de','es'].forEach(function (l) { if (!D[l]) D[l] = {}; if (X20[k][l]) D[l][k] = X20[k][l]; }); });
  /* X21: assistant privacy line */
  var X21 = {"ai_privacy": {"ar": "بيتسجل السؤال والصفة والبلد عشان نحسّن المساعد، من غير اسم ولا رقم تليفون ولا إيميل ولا IP.", "en": "The question, your role and your country are recorded to improve the assistant, with no name, phone number, email or IP address.", "fr": "La question, votre rôle et votre pays sont enregistrés pour améliorer l'assistant, sans nom, numéro de téléphone, e-mail ni adresse IP.", "de": "Frage, Rolle und Land werden gespeichert, um den Assistenten zu verbessern, ohne Namen, Telefonnummer, E-Mail oder IP-Adresse.", "es": "La pregunta, tu función y tu país se guardan para mejorar el asistente, sin nombre, número de teléfono, correo electrónico ni dirección IP."}};
  Object.keys(X21).forEach(function (k) { ['ar','en','fr','de','es'].forEach(function (l) { if (!D[l]) D[l] = {}; if (X21[k][l]) D[l][k] = X21[k][l]; }); TXT[X21[k].ar] = k; });
  /* X24: contest appreciation certificate */
  var X24 = {
    "ccert_h": {"ar": "شهادة تقدير معتمدة", "en": "Approved certificate of appreciation", "fr": "Certificat de reconnaissance approuvé", "de": "Anerkannte Anerkennungsurkunde", "es": "Certificado de reconocimiento aprobado"},
    "ccert_sub": {"ar": "شهادة تقدير معتمدة من إدارة المدرسة للفائزين في المسابقة الأسبوعية لأحسن قارئ — يمكن تحميلها من الأزرار بالأسفل.", "en": "A certificate of appreciation approved by the school for the winners of the weekly best-reader contest — download it with the buttons below.", "fr": "Un certificat de reconnaissance approuvé par l’école pour les lauréats du concours hebdomadaire du meilleur lecteur — à télécharger avec les boutons ci-dessous.", "de": "Eine von der Schule anerkannte Urkunde für die Gewinner des wöchentlichen Wettbewerbs „Bester Leser“ — über die Schaltflächen unten herunterladbar.", "es": "Certificado de reconocimiento aprobado por la escuela para los ganadores del concurso semanal del mejor lector — descárgalo con los botones de abajo."},
    "ccert_cap": {"ar": "شهادة تقدير — المسابقة الأسبوعية لأحسن قارئ، فرع المعلمين (الأسبوع 19/12 – 25/12)", "en": "Certificate of appreciation — weekly best-reader contest, teachers branch (week 19/12 – 25/12)", "fr": "Certificat de reconnaissance — concours hebdomadaire du meilleur lecteur, catégorie enseignants (semaine 19/12 – 25/12)", "de": "Urkunde — wöchentlicher Wettbewerb „Bester Leser“, Lehrerzweig (Woche 19/12 – 25/12)", "es": "Certificado de reconocimiento — concurso semanal del mejor lector, rama de docentes (semana 19/12 – 25/12)"},
    "ccert_jpg": {"ar": "تحميل الشهادة (JPG)", "en": "Download the certificate (JPG)", "fr": "Télécharger le certificat (JPG)", "de": "Urkunde herunterladen (JPG)", "es": "Descargar el certificado (JPG)"},
    "ccert_pdf": {"ar": "تحميل الشهادة (PDF)", "en": "Download the certificate (PDF)", "fr": "Télécharger le certificat (PDF)", "de": "Urkunde herunterladen (PDF)", "es": "Descargar el certificado (PDF)"}
  };
  Object.keys(X24).forEach(function (k) { ['ar','en','fr','de','es'].forEach(function (l) { if (!D[l]) D[l] = {}; if (X24[k][l]) D[l][k] = X24[k][l]; }); TXT[X24[k].ar] = k; });
  /* X25: librarian certificates tab */
  var X25 = {
    "cert_tab": {"ar": "اعرض شهاداتي الست", "en": "Show my six certificates", "fr": "Afficher mes six certificats", "de": "Meine sechs Urkunden anzeigen", "es": "Ver mis seis certificados"}
  };
  Object.keys(X25).forEach(function (k) { ['ar','en','fr','de','es'].forEach(function (l) { if (!D[l]) D[l] = {}; if (X25[k][l]) D[l][k] = X25[k][l]; }); TXT[X25[k].ar] = k; });
  /* X26: music toggle button */
  var X26 = {
    "music_on": {"ar": "تشغيل الموسيقى", "en": "Play music", "fr": "Activer la musique", "de": "Musik einschalten", "es": "Activar la música"},
    "music_off": {"ar": "إيقاف الموسيقى", "en": "Stop music", "fr": "Couper la musique", "de": "Musik ausschalten", "es": "Detener la música"}
  };
  Object.keys(X26).forEach(function (k) { ['ar','en','fr','de','es'].forEach(function (l) { if (!D[l]) D[l] = {}; if (X26[k][l]) D[l][k] = X26[k][l]; }); TXT[X26[k].ar] = k; });
  window.molsI18n = { apply: apply, dict: D, txt: TXT, langs: LANGS };
})();

/* floating assistant button: one shared component, injected from this file */
(function(){try{if(window.__molsFabLoad)return;window.__molsFabLoad=1;var cs=document.currentScript;var src=cs&&cs.src?cs.src:'';var s=document.createElement('script');s.src=(src?src.replace(/[^/]+$/,'assistant-fab.js'):'assets/assistant-fab.js')+'?v=11';(document.head||document.documentElement).appendChild(s);}catch(e){}})();

/* ===== MOLS 27 Dec 2026: تبويب «إنتاج المكتبة» في قائمة كل الصفحات + تثبيت أسماء اللغات ===== */
(function () {
  "use strict";
  var NAMES = { ar: 'العربية', en: 'English', fr: 'Français', de: 'Deutsch', es: 'Español' };
  var TAB = {
    ar: 'إنتاج المكتبة', en: 'Library Productions', fr: 'Productions de la bibliothèque',
    de: 'Produktionen der Bibliothek', es: 'Producciones de la biblioteca'
  };
  var CSS = '.hdr-c__navprod>a{display:flex;align-items:center;gap:7px;background:linear-gradient(90deg,rgba(243,215,127,.22),rgba(243,215,127,.06));color:var(--hdr-gold-soft,#f3d77f);font-weight:800;box-shadow:inset 0 0 0 1px rgba(243,215,127,.35)}'
    + '.hdr-c__navprod>a:hover{background:linear-gradient(90deg,rgba(243,215,127,.34),rgba(243,215,127,.12))}'
    + '.hdr-c__navprod>a[aria-current]{box-shadow:inset 0 -3px 0 var(--hdr-gold,#d9a52c),inset 0 0 0 1px rgba(243,215,127,.45)}'
    + '.hdr-c__navprod svg{width:17px;height:17px;flex:0 0 auto}'
    + '@media(min-width:900px){.hdr-c__navprod{margin-inline-end:6px}}';
  function curLang() {
    var l = 'ar';
    try { l = sessionStorage.getItem('mols.lang') || document.documentElement.lang || 'ar'; } catch (e) {}
    l = String(l || 'ar').slice(0, 2);
    return TAB[l] ? l : 'ar';
  }
  /* أسماء اللغات لا تُترجم: نخليها في خاصية label ونفرّغ النص حتى لا يلمسها مترجم الصفحة */
  function fixNames() {
    var sel = document.getElementById('mols-lang');
    if (!sel || !sel.options) return;
    for (var i = 0; i < sel.options.length; i++) {
      var o = sel.options[i];
      if (!o || !NAMES[o.value]) continue;
      if (o.getAttribute('label') !== NAMES[o.value]) o.setAttribute('label', NAMES[o.value]);
      if (o.textContent !== '') o.textContent = '';
    }
  }
  function prodHref() {
    var p = location.pathname, i = p.indexOf('/mols/');
    var rest = i >= 0 ? p.slice(i + 6) : '';
    var n = (rest.match(/\//g) || []).length;
    var pre = ''; for (var k = 0; k < n; k++) pre += '../';
    return pre + 'production.html';
  }
  function addTab() {
    var nav = document.querySelector('.hdr-c__nav');
    if (!nav || nav.querySelector('.hdr-c__navprod')) return;
    var ul = nav.querySelector('ul');
    if (!ul) return;
    var li = document.createElement('li');
    li.className = 'hdr-c__navprod';
    var a = document.createElement('a');
    a.href = prodHref();
    a.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M10 8.4l6 3.6-6 3.6z" fill="currentColor" stroke="none"/></svg><span></span>';
    a.querySelector('span').textContent = TAB[curLang()] || TAB.ar;
    if (/production\.html$/.test(location.pathname)) a.setAttribute('aria-current', 'page');
    li.appendChild(a);
    ul.insertBefore(li, ul.firstChild);
    if (!document.getElementById('prodtab-css')) {
      var st = document.createElement('style');
      st.id = 'prodtab-css'; st.textContent = CSS;
      (document.head || document.documentElement).appendChild(st);
    }
  }
  function labelTab() {
    var s = document.querySelector('.hdr-c__navprod span');
    if (s) s.textContent = TAB[curLang()] || TAB.ar;
  }
  function all() { addTab(); fixNames(); labelTab(); }
  function boot() {
    all();
    setTimeout(all, 400);
    setTimeout(all, 1500);
    var sel = document.getElementById('mols-lang');
    if (sel && window.MutationObserver) {
      try {
        new MutationObserver(function () { fixNames(); })
          .observe(sel, { childList: true });
      } catch (e) {}
    }
  }
  document.addEventListener('mols:lang', function () { setTimeout(all, 0); setTimeout(all, 300); });
  document.addEventListener('change', function (e) {
    if (e && e.target && e.target.id === 'mols-lang') { setTimeout(fixNames, 0); setTimeout(fixNames, 300); }
  }, true);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
