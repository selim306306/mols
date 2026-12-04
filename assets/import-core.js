/* ===== مستورد كتب الفهرس — قراءة CSV و Excel (xlsx) وتحويلها إلى كتب الموقع =====
   لا يستخدم أي مكتبة خارجية ولا أي طلب شبكة. يعمل في المتصفح وفي Node للاختبار. */
(function (root) {
  'use strict';

  var AR_DIGITS = { '٠':'0','١':'1','٢':'2','٣':'3','٤':'4','٥':'5','٦':'6','٧':'7','٨':'8','٩':'9',
                    '۰':'0','۱':'1','۲':'2','۳':'3','۴':'4','۵':'5','۶':'6','۷':'7','۸':'8','۹':'9' };

  function clean(v) {
    if (v == null) return '';
    var s = String(v);
    s = s.replace(/[\u200e\u200f\u202a-\u202e\ufeff]/g, '');      // محارف اتجاه / BOM
    s = s.replace(/[٠-٩۰-۹]/g, function (d) { return AR_DIGITS[d] || d; });
    s = s.replace(/\s+/g, ' ').trim();
    return s;
  }
  function key(s) {                                                 // مفتاح مقارنة للأعمدة
    return clean(s).toLowerCase()
      .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
      .replace(/[\s_\-.()\/\\:،,;]+/g, '');
  }

  /* ---------- أسماء الأعمدة المقبولة (عربي وإنجليزي) ---------- */
  var FIELDS = {
    title:     ['العنوان','عنوانالكتاب','اسمالكتاب','عنوان','الكتاب','booktitle','title','book','name'],
    author:    ['المؤلف','اسمالف','اسمالف المؤلف','المؤلفون','تاليف','مؤلف','author','authors','writer'],
    topic:     ['التصنيف','الموضوع','القسم','النوع','التخصص','topic','category','subject','section','class'],
    generalNo: ['الرقمالعام','رقمعام','الرقم','رقماليوميه','رقمالتسجيل','رقمالكتاب','generalno','accessionno','accession','number','no','code','id'],
    copies:    ['عددالنسخ','النسخ','الكميه','عدد','copies','copy','quantity','qty','count'],
    status:    ['الحاله','حالهالكتاب','حاله','status','state'],
    shelf:     ['الرف','الموقع','مكانالرف','shelf','location','place'],
    summary:   ['الملخص','نبذه','ملاحظات','الوصف','summary','description','notes','note']
  };
  var FIELD_ORDER = ['title','author','topic','generalNo','copies','status','shelf','summary'];

  function detectColumns(headerRow) {
    var map = {};                          // field -> index
    var unknown = [];
    headerRow.forEach(function (h, i) {
      var k = key(h);
      if (!k) return;
      for (var f in FIELDS) {
        if (map[f] != null) continue;
        if (FIELDS[f].indexOf(k) !== -1) { map[f] = i; return; }
      }
      unknown.push(clean(h));
    });
    return { map: map, unknown: unknown };
  }

  /* ---------- إيجاد صف العناوين (مش دايماً أول صف) ---------- */
  function headerScore(row) {
    var det = detectColumns(row || []);
    var n = 0;
    for (var f in det.map) n++;
    return n;
  }
  function detectHeaderRow(rows, maxScan) {
    var lim = Math.min(rows.length, maxScan || 12);
    var best = -1, bestScore = 0;
    for (var i = 0; i < lim; i++) {
      var s = headerScore(rows[i]);
      if (s > bestScore) { bestScore = s; best = i; }
    }
    if (bestScore >= 2) return best;
    for (var j = 0; j < rows.length; j++) {
      if ((rows[j] || []).some(function (c) { return clean(c) !== ''; })) return j;
    }
    return 0;
  }

  /* ---------- الحالة: توحيد القيم ---------- */
  var STATUS_ALIASES = [
    ['متاح', ['متاح','موجود','فاضى','فاضي','available','in','ok','سليم']],
    ['معار', ['معار','مستعار','معاره','borrowed','out','onloan']],
    ['تالف', ['تالف','ممزق','damaged','bad']],
    ['مفقود', ['مفقود','ضايع','ضائع','lost','missing']],
    ['محجوز', ['محجوز','reserved','hold']]
  ];
  function normStatus(v) {
    var k = key(v);
    if (!k) return 'متاح';
    for (var i = 0; i < STATUS_ALIASES.length; i++) {
      if (STATUS_ALIASES[i][1].some(function (a) { return key(a) === k; })) return STATUS_ALIASES[i][0];
    }
    return clean(v);                        // قيمة غير معروفة: نحفظها كما هي
  }

  /* ---------- تحويل الصفوف إلى كتب + تقرير ---------- */
  function buildBooks(rows, opts) {
    opts = opts || {};
    var startAt = opts.headerRow != null ? opts.headerRow : detectHeaderRow(rows);
    var header = rows[startAt] || [];
    var det = detectColumns(header);
    var map = det.map;

    var problems = [], books = [], seenNo = {}, seenTitle = {}, emptyRows = 0;
    var missing = FIELD_ORDER.filter(function (f) { return (f === 'title' || f === 'generalNo' || f === 'author' || f === 'topic') && map[f] == null; });

    for (var r = startAt + 1; r < rows.length; r++) {
      var row = rows[r] || [];
      var nonEmpty = row.some(function (c) { return clean(c) !== ''; });
      if (!nonEmpty) { emptyRows++; continue; }
      var lineNo = r + 1;                                   // رقم السطر كما يراه المستخدم

      function cell(f) { return map[f] == null ? '' : clean(row[map[f]]); }

      var title = cell('title');
      if (!title) { problems.push({ line: lineNo, why: 'بدون عنوان', row: row }); continue; }
      if (title.length > 200) { problems.push({ line: lineNo, why: 'العنوان أطول من ٢٠٠ حرف', row: row }); continue; }

      var generalNo = cell('generalNo');
      var copiesRaw = cell('copies');
      var copies = 1;
      if (copiesRaw) {
        var n = parseInt(copiesRaw.replace(/[^\d]/g, ''), 10);
        if (!isFinite(n) || n < 1) problems.push({ line: lineNo, why: 'عدد النسخ غير صحيح («' + copiesRaw + '») — اعتُبر ١', row: row, warn: true });
        else copies = n;
      }

      if (generalNo && seenNo[generalNo] != null) {
        problems.push({ line: lineNo, why: 'الرقم العام ' + generalNo + ' مكرر (نفس الرقم في سطر ' + seenNo[generalNo] + ')', row: row });
        continue;
      }
      if (!generalNo) {
        var tk = key(title);
        if (seenTitle[tk] != null) {
          problems.push({ line: lineNo, why: 'نفس العنوان مكرر بلا رقم عام (سطر ' + seenTitle[tk] + ')', row: row });
          continue;
        }
        seenTitle[tk] = lineNo;
      } else seenNo[generalNo] = lineNo;

      books.push({
        title: title,
        author: cell('author'),
        topic: cell('topic'),
        generalNo: generalNo,
        copies: copies,
        status: normStatus(cell('status')),
        shelf: cell('shelf'),
        summary: cell('summary'),
        cover: ''
      });
    }
    return {
      books: books, problems: problems, emptyRows: emptyRows,
      headerRow: startAt, columns: map, unknownColumns: det.unknown, missing: missing,
      totalRows: Math.max(0, rows.length - startAt - 1)
    };
  }

  /* ---------- CSV ---------- */
  function sniffDelimiter(text) {
    var head = text.split(/\r?\n/).slice(0, 5).join('\n');
    var cands = [',', ';', '\t', '|'];
    var best = ',', bestN = -1;
    cands.forEach(function (d) { var n = head.split(d).length; if (n > bestN) { bestN = n; best = d; } });
    return best;
  }
  function parseCSV(text, delim) {
    text = String(text == null ? '' : text).replace(/^\ufeff/, '');
    var d = delim || sniffDelimiter(text);
    var rows = [], row = [], cur = '', q = false;
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (q) {
        if (c === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else q = false; }
        else cur += c;
      } else if (c === '"') q = true;
      else if (c === d) { row.push(cur); cur = ''; }
      else if (c === '\n') { row.push(cur); rows.push(row); row = []; cur = ''; }
      else if (c === '\r') { /* يُتجاهل، \n هو الفاصل */ }
      else cur += c;
    }
    row.push(cur);
    rows.push(row);
    while (rows.length && rows[rows.length - 1].every(function (c) { return String(c).trim() === ''; })) rows.pop();
    return rows;
  }

  /* ---------- XLSX (بدون مكتبات: فك ZIP ثم قراءة XML) ---------- */
  function u16(dv, o) { return dv.getUint16(o, true); }
  function u32(dv, o) { return dv.getUint32(o, true); }

  async function inflateRaw(bytes) {
    if (typeof DecompressionStream === 'undefined') throw new Error('no-inflate');
    var ds = new DecompressionStream('deflate-raw');
    var stream = new Blob([bytes]).stream().pipeThrough(ds);
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }

  async function unzip(buf) {
    var dv = new DataView(buf), bytes = new Uint8Array(buf);
    var eocd = -1;
    for (var i = buf.byteLength - 22; i >= Math.max(0, buf.byteLength - 66000); i--) {
      if (u32(dv, i) === 0x06054b50) { eocd = i; break; }
    }
    if (eocd < 0) throw new Error('not-a-zip');
    var count = u16(dv, eocd + 10), cdOff = u32(dv, eocd + 16);
    var out = {}, p = cdOff;
    for (var k = 0; k < count; k++) {
      if (u32(dv, p) !== 0x02014b50) break;
      var method = u16(dv, p + 10);
      var compSize = u32(dv, p + 20), nameLen = u16(dv, p + 28), extraLen = u16(dv, p + 30), comLen = u16(dv, p + 32);
      var localOff = u32(dv, p + 42);
      var name = new TextDecoder('utf-8').decode(bytes.subarray(p + 46, p + 46 + nameLen));
      var lNameLen = u16(dv, localOff + 26), lExtraLen = u16(dv, localOff + 28);
      var dataOff = localOff + 30 + lNameLen + lExtraLen;
      var comp = bytes.subarray(dataOff, dataOff + compSize);
      out[name] = { method: method, comp: comp };
      p += 46 + nameLen + extraLen + comLen;
    }
    return {
      names: Object.keys(out),
      async text(name) {
        var e = out[name]; if (!e) return null;
        var raw = e.method === 0 ? e.comp : await inflateRaw(e.comp);
        return new TextDecoder('utf-8').decode(raw);
      }
    };
  }

  function colIndex(ref) {
    var m = /^([A-Z]+)/.exec(ref || '');
    if (!m) return -1;
    var n = 0;
    for (var i = 0; i < m[1].length; i++) n = n * 26 + (m[1].charCodeAt(i) - 64);
    return n - 1;
  }
  function xmlText(node) {
    var t = '';
    for (var i = 0; i < node.childNodes.length; i++) {
      var n = node.childNodes[i];
      if (n.nodeType === 3) t += n.nodeValue;
      else if (n.nodeType === 1) t += xmlText(n);
    }
    return t;
  }
  async function parseXLSX(buf, DOMParserImpl) {
    var P = DOMParserImpl || (typeof DOMParser !== 'undefined' ? DOMParser : null);
    if (!P) throw new Error('no-domparser');
    var zip = await unzip(buf);
    var shared = [];
    if (zip.names.indexOf('xl/sharedStrings.xml') !== -1) {
      var sx = await zip.text('xl/sharedStrings.xml');
      var sdoc = new P().parseFromString(sx, 'application/xml');
      Array.prototype.forEach.call(sdoc.getElementsByTagName('si'), function (si) {
        var ts = si.getElementsByTagName('t'), s = '';
        for (var i = 0; i < ts.length; i++) s += ts[i].textContent;
        shared.push(s);
      });
    }
    // أول ورقة
    var sheetName = zip.names.filter(function (n) { return /^xl\/worksheets\/sheet\d+\.xml$/.test(n); })
      .sort(function (a, b) { return a.localeCompare(b, 'en', { numeric: true }); })[0];
    if (!sheetName) throw new Error('no-sheet');
    var doc = new P().parseFromString(await zip.text(sheetName), 'application/xml');
    var rows = [];
    Array.prototype.forEach.call(doc.getElementsByTagName('row'), function (rw) {
      var arr = [];
      Array.prototype.forEach.call(rw.getElementsByTagName('c'), function (c) {
        var idx = colIndex(c.getAttribute('r'));
        if (idx < 0) idx = arr.length;
        var t = c.getAttribute('t'), v = c.getElementsByTagName('v')[0], val = '';
        if (t === 's' && v) val = shared[+v.textContent] || '';
        else if (t === 'inlineStr') { var is = c.getElementsByTagName('is')[0]; val = is ? xmlText(is) : ''; }
        else if (v) val = v.textContent;
        while (arr.length < idx) arr.push('');
        arr[idx] = val;
      });
      rows.push(arr);
    });
    while (rows.length && rows[rows.length - 1].every(function (c) { return clean(c) === ''; })) rows.pop();
    return rows;
  }

  /* ---------- واجهة موحّدة ---------- */
  async function readFile(file, DOMParserImpl) {
    var name = (file && file.name || '').toLowerCase();
    if (/\.xlsx?$/.test(name)) {
      var buf = await file.arrayBuffer();
      return { rows: await parseXLSX(buf, DOMParserImpl), kind: 'xlsx' };
    }
    if (/\.xls$/.test(name)) throw new Error('xls-old');           // الصيغة القديمة غير مدعومة
    var text = await file.text();
    return { rows: parseCSV(text), kind: 'csv' };
  }

  var api = { clean: clean, key: key, parseCSV: parseCSV, parseXLSX: parseXLSX, readFile: readFile,
              buildBooks: buildBooks, detectColumns: detectColumns, detectHeaderRow: detectHeaderRow, normStatus: normStatus,
              FIELDS: FIELDS, FIELD_ORDER: FIELD_ORDER };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.ImportCore = api;
})(typeof window !== 'undefined' ? window : globalThis);
