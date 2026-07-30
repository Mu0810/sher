/* =====================================================================
   दीवान-ए-जॉन · app.js
   Data → DOM: preloader, hero, marquees, diwan grid, filters, search,
   reader overlay, mehfil card, theme, counters.
   ===================================================================== */
(function () {
  'use strict';

  var MO = window.MOTION;
  var ALL = window.KALAAM || [];
  var SHER = window.SHER || [];
  var STATS = window.STATS || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var KIND_LABEL = { ghazal: 'ग़ज़ल', nazm: 'नज़्म', qata: 'क़ता', sher: 'शेर' };
  var DEV = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
  function dev(n) { return String(n).split('').map(function (d) { return DEV[+d]; }).join(''); }

  var state = { kind: 'all', q: '', hideDup: false, list: [], openIndex: -1 };

  /* =================================================================
     PRELOADER
     ================================================================= */
  function preloader() {
    var el = $('#loader'), bar = $('#loader-bar'), pct = $('#loader-pct');
    if (!el) return Promise.resolve();
    var p = 0;
    return new Promise(function (done) {
      var iv = setInterval(function () {
        p += Math.random() * 16 + 6;
        if (p >= 100) { p = 100; clearInterval(iv); setTimeout(open, 260); }
        bar.style.width = p + '%';
        pct.textContent = Math.round(p);
      }, 130);

      function open() {
        el.classList.add('is-open');
        document.body.classList.remove('is-locked');
        setTimeout(function () { el.classList.add('is-done'); }, 1300);
        done();
      }
      // safety valve
      setTimeout(function () { if (!el.classList.contains('is-open')) { clearInterval(iv); open(); } }, 4200);
    });
  }

  /* =================================================================
     HERO — split title + rotating couplet
     ================================================================= */
  function hero() {
    var title = $('#hero-title');
    MO.splitHero(title);
    setTimeout(function () { $$('.hero__title .ch').forEach(function (c) { c.classList.add('in'); }); }, 120);

    var a = $('#couplet-a'), b = $('#couplet-b');
    if (!a) return;
    var pool = SHER.slice();
    var i = Math.floor(Math.random() * pool.length);

    function show() {
      var s = pool[i % pool.length];
      a.textContent = s[0]; b.textContent = s[1];
      a.className = 'hero__couplet-line'; b.className = 'hero__couplet-line';
      void a.offsetWidth;
      a.classList.add('in'); b.classList.add('in');
      b.style.animationDelay = '.16s';
    }
    function next() {
      a.classList.remove('in'); b.classList.remove('in');
      a.classList.add('out'); b.classList.add('out');
      setTimeout(function () { i++; show(); }, 620);
    }
    show();
    if (!MO.reduced) setInterval(next, 6400);
    $('#hero-random').addEventListener('click', function () { openRandom(); });
  }

  /* =================================================================
     MARQUEE ROWS
     ================================================================= */
  function tickers() {
    var rows = $$('.ticker__row');
    if (!rows.length) return;
    var picks = SHER.slice();
    function fill(track, from, to) {
      var html = '';
      for (var i = from; i < to && i < picks.length; i++) {
        html += '<span class="tick">' + picks[i][0] + ' <b>·</b> ' + picks[i][1] +
          '</span><span class="tick tick__sep">✦</span>';
      }
      track.innerHTML = html;
    }
    fill($('#track-1'), 0, Math.ceil(picks.length / 2));
    fill($('#track-2'), Math.ceil(picks.length / 2), picks.length);
    MO.marquee(rows[0], .42);
    MO.marquee(rows[1], .28);
  }

  /* =================================================================
     STATS
     ================================================================= */
  function stats() {
    MO.countWhenVisible($('#stat-ghazal'), STATS.ghazal || 0);
    MO.countWhenVisible($('#stat-nazm'), STATS.nazmqata || 0);
    MO.countWhenVisible($('#stat-sher'), STATS.sher || 0);
    MO.countWhenVisible($('#stat-lines'), STATS.lines || 0);
    MO.countWhenVisible($('#stat-pages'), STATS.pages || 0);
    MO.countWhenVisible($('#foot-count'), STATS.total || 0);
    MO.countWhenVisible($('#foot-lines'), STATS.lines || 0);
    MO.countWhenVisible($('#foot-pages'), STATS.pages || 0);
  }

  /* =================================================================
     GRID
     ================================================================= */
  function matches(p) {
    if (state.kind !== 'all' && p.kind !== state.kind) return false;
    if (state.hideDup && p.dup) return false;
    if (!state.q) return true;
    var q = state.q;
    if (p.title.indexOf(q) > -1) return true;
    for (var i = 0; i < p.blocks.length; i++) {
      for (var j = 0; j < p.blocks[i].length; j++) {
        if (p.blocks[i][j].indexOf(q) > -1) return true;
      }
    }
    return false;
  }

  function cardHTML(p, n) {
    var second = (p.blocks[0] && p.blocks[0][1]) ? p.blocks[0][1] : '';
    var units = p.blocks.length;
    var unitWord = (p.kind === 'ghazal' || p.kind === 'sher') ? 'शेर' : 'बंद';
    return '<article class="card card--' + p.kind + (p.dup ? ' is-dup' : '') + '" data-id="' + p.id + '" data-cursor="card" tabindex="0" role="button">' +
      '<div class="card__top">' +
        '<span class="card__kind">' + (KIND_LABEL[p.kind] || p.kind) + '</span>' +
        (p.dup ? '<span class="card__dup" title="किताब में दोबारा छपी है">मुकर्रर</span>' : '') +
        '<span class="card__no">सफ़ा ' + dev(p.page) + '</span>' +
      '</div>' +
      '<h3 class="card__title">' + p.title + '</h3>' +
      (second ? '<p class="card__second">' + second + '</p>' : '') +
      '<div class="card__foot">' +
        '<span>' + dev(units) + ' ' + unitWord + '</span>' +
        '<span class="card__open">पढ़िए <svg viewBox="0 0 24 24" width="13" height="13"><path d="M5 12h13M13 6l6 6-6 6"/></svg></span>' +
      '</div>' +
    '</article>';
  }

  function render(animate) {
    var grid = $('#grid');
    state.list = ALL.filter(matches);
    $('#result-count').textContent = dev(state.list.length);
    $('#empty').hidden = state.list.length > 0;

    var html = '';
    state.list.forEach(function (p, i) { html += cardHTML(p, i + 1); });
    grid.innerHTML = html;

    $$('.card', grid).forEach(function (c, i) {
      c.setAttribute('data-delay', Math.min(i, 14) * 55);
      MO.observe(c);
      MO.bindTilt(c, 6);
      c.addEventListener('click', function () { open(c.getAttribute('data-id')); });
      c.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(c.getAttribute('data-id')); }
      });
    });
    if (animate === false) $$('.card', grid).forEach(function (c) { c.classList.add('is-in'); });
  }

  function fadeThenRender() {
    var grid = $('#grid');
    var cards = $$('.card', grid);
    if (MO.reduced || !cards.length) { render(); return; }
    cards.forEach(function (c, i) {
      c.style.transition = 'opacity .28s ease,transform .28s ease';
      c.style.transitionDelay = Math.min(i, 8) * 14 + 'ms';
      c.style.opacity = '0';
      c.style.transform = 'translateY(-10px) scale(.985)';
    });
    setTimeout(render, 230);
  }

  /* =================================================================
     CONTROLS
     ================================================================= */
  function controls() {
    var chips = $('#chips'), pill = $('#chips-pill');

    function movePill(btn) {
      pill.style.width = btn.offsetWidth + 'px';
      pill.style.transform = 'translateX(' + btn.offsetLeft + 'px)';
    }
    function sync() {
      var act = $('.chip.is-active', chips);
      if (act) movePill(act);
    }

    $$('.chip', chips).forEach(function (btn) {
      btn.addEventListener('click', function () {
        $$('.chip', chips).forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        movePill(btn);
        state.kind = btn.getAttribute('data-kind');
        fadeThenRender();
      });
    });
    // pill needs layout; run after fonts settle
    setTimeout(sync, 60);
    window.addEventListener('resize', sync, { passive: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(sync);

    var input = $('#search'), wrap = input.closest('.search'), t = null;
    input.addEventListener('input', function () {
      wrap.classList.toggle('has-val', !!input.value);
      clearTimeout(t);
      t = setTimeout(function () { state.q = input.value.trim(); fadeThenRender(); }, 190);
    });
    $('#search-clear').addEventListener('click', function () {
      input.value = ''; wrap.classList.remove('has-val');
      state.q = ''; fadeThenRender(); input.focus();
    });

    var dupBtn = $('#dup-toggle');
    dupBtn.addEventListener('click', function () {
      state.hideDup = !state.hideDup;
      dupBtn.classList.toggle('is-on', state.hideDup);
      dupBtn.setAttribute('aria-pressed', String(state.hideDup));
      fadeThenRender();
      toast(state.hideDup ? 'किताब की दोहराई हुई ग़ज़लें छुपा दीं' : 'मुकर्रर कलाम वापस आ गए');
    });
  }

  /* =================================================================
     READER
     ================================================================= */
  var reader = {};
  function initReader() {
    reader.el = $('#reader');
    reader.paper = $('#reader-paper');
    reader.body = $('#reader-body');
    reader.title = $('#reader-title');
    reader.kind = $('#reader-kind');
    reader.page = $('#reader-page');
    reader.dup = $('#reader-dup');
    reader.rail = $('#reader-rail');

    $('#reader-close').addEventListener('click', close);
    $('#reader-veil').addEventListener('click', close);
    $('#reader-next').addEventListener('click', function () { step(1); });
    $('#reader-prev').addEventListener('click', function () { step(-1); });
    $('#reader-copy').addEventListener('click', copy);

    reader.paper.addEventListener('scroll', function () {
      var p = reader.paper.scrollTop / Math.max(1, reader.paper.scrollHeight - reader.paper.clientHeight);
      reader.rail.style.width = (p * 100).toFixed(1) + '%';
    }, { passive: true });

    document.addEventListener('keydown', function (e) {
      if (!reader.el.classList.contains('is-open')) {
        if (e.key === '/' && document.activeElement !== $('#search')) { e.preventDefault(); $('#search').focus(); }
        return;
      }
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    });
  }

  function paint(p) {
    reader.kind.textContent = KIND_LABEL[p.kind] || p.kind;
    reader.page.textContent = 'सफ़ा ' + dev(p.page);
    reader.dup.hidden = !p.dup;
    reader.title.textContent = p.title;
    var html = '';
    p.blocks.forEach(function (b, bi) {
      html += '<div class="r-block">';
      if (p.kind === 'ghazal' && p.blocks.length > 1) html += '<span class="r-num">' + dev(bi + 1) + '</span>';
      b.forEach(function (l) { html += '<p class="r-line">' + l + '</p>'; });
      html += '</div>';
    });
    reader.body.innerHTML = html;
    reader.paper.scrollTop = 0;
    reader.rail.style.width = '0%';

    var lines = $$('.r-line', reader.body);
    if (MO.reduced) { lines.forEach(function (l) { l.classList.add('in'); }); return; }
    lines.forEach(function (l, i) {
      l.style.animationDelay = (140 + Math.min(i, 26) * 62) + 'ms';
      l.classList.add('in');
    });
  }

  function open(id) {
    var idx = state.list.findIndex(function (p) { return p.id === id; });
    var p;
    if (idx > -1) { state.openIndex = idx; p = state.list[idx]; }
    else {
      p = ALL.find(function (x) { return x.id === id; });
      state.openIndex = -1;
      if (!p) return;
    }
    paint(p);
    reader.el.classList.add('is-open');
    reader.el.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    $('#reader-close').focus({ preventScroll: true });
  }

  function close() {
    reader.el.classList.remove('is-open');
    reader.el.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
  }

  function step(dir) {
    if (!state.list.length) return;
    if (state.openIndex < 0) state.openIndex = 0;
    state.openIndex = (state.openIndex + dir + state.list.length) % state.list.length;
    paint(state.list[state.openIndex]);
  }

  function copy() {
    var p = state.list[state.openIndex] || ALL[0];
    if (!p) return;
    var txt = p.blocks.map(function (b) { return b.join('\n'); }).join('\n\n') + '\n\n— जॉन एलिया';
    var done = function () { toast('कलाम नक़ल हो गया'); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(done, fallback);
    } else fallback();

    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { toast('नक़ल नहीं हो सका'); }
      document.body.removeChild(ta);
    }
  }

  function openRandom() {
    var p = ALL[Math.floor(Math.random() * ALL.length)];
    open(p.id);
  }

  /* =================================================================
     MEHFIL CARD
     ================================================================= */
  function mehfil() {
    var card = $('#mehfil-card');
    if (!card) return;
    var a = $('.mehfil__a', card), b = $('.mehfil__b', card);
    var i = Math.floor(Math.random() * SHER.length);
    var flipped = false;

    function set() {
      var s = SHER[i % SHER.length];
      a.textContent = s[0]; b.textContent = s[1];
    }
    function next() {
      if (MO.reduced) { i++; set(); return; }
      flipped = !flipped;
      card.style.transition = 'transform .45s cubic-bezier(.65,0,.35,1)';
      card.style.transform = 'perspective(1200px) rotateY(' + (flipped ? -90 : 90) + 'deg) scale(.95)';
      setTimeout(function () {
        i++; set();
        card.style.transform = 'perspective(1200px) rotateY(' + (flipped ? 90 : -90) + 'deg) scale(.95)';
        requestAnimationFrame(function () {
          card.style.transform = 'perspective(1200px) rotateY(0) scale(1)';
        });
      }, 450);
    }
    set();
    $('#mehfil-next').addEventListener('click', function (e) { e.stopPropagation(); next(); });
    card.addEventListener('click', next);
    MO.bindTilt(card, 5);
    MO.floaters($('#floaters'), ['शौक़', 'रंज', 'ख़ुशबू', 'तन्हाई', 'गुमाँ', 'वस्ल', 'हिज्र', 'ज़ात', 'सुख़न']);
  }

  /* =================================================================
     THEME
     ================================================================= */
  function theme() {
    var root = document.documentElement;
    var saved = null;
    try { saved = localStorage.getItem('jaun-theme'); } catch (e) { }
    if (saved) root.setAttribute('data-theme', saved);
    $('#theme-btn').addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'day' ? 'night' : 'day';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('jaun-theme', next); } catch (e) { }
      toast(next === 'day' ? 'दिन की रौशनी' : 'रात का सफ़ा');
    });
  }

  /* =================================================================
     TOAST
     ================================================================= */
  var toastT = null;
  function toast(msg) {
    var el = $('#toast');
    el.textContent = msg;
    el.classList.add('is-on');
    clearTimeout(toastT);
    toastT = setTimeout(function () { el.classList.remove('is-on'); }, 2100);
  }

  /* =================================================================
     MISC
     ================================================================= */
  function misc() {
    $('#shuffle-btn').addEventListener('click', openRandom);
    $('#totop').addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: MO.reduced ? 'auto' : 'smooth' });
    });
  }

  /* =================================================================
     BOOT
     ================================================================= */
  function boot() {
    document.body.classList.add('is-locked');
    MO.boot();
    hero();
    tickers();
    render();
    controls();
    initReader();
    mehfil();
    theme();
    stats();
    misc();
    preloader();
    // eslint-disable-next-line no-console
    console.log('%cदीवान-ए-जॉन', 'color:#d9a84e;font:600 15px sans-serif',
      '· ' + STATS.total + ' कलाम · ' + STATS.lines + ' मिस्रे');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
