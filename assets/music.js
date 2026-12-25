/* MOLS music config — ملف واحد مشترك بين الموقع ولوحة التحكم.
   الإعدادات بتتقرأ من data/music.json (اللي لوحة التحكم بتنشره)، ولو الملف مش موجود
   أو حصلت مشكلة في الشبكة بيرجع للافتراضي اللي كان شغال قبل اللوحة، فالموقع ما بيقفش.

   شكل الإعداد:
   { enabled, master(0..1), crossfade(ثواني), mode:"sequence"|"mixer",
     channels:[{ id,title,src, volume(0..1), gain, repeat(0=∞), loop, startAt(ثواني), autoplay, muted, solo }] }
   mode "sequence" = تراك ورا تراك بكروسفيد، و"mixer" = أكتر من تراك مع بعض. */
(function () {
  'use strict';
  var URL_ = 'data/music.json';
  var DEFAULTS = {
    enabled: true,
    master: 0.35,
    crossfade: 1.6,
    mode: 'sequence',
    channels: [{ id: 'shchedryk', title: 'Carol of the Bells (Shchedryk)', src: 'assets/audio/shchedryk.m4a', volume: 1, gain: 0.95, repeat: 1, loop: false, startAt: 0, endAt: 0, autoplay: true, muted: false, solo: false }]
  };
  var cache = null;

  function num(v, d, lo, hi) {
    v = Number(v);
    if (!isFinite(v)) return d;
    if (lo != null && v < lo) v = lo;
    if (hi != null && v > hi) v = hi;
    return v;
  }

  function normChannel(t) {
    if (!t) return null;
    var src = String(t.src || '').trim();
    if (!src) return null;
    return {
      id: String(t.id || src.split('/').pop() || ''),
      title: String(t.title || ''),
      src: src,
      volume: num(t.volume, 1, 0, 1),
      gain: num(t.gain, 1, 0, 4),
      repeat: Math.floor(num(t.repeat, 1, 0, 999)),
      loop: !!t.loop,
      startAt: num(t.startAt, 0, 0, 86400),
      endAt: num(t.endAt, 0, 0, 86400),
      autoplay: t.autoplay !== false,
      muted: !!t.muted,
      solo: !!t.solo
    };
  }

  function norm(raw) {
    if (!raw || typeof raw !== 'object') return JSON.parse(JSON.stringify(DEFAULTS));
    var c = {
      enabled: raw.enabled !== false,
      master: num(raw.master != null ? raw.master : raw.volume, DEFAULTS.master, 0, 1),
      crossfade: num(raw.crossfade, DEFAULTS.crossfade, 0, 15),
      mode: raw.mode === 'mixer' ? 'mixer' : 'sequence',
      channels: []
    };
    var list = Array.isArray(raw.channels) ? raw.channels : (Array.isArray(raw.tracks) ? raw.tracks : []);
    list.forEach(function (t) { var ch = normChannel(t); if (ch) c.channels.push(ch); });
    if (!c.channels.length) c.channels = JSON.parse(JSON.stringify(DEFAULTS.channels));
    return c;
  }

  function load() {
    if (cache) return Promise.resolve(cache);
    return fetch(URL_ + '?_=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { cache = norm(j); return cache; })
      .catch(function () { cache = norm(null); return cache; });
  }

  window.MolsMusic = { load: load, defaults: DEFAULTS, normalize: norm };
})();
