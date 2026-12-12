/* Small chrome translator for pages that keep their own header (worksheets, coloring).
   It translates only the marked buttons and hints; it never changes the page direction
   and never touches the worksheet or coloring content itself. */
(function () {
  var L = {
    ws_hint: {
      ar: 'الطباعة: مقاس A4 • اجعل «الهوامش» افتراضي وألغِ «الرأس والتذييل»',
      en: 'Printing: A4 size • keep margins on default and turn off headers and footers',
      fr: 'Impression : format A4 • laissez les marges par défaut et désactivez en-têtes et pieds de page',
      de: 'Drucken: Format A4 • Ränder auf Standard lassen, Kopf- und Fußzeilen ausschalten',
      es: 'Impresión: tamaño A4 • deja los márgenes por defecto y desactiva encabezados y pies'
    },
    ws_print: { ar: 'اطبع', en: 'Print', fr: 'Imprimer', de: 'Drucken', es: 'Imprimir' },
    ws_pdf: { ar: 'تحميل PDF', en: 'Download PDF', fr: 'Télécharger le PDF', de: 'PDF herunterladen', es: 'Descargar PDF' },
    ws_back_kids: { ar: 'ركن الأطفال', en: 'Kids corner', fr: 'Espace enfants', de: 'Kinderbereich', es: 'Rincón de los niños' },
    col_orig: { ar: 'الأصل', en: 'Original', fr: 'Original', de: 'Original', es: 'Original' },
    col_cmp: { ar: 'قارن', en: 'Compare', fr: 'Comparer', de: 'Vergleichen', es: 'Comparar' },
    col_bravo_p: { ar: 'لوّنت كل الأجزاء. قارن شغلك بالأصل أو احفظه.', en: 'You coloured every part. Compare your work with the original or save it.', fr: "Tu as colorié toutes les parties. Compare ton travail avec l'original ou enregistre-le.", de: 'Du hast alle Teile ausgemalt. Vergleiche deine Arbeit mit dem Original oder speichere sie.', es: 'Has coloreado todas las partes. Compara tu trabajo con el original o guárdalo.' },
    ws_all: { ar: 'كل أوراق العمل', en: 'All worksheets', fr: 'Toutes les fiches', de: 'Alle Arbeitsblätter', es: 'Todas las hojas' },
    col_region: { ar: 'منطقة', en: 'Region', fr: 'Zone', de: 'Bereich', es: 'Zona' },
    col_brush: { ar: 'فرشاة', en: 'Brush', fr: 'Pinceau', de: 'Pinsel', es: 'Pincel' },
    col_sizes: { ar: 'حجم الفرشاة', en: 'Brush size', fr: 'Taille du pinceau', de: 'Pinselgröße', es: 'Tamaño del pincel' },
    col_undo: { ar: 'تراجع', en: 'Undo', fr: 'Annuler', de: 'Rückgängig', es: 'Deshacer' },
    col_clear: { ar: 'مسح', en: 'Clear', fr: 'Effacer', de: 'Löschen', es: 'Borrar' },
    col_save_btn: { ar: 'حفظ', en: 'Save', fr: 'Enregistrer', de: 'Speichern', es: 'Guardar' },
    col_bravo_aria: { ar: 'برافو', en: 'Bravo', fr: 'Bravo', de: 'Bravo', es: 'Bravo' },
    col_bravo_title: { ar: 'برافو! خلّصت التلوين', en: 'Bravo! You finished colouring', fr: 'Bravo ! Tu as fini de colorier', de: 'Bravo! Du hast fertig ausgemalt', es: '¡Bravo! Has terminado de colorear' },
    col_save: { ar: 'حفظ الصورة', en: 'Save the picture', fr: "Enregistrer l'image", de: 'Bild speichern', es: 'Guardar la imagen' },
    col_continue: { ar: 'كمّل تلوين', en: 'Keep colouring', fr: 'Continuer à colorier', de: 'Weiter ausmalen', es: 'Seguir coloreando' },
    col_colors: { ar: 'الألوان', en: 'Colours', fr: 'Couleurs', de: 'Farben', es: 'Colores' },
    col_n1: { ar: 'لون 1', en: 'Colour 1', fr: 'Couleur 1', de: 'Farbe 1', es: 'Color 1' },
    col_n2: { ar: 'لون 2', en: 'Colour 2', fr: 'Couleur 2', de: 'Farbe 2', es: 'Color 2' },
    col_n3: { ar: 'لون 3', en: 'Colour 3', fr: 'Couleur 3', de: 'Farbe 3', es: 'Color 3' },
    col_n4: { ar: 'لون 4', en: 'Colour 4', fr: 'Couleur 4', de: 'Farbe 4', es: 'Color 4' },
    col_n5: { ar: 'لون 5', en: 'Colour 5', fr: 'Couleur 5', de: 'Farbe 5', es: 'Color 5' },
    col_n6: { ar: 'لون 6', en: 'Colour 6', fr: 'Couleur 6', de: 'Farbe 6', es: 'Color 6' },
    ws_name: { ar: 'الاسم:', en: 'Name:', fr: 'Nom :', de: 'Name:', es: 'Nombre:' },
    ws_class: { ar: 'الصف:', en: 'Class:', fr: 'Classe :', de: 'Klasse:', es: 'Clase:' },
    ws_date: { ar: 'التاريخ:', en: 'Date:', fr: 'Date :', de: 'Datum:', es: 'Fecha:' },
    ws_foot: { ar: 'اطبع الورقة على A4 • ورقة عمل مجانية للأطفال', en: 'Print on A4 • a free worksheet for children', fr: 'À imprimer en A4 • une fiche gratuite pour enfants', de: 'Auf A4 drucken • ein kostenloses Arbeitsblatt für Kinder', es: 'Imprimir en A4 • una ficha gratuita para niños' },
    col_star_rule: { ar: 'نجمة عند تلوين ثلث الأجزاء، نجمتان عند ثلثيها، وثلاث نجوم عند تلوينها كلها.', en: 'One star when a third is coloured, two stars at two thirds, three stars when it is fully coloured.', fr: 'Une étoile au tiers colorié, deux étoiles aux deux tiers, trois étoiles une fois tout colorié.', de: 'Ein Stern bei einem Drittel ausgemalt, zwei Sterne bei zwei Dritteln, drei Sterne, wenn alles ausgemalt ist.', es: 'Una estrella al colorear un tercio, dos estrellas a los dos tercios y tres estrellas al colorearlo entero.' },
    col_back: { ar: 'رجوع إلى المراحل', en: 'Back to stages', fr: 'Retour aux étapes', de: 'Zurück zu den Stufen', es: 'Volver a las etapas' }
  };
  function lang() { try { return sessionStorage.getItem('mols.lang') || 'ar'; } catch (e) { return 'ar'; } }
  function run() {
    var l = lang();
    var nodes = document.querySelectorAll('[data-ui]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i], k = el.getAttribute('data-ui'), v = L[k] && L[k][l];
      if (!v) continue;
      if (el.hasAttribute('data-ui-aria')) el.setAttribute('aria-label', v);
      else if (el.children.length) {
        for (var c = 0; c < el.childNodes.length; c++) {
          var nd = el.childNodes[c];
          if (nd.nodeType === 3 && nd.nodeValue.trim()) { if (nd.nodeValue.trim() !== v) nd.nodeValue = ' ' + v; break; }
        }
      } else if (el.textContent !== v) el.textContent = v;
      el.setAttribute('dir', l === 'ar' ? 'rtl' : 'ltr');
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
  window.addEventListener('load', run);
  setTimeout(run, 500);
  window.molsPageUi = { run: run, dict: L };
})();

/* floating assistant button: one shared component, injected from this file */
(function(){try{if(window.__molsFabLoad)return;window.__molsFabLoad=1;var cs=document.currentScript;var src=cs&&cs.src?cs.src:'';var s=document.createElement('script');s.src=(src?src.replace(/[^/]+$/,'assistant-fab.js'):'assets/assistant-fab.js')+'?v=10';(document.head||document.documentElement).appendChild(s);}catch(e){}})();
