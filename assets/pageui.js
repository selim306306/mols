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
      else if (el.textContent !== v) el.textContent = v;
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
  window.molsPageUi = { run: run, dict: L };
})();
