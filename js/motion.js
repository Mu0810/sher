/* =====================================================================
   दीवान-ए-जॉन · motion.js
   Hand-rolled motion engine: ink canvas, cursor, scroll choreography,
   parallax, split text, counters, tilt. No libraries.
   ===================================================================== */
(function () {
  'use strict';

  var REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var TOUCH = window.matchMedia('(hover: none)').matches;
  var MO = {}; // public namespace
  window.MOTION = MO;

  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  MO.lerp = lerp; MO.clamp = clamp;

  /* =================================================================
     1. INK CANVAS — drifting motes + faint Devanagari glyphs + threads
     ================================================================= */
  function inkCanvas() {
    var cv = document.getElementById('ink-canvas');
    if (!cv || REDUCED) return;
    var ctx = cv.getContext('2d');
    var W = 0, H = 0, DPR = Math.min(window.devicePixelRatio || 1, 2);
    var motes = [], glyphs = [];
    var GLYPHS = ['ज', 'ॉ', 'न', 'ए', 'लि', 'या', 'दि', 'ल', 'ग़', 'म', 'श', 'ौ', 'क़', 'ख़'];
    var pointer = { x: -999, y: -999 };

    function size() {
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * DPR; cv.height = H * DPR;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      build();
    }

    function build() {
      var n = Math.round(clamp((W * H) / 16000, 40, 130));
      motes = [];
      for (var i = 0; i < n; i++) {
        motes.push({
          x: Math.random() * W, y: Math.random() * H,
          r: Math.random() * 1.5 + .35,
          vx: (Math.random() - .5) * .16,
          vy: -(Math.random() * .22 + .04),
          a: Math.random() * .5 + .12,
          tw: Math.random() * Math.PI * 2
        });
      }
      var g = Math.round(clamp(W / 190, 5, 14));
      glyphs = [];
      for (var j = 0; j < g; j++) {
        glyphs.push({
          x: Math.random() * W, y: Math.random() * H,
          s: Math.random() * 60 + 26,
          ch: GLYPHS[(Math.random() * GLYPHS.length) | 0],
          vy: -(Math.random() * .12 + .02),
          vx: (Math.random() - .5) * .06,
          rot: (Math.random() - .5) * .5,
          a: Math.random() * .035 + .012
        });
      }
    }

    function themeColor() {
      return document.documentElement.getAttribute('data-theme') === 'day'
        ? { mote: '154,106,21', glyph: '60,44,20', thread: '154,106,21' }
        : { mote: '242,209,147', glyph: '233,224,206', thread: '217,168,78' };
    }

    var frame = 0;
    function tick() {
      frame++;
      var c = themeColor();
      ctx.clearRect(0, 0, W, H);

      /* glyphs */
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      for (var j = 0; j < glyphs.length; j++) {
        var g = glyphs[j];
        g.y += g.vy; g.x += g.vx;
        if (g.y < -g.s) { g.y = H + g.s; g.x = Math.random() * W; }
        if (g.x < -g.s) g.x = W + g.s; if (g.x > W + g.s) g.x = -g.s;
        ctx.save();
        ctx.translate(g.x, g.y); ctx.rotate(g.rot);
        ctx.fillStyle = 'rgba(' + c.glyph + ',' + g.a + ')';
        ctx.font = '400 ' + g.s + 'px "Rozha One",serif';
        ctx.fillText(g.ch, 0, 0);
        ctx.restore();
      }

      /* motes + threads to pointer */
      for (var i = 0; i < motes.length; i++) {
        var m = motes[i];
        m.x += m.vx; m.y += m.vy; m.tw += .03;
        if (m.y < -6) { m.y = H + 6; m.x = Math.random() * W; }
        if (m.x < -6) m.x = W + 6; if (m.x > W + 6) m.x = -6;

        var dx = m.x - pointer.x, dy = m.y - pointer.y;
        var d2 = dx * dx + dy * dy;
        if (d2 < 26000) {
          var f = (1 - d2 / 26000);
          m.x += dx * .0022 * f * 12;
          m.y += dy * .0022 * f * 12;
          ctx.strokeStyle = 'rgba(' + c.thread + ',' + (f * .16) + ')';
          ctx.lineWidth = .5;
          ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(pointer.x, pointer.y); ctx.stroke();
        }
        var alpha = m.a * (.6 + .4 * Math.sin(m.tw));
        ctx.fillStyle = 'rgba(' + c.mote + ',' + alpha + ')';
        ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, 6.2832); ctx.fill();
      }
      requestAnimationFrame(tick);
    }

    window.addEventListener('resize', size, { passive: true });
    window.addEventListener('pointermove', function (e) { pointer.x = e.clientX; pointer.y = e.clientY; }, { passive: true });
    window.addEventListener('pointerleave', function () { pointer.x = pointer.y = -999; });
    size(); tick();
  }

  /* =================================================================
     2. CUSTOM CURSOR + SPOTLIGHT
     ================================================================= */
  function cursor() {
    var ring = document.getElementById('cursor');
    var dot = document.getElementById('cursor-dot');
    var spot = document.getElementById('spotlight');
    if (TOUCH || REDUCED) { document.body.classList.add('no-cursor'); if (spot) spot.style.display = 'none'; return; }

    var mx = innerWidth / 2, my = innerHeight / 2;
    var rx = mx, ry = my, sx = mx, sy = my;

    window.addEventListener('pointermove', function (e) { mx = e.clientX; my = e.clientY; }, { passive: true });

    (function loop() {
      rx = lerp(rx, mx, .16); ry = lerp(ry, my, .16);
      sx = lerp(sx, mx, .045); sy = lerp(sy, my, .045);
      ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px)';
      dot.style.transform = 'translate(' + mx + 'px,' + my + 'px)';
      if (spot) spot.style.transform = 'translate(' + sx + 'px,' + sy + 'px)';
      requestAnimationFrame(loop);
    })();

    var LABEL = { btn: '', link: '', card: 'पढ़िए', text: '' };
    document.addEventListener('pointerover', function (e) {
      var t = e.target.closest('[data-cursor]');
      ring.className = 'cursor';
      ring.querySelector('span').textContent = '';
      if (!t) return;
      var k = t.getAttribute('data-cursor');
      if (k === 'card') { ring.classList.add('is-lg'); ring.querySelector('span').textContent = LABEL.card; }
      else if (k === 'text') ring.classList.add('is-text');
      else ring.classList.add('is-sm');
    });
    document.addEventListener('pointerdown', function () { ring.style.scale = '.82'; });
    document.addEventListener('pointerup', function () { ring.style.scale = '1'; });
  }

  /* =================================================================
     3. SPLIT TEXT — letters for hero, words for section headings
     ================================================================= */
  /* Devanagari-safe grapheme clustering: a base letter keeps its matras,
     nukta, anusvara etc., and a virama pulls the next consonant in so
     conjuncts (क्ष, ल्ल) are never torn apart. */
  var MARK = /[\u0900-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962\u0963\u200C\u200D]/;
  function clusters(str) {
    var out = [], i = 0;
    while (i < str.length) {
      var cl = str[i++];
      while (i < str.length) {
        var last = cl.charCodeAt(cl.length - 1);
        if (MARK.test(str[i])) cl += str[i++];
        else if (last === 0x094D || last === 0x200D) cl += str[i++];   // virama / ZWJ join
        else break;
      }
      out.push(cl);
    }
    return out;
  }
  MO.clusters = clusters;

  MO.splitHero = function (el) {
    if (!el) return;
    var lines = el.querySelectorAll('.line');
    var i = 0;
    lines.forEach(function (ln) {
      var txt = ln.getAttribute('data-text') || ln.textContent;
      ln.textContent = '';
      clusters(txt).forEach(function (ch) {
        var s = document.createElement('span');
        s.className = 'ch';
        s.textContent = ch === ' ' ? '\u00A0' : ch;
        s.style.animationDelay = (i++ * 55 + 120) + 'ms';
        ln.appendChild(s);
      });
    });
  };

  MO.splitWords = function (el) {
    if (!el || el.dataset.split) return;
    el.dataset.split = '1';
    var words = el.textContent.trim().split(/\s+/);
    el.textContent = '';
    words.forEach(function (w, i) {
      var wrap = document.createElement('span');
      wrap.className = 'w';
      var inner = document.createElement('i');
      inner.textContent = w;
      inner.style.setProperty('--wd', (i * 85) + 'ms');
      wrap.appendChild(inner);
      el.appendChild(wrap);
      if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
    });
  };

  /* =================================================================
     4. SCROLL REVEAL (IntersectionObserver, re-usable)
     ================================================================= */
  var io = null;
  function initReveal() {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        var d = el.getAttribute('data-delay');
        if (d) el.style.setProperty('--d', d + 'ms');
        el.classList.add('is-in');
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .12 });

    MO.observe = function (el) {
      if (!el) return;
      if (el.classList.contains('splitme')) MO.splitWords(el);
      if (REDUCED) { el.classList.add('is-in'); return; }
      io.observe(el);
    };
    MO.observeAll = function (sel, root) {
      (root || document).querySelectorAll(sel).forEach(MO.observe);
    };
    MO.observeAll('[data-reveal]');
  }

  /* one-shot observer for SVG stroke drawing */
  function strokeDraw() {
    var targets = document.querySelectorAll('.hero__flourish,.foot__mark');
    var o = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); o.unobserve(e.target); } });
    }, { threshold: .3 });
    targets.forEach(function (t) { o.observe(t); });
  }

  /* =================================================================
     5. SCROLL LOOP — progress bar, nav state, parallax
     ================================================================= */
  function scrollEngine() {
    var bar = document.getElementById('scrollbar-fill');
    var nav = document.getElementById('nav');
    var px = document.querySelectorAll('[data-parallax]');
    var last = window.scrollY, target = 0, current = 0;

    function onScroll() {
      var y = window.scrollY;
      var h = document.documentElement.scrollHeight - innerHeight;
      target = h > 0 ? y / h : 0;
      if (nav) {
        nav.classList.toggle('is-stuck', y > 40);
        nav.classList.toggle('is-hidden', y > last + 6 && y > 420);
      }
      last = y;
    }

    (function raf() {
      current = lerp(current, target, .12);
      if (bar) bar.style.width = (current * 100).toFixed(2) + '%';
      if (!REDUCED) {
        var y = window.scrollY;
        for (var i = 0; i < px.length; i++) {
          var el = px[i], sp = parseFloat(el.getAttribute('data-parallax')) || 0;
          el.style.transform = 'translate3d(0,' + (y * sp).toFixed(1) + 'px,0)';
        }
      }
      requestAnimationFrame(raf);
    })();

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* =================================================================
     6. COUNTERS
     ================================================================= */
  var DEV = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
  MO.dev = function (n) {
    return String(n).replace(/\d/g, function (d) { return DEV[+d]; });
  };
  function grouped(n) {
    return MO.dev(String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','));
  }

  /* app.js overrides this so counters follow the chosen language's numerals */
  MO.format = grouped;

  MO.countUp = function (el, to, dur) {
    if (!el) return;
    var fmt = MO.format || grouped;
    if (REDUCED) { el.textContent = fmt(to); return; }
    var t0 = null; dur = dur || 1500;
    function step(t) {
      if (!t0) t0 = t;
      var p = clamp((t - t0) / dur, 0, 1);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(Math.round(to * e));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  };

  MO.countWhenVisible = function (el, to) {
    var o = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { MO.countUp(el, to); o.unobserve(e.target); } });
    }, { threshold: .4 });
    o.observe(el);
  };

  /* =================================================================
     7. TILT + GLOW FOLLOW on cards / any [data-tilt]
     ================================================================= */
  MO.bindTilt = function (el, strength) {
    if (TOUCH || REDUCED) return;
    strength = strength || 7;
    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width;
      var py = (e.clientY - r.top) / r.height;
      el.style.setProperty('--ry', ((px - .5) * strength * 2).toFixed(2) + 'deg');
      el.style.setProperty('--rx', ((.5 - py) * strength * 1.4).toFixed(2) + 'deg');
      el.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
      el.style.setProperty('--my', (py * 100).toFixed(1) + '%');
      el.classList.add('tilt');
    });
    el.addEventListener('pointerleave', function () {
      el.classList.remove('tilt');
      el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg');
    });
  };

  /* =================================================================
     8. MARQUEE — rAF driven, seamless, pauses on hover
     ================================================================= */
  MO.marquee = function (row, speed) {
    var track = row.querySelector('.ticker__track');
    if (!track) return;
    var dir = parseFloat(row.getAttribute('data-dir')) || 1;
    track.innerHTML += track.innerHTML;                  // duplicate for loop
    var w = track.scrollWidth / 2;
    var x = dir > 0 ? 0 : -w;
    var paused = false;
    row.addEventListener('pointerenter', function () { paused = true; });
    row.addEventListener('pointerleave', function () { paused = false; });
    (function run() {
      if (!paused && !REDUCED) {
        x -= (speed || .45) * dir;
        if (dir > 0 && x <= -w) x += w;
        if (dir < 0 && x >= 0) x -= w;
        track.style.transform = 'translate3d(' + x.toFixed(2) + 'px,0,0)';
      }
      requestAnimationFrame(run);
    })();
  };

  /* =================================================================
     9. FLOATING GLYPH FIELD (mehfil section)
     ================================================================= */
  MO.floaters = function (host, words) {
    if (!host || REDUCED) return;
    for (var i = 0; i < words.length; i++) {
      var s = document.createElement('span');
      s.className = 'floater';
      s.textContent = words[i];
      s.style.left = (Math.random() * 88 + 2) + '%';
      s.style.top = (Math.random() * 80 + 5) + '%';
      s.style.fontSize = (Math.random() * 3.4 + 1.6) + 'rem';
      s.style.setProperty('--rot', ((Math.random() - .5) * 22).toFixed(1) + 'deg');
      s.style.setProperty('--dur', (Math.random() * 9 + 11).toFixed(1) + 's');
      s.style.setProperty('--del', (-Math.random() * 8).toFixed(1) + 's');
      host.appendChild(s);
    }
  };

  /* =================================================================
     10. SMOOTH ANCHOR SCROLL (with nav offset)
     ================================================================= */
  function anchors() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute('href');
      if (id.length < 2) return;
      var t = document.querySelector(id);
      if (!t) return;
      e.preventDefault();
      var top = t.getBoundingClientRect().top + window.scrollY - 24;
      window.scrollTo({ top: top, behavior: REDUCED ? 'auto' : 'smooth' });
    });
  }

  /* =================================================================
     boot
     ================================================================= */
  MO.reduced = REDUCED;
  MO.touch = TOUCH;
  MO.boot = function () {
    initReveal();
    inkCanvas();
    cursor();
    scrollEngine();
    strokeDraw();
    anchors();
  };
})();
