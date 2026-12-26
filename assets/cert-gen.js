/* MOLS certificate generator — يرسم الاسم والتاريخ على قالب الشهادة ويصدّر JPG بمقاس القالب.
   كل الإعدادات (القالب + إحداثيات الخانات + الخط + اللون) في data/cert-template.json،
   فلو التصميم سلّم قالبًا جديدًا أو غيّر المقاسات بيتغيّر الملف ده بس من غير أي كود.
   الموديول لا يقرأ ولا يكتب أي بيانات مسابقة: بياخد النوع والاسم والتاريخ من اللي بيستدعيه. */
(function () {
  'use strict';
  var CFG_URL = 'data/cert-template.json';
  var cache = null;

  function cfg() {
    if (cache) return Promise.resolve(cache);
    return fetch(CFG_URL + '?_=' + Math.floor(Date.now() / 600000), { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { cache = (j && j.variants) ? j : null; return cache; })
      .catch(function () { return null; });
  }

  function loadImg(src) {
    return new Promise(function (res, rej) {
      var im = new Image();
      im.crossOrigin = 'anonymous';
      im.onload = function () { res(im); };
      im.onerror = function () { rej(new Error('img ' + src)); };
      im.src = src;
    });
  }

  /* الخط لازم يكون محمّل قبل الرسم، وإلا الكانفس بيقع على خط النظام */
  function fontsReady(c) {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    var jobs = [];
    [c.name, c.date].forEach(function (box) {
      if (!box) return;
      var spec = (box.weight || 700) + ' 64px "' + (box.font || 'Cairo') + '"';
      jobs.push(document.fonts.load(spec, 'الشهادة ٢٥ ديسمبر ٢٠٢٦').catch(function () {}));
    });
    return Promise.race([
      Promise.all(jobs),
      new Promise(function (r) { setTimeout(r, 2500); })
    ]);
  }

  function drawField(ctx, text, box) {
    if (!box || !text) return;
    var fam = '"' + (box.font || 'Cairo') + '", "Tajawal", sans-serif';
    var spec = function (s) { return (box.weight || 700) + ' ' + s + 'px ' + fam; };
    var size = box.size || 60;
    ctx.font = spec(size);
    if (box.w) {
      var m = ctx.measureText(text).width;
      if (m > box.w) { size = Math.max(12, Math.floor(size * box.w / m)); ctx.font = spec(size); }
    }
    ctx.textAlign = box.align || 'center';
    ctx.textBaseline = box.baseline || 'middle';
    try { ctx.direction = box.rtl === false ? 'ltr' : 'rtl'; } catch (e) {}
    ctx.fillStyle = box.colour || box.color || '#0F5B36';
    if (box.stroke) {
      ctx.lineWidth = box.stroke_w || 2;
      ctx.strokeStyle = box.stroke;
      ctx.lineJoin = 'round';
      ctx.strokeText(text, box.x, box.y);
    }
    ctx.fillText(text, box.x, box.y);
  }

  function variantKey(opts) {
    if (opts.variant) return opts.variant;
    var kind = opts.kind === 'appreciation' || opts.kind === 'winner' ? 'winner' : 'participation';
    return kind + '_' + (opts.track === 'teachers' ? 'teachers' : 'students');
  }

  /* opts: {variant|kind+track, name, date} → Promise<{blob,width,height}|null> */
  function render(opts) {
    opts = opts || {};
    return cfg().then(function (c) {
      if (!c) return null;
      var key = variantKey(opts);
      var v = c.variants[key];
      var isObj = !!(v && typeof v === 'object');
      var file = (v && (v.file || v)) || null;
      if (!file) return null;
      var src = (c.template_dir || '') + file;
      var nbox = (isObj && v.name) || c.name;
      var dbox = (isObj && ('date' in v)) ? v.date : c.date;
      return Promise.all([loadImg(src), fontsReady({ name: nbox, date: dbox })]).then(function (a) {
        var img = a[0];
        var cv = document.createElement('canvas');
        cv.width = img.naturalWidth; cv.height = img.naturalHeight;
        var ctx = cv.getContext('2d');
        ctx.drawImage(img, 0, 0);
        drawField(ctx, opts.name, nbox);
        drawField(ctx, opts.date, dbox);
        return new Promise(function (res) {
          cv.toBlob(function (b) { res(b ? { blob: b, width: cv.width, height: cv.height } : null); }, 'image/jpeg', 0.93);
        });
      });
    }).catch(function (e) { try { window.__certErr = String(e && e.message || e); } catch (x) {} return null; });
  }

  function slug(s) {
    return String(s == null ? '' : s).replace(/[\\/:*?"<>|\s]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40);
  }

  function fileName(kind, name, isoDate) {
    return 'shahada-' + slug(kind || 'participation') + '-' + slug(name) + '-' + slug(isoDate || '') + '.jpg';
  }

  function download(opts) {
    return render(opts).then(function (out) {
      if (!out) return false;
      var a = document.createElement('a');
      a.href = URL.createObjectURL(out.blob);
      a.download = fileName(opts.kind || variantKey(opts), opts.name, opts.iso);
      document.body.appendChild(a); a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 8000);
      return true;
    });
  }

  window.MolsCert = { ready: cfg, render: render, download: download, fileName: fileName, variantKey: variantKey };
})();
