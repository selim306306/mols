/* MOLS mixer — محرك تشغيل متعدد القنوات لموقع مكة.
   بيشتغل لما الإعداد mode = "mixer": كل قناة ليها فوليوم وكتم وسولو وتكرار ونقطة بداية،
   وكلهم بيشتغلوا مع بعض. لما mode = "sequence" الموقع بيستخدم المشغّل التسلسلي القديم
   (تراك ورا تراك بكروسفيد)، والمحرك ده بيقف. الإعدادات كلها من data/music.json. */
(function () {
  'use strict';
  var C = null, chans = [], playing = false;

  function clamp(v) { v = Number(v); return isFinite(v) ? Math.max(0, Math.min(1, v)) : 0; }

  function anySolo() { return chans.some(function (c) { return !!c.cfg.solo; }); }

  /* الصوت المسموع فعليًا لقناة: الماستر × فوليوم القناة × gain، وصفر لو مكتومة أو مش سولو وفيه سولو */
  function eff(i) {
    var c = chans[i]; if (!c) return 0;
    var ch = c.cfg;
    var audible = !ch.muted && (!anySolo() || ch.solo);
    if (!audible) return 0;
    return clamp((C && typeof C.master === 'number' ? C.master : 0.35) * (typeof ch.volume === 'number' ? ch.volume : 1) * (typeof ch.gain === 'number' ? ch.gain : 1));
  }

  function applyVolumes() {
    chans.forEach(function (c, i) { try { c.el.volume = eff(i); } catch (e) {} });
  }

  function build(cfg) {
    stop(true);
    C = cfg || C;
    chans = ((C && C.channels) || []).map(function (ch) {
      var a = new Audio();
      a.preload = 'auto';
      a.src = ch.src;
      a.loop = !!ch.loop;
      a.volume = 0;
      /* نهاية المقطع: لو القناة محددة لها endAt نقف عندها ونرجّع للبداية أو نكمل حسب loop */
      a.addEventListener('timeupdate', function () {
        var end = Number(ch.endAt);
        if (!(end > 0)) return;
        if (a.currentTime >= end - 0.05) {
          if (ch.loop) { try { a.currentTime = Number(ch.startAt) > 0 ? Number(ch.startAt) : 0; } catch (e) {} }
          else { try { a.pause(); } catch (e) {} }
        }
      });
      return { cfg: ch, el: a, plays: 0 };
    });
    applyVolumes();
  }

  function playChan(i) {
    var c = chans[i]; if (!c) return;
    try {
      var at = Number(c.cfg.startAt);
      c.el.currentTime = (isFinite(at) && at > 0 ? at : 0);
    } catch (e) {}
    c.el.volume = eff(i);
    var p = c.el.play(); if (p && p.catch) p.catch(function () {});
    c.plays++;
  }

  function start() {
    if (!chans.length) return false;
    chans.forEach(function (c, i) { if (c.cfg.autoplay !== false) playChan(i); });
    playing = true;
    return true;
  }

  function stop(silent) {
    chans.forEach(function (c) { try { c.el.pause(); } catch (e) {} });
    playing = false;
    if (!silent) applyVolumes();
  }

  function isPlaying() { return playing; }

  /* تغييرات مباشرة من لوحة التحكم (معاينة) */
  function setChannel(i, patch) {
    var c = chans[i]; if (!c) return;
    Object.keys(patch || {}).forEach(function (k) { c.cfg[k] = patch[k]; });
    if (patch && 'loop' in patch) c.el.loop = !!patch.loop;
    applyVolumes();
  }
  function restart(i) {
    var c = chans[i]; if (!c) return;
    try { c.el.currentTime = Number(c.cfg.startAt) > 0 ? Number(c.cfg.startAt) : 0; } catch (e) {}
    var p = c.el.play(); if (p && p.catch) p.catch(function () {});
    playing = true;
  }
  function seek(i, sec) {
    var c = chans[i]; if (!c) return;
    try { c.el.currentTime = Math.max(0, Number(sec) || 0); } catch (e) {}
  }

  window.MolsMixer = {
    configure: build,
    start: start,
    stop: stop,
    isPlaying: isPlaying,
    setChannel: setChannel,
    restart: restart,
    seek: seek,
    channels: function () { return chans; }
  };
})();
