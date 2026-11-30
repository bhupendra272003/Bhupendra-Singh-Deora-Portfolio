// Scene 4: accessible, resilient project vault modal
(()=>{const modal=document.querySelector('.vault-modal'),close=document.querySelector('.vault-close');if(!modal)return;
const cards=document.querySelectorAll('.vault-card'),title=document.querySelector('#vault-title'),copy=document.querySelector('#vault-copy'),tools=document.querySelector('#vault-tools'),focus=document.querySelector('#vault-focus');
let opener=null;const dismiss=()=>{modal.classList.remove('open');opener?.focus();opener=null;};
cards.forEach(card=>card.addEventListener('click',()=>{opener=card;if(title)title.textContent=card.dataset.title||'';if(copy)copy.textContent=card.dataset.copy||'';if(tools)tools.textContent=card.dataset.tools||'';if(focus)focus.textContent=card.dataset.focus||'';modal.classList.add('open');close?.focus();}));
close?.addEventListener('click',dismiss);modal.addEventListener('click',e=>{if(e.target===modal)dismiss();});addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('open'))dismiss();});
})();