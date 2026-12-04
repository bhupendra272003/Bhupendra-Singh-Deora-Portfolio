(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (menuButton && nav) {
    const closeNavigation = () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
    };
    menuButton.addEventListener('click', () => {
      const open = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('open', !open);
      menuButton.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation');
      if (!open && window.matchMedia('(max-width: 720px)').matches) {
        nav.querySelector('a')?.focus({ preventScroll: true });
      }
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeNavigation));
    document.addEventListener('pointerdown', event => {
      if (menuButton.getAttribute('aria-expanded') === 'true' &&
          !nav.contains(event.target) && !menuButton.contains(event.target)) closeNavigation();
    });
    window.addEventListener('resize', () => {
      if (window.matchMedia('(min-width: 721px)').matches) closeNavigation();
    }, { passive: true });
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
  const scrollRoot = document.documentElement;
  const heroStage = document.querySelector('[data-hero-stage]');
  const parallaxArt = document.querySelector('[data-parallax]');
  const motionQuery = window.matchMedia('(min-width: 721px) and (prefers-reduced-motion: no-preference)');
  let parallaxVisible = !('IntersectionObserver' in window);
  if (parallaxArt && 'IntersectionObserver' in window) {
    const parallaxObserver = new IntersectionObserver(entries => {
      parallaxVisible = entries.some(entry => entry.isIntersecting);
      if (parallaxVisible) requestScrollUpdate();
    }, { rootMargin: '120px 0px' });
    parallaxObserver.observe(parallaxArt);
  }
  const updateScrollProgress = () => {
    const max = scrollRoot.scrollHeight - window.innerHeight;
    scrollRoot.style.setProperty('--scroll-progress', max > 0 ? String(window.scrollY / max) : '0');
    if (heroStage && motionQuery.matches) {
      const travel = Math.max(1, heroStage.offsetHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, -heroStage.getBoundingClientRect().top / travel));
      heroStage.style.setProperty('--hero-progress', progress.toFixed(4));
    } else if (heroStage) {
      heroStage.style.setProperty('--hero-progress', '0');
    }
    if (parallaxArt && parallaxVisible && motionQuery.matches) {
      const bounds = parallaxArt.getBoundingClientRect();
      const progress = Math.max(-1, Math.min(1, (window.innerHeight * .5 - (bounds.top + bounds.height * .5)) / window.innerHeight));
      parallaxArt.style.setProperty('--art-shift', (progress * 16).toFixed(1) + 'px');
    } else if (parallaxArt && !motionQuery.matches) {
      parallaxArt.style.setProperty('--art-shift', '0px');
    }
    scrollTicking = false;
  };
  function requestScrollUpdate() {
    if (!scrollTicking && !document.hidden) {
      scrollTicking = true;
      window.requestAnimationFrame(updateScrollProgress);
    }
  }
  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', requestScrollUpdate, { passive: true });
  document.addEventListener('visibilitychange', () => {
    document.body.classList.toggle('page-hidden', document.hidden);
    if (!document.hidden) requestScrollUpdate();
  });
  document.body.classList.toggle('page-hidden', document.hidden);
  motionQuery.addEventListener?.('change', requestScrollUpdate);
  requestScrollUpdate();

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



  // SQL Playground: a deliberately scoped, in-browser SQL practice engine.
  const sqlLab = document.querySelector('#sql-playground');
  if (sqlLab) {
    const sqlData = {
      customers: [
        {customer_id:1,name:'Aarav Mehta',city:'Udaipur',segment:'Retail'},
        {customer_id:2,name:'Diya Sharma',city:'Jaipur',segment:'Corporate'},
        {customer_id:3,name:'Kabir Singh',city:'Jodhpur',segment:'Retail'},
        {customer_id:4,name:'Meera Joshi',city:'Udaipur',segment:'Small Business'},
        {customer_id:5,name:'Ishaan Khan',city:'Kota',segment:'Corporate'},
        {customer_id:6,name:'Anaya Patel',city:'Jaipur',segment:'Retail'},
        {customer_id:7,name:'Reyansh Jain',city:'Ajmer',segment:'Small Business'},
        {customer_id:8,name:'Saanvi Rao',city:'Udaipur',segment:'Corporate'}
      ],
      orders: [
        {order_id:1001,customer_id:1,order_date:'2026-01-05',amount:4200,status:'Delivered'},
        {order_id:1002,customer_id:2,order_date:'2026-01-08',amount:8900,status:'Delivered'},
        {order_id:1003,customer_id:3,order_date:'2026-01-12',amount:2600,status:'Pending'},
        {order_id:1004,customer_id:1,order_date:'2026-02-02',amount:6100,status:'Delivered'},
        {order_id:1005,customer_id:4,order_date:'2026-02-09',amount:3400,status:'Cancelled'},
        {order_id:1006,customer_id:5,order_date:'2026-02-14',amount:12500,status:'Delivered'},
        {order_id:1007,customer_id:6,order_date:'2026-02-20',amount:5400,status:'Pending'},
        {order_id:1008,customer_id:7,order_date:'2026-03-03',amount:7200,status:'Delivered'},
        {order_id:1009,customer_id:8,order_date:'2026-03-11',amount:9800,status:'Delivered'},
        {order_id:1010,customer_id:2,order_date:'2026-03-18',amount:3100,status:'Pending'},
        {order_id:1011,customer_id:4,order_date:'2026-03-22',amount:4600,status:'Delivered'},
        {order_id:1012,customer_id:5,order_date:'2026-03-27',amount:2800,status:'Cancelled'}
      ],
      products: [
        {product_id:1,product_name:'Laptop Stand',category:'Accessories'},
        {product_id:2,product_name:'Wireless Mouse',category:'Accessories'},
        {product_id:3,product_name:'Office Chair',category:'Furniture'},
        {product_id:4,product_name:'Monitor',category:'Electronics'},
        {product_id:5,product_name:'Desk Lamp',category:'Furniture'}
      ]
    };
    const sqlEditor=sqlLab.querySelector('#sql-query'),sqlHead=sqlLab.querySelector('#sql-result-head'),sqlBody=sqlLab.querySelector('#sql-result-body');
    const sqlStatus=sqlLab.querySelector('#sql-result-status'),sqlCount=sqlLab.querySelector('#sql-result-count'),sqlMessage=sqlLab.querySelector('#sql-result-message');
    const sqlExamples={
      all:'SELECT customer_id, name, city, segment\nFROM customers\nLIMIT 8;',
      where:"SELECT order_id, amount, status\nFROM orders\nWHERE status = 'Delivered' AND amount > 5000\nORDER BY amount DESC;",
      group:'SELECT city, COUNT(*) AS customers\nFROM customers\nGROUP BY city\nORDER BY customers DESC;',
      join:'SELECT c.name, c.city, o.order_id, o.amount, o.status\nFROM customers c\nINNER JOIN orders o ON c.customer_id = o.customer_id\nORDER BY o.amount DESC\nLIMIT 8;',
      order:'SELECT order_id, order_date, amount\nFROM orders\nORDER BY amount DESC\nLIMIT 5;'
    };
    const splitSqlList=source=>{
      const parts=[];let current='',depth=0,quote='';
      for(let i=0;i<source.length;i+=1){const ch=source[i];
        if(quote){current+=ch;if(ch===quote&&source[i+1]===quote)current+=source[++i];else if(ch===quote)quote='';}
        else if(ch==="'"||ch==='"'){quote=ch;current+=ch;}
        else if(ch==='('){depth+=1;current+=ch;}else if(ch===')'){depth-=1;current+=ch;}
        else if(ch===','&&depth===0){parts.push(current.trim());current='';}else current+=ch;
      }
      if(current.trim())parts.push(current.trim());return parts;
    };
    const sqlLiteral=raw=>{
      const value=raw.trim();
      if((value.startsWith("'")&&value.endsWith("'"))||(value.startsWith('"')&&value.endsWith('"')))return value.slice(1,-1).replace(/''/g,"'");
      if(/^null$/i.test(value))return null;
      if(/^-?\d+(?:\.\d+)?$/.test(value))return Number(value);
      return {field:value.replace(/\s+/g,'')};
    };
    const sqlField=(row,raw)=>{
      const key=raw.trim().replace(/\`/g,'').replace(/^\[|\]$/g,'');
      if(key==='*')return row;
      if(Object.prototype.hasOwnProperty.call(row,key))return row[key];
      const short=key.split('.').pop();
      if(Object.prototype.hasOwnProperty.call(row,short))return row[short];
      throw new Error('Unknown column "'+key+'". Check the table schema and column spelling.');
    };
    const sqlCompare=(a,b)=>{
      if(a==null&&b==null)return 0;if(a==null)return -1;if(b==null)return 1;
      const na=Number(a),nb=Number(b);
      if(String(a).trim()!==''&&String(b).trim()!==''&&Number.isFinite(na)&&Number.isFinite(nb))return na-nb;
      return String(a).localeCompare(String(b),undefined,{sensitivity:'base'});
    };
    const sqlCondition=(row,condition)=>{
      const m=condition.trim().match(/^([\w.\[\]`]+)\s*(>=|<=|<>|!=|=|>|<|LIKE)\s*(.+)$/i);
      if(!m)throw new Error('Could not read WHERE condition: '+condition);
      const left=sqlField(row,m[1]),op=m[2].toUpperCase(),parsed=sqlLiteral(m[3]);
      const right=parsed&&typeof parsed==='object'&&'field'in parsed?sqlField(row,parsed.field):parsed,cmp=sqlCompare(left,right);
      if(op==='=')return cmp===0;if(op==='!='||op==='<>')return cmp!==0;if(op==='>')return cmp>0;if(op==='<')return cmp<0;if(op==='>=')return cmp>=0;if(op==='<=')return cmp<=0;
      if(op==='LIKE'){
        const escaped=String(right).split('').map(ch=>'.+?^$(){}|[]\\'.includes(ch)?'\\'+ch:ch).join('');
        return new RegExp('^'+escaped.replace(/%/g,'.*').replace(/_/g,'.')+'$','i').test(String(left??''));
      }
      return false;
    };
    const sqlWhere=(row,clause)=>clause.split(/\s+OR\s+/i).some(group=>group.split(/\s+AND\s+/i).every(condition=>sqlCondition(row,condition)));
    const sqlResolveTable=(name,alias)=>{
      const table=name.toLowerCase();if(!sqlData[table])throw new Error('Unknown table "'+name+'". Available tables: customers, orders, products.');
      return {table,alias:alias||table};
    };
    const sqlBuildContext=(alias,record)=>{
      const context={};Object.entries(record).forEach(([key,value])=>{context[alias+'.'+key]=value;if(!(key in context))context[key]=value;});return context;
    };
    const sqlSelect=source=>{
      const query=source.replace(/--[^\n]*/g,'').trim().replace(/;\s*$/,'');
      const head=query.match(/^SELECT\s+(DISTINCT\s+)?([\s\S]+?)\s+FROM\s+([\s\S]+)$/i);
      if(!head)throw new Error('Start with SELECT ... FROM ... and use a supported query pattern.');
      const distinct=Boolean(head[1]),selectClause=head[2].trim(),rest=head[3].trim(),clauses={};
      const pattern=/\s+(WHERE|GROUP\s+BY|ORDER\s+BY|LIMIT)\b/ig;let m;
      while((m=pattern.exec(rest))!==null){const key=m[1].toUpperCase().replace(/\s+/g,' ');if(clauses[key])throw new Error('Duplicate '+key+' clause.');clauses[key]={start:m.index,end:pattern.lastIndex};}
      const starts=Object.entries(clauses).sort((a,b)=>a[1].start-b[1].start);
      const fromPart=starts.length?rest.slice(0,starts[0][1].start).trim():rest;
      starts.forEach(([key,entry,index])=>{const next=starts.find(pair=>pair[1].start>entry.start);clauses[key].value=rest.slice(entry.end,next?next[1].start:rest.length).trim();});
      const baseMatch=fromPart.match(/^([a-zA-Z_]\w*)(?:\s+(?:AS\s+)?([a-zA-Z_]\w*))?/i);
      if(!baseMatch)throw new Error('Could not identify the FROM table.');
      const base=sqlResolveTable(baseMatch[1],baseMatch[2]);let contexts=sqlData[base.table].map(row=>sqlBuildContext(base.alias,row));
      const joinRest=fromPart.slice(baseMatch[0].length).trim();
      const joinRegex=/\s*(?:(LEFT|INNER)\s+)?JOIN\s+([a-zA-Z_]\w*)(?:\s+(?:AS\s+)?([a-zA-Z_]\w*))?\s+ON\s+([\w.]+)\s*=\s*([\w.]+)(?=\s+(?:(?:LEFT|INNER)\s+)?JOIN\b|$)/ig;
      let joinMatch;
      while((joinMatch=joinRegex.exec(joinRest))!==null){
        const type=(joinMatch[1]||'INNER').toUpperCase(),joined=sqlResolveTable(joinMatch[2],joinMatch[3]),next=[];
        contexts.forEach(context=>{let hits=0;sqlData[joined.table].forEach(record=>{
          const combined={...context,...sqlBuildContext(joined.alias,record)};
          if(sqlCompare(sqlField(combined,joinMatch[4]),sqlField(combined,joinMatch[5]))===0){next.push(combined);hits+=1;}
        });
        if(type==='LEFT'&&!hits){const blank={...context};Object.keys(sqlData[joined.table][0]||{}).forEach(key=>{blank[joined.alias+'.'+key]=null;if(!(key in blank))blank[key]=null;});next.push(blank);}
        });contexts=next;
      }
      if(joinRest.replace(joinRegex,'').trim())throw new Error('Unsupported FROM/JOIN syntax. Use INNER JOIN or LEFT JOIN with an equality condition.');
      if(clauses.WHERE)contexts=contexts.filter(row=>sqlWhere(row,clauses.WHERE.value));
      const groups=clauses['GROUP BY']?splitSqlList(clauses['GROUP BY'].value):[],items=splitSqlList(selectClause);
      const aggregate=items.some(item=>/^(COUNT|SUM|AVG|MIN|MAX)\s*\(/i.test(item));let result=[];
      if(groups.length||aggregate){
        const buckets=new Map();
        if(groups.length)contexts.forEach(row=>{const key=JSON.stringify(groups.map(field=>sqlField(row,field)));if(!buckets.has(key))buckets.set(key,[]);buckets.get(key).push(row);});
        else buckets.set('__all__',contexts);
        buckets.forEach(group=>{
          const representative=group[0]||{},output={};
          items.forEach(item=>{
            const agg=item.match(/^(COUNT|SUM|AVG|MIN|MAX)\s*\(\s*(\*|[\w.]+)\s*\)(?:\s+AS\s+([\w]+))?$/i);
            if(agg){
              const fn=agg[1].toUpperCase(),field=agg[2],alias=agg[3]||fn.toLowerCase(),values=field==='*'?group:group.map(row=>sqlField(row,field)).filter(v=>v!=null);
              let value=0;if(fn==='COUNT')value=values.length;if(fn==='SUM')value=values.reduce((sum,v)=>sum+Number(v||0),0);
              if(fn==='AVG')value=values.length?values.reduce((sum,v)=>sum+Number(v||0),0)/values.length:null;
              if(fn==='MIN')value=values.length?values.reduce((a,b)=>sqlCompare(a,b)<=0?a:b):null;
              if(fn==='MAX')value=values.length?values.reduce((a,b)=>sqlCompare(a,b)>=0?a:b):null;output[alias]=value;
            }else{
              const fm=item.match(/^([\w.]+)(?:\s+AS\s+([\w]+))?$/i);if(!fm)throw new Error('Unsupported SELECT expression: '+item);
              output[fm[2]||fm[1].split('.').pop()]=sqlField(representative,fm[1]);
            }
          });result.push(output);
        });
      }else contexts.forEach(row=>{
        const output={};items.forEach(item=>{
          if(item==='*'){Object.entries(row).filter(([key])=>!key.includes('.')).forEach(([key,value])=>output[key]=value);return;}
          const star=item.match(/^([\w]+)\.\*$/);if(star){Object.entries(row).filter(([key])=>key.startsWith(star[1]+'.')).forEach(([key,value])=>output[key.slice(star[1].length+1)]=value);return;}
          const fm=item.match(/^([\w.]+)(?:\s+AS\s+([\w]+))?$/i);if(!fm)throw new Error('Unsupported SELECT expression: '+item);
          output[fm[2]||fm[1].split('.').pop()]=sqlField(row,fm[1]);
        });result.push(output);
      });
      if(distinct){const seen=new Set();result=result.filter(row=>{const key=JSON.stringify(row);if(seen.has(key))return false;seen.add(key);return true;});}
      if(clauses['ORDER BY']){
        const orders=splitSqlList(clauses['ORDER BY'].value).map(part=>{const om=part.match(/^([\w.]+)(?:\s+(ASC|DESC))?$/i);if(!om)throw new Error('Unsupported ORDER BY expression: '+part);return {field:om[1].split('.').pop(),direction:(om[2]||'ASC').toUpperCase()};});
        result.sort((a,b)=>{for(const order of orders){const diff=sqlCompare(a[order.field],b[order.field]);if(diff)return order.direction==='DESC'?-diff:diff;}return 0;});
      }
      if(clauses.LIMIT){const limit=Number(clauses.LIMIT.value);if(!Number.isInteger(limit)||limit<0||limit>1000)throw new Error('LIMIT must be a whole number between 0 and 1000.');result=result.slice(0,limit);}
      return result;
    };
    let sqlResult=[];
    const renderSqlResult=()=>{
      const headers=sqlResult.length?Object.keys(sqlResult[0]):[];sqlHead.replaceChildren();sqlBody.replaceChildren();
      if(!headers.length){const tr=document.createElement('tr'),td=document.createElement('td');td.colSpan=1;td.className='csv-empty';td.textContent='Query returned no rows.';tr.appendChild(td);sqlBody.appendChild(tr);return;}
      const headerRow=document.createElement('tr');headers.forEach(name=>{const th=document.createElement('th');th.scope='col';th.textContent=name;headerRow.appendChild(th);});sqlHead.appendChild(headerRow);
      sqlResult.slice(0,100).forEach(row=>{const tr=document.createElement('tr');headers.forEach(key=>{const td=document.createElement('td');td.textContent=row[key]===null?'NULL':String(row[key]);tr.appendChild(td);});sqlBody.appendChild(tr);});
    };
    const runSql=()=>{
      try{sqlResult=sqlSelect(sqlEditor.value);renderSqlResult();sqlStatus.textContent='SUCCESS';sqlStatus.classList.remove('is-error');sqlCount.textContent=sqlResult.length+' ROWS';sqlMessage.textContent='Query completed locally. '+sqlResult.length+' result row(s) returned.';sqlMessage.classList.remove('is-error');}
      catch(error){sqlStatus.textContent='ERROR';sqlStatus.classList.add('is-error');sqlCount.textContent='Query not run';sqlMessage.textContent=error.message||'Could not run this query.';sqlMessage.classList.add('is-error');sqlHead.replaceChildren();sqlBody.replaceChildren();const tr=document.createElement('tr'),td=document.createElement('td');td.className='csv-empty';td.textContent='Fix the query and run it again.';tr.appendChild(td);sqlBody.appendChild(tr);}
    };
    sqlLab.querySelectorAll('[data-sql-example]').forEach(button=>button.addEventListener('click',()=>{sqlEditor.value=sqlExamples[button.dataset.sqlExample]||sqlExamples.all;sqlEditor.focus();runSql();}));
    sqlLab.querySelector('#sql-run').addEventListener('click',runSql);
    sqlLab.querySelector('#sql-reset').addEventListener('click',()=>{sqlEditor.value=sqlExamples.group;runSql();});
    sqlEditor.addEventListener('keydown',event=>{if((event.ctrlKey||event.metaKey)&&event.key==='Enter'){event.preventDefault();runSql();}});
    runSql();
  }


  // Python-inspired data cleaning studio. All CSV processing remains in-browser.
  const pythonLab=document.querySelector('#python-lab');
  if(pythonLab){
    const sampleRows=[
      ['order_id','customer','city','quantity','amount'],
      ['5001','Aarav Mehta','Udaipur','2','2400'],
      ['5002','Diya Sharma','Jaipur','1','1800'],
      ['5003','Kabir Singh','Jodhpur','','3200'],
      ['5004','Meera Joshi','Udaipur','3',''],
      ['5005','Ishaan Khan','Kota','2','4100'],
      ['5006','Anaya Patel','Jaipur','1','2100'],
      ['5007','Reyansh Jain','Ajmer','2','2800'],
      ['5008','Saanvi Rao','Udaipur','1','3600'],
      ['5008','Saanvi Rao','Udaipur','1','3600'],
      ['5003','Kabir Singh','Jodhpur','','3200']
    ];
    const pyFile=pythonLab.querySelector('#py-file'),pyName=pythonLab.querySelector('#py-file-name');
    const pyHead=pythonLab.querySelector('#py-head'),pyBody=pythonLab.querySelector('#py-body'),pyMessage=pythonLab.querySelector('#py-message');
    const pyDownload=pythonLab.querySelector('#py-download');
    let pyHeaders=[],pyRows=[],pyOriginal=[],pyDirty=false,pySourceName='sample-retail-orders';
    const parseCsv=text=>{
      const rows=[];let row=[],field='',quoted=false;
      for(let i=0;i<text.length;i+=1){
        const ch=text[i];
        if(quoted){if(ch==='"'&&text[i+1]==='"'){field+='"';i+=1;}else if(ch==='"')quoted=false;else field+=ch;}
        else if(ch==='"'&&field.length===0)quoted=true;
        else if(ch===','){row.push(field);field='';}
        else if(ch==='\n'||ch==='\r'){if(ch==='\r'&&text[i+1]==='\n')i+=1;row.push(field);if(row.some(value=>value.trim()!==''))rows.push(row);row=[];field='';}
        else field+=ch;
      }
      if(quoted)throw new Error('CSV contains an unclosed quotation mark.');
      if(field.length||row.length){row.push(field);if(row.some(value=>value.trim()!==''))rows.push(row);}
      return rows;
    };
    const pySetMessage=(message,isError=false)=>{pyMessage.textContent=message;pyMessage.classList.toggle('is-error',isError);};
    const pyCountIssues=()=>{
      const seen=new Set();let duplicates=0,missing=0;
      pyRows.forEach(row=>{
        const key=JSON.stringify(row);
        if(seen.has(key))duplicates+=1;else seen.add(key);
        row.forEach(value=>{if(value==null||String(value).trim()==='')missing+=1;});
      });
      return {duplicates,missing};
    };
    const pyRender=()=>{
      const issues=pyCountIssues();
      pythonLab.querySelector('#py-rows').textContent=pyRows.length.toLocaleString();
      pythonLab.querySelector('#py-duplicates').textContent=issues.duplicates.toLocaleString();
      pythonLab.querySelector('#py-missing').textContent=issues.missing.toLocaleString();
      pythonLab.querySelector('#py-columns').textContent=pyHeaders.length.toLocaleString();
      pyHead.replaceChildren();pyBody.replaceChildren();
      const headRow=document.createElement('tr');
      pyHeaders.forEach(name=>{const th=document.createElement('th');th.scope='col';th.textContent=name;headRow.appendChild(th);});
      pyHead.appendChild(headRow);
      pyRows.slice(0,12).forEach(row=>{
        const tr=document.createElement('tr');
        row.forEach(value=>{
          const td=document.createElement('td');
          const empty=value==null||String(value).trim()==='';
          td.textContent=empty?'MISSING':String(value);
          if(empty)td.classList.add('py-missing-cell');
          tr.appendChild(td);
        });
        pyBody.appendChild(tr);
      });
      if(!pyRows.length){const tr=document.createElement('tr'),td=document.createElement('td');td.colSpan=Math.max(1,pyHeaders.length);td.textContent='No records in this dataset.';tr.appendChild(td);pyBody.appendChild(tr);}
      pythonLab.querySelector('#py-preview-mode').textContent=pyDirty?'AFTER CLEANING':'BEFORE CLEANING';
      pyDownload.disabled=!pyDirty;
    };
    const pyLoad=(headers,rows,name)=>{
      if(!headers.length)throw new Error('The CSV file does not contain a header row.');
      if(headers.length>50)throw new Error('This studio supports up to 50 columns.');
      if(rows.length>10000)throw new Error('This studio supports up to 10,000 data rows.');
      const normalized=headers.map((value,index)=>String(value??'').trim()||'column_'+(index+1));
      if(new Set(normalized).size!==normalized.length)throw new Error('Column names must be unique. Please rename duplicate headers in your CSV.');
      pyHeaders=normalized;
      pyRows=rows.map(row=>Array.from({length:headers.length},(_,index)=>String(row[index]??'')));
      pyOriginal=pyRows.map(row=>row.slice());pyDirty=false;pySourceName=name;
      pyName.textContent=name+' · '+pyRows.length.toLocaleString()+' rows';
      pyRender();
    };
    const pyApply=(action)=>{
      if(!pyRows.length){pySetMessage('There are no data rows to clean.',true);return;}
      let changed=0;
      if(action==='duplicates'||action==='all'){
        const seen=new Set(),before=pyRows.length;
        pyRows=pyRows.filter(row=>{const key=JSON.stringify(row);if(seen.has(key))return false;seen.add(key);return true;});
        changed+=before-pyRows.length;
      }
      if(action==='missing'||action==='all'){
        pyHeaders.forEach((_,column)=>{
          const values=pyRows.map(row=>row[column]).filter(value=>value!=null&&String(value).trim()!=='');
          const numeric=values.length>0&&values.every(value=>Number.isFinite(Number(value)));
          let replacement='';
          if(numeric){
            const sorted=values.map(Number).sort((a,b)=>a-b),middle=Math.floor(sorted.length/2);
            replacement=String(sorted.length%2?sorted[middle]:(sorted[middle-1]+sorted[middle])/2);
          }else if(values.length){
            const counts=new Map();values.forEach(value=>counts.set(value,(counts.get(value)||0)+1));
            replacement=[...counts.entries()].sort((a,b)=>b[1]-a[1])[0][0];
          }
          pyRows.forEach(row=>{if(row[column]==null||String(row[column]).trim()===''){row[column]=replacement;changed+=1;}});
        });
      }
      if(action==='trim'||action==='all'){
        pyRows.forEach(row=>row.forEach((value,index)=>{const trimmed=String(value??'').trim();if(trimmed!==value){row[index]=trimmed;changed+=1;}}));
      }
      pyDirty=true;pyRender();
      const labels={duplicates:'Duplicate rows removed.',missing:'Missing values filled using numeric medians and text modes.',trim:'Whitespace trimmed from text fields.',all:'All cleaning steps completed.'};
      pySetMessage(labels[action]+' '+changed+' change(s) made. Review the preview, then download the cleaned CSV.');
    };
    pythonLab.querySelector('#py-remove-duplicates').addEventListener('click',()=>pyApply('duplicates'));
    pythonLab.querySelector('#py-fill-missing').addEventListener('click',()=>pyApply('missing'));
    pythonLab.querySelector('#py-trim-text').addEventListener('click',()=>pyApply('trim'));
    pythonLab.querySelector('#py-clean-all').addEventListener('click',()=>pyApply('all'));
    pythonLab.querySelector('#py-reset').addEventListener('click',()=>{
      pyLoad(sampleRows[0],sampleRows.slice(1),'sample-retail-orders');
      pySetMessage('Sample dataset restored. It contains intentional duplicate rows and missing values for practice.');
    });
    pyFile.addEventListener('change',async()=>{
      const file=pyFile.files&&pyFile.files[0];if(!file)return;
      if(file.size>5*1024*1024){pySetMessage('File is larger than 5 MB. Choose a smaller CSV.',true);pyFile.value='';return;}
      if(!/\.csv$/i.test(file.name)&&file.type!=='text/csv'){pySetMessage('Please choose a .csv file.',true);pyFile.value='';return;}
      try{
        const parsed=parseCsv((await file.text()).replace(/^\uFEFF/,''));
        if(!parsed.length)throw new Error('The CSV file is empty.');
        pyLoad(parsed[0],parsed.slice(1),file.name);
        pySetMessage('CSV loaded locally. Inspect the detected quality issues and apply the cleaning steps you need.');
      }catch(error){pySetMessage(error.message||'Could not read this CSV file.',true);}
      pyFile.value='';
    });
    pyDownload.addEventListener('click',()=>{
      if(!pyDirty)return;
      const quote=value=>{const text=String(value??'');return /[",\r\n]/.test(text)?'"'+text.replace(/"/g,'""')+'"':text;};
      const csv=[pyHeaders,...pyRows].map(row=>row.map(quote).join(',')).join('\r\n');
      const blob=new Blob([csv],{type:'text/csv;charset=utf-8;'});
      const url=URL.createObjectURL(blob),anchor=document.createElement('a');
      anchor.href=url;anchor.download=(pySourceName.replace(/\.csv$/i,'')||'dataset')+'_cleaned.csv';
      document.body.appendChild(anchor);anchor.click();anchor.remove();URL.revokeObjectURL(url);
      pySetMessage('Cleaned CSV download started. Your original file remains unchanged.');
    });
    pyLoad(sampleRows[0],sampleRows.slice(1),'sample-retail-orders');
  }


  // Power BI-inspired report demo using transparent synthetic order records.
  const biDashboard=document.querySelector('#powerbi-dashboard');
  if(biDashboard){
    const biData=[
      ['ORD-101','2025-01-12','North','Retail','Electronics',48500,3],['ORD-102','2025-01-22','West','Corporate','Furniture',72000,5],
      ['ORD-103','2025-02-08','South','Consumer','Fashion',18500,2],['ORD-104','2025-02-19','East','Retail','Grocery',12600,4],
      ['ORD-105','2025-03-04','North','Corporate','Electronics',91000,6],['ORD-106','2025-03-17','West','Consumer','Fashion',24300,3],
      ['ORD-107','2025-04-11','South','Retail','Furniture',56500,4],['ORD-108','2025-04-26','East','Corporate','Electronics',83000,2],
      ['ORD-109','2025-05-09','North','Consumer','Grocery',15700,3],['ORD-110','2025-05-21','West','Retail','Electronics',64200,4],
      ['ORD-111','2025-06-06','South','Corporate','Fashion',39800,5],['ORD-112','2025-06-24','East','Consumer','Furniture',51700,3],
      ['ORD-113','2025-07-13','North','Retail','Grocery',22400,2],['ORD-114','2025-07-28','West','Corporate','Electronics',105000,4],
      ['ORD-115','2025-08-07','South','Consumer','Fashion',28900,6],['ORD-116','2025-08-23','East','Retail','Furniture',67500,3],
      ['ORD-117','2025-09-05','North','Corporate','Electronics',88000,4],['ORD-118','2025-09-19','West','Consumer','Grocery',19200,2],
      ['ORD-119','2025-10-10','South','Retail','Furniture',73500,5],['ORD-120','2025-10-27','East','Corporate','Electronics',96000,3],
      ['ORD-121','2025-11-08','North','Consumer','Fashion',31500,4],['ORD-122','2025-11-20','West','Retail','Grocery',16800,3],
      ['ORD-123','2025-12-02','South','Corporate','Electronics',112000,2],['ORD-124','2025-12-18','East','Consumer','Fashion',27400,5],
      ['ORD-125','2026-01-09','North','Retail','Furniture',59000,3],['ORD-126','2026-02-14','West','Corporate','Electronics',98000,4],
      ['ORD-127','2026-03-21','South','Consumer','Grocery',21300,2],['ORD-128','2026-04-16','East','Retail','Fashion',33700,5]
    ];
    const biRegion=biDashboard.querySelector('#bi-region'),biSegment=biDashboard.querySelector('#bi-segment'),biYear=biDashboard.querySelector('#bi-year');
    const biMoney=value=>'₹'+Number(value).toLocaleString('en-IN',{maximumFractionDigits:0});
    const biCompact=value=>'₹'+Intl.NumberFormat('en-IN',{notation:'compact',maximumFractionDigits:1}).format(value);
    const biText=(selector,value)=>{biDashboard.querySelector(selector).textContent=value;};
    const biElement=(tag,className,text)=>{const el=document.createElement(tag);if(className)el.className=className;if(text!==undefined)el.textContent=text;return el;};
    const biRender=()=>{
      const rows=biData.filter(row=>(biRegion.value==='All'||row[2]===biRegion.value)&&(biSegment.value==='All'||row[3]===biSegment.value)&&(biYear.value==='All'||row[1].slice(0,4)===biYear.value));
      const revenue=rows.reduce((sum,row)=>sum+row[5],0),days=rows.reduce((sum,row)=>sum+row[6],0),onTime=rows.filter(row=>row[6]<=4).length;
      biText('#bi-revenue',biCompact(revenue));biText('#bi-revenue-note',biMoney(revenue)+' across filtered orders');
      biText('#bi-orders',rows.length.toLocaleString());biText('#bi-delivery',rows.length?(days/rows.length).toFixed(1)+' days':'—');
      biText('#bi-ontime',rows.length?Math.round(onTime/rows.length*100)+'%':'—');
      const monthNames=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
      const monthTotals=monthNames.map((name,index)=>({name,total:rows.filter(row=>Number(row[1].slice(5,7))===index+1).reduce((sum,row)=>sum+row[5],0)}));
      const maxMonth=Math.max(1,...monthTotals.map(item=>item.total)),monthChart=biDashboard.querySelector('#bi-month-chart');monthChart.replaceChildren();
      monthTotals.forEach(item=>{const column=biElement('div','bi-bar-item');column.appendChild(biElement('span','bi-bar-value',item.total?biCompact(item.total):'—'));const bar=biElement('i','bi-bar');bar.style.height=(item.total?Math.max(4,item.total/maxMonth*100):0)+'%';bar.setAttribute('aria-hidden','true');column.appendChild(bar);column.appendChild(biElement('span','bi-bar-label',item.name));monthChart.appendChild(column);});
      const regionTotals=['North','West','South','East'].map(name=>({name,total:rows.filter(row=>row[2]===name).reduce((sum,row)=>sum+row[5],0)}));
      const regionMax=Math.max(1,...regionTotals.map(item=>item.total)),regionChart=biDashboard.querySelector('#bi-region-chart');regionChart.replaceChildren();
      regionTotals.forEach(item=>{const line=biElement('div','bi-region-row');line.appendChild(biElement('span','',item.name));const track=biElement('div','bi-region-track'),fill=biElement('i');fill.style.width=(item.total/regionMax*100)+'%';track.appendChild(fill);line.appendChild(track);line.appendChild(biElement('b','',revenue?Math.round(item.total/revenue*100)+'%':'0%'));regionChart.appendChild(line);});
      const categories=[...new Set(biData.map(row=>row[4]))].map(name=>({name,total:rows.filter(row=>row[4]===name).reduce((sum,row)=>sum+row[5],0)})).sort((a,b)=>b.total-a.total);
      const categoryMax=Math.max(1,...categories.map(item=>item.total)),categoryChart=biDashboard.querySelector('#bi-category-chart');categoryChart.replaceChildren();
      categories.forEach(item=>{const line=biElement('div','bi-category-row');line.appendChild(biElement('span','',item.name));const track=biElement('div','bi-category-track'),fill=biElement('i');fill.style.width=(item.total/categoryMax*100)+'%';track.appendChild(fill);line.appendChild(track);line.appendChild(biElement('b','',biCompact(item.total)));categoryChart.appendChild(line);});
      const table=biDashboard.querySelector('#bi-table-body');table.replaceChildren();
      rows.slice(0,12).forEach(row=>{const tr=document.createElement('tr');[row[0],row[2],row[4],biMoney(row[5]),row[6]+'d'].forEach(value=>tr.appendChild(biElement('td','',String(value))));table.appendChild(tr);});
      if(!rows.length){const tr=document.createElement('tr'),td=biElement('td','','No records match these filters.');td.colSpan=5;tr.appendChild(td);table.appendChild(tr);}
      biText('#bi-detail-count',rows.length+' ROWS');biText('#bi-status',rows.length?'Showing '+rows.length+' of '+biData.length+' synthetic orders. All visuals recalculate from the selected filters.':'No orders match the selected filters. Try clearing one or more slicers.');
    };
    [biRegion,biSegment,biYear].forEach(select=>select.addEventListener('change',biRender));
    biDashboard.querySelector('#bi-reset').addEventListener('click',()=>{biRegion.value='All';biSegment.value='All';biYear.value='All';biRender();});
    biRender();
  }


  // Excel-inspired workbook: filtering, sorting, conditional formatting, pivot summaries and formulas.
  const excelStudio=document.querySelector('#excel-studio');
  if(excelStudio){
    const xlRows=[
      {id:'ORD-201',region:'North',category:'Electronics',revenue:48500,days:3},{id:'ORD-202',region:'West',category:'Furniture',revenue:72000,days:5},
      {id:'ORD-203',region:'South',category:'Fashion',revenue:18500,days:2},{id:'ORD-204',region:'East',category:'Grocery',revenue:12600,days:4},
      {id:'ORD-205',region:'North',category:'Electronics',revenue:91000,days:6},{id:'ORD-206',region:'West',category:'Fashion',revenue:24300,days:3},
      {id:'ORD-207',region:'South',category:'Furniture',revenue:56500,days:4},{id:'ORD-208',region:'East',category:'Electronics',revenue:83000,days:2},
      {id:'ORD-209',region:'North',category:'Grocery',revenue:15700,days:3},{id:'ORD-210',region:'West',category:'Electronics',revenue:64200,days:4},
      {id:'ORD-211',region:'South',category:'Fashion',revenue:39800,days:5},{id:'ORD-212',region:'East',category:'Furniture',revenue:51700,days:3},
      {id:'ORD-213',region:'North',category:'Grocery',revenue:22400,days:2},{id:'ORD-214',region:'West',category:'Electronics',revenue:105000,days:4},
      {id:'ORD-215',region:'South',category:'Fashion',revenue:28900,days:6},{id:'ORD-216',region:'East',category:'Furniture',revenue:67500,days:3}
    ];
    const xlRegion=excelStudio.querySelector('#xl-region'),xlCategory=excelStudio.querySelector('#xl-category'),xlSearch=excelStudio.querySelector('#xl-search'),xlPivot=excelStudio.querySelector('#xl-pivot');
    let xlSort='id',xlDirection=1;
    const xlMoney=value=>'₹'+Number(value).toLocaleString('en-IN',{maximumFractionDigits:0});
    const xlVisible=()=>xlRows.filter(row=>(xlRegion.value==='All'||row.region===xlRegion.value)&&(xlCategory.value==='All'||row.category===xlCategory.value)&&(!xlSearch.value.trim()||[row.id,row.region,row.category].join(' ').toLowerCase().includes(xlSearch.value.trim().toLowerCase())));
    const xlEl=(tag,cls,value)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(value!==undefined)el.textContent=value;return el;};
    const xlRender=()=>{
      const rows=xlVisible(),total=rows.reduce((sum,row)=>sum+row.revenue,0),average=rows.length?total/rows.length:0,max=Math.max(1,...rows.map(row=>row.revenue));
      excelStudio.querySelector('#xl-count').textContent=rows.length;
      excelStudio.querySelector('#xl-revenue').textContent=xlMoney(total);
      excelStudio.querySelector('#xl-average').textContent=xlMoney(average);
      const sorted=rows.slice().sort((a,b)=>{const left=a[xlSort],right=b[xlSort];return (typeof left==='number'?left-right:String(left).localeCompare(String(right)))*xlDirection;});
      const body=excelStudio.querySelector('#xl-body');body.replaceChildren();
      sorted.forEach(row=>{
        const tr=document.createElement('tr');
        [['id',row.id],['region',row.region],['category',row.category],['revenue',xlMoney(row.revenue)],['days',row.days+' days']].forEach(([key,value])=>{
          const td=xlEl('td','',String(value));
          if(key==='revenue'){td.classList.add('xl-revenue-cell',row.revenue>=max*.65?'xl-high':'xl-low');td.style.setProperty('--cell-fill',(row.revenue/max*100).toFixed(1)+'%');}
          tr.appendChild(td);
        });
        body.appendChild(tr);
      });
      if(!sorted.length){const tr=document.createElement('tr'),td=xlEl('td','','No rows match these filters.');td.colSpan=5;tr.appendChild(td);body.appendChild(tr);}
      excelStudio.querySelector('#xl-status').textContent='Showing '+rows.length+' of '+xlRows.length+' records. Sorted by '+xlSort.toUpperCase()+' ('+(xlDirection===1?'ascending':'descending')+').';
      const groupKey=xlPivot.value,groups=new Map();
      rows.forEach(row=>groups.set(row[groupKey],(groups.get(row[groupKey])||0)+row.revenue));
      const entries=[...groups.entries()].sort((a,b)=>b[1]-a[1]),groupMax=Math.max(1,...entries.map(entry=>entry[1]));
      const output=excelStudio.querySelector('#xl-pivot-output');output.replaceChildren();
      entries.forEach(([name,value])=>{const line=xlEl('div','xl-pivot-row');line.appendChild(xlEl('span','',name));const track=xlEl('div','xl-pivot-track'),fill=xlEl('i');fill.style.width=(value/groupMax*100)+'%';track.appendChild(fill);line.appendChild(track);line.appendChild(xlEl('b','',xlMoney(value)));output.appendChild(line);});
      if(!entries.length)output.appendChild(xlEl('p','','No data to summarise.'));
    };
    const xlCalculate=()=>{
      const formula=excelStudio.querySelector('#xl-formula').value.trim().replace(/^=/,'').trim();
      const result=excelStudio.querySelector('#xl-formula-result'),rows=xlVisible();
      const match=formula.match(/^(SUM|AVERAGE|COUNT|MIN|MAX)\s*\(\s*(revenue|days)\s*\)$/i);
      const countif=formula.match(/^COUNTIF\s*\(\s*(region|category)\s*,\s*["']([^"']+)["']\s*\)$/i);
      if(match){
        const fn=match[1].toUpperCase(),field=match[2].toLowerCase(),values=rows.map(row=>row[field]);
        let value=0;
        if(fn==='SUM')value=values.reduce((sum,n)=>sum+n,0);
        if(fn==='AVERAGE')value=values.length?values.reduce((sum,n)=>sum+n,0)/values.length:0;
        if(fn==='COUNT')value=values.length;
        if(fn==='MIN')value=values.length?Math.min(...values):0;
        if(fn==='MAX')value=values.length?Math.max(...values):0;
        result.textContent=fn+' of '+field+' = '+(field==='revenue'?xlMoney(value):Number(value.toFixed(2)));
        return;
      }
      if(countif){const amount=rows.filter(row=>row[countif[1].toLowerCase()].toLowerCase()===countif[2].toLowerCase()).length;result.textContent='COUNTIF = '+amount+' matching record(s)';return;}
      result.textContent='Formula not supported. Try =SUM(revenue), =AVERAGE(days), or =COUNTIF(region,"North").';
    };
    [xlRegion,xlCategory].forEach(select=>select.addEventListener('change',xlRender));
    xlSearch.addEventListener('input',xlRender);xlPivot.addEventListener('change',xlRender);
    excelStudio.querySelectorAll('[data-xl-sort]').forEach(button=>button.addEventListener('click',()=>{
      const key=button.dataset.xlSort;if(xlSort===key)xlDirection*=-1;else{xlSort=key;xlDirection=1;}xlRender();
    }));
    excelStudio.querySelector('#xl-reset').addEventListener('click',()=>{xlRegion.value='All';xlCategory.value='All';xlSearch.value='';xlSort='id';xlDirection=1;xlRender();});
    excelStudio.querySelector('#xl-calculate').addEventListener('click',xlCalculate);
    excelStudio.querySelector('#xl-formula').addEventListener('keydown',event=>{if(event.key==='Enter')xlCalculate();});
    xlRender();
  }


  // Interview simulator: guided keyword self-check, timed practice and session-only progress.
  const interviewSimulator=document.querySelector('#interview-simulator');
  if(interviewSimulator){
    const ivQuestions=[
      {id:'ex1',category:'Excel',level:'FUNDAMENTALS',question:'How would you find and remove duplicate records in Excel?',context:'Describe a safe workflow before changing a reporting dataset.',points:['identify duplicate key','conditional formatting','remove duplicates','keep a backup','validate row count'],answer:'First identify the business key that defines a duplicate, then inspect flagged records with Conditional Formatting or COUNTIF. Keep a copy of the original data, use Data → Remove Duplicates on the correct columns, and compare row counts and key totals afterwards.'},
      {id:'ex2',category:'Excel',level:'LOOKUPS',question:'What is the difference between VLOOKUP and XLOOKUP?',context:'Explain which one you would choose in a modern Excel workbook.',points:['lookup value','return array','left or right','exact match default','not found handling'],answer:'VLOOKUP searches the first column of a table and returns a value from a column to its right using a column index. XLOOKUP separates the lookup and return arrays, can return values from either side, uses exact match by default and supports a not-found result.'},
      {id:'ex3',category:'Excel',level:'AGGREGATION',question:'When would you use SUMIF instead of SUM?',context:'Give an example of summarising sales by region.',points:['conditional sum','criteria range','criteria','sum range','region'],answer:'SUM adds all numeric values in a range. SUMIF adds values only when a related range meets one condition. For example, =SUMIF(B2:B100,"North",E2:E100) totals the revenue in column E for rows where the region in column B is North.'},
      {id:'sq1',category:'SQL',level:'QUERYING',question:'What is the difference between WHERE and HAVING?',context:'Explain how each clause behaves in a grouped query.',points:['where filters rows','before group by','having filters groups','after aggregation','aggregate condition'],answer:'WHERE filters individual rows before GROUP BY and aggregation. HAVING filters grouped results after aggregation, so it can use aggregate expressions such as COUNT(*) or SUM(amount).'},
      {id:'sq2',category:'SQL',level:'JOINS',question:'Explain INNER JOIN versus LEFT JOIN.',context:'Use a customers table and an orders table in your example.',points:['matching rows','inner join','all left rows','unmatched right values null','join key'],answer:'INNER JOIN returns only records with matching join keys in both tables. LEFT JOIN returns every row from the left table and matching rows from the right; when no match exists, right-side columns are NULL. I would use LEFT JOIN to find customers who have not placed orders.'},
      {id:'sq3',category:'SQL',level:'DATA QUALITY',question:'How would you identify duplicate customer IDs in SQL?',context:'Describe the query pattern and how you would validate the result.',points:['group by customer id','count','having count greater than one','inspect records','do not delete blindly'],answer:'Group the data by customer_id and use HAVING COUNT(*) > 1 to find IDs that occur more than once. Then inspect the full records to understand whether they are true duplicates or valid multiple records before deciding how to resolve them.'},
      {id:'pb1',category:'Power BI',level:'DATA MODEL',question:'What is a one-to-many relationship in Power BI?',context:'Explain it with a Customers table and an Orders table.',points:['one unique side','many related rows','customer id key','filter propagation','dimension fact'],answer:'A one-to-many relationship connects a unique key on the one side, such as Customers[CustomerID], to repeated foreign-key values on the many side, such as Orders[CustomerID]. It lets filters from the customer dimension flow to related order records.'},
      {id:'pb2',category:'Power BI',level:'DAX',question:'What is the difference between a measure and a calculated column?',context:'Mention when the calculation happens and how it responds to filters.',points:['measure evaluated on demand','filter context','calculated column row by row','stored in model','aggregation example'],answer:'A calculated column is evaluated row by row during data refresh and stored in the model. A measure is evaluated when a visual queries it and responds to filter context. I would use a measure for dynamic totals such as Total Sales = SUM(Sales[Amount]).'},
      {id:'pb3',category:'Power BI',level:'REPORTING',question:'How would you investigate a sudden increase in delivery delays?',context:'Outline the report visuals and dimensions you would inspect.',points:['define delay KPI','compare time periods','segment region carrier','drill through orders','validate source data'],answer:'First define the delay KPI consistently, then compare the current period with a suitable baseline. Segment by region, carrier, route and order type, drill into affected records, and validate source timestamps and data quality before explaining the cause.'},
      {id:'py1',category:'Python',level:'PANDAS',question:'How would you inspect a new CSV dataset using pandas?',context:'Name useful commands and explain what each tells you.',points:['read_csv','head','info','describe','isna'],answer:'I would load it with pandas.read_csv(), inspect sample rows with head(), review data types and non-null counts with info(), examine numeric distributions with describe(), and quantify missing values with isna().sum(). I would also check duplicates and key columns.'},
      {id:'py2',category:'Python',level:'CLEANING',question:'How would you handle missing values in a dataset?',context:'Explain why one filling method should not be applied to every column.',points:['measure missingness','understand reason','numeric median','categorical mode or unknown','document decision'],answer:'I would profile missingness first and understand why values are absent. Depending on the field and business meaning, I might use a median for skewed numeric data, a mode or explicit Unknown category for categorical data, or leave values missing. I would document the choice and validate its impact.'},
      {id:'py3',category:'Python',level:'TRANSFORM',question:'How would you group sales by region using pandas?',context:'Explain the purpose of groupby and an aggregation.',points:['groupby region','aggregate','sum sales','reset_index optional','validate totals'],answer:'I would use df.groupby("region", as_index=False)["sales"].sum() to create a regional sales summary. I would compare the sum of the grouped result with the original sales total to validate the transformation.'}
    ];
    const ivCategories=['All','Excel','SQL','Power BI','Python'];
    let ivCategory='All',ivIndex=0,ivTimer=null,ivSeconds=90;
    const ivChecked=new Set(),ivConfident=new Set(),ivMastered=new Set();
    const ivEl=id=>interviewSimulator.querySelector('#'+id);
    const ivVisible=()=>ivQuestions.filter(q=>ivCategory==='All'||q.category===ivCategory);
    const ivStopTimer=()=>{if(ivTimer!==null){clearInterval(ivTimer);ivTimer=null;}};
    const ivUpdateProgress=()=>{
      ivEl('iv-progress-text').textContent=ivChecked.size+' / '+ivQuestions.length;
      ivEl('iv-progress-bar').style.width=(ivChecked.size/ivQuestions.length*100)+'%';
      ivEl('iv-practised').textContent=ivMastered.size;
      ivEl('iv-confident').textContent=ivConfident.size;
      const covered=new Set(ivMastered.size?[...ivQuestions.filter(q=>ivMastered.has(q.id)).map(q=>q.category)]:[]);
      ivEl('iv-skills').textContent=covered.size+' / 4';
    };
    const ivRender=()=>{
      const list=ivVisible(),q=list[ivIndex];
      ivStopTimer();ivSeconds=90;ivEl('iv-time').textContent='01:30';ivEl('iv-timer').textContent='START 90s TIMER';
      ivEl('iv-category-name').textContent=ivCategory==='All'?'All skills':ivCategory;
      ivEl('iv-topic').textContent=q.category.toUpperCase()+' / '+q.level;
      ivEl('iv-question-count').textContent='QUESTION '+String(ivIndex+1).padStart(2,'0')+' / '+list.length;
      ivEl('iv-question').textContent=q.question;ivEl('iv-context').textContent=q.context;
      ivEl('iv-answer').value='';
      ivEl('iv-feedback').hidden=true;ivEl('iv-model').hidden=true;
      ivEl('iv-previous').disabled=ivIndex===0;ivEl('iv-next').disabled=ivIndex===list.length-1;
      ivEl('iv-mastered').textContent=ivMastered.has(q.id)?'PRACTISED ✓':'MARK AS PRACTISED ✓';
      ivEl('iv-mastered').setAttribute('aria-pressed',String(ivMastered.has(q.id)));
      ivUpdateProgress();
    };
    const ivCheck=()=>{
      const q=ivVisible()[ivIndex],answer=ivEl('iv-answer').value.trim().toLowerCase();
      if(!answer){ivEl('iv-feedback').hidden=false;ivEl('iv-feedback').textContent='Write your answer first, then check it against the key points.';return;}
      const matched=q.points.filter(point=>point.split(' ').every(word=>answer.includes(word)));
      const missing=q.points.filter(point=>!matched.includes(point));
      const ratio=matched.length/q.points.length;
      ivChecked.add(q.id);if(ratio>=.5)ivConfident.add(q.id);else ivConfident.delete(q.id);
      const feedback=ivEl('iv-feedback');feedback.replaceChildren();feedback.hidden=false;
      const title=document.createElement('strong');title.textContent='KEY-POINT REVIEW · '+matched.length+'/'+q.points.length+' MATCHED';feedback.appendChild(title);
      const intro=document.createElement('p');intro.textContent=ratio>=.8?'Strong coverage. Make sure you can explain each point with a practical example.':ratio>=.5?'Good start. Strengthen the answer by covering the remaining concepts.':'Use the missed points below to structure a clearer answer.';feedback.appendChild(intro);
      const good=document.createElement('p');good.textContent='Covered: '+(matched.length?matched.join(' · '):'No exact key phrases detected');feedback.appendChild(good);
      const gap=document.createElement('p');gap.textContent='Review: '+(missing.length?missing.join(' · '):'All key points represented');feedback.appendChild(gap);
      ivEl('iv-model-text').textContent=q.answer;ivEl('iv-model').hidden=false;ivUpdateProgress();
    };
    interviewSimulator.querySelectorAll('[data-iv-category]').forEach(button=>button.addEventListener('click',()=>{
      ivCategory=button.dataset.ivCategory;ivIndex=0;
      interviewSimulator.querySelectorAll('[data-iv-category]').forEach(item=>{const active=item===button;item.classList.toggle('is-active',active);item.setAttribute('aria-pressed',String(active));});
      ivRender();
    }));
    ivEl('iv-check').addEventListener('click',ivCheck);
    ivEl('iv-next').addEventListener('click',()=>{if(ivIndex<ivVisible().length-1){ivIndex+=1;ivRender();}});
    ivEl('iv-previous').addEventListener('click',()=>{if(ivIndex>0){ivIndex-=1;ivRender();}});
    ivEl('iv-mastered').addEventListener('click',()=>{
      const q=ivVisible()[ivIndex];
      if(ivMastered.has(q.id))ivMastered.delete(q.id);else ivMastered.add(q.id);
      ivEl('iv-mastered').textContent=ivMastered.has(q.id)?'PRACTISED ✓':'MARK AS PRACTISED ✓';
      ivEl('iv-mastered').setAttribute('aria-pressed',String(ivMastered.has(q.id)));ivUpdateProgress();
    });
    ivEl('iv-timer').addEventListener('click',()=>{
      if(ivTimer!==null){ivStopTimer();ivEl('iv-timer').textContent='RESUME TIMER';return;}
      if(ivSeconds<=0)ivSeconds=90;
      ivEl('iv-timer').textContent='PAUSE TIMER';
      ivTimer=setInterval(()=>{
        ivSeconds-=1;ivEl('iv-time').textContent=String(Math.floor(ivSeconds/60)).padStart(2,'0')+':'+String(ivSeconds%60).padStart(2,'0');
        if(ivSeconds<=0){ivStopTimer();ivEl('iv-timer').textContent='RESTART 90s TIMER';ivEl('iv-feedback').hidden=false;ivEl('iv-feedback').textContent='Time is up. Review your response and compare it with the key points.';}
      },1000);
    });
    ivRender();
  }


  // Career command centre: print-ready resume and browser-local application tracker.
  const careerCentre=document.querySelector('#career-command');
  if(careerCentre){
    const careerKey='bsd-career-applications-v1';
    const careerStatuses=['Interested','Applied','Assessment','Interview','Offer','Rejected'];
    let careerApps=[];
    try{const stored=localStorage.getItem(careerKey);careerApps=stored?JSON.parse(stored):[];if(!Array.isArray(careerApps))careerApps=[];}catch(error){careerApps=[];}
    const careerEl=id=>careerCentre.querySelector('#'+id);
    const careerSave=()=>{
      try{localStorage.setItem(careerKey,JSON.stringify(careerApps));careerEl('career-storage-note').textContent='Saved only in this browser using local storage.';}
      catch(error){careerEl('career-storage-note').textContent='Browser storage is unavailable. Your current list may not persist after closing this page.';}
    };
    const careerRender=()=>{
      const list=careerEl('career-app-list');list.replaceChildren();
      if(!careerApps.length){const empty=document.createElement('p');empty.className='career-empty';empty.textContent='No applications yet. Add your first role above.';list.appendChild(empty);}
      careerApps.slice().sort((a,b)=>b.date.localeCompare(a.date)).forEach(app=>{
        const item=document.createElement('article');item.className='career-app-item';
        const info=document.createElement('div');const company=document.createElement('b');company.textContent=app.company;const role=document.createElement('small');role.textContent=app.role+' · '+app.date;
        const status=document.createElement('select');status.className='career-app-status';status.setAttribute('aria-label','Status for '+app.company);
        careerStatuses.forEach(value=>{const option=document.createElement('option');option.value=value;option.textContent=value;status.appendChild(option);});
        status.value=app.status;status.addEventListener('change',()=>{const found=careerApps.find(entry=>entry.id===app.id);if(found){found.status=status.value;careerSave();careerRender();}});
        info.append(company,role,status);
        const remove=document.createElement('button');remove.type='button';remove.textContent='REMOVE';remove.setAttribute('aria-label','Remove application for '+app.company);
        remove.addEventListener('click',()=>{careerApps=careerApps.filter(entry=>entry.id!==app.id);careerSave();careerRender();});
        item.append(info,remove);list.appendChild(item);
      });
      careerEl('career-total').textContent=careerApps.length;
      careerEl('career-active').textContent=careerApps.filter(app=>!['Rejected','Offer'].includes(app.status)).length;
      careerEl('career-interviews').textContent=careerApps.filter(app=>app.status==='Interview').length;
    };
    careerEl('career-date').value=new Date().toISOString().slice(0,10);
    careerEl('career-app-form').addEventListener('submit',event=>{
      event.preventDefault();
      const company=careerEl('career-company').value.trim(),role=careerEl('career-role').value.trim(),date=careerEl('career-date').value;
      if(!company||!role||!date)return;
      careerApps.push({id:Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,8),company,role,date,status:careerEl('career-status').value});
      careerSave();careerRender();careerEl('career-app-form').reset();careerEl('career-date').value=new Date().toISOString().slice(0,10);careerEl('career-company').focus();
    });
    careerEl('career-clear').addEventListener('click',()=>{
      if(!careerApps.length)return;
      if(window.confirm('Clear all tracked job applications from this browser?')){careerApps=[];careerSave();careerRender();}
    });
    careerEl('career-print').addEventListener('click',()=>window.print());
    careerRender();
  }


  // Career roadmap: locally persisted self-assessment checklist.
  const roadmapSection=document.querySelector('#career-roadmap');
  if(roadmapSection){
    const roadmapKey='bsd-career-roadmap-v1';
    const roadmapChecks=[...roadmapSection.querySelectorAll('[data-roadmap-id]')];
    let roadmapDone={};
    try{roadmapDone=JSON.parse(localStorage.getItem(roadmapKey)||'{}')||{};}catch(error){roadmapDone={};}
    const roadmapGroups={
      'Excel':'roadmap-excel-count',
      'SQL':'roadmap-sql-count',
      'Power BI':'roadmap-powerbi-count',
      'Python':'roadmap-python-count'
    };
    const roadmapSave=()=>{
      try{localStorage.setItem(roadmapKey,JSON.stringify(roadmapDone));roadmapSection.querySelector('#roadmap-status').textContent='Progress saved in this browser.';}
      catch(error){roadmapSection.querySelector('#roadmap-status').textContent='Storage is unavailable. Your checklist will reset when this page closes.';}
    };
    const roadmapRender=()=>{
      let total=roadmapChecks.length,done=0;
      roadmapChecks.forEach(input=>{input.checked=Boolean(roadmapDone[input.dataset.roadmapId]);if(input.checked)done++;});
      Object.entries(roadmapGroups).forEach(([group,id])=>{
        const items=roadmapChecks.filter(input=>input.closest('[data-roadmap-track]')?.dataset.roadmapTrack===group);
        const count=items.filter(input=>input.checked).length;
        roadmapSection.querySelector('#'+id).textContent=count+' / '+items.length;
      });
      const percent=total?Math.round(done/total*100):0;
      roadmapSection.querySelector('#roadmap-total-title').textContent=done+' of '+total+' milestones completed';
      roadmapSection.querySelector('#roadmap-percent').textContent=percent+'%';
      const ring=roadmapSection.querySelector('#roadmap-ring');
      ring.style.background='conic-gradient(#c49b76 '+(percent*3.6)+'deg,#3c3b30 '+(percent*3.6)+'deg)';
      ring.setAttribute('aria-label',percent+' percent completed');
    };
    roadmapChecks.forEach(input=>input.addEventListener('change',()=>{
      roadmapDone[input.dataset.roadmapId]=input.checked;
      roadmapSave();roadmapRender();
    }));
    roadmapSection.querySelector('#roadmap-reset').addEventListener('click',()=>{
      if(!roadmapChecks.some(input=>input.checked))return;
      if(window.confirm('Reset all 24 learning milestones on this device?')){
        roadmapDone={};roadmapSave();roadmapRender();
      }
    });
    roadmapRender();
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

/* SCENE 18 — CAREER ROADMAP */
(function initCareerRoadmap(){
  const checks=[...document.querySelectorAll('[data-roadmap-id]')];
  const ring=document.getElementById('roadmap-ring');
  if(!checks.length||!ring)return;
  const storageKey='bhupendraRoadmapProgressV1';
  const groups={Excel:'roadmap-excel-count',SQL:'roadmap-sql-count','Power BI':'roadmap-powerbi-count',Python:'roadmap-python-count'};
  let saved={};
  try{saved=JSON.parse(localStorage.getItem(storageKey)||'{}')||{};}catch(_){saved={};}
  checks.forEach(input=>{input.checked=saved[input.dataset.roadmapId]===true;input.addEventListener('change',()=>{persist();render();});});
  function persist(){
    const state={};
    checks.forEach(input=>{if(input.checked)state[input.dataset.roadmapId]=true;});
    try{localStorage.setItem(storageKey,JSON.stringify(state));}catch(_){}
  }
  function render(){
    const done=checks.filter(input=>input.checked).length;
    const percent=Math.round(done/checks.length*100);
    document.getElementById('roadmap-percent').textContent=percent+'%';
    document.getElementById('roadmap-total-title').textContent=done+' of '+checks.length+' milestones completed';
    ring.style.background='conic-gradient(#c49b76 0deg '+(percent*3.6)+'deg,#3c3b30 '+(percent*3.6)+'deg 360deg)';
    ring.setAttribute('aria-label',percent+' percent completed');
    Object.entries(groups).forEach(([group,id])=>{
      const total=checks.filter(input=>input.closest('[data-roadmap-track="'+group+'"]')?.contains(input)).length;
      const count=checks.filter(input=>input.closest('[data-roadmap-track="'+group+'"]')?.contains(input)&&input.checked).length;
      const target=document.getElementById(id);
      if(target)target.textContent=count+' / '+total;
    });
    const status=document.getElementById('roadmap-status');
    if(status)status.textContent=done===checks.length?'All milestones checked. Keep your evidence and examples ready.':done===0?'Your checklist is ready. Start with one milestone.':percent+'% complete — keep building practical evidence for each skill.';
  }
  const reset=document.getElementById('roadmap-reset');
  if(reset)reset.addEventListener('click',()=>{
    checks.forEach(input=>input.checked=false);
    persist();render();
  });
  render();
})();

/* SCENE 22 — CONTACT INTRO TEMPLATE */
(()=>{
  const button=document.getElementById('copy-contact-intro');
  const status=document.getElementById('contact-copy-status');
  if(!button||!status)return;
  const message='Hi Bhupendra,\n\nI came across your portfolio and would like to connect about [role / project / collaboration]. The opportunity involves [brief context].\n\nWould you be available to discuss the details?';
  async function copyText(){
    try{
      if(navigator.clipboard&&window.isSecureContext){
        await navigator.clipboard.writeText(message);
      }else{
        const field=document.createElement('textarea');
        field.value=message;field.setAttribute('readonly','');
        field.style.position='fixed';field.style.opacity='0';
        document.body.appendChild(field);field.select();
        const copied=document.execCommand('copy');field.remove();
        if(!copied)throw new Error('Copy unavailable');
      }
      status.textContent='Copied. Personalise the bracketed details before sending.';
    }catch(_){
      status.textContent='Copy was blocked by this browser. Select and copy the template above.';
    }
  }
  button.addEventListener('click',copyText);
})();
