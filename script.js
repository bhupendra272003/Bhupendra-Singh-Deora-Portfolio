/* Small, dependency-free interactions for the portfolio. */
const $=(selector,root=document)=>root.querySelector(selector);
const $$=(selector,root=document)=>[...root.querySelectorAll(selector)];
const root=document.documentElement;
const savedTheme=localStorage.getItem("portfolio-theme");
if(savedTheme==="light")document.body.classList.add("light");
$("#themeToggle")?.addEventListener("click",()=>{document.body.classList.toggle("light");localStorage.setItem("portfolio-theme",document.body.classList.contains("light")?"light":"dark")});
const menu=$("#menuToggle"),nav=$("#primaryNav");
menu?.addEventListener("click",()=>{const open=nav.classList.toggle("is-open");menu.setAttribute("aria-expanded",String(open));menu.setAttribute("aria-label",open?"Close navigation":"Open navigation")});
$$(".primary-nav a").forEach(a=>a.addEventListener("click",()=>{nav?.classList.remove("is-open");menu?.setAttribute("aria-expanded","false")}));
const updateProgress=()=>{const max=document.documentElement.scrollHeight-innerHeight;root.style.setProperty("--progress",max>0?String(scrollY/max):"0")};
addEventListener("scroll",updateProgress,{passive:true});updateProgress();
$("#year")&&( $("#year").textContent=String(new Date().getFullYear()) );
$$(".filter-button").forEach(button=>button.addEventListener("click",()=>{$$(".filter-button").forEach(b=>{b.classList.toggle("is-active",b===button);b.setAttribute("aria-pressed",String(b===button))});const kind=button.dataset.filter;$$(".project-card").forEach(card=>{card.hidden=kind!=="all"&&card.dataset.kind!==kind})}));
$("#copyEmail")?.addEventListener("click",async()=>{const email=$("#copyEmail").dataset.email;try{await navigator.clipboard.writeText(email);$("#copyStatus").textContent="Email address copied."}catch{$("#copyStatus").textContent=email}});
const command=$("#commandBackdrop"),commandInput=$("#commandInput"),commandButton=$("#commandButton");
function openCommand(){command?.classList.add("is-open");command?.setAttribute("aria-hidden","false");commandInput?.focus()}
function closeCommand(){command?.classList.remove("is-open");command?.setAttribute("aria-hidden","true");commandButton?.focus()}
commandButton?.addEventListener("click",openCommand);
command?.addEventListener("click",e=>{if(e.target===command)closeCommand()});
commandInput?.addEventListener("input",()=>{$$("#commandResults a").forEach(a=>a.hidden=!a.textContent.toLowerCase().includes(commandInput.value.toLowerCase()))});
addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();openCommand()}if(e.key==="Escape"&&command?.classList.contains("is-open"))closeCommand()});
const revealObserver="IntersectionObserver" in window?new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");revealObserver.unobserve(entry.target)}}),{threshold:.12}):null;
$$(".content-section,.project-card,.skill-card,.notes-grid article").forEach(el=>{el.classList.add("reveal");if(revealObserver)revealObserver.observe(el);else el.classList.add("is-visible")});
/* Case-study gallery lightbox: works with real images when supplied and labelled placeholders meanwhile. */
const slides=$$(".gallery-slide"),lightbox=$("#lightbox");
let activeSlide=0;
function showSlide(index){if(!slides.length||!lightbox)return;activeSlide=(index+slides.length)%slides.length;const slide=slides[activeSlide];$("#lightboxTitle").textContent=slide.dataset.title||"Dashboard screenshot";$("#lightboxCaption").textContent=slide.dataset.caption||"Add a real report screenshot and caption here.";$("#lightboxVisual").innerHTML='<b>SCREENSHOT PLACEHOLDER</b><span>Replace this area with the real report image.</span>';lightbox.classList.add("is-open");lightbox.setAttribute("aria-hidden","false");$("#lightboxClose").focus()}
function closeLightbox(){lightbox?.classList.remove("is-open");lightbox?.setAttribute("aria-hidden","true")}
slides.forEach((slide,i)=>slide.addEventListener("click",()=>showSlide(i)));
$("#lightboxClose")?.addEventListener("click",closeLightbox);
$("#lightboxPrev")?.addEventListener("click",()=>showSlide(activeSlide-1));
$("#lightboxNext")?.addEventListener("click",()=>showSlide(activeSlide+1));
lightbox?.addEventListener("click",e=>{if(e.target===lightbox)closeLightbox()});
addEventListener("keydown",e=>{if(!lightbox?.classList.contains("is-open"))return;if(e.key==="Escape")closeLightbox();if(e.key==="ArrowRight")showSlide(activeSlide+1);if(e.key==="ArrowLeft")showSlide(activeSlide-1)});

/* Swipe between gallery placeholders on touch screens. */
let touchStartX=null;
lightbox?.addEventListener("touchstart",e=>{touchStartX=e.changedTouches[0]?.clientX??null},{passive:true});
lightbox?.addEventListener("touchend",e=>{if(touchStartX===null)return;const delta=(e.changedTouches[0]?.clientX??touchStartX)-touchStartX;touchStartX=null;if(Math.abs(delta)>45)showSlide(activeSlide+(delta<0?1:-1))},{passive:true});
