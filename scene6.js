// Scene 06: cinematic closing horizon
(() => {
 const section=document.querySelector('#horizon');
 if(!section)return;
 const sparks=section.querySelectorAll('.horizon-spark');
 sparks.forEach((s,i)=>s.style.animationDelay=(i*-1.7)+'s');
 const title=section.querySelector('.horizon-title');
 if(title && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  section.addEventListener('pointermove',e=>{
   const r=section.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
   title.style.transform='translate3d('+(-x*12)+'px,'+(-y*9)+'px,0)';
  });
  section.addEventListener('pointerleave',()=>title.style.transform='');
 }
})();
