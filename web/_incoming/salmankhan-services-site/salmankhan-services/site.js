/* salmankhan.services — motion
   Scroll reveals, counting figures, growing bars, scroll progress.
   Everything renders fully without this file; it only adds motion. */
(function () {
  /* brief form: drafts an email with the answers (swap for a form backend when hosted) */
  var form = document.getElementById('brief-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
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
      var link = document.getElementById('brief-link');
      if (link) link.setAttribute('href', href);
      var done = document.getElementById('brief-done');
      if (done) done.hidden = false;
      window.location.href = href;
    });
  }
})();

(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* scroll progress line */
  var bar = document.createElement('div');
  bar.className = 'progress';
  bar.innerHTML = '<i></i>';
  document.body.appendChild(bar);
  var fill = bar.firstChild;
  function progress() {
    var h = root.scrollHeight - window.innerHeight;
    fill.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + '%';
  }
  window.addEventListener('scroll', progress, { passive: true });
  progress();

  if (reduce || !('IntersectionObserver' in window)) return;
  root.classList.add('js');

  /* mark things to reveal, staggered within their group */
  var groups = [
    '.figures > .figure', '.rows > .row', '.cases > .case', '.defs > .def',
    '.steps > .step', '.price-row', '.ledger-row', '.table-scroll', '.marquee',
    '.stack > h2', '.stack > .prose', '.stack > .note', '.stack > .pull', '.stack > p',
    '.footer-grid > div', '.footer-big', 'form'
  ];
  groups.forEach(function (sel) {
    var i = 0;
    document.querySelectorAll(sel).forEach(function (el) {
      if (el.classList.contains('reveal')) return;
      el.classList.add('reveal');
      el.style.setProperty('--i', i++ % 8);
    });
  });

  /* count-up for figures and case headlines */
  var numRe = /^([^\d]*)([\d,]+(?:\.\d+)?)([^\d]*)$/;
  function count(el) {
    var text = el.textContent.trim();
    var m = text.match(numRe);
    if (!m) return;
    var target = parseFloat(m[2].replace(/,/g, ''));
    if (isNaN(target)) return;
    var decimals = (m[2].split('.')[1] || '').length;
    var useCommas = m[2].indexOf(',') !== -1;
    var start = null, dur = 1400;
    function fmt(n) {
      var s = n.toFixed(decimals);
      if (useCommas) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      return m[1] + s + m[3];
    }
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min(1, (ts - start) / dur);
      var e = 1 - Math.pow(1 - p, 4);
      el.textContent = fmt(target * e);
      if (p < 1) requestAnimationFrame(step); else el.textContent = text;
    }
    requestAnimationFrame(step);
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var el = en.target;
      el.classList.add('in');
      if (el.matches('.figure')) count(el.querySelector('.figure-value'));
      if (el.matches('.case')) count(el.querySelector('.case-headline'));
      io.unobserve(el);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.15 });

  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
})();
