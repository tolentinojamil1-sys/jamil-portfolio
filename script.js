// Remember the visitor's theme across every page.
const themeRoot=document.documentElement;
let savedTheme='light';
try{const value=sessionStorage.getItem('jamil-visit-theme');if(value==='light'||value==='dark')savedTheme=value}catch{}
const themeToggle=document.createElement('button');
themeToggle.type='button';themeToggle.className='theme-toggle';
function applyTheme(theme){
 themeRoot.dataset.theme=theme;
 const dark=theme==='dark';
 themeToggle.textContent=dark?'☀ Light mode':'☾ Dark mode';
 themeToggle.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');
 const meta=document.querySelector('meta[name="theme-color"]');
 if(meta)meta.content=dark?'#211a24':'#f8f3ed';
}
applyTheme(savedTheme);
themeToggle.addEventListener('click',()=>{
 const theme=themeRoot.dataset.theme==='dark'?'light':'dark';
 applyTheme(theme);try{sessionStorage.setItem('jamil-visit-theme',theme)}catch{}
});
const themeHost=document.querySelector('.site-header');
(themeHost||document.body).append(themeToggle);
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('#site-nav');
function closeMenu(){if(nav)nav.classList.remove('open');if(menu){menu.setAttribute('aria-expanded','false');menu.querySelector('span').textContent='＋'}}
if(menu)menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.querySelector('span').textContent=open?'−':'＋'});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduced&&'IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.05});document.querySelectorAll('.reveal').forEach(e=>observer.observe(e));document.body.classList.add('motion-ready')}else document.querySelectorAll('.reveal').forEach(e=>e.classList.add('visible'));
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{const value=button.dataset.filter;document.querySelectorAll('[data-filter]').forEach(b=>{const active=b===button;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});document.querySelectorAll('[data-category]').forEach(tile=>{tile.hidden=value!=='all'&&tile.dataset.category!==value;if(!tile.hidden)tile.classList.add('visible')})}));
let queued=false;function progress(){const bar=document.querySelector('.progress');if(bar){const total=document.documentElement.scrollHeight-innerHeight;bar.style.transform=`scaleX(${total>0?Math.min(1,scrollY/total):0})`}queued=false}addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(progress)}},{passive:true});addEventListener('resize',progress);progress();
document.querySelectorAll('a[href]').forEach(a=>a.addEventListener('click',e=>{const url=new URL(a.href);if(reduced||e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||a.target||a.hasAttribute('download')||url.protocol!==location.protocol||url.host!==location.host||!url.pathname.endsWith('.html')||url.pathname===location.pathname)return;e.preventDefault();closeMenu();document.body.classList.add('leaving');setTimeout(()=>location.href=url.href,160)}));addEventListener('pageshow',()=>document.body.classList.remove('leaving'));




/* Subtle, accessible interaction details */
(function(){
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const progress=document.createElement('div');
 progress.className='reading-progress';
 progress.setAttribute('aria-hidden','true');
 document.body.prepend(progress);
 let ticking=false;
 function updateProgress(){
  const max=document.documentElement.scrollHeight-window.innerHeight;
  progress.style.transform='scaleX('+ (max>0?Math.min(1,window.scrollY/max):0) +')';
  ticking=false;
 }
 window.addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(updateProgress)}},{passive:true});
 window.addEventListener('resize',updateProgress);
 updateProgress();
 if(!reduced){
  document.querySelectorAll('.tile,.service-preview-grid>a,.process-cards article').forEach(card=>{
   card.addEventListener('pointermove',event=>{
    const r=card.getBoundingClientRect();
    card.style.setProperty('--pointer-x',(event.clientX-r.left)+'px');
    card.style.setProperty('--pointer-y',(event.clientY-r.top)+'px');
   });
  });
 }
})();
