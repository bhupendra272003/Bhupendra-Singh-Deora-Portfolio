// Cinematic workbench core — resilient canvas, reveal, modal and hero motion
const c=document.querySelector('#fx');
const g=c?.getContext('webgl',{alpha:false,antialias:false});
let running=false,raf=0;
function size(){if(!c)return;const d=Math.min(devicePixelRatio||1,1.5);c.width=Math.max(1,innerWidth*d);c.height=Math.max(1,innerHeight*d);g?.viewport(0,0,c.width,c.height)}
size();addEventListener('resize',size);
if(g){
 try{
 const v='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}',f=`precision highp float;uniform float t;uniform vec2 r;float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}void main(){vec2 uv=gl_FragCoord.xy/r;vec2 p=(uv-.5)*vec2(r.x/r.y,1.);float d=length(p);float haze=exp(-d*2.4);float band=exp(-abs(p.y+.12*sin(p.x*2.))*8.);float dust=hash(floor(gl_FragCoord.xy*.65));float tw=sin(t*1.4+dust*8.)*.5+.5;vec3 col=vec3(.009,.008,.012);col+=vec3(.13,.055,.02)*haze;col+=vec3(.17,.08,.035)*band*.13;col+=vec3(.22,.16,.09)*dust*tw*.025;col*=smoothstep(1.05,.18,d);gl_FragColor=vec4(col,1.);}`;
 const sh=(ty,s)=>{const a=g.createShader(ty);g.shaderSource(a,s);g.compileShader(a);if(!g.getShaderParameter(a,g.COMPILE_STATUS)){const msg=g.getShaderInfoLog(a);g.deleteShader(a);throw Error(msg)}return a};
 const p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,v));g.attachShader(p,sh(g.FRAGMENT_SHADER,f));g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(g.getProgramInfoLog(p));g.useProgram(p);
 const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),g.STATIC_DRAW);const l=g.getAttribLocation(p,'p');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
 const t=g.getUniformLocation(p,'t'),rr=g.getUniformLocation(p,'r'),start=performance.now();
 function draw(){if(!running)return;g.uniform1f(t,(performance.now()-start)/1000);g.uniform2f(rr,c.width,c.height);g.drawArrays(g.TRIANGLE_STRIP,0,4);raf=requestAnimationFrame(draw)}
 function setRun(on){running=on;if(on&&!raf)draw();else if(!on){cancelAnimationFrame(raf);raf=0}}
 const obs=new IntersectionObserver(es=>setRun(es.some(e=>e.isIntersecting)),{threshold:.08});document.querySelectorAll('.scene').forEach(x=>obs.observe(x));window.__shot=()=>c.toDataURL('image/png');
 }catch(err){console.warn('Background canvas disabled:',err);c.style.display='none'}
}
const reveal=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('revealed')}),{threshold:.16});document.querySelectorAll('.scene').forEach(s=>reveal.observe(s));
const hero=document.querySelector('#opening .pin');
if(hero&&!matchMedia('(prefers-reduced-motion: reduce)').matches)addEventListener('pointermove',e=>{if(innerWidth<800)return;const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;hero.style.setProperty('--px',x.toFixed(3));hero.style.setProperty('--py',y.toFixed(3));});
const m=document.querySelector('.modal'),close=document.querySelector('.close');
const projects=document.querySelectorAll('.project'),mt=document.querySelector('#mt'),md=document.querySelector('#md'),toolText=document.querySelector('#tools');let lastOpener=null;function closeModal(){if(!m)return;m.classList.remove('open');m.setAttribute('aria-hidden','true');lastOpener?.focus();lastOpener=null}projects.forEach(x=>x.addEventListener('click',()=>{if(!m)return;lastOpener=x;if(mt)mt.textContent=x.dataset.title||'';if(md)md.textContent=x.dataset.desc||'';if(toolText)toolText.textContent=x.dataset.tools||'';m.classList.add('open');m.setAttribute('aria-hidden','false');close?.focus()}));close?.addEventListener('click',closeModal);m?.addEventListener('click',e=>{if(e.target===m)closeModal()});addEventListener('keydown',e=>{if(!m?.classList.contains('open'))return;if(e.key==='Escape'){closeModal();return}if(e.key==='Tab'){const items=[...m.querySelectorAll('button,a[href]')].filter(x=>!x.disabled);if(!items.length)return;const first=items[0],last=items[items.length-1;if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}});if(new URLSearchParams(location.search).has('t'))document.querySelector('#opening')?.scrollIntoView();

// Lightweight scroll progress, throttled to one paint frame
(()=>{const bar=document.querySelector('.scroll-progress');if(!bar)return;let pending=false;const update=()=>{const max=document.documentElement.scrollHeight-innerHeight;bar.style.width=(max>0?Math.min(100,Math.max(0,scrollY/max*100)):0)+'%';pending=false};addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(update)}},{passive:true});addEventListener('resize',update);update()})();
