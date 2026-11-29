// Scene 07 — clickable project planets in a gentle 3D observatory
(()=>{const section=document.querySelector('#observatory');if(!section)return;
const planets=[...section.querySelectorAll('.obs-planet')],title=section.querySelector('#obs-title'),copy=section.querySelector('#obs-copy'),tools=section.querySelector('#obs-tools');
const select=p=>{planets.forEach(x=>{const active=x===p;x.classList.toggle('active',active);x.setAttribute('aria-pressed',String(active));});title.textContent=p.dataset.title;copy.textContent=p.dataset.copy;tools.textContent=p.dataset.tools;};
planets.forEach(p=>p.addEventListener('click',()=>select(p)));if(planets.length)select(planets[0]);
const space=section.querySelector('.obs-space');if(space&&!matchMedia('(prefers-reduced-motion: reduce)').matches){space.addEventListener('pointermove',e=>{const r=space.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;space.style.transform='rotateY('+x*9+'deg) rotateX('+(-y*7)+'deg)';});space.addEventListener('pointerleave',()=>space.style.transform='');}
})();
