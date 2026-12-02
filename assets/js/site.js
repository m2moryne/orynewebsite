// Oryne company site: navigation, scroll motion and the quote form.
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Mobile menu ---------- */
  var wrap = document.querySelector('.nav-wrap');
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('mobile-menu');
  function setOpen(open) {
    if (!wrap || !menu || !toggle) return;
    wrap.classList.toggle('is-open', open);
    menu.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
  }
  if (toggle) toggle.addEventListener('click', function () { setOpen(!wrap.classList.contains('is-open')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  window.matchMedia('(min-width: 1024px)').addEventListener('change', function (e) { if (e.matches) setOpen(false); });

  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- Scroll motion ---------- */
  // 1. Headlines: wrap each word so it can rise out of a mask.
  document.querySelectorAll('main h1, main .h2, main .display').forEach(function (h) {
    if (h.children.length) return; // only plain-text headings
    var words = h.textContent.trim().split(/\s+/);
    h.setAttribute('aria-label', h.textContent.trim());
    h.textContent = '';
    words.forEach(function (word, i) {
      var w = document.createElement('span');
      w.className = 'w';
      w.setAttribute('aria-hidden', 'true');
      var inner = document.createElement('span');
      inner.textContent = word;
      inner.style.setProperty('--i', i);
      w.appendChild(inner);
      h.appendChild(w);
      if (i < words.length - 1) h.appendChild(document.createTextNode(' '));
    });
    h.classList.add('split');
    h.classList.remove('reveal');
  });

  // 2. Strong rules draw in.
  document.querySelectorAll('.index, .columns, .spec, .faq, .steps-list, .facts, .toc ol, .hero-foot, .detail').forEach(function (el) {
    el.classList.add('draw');
  });

  // 3. Lists and columns arrive one item after another.
  document.querySelectorAll('.index, .columns, .plans, .facts, .faq, .spec, .steps-list, .detail-grid').forEach(function (el) {
    el.classList.add('stagger');
    el.classList.remove('reveal');
    Array.prototype.forEach.call(el.children, function (child, i) { child.style.setProperty('--i', i); });
  });

  var watched = document.querySelectorAll('.reveal, .split, .draw, .stagger, .facts');
  function show(el) {
    el.classList.add('is-visible');
    if (el.classList.contains('stagger')) {
      // Once everything has arrived, hover effects respond without the entrance delay.
      setTimeout(function () { el.classList.add('is-done'); }, 1400 + el.children.length * 70);
    }
    if (el.classList.contains('facts')) countUp(el);
  }
  if (reduced || !('IntersectionObserver' in window)) {
    watched.forEach(show);
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { show(entry.target); io.unobserve(entry.target); }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    watched.forEach(function (el) { io.observe(el); });
  }

  // 4. Figures count up once.
  function countUp(el) {
    el.querySelectorAll('strong').forEach(function (n) {
      var m = n.textContent.match(/^(\d+)(.*)$/);
      if (!m || reduced) return;
      var target = +m[1], suffix = m[2], start = null;
      function step(t) {
        if (!start) start = t;
        var p = Math.min((t - start) / 1200, 1);
        n.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  /* ---------- Quote form → Formspree ---------- */
  var form = document.getElementById('contact-form');
  if (form) {
    var status = form.querySelector('.form-status');
    var button = form.querySelector('button[type="submit"]');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      button.disabled = true;
      button.textContent = 'Sending…';
      status.className = 'form-status';
      status.textContent = '';
      fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (res) {
          return res.json().catch(function () { return {}; }).then(function (data) { return { ok: res.ok, data: data }; });
        })
        .then(function (r) {
          if (!r.ok) {
            var msg = r.data && r.data.errors ? r.data.errors.map(function (x) { return x.message; }).join(' ') : '';
            throw new Error(msg || 'Something went wrong.');
          }
          var done = document.createElement('div');
          done.className = 'form-done';
          done.setAttribute('role', 'status');
          done.innerHTML = '<h3>Thank you. Your request is on its way.</h3><p>We have received your details and will reply by email to set up a free discovery call. If it is urgent, write to <a class="link" href="mailto:info@oryne.org">info@oryne.org</a>.</p>';
          form.replaceWith(done);
        })
        .catch(function (err) {
          status.className = 'form-status err';
          status.textContent = err.message + ' Please try again, or email info@oryne.org.';
          button.disabled = false;
          button.textContent = 'Send request';
        });
    });
  }
})();
