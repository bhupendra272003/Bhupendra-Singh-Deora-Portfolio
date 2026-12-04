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


  // CSV Studio: files are read locally with FileReader; no upload or network request is made.
  const csvInput = document.querySelector('#csv-upload');
  if (csvInput) {
    const fileName = document.querySelector('#csv-file-name');
    const message = document.querySelector('#csv-message');
    const workspace = document.querySelector('#csv-workspace');
    const rowTotal = document.querySelector('#csv-row-total');
    const columnTotal = document.querySelector('#csv-column-total');
    const filterColumn = document.querySelector('#csv-filter-column');
    const filterValue = document.querySelector('#csv-filter-value');
    const numberColumn = document.querySelector('#csv-number-column');
    const insight = document.querySelector('#csv-insight-card');
    const previewHead = document.querySelector('#csv-preview-head');
    const previewBody = document.querySelector('#csv-preview-body');
    const previewCount = document.querySelector('#csv-preview-count');
    let csvHeaders = [];
    let csvRecords = [];
    let numericColumns = [];

    const setCsvMessage = (text, kind='') => {
      message.textContent = text;
      message.className = 'csv-message' + (kind ? ' is-' + kind : '');
    };
    const parseCsv = source => {
      const rows = [];
      let row = [], field = '', quoted = false;
      for (let i = 0; i < source.length; i += 1) {
        const char = source[i];
        if (quoted) {
          if (char === '"' && source[i + 1] === '"') { field += '"'; i += 1; }
          else if (char === '"') quoted = false;
          else field += char;
        } else if (char === '"' && field.length === 0) quoted = true;
        else if (char === ',') { row.push(field); field = ''; }
        else if (char === '\n' || char === '\r') {
          row.push(field); field = '';
          if (row.some(value => value.trim() !== '')) rows.push(row);
          row = [];
          if (char === '\r' && source[i + 1] === '\n') i += 1;
        } else field += char;
      }
      if (quoted) throw new Error('This CSV has an unclosed quoted field. Please check the file and try again.');
      row.push(field);
      if (row.some(value => value.trim() !== '')) rows.push(row);
      return rows;
    };
    const numericValue = value => {
      const clean = String(value ?? '').trim().replace(/[,₹$€£\s]/g, '');
      if (!clean || !/^-?(?:\d+\.?\d*|\.\d+)$/.test(clean)) return null;
      const number = Number(clean);
      return Number.isFinite(number) ? number : null;
    };
    const addOption = (select, label, value) => {
      const option = document.createElement('option');
      option.textContent = label;
      option.value = value;
      select.appendChild(option);
    };
    const makeCell = (tag, value, className='') => {
      const cell = document.createElement(tag);
      cell.textContent = value;
      if (className) cell.className = className;
      return cell;
    };
    const currentRecords = () => {
      const col = filterColumn.value;
      const wanted = filterValue.value;
      if (!col || !wanted) return csvRecords;
      const index = Number(col);
      return csvRecords.filter(record => record[index] === wanted);
    };
    const renderCsvPreview = () => {
      const filtered = currentRecords();
      const shownHeaders = csvHeaders.slice(0, 8);
      previewHead.replaceChildren();
      previewBody.replaceChildren();
      const headerRow = document.createElement('tr');
      shownHeaders.forEach(name => headerRow.appendChild(makeCell('th', name)));
      previewHead.appendChild(headerRow);
      filtered.slice(0, 8).forEach(record => {
        const tr = document.createElement('tr');
        record.slice(0, 8).forEach(value => tr.appendChild(makeCell('td', value || '—')));
        previewBody.appendChild(tr);
      });
      if (!filtered.length) {
        const tr = document.createElement('tr');
        const td = makeCell('td', 'No rows match this filter. Choose another value or clear the filter.', 'csv-empty');
        td.colSpan = Math.max(1, shownHeaders.length);
        tr.appendChild(td);
        previewBody.appendChild(tr);
      }
      previewCount.textContent = filtered.length + (filtered.length === 1 ? ' MATCHING ROW' : ' MATCHING ROWS') + ' · SHOWING ' + Math.min(8, filtered.length);
      if (numberColumn.value !== '') renderNumericInsight(filtered);
    };
    const renderNumericInsight = records => {
      const index = Number(numberColumn.value);
      const values = records.map(record => numericValue(record[index])).filter(value => value !== null);
      insight.replaceChildren();
      insight.appendChild(makeCell('span', 'NUMERIC COLUMN / ' + (csvHeaders[index] || 'Selected column')));
      const p = document.createElement('p');
      if (!values.length) p.textContent = 'No numeric values remain in this filtered view.';
      else {
        const sum = values.reduce((total, value) => total + value, 0);
        const avg = sum / values.length;
        const format = value => new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 }).format(value);
        p.textContent = values.length + ' numeric values · Sum ' + format(sum) + ' · Average ' + format(avg) + ' · Min ' + format(Math.min(...values)) + ' · Max ' + format(Math.max(...values));
      }
      insight.appendChild(p);
    };
    const prepareCsvWorkspace = rows => {
      csvHeaders = rows[0].map((name, index) => name.trim() || 'Column ' + (index + 1));
      const seen = {};
      csvHeaders = csvHeaders.map(name => {
        seen[name] = (seen[name] || 0) + 1;
        return seen[name] > 1 ? name + ' (' + seen[name] + ')' : name;
      });
      csvRecords = rows.slice(1, 10001).map(row => csvHeaders.map((_, index) => (row[index] ?? '').trim()));
      numericColumns = csvHeaders.map((_, index) => index).filter(index => {
        const nonEmpty = csvRecords.map(row => row[index]).filter(value => value !== '');
        return nonEmpty.length > 0 && nonEmpty.filter(value => numericValue(value) !== null).length / nonEmpty.length >= 0.8;
      });
      rowTotal.textContent = new Intl.NumberFormat('en-IN').format(csvRecords.length);
      columnTotal.textContent = csvHeaders.length;
      filterColumn.replaceChildren();
      addOption(filterColumn, 'No filter', '');
      csvHeaders.forEach((name, index) => addOption(filterColumn, name, String(index)));
      filterColumn.disabled = false;
      filterValue.replaceChildren();
      addOption(filterValue, 'All values', '');
      filterValue.disabled = true;
      numberColumn.replaceChildren();
      addOption(numberColumn, 'Choose numeric column', '');
      numericColumns.forEach(index => addOption(numberColumn, csvHeaders[index], String(index)));
      numberColumn.disabled = numericColumns.length === 0;
      insight.replaceChildren();
      insight.appendChild(makeCell('span', 'QUICK COLUMN INSIGHT'));
      const hint = document.createElement('p');
      hint.textContent = numericColumns.length ? 'Select a numeric column to calculate count, sum, average, minimum and maximum.' : 'No numeric columns were detected. You can still filter and preview the records.';
      insight.appendChild(hint);
      workspace.hidden = false;
      renderCsvPreview();
    };

    csvInput.addEventListener('change', () => {
      const file = csvInput.files && csvInput.files[0];
      if (!file) return;
      fileName.textContent = file.name;
      workspace.hidden = true;
      if (!/\.csv$/i.test(file.name) && file.type !== 'text/csv') {
        setCsvMessage('Please choose a .csv file.', 'error'); return;
      }
      if (file.size > 5 * 1024 * 1024) {
        setCsvMessage('This file is larger than 5 MB. Please choose a smaller CSV.', 'error'); return;
      }
      if (file.size === 0) {
        setCsvMessage('This CSV file is empty.', 'error'); return;
      }
      const reader = new FileReader();
      reader.onerror = () => setCsvMessage('The file could not be read. Please try another CSV.', 'error');
      reader.onload = () => {
        try {
          const content = String(reader.result || '').replace(/^\uFEFF/, '');
          const parsed = parseCsv(content);
          if (parsed.length < 2 || !parsed[0].length) throw new Error('The CSV needs a header row and at least one data row.');
          if (parsed[0].length > 100) throw new Error('This CSV has more than 100 columns. Please simplify it and try again.');
          prepareCsvWorkspace(parsed);
          const truncated = parsed.length - 1 > 10000;
          setCsvMessage('Loaded ' + new Intl.NumberFormat('en-IN').format(csvRecords.length) + ' data rows from ' + file.name + '. Processing stays in this browser.' + (truncated ? ' First 10,000 rows are used in this demo.' : ''), 'success');
        } catch (error) {
          workspace.hidden = true;
          setCsvMessage(error.message || 'Could not parse this CSV. Please check its format.', 'error');
        }
      };
      reader.readAsText(file);
    });
    filterColumn.addEventListener('change', () => {
      filterValue.replaceChildren();
      addOption(filterValue, 'All values', '');
      if (filterColumn.value !== '') {
        const index = Number(filterColumn.value);
        const unique = [...new Set(csvRecords.map(record => record[index]).filter(value => value !== ''))].sort((a,b) => a.localeCompare(b)).slice(0, 100);
        unique.forEach(value => addOption(filterValue, value, value));
        filterValue.disabled = false;
      } else filterValue.disabled = true;
      renderCsvPreview();
    });
    filterValue.addEventListener('change', renderCsvPreview);
    numberColumn.addEventListener('change', () => renderNumericInsight(currentRecords()));
    document.querySelector('#csv-clear-filter').addEventListener('click', () => {
      filterColumn.value = '';
      filterValue.replaceChildren();
      addOption(filterValue, 'All values', '');
      filterValue.disabled = true;
      numberColumn.value = '';
      renderCsvPreview();
      insight.replaceChildren();
      insight.appendChild(makeCell('span', 'QUICK COLUMN INSIGHT'));
      const p = document.createElement('p');
      p.textContent = 'Select a numeric column to calculate its count, sum, average, minimum and maximum.';
      insight.appendChild(p);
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