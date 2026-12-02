/* Portfolio polish — keyboard-safe navigation, scroll reveals and pointer ambience */
(()=>{'use strict';
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const navLinks=[...document.querySelectorAll('header nav a[href^="#"]')];
 const sections=navLinks.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
 if('IntersectionObserver'in window&&sections.length){
  const observer=new IntersectionObserver(entries=>{
   entries.forEach(entry=>{
    if(!entry.isIntersecting)return;
    navLinks.forEach(link=>{
     const active=link.getAttribute('href')==='#'+entry.target.id;
     if(active)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');
    });
   });
  },{rootMargin:'-35% 0px -55% 0px',threshold:0});
  sections.forEach(section=>observer.observe(section));
 }
 // Soft pointer light is purely decorative and is disabled on touch/reduced-motion.
 if(!reduced&&matchMedia('(hover:hover) and (pointer:fine)').matches){
  let frame=0,lastX=0,lastY=0;
  document.addEventListener('pointermove',event=>{
   lastX=event.clientX;lastY=event.clientY;
   if(frame)return;
   frame=requestAnimationFrame(()=>{
    document.documentElement.style.setProperty('--pointer-x',lastX+'px');
    document.documentElement.style.setProperty('--pointer-y',lastY+'px');
    frame=0;
   });
  },{passive:true});
 }
 // Keep project dialog usable by keyboard and return focus to the originating card.
 const modal=document.querySelector('.modal'),dialog=modal?.querySelector('.box');
 const close=modal?.querySelector('.close');
 const openerSelector='.project,.vault-card,.obs-planet';
 let opener=null;
 function closeDialog(){
  if(!modal)return;
  modal.classList.remove('open');
  opener?.focus();
  opener=null;
 }
 document.querySelectorAll(openerSelector).forEach(button=>{
  if(button.classList.contains('project'))return; // existing project modal already owns these
  button.addEventListener('click',()=>{
   const vault=document.querySelector('.vault-modal');
   if(button.classList.contains('vault-card')&&vault){
    const title=vault.querySelector('#vault-title'),copy=vault.querySelector('#vault-copy'),tools=vault.querySelector('#vault-tools'),focus=vault.querySelector('#vault-focus');
    title.textContent=button.dataset.title||'Project';
    copy.textContent=button.dataset.copy||'';
    tools.textContent=button.dataset.tools||'';
    focus.textContent=button.dataset.focus||'';
    vault.classList.add('open');
    vault.querySelector('.vault-close')?.focus();
   }
   if(button.classList.contains('obs-planet')){
    const title=document.querySelector('#obs-title'),copy=document.querySelector('#obs-copy'),tools=document.querySelector('#obs-tools');
    if(title)title.textContent=button.dataset.title||'';
    if(copy)copy.textContent=button.dataset.copy||'';
    if(tools)tools.textContent=button.dataset.tools||'';
   }
  });
 });
 const vault=document.querySelector('.vault-modal'),vaultClose=vault?.querySelector('.vault-close');
 vaultClose?.addEventListener('click',()=>{vault.classList.remove('open')});
 vault?.addEventListener('click',event=>{if(event.target===vault)vault.classList.remove('open')});
 document.addEventListener('keydown',event=>{
  if(event.key==='Escape'){
   closeDialog();
   vault?.classList.remove('open');
  }
 });
 // Avoid accidental horizontal overflow from decorative scene effects.
 document.documentElement.style.setProperty('overflow-x','clip');
 // Replace the vague contact placeholder with a direct, user-controlled message route.
 const note=document.querySelector('.contact-note');
 if(note&&note.tagName==='SPAN'){
  const link=document.createElement('a');
  link.href='https://www.linkedin.com/in/bhupendra-singh-deora/';
  link.textContent='MESSAGE ME ON LINKEDIN ↗';
  link.className='contact-note';
  note.replaceWith(link);
 }
})();
