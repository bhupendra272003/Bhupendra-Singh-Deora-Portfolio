(() => {
  const navButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');

  if (navButton && nav) {
    const closeMenu = () => {
      nav.classList.remove('is-open');
      navButton.setAttribute('aria-expanded', 'false');
      navButton.setAttribute('aria-label', 'Open navigation');
    };

    navButton.addEventListener('click', () => {
      const open = navButton.getAttribute('aria-expanded') !== 'true';
      navButton.setAttribute('aria-expanded', String(open));
      navButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      nav.classList.toggle('is-open', open);
    });

    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        closeMenu();
        navButton.focus();
      }
    });
    document.addEventListener('pointerdown', event => {
      if (nav.classList.contains('is-open') && !nav.contains(event.target) && !navButton.contains(event.target)) closeMenu();
    });
    window.addEventListener('resize', () => {
      if (window.matchMedia('(min-width: 761px)').matches) closeMenu();
    }, { passive: true });
  }

  const progress = document.querySelector('.reading-progress');
  let ticking = false;
  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    document.documentElement.style.setProperty('--reading-progress', ratio.toFixed(4));
    ticking = false;
  };
  const requestProgress = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateProgress);
    }
  };
  if (progress) {
    window.addEventListener('scroll', requestProgress, { passive: true });
    window.addEventListener('resize', requestProgress, { passive: true });
    updateProgress();
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const revealItems = document.querySelectorAll('.project-card,.process-grid article,.skill-card,.timeline-row,.book-feature,.case-study');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    revealItems.forEach(item => item.classList.add('will-reveal'));
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    revealItems.forEach(item => observer.observe(item));
  }
  const printButton = document.querySelector('[data-print-resume]');
  if (printButton) printButton.addEventListener('click', () => window.print());
})();
