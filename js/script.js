/* =========================================================
   KHALIL ADEM — EMBEDDED SYSTEMS PORTFOLIO
   Behavior: trace-rail signal progress, mobile nav,
   scroll reveals, and a demo contact form handler.
   ========================================================= */

(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- Trace rail (signature element) ---------------- */
  const railBase = document.getElementById('traceRailBase');
  const railFill = document.getElementById('traceRailFill');
  const railSvg = document.getElementById('traceRail');
  const viaContainer = document.getElementById('viaContainer');

  const SECTION_IDS = ['top', 'about', 'skills', 'experience', 'projects', 'education', 'contact'];
  let docHeight = 0;
  let viaEls = [];

  function buildVias() {
    viaContainer.innerHTML = '';
    viaEls = SECTION_IDS.map((id) => {
      const el = document.getElementById(id);
      const dot = document.createElement('div');
      dot.className = 'via';
      viaContainer.appendChild(dot);
      return { el, dot };
    });
  }

  function updateGeometry() {
    docHeight = Math.max(document.documentElement.scrollHeight, window.innerHeight);

    railSvg.setAttribute('viewBox', `0 0 40 ${docHeight}`);
    railSvg.style.height = docHeight + 'px';
    viaContainer.style.height = docHeight + 'px';

    const d = `M20,0 L20,${docHeight}`;
    railBase.setAttribute('d', d);
    railFill.setAttribute('d', d);
    railFill.style.strokeDasharray = docHeight;
    railFill.style.strokeDashoffset = docHeight;

    viaEls.forEach(({ el, dot }) => {
      const top = el.getBoundingClientRect().top + window.scrollY;
      dot.style.top = top + 'px';
    });
  }

  function updateProgress() {
    const scrollY = window.scrollY;
    const viewport = window.innerHeight;
    const reachLine = scrollY + viewport * 0.35;

    const filled = Math.min(reachLine, docHeight);
    railFill.style.strokeDashoffset = Math.max(docHeight - filled, 0);

    viaEls.forEach(({ el, dot }) => {
      const top = el.getBoundingClientRect().top + window.scrollY;
      dot.classList.toggle('is-active', reachLine >= top);
    });
  }

  let rafPending = false;
  function onScroll() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(() => {
      updateProgress();
      rafPending = false;
    });
  }

  /* ---------------- Mobile nav ---------------- */
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');

  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------------- Scroll reveals ---------------- */
  function initReveals() {
    const targets = document.querySelectorAll(
      '.about-grid, .skill-card, .timeline-item, .project-card, .edu-card, .contact-inner'
    );
    targets.forEach((el) => el.classList.add('reveal'));

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
  }

  /* ---------------- Contact form — Formspree ---------------- */
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
      status.textContent = 'Please fill in every field before sending.';
      status.style.color = '';
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';
    status.textContent = '';

    try {
      const res = await fetch('https://formspree.io/f/mpqgqywr', {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });

      if (res.ok) {
        status.textContent = '✓ Message sent — I\'ll get back to you soon!';
        status.style.color = '#7ec8a0';
        form.reset();
      } else {
        const json = await res.json();
        const msg = json?.errors?.map(err => err.message).join(', ') || 'Something went wrong.';
        status.textContent = '✗ ' + msg + ' Try emailing me directly.';
        status.style.color = '#e07070';
      }
    } catch {
      status.textContent = '✗ Network error — please try again or email me directly.';
      status.style.color = '#e07070';
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send message';
    }
  });

  /* ---------------- Init ---------------- */
  window.addEventListener('load', () => {
    buildVias();
    updateGeometry();
    updateProgress();
    initReveals();
  });
  window.addEventListener('resize', () => {
    updateGeometry();
    updateProgress();
  });
  window.addEventListener('scroll', onScroll, { passive: true });
})();
