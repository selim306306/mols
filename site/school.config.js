/* Per-school settings. This is the ONLY place a school name, administration, governorate or
   contact lives. Shared code reads window.SCHOOL_CONFIG; nothing school-specific is written in pages or scripts. */
window.SCHOOL_CONFIG = {
  id: 'mols',                       // site id sent to the shared worker ('mols' sends no site field, as before)
  storagePrefix: 'mols',            // browser storage prefix (keep stable per site, admin devices rely on it)
  repo: 'selim306306/mols',         // GitHub repo the admin page publishes data to
  workerSite: '',                   // '' for the first site; other sites send their id
  school: {
    name: 'مدرسة مكة المكرمة الرسمية للغات',
    shortName: 'MOLS',
    governorate: 'بورسعيد',
    administration: 'إدارة شمال التعليمية',
    principal: 'أ. أحمد حسين',
    deputies: [
      { role: 'وكيل المرحلة الابتدائية', name: 'أ. نسمة عبد الرحمن' },
      { role: 'وكيل المدرسة', name: 'أ. سالي إبراهيم' }
    ],
    libraryDays: 'الاثنين والخميس'
  },
  librarian: { name: 'محمد حامد', title: 'أخصائي مكتبات', whatsapp: '201558104222' },
  features: { contest: true, certs: true },   // contest: the weekly reading contest (section, sticker, notes) is per-school
  holdWorkingDays: 3,                 // default auto-cancel of a reservation, in working days (owner changes it in the admin page)
  classes: ['KG1', 'KG2', 'الأول الابتدائي', 'الثاني الابتدائي', 'الثالث الابتدائي', 'الرابع الابتدائي', 'الخامس الابتدائي', 'السادس الابتدائي', 'الأول الإعدادي', 'الثاني الإعدادي', 'الثالث الإعدادي', 'الأول الثانوي', 'الثاني الثانوي', 'الثالث الثانوي'],   // grades offered in the reservation form (edit here only)
  contestClasses: ['KG1', 'KG2', 'الدمج', 'الأول الابتدائي', 'الثاني الابتدائي', 'الثالث الابتدائي', 'الرابع الابتدائي', 'الخامس الابتدائي', 'السادس الابتدائي', 'الأول الإعدادي', 'الثاني الإعدادي', 'الثالث الإعدادي', 'الأول الثانوي', 'الثاني الثانوي', 'الثالث الثانوي'],   // grades offered in the weekly contest: every grade from KG1 to grade 12 plus inclusion (edit here only)
  sections: ['1', '2'],               // section names inside every grade (change to أ/ب here if wanted)
  firebase: { apiKey: 'AIzaSyB8W0IGVLHL0DYbqwgbMgp-oIBOxaZ8lyU', authDomain: 'mols-makkah.firebaseapp.com', projectId: 'mols-makkah', appId: '1:394691850299:web:e254dfc8f942b68d6d6c1e' },   // public web config (not secret; security = Firestore rules)
  support: { phone: '201558104222' },
  assets: {
    logo: 'site/logo.webp',
    librarian: 'site/librarian.webp',
    favicon: 'site/favicon.ico',
    favicon32: 'site/favicon-32.png',
    appleTouch: 'site/apple-touch-icon.png'
  }
};
