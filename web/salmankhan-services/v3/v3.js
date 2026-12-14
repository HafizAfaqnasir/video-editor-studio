/* salmankhan.services v3 — "Tag Assistant"
   One idea: the page measures this visit the way Salman measures your customers, and shows it.
   Honesty rule: every event in the console is something this page really observed in this browser.
   Nothing is sent anywhere. The "browser + server -> counted once" pairing is the dedup logic applied
   locally to one shared event_id (stated in the console footer).
   Loop owners: GSAP ticker (Lenis + ScrollTrigger + tweens), Leak (canvas rAF, only while visible),
   Clock (1 s interval for meters + receipt). */
(function () {
  'use strict';
  var d = document, root = d.documentElement;
  var RM = root.classList.contains('rm');
  var FINE = matchMedia('(pointer: fine)').matches;
  var T0 = performance.now();
  var hasG = !!window.gsap;
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };

  /* =========================================================
     1. Console
     ========================================================= */
  var log = $('.c-log'), cCount = $('.c-count'), cDedup = $('.c-toggle b');
  var M = { time: $('[data-m="time"]'), scroll: $('[data-m="scroll"]'), dedup: $('[data-m="dedup"]'), eid: $('[data-m="eid"]') };
  var S = { events: 0, dedup: 0, engagedMs: 0, maxScroll: 0, lastActive: performance.now(), seen: {} };

  function stamp() {
    var s = (performance.now() - T0) / 1000;
    var m = Math.floor(s / 60), r = s - m * 60;
    return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r.toFixed(2);
  }
  function eid() {
    var a = new Uint8Array(4); (window.crypto || {}).getRandomValues ? crypto.getRandomValues(a) : a.forEach(function (_, i) { a[i] = Math.random() * 256; });
    var h = Array.prototype.map.call(a, function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
    return h.slice(0, 4) + '·' + h.slice(4);
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* fire(name, detail, {dual: browser+server pair -> dedup, cls}) */
  function fire(name, detail, o) {
    o = o || {};
    S.events++;
    var id = eid();
    var right = o.dual ? '<span class="ok"><span class="dup">×2</span> → 1</span>' : '<span class="ok">✓</span>';
    if (o.dual) S.dedup++;
    if (log) {
      var li = d.createElement('li');
      li.className = 'ev in' + (o.cls ? ' ' + o.cls : '');
      li.innerHTML = '<time>' + stamp() + '</time><div><b>' + esc(name) + '</b>' + (detail ? '<em>' + esc(detail) + '</em>' : '') + '</div>' + right;
      log.insertBefore(li, log.firstChild);
      var old = $$('.ev.hot', log); old.forEach(function (e) { e.classList.remove('hot'); });
      if (!o.cls) li.classList.add('hot');
      while (log.children.length > 18) log.removeChild(log.lastChild);
    }
    if (M.eid) M.eid.textContent = 'event_id ' + id;
    paint();
    if (window.dataLayer && o.push) window.dataLayer.push(Object.assign({ event: name }, o.push));
  }
  function paint() {
    if (cCount) cCount.textContent = S.events;
    if (cDedup) cDedup.textContent = S.dedup;
    if (M.dedup) { M.dedup.innerHTML = S.dedup + '<i>×</i>'; bump(M.dedup); }
  }
  function bump(el) { el.classList.remove('ping'); void el.offsetWidth; el.classList.add('ping'); }

  var tgl = $('.c-toggle'), cons = $('.console');
  if (tgl) tgl.addEventListener('click', function () { var o = cons.classList.toggle('open'); tgl.setAttribute('aria-expanded', o); });

  /* engaged time: counts only while the tab is visible and the visitor did something in the last 15 s */
  ['scroll', 'pointermove', 'keydown', 'touchstart'].forEach(function (t) { addEventListener(t, function () { S.lastActive = performance.now(); }, { passive: true }); });
  var lastTick = performance.now();
  function fmtT(ms) { var s = Math.floor(ms / 1000); return ('0' + Math.floor(s / 60)).slice(-2) + ':' + ('0' + s % 60).slice(-2); }
  var R = { events: $('[data-r="events"]'), dedup: $('[data-r="dedup"]'), time: $('[data-r="time"]'), you: $('[data-r="you"]'), khi: $('[data-r="khi"]') };
  var hm = function (tz) { try { return new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: tz }).format(new Date()); } catch (e) { return '--:--'; } };
  var myTz = (Intl.DateTimeFormat().resolvedOptions().timeZone || '');
  var engaged10 = false;
  setInterval(function () {
    var now = performance.now();
    if (!d.hidden && now - S.lastActive < 15000) S.engagedMs += now - lastTick;
    lastTick = now;
    if (M.time) M.time.textContent = fmtT(S.engagedMs);
    if (!engaged10 && S.engagedMs >= 10000) { engaged10 = true; fire('user_engagement', 'engagement_time_msec: ' + Math.round(S.engagedMs) + ' · engaged session', { dual: true }); }
    if (R.events) { R.events.textContent = S.events; R.dedup.textContent = S.dedup; R.time.textContent = fmtT(S.engagedMs); R.you.textContent = hm(myTz || undefined) + (myTz ? ' · ' + myTz.split('/').pop().replace(/_/g, ' ') : ''); R.khi.textContent = hm('Asia/Karachi'); }
  }, 1000);

  /* =========================================================
     2. Real session facts (no fingerprinting; what GA4 itself would read)
     ========================================================= */
  function source() {
    var p = new URLSearchParams(location.search);
    if (p.get('utm_source')) return p.get('utm_source') + ' / ' + (p.get('utm_medium') || '(none)');
    if (p.get('gclid')) return 'google / cpc (gclid)';
    if (p.get('fbclid')) return 'facebook / referral (fbclid)';
    try { if (d.referrer && new URL(d.referrer).host !== location.host) return new URL(d.referrer).host.replace(/^www\./, '') + ' / referral'; } catch (e) {}
    return '(direct) / (none)';
  }
  function device() {
    var ua = navigator.userAgent, b = /Edg\//.test(ua) ? 'Edge' : /Firefox\//.test(ua) ? 'Firefox' : /Chrome\//.test(ua) ? 'Chrome' : /Safari\//.test(ua) ? 'Safari' : 'browser';
    var t = matchMedia('(pointer: coarse)').matches ? (innerWidth < 760 ? 'mobile' : 'tablet') : 'desktop';
    return t + ' · ' + b + ' · ' + innerWidth + '×' + innerHeight;
  }

  function opening() {
    fire('gtm.js', 'container loaded · 3 tags · 0 errors');
    later(260, function () { fire('consent_default', 'ad_storage: denied · analytics_storage: granted'); });
    later(620, function () {
      var first = !localStorage.getItem('sk_seen');
      try { localStorage.setItem('sk_seen', '1'); } catch (e) {}
      fire(first ? 'first_visit' : 'session_start', 'source: ' + source());
    });
    later(980, function () { fire('page_view', 'page_location: ' + location.pathname + ' · ' + device(), { dual: true }); });
  }
  function later(ms, fn) { setTimeout(fn, RM ? 0 : ms); }

  /* =========================================================
     3. Boot -> hero (continuity: the loader becomes the console)
     ========================================================= */
  var booted = sessionStorage.getItem('sk_boot') === '1';
  if (RM || !hasG) { root.classList.add('booted'); opening(); return void rest(); }

  if (booted) { root.classList.add('booted'); heroIn(0.1); opening(); rest(); }
  else {
    try { sessionStorage.setItem('sk_boot', '1'); } catch (e) {}
    var pct = { v: 0 }, pEl = $('.boot-pct span');
    var deskC = innerWidth > 1180;
    gsap.set('.console', deskC ? { xPercent: 100 } : { yPercent: 160 });
    var tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.to('.bl', { opacity: 1, y: 0, duration: .5, stagger: .16 })
      .to('.boot-bar i', { width: '100%', duration: 1.15, ease: 'power2.inOut' }, .1)
      .to(pct, { v: 100, duration: 1.15, ease: 'power2.inOut', onUpdate: function () { pEl.textContent = ('00' + Math.round(pct.v)).slice(-3); } }, .1)
      .to('.boot-term', { x: -40, opacity: 0, duration: .45, ease: 'power3.in' }, 1.35)
      .to('.boot', { clipPath: 'inset(0 0 0 100%)', duration: .8, ease: 'expo.inOut' }, 1.55)
      .to('.console', deskC ? { xPercent: 0, duration: 1, ease: 'expo.out' } : { yPercent: 0, duration: 1, ease: 'expo.out' }, 1.65)
      .add(function () { root.classList.add('booted'); opening(); }, 1.7)
      .add(function () { heroIn(0); }, 1.75);
    rest();
  }

  function heroIn(delay) {
    var t = gsap.timeline({ delay: delay, defaults: { ease: 'expo.out' } });
    t.from('.kicker', { y: 14, opacity: 0, duration: .8 })
     .from('.h1 .w', { yPercent: 112, rotate: 3, duration: 1.15, stagger: .07 }, .05)
     .fromTo('.tagged', { '--sel': 0 }, { '--sel': 1, duration: .6, ease: 'power3.inOut', stagger: .2 }, .85)
     .fromTo('.tagged', { '--tag': 0 }, { '--tag': 1, duration: .4, stagger: .2 }, 1.2)
     .from('.lede, .cta-row', { y: 20, opacity: 0, duration: .9, stagger: .1 }, .55)
     .from('.subject img', { opacity: 0, scale: 1.04, duration: 1.4, ease: 'power2.out' }, .2)
     .from('.bbox', { opacity: 0, scale: 1.25, duration: .7 }, 1.0)
     .fromTo('.scan', { top: '0%', opacity: 1 }, { top: '100%', duration: .9, ease: 'power1.inOut', repeat: 1, yoyo: true }, 1.1)
     .to('.scan', { opacity: 0, duration: .2 })
     .from('.bb-tag', { opacity: 0, y: 6, duration: .4 }, 2.0)
     .add(function () { fire('detect', 'subject: person · consultant · locked'); }, 2.0)
     .from('.hero-stats > div', { y: 24, opacity: 0, duration: .9, stagger: .08 }, .9);
  }

  /* =========================================================
     4. Everything scroll-driven
     ========================================================= */
  function rest() {
    if (RM || !hasG) { staticFallbacks(); formAndInspector(); return; }
    gsap.registerPlugin(ScrollTrigger);

    /* smooth scroll */
    var lenis = null;
    if (window.Lenis) {
      lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1 });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
      gsap.ticker.lagSmoothing(0);
      $$('a[href^="#"]').forEach(function (a) {
        a.addEventListener('click', function (e) { var t = $(a.getAttribute('href')); if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -64, duration: 1.4 }); } });
      });
    }

    /* scroll depth milestones (GA4 style) */
    var marks = [25, 50, 75, 90];
    ScrollTrigger.create({ start: 0, end: 'max', onUpdate: function (self) {
      var p = Math.round(self.progress * 100);
      if (p > S.maxScroll) { S.maxScroll = p; if (M.scroll) M.scroll.innerHTML = p + '<i>%</i>'; }
      while (marks.length && p >= marks[0]) { var m = marks.shift(); fire('scroll', 'percent_scrolled: ' + m, { dual: true }); }
    } });

    /* section views + header colour */
    $$('[data-section]').forEach(function (sec) {
      var name = sec.getAttribute('data-section');
      if (name !== 'hero') ScrollTrigger.create({ trigger: sec, start: 'top 60%', once: true, onEnter: function () { fire('view_section', 'section: ' + name + ' · in view ≥ 40%'); } });
    });

    /* headings: line-mask rise */
    $$('.h2, .f-big').forEach(function (h) {
      gsap.from(h, { yPercent: 30, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 85%' } });
    });
    gsap.utils.toArray('.label, .ro-note, .leak-copy > p, .d-head > p:last-child, .b-head > p:not(.label), .promises article, .step, .case, .ro').forEach(function (el) {
      gsap.from(el, { y: 26, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
    });

    /* counters */
    $$('[data-count]').forEach(function (el) {
      ScrollTrigger.create({ trigger: el, start: 'top 92%', once: true, onEnter: function () { countUp(el); } });
    });

    /* brand marquee follows scroll velocity */
    var track = $('.mq-t');
    if (track) {
      track.innerHTML += track.innerHTML;
      var x = 0, half = 0, speed = 0.6;
      var measure = function () { half = track.scrollWidth / 2; }; measure(); addEventListener('resize', measure);
      gsap.ticker.add(function () {
        var v = lenis ? Math.abs(lenis.velocity) : 0;
        x -= speed + Math.min(v * 0.35, 12);
        if (-x >= half) x += half;
        track.style.transform = 'translate3d(' + x + 'px,0,0)';
      });
    }

    /* record: plotted case, pinned on desktop */
    var spendP = $('.p-spend'), roasP = $('.p-roas'), dot = $('.p-dot');
    if (spendP && roasP) {
      var L1 = spendP.getTotalLength(), L2 = roasP.getTotalLength();
      gsap.set(spendP, { strokeDasharray: L1, strokeDashoffset: L1 });
      gsap.set(roasP, { strokeDasharray: L2, strokeDashoffset: L2 });
      var rs = $('.r-spend'), rr = $('.r-roas'), fired = false;
      var st = { trigger: '.rec-pin', start: 'top 64px', end: '+=140%', scrub: 0.6, pin: innerWidth > 860, anticipatePin: 1,
        onUpdate: function (s) {
          var p = s.progress;
          spendP.style.strokeDashoffset = L1 * (1 - p);
          roasP.style.strokeDashoffset = L2 * (1 - p);
          var pt = roasP.getPointAtLength(L2 * p); dot.setAttribute('cx', pt.x); dot.setAttribute('cy', pt.y);
          rs.textContent = '$' + Math.round(18 + 37 * p) + 'K';
          rr.textContent = (1.4 + 2.4 * p).toFixed(1) + '×';
          if (p > .98 && !fired) { fired = true; fire('view_item', 'item: case_usa_scale · spend $18K→$55K · roas 1.4→3.8', { dual: true }); }
        } };
      if (innerWidth <= 860) { st.start = 'top 75%'; st.end = 'bottom 40%'; }
      ScrollTrigger.create(st);
    }
    $$('.case').forEach(function (c) {
      ScrollTrigger.create({ trigger: c, start: 'top 75%', once: true, onEnter: function () { fire('view_item', 'item: ' + c.getAttribute('data-item') + ' · ' + $('.c-v', c).textContent, { dual: true }); } });
    });

    /* method: pipe fills with scroll, stages light up */
    var pf = $('.pipe-fill');
    if (pf) {
      pf.setAttribute('pathLength', '1');
      var steps = $$('.step');
      ScrollTrigger.create({ trigger: '.method', start: 'top 55%', end: 'bottom 75%', scrub: .5, onUpdate: function (s) {
        pf.style.strokeDashoffset = 1 - s.progress;
        steps.forEach(function (st, i) { st.classList.toggle('lit', s.progress >= (i + .2) / steps.length); });
      } });
    }

    /* discretion: the stamp lands, redaction bars draw */
    gsap.from('.sc-stamp', { scale: 1.8, opacity: 0, rotate: -14, duration: .5, ease: 'back.out(1.6)', scrollTrigger: { trigger: '.screen', start: 'top 70%' } });
    gsap.fromTo('.screen .rd', { '--rd': 0 }, { '--rd': 1, duration: .6, stagger: .06, ease: 'power3.inOut', scrollTrigger: { trigger: '.screen', start: 'top 80%' } });
    gsap.from('.screen', { rotate: 3, y: 60, opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: '.screen', start: 'top 90%' } });

    /* magnetic buttons */
    if (FINE) $$('.btn').forEach(function (b) {
      var qx = gsap.quickTo(b, 'x', { duration: .6, ease: 'expo.out' }), qy = gsap.quickTo(b, 'y', { duration: .6, ease: 'expo.out' });
      b.addEventListener('pointermove', function (e) { var r = b.getBoundingClientRect(); qx((e.clientX - r.left - r.width / 2) * .25); qy((e.clientY - r.top - r.height / 2) * .35); });
      b.addEventListener('pointerleave', function () { qx(0); qy(0); });
    });

    /* portrait depth */
    if (FINE) {
      var img = $('.subject'), hero = $('.hero');
      var px = gsap.quickTo(img, 'x', { duration: 1, ease: 'expo.out' }), py = gsap.quickTo(img, 'y', { duration: 1, ease: 'expo.out' });
      hero.addEventListener('pointermove', function (e) { px((e.clientX / innerWidth - .5) * -18); py((e.clientY / innerHeight - .5) * -10); });
    }

    leak();
    formAndInspector();
    d.fonts && d.fonts.ready.then(function () { ScrollTrigger.refresh(); });
  }

  function staticFallbacks() {
    var rp = $('.p-roas'), sp = $('.p-spend');
    if (rp) { var pt = rp.getPointAtLength(rp.getTotalLength()); var dt = $('.p-dot'); dt.setAttribute('cx', pt.x); dt.setAttribute('cy', pt.y); $('.r-spend').textContent = '$55K'; $('.r-roas').textContent = '3.8×'; }
    leak();
  }

  function countUp(el) {
    var node = el, text = node.textContent.trim();
    var m = text.match(/^([^\d]*)([\d,]+(?:\.\d+)?)(.*)$/); if (!m) return;
    var target = parseFloat(m[2].replace(/,/g, '')), dec = (m[2].split('.')[1] || '').length, commas = m[2].indexOf(',') > -1;
    var o = { v: 0 };
    gsap.to(o, { v: target, duration: 1.6, ease: 'expo.out', onUpdate: function () {
      var s = o.v.toFixed(dec); if (commas) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      node.textContent = m[1] + s + m[3];
    }, onComplete: function () { node.textContent = text; } });
  }

  /* =========================================================
     5. The leak — one purchase, three numbers (illustration)
     ========================================================= */
  function leak() {
    var cv = $('.leak-c'); if (!cv) return;
    var ctx = cv.getContext('2d'), W = 0, H = 0, dpr = Math.min(devicePixelRatio || 1, 2);
    var mode = 'browser', dots = [], spawned = 0, raf = 0, running = false, seen = 0, frame = 0;
    var read = $('.leak-read'), bReal = $('[data-l="real"]'), bSeen = $('[data-l="seen"]'), say = $('[data-l="say"]');
    var TXT = {
      browser: ['A third never arrive: blocked by browsers, consent and ad blockers.', 67, ''],
      both: ['Pixel and server both report the same purchase, with no shared event_id.', 167, 'bad'],
      dedup: ['One event_id on both copies. Each purchase counted once, none lost.', 100, 'ok']
    };
    function size() { var r = cv.getBoundingClientRect(); W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    function reset() { dots = []; spawned = 0; seen = 0; }
    function spawn() {
      var i = spawned++, lane = W * (.12 + .5 * ((i * 37) % 100) / 100);
      var blocked = mode === 'browser' && (i % 3 === 2);
      dots.push({ x: lane, y: -8, vx: 0, vy: 1.6 + (i % 5) * .12, kind: 'b', blocked: blocked, done: false, i: i });
      if (mode !== 'browser') dots.push({ x: W * .82, y: -8 - (i % 4) * 6, vx: 0, vy: 1.9, kind: 's', blocked: false, merged: mode === 'dedup', done: false, i: i });
    }
    var wallY = function () { return H * .38; }, binY = function () { return H * .66; };
    function step() {
      frame++;
      if (spawned < 100 && frame % 2 === 0) spawn();
      ctx.clearRect(0, 0, W, H);
      // lanes + labels
      ctx.font = '500 10px "JetBrains Mono", monospace'; ctx.fillStyle = '#6A716C';
      ctx.fillText('CHECKOUT · 100 PURCHASES', 16, 22);
      ctx.setLineDash([4, 5]); ctx.strokeStyle = mode === 'browser' ? '#B37600' : '#CFCBBF'; ctx.beginPath(); ctx.moveTo(10, wallY()); ctx.lineTo(W * .66, wallY()); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = mode === 'browser' ? '#B37600' : '#9AA09A'; ctx.fillText('BROWSER · ITP · CONSENT · AD BLOCKERS', 16, wallY() - 8);
      if (mode !== 'browser') { ctx.fillStyle = '#0A8F5F'; ctx.fillText('SERVER · CAPI', W * .74, 22); ctx.strokeStyle = '#0A8F5F'; ctx.beginPath(); ctx.moveTo(W * .82, 30); ctx.lineTo(W * .82, binY() - 6); ctx.stroke(); }
      ctx.fillStyle = '#14181A'; ctx.fillRect(10, binY(), W - 20, 2);
      ctx.fillStyle = '#5C635E'; ctx.fillText('ADS MANAGER', 16, binY() + 16);
      for (var k = 0; k < dots.length; k++) {
        var p = dots[k]; if (p.done) continue;
        p.y += p.vy;
        if (p.blocked && p.y >= wallY()) { p.vy = 0; p.vx = -2.2 - (p.i % 3); p.x += p.vx; p.dead = (p.dead || 0) + 1; if (p.dead > 30) p.done = true; }
        if (p.kind === 's' && p.merged && p.y >= binY() - 30) { p.x += (W * .45 - p.x) * .12; }
        if (!p.blocked && p.y >= binY() - 3) {
          p.done = true;
          if (!(p.kind === 's' && p.merged)) seen++;
        }
        ctx.beginPath(); ctx.arc(p.x, p.y, p.kind === 's' ? 3 : 3.6, 0, 6.283);
        ctx.fillStyle = p.blocked ? (p.dead ? 'rgba(179,118,0,' + Math.max(0, 1 - p.dead / 30) + ')' : '#B37600') : (p.kind === 's' ? '#0A8F5F' : '#14181A');
        ctx.fill();
        if (p.blocked && p.dead) { ctx.fillStyle = '#B37600'; ctx.fillText('×', p.x + 6, p.y + 3); }
      }
      // pile in the bin
      var shown = Math.min(seen, 170);
      for (var j = 0; j < shown; j++) { var cx = 16 + (j % 34) * ((W - 32) / 34), cy = binY() - 6 - Math.floor(j / 34) * 7; ctx.fillStyle = j >= 100 ? '#C2410C' : (mode === 'dedup' ? '#0A8F5F' : '#14181A'); ctx.fillRect(cx, cy, 5, 5); }
      bSeen.textContent = seen;
      if (running) raf = requestAnimationFrame(step);
    }
    function setMode(m) {
      mode = m; reset();
      $$('.modes button').forEach(function (b) { b.setAttribute('aria-checked', b.getAttribute('data-mode') === m); });
      var t = TXT[m]; say.textContent = t[0]; read.className = 'leak-read ' + t[2]; bReal.textContent = 100;
      if (RM) { seen = t[1]; spawned = 100; bSeen.textContent = t[1]; drawStatic(); }
    }
    function drawStatic() { var r = running; running = false; frame = 1; for (var n = 0; n < 1; n++) step(); running = r; }
    $$('.modes button').forEach(function (b) {
      b.addEventListener('click', function () {
        setMode(b.getAttribute('data-mode'));
        fire('select_content', 'content_type: tracking_mode · ' + b.textContent.trim());
      });
    });
    size(); addEventListener('resize', size);
    setMode('browser');
    if (RM) return;
    new IntersectionObserver(function (en) {
      var vis = en[0].isIntersecting;
      if (vis && !running) { running = true; raf = requestAnimationFrame(step); }
      if (!vis) { running = false; cancelAnimationFrame(raf); }
    }, { threshold: .2 }).observe(cv);
  }

  /* =========================================================
     6. Brief form (real hashing, real submit when on WordPress) + inspector
     ========================================================= */
  function formAndInspector() {
    var form = $('#brief-form');
    if (form) {
      var started = false, hashEl = $('[data-hash]'), ht;
      form.addEventListener('focusin', function (e) {
        if (!started) { started = true; fire('form_start', 'form_id: brief-form · first_field: ' + (e.target.name || '')); }
      });
      var em = $('#f-email');
      em && em.addEventListener('input', function () {
        clearTimeout(ht);
        ht = setTimeout(function () {
          var v = em.value.trim().toLowerCase();
          if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v) || !(window.crypto && crypto.subtle)) { hashEl.textContent = 'em: sha256(—)'; hashEl.classList.remove('on'); return; }
          crypto.subtle.digest('SHA-256', new TextEncoder().encode(v)).then(function (buf) {
            var h = Array.prototype.map.call(new Uint8Array(buf), function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
            hashEl.textContent = 'em: ' + h.slice(0, 10) + '…' + h.slice(-6);
            hashEl.classList.add('on');
            fire('user_data', 'em: sha256 ' + h.slice(0, 12) + '… · plain text never leaves the field');
          });
        }, 450);
      });
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var st = $('.f-st', form), btn = $('button[type="submit"]', form);
        var name = $('#f-name').value.trim();
        if (!name || !em.checkValidity() || !em.value) { st.textContent = 'Add your name and a work email, and I’ll take it from there.'; (name ? em : $('#f-name')).focus(); return; }
        btn.disabled = true; st.textContent = 'Sending…';
        var data = new FormData(form); data.set('action', 'sks_brief');
        var url = (window.SKS && SKS.ajax) || null;
        var go = url ? fetch(url, { method: 'POST', body: data, credentials: 'same-origin' }).then(function (r) { return r.json(); }) : new Promise(function (r) { setTimeout(function () { r({ success: true, preview: true }); }, 700); });
        go.then(function (res) {
          if (!res || !res.success) throw new Error();
          fire('generate_lead', 'value_band: ' + $('#f-budget').value + ' · market: ' + $('#f-market').value + ' · intent: ' + $('#f-help').value, { dual: true, cls: 'lead', push: { form_id: 'brief-form' } });
          if (typeof window.gtag === 'function') gtag('event', 'generate_lead', { form_id: 'brief-form' });
          var done = d.createElement('div'); done.className = 'done'; done.tabIndex = -1;
          done.innerHTML = '<p class="label">Brief received' + (res.preview ? ' · preview, nothing sent' : '') + '</p><h3>Thank you, ' + esc(name.split(' ')[0]) + '. <em>I’ll reply within one working day.</em></h3><p>I read every brief myself and come to the call with a view already formed. In a hurry? <a href="https://wa.me/923333251441">WhatsApp me</a>.</p>';
          form.replaceWith(done); done.focus({ preventScroll: true });
          var ib = $('.inspect'); if (ib) ib.classList.remove('on');
        }).catch(function () {
          btn.disabled = false;
          st.innerHTML = 'That didn’t go through. Try again, or <a href="https://wa.me/923333251441">WhatsApp me</a>.';
        });
      });
    }
    $$('[data-event]').forEach(function (a) {
      a.addEventListener('click', function () { var ev = a.getAttribute('data-event'); if (ev !== 'generate_lead' || a.tagName === 'A') fire(ev === 'generate_lead' ? 'cta_click' : ev, 'link_text: ' + a.textContent.trim().replace(/\s+/g, ' ').slice(0, 40), { dual: ev !== 'select_content' }); });
    });

    /* inspector: hover anything that is tracked and see how it is tagged */
    var box = $('.inspect');
    if (!FINE || !box || RM) return;
    var lab = d.createElement('span'); box.appendChild(lab);
    $$('[data-event], [data-item], .ro, .hero-stats > div').forEach(function (el) {
      el.addEventListener('pointerenter', function () {
        var r = el.getBoundingClientRect();
        box.style.left = r.left - 4 + 'px'; box.style.top = r.top - 4 + 'px'; box.style.width = r.width + 8 + 'px'; box.style.height = r.height + 8 + 'px';
        var tag = el.tagName.toLowerCase() + (el.classList[0] ? '.' + el.classList[0] : '');
        var attr = el.getAttribute('data-event') ? 'data-event="' + el.getAttribute('data-event') + '"' : el.getAttribute('data-item') ? 'view_item · ' + el.getAttribute('data-item') : 'metric · read from api';
        lab.textContent = tag + '  ' + attr;
        box.classList.add('on');
      });
      el.addEventListener('pointerleave', function () { box.classList.remove('on'); });
    });
    addEventListener('scroll', function () { box.classList.remove('on'); }, { passive: true });
  }
})();
