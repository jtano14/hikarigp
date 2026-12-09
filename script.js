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

/* Phase 2: decorative grid and motion controls */
const hero=document.querySelector('.hero');
if(hero){
const plane=hero.querySelector('.hero-plane');
const pause=hero.querySelector('.hero-pause');
const icons=[
['ENGINEERING','<path d="M5 25h30M9 25v-7a11 11 0 0 1 22 0v7M20 7v12M4 29h32"/>'],
['CHEMICAL','<path d="M15 5h10M17 5v13L7 32q-2 4 4 4h18q6 0 4-4L23 18V5M12 27h16"/>'],
['MANUFACTURING','<path d="M5 35V16l10 6V12l10 7V6h7v29zM10 28h4m5 0h4m5 0h4"/>'],
['IT','<rect x="4" y="6" width="32" height="23" rx="2"/><path d="M20 29v6M12 35h16M15 13l-5 5 5 5m10-10 5 5-5 5"/>'],
['FOOD &amp; BEVERAGE','<path d="M4 29h32M8 26a12 12 0 0 1 24 0M20 10v4M3 33h34"/>'],
['CARE','<path d="M20 33L6 19C-2 8 12 2 20 12 28 2 42 8 34 19zM9 20h7l3-6 4 12 3-6h5"/>'],
['GLOBAL TALENT','<circle cx="20" cy="20" r="15"/><ellipse cx="20" cy="20" rx="7" ry="15"/><path d="M5 20h30M9 11h22M9 29h22"/>']
];
for(let row=0;row<14;row++){
const track=document.createElement('div');track.className='hero-track';
const photos=['engineering','it','service','chemical','manufacturing','global','laboratory'];
const positions=[0,4,9,12,16,21,25];
const offset=[0,2,1,3,0,3,1,2,0,2,3,1,0,3][row];
const tiles=Array.from({length:28},(_,i)=>{const [label,shape]=icons[(i+row*3)%icons.length];const slot=positions.indexOf((i+offset)%28);const photo=slot!==-1?'<img class="hero-photo" alt="" src="hikari-hero-assets/assets/images/hero/'+photos[(slot*3+row*2)%photos.length]+'.webp">':'';return '<div class="hero-tile">'+photo+'<svg viewBox="0 0 40 40">'+shape+'</svg><span>'+label+'</span></div>';}).join('');
track.innerHTML=tiles+tiles;track.querySelectorAll('.hero-photo').forEach(img=>{img.addEventListener('load',()=>img.parentElement.classList.add('has-photo'));img.addEventListener('error',()=>img.remove());if(img.complete){if(img.naturalWidth)img.parentElement.classList.add('has-photo');else img.remove();}});plane.append(track);
}
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
let paused=false;
function syncMotion(){hero.classList.toggle('is-paused',paused||reduced.matches);pause.hidden=reduced.matches;pause.textContent=paused?'Play motion':'Pause motion';}
pause.addEventListener('click',()=>{paused=!paused;syncMotion();});
reduced.addEventListener('change',syncMotion);syncMotion();
if('IntersectionObserver' in window){new IntersectionObserver(([entry])=>hero.classList.toggle('is-offscreen',!entry.isIntersecting)).observe(hero);}
}

/* Phase 3: scroll-driven cube */
const cubeSection=document.querySelector('.cube-section');
const cubeObject=document.querySelector('.cube-object');
if(cubeSection&&cubeObject){
const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
let queued=false;
function updateCube(){
queued=false;
if(motion.matches)return;
const rect=cubeSection.getBoundingClientRect();
const travel=Math.max(1,rect.height-cubeSection.querySelector('.cube-stage').offsetHeight);
const progress=Math.max(0,Math.min(1,-rect.top/travel));
cubeObject.style.transform='rotateX('+(-18+Math.sin(progress*Math.PI*2)*65)+'deg) rotateY('+(-28-progress*450)+'deg)';
}
function queueCube(){if(!queued){queued=true;requestAnimationFrame(updateCube);}}
window.addEventListener('scroll',queueCube,{passive:true});
window.addEventListener('resize',queueCube);
motion.addEventListener('change',queueCube);
queueCube();
}

/* Scroll-responsive pixel artwork */
const pixelArt=document.querySelector('.pixel-art');
if(pixelArt){
const pixels=[...pixelArt.querySelectorAll('rect')];
const palette=['#101010','#142B49','#285B91','#168CFF','#A8CBEF'];
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
let pending=false;
function paintPixels(){
pending=false;
const r=pixelArt.getBoundingClientRect();
const progress=reduce.matches?1:Math.max(0,Math.min(1,(innerHeight*.92-r.top)/(r.height+innerHeight*.35)));
pixels.forEach((p,i)=>{
const t=Math.max(0,Math.min(1,(progress-Number(p.dataset.order)*.72)/.28));
p.style.fill=palette[Math.min(4,Math.floor(t*4.99))===4?1+i%4:Math.min(3,Math.floor(t*4.99))];
});
}
function queuePixels(){if(!pending){pending=true;requestAnimationFrame(paintPixels);}}
window.addEventListener('scroll',queuePixels,{passive:true});
window.addEventListener('resize',queuePixels);
reduce.addEventListener('change',queuePixels);
queuePixels();
}

/* Corporate profile text unfold */
(()=>{
const link=document.querySelector('.corporate-profile-link');
if(!link)return;
const label=link.querySelector('.fold-label');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const letters=Array.from(label.textContent,c=>{const span=document.createElement('span');span.className='fold-letter';span.textContent=c===' '?'\u00a0':c;return span;});
label.replaceChildren(...letters);
function play(){if(reduced.matches||!Element.prototype.animate)return;letters.forEach((letter,i)=>{letter.getAnimations().forEach(a=>a.cancel());letter.animate([{transform:'perspective(700px) rotateX(-92deg)',opacity:.15},{transform:'perspective(700px) rotateX(0deg)',opacity:1}],{duration:550,delay:i*35,easing:'cubic-bezier(.2,.75,.25,1)',fill:'both'});});}
link.addEventListener('mouseenter',play);link.addEventListener('focus',play);
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){play();observer.disconnect();}},{threshold:.5});observer.observe(link);}
})();
