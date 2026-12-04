/* Al-Amin settings. TEMPORARY values taken from the existing Al-Amin site data; the owner confirms before publishing.
   This is the ONLY place a school name, administration, governorate or contact lives. */
window.SCHOOL_CONFIG = {
  id: 'alamin',
  storagePrefix: 'alamin',
  repo: 'selim306306/alamin',
  workerSite: 'alamin',
  school: {
    name: 'مدرسة الأمين الابتدائية',
    shortName: 'ALAMIN',
    governorate: 'بورسعيد',
    administration: 'إدارة شمال التعليمية',
    principal: 'الأستاذ محمد كمالي',
    deputies: [],
    libraryDays: 'الأحد والثلاثاء والأربعاء'
  },
  librarian: { name: 'محمد حامد', title: 'أخصائي مكتبات', whatsapp: '201558104222' },
  features: { contest: false, certs: true },   // contest: the weekly reading contest (section, sticker, notes) is per-school
  holdWorkingDays: 3,                 // default auto-cancel of a reservation, in working days (owner changes it in the admin page)
  classes: ['KG1', 'KG2', 'الأول الابتدائي', 'الثاني الابتدائي', 'الثالث الابتدائي', 'الرابع الابتدائي', 'الخامس الابتدائي', 'السادس الابتدائي'],   // grades offered in the reservation form (edit here only)
  sections: ['1', '2'],               // section names inside every grade (change to أ/ب here if wanted)
  firebase: { apiKey: 'AIzaSyDTReYhrXtQSUS_AyWN67OINhGp4oqEC3g', authDomain: 'mols-alamin.firebaseapp.com', projectId: 'mols-alamin', appId: '1:282589221685:web:c4730fdd0aaea6707ab27c' },   // public web config (not secret; security = Firestore rules)
  support: { phone: '201558104222' },
  assets: {
    logo: 'site/logo.webp',
    librarian: 'site/librarian.webp',
    favicon: 'site/favicon.ico',
    favicon32: 'site/favicon-32.png',
    appleTouch: 'site/apple-touch-icon.png'
  }
};
