/* SK Studio — motion layer for salmankhan.services
   Concept "The Signal": every dollar, traceable to revenue. Untracked data is noise; measurement is a lens
   that resolves it into clean green figures.
   Loop owners: Noise (hero canvas rAF, paused off-screen / hidden tab), Pointer (one rAF for portrait +
   magnetic CTAs), Marquee (scroll velocity -> playbackRate), Reveal (IntersectionObserver).
   Everything renders fully without this file; reduced motion gets final states and no loops. */
(function () {
  'use strict';
  var root = document.documentElement;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia && matchMedia('(pointer: fine)').matches;
  var cfg = window.SKS || {};

  /* ---------- 1. Brief form: real submission (overrides the theme's mailto draft) ---------- */
  var form = document.getElementById('brief-form');
  if (form && cfg.ajax) {
    var status = document.createElement('p');
    status.className = 'sks-status';
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    form.appendChild(status);

    window.addEventListener('submit', function (e) {
      if (e.target !== form) return;
      e.preventDefault();
      e.stopImmediatePropagation(); // the theme's mailto handler never runs
      if (!form.reportValidity()) return;
      var btn = form.querySelector('button[type="submit"]');
      var label = btn ? btn.textContent : '';
      if (btn) { btn.disabled = true; btn.textContent = 'Sending…'; }
      status.textContent = '';
      var data = new FormData(form);
      data.set('action', 'sks_brief');
      fetch(cfg.ajax, { method: 'POST', body: data, credentials: 'same-origin' })
        .then(function (r) { return r.json().catch(function () { return { success: false }; }); })
        .then(function (res) {
          if (res && res.success) {
            var name = (form.querySelector('#f-name') || {}).value || '';
            var done = document.createElement('div');
            done.className = 'sks-done';
            done.setAttribute('tabindex', '-1');
            done.innerHTML = '<p class="sks-done-k">Brief received</p>' +
              '<p class="sks-done-h">Thank you' + (name ? ', ' + escapeHtml(name.split(' ')[0]) : '') + '. <em>I’ll reply within one working day.</em></p>' +
              '<p class="sks-done-p">I read every brief myself and come to the call with a view already formed. In a hurry? <a class="link" href="' + (cfg.wa || '#') + '">WhatsApp me</a>.</p>';
            form.replaceWith(done);
            done.focus({ preventScroll: true });
            if (window.dataLayer) window.dataLayer.push({ event: 'generate_lead', form_id: 'brief-form' });
            if (typeof window.gtag === 'function') window.gtag('event', 'generate_lead', { form_id: 'brief-form' });
          } else {
            throw new Error((res && res.data && res.data.message) || 'error');
          }
        })
        .catch(function (err) {
          if (btn) { btn.disabled = false; btn.textContent = label; }
          var msg = err && err.message && err.message !== 'error' && err.message.indexOf('fetch') === -1 ? err.message : 'That didn’t go through.';
          status.innerHTML = escapeHtml(msg) + ' Please try again, or <a class="link" href="' + (cfg.wa || '#') + '">WhatsApp me</a>.';
        });
    }, true);
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }

  if (reduce) { root.classList.add('sks-ready'); return; }

  /* ---------- 2. Word-mask split (headline on load, section headings on scroll) ---------- */
  function split(el) {
    if (!el || el.dataset.sksSplit) return 0;
    el.dataset.sksSplit = '1';
    if (!el.getAttribute('aria-label')) el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    var n = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          var parts = c.textContent.split(/(\s+)/);
          var frag = document.createDocumentFragment();
          parts.forEach(function (p) {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
            var o = document.createElement('span'); o.className = 'sks-wd'; o.setAttribute('aria-hidden', 'true');
            var i = document.createElement('span'); i.textContent = p; i.style.setProperty('--w', n++);
            o.appendChild(i); frag.appendChild(o);
          });
          c.replaceWith(frag);
        } else if (c.nodeType === 1 && c.tagName !== 'BR') {
          walk(c);
        }
      });
    })(el);
    el.classList.add('sks-split');
    return n;
  }

  var h1 = document.querySelector('.hero h1');
  if (h1 && !h1.dataset.sksSplit) { // normally already split by the inline footer script
    var words = split(h1);
    h1.style.setProperty('--words', words);
    requestAnimationFrame(function () { requestAnimationFrame(function () { h1.classList.add('sks-in'); }); });
  }
  root.classList.add('sks-ready');

  var heads = document.querySelectorAll('main h2, .footer-big');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('sks-in');
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.2 });
    heads.forEach(function (h) {
      if (h.closest('.hero')) return;
      var r = h.getBoundingClientRect();
      split(h);
      if (r.top < innerHeight && r.bottom > 0) { h.classList.add('sks-in'); return; }
      io.observe(h);
    });
  }

  /* ---------- 3. Noise -> signal canvas in the hero ---------- */
  var hero = document.querySelector('.hero');
  if (hero && document.createElement('canvas').getContext) noise(hero);

  function noise(host) {
    var canvas = document.createElement('canvas');
    canvas.className = 'sks-noise';
    canvas.setAttribute('aria-hidden', 'true');
    host.insertBefore(canvas, host.firstChild);
    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    var GLYPHS = '0123456789$%.,×+−'.split('');
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    var cell = 22, cols = 0, rows = 0, grid = [], w = 0, h = 0;
    var lens = { x: 0, y: 0, tx: 0, ty: 0, r: 150, user: false };
    var running = false, visible = true, raf = 0, t0 = performance.now(), last = 0;
    var frameGap = fine ? 0 : 33; // ~30 fps on touch devices

    function size() {
      w = host.clientWidth; h = host.clientHeight;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cell = w < 700 ? 18 : 22;
      cols = Math.ceil(w / cell) + 1; rows = Math.ceil(h / cell) + 1;
      grid = [];
      for (var i = 0; i < cols * rows; i++) grid.push({ g: GLYPHS[(Math.random() * GLYPHS.length) | 0], n: Math.random() * 400 });
      lens.r = Math.max(100, Math.min(w, h) * 0.19);
      if (!lens.user) { lens.x = lens.tx = w * (w > 860 ? 0.53 : 0.5); lens.y = lens.ty = h * (w > 860 ? 0.42 : 0.86); }
      draw(performance.now());
    }

    function draw(now) {
      var t = (now - t0) / 1000;
      if (!lens.user) {
        // idle lens wanders the open space between headline and portrait (desktop) or below the copy (mobile)
        lens.tx = w * (w > 860 ? 0.53 + 0.09 * Math.sin(t * 0.21) : 0.5 + 0.3 * Math.sin(t * 0.21));
        lens.ty = h * (w > 860 ? 0.42 + 0.26 * Math.sin(t * 0.29 + 1.3) : 0.86 + 0.08 * Math.sin(t * 0.29 + 1.3));
      }
      lens.x += (lens.tx - lens.x) * 0.085;
      lens.y += (lens.ty - lens.y) * 0.085;
      ctx.clearRect(0, 0, w, h);
      ctx.font = '500 ' + Math.round(cell * 0.56) + 'px "JetBrains Mono", ui-monospace, monospace';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      var r2 = lens.r * lens.r;
      for (var y = 0; y < rows; y++) {
        for (var x = 0; x < cols; x++) {
          var k = grid[y * cols + x];
          var px = x * cell + cell / 2, py = y * cell + cell / 2;
          var dx = px - lens.x, dy = py - lens.y, d2 = dx * dx + dy * dy;
          if (Math.random() < 0.012) k.g = GLYPHS[(Math.random() * GLYPHS.length) | 0];
          if (d2 < r2) {
            var f = 1 - Math.sqrt(d2) / lens.r;
            ctx.fillStyle = 'rgba(46,229,155,' + (0.16 + f * 0.46).toFixed(3) + ')';
            ctx.fillText(k.g === '×' || k.g === '−' || k.g === '+' ? '1' : k.g, px, py);
          } else {
            var fl = 0.035 + 0.06 * (0.5 + 0.5 * Math.sin(t * 1.6 + k.n));
            ctx.fillStyle = 'rgba(200,210,204,' + fl.toFixed(3) + ')';
            ctx.fillText(k.g, px + Math.sin(t + k.n) * 0.6, py);
          }
        }
      }
      ctx.strokeStyle = 'rgba(46,229,155,.5)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(lens.x, lens.y, lens.r, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(lens.x - lens.r - 14, lens.y); ctx.lineTo(lens.x - lens.r + 8, lens.y);
      ctx.moveTo(lens.x + lens.r - 8, lens.y); ctx.lineTo(lens.x + lens.r + 14, lens.y);
      ctx.moveTo(lens.x, lens.y - lens.r - 14); ctx.lineTo(lens.x, lens.y - lens.r + 8);
      ctx.moveTo(lens.x, lens.y + lens.r - 8); ctx.lineTo(lens.x, lens.y + lens.r + 14);
      ctx.stroke();
      ctx.font = '500 10px "JetBrains Mono", ui-monospace, monospace'; ctx.textAlign = 'left';
      ctx.fillStyle = 'rgba(46,229,155,.8)';
      var lx = lens.x + lens.r * 0.72 + 10, ly = lens.y - lens.r * 0.72;
      if (lx + 160 > w) { ctx.textAlign = 'right'; lx = lens.x - lens.r * 0.72 - 10; }
      ctx.fillText('SIGNAL · DEDUPLICATED', lx, ly);
    }

    function loop(now) {
      if (now - last >= frameGap) { draw(now); last = now; }
      raf = running ? requestAnimationFrame(loop) : 0;
    }
    function start() { if (running || !visible || document.hidden) return; running = true; raf = requestAnimationFrame(loop); }
    function stop() { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; }

    if (fine) {
      host.addEventListener('pointermove', function (e) {
        var r = host.getBoundingClientRect();
        lens.user = true; lens.tx = e.clientX - r.left; lens.ty = e.clientY - r.top;
      });
      host.addEventListener('pointerleave', function () { lens.user = false; });
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { visible = en[0].isIntersecting; visible ? start() : stop(); }).observe(host);
    }
    document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
    var rt, lastW = 0;
    window.addEventListener('resize', function () {
      clearTimeout(rt);
      rt = setTimeout(function () { if (host.clientWidth !== lastW || !fine) { lastW = host.clientWidth; size(); } }, 150);
    });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(size);
    lastW = host.clientWidth;
    size(); start();
    requestAnimationFrame(function () { canvas.classList.add('sks-on'); });
  }

  /* ---------- 4. Pointer: portrait depth + magnetic CTAs (one rAF) ---------- */
  if (fine) {
    var img = document.querySelector('.hero-portrait img');
    var pt = { x: 0, y: 0, tx: 0, ty: 0 }, ptRaf = 0;
    if (img && hero) {
      hero.addEventListener('pointermove', function (e) {
        var r = hero.getBoundingClientRect();
        pt.tx = ((e.clientX - r.left) / r.width - 0.5) * -14;
        pt.ty = ((e.clientY - r.top) / r.height - 0.5) * -8;
        if (!ptRaf) ptRaf = requestAnimationFrame(tick);
      });
      hero.addEventListener('pointerleave', function () { pt.tx = 0; pt.ty = 0; if (!ptRaf) ptRaf = requestAnimationFrame(tick); });
    }
    function tick() {
      pt.x += (pt.tx - pt.x) * 0.1; pt.y += (pt.ty - pt.y) * 0.1;
      img.style.translate = pt.x.toFixed(2) + 'px ' + pt.y.toFixed(2) + 'px';
      ptRaf = Math.abs(pt.tx - pt.x) + Math.abs(pt.ty - pt.y) > 0.05 ? requestAnimationFrame(tick) : 0;
    }

    document.querySelectorAll('.btn a, .sk-pbtn a, #brief-form button[type="submit"]').forEach(function (b) {
      b.classList.add('sks-mag');
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect();
        var mx = (e.clientX - (r.left + r.width / 2)) / r.width;
        var my = (e.clientY - (r.top + r.height / 2)) / r.height;
        b.style.translate = (mx * 10).toFixed(1) + 'px ' + (my * 8).toFixed(1) + 'px';
      });
      b.addEventListener('pointerleave', function () { b.style.translate = ''; });
    });
  }

  /* ---------- 5. Brand marquee follows scroll speed ---------- */
  var track = document.querySelector('.marquee-track');
  if (track && track.getAnimations) {
    var lastY = scrollY, boost = 0, mRaf = 0;
    window.addEventListener('scroll', function () {
      var dy = Math.abs(scrollY - lastY); lastY = scrollY;
      boost = Math.min(5, boost + dy * 0.03);
      if (!mRaf) mRaf = requestAnimationFrame(mTick);
    }, { passive: true });
    function mTick() {
      boost *= 0.92;
      track.getAnimations().forEach(function (a) { a.playbackRate = 1 + boost; });
      mRaf = boost > 0.02 ? requestAnimationFrame(mTick) : 0;
      if (!mRaf) track.getAnimations().forEach(function (a) { a.playbackRate = 1; });
    }
  }
})();
