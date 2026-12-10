/* salmankhan.services v2 — "The Signal"
   Progressive enhancement only: every page is complete without this file.
   Loop owners: Noise (hero canvas rAF), Plot (one rAF-throttled scroll reader),
   Reveal (IntersectionObserver), count() (per element, stops when done). */
(function () {
  'use strict';
  var root = document.documentElement;
  var mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var reduce = mq.matches;
  root.classList.add('js');

  /* ---------- brief form: drafts an email (swap for a form backend when hosted) ---------- */
  var form = document.getElementById('brief-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.reportValidity && !form.reportValidity()) return;
      var v = function (id) { var el = document.getElementById(id); return el && el.value ? el.value : '—'; };
      var body = [
        'Name: ' + v('f-name'),
        'Email: ' + v('f-email'),
        'Website or company: ' + v('f-company'),
        'Market: ' + v('f-market'),
        'Monthly ad budget: ' + v('f-budget'),
        'Needs help with: ' + v('f-help'),
        '',
        'Goal and preferred call time:',
        v('f-goal')
      ].join('\n');
      var href = 'mailto:Salmankhan1@outlook.com'
        + '?subject=' + encodeURIComponent('Strategy call request — ' + v('f-name'))
        + '&body=' + encodeURIComponent(body);
      form.classList.remove('sent'); void form.offsetWidth; form.classList.add('sent');
      var link = document.getElementById('brief-link');
      if (link) link.setAttribute('href', href);
      var done = document.getElementById('brief-done');
      if (done) { done.hidden = false; done.setAttribute('tabindex', '-1'); done.focus({ preventScroll: true }); }
      window.location.href = href;
    });
  }

  /* ---------- header: solid after hero, colour follows the section under it, hides on scroll down ---------- */
  var bar = document.querySelector('.topbar');
  var menuBtn = document.querySelector('.menu-btn');
  if (menuBtn && bar) {
    menuBtn.addEventListener('click', function () {
      var open = bar.classList.toggle('menu-open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && bar.classList.contains('menu-open')) { bar.classList.remove('menu-open'); menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.focus(); }
    });
  }
  var darks = [].slice.call(document.querySelectorAll('.dark, .footer'));
  var lastY = window.scrollY;
  var progress = document.createElement('div');
  progress.className = 'progress'; progress.setAttribute('aria-hidden', 'true');
  progress.innerHTML = '<i></i>';
  document.body.appendChild(progress);
  var pfill = progress.firstChild;

  function headerTick() {
    var y = window.scrollY;
    var h = root.scrollHeight - window.innerHeight;
    pfill.style.setProperty('--s', h > 0 ? (y / h).toFixed(4) : 0);
    if (!bar) return;
    bar.classList.toggle('solid', y > 40);
    var probe = 34, overDark = false;
    for (var i = 0; i < darks.length; i++) {
      var r = darks[i].getBoundingClientRect();
      if (r.top <= probe && r.bottom > probe) { overDark = true; break; }
    }
    bar.classList.toggle('over-dark', overDark);
    if (!bar.classList.contains('menu-open') && !reduce) bar.classList.toggle('hide', y > lastY && y > 500);
    lastY = y;
  }

  /* ---------- one scroll reader for header + plotted chart ---------- */
  var ticking = false;
  var plot = initPlot();
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { ticking = false; headerTick(); if (plot) plot(); trackTick(); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  headerTick(); if (plot) plot(); trackTick();

  function trackTick() {
    var tr = document.querySelector('.rows.track'); if (!tr) return;
    var r = tr.getBoundingClientRect(), p = (innerHeight * .6 - r.top) / r.height;
    tr.style.setProperty('--h', r.height + 'px');
    tr.style.setProperty('--p', Math.max(0, Math.min(1, p)).toFixed(4));
  }

  /* ---------- hero entrance ---------- */
  var hero = document.querySelector('.hero, .pagehead, .step-hero');
  if (hero) {
    hero.querySelectorAll('.ln > span').forEach(function (s, i) { s.parentNode.style.setProperty('--i', i); });
    requestAnimationFrame(function () { requestAnimationFrame(function () { hero.classList.add('ready'); }); });
  }

  /* ---------- noise -> signal canvas ---------- */
  document.querySelectorAll('canvas.noise').forEach(function (c) { noise(c); });

  function noise(canvas) {
    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    var GLYPHS = '0123456789$%.,×+−'.split('');
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    var cell = 22, cols = 0, rows = 0, grid = [], w = 0, h = 0;
    var lens = { x: 0, y: 0, tx: 0, ty: 0, r: 150, user: false };
    var running = false, visible = true, raf = 0, t0 = performance.now();
    var fine = window.matchMedia && window.matchMedia('(pointer: fine)').matches;

    function size() {
      var r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cell = w < 700 ? 18 : 22;
      cols = Math.ceil(w / cell) + 1; rows = Math.ceil(h / cell) + 1;
      grid = [];
      for (var i = 0; i < cols * rows; i++) grid.push({ g: GLYPHS[(Math.random() * GLYPHS.length) | 0], a: Math.random(), n: Math.random() * 400 });
      lens.r = Math.max(110, Math.min(w, h) * .2);
      if (!lens.user) { lens.x = lens.tx = w * .5; lens.y = lens.ty = h * .42; }
      draw(performance.now());
    }

    function draw(now) {
      var t = (now - t0) / 1000;
      if (!lens.user && !reduce) {
        lens.tx = w * (.5 + .14 * Math.sin(t * .23));
        lens.ty = h * (.45 + .2 * Math.sin(t * .31 + 1.3));
      }
      lens.x += (lens.tx - lens.x) * (reduce ? 1 : .085);
      lens.y += (lens.ty - lens.y) * (reduce ? 1 : .085);
      ctx.clearRect(0, 0, w, h);
      ctx.font = '500 ' + Math.round(cell * .56) + 'px "JetBrains Mono", ui-monospace, monospace';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      var r2 = lens.r * lens.r;
      for (var y = 0; y < rows; y++) {
        for (var x = 0; x < cols; x++) {
          var k = grid[y * cols + x];
          var px = x * cell + cell / 2, py = y * cell + cell / 2;
          var dx = px - lens.x, dy = py - lens.y, d2 = dx * dx + dy * dy;
          if (!reduce && Math.random() < .012) k.g = GLYPHS[(Math.random() * GLYPHS.length) | 0];
          if (d2 < r2) {
            var f = 1 - Math.sqrt(d2) / lens.r;
            ctx.fillStyle = 'rgba(46,229,155,' + (.25 + f * .75).toFixed(3) + ')';
            ctx.fillText(k.g === '×' || k.g === '−' || k.g === '+' ? '1' : k.g, px, py);
          } else {
            var fl = .05 + .08 * (0.5 + 0.5 * Math.sin(t * 1.6 + k.n));
            ctx.fillStyle = 'rgba(200,210,204,' + (reduce ? .07 : fl).toFixed(3) + ')';
            ctx.fillText(k.g, px + (reduce ? 0 : Math.sin(t + k.n) * .6), py);
          }
        }
      }
      // lens ring + crosshair + label
      ctx.strokeStyle = 'rgba(46,229,155,.55)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(lens.x, lens.y, lens.r, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(lens.x - lens.r - 14, lens.y); ctx.lineTo(lens.x - lens.r + 8, lens.y);
      ctx.moveTo(lens.x + lens.r - 8, lens.y); ctx.lineTo(lens.x + lens.r + 14, lens.y);
      ctx.moveTo(lens.x, lens.y - lens.r - 14); ctx.lineTo(lens.x, lens.y - lens.r + 8);
      ctx.stroke();
      ctx.font = '500 10px "JetBrains Mono", ui-monospace, monospace'; ctx.textAlign = 'left';
      ctx.fillStyle = 'rgba(46,229,155,.85)';
      var lx = lens.x + lens.r * .72 + 8, ly = lens.y - lens.r * .72;
      if (lx + 150 > w) { ctx.textAlign = 'right'; lx = lens.x - lens.r * .72 - 8; }
      ctx.fillText('SIGNAL · DEDUPLICATED', lx, ly);
    }

    function loop(now) { draw(now); raf = running ? requestAnimationFrame(loop) : 0; }
    function start() { if (reduce || running || !visible || document.hidden) return; running = true; raf = requestAnimationFrame(loop); }
    function stop() { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; }

    var host = canvas.parentElement;
    if (fine && !reduce) {
      host.addEventListener('pointermove', function (e) {
        var r = canvas.getBoundingClientRect();
        lens.user = true; lens.tx = e.clientX - r.left; lens.ty = e.clientY - r.top;
      });
      host.addEventListener('pointerleave', function () { lens.user = false; });
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { visible = en[0].isIntersecting; visible ? start() : stop(); }).observe(canvas);
    }
    document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
    var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(size, 150); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(size);
    size(); start();
  }

  /* ---------- the plotted case: ROAS 1.4x -> 3.8x while spend $18K -> $55K ---------- */
  function initPlot() {
    var sec = document.querySelector('.plot-scroll');
    if (!sec) return null;
    var line = sec.querySelector('.roas-line'), area = sec.querySelector('.spend-clip'),
        dotB = sec.querySelector('.dot-b-g'), cursor = sec.querySelector('.cursor'),
        vR = sec.querySelector('[data-roas]'), vS = sec.querySelector('[data-spend]'),
        bar = sec.querySelector('.plot-progress');
    var L = line.getTotalLength ? line.getTotalLength() : 0;
    line.style.strokeDasharray = L + ' ' + L;
    // chart geometry (matches the SVG): x 80..760, ROAS y = 470 - roas*105
    var X0 = 80, X1 = 760;
    var mobile = window.matchMedia('(max-width: 860px)');
    var mobileDone = false;

    function render(p) {
      p = Math.max(0, Math.min(1, p));
      var e = p; // linear by design: the line is an interpolation between two readings
      line.style.strokeDashoffset = (L * (1 - e)).toFixed(1);
      area.setAttribute('width', ((X1 - X0) * e).toFixed(1));
      var x = X0 + (X1 - X0) * e;
      cursor.setAttribute('x1', x); cursor.setAttribute('x2', x);
      dotB.style.opacity = e > .98 ? 1 : 0;
      vR.textContent = (1.4 + 2.4 * e).toFixed(1) + '×';
      vS.textContent = '$' + Math.round(18 + 37 * e) + 'K';
      if (bar) bar.style.setProperty('--p', e.toFixed(3));
    }

    if (reduce) { render(1); return null; }

    // mobile: draw once when it comes into view (no sticky stage)
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) {
        if (!mobile.matches || mobileDone || !en[0].isIntersecting) return;
        mobileDone = true;
        var s = null;
        (function step(ts) { if (!s) s = ts; var p = Math.min(1, (ts - s) / 2200); render(1 - Math.pow(1 - p, 3)); if (p < 1) requestAnimationFrame(step); })(performance.now());
      }, { threshold: .35 }).observe(sec);
    }
    render(mobile.matches ? 0 : 0);
    return function () {
      if (mobile.matches) { if (!mobileDone) render(0); return; }
      var r = sec.getBoundingClientRect();
      var span = r.height - window.innerHeight;
      render(span > 0 ? (-r.top) / (span * .85) : 1);
    };
  }

  /* ---------- record filters (all rows/cases are visible without JS) ---------- */
  var filters = document.querySelector('.filters');
  if (filters) {
    filters.hidden = false;
    filters.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var key = b.getAttribute('data-filter');
      filters.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      document.querySelectorAll('[data-judge]').forEach(function (el) {
        var on = key === 'all' || el.getAttribute('data-judge') === key;
        el.classList.toggle('off', !on);
      });
      document.querySelectorAll('.chapter[data-chapter]').forEach(function (ch) {
        ch.hidden = !(key === 'all' || ch.getAttribute('data-chapter') === key);
      });
      var live = document.getElementById('filter-status');
      if (live) live.textContent = b.firstChild.textContent.trim() + ' accounts shown';
    });
  }

  /* ---------- leak calculator ---------- */
  var lc = document.getElementById('leakcalc');
  if (lc) {
    var sp = lc.querySelector('#lc-spend'), ms = lc.querySelector('#lc-miss');
    var usd = function (n) { return '$' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','); };
    var calcRun = function () {
      var s = +sp.value, m = +ms.value / 100, month = s * m;
      lc.querySelector('#lc-spend-out').textContent = usd(s);
      lc.querySelector('#lc-miss-out').textContent = ms.value + '%';
      lc.querySelector('#lc-month').textContent = usd(month);
      lc.querySelector('#lc-year').textContent = usd(month * 12);
      lc.querySelector('.lc-drip').style.setProperty('--d', (3.6 - m * 5).toFixed(2) + 's');
      lc.querySelector('.lc-drip').style.opacity = m === 0 ? 0 : 1;
    };
    sp.addEventListener('input', calcRun); ms.addEventListener('input', calcRun); calcRun();
  }

  /* ---------- reveals + counters ---------- */
  if (reduce || !('IntersectionObserver' in window)) {
    root.classList.add('static');
    document.querySelectorAll('.redacted-line').forEach(function (el) { el.classList.add('cover'); });
    return;
  }

  var groups = ['.figures > .figure', '.readout > div', '.specimens > .specimen', '.defs > .def', '.areas > .area',
    '.steps > .step', '.pipeline > .stage', '.price-row', '.rows > .row', '.cases > .case', '.channels > .channel',
    '.client-group', '.faq > details', '.reveal-me', '.chapter-head', '.tiles'];
  document.querySelectorAll('.beat .card').forEach(function (el) { el.classList.add('reveal-card'); });
  groups.forEach(function (sel) {
    var i = 0;
    document.querySelectorAll(sel).forEach(function (el) {
      if (el.closest('.hero')) return;
      el.classList.add('reveal'); el.style.setProperty('--i', i++ % 6);
    });
  });

  var numRe = /^([^\d]*)([\d,]+(?:\.\d+)?)(.*)$/;
  function count(el) {
    if (!el || el.dataset.counted) return;
    el.dataset.counted = '1';
    var text = el.textContent.trim();
    if (text.indexOf('→') !== -1) return;
    var m = text.match(numRe); if (!m) return;
    var target = parseFloat(m[2].replace(/,/g, '')); if (isNaN(target)) return;
    var dec = (m[2].split('.')[1] || '').length, commas = m[2].indexOf(',') !== -1, s = null, dur = 1400;
    function fmt(n) { var x = n.toFixed(dec); if (commas) x = x.replace(/\B(?=(\d{3})+(?!\d))/g, ','); return m[1] + x + m[3]; }
    (function step(ts) {
      if (!s) s = ts; var p = Math.min(1, (ts - s) / dur), e = 1 - Math.pow(1 - p, 4);
      el.textContent = fmt(target * e);
      if (p < 1) requestAnimationFrame(step); else el.textContent = text;
    })(performance.now());
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      // reveal on entry, and anything already scrolled past (fast scroll / anchor jumps)
      if (!en.isIntersecting && en.boundingClientRect.top > 0) return;
      show(en.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: .12 });
  function show(el) {
    if (el.classList.contains('in')) return;
    el.classList.add('in');
    el.querySelectorAll('[data-count]').forEach(count);
    if (el.hasAttribute('data-count')) count(el);
    io.unobserve(el);
  }
  var watched = [].slice.call(document.querySelectorAll('.reveal, .pipeline, .steps, .portrait, .redacted-line, .beat .card'));
  watched.forEach(function (el) { io.observe(el); });
  // safety net: after scrolling settles, show anything that is on or above the screen
  var sweepT;
  window.addEventListener('scroll', function () {
    clearTimeout(sweepT);
    sweepT = setTimeout(function () {
      var limit = window.innerHeight * .92;
      watched = watched.filter(function (el) {
        if (el.classList.contains('in')) return false;
        if (el.getBoundingClientRect().top < limit && !el.closest('[hidden]')) { show(el); return false; }
        return true;
      });
    }, 180);
  }, { passive: true });

  // hero readout counts after the headline lands
  var ro = document.querySelector('.hero .readout');
  if (ro) setTimeout(function () { ro.querySelectorAll('[data-count]').forEach(count); }, 900);

  // discretion: the bars cover the client, never the method
  var redIO = new IntersectionObserver(function (en) {
    en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('cover'); redIO.unobserve(x.target); } });
  }, { threshold: .6 });
  document.querySelectorAll('.redacted-line').forEach(function (el) { redIO.observe(el); });
})();
