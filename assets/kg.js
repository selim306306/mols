/* أنشطة KG التفاعلية — حروف عربي، ABC، أرقام، كوّن كلمة، كوّن جملة
   كلها لمس على الموبايل، وتعمل أوفلاين بدون أي مكتبة خارجية. */
(function () {
  'use strict';

  var ABC = [
    ['🍎', 'Apple', 'A'], ['🐝', 'Bee', 'B'], ['🐱', 'Cat', 'C'], ['🐶', 'Dog', 'D'],
    ['🥚', 'Egg', 'E'], ['🐟', 'Fish', 'F'], ['🍇', 'Grapes', 'G'], ['🏠', 'House', 'H'],
    ['🍦', 'Ice', 'I'], ['🧃', 'Juice', 'J'], ['🪁', 'Kite', 'K'], ['🦁', 'Lion', 'L'],
    ['🌙', 'Moon', 'M'], ['🪺', 'Nest', 'N'], ['🐙', 'Octopus', 'O'], ['🐧', 'Penguin', 'P'],
    ['👑', 'Queen', 'Q'], ['🌹', 'Rose', 'R'], ['☀️', 'Sun', 'S'], ['🌳', 'Tree', 'T'],
    ['☂️', 'Umbrella', 'U'], ['🎻', 'Violin', 'V'], ['⌚', 'Watch', 'W'], ['🎁', 'Box', 'X'],
    ['🧶', 'Yarn', 'Y'], ['🦓', 'Zebra', 'Z']
  ];

  var NUM_EMOJI = ['⭐', '🍎', '🎈', '🐟', '🌸', '🐝'];

  var WORDS = ['قمر', 'شمس', 'كتاب', 'قلم', 'باب', 'سمك', 'نجمة', 'وردة', 'تفاح', 'مكتبة', 'حصان', 'مفتاح'];

  var SENTS = [
    ['الطفل', 'يقرأ', 'الكتاب'],
    ['القطة', 'تشرب', 'اللبن'],
    ['أنا', 'أحب', 'المكتبة'],
    ['الوردة', 'جميلة', 'جدًا'],
    ['نذهب', 'إلى', 'المدرسة']
  ];

  var AR_NUM = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

  function num(n) { return String(n).split('').map(function (d) { return AR_NUM[+d]; }).join(''); }
  function kgaCount(a, b) {
    var l = 'ar';
    try { l = sessionStorage.getItem('mols.lang') || 'ar'; } catch (e) {}
    if (l === 'ar') return num(a) + ' من ' + num(b);
    var ofw = { en: ' of ', fr: ' sur ', de: ' von ', es: ' de ' }[l] || ' of ';
    return a + ofw + b;
  }
  function rnd(n) { return Math.floor(Math.random() * n); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function speak(text) {
    try {
      if (!window.speechSynthesis) return;
      var u = new SpeechSynthesisUtterance(text);
      u.lang = 'ar-EG'; u.rate = .9;
      window.speechSynthesis.cancel(); window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  /* ---------- shell ---------- */
  function build(root, opts) {
    var box = el('div', 'kga');
    var prompt = el('p', 'kga-prompt', opts.prompt);
    var stage = el('div', 'kga-stage');
    var opts_ = el('div', 'kga-opts');
    var fb = el('p', 'kga-fb'); fb.setAttribute('aria-live', 'polite');
    var bar = el('div', 'kga-bar');
    var count = el('span', 'kga-count', '');
    var next = el('button', 'kga-next', 'التالي');
    next.type = 'button'; next.hidden = true;
    bar.appendChild(count); bar.appendChild(next);
    box.appendChild(prompt); box.appendChild(stage); box.appendChild(opts_); box.appendChild(fb); box.appendChild(bar);
    root.appendChild(box);
    return { box: box, prompt: prompt, stage: stage, opts: opts_, fb: fb, count: count, next: next };
  }

  /* ---------- choose (ABC + numbers) ---------- */
  function chooseGame(root, items, opts) {
    var ui = build(root, { prompt: opts.prompt });
    var i = 0, right = 0;
    function paint() {
      var it = items[i];
      ui.count.textContent = kgaCount(i + 1, items.length);
      ui.prompt.innerHTML = opts.prompt;
      ui.stage.innerHTML = '';
      ui.opts.innerHTML = '';
      ui.fb.textContent = '';
      ui.next.hidden = true;
      opts.stage(ui.stage, it);
      var choices = opts.choices(it);
      choices.forEach(function (c) {
        var b = el('button', 'kga-opt', c.label);
        b.type = 'button';
        b.setAttribute('aria-label', c.label);
        b.addEventListener('click', function () {
          if (b.classList.contains('is-done')) return;
          if (c.ok) {
            b.classList.add('is-ok'); b.classList.add('is-done');
            ui.opts.querySelectorAll('button').forEach(function (x) { x.disabled = true; x.classList.add('is-done'); });
            ui.fb.textContent = 'أحسنت! 👏';
            ui.fb.className = 'kga-fb is-ok';
            right++;
            if (opts.say) speak(opts.say(it));
            ui.next.hidden = false;
            ui.next.focus({ preventScroll: true });
          } else {
            b.classList.add('is-no');
            ui.fb.textContent = 'جرّب تاني 🙂';
            ui.fb.className = 'kga-fb is-no';
            setTimeout(function () { b.classList.remove('is-no'); }, 600);
          }
        });
        ui.opts.appendChild(b);
      });
    }
    ui.next.addEventListener('click', function () {
      if (i < items.length - 1) { i++; paint(); }
      else {
        ui.prompt.innerHTML = 'خلصت النشاط! 👏';
        ui.stage.innerHTML = '<div class="kga-win">' + num(right) + ' من ' + num(items.length) + '</div>';
        ui.opts.innerHTML = '';
        ui.fb.textContent = '';
        ui.next.hidden = true;
        var again = el('button', 'kga-next', 'من الأول');
        again.type = 'button';
        again.addEventListener('click', function () { i = 0; right = 0; paint(); });
        ui.opts.appendChild(again);
      }
    });
    paint();
  }

  /* ---------- order (word + sentence builder) ---------- */
  function orderGame(root, items, opts) {
    var ui = build(root, { prompt: opts.prompt });
    var i = 0;
    function paint() {
      var parts = items[i];
      var pos = 0;
      ui.count.textContent = kgaCount(i + 1, items.length);
      ui.prompt.innerHTML = opts.prompt;
      ui.stage.innerHTML = '<div class="kga-slots" id="kga-slots"></div>';
      ui.opts.innerHTML = '';
      ui.fb.textContent = '';
      ui.fb.className = 'kga-fb';
      ui.next.hidden = true;
      var slots = ui.stage.querySelector('#kga-slots');
      parts.forEach(function () { slots.appendChild(el('span', 'kga-slot', '')); });
      var chips = shuffle(parts.map(function (p, idx) { return { p: p, idx: idx }; }));
      chips.forEach(function (c) {
        var b = el('button', 'kga-chip', c.p);
        b.type = 'button';
        b.dataset.idx = c.idx;
        b.addEventListener('click', function () {
          if (b.classList.contains('is-used')) return;
          if (+b.dataset.idx === pos) {
            b.classList.add('is-used');
            var s = slots.children[pos];
            s.textContent = c.p; s.classList.add('is-filled');
            pos++;
            if (pos === parts.length) {
              ui.fb.textContent = 'أحسنت! 👏';
              ui.fb.className = 'kga-fb is-ok';
              if (opts.say) speak(opts.say(parts));
              ui.next.hidden = false;
              ui.next.focus({ preventScroll: true });
            }
          } else {
            b.classList.add('is-no');
            ui.fb.textContent = 'جرّب التاني 🙂';
            ui.fb.className = 'kga-fb is-no';
            setTimeout(function () { b.classList.remove('is-no'); }, 600);
          }
        });
        ui.opts.appendChild(b);
      });
    }
    ui.next.addEventListener('click', function () {
      if (i < items.length - 1) { i++; paint(); }
      else {
        ui.prompt.innerHTML = 'خلصت النشاط! 👏';
        ui.stage.innerHTML = '<div class="kga-win">ممتاز</div>';
        ui.opts.innerHTML = '';
        ui.next.hidden = true;
        var again = el('button', 'kga-next', 'من الأول');
        again.type = 'button';
        again.addEventListener('click', function () { i = 0; paint(); });
        ui.opts.appendChild(again);
      }
    });
    paint();
  }

  /* ---------- data for each activity ---------- */
  var RUN = {
    abc: function (root) {
      chooseGame(root, ABC, {
        prompt: 'المس الحرف اللي الكلمة بتبدأ بيه',
        stage: function (st, it) {
          st.innerHTML = '<div class="kga-emoji">' + it[0] + '</div><div class="kga-word">' + it[1] + '</div>';
        },
        choices: function (it) {
          var out = [{ label: it[2], ok: true }];
          var pool = ABC.filter(function (x) { return x[2] !== it[2]; });
          shuffle(pool).slice(0, 2).forEach(function (x) { out.push({ label: x[2], ok: false }); });
          return shuffle(out);
        },
        say: function (it) { return it[2]; }
      });
    },
    num: function (root) {
      var items = [];
      for (var n = 1; n <= 10; n++) items.push(n);
      chooseGame(root, shuffle(items), {
        prompt: 'عُدّ الصور واختار الرقم',
        stage: function (st, n) {
          var e = NUM_EMOJI[n % NUM_EMOJI.length];
          var cells = [];
          for (var q = 0; q < n; q++) cells.push('<span>' + e + '</span>');
          st.innerHTML = '<div class="kga-emojis">' + cells.join('') + '</div>';
        },
        choices: function (n) {
          var out = [{ label: num(n), ok: true }];
          var pool = [];
          for (var k = 1; k <= 10; k++) if (k !== n) pool.push(k);
          shuffle(pool).slice(0, 2).forEach(function (k) { out.push({ label: num(k), ok: false }); });
          return shuffle(out);
        },
        say: function (n) { return num(n); }
      });
    },
    word: function (root) {
      orderGame(root, WORDS.map(function (w) { return w.split(''); }), {
        prompt: 'كوّن الكلمة: المس الحروف بالترتيب',
        say: function (p) { return p.join(''); }
      });
    },
    sent: function (root) {
      orderGame(root, SENTS, {
        prompt: 'كوّن الجملة: المس الكلمات بالترتيب',
        say: function (p) { return p.join(' '); }
      });
    }
  };

  function init() {
    document.querySelectorAll('.kg-act').forEach(function (root) {
      var kind = root.getAttribute('data-act');
      if (RUN[kind]) RUN[kind](root);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
