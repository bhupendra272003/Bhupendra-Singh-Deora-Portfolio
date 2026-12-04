(() => {
const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>[...root.querySelectorAll(s)];
const progress=$('.progress');
document.documentElement.classList.add('reveal-ready');
const revealTargets=$('.hero-main,.hero-side,.section-top,.project-card,.terminal-layout>*,.stack-card,.journey-item,.about-layout>*,.contact-section>* , .case-study,.project-method>*');
revealTargets.forEach(el=>el.classList.add('reveal'));
if('IntersectionObserver' in window){const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -35px 0px'});revealTargets.forEach(el=>revealObserver.observe(el))}else{revealTargets.forEach(el=>el.classList.add('is-visible'))}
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
hotel:{eyebrow:'01 / FULL-STACK WEB APPLICATION',title:'Grand Hotel Management System',summary:'A multi-role hotel operations application designed to bring reservations, food orders, billing and staff workflows into one connected experience.',overview:'The project focuses on connecting user-facing screens to application routes and persistent data. The interface covers room and table reservations, food orders, billing and staff task flows. It is a portfolio build, not a deployed commercial hotel platform.',tags:['React','Node.js','Express','MongoDB','REST APIs'],repo:'https://github.com/bhupendra272003/hotel-management-system',note:'Scope note: project demonstration. No commercial deployment or client outcome is claimed.'},
classifier:{eyebrow:'02 / APPLIED MACHINE LEARNING',title:'Bank Complaint Classifier',summary:'A text classification workflow that suggests complaint categories and connects those suggestions to a database-backed review application.',overview:'Complaint text is represented using TF-IDF features and classified with a Naïve Bayes model. A Flask and SQLite application supports complaint records and role-oriented review flows. Predictions are suggestions; model performance should be measured on a held-out set before operational use.',tags:['Python','TF-IDF','Naïve Bayes','Flask','SQLite'],repo:'https://github.com/bhupendra272003/Bank-Complaint-System/tree/main/Bank%20Complaint%20Classifier',note:'Validation note: no independently verified model accuracy or production performance is claimed.'},
logistics:{eyebrow:'03 / OPERATIONS ANALYTICS',title:'Logistics & Supply Chain Analytics',summary:'A data preparation and reporting workflow for exploring shipment status, delivery delays, carrier performance and freight costs.',overview:'Python and pandas are used to prepare shipment records and derive delivery fields. SQL examples support operational comparisons, while Power BI presents KPIs and interactive report views. The project uses sample data and documents checks that still need validation in the target environment.',tags:['Python','pandas','MySQL','SQL','Power BI'],repo:'https://github.com/bhupendra272003/Logistics-Supply-Chain-Analytics',note:'Interpretation note: sample-data portfolio project, not a live logistics operation.'},
banking:{eyebrow:'04 / FINANCIAL DATA ANALYSIS',title:'Banking Analytics — Berka / PKDD’99',summary:'An end-to-end exploration of historical Czech Bank data through Python preparation, MySQL analysis and a seven-page Power BI report.',overview:'The historical dataset spans 1993–1998. The project prepares relational tables, checks row counts and data quality, uses SQL joins and aggregations, and presents selected banking measures in Power BI. It is useful for learning analytical workflows, not for describing current banking conditions.',tags:['Python','MySQL 8','SQL','Power BI','Data quality'],repo:'https://github.com/bhupendra272003/Banking-Analytics',note:'Dataset note: historical training data. Screening indicators are not confirmed fraud labels.'}
};
const modal=$('#projectModal'),close=$('#modalClose');let lastFocus=null;
function openProject(key){const p=projects[key];if(!p)return;lastFocus=document.activeElement;$('#modalEyebrow').textContent=p.eyebrow;$('#modalTitle').textContent=p.title;$('#modalSummary').textContent=p.summary;$('#modalOverview').textContent=p.overview;$('#modalTags').replaceChildren(...p.tags.map(t=>{const s=document.createElement('span');s.textContent=t;return s}));$('#modalRepo').href=p.repo;$('#modalNote').textContent=p.note;modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';close.focus()}
function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow='';lastFocus?.focus()}
cards.forEach(card=>{card.addEventListener('click',()=>openProject(card.dataset.project));card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openProject(card.dataset.project)}})});
close?.addEventListener('click',closeModal);modal?.addEventListener('click',e=>{if(e.target===modal)closeModal()});addEventListener('keydown',e=>{if(e.key==='Escape'&&modal?.classList.contains('open'))closeModal()});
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