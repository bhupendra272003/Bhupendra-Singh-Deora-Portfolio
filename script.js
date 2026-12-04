(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('open', !open);
      menuButton.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
    }));
  }

  const filters = document.querySelectorAll('.filter');
  const projects = document.querySelectorAll('.project-card');
  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    const category = button.dataset.filter;
    let visibleCount = 0;
    projects.forEach(card => {
      const show = category === 'all' || card.dataset.category === category;
      card.classList.toggle('is-hidden', !show);
      if (show) visibleCount += 1;
    });
    const status = document.querySelector('.filter-status');
    if (status) status.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? 'project' : 'projects'}`;
  }));

  const revealTargets = document.querySelectorAll('.section-heading, .project-card, .about-left, .about-right, .tool-card, .timeline-item, .book-art, .beyond-copy, .contact-section > *');
  revealTargets.forEach(el => el.classList.add('reveal'));
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealTargets.forEach(el => observer.observe(el));
  } else {
    revealTargets.forEach(el => el.classList.add('visible'));
  }

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav?.classList.contains('open')) {
      nav.classList.remove('open');
      menuButton?.setAttribute('aria-expanded', 'false');
      menuButton?.setAttribute('aria-label', 'Open navigation');
      menuButton?.focus();
    }
  });

  // Lightweight scroll-linked motion inspired by the reference video (no heavy frame downloads).
  let scrollTicking = false;
  const updateScrollProgress = () => {
    const root = document.documentElement;
    const max = root.scrollHeight - window.innerHeight;
    root.style.setProperty('--scroll-progress', max > 0 ? String(window.scrollY / max) : '0');
    const stage = document.querySelector('[data-hero-stage]');
    if (stage && window.matchMedia('(min-width: 721px) and (prefers-reduced-motion: no-preference)').matches) {
      const travel = Math.max(1, stage.offsetHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, -stage.getBoundingClientRect().top / travel));
      stage.style.setProperty('--hero-progress', progress.toFixed(4));
    } else if (stage) {
      stage.style.setProperty('--hero-progress', '0');
    }
    const art = document.querySelector('[data-parallax]');
    if (art && window.matchMedia('(min-width: 721px) and (prefers-reduced-motion: no-preference)').matches) {
      const bounds = art.getBoundingClientRect();
      const progress = Math.max(-1, Math.min(1, (window.innerHeight * .5 - (bounds.top + bounds.height * .5)) / window.innerHeight));
      art.style.setProperty('--art-shift', (progress * 16).toFixed(1) + 'px');
    }
    scrollTicking = false;
  };
  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(updateScrollProgress);
    }
  }, { passive: true });
  updateScrollProgress();

  // Observatory planets are accessible links; this adds a subtle pointer response.
  const observatory = document.querySelector('.observatory-sky');
  if (observatory && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    observatory.querySelectorAll('.planet').forEach((planet, index) => {
      planet.addEventListener('pointerenter', () => observatory.style.setProperty('--active-orbit', String(index + 1)));
      planet.addEventListener('pointerleave', () => observatory.style.removeProperty('--active-orbit'));
    });
  }

  // Reveal gallery cards as they enter view; content stays visible without observer support.
  const galleryCards = document.querySelectorAll('.gallery-card');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const galleryObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          galleryObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    galleryCards.forEach(card => {
      card.classList.add('gallery-reveal');
      galleryObserver.observe(card);
    });
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Keep project filters keyboard-friendly and announce result count.
  const filterGroup = document.querySelector('.filters');
  if (filterGroup) {
    filterGroup.addEventListener('keydown', event => {
      if (!['ArrowRight', 'ArrowLeft'].includes(event.key)) return;
      const buttons = [...filters];
      const current = buttons.indexOf(document.activeElement);
      if (current < 0) return;
      event.preventDefault();
      buttons[(current + (event.key === 'ArrowRight' ? 1 : -1) + buttons.length) % buttons.length].focus();
    });
  }
})();