// Scene 08: interactive dashboard cockpit, animated visual panels
(()=>{const section=document.querySelector('#command-center');if(!section)return;
const panels=section.querySelectorAll('.cc-panel');
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){panels.forEach(p=>p.addEventListener('pointermove',e=>{const r=p.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;p.style.transform='translateY(-4px) rotateX('+(-y*3)+'deg) rotateY('+(x*3)+'deg)';}));panels.forEach(p=>p.addEventListener('pointerleave',()=>p.style.transform=''));}
})();
