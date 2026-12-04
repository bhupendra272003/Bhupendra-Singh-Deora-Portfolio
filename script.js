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


  // Interactive Analyst Lab — intentionally synthetic sample rows, not client data.
  const labRows = [
    { id:'SHP-001', region:'North', carrier:'BlueDart', status:'Delivered', delay:0, freight:4200 },
    { id:'SHP-002', region:'South', carrier:'Delhivery', status:'Delayed', delay:3, freight:4100 },
    { id:'SHP-003', region:'West', carrier:'BlueDart', status:'Delivered', delay:0, freight:2800 },
    { id:'SHP-004', region:'East', carrier:'Xpressbees', status:'In Transit', delay:0, freight:3600 },
    { id:'SHP-005', region:'North', carrier:'Delhivery', status:'Delayed', delay:2, freight:3900 },
    { id:'SHP-006', region:'South', carrier:'BlueDart', status:'Delivered', delay:0, freight:3100 },
    { id:'SHP-007', region:'West', carrier:'Ecom Express', status:'In Transit', delay:0, freight:3400 },
    { id:'SHP-008', region:'East', carrier:'Delhivery', status:'Delivered', delay:0, freight:2900 },
    { id:'SHP-009', region:'North', carrier:'Xpressbees', status:'Delayed', delay:4, freight:4500 },
    { id:'SHP-010', region:'South', carrier:'Ecom Express', status:'Delivered', delay:0, freight:3700 },
    { id:'SHP-011', region:'West', carrier:'Delhivery', status:'Delivered', delay:1, freight:3300 },
    { id:'SHP-012', region:'East', carrier:'BlueDart', status:'In Transit', delay:0, freight:3100 }
  ];
  const lab = document.querySelector('.analyst-lab-section');
  if (lab) {
    const regionSelect = lab.querySelector('#lab-region');
    const statusSelect = lab.querySelector('#lab-status');
    const totalEl = lab.querySelector('#lab-total');
    const ontimeEl = lab.querySelector('#lab-ontime');
    const delayEl = lab.querySelector('#lab-delay');
    const costEl = lab.querySelector('#lab-cost');
    const chartEl = lab.querySelector('#lab-chart');
    const rowsEl = lab.querySelector('#lab-rows');
    const rowCountEl = lab.querySelector('#lab-row-count');
    const insightTitle = lab.querySelector('#lab-insight-title');
    const insightText = lab.querySelector('#lab-insight');
    const money = value => new Intl.NumberFormat('en-IN', { style:'currency', currency:'INR', maximumFractionDigits:0 }).format(value);
    const escapeText = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
    const renderLab = () => {
      const selected = labRows.filter(row =>
        (regionSelect.value === 'All' || row.region === regionSelect.value) &&
        (statusSelect.value === 'All' || row.status === statusSelect.value)
      );
      const delivered = selected.filter(row => row.status === 'Delivered');
      const onTime = delivered.filter(row => row.delay === 0);
      const late = selected.filter(row => row.delay > 0);
      const averageDelay = late.length ? late.reduce((sum,row) => sum + row.delay,0) / late.length : 0;
      const totalCost = selected.reduce((sum,row) => sum + row.freight,0);
      totalEl.textContent = selected.length;
      ontimeEl.textContent = delivered.length ? (onTime.length / delivered.length * 100).toFixed(1) + '%' : '—';
      delayEl.textContent = late.length ? averageDelay.toFixed(1) + ' days' : '0.0 days';
      costEl.textContent = money(totalCost);
      rowCountEl.textContent = selected.length + (selected.length === 1 ? ' RECORD' : ' RECORDS');
      const counts = [
        { label:'Delivered', key:'delivered', count:selected.filter(row=>row.status==='Delivered').length },
        { label:'In Transit', key:'transit', count:selected.filter(row=>row.status==='In Transit').length },
        { label:'Delayed', key:'delayed', count:selected.filter(row=>row.status==='Delayed').length }
      ];
      const maxCount = Math.max(1,...counts.map(item=>item.count));
      chartEl.innerHTML = selected.length ? counts.map(item => `
        <div class="lab-chart-column">
          <span class="lab-chart-value">${item.count}</span>
          <div class="lab-chart-track"><div class="lab-chart-bar ${item.key}" style="height:${item.count / maxCount * 100}%"></div></div>
          <span class="lab-chart-label">${item.label}</span>
        </div>`).join('') : '<div class="lab-empty">No shipments match these filters.</div>';
      rowsEl.innerHTML = selected.length ? selected.map(row => {
        const statusClass = row.status === 'Delivered' ? 'delivered' : row.status === 'Delayed' ? 'delayed' : 'transit';
        return `<tr><td>${escapeText(row.id)}</td><td>${escapeText(row.region)}</td><td>${escapeText(row.carrier)}</td><td><span class="lab-status ${statusClass}">${escapeText(row.status)}</span></td><td>${row.delay} day${row.delay === 1 ? '' : 's'}</td><td>${money(row.freight)}</td></tr>`;
      }).join('') : '<tr><td colspan="6">No matching records. Try another filter.</td></tr>';
      if (!selected.length) {
        insightTitle.textContent = 'No matching shipments';
        insightText.textContent = 'This filter combination returns no sample rows. Reset the filters or choose another region or status.';
      } else if (late.length) {
        const worst = late.reduce((a,b) => a.delay >= b.delay ? a : b);
        insightTitle.textContent = `${late.length} late shipment${late.length===1?'':'s'} in this view`;
        insightText.textContent = `The average delay among late records is ${averageDelay.toFixed(1)} days. The longest delay is ${worst.delay} days on ${worst.id} (${worst.region}). Compare regions to see where the delay pattern changes.`;
      } else {
        insightTitle.textContent = 'No recorded delivery delays';
        insightText.textContent = 'There are no positive delay values in this filtered view. Check the status mix as well as the delivered-only on-time rate before drawing conclusions.';
      }
    };
    regionSelect.addEventListener('change', renderLab);
    statusSelect.addEventListener('change', renderLab);
    lab.querySelector('#lab-reset').addEventListener('click', () => {
      regionSelect.value = 'All';
      statusSelect.value = 'All';
      renderLab();
    });
    renderLab();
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