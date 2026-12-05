/* MOLS i18n: header, navigation and home basics.
   Arabic is the default and the source of truth. Other languages are UI-only:
   page content stays Arabic until it is translated section by section. */
(function () {
  var LANGS = [['ar', 'العربية'], ['en', 'English'], ['fr', 'Français'], ['de', 'Deutsch'], ['es', 'Español']];
  var D = {
    ar: {
      gov1:'محافظة بورسعيد', gov2:'إدارة شمال التعليمية', by:'إعداد وتطوير محمد حامد', school_name:'مكتبة مدرسة مكة المكرمة الرسمية للغات',
      nav_home: 'الرئيسية', nav_catalog: 'الفهرس', nav_ai: 'المساعد الذكي', nav_reserve: 'حجز كتاب',
      nav_honor: 'لوحة الشرف', nav_kids: 'ركن الأطفال', nav_inclusion: 'الدمج وأصحاب الهمم',
      nav_curriculum: 'منهج المكتبة', nav_about_school: 'عن المدرسة', nav_certs: 'الشهادات',
      nav_about_site: 'عن الموقع', tagline: 'بوابتك إلى المعرفة والإبداع',
      hero_l1: 'مكتبتك ..', hero_l2: 'عالم من المعرفة والإبداع', hero_l3: 'اقرأ .. تعلم .. اكتشف',
      search_ph: 'ابحث عن كتاب أو مؤلف أو موضوع ...', lang: 'اللغة'
    },
    en: {
      gov1:'Port Said Governorate', gov2:'North Education Administration', by:'Built and maintained by Mohamed Hamed', school_name:'Makkah Official Language School Library',
      nav_home: 'Home', nav_catalog: 'Catalog', nav_ai: 'AI Assistant', nav_reserve: 'Reserve a book',
      nav_honor: 'Honor Board', nav_kids: 'Kids Corner', nav_inclusion: 'Inclusion',
      nav_curriculum: 'Library Curriculum', nav_about_school: 'About the school', nav_certs: 'Certificates',
      nav_about_site: 'About this site', tagline: 'Your gateway to knowledge and creativity',
      hero_l1: 'Your library ..', hero_l2: 'A world of knowledge and creativity', hero_l3: 'Read .. Learn .. Discover',
      search_ph: 'Search for a book, an author or a topic ...', lang: 'Language'
    },
    fr: {
      gov1:'Gouvernorat de Port-Saïd', gov2:'Administration de l\'éducation du Nord', by:'Conçu et maintenu par Mohamed Hamed', school_name:'Bibliothèque de l\'école officielle de langues de La Mecque',
      nav_home: 'Accueil', nav_catalog: 'Catalogue', nav_ai: 'Assistant IA', nav_reserve: 'Réserver un livre',
      nav_honor: "Tableau d'honneur", nav_kids: 'Espace enfants', nav_inclusion: 'Inclusion',
      nav_curriculum: 'Programme de la bibliothèque', nav_about_school: "À propos de l'école", nav_certs: 'Certificats',
      nav_about_site: 'À propos du site', tagline: 'Votre passerelle vers le savoir et la créativité',
      hero_l1: 'Votre bibliothèque ..', hero_l2: 'Un monde de savoir et de créativité', hero_l3: 'Lire .. Apprendre .. Découvrir',
      search_ph: 'Rechercher un livre, un auteur ou un thème ...', lang: 'Langue'
    },
    de: {
      gov1:'Gouvernement Port Said', gov2:'Bildungsverwaltung Nord', by:'Erstellt und gepflegt von Mohamed Hamed', school_name:'Bibliothek der Offiziellen Sprachschule Mekka',
      nav_home: 'Startseite', nav_catalog: 'Katalog', nav_ai: 'KI-Assistent', nav_reserve: 'Buch reservieren',
      nav_honor: 'Ehrentafel', nav_kids: 'Kinderbereich', nav_inclusion: 'Inklusion',
      nav_curriculum: 'Bibliothekscurriculum', nav_about_school: 'Über die Schule', nav_certs: 'Zertifikate',
      nav_about_site: 'Über diese Website', tagline: 'Ihr Tor zu Wissen und Kreativität',
      hero_l1: 'Ihre Bibliothek ..', hero_l2: 'Eine Welt des Wissens und der Kreativität', hero_l3: 'Lesen .. Lernen .. Entdecken',
      search_ph: 'Buch, Autor oder Thema suchen ...', lang: 'Sprache'
    },
    es: {
      gov1:'Gobernación de Port Said', gov2:'Administración de Educación del Norte', by:'Creado y mantenido por Mohamed Hamed', school_name:'Biblioteca de la Escuela Oficial de Idiomas de La Meca',
      nav_home: 'Inicio', nav_catalog: 'Catálogo', nav_ai: 'Asistente IA', nav_reserve: 'Reservar un libro',
      nav_honor: 'Cuadro de honor', nav_kids: 'Rincón infantil', nav_inclusion: 'Inclusión',
      nav_curriculum: 'Plan de la biblioteca', nav_about_school: 'Sobre la escuela', nav_certs: 'Certificados',
      nav_about_site: 'Sobre este sitio', tagline: 'Tu puerta al conocimiento y la creatividad',
      hero_l1: 'Tu biblioteca ..', hero_l2: 'Un mundo de conocimiento y creatividad', hero_l3: 'Leer .. Aprender .. Descubrir',
      search_ph: 'Busca un libro, un autor o un tema ...', lang: 'Idioma'
    }
  };
  var NAV = {
    'index.html': 'nav_home', 'index.html#catalog': 'nav_catalog', 'index.html#ai': 'nav_ai',
    'index.html#reserve': 'nav_reserve', 'index.html#honor': 'nav_honor', 'kids.html': 'nav_kids',
    'inclusion/inclusion.html': 'nav_inclusion', 'curriculum/index.html': 'nav_curriculum',
    'index.html#about': 'nav_about_school', 'index.html#certs': 'nav_certs', 'about.html': 'nav_about_site'
  };

  function get() { try { return localStorage.getItem('mols.lang') || 'ar'; } catch (e) { return 'ar'; } }
  function set(v) { try { localStorage.setItem('mols.lang', v); } catch (e) {} }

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
    var sel = document.getElementById('mols-lang');
    if (sel) { sel.value = lang; sel.setAttribute('aria-label', d.lang || 'Language'); }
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

  function boot() { build(); apply(get()); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  window.molsI18n = { apply: apply, dict: D, langs: LANGS };
})();
