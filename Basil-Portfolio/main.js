const menu=document.querySelector('#menu'), links=document.querySelector('nav');
function toggle(open){
  links.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',open);
}
menu.onclick=()=>toggle(!links.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape' && links.classList.contains('open')){toggle(false);menu.focus()}});
const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Johannesburg',hour:'2-digit',minute:'2-digit'});
function tick(){document.querySelector('time').textContent=clock.format(new Date())+' SAST'}
tick();
setInterval(tick,10000);
document.querySelector('#year').textContent=new Date().getFullYear();
const copy=document.querySelector('#copy');
copy.onclick=async()=>{
  const email=document.querySelector('[href^="mailto"]');
  try{await navigator.clipboard.writeText(email.href.slice(7));copy.textContent='Copied ✓'}
  catch{const range=document.createRange();range.selectNodeContents(email);const s=getSelection();s.removeAllRanges();s.addRange(range);copy.textContent='Email selected'}
  setTimeout(()=>copy.textContent='Copy email',2500);
};
