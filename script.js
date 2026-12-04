(() => {
const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>[...root.querySelectorAll(s)];
const progress=$('.progress');
const updateProgress=()=>{const max=document.documentElement.scrollHeight-innerHeight;progress?.style.setProperty('--scroll',max>0?scrollY/max:0)};
addEventListener('scroll',updateProgress,{passive:true});updateProgress();
$('#year')?.replaceChildren(String(new Date().getFullYear()));
const menu=$('#menuToggle'),nav=$('#nav');
menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'×':'☰'});
$$('#nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu?.setAttribute('aria-expanded','false');if(menu)menu.textContent='☰'}));
const theme=$('#themeToggle');
function setTheme(mode){document.body.classList.toggle('light',mode==='light');if(theme){theme.textContent=mode==='light'?'☾':'☀';theme.setAttribute('aria-label',mode==='light'?'Switch to dark theme':'Switch to light theme')}try{localStorage.setItem('portfolio-theme',mode)}catch{}}
theme?.addEventListener('click',()=>setTheme(document.body.classList.contains('light')?'dark':'light'));
try{setTheme(localStorage.getItem('portfolio-theme')==='light'?'light':'dark')}catch{setTheme('dark')}
const cards=$$('.project-card'),filters=$$('.filter');
filters.forEach(btn=>btn.addEventListener('click',()=>{filters.forEach(b=>b.classList.toggle('active',b===btn));const filter=btn.dataset.filter;cards.forEach(card=>card.classList.toggle('is-hidden',filter!=='all'&&card.dataset.category!==filter))}));
const projects={
hotel:{eyebrow:'01 / FULL-STACK WEB APPLICATION',title:'Grand Hotel Management System',summary:'A full-stack hotel operations project that brings room and table reservations, food orders, billing and staff coordination into one connected application. I focused on mapping everyday hotel activities into clear user-facing workflows instead of treating each task as an isolated screen.',overview:'I developed the interface with React and organised it around the main operational areas: reservations, food orders, billing and staff tasks. Node.js and Express provide the server-side layer for handling application requests, while MongoDB stores the records used by the workflows. The project gave me hands-on practice connecting reusable interface components with backend routes and persistent data. It is a portfolio project, not a deployed commercial hotel platform.',tags:['React','Node.js','Express','MongoDB','REST APIs'],repo:'https://github.com/bhupendra272003/hotel-management-system',note:'Scope note: portfolio demonstration. No commercial deployment or client outcome is claimed.'},
classifier:{eyebrow:'02 / APPLIED MACHINE LEARNING',title:'Bank Complaint Classifier',summary:'A complaint-text classification project designed to help organise incoming banking issues. It converts free-text messages into TF-IDF features, uses a Naïve Bayes baseline to suggest a category, and connects the prediction workflow to a Flask and SQLite application for complaint review.',overview:'I worked across the text-processing and application layers: preparing complaint text, representing it with TF-IDF, applying a Naïve Bayes classifier, and connecting the result to a Flask application with SQLite-backed complaint records. The application workflow is intended to support human review and tracking. Predictions are category suggestions, not final decisions. A reliable performance claim would require held-out evaluation and class-level precision, recall and F1; no unverified accuracy figure is presented.',tags:['Python','TF-IDF','Naïve Bayes','Flask','SQLite'],repo:'https://github.com/bhupendra272003/Bank-Complaint-System/tree/main/Bank%20Complaint%20Classifier',note:'Validation note: no independently verified model accuracy or production performance is claimed.'},
logistics:{eyebrow:'03 / OPERATIONS ANALYTICS',title:'Logistics & Supply Chain Analytics',summary:'An end-to-end analytics workflow for shipment operations. I cleaned raw order, shipment, carrier and location data with Python and pandas, standardised date fields in MySQL, and built Power BI views for shipment status, delivery performance and carrier-level KPIs.',overview:'The work starts with raw operational datasets and prepares them for analysis using Python (Pandas) and SQL. In MySQL, I used date-conversion functions to standardise order, dispatch and delivery dates so delivery-time calculations could be made consistently. I then developed an interactive Power BI dashboard with shipment-status reporting, delivery-performance views and carrier-level KPIs. Visuals and slicers make it possible to explore patterns across shipment and carrier dimensions. This is a sample-data portfolio project, not a live logistics operation.',tags:['Python','pandas','MySQL','SQL','Power BI'],repo:'https://github.com/bhupendra272003/Logistics-Supply-Chain-Analytics',note:'Interpretation note: sample-data portfolio project, not a live logistics operation or a claim of measured business savings.'},
banking:{eyebrow:'04 / FINANCIAL DATA ANALYSIS',title:'Banking Analytics — Berka / PKDD’99',summary:'A multi-tool analysis of the historical Czech Bank Berka dataset (1993–1998). I prepared and loaded related banking tables with Python, analysed them in MySQL 8, reconciled report totals with SQL checks, and built a seven-page Power BI report plus a companion Excel dashboard.',overview:'The project covers approximately 1.06 million transaction records and eight relational tables for accounts, clients, cards, districts, loans, orders and transactions. Python scripts support repeatable data preparation and database loading. In MySQL 8, I used joins, aggregations and validation/reconciliation queries to check selected dashboard totals against source data. The Power BI report explores account, customer and transaction KPIs including credit, debit, net cash flow and transaction types, with drill-through views for account- and transaction-level investigation. I also created an Excel dashboard with PivotTables, editable charts and KPI cards for transaction status, monthly volume and channel analysis. The source data is historical training data, not current banking information.',tags:['Python','MySQL 8','SQL','Power BI','Excel','Data quality'],repo:'https://github.com/bhupendra272003/Banking-Analytics',note:'Dataset note: Berka / PKDD’99 historical data from 1993–1998. Indicators are not confirmed fraud labels or present-day risk assessments.'},
bfsi:{eyebrow:'05 / EXCEL & MIS REPORTING',title:'BFSI Customer & Loan Analytics Dashboard',summary:'An Excel MIS dashboard built from 6,000+ customer and loan records. I cleaned and validated the data, created formula-driven summaries with INDEX-MATCH, SUMIFS and COUNTIFS, then used PivotTables, PivotCharts and slicers to build an interactive KPI reporting view.',overview:'I followed a structured Raw Data → Clean Data → PivotTables → Dashboard workflow. The preparation stage involved handling missing values and applying data validation to improve record quality. I used INDEX-MATCH to retrieve related information and SUMIFS/COUNTIFS to create summary tables for customer, loan, branch, state, transaction and insurance analysis. PivotTables and PivotCharts provided the aggregated views, while slicers made the KPI dashboard interactive and easier to explore. This project demonstrates practical Excel-based analytics and MIS reporting using portfolio data.',tags:['Microsoft Excel','INDEX-MATCH','SUMIFS','COUNTIFS','PivotTables','PivotCharts','Slicers'],repo:'',note:'Scope note: Excel analytics portfolio project based on 6,000+ customer and loan records; no live banking deployment or business impact claim is made.'}
};
const modal=$('#projectModal'),close=$('#modalClose');let lastFocus=null;
function openProject(key){const p=projects[key];if(!p)return;lastFocus=document.activeElement;$('#modalEyebrow').textContent=p.eyebrow;$('#modalTitle').textContent=p.title;$('#modalSummary').textContent=p.summary;$('#modalOverview').textContent=p.overview;$('#modalTags').replaceChildren(...p.tags.map(t=>{const s=document.createElement('span');s.textContent=t;return s}));$('#modalRepo').href=p.repo;$('#modalNote').textContent=p.note;modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';close.focus()}
function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow='';lastFocus?.focus()}
cards.forEach(card=>{card.addEventListener('click',()=>openProject(card.dataset.project));card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openProject(card.dataset.project)}})});
close?.addEventListener('click',closeModal);
modal?.addEventListener('click',e=>{if(e.target===modal)closeModal()});
const focusableIn=el=>$('a[href],button:not([disabled]),input:not([disabled]),[tabindex]:not([tabindex="-1"])',el).filter(node=>!node.hidden&&node.getClientRects().length);
addEventListener('keydown',e=>{
  if(!modal?.classList.contains('open'))return;
  if(e.key==='Escape'){closeModal();return}
  if(e.key==='Tab'){
    const items=focusableIn($('.project-modal'));
    if(!items.length)return;
    const first=items[0],last=items[items.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  }
});
const output=$('#terminalOutput'),input=$('#terminalInput'),form=$('#terminalForm');
const responses={help:['Available commands: help, stack, focus, location, clear.','Tip: try stack to see the tools I work with.'],stack:['Frontend: HTML, CSS, JavaScript, React.','Backend: Node.js, Express, Flask.','Data: Python, MySQL, MongoDB, SQLite, Power BI.'],focus:['Building practical web applications.','Connecting interfaces, application logic and useful data workflows.'],location:['Udaipur, Rajasthan, India.','Open to entry-level opportunities across India.'],clear:[]};
function runCommand(raw){const cmd=raw.trim().toLowerCase();if(!cmd)return;if(cmd==='clear'){output.replaceChildren();return}const p=document.createElement('p');p.innerHTML='<span style="color:#c8f169">visitor@portfolio $</span> '+escapeHTML(cmd);output.append(p);const lines=responses[cmd]||['Command not found: '+cmd+'. Type help to see available commands.'];lines.forEach(line=>{const el=document.createElement('p');el.textContent=line;el.className='terminal-muted';output.append(el)});output.scrollTop=output.scrollHeight}
function escapeHTML(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
form?.addEventListener('submit',e=>{e.preventDefault();runCommand(input.value);input.value=''});
$$('[data-command]').forEach(b=>b.addEventListener('click',()=>runCommand(b.dataset.command)));
$('#copyHandle')?.addEventListener('click',async()=>{const status=$('#copyStatus');try{await navigator.clipboard.writeText('bhupendra272003');status.textContent='GitHub handle copied.'}catch{status.textContent='GitHub: bhupendra272003'}});
const hint=$('#commandHint'),palette=$('#quickPalette'),paletteInput=$('#paletteInput'),paletteButtons=$$('[data-jump]');
function openPalette(){palette?.classList.add('open');palette?.setAttribute('aria-hidden','false');paletteInput?.focus()}
function closePalette(){palette?.classList.remove('open');palette?.setAttribute('aria-hidden','true');if(paletteInput)paletteInput.value='';paletteButtons.forEach(b=>b.hidden=false);hint?.focus()}
hint?.addEventListener('click',openPalette);$('#quickPalette')?.addEventListener('click',e=>{if(e.target===palette)closePalette()});
paletteInput?.addEventListener('input',()=>{const q=paletteInput.value.toLowerCase();paletteButtons.forEach(b=>b.hidden=!b.textContent.toLowerCase().includes(q))});
paletteButtons.forEach(b=>b.addEventListener('click',()=>{const dest=b.dataset.jump;closePalette();if(dest.endsWith('.html'))location.href=dest;else $(dest)?.scrollIntoView({behavior:'smooth'})}));
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openPalette()}if(e.key==='Escape'&&palette?.classList.contains('open'))closePalette()});
$$('.project-visual').forEach(el=>{el.addEventListener('pointermove',e=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.setProperty('--mx',x.toFixed(2));el.style.setProperty('--my',y.toFixed(2))});el.addEventListener('pointerleave',()=>{el.style.removeProperty('--mx');el.style.removeProperty('--my')})});
// Progressive reveal: content remains visible if IntersectionObserver is unavailable.
const revealTargets=$$('.hero-main,.hero-side,.section-top,.project-card,.terminal-layout>*,.stack-card,.journey-item,.about-layout>*,.contact-section>*,.case-study,.project-method>*');
if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){
  revealTargets.forEach(el=>el.classList.add('reveal'));
  document.documentElement.classList.add('reveal-ready');
  const revealObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target)}
    });
  },{threshold:.12,rootMargin:'0px 0px -35px 0px'});
  revealTargets.forEach(el=>revealObserver.observe(el));
}

})();