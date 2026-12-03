// Oryne company site: navigation, scroll motion, booking pop-up and forms.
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

  // Mobile quick bar appears once the visitor scrolls past the first screen.
  var bar = document.querySelector('.mobile-bar');
  if (bar) {
    var onScroll = function () { bar.classList.toggle('is-shown', window.scrollY > window.innerHeight * 0.6); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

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

  /* ---------- Contact tabs: quote or general enquiry ---------- */
  var tabs = document.querySelectorAll('[role="tab"]');
  function selectTab(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { selectTab(tab); });
    tab.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      var next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      selectTab(next); next.focus();
    });
  });
  if (location.hash === '#enquiry' && document.getElementById('tab-enquiry')) selectTab(document.getElementById('tab-enquiry'));

  /* ---------- Book a call: Cal.com pop-up ---------- */
  var CAL_LINK = 'oryne-org-osepsz/30min';
  function loadCal() {
    if (window.Cal) return;
    (function (C, A, L) {
      var p = function (a, ar) { a.q.push(ar); };
      var d = C.document;
      C.Cal = C.Cal || function () {
        var cal = C.Cal, ar = arguments;
        if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement('script')).src = A; cal.loaded = true; }
        if (ar[0] === L) {
          var api = function () { p(api, arguments); };
          var namespace = ar[1];
          api.q = api.q || [];
          if (typeof namespace === 'string') { cal.ns[namespace] = cal.ns[namespace] || api; p(cal.ns[namespace], ar); p(cal, ['initNamespace', namespace]); }
          else p(cal, ar);
          return;
        }
        p(cal, ar);
      };
    })(window, 'https://app.cal.com/embed/embed.js', 'init');
    window.Cal('init', 'book', { origin: 'https://cal.com' });
    window.Cal.ns.book('ui', { theme: 'light', layout: 'month_view', hideEventTypeDetails: false, cssVarsPerTheme: { light: { 'cal-brand': '#fc771f' }, dark: { 'cal-brand': '#fc771f' } } });
  }
  document.querySelectorAll('[data-cal]').forEach(function (a) {
    // Start loading on intent so the pop-up opens quickly.
    a.addEventListener('pointerenter', loadCal, { once: true });
    a.addEventListener('focus', loadCal, { once: true });
    a.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return; // let people open a tab if they want one
      e.preventDefault();
      setOpen(false);
      loadCal();
      window.Cal.ns.book('modal', { calLink: CAL_LINK, config: { layout: 'month_view' } });
      // If the booking widget cannot load (blocked or offline), open Cal.com instead.
      setTimeout(function () { if (!document.querySelector('cal-modal-box')) window.open(a.href, '_blank', 'noopener'); }, 5000);
    });
  });

  /* ---------- Multi-step forms ---------- */
  document.querySelectorAll('form.js-steps').forEach(function (form) {
    var steps = form.querySelectorAll('.step');
    var total = steps.length, cur = 0;
    var actions = form.querySelector('.actions');
    var submit = actions.querySelector('button[type="submit"]');

    var progress = document.createElement('div');
    progress.className = 'progress';
    var list = document.createElement('ol');
    steps.forEach(function (st, i) {
      var li = document.createElement('li');
      li.textContent = st.getAttribute('data-title');
      list.appendChild(li);
    });
    var count = document.createElement('p');
    count.className = 'progress-count';
    count.setAttribute('aria-live', 'polite');
    progress.appendChild(count);
    progress.appendChild(list);
    form.insertBefore(progress, steps[0]);

    var back = document.createElement('button');
    back.type = 'button'; back.className = 'btn btn-line'; back.textContent = 'Back';
    var next = document.createElement('button');
    next.type = 'button'; next.className = 'btn btn-cta'; next.textContent = 'Continue';
    actions.insertBefore(back, submit);
    actions.insertBefore(next, submit);

    function chipError(group, msg) {
      var err = group.parentNode.querySelector('.chip-err');
      if (!msg) { if (err) err.remove(); return; }
      if (!err) { err = document.createElement('p'); err.className = 'chip-err'; err.setAttribute('role', 'alert'); group.parentNode.appendChild(err); }
      err.textContent = msg;
    }
    form.querySelectorAll('.chips[data-required]').forEach(function (g) {
      g.addEventListener('change', function () { chipError(g, ''); });
    });

    function valid(i) {
      var ok = true;
      steps[i].querySelectorAll('.chips[data-required]').forEach(function (g) {
        if (!g.querySelector('input:checked')) { chipError(g, g.getAttribute('data-required')); if (ok) g.querySelector('input').focus(); ok = false; }
      });
      if (!ok) return false;
      var fields = steps[i].querySelectorAll('input, select, textarea');
      for (var k = 0; k < fields.length; k++) {
        if (!fields[k].checkValidity()) { fields[k].reportValidity(); return false; }
      }
      return true;
    }

    function go(i, focus) {
      cur = i;
      steps.forEach(function (st, k) { st.hidden = k !== i; });
      Array.prototype.forEach.call(list.children, function (li, k) {
        li.className = k < i ? 'done' : k === i ? 'current' : '';
        if (k === i) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
      });
      count.textContent = 'Step ' + (i + 1) + ' of ' + total + ': ' + steps[i].getAttribute('data-title');
      progress.style.setProperty('--p', (i + 1) / total);
      back.hidden = i === 0;
      next.hidden = i === total - 1;
      submit.hidden = i !== total - 1;
      if (focus) {
        var top = form.getBoundingClientRect().top;
        if (top < 80) window.scrollBy({ top: top - 100, behavior: reduced ? 'auto' : 'smooth' });
        var first = steps[i].querySelector('input:not([type="hidden"]), textarea, select');
        if (first) first.focus({ preventScroll: true });
      }
    }
    next.addEventListener('click', function () { if (valid(cur)) go(cur + 1, true); });
    back.addEventListener('click', function () { go(cur - 1, true); });
    // Enter moves forward instead of submitting early.
    form.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA' && e.target.tagName !== 'BUTTON' && cur < total - 1) {
        e.preventDefault(); if (valid(cur)) go(cur + 1, true);
      }
    });
    form.addEventListener('submit', function (e) {
      if (cur < total - 1 || !valid(cur)) { e.preventDefault(); e.stopImmediatePropagation(); }
    });
    go(0, false);
  });

  /* ---------- Forms → Formspree ---------- */
  document.querySelectorAll('form.js-form').forEach(function (form) {
    var status = form.querySelector('.form-status');
    var button = form.querySelector('button[type="submit"]');
    var label = button.textContent;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      button.disabled = true;
      button.textContent = 'Sending…';
      status.className = 'form-status';
      status.textContent = '';
      // Multiple choices (checkbox chips) are sent as one comma-separated value.
      var data = new FormData(form), body = new FormData();
      data.forEach(function (v, k) { if (!body.has(k)) body.append(k, data.getAll(k).join(', ')); });
      fetch(form.action, { method: 'POST', body: body, headers: { Accept: 'application/json' } })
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
          var h = document.createElement('h3');
          h.textContent = form.getAttribute('data-success') || 'Thank you. Your message is on its way.';
          var p = document.createElement('p');
          p.innerHTML = 'If it is urgent, write to <a class="link" href="mailto:info@oryne.org">info@oryne.org</a>.';
          done.appendChild(h); done.appendChild(p);
          form.replaceWith(done);
        })
        .catch(function (err) {
          status.className = 'form-status err';
          status.textContent = err.message + ' Please try again, or email info@oryne.org.';
          button.disabled = false;
          button.textContent = label;
        });
    });
  });
})();
