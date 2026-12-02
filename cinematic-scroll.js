// Upgrade 24 — robust scroll camera, scene progress and transition choreography
(()=>{'use strict';
 const scenes=[...document.querySelectorAll('main .scene')];
 const bar=document.querySelector('.scroll-progress');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let raf=0,active=null,flare=null;
 if(!reduced){flare=document.createElement('div');flare.id='scene-transition-flare';flare.setAttribute('aria-hidden','true');document.body.append(flare)}
 function sweep(){if(!flare)return;flare.classList.remove('is-sweeping');void flare.offsetWidth;flare.classList.add('is-sweeping')}
 function update(){
  raf=0;let winner=null,max=0;const h=innerHeight||1;
  scenes.forEach(scene=>{
   const r=scene.getBoundingClientRect();
   const visible=Math.max(0,Math.min(r.bottom,h)-Math.max(r.top,0));
   const ratio=visible/h;
   const p=Math.max(0,Math.min(1,(h-r.top)/(h+r.height)));
   scene.style.setProperty('--scene-entry',p.toFixed(3));
   scene.style.setProperty('--scene-p',p.toFixed(3));
   scene.style.setProperty('--scene-depth',((r.top/h)*-.12).toFixed(3));
   scene.style.setProperty('--camera-y',((p-.5)*-24).toFixed(2)+'px');
   scene.style.setProperty('--camera-rx',((p-.5)*-1.2).toFixed(2)+'deg');
   scene.style.setProperty('--camera-ry',((p-.5)*1.4).toFixed(2)+'deg');
   scene.style.setProperty('--scene-bg-scale',(1.08+p*.06).toFixed(3));
   scene.style.setProperty('--scene-bg-y',((p-.5)*-22).toFixed(2)+'px');
   if(ratio>max){max=ratio;winner=scene}
  });
  if(winner!==active){
   if(active&&winner&&Math.abs(winner.offsetTop-active.offsetTop)>h*.35)sweep();
   active?.classList.remove('is-active');active=winner;active?.classList.add('is-active');
  }
  if(bar){const total=document.documentElement.scrollHeight-h;bar.style.width=(total>0?Math.max(0,Math.min(100,scrollY/total*100)):0)+'%'}
 }
 function schedule(){if(!raf)raf=requestAnimationFrame(update)}
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);update();
 if(!reduced&&matchMedia('(pointer:fine)').matches){
  scenes.forEach(scene=>{
   const pin=scene.querySelector('.pin');if(!pin)return;
   scene.addEventListener('pointermove',event=>{
    if(!scene.classList.contains('is-active'))return;
    const r=scene.getBoundingClientRect();
    const x=(event.clientX-r.left)/r.width-.5,y=(event.clientY-r.top)/r.height-.5;
    pin.style.setProperty('--scene-x',(x*12).toFixed(2)+'px');
    pin.style.setProperty('--scene-y',(y*-10).toFixed(2)+'px');
    pin.style.setProperty('--scene-pointer-rx',(y*-1.2).toFixed(2)+'deg');
    pin.style.setProperty('--scene-pointer-ry',(x*1.4).toFixed(2)+'deg');
   });
   scene.addEventListener('pointerleave',()=>['--scene-x','--scene-y','--scene-pointer-rx','--scene-pointer-ry'].forEach(v=>pin.style.removeProperty(v)));
  });
 }
})();