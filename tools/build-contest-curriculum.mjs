// بناء بنوك المسابقة من أسئلة المنهج الجاهزة داخل curriculum/assets/data/*.js
// كل سؤال يأتي من درس في منهج الصف نفسه، ومعه مصدره الرسمي المسجل في ملف المنهج.
import fs from 'fs';
import crypto from 'crypto';

const GRADES = ['kg1','kg2','p1','p2','p3','p4','p5','p6','e1','e2','s1','s2','s3'];
const WAVE1 = ['kg1','kg2','p1','p2','p3'];
const ADAPT = /مسلسل|فيلم|أفلام|مسرح|مسرحية|تمثيل|ممثل|ممثلة|إذاع|سينما|تلفزيون|دراما|شاشة/;
const BIO = /(اسم|من هو|من هي) (ال)?(كاتب|مؤلف)|سنة (النشر|الميلاد|الوفاة)|عدد (الأجزاء|الطبعات|الصفحات)|طبعة|جائزة|ولد|توفي/;
const NUM = /[0-9\u0660-\u0669]|سنة|عام|تاريخ|قرن|كم /;

// أسئلة مستبعدة بعد المراجعة الثانية: تكرار، أو سؤال غير مأخوذ من نص الدرس، أو سؤال فيه عدد في صف صغير
const DROP = new Set([
  'من يعمل في المكتبة ويساعدنا؟',
  'أي مكان له نفس الآداب؟',
  'نرمي القصة بعد القراءة.',
  'كم جزءًا نثني الورقة عادة لعمل مطوية؟',
  'من الذي يساعدك في المكتبة إذا لم تجد كتابًا؟',
  'أي المواد يُقرأ من أوله إلى آخره؟',
  'كتب الطهي توجد ضمن قسم الفنون.',
  'صفحة العنوان تحمل بيانات المؤلف والناشر وتاريخ النشر.',
  'عدد أقسام ديوي الرئيسة:',
  'من ابتكر نظام التصنيف العشري؟',
  'المكتبة المفتوحة لجميع فئات المجتمع:',
  'المكتبة التي تحفظ كل ما يُنشر داخل البلد:',
  'كتاب «المورد» مثال على:',
]);
// تصحيحات بعد المراجعة: خيارات سخيفة تُستبدل، وخطأ إملائي
const FIX = {
  'ماذا نفعل لو أردنا قصة؟': { o: ['نسأل أخصائي المكتبة', 'نأخذها ونجري', 'نتركها على الأرض', 'ننتظر بلا كلام'], a: 0 },
  'من يختار القصة؟': { o: ['أنا بنفسي', 'لا أحد', 'الحارس', 'التلاميذ الكبار'], a: 0 },
  'كيف نمثل الحكاية؟': { o: ['نقسم الأدوار بيننا', 'نقرأها بصمت', 'نقرأها بصوت واحد', 'نخرج من المكتبة'], a: 0 },
  'ما فائدة ترقيم الصفحات؟': { o: ['للعودة إلى المكان نفسه', 'لتغيير القصة', 'للتزيين', 'لا فائدة'], a: 0 },
  'بل الأصابع عند تقليب الصفحات:': { q: 'بلّ الأصابع بالريق عند تقليب الصفحات:', o: ['يتلف الكتاب', 'يحافظ عليه', 'لا يؤثر أبدًا', 'يزيد جماله'], a: 0 },
};

const seedOf = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const mulberry = (seed) => { let t = seed >>> 0; return () => { t = (t + 0x6D2B79F5) >>> 0; let x = Math.imul(t ^ (t >>> 15), 1 | t); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; };
const shuffle = (arr, seed) => {
  const a = arr.slice(); const rnd = mulberry(seed || 1);
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};

// بنوك مواد إضافية مبنية من كتب الوزارة الرسمية (كل سؤال مؤكد من صفحة الكتاب نفسه)
const EXTRA = (() => { try { return JSON.parse(fs.readFileSync('data/contest-subjects.json', 'utf8')).grades || {}; } catch (e) { return {}; } })();

const out = { builtAt: new Date().toISOString().slice(0, 10), source: 'أسئلة مناهج وزارة التربية والتعليم المصرية كما هي في ملفات المنهج بالموقع', grades: {} };
for (const g of GRADES) {
  const p = `curriculum/assets/data/${g}.js`;
  if (!fs.existsSync(p)) continue;
  const w = { CV_GRADES: [] };
  try { new Function('window', fs.readFileSync(p, 'utf8'))(w); } catch (e) { continue; }
  const G = w.CV_GRADES[0]; if (!G) continue;
  const young = /^(kg|p1|p2|p3)$/.test(g);
  const seen = new Set(); const qs = [];
  (G.units || []).forEach((u) => (u.lessons || []).forEach((l) => (l.quiz || []).forEach((q) => {
    let text = String(q.q || '').trim(); if (!text) return;
    if (DROP.has(text)) return;
    const fx = FIX[text];
    let opts, ans;
    if (fx) { text = fx.q || text; opts = fx.o.slice(); ans = fx.a; }
    else if (q.type === 'tf' || q.answer === 'صح' || q.answer === 'خطأ' || typeof q.answer === 'boolean') {
      opts = ['صح', 'خطأ']; ans = (q.answer === true || q.answer === 'صح') ? 0 : 1;
    } else {
      opts = (q.options || []).map((x) => String(x).trim()).filter(Boolean);
      if (opts.length < 3) return;
      ans = opts.indexOf(String(q.answer).trim());
      if (ans < 0) return;
    }
    if (ADAPT.test(text)) return;
    if (BIO.test(text)) return;
    if (young && NUM.test(text)) return;
    const key = text.replace(/\s+/g, ' ');
    if (seen.has(key)) return; seen.add(key);
    const id = crypto.createHash('sha1').update(key).digest('hex').slice(0, 10);
    qs.push({ id, q: text, opts, ans });
  })));
  // توزيع مكان الإجابة الصحيحة بالتساوي على الخيارات حتى لا تكون دائمًا في الأول أو الأخير
  const used = { 0: 0, 1: 0, 2: 0, 3: 0 };
  const placed = qs.map((q, i) => {
    const k = q.opts.length;
    const rnd = mulberry(seedOf(q.id) + i * 7919);
    let cands = [], min = Infinity;
    for (let p = 0; p < k; p++) { if (used[p] < min) { min = used[p]; cands = [p]; } else if (used[p] === min) cands.push(p); }
    const p = cands[Math.floor(rnd() * cands.length)];
    used[p]++;
    const rest = q.opts.filter((_, j) => j !== q.ans);
    const ord = shuffle(rest, seedOf(q.id));
    ord.splice(p, 0, q.opts[q.ans]);
    return { id: q.id, q: q.q, o: ord, a: p };
  });
  if (placed.length >= 4) {
    const lib = { id: 'lib', name: 'المكتبات ومهارات البحث', src: String(G.source || '').trim(), qs: placed };
    const extra = EXTRA[g] || [];
    out.grades[g] = { name: G.name || g, cls: G.cls || '', src: lib.src, n: placed.length, qs: placed, subjects: [lib].concat(extra) };
  }
}
// صفوف لها بنوك مواد رسمية بس مفيش لها بنك مكتبات (زي الثالث الإعدادي) — تتنشر ببنوك موادها
const NAMES = { e3: 'الصف الثالث الإعدادي', s2: 'الصف الثاني الثانوي', s3: 'الصف الثالث الثانوي' };
for (const k of Object.keys(EXTRA)) {
  if (out.grades[k]) continue;
  const ex = EXTRA[k] || []; if (!ex.length) continue;
  out.grades[k] = { name: NAMES[k] || k, cls: '', src: ex[0].src || '', n: 0, qs: [], subjects: ex.slice() };
}
// بنك فرع الدمج: أسئلة عربية مبسّطة بمستويات (ابتدائي/إعدادي/ثانوي) يكتبها أمين المكتبة في data/contest-inclusion.json
const INCL = (() => { try { return JSON.parse(fs.readFileSync('data/contest-inclusion.json', 'utf8')).grades || {}; } catch (e) { return {}; } })();
for (const k of Object.keys(INCL)) out.grades[k] = INCL[k];
// لا مسافة قبل علامة ترقيم: كانت تظهر «______ .» في أسئلة إنجليزي
const norm = (o) => Array.isArray(o) ? o.map(norm) : (o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, norm(v)])) : (typeof o === 'string' ? o.replace(/\s+([.?!؟:،»])/g, '$1') : o));
// الفرنسية وحدها: مسافة داخل « » وقبل ? ! : ; — بتتطبق بعد norm لأنه بيشيل المسافة قبل علامات الترقيم.
// البنوك الإنجليزية/العربية/الرياضية مالهاش علاقة، عشان كده الفحص على اسم البنك أو معرّفه.
const frPunct = (t) => String(t).replace(/\s+/g, ' ').replace(/«\s*/g, '« ').replace(/\s*»/g, ' »')
  .replace(/([^\s])\s*([?!])/g, '$1 $2').replace(/([^\s\d])\s*:/g, '$1 :').replace(/([^\s\d])\s*;/g, '$1 ;').trim();
const isFrBank = (b) => /french|fran[cç]/i.test(String((b && b.name) || '') + ' ' + String((b && b.id) || ''));
const frPunctBanks = (o) => {
  for (const g of Object.keys(o.grades || {})) for (const b of (o.grades[g].subjects || [])) {
    if (!isFrBank(b)) continue;
    (b.qs || []).forEach((q) => { if (q.q) q.q = frPunct(q.q); if (Array.isArray(q.o)) q.o = q.o.map(frPunct); });
  }
  return o;
};
// المنشور للطلاب: الموجة الأولى المراجعة فقط. الباقي يُحفظ كمسودة تُراجع قبل النشر.
const PUBLISH = ['kg1','kg2','p1','p2','p3','p4','p5','p6','e1','e2','e3','s1','s2','s3','inc'];
const pub = { ...out, grades: {} };
for (const k of PUBLISH) if (out.grades[k]) pub.grades[k] = out.grades[k];
const published = frPunctBanks(norm(pub));

// نفس تنسيق الملف المنشور بالضبط: مسافة واحدة للبادئة، سطر لكل قيمة، وسطر جديد في الآخر.
// (المنشور مكتوب بالشكل ده، ولو كتبناه مضغوط الحجم ينزل لـ275KB والفرق يبان كأن أسئلة ضاعت.)
const json = (o) => JSON.stringify(o, null, 1) + '\n';

// حراسة قبل الكتابة: التوليد عمره ما يقلّل بنك أو أسئلة عن الملف الموجود.
// أي نقص معناه إن مصدر ناقص (ملف منهج أو بنك مش موجود، أو صف مش في data/contest-subjects.json
// أو data/contest-inclusion.json)، فالكتابة بتتوقف والملف المنشور يفضل زي ما هو. لو النقص مقصود: --force
const FILE = 'data/contest-curriculum.json';
const tally = (o) => {
  const t = { banks: 0, qs: 0, byGrade: {} };
  for (const [g, v] of Object.entries((o && o.grades) || {})) {
    const banks = {};
    let qs = (v.qs || []).length;
    for (const b of (v.subjects || [])) { banks[b.id] = (b.qs || []).length; qs += banks[b.id]; t.banks++; }
    t.qs += qs;
    t.byGrade[g] = { qs, banks };
  }
  return t;
};
const FORCE = process.argv.includes('--force');
const losses = [];
if (fs.existsSync(FILE)) {
  let old = null; try { old = JSON.parse(fs.readFileSync(FILE, 'utf8')); } catch (e) { old = null; }
  if (old) {
    const a = tally(old), b = tally(published);
    for (const [g, ga] of Object.entries(a.byGrade)) {
      const gb = b.byGrade[g];
      if (!gb) { losses.push(`${g}: الصف كله اتشال (${ga.qs} سؤال)`); continue; }
      for (const [id, n] of Object.entries(ga.banks)) {
        if (!(id in gb.banks)) losses.push(`${g}/${id}: البنك اتشال (${n} سؤال)`);
        else if (gb.banks[id] < n) losses.push(`${g}/${id}: ${n} → ${gb.banks[id]} سؤال`);
      }
      if (gb.qs < ga.qs) losses.push(`${g}: أسئلة الصف ${ga.qs} → ${gb.qs}`);
    }
    if (b.banks < a.banks) losses.push(`إجمالي البنوك ${a.banks} → ${b.banks}`);
    if (b.qs < a.qs) losses.push(`إجمالي الأسئلة ${a.qs} → ${b.qs}`);
  }
}
if (losses.length && !FORCE) {
  console.error('توقف التوليد: الناتج أقل من الملف المنشور، والملف ما اتغيرش.');
  for (const l of losses) console.error('  - ' + l);
  console.error('لو النقص مقصود شغّل: node tools/build-contest-curriculum.mjs --force');
  process.exit(1);
}

fs.writeFileSync(FILE, json(published));
const draft = { ...out, grades: {} };
for (const k of Object.keys(out.grades)) if (PUBLISH.indexOf(k) < 0) draft.grades[k] = out.grades[k];
fs.writeFileSync('data/contest-curriculum-draft.json', json(frPunctBanks(norm(draft))));
const t = tally(published);
const line = Object.keys(out.grades).map((k) => `${k}:${out.grades[k].n}`).join(' ');
console.log('wave1', WAVE1.map((k) => `${k}:${out.grades[k] ? out.grades[k].n : 0}`).join(' '));
console.log('all', line);
console.log('banks', t.banks, 'questions', t.qs, 'grades', Object.keys(t.byGrade).length);
console.log('bytes', fs.statSync(FILE).size);
