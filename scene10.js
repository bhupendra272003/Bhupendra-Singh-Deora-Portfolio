// Scene 10: final-frame reveal and parallax
(()=>{const s=document.querySelector('#finale-room');if(!s)return;const btn=s.querySelector('.fr-replay'),at=s.querySelector('.fr-atmosphere');
btn?.addEventListener('click',()=>{s.classList.toggle('revealed');btn.textContent=s.classList.contains('revealed')?'HIDE REVEAL':'REVEAL THE FRAME';});
if(at&&!matchMedia('(prefers-reduced-motion: reduce)').matches){s.addEventListener('pointermove',e=>{const r=s.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;at.style.transform='translate('+x*12+'px,'+y*8+'px)';});s.addEventListener('pointerleave',()=>at.style.transform='');}
})();