const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.site-nav');
function setMenu(open){
nav.classList.toggle('is-open',open);
toggle.setAttribute('aria-expanded',String(open));
toggle.setAttribute('aria-label',open?'Close menu':'Open menu');
}
toggle.addEventListener('click',()=>setMenu(toggle.getAttribute('aria-expanded')!=='true'));
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>setMenu(false)));
document.addEventListener('keydown',event=>{
if(event.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){setMenu(false);toggle.focus();}
});
window.matchMedia('(max-width:800px)').addEventListener('change',()=>setMenu(false));
