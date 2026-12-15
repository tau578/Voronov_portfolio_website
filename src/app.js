const root=document.documentElement;
function applyLanguage(lang){
 root.lang=lang;
 document.querySelectorAll('[data-href-en]').forEach(el=>el.href=el.dataset[lang==='ru'?'hrefRu':'hrefEn']);
 try{localStorage.setItem('portfolio-language',lang)}catch{}
 document.querySelectorAll('[data-label-en]').forEach(el=>el.setAttribute('aria-label',el.dataset[lang==='ru'?'labelRu':'labelEn']));
 document.querySelectorAll('[data-alt-en]').forEach(el=>el.alt=el.dataset[lang==='ru'?'altRu':'altEn']);
 const title=document.querySelector('title');document.title=title.dataset[lang==='ru'?'titleRu':'titleEn'];
 const description=document.querySelector('meta[name="description"]');description.content=description.dataset[lang==='ru'?'contentRu':'contentEn'];
 document.querySelectorAll('[data-nav]').forEach(a=>{const url=new URL(a.href);url.searchParams.set('lang',lang);a.href=url.href});
}
applyLanguage(root.lang);
document.querySelector('.language-toggle').addEventListener('click',()=>{
 const lang=root.lang==='ru'?'en':'ru';applyLanguage(lang);
 const url=new URL(location.href);url.searchParams.set('lang',lang);history.replaceState(null,'',url);
});

const motion=matchMedia('(prefers-reduced-motion: reduce)');
const videos=[...document.querySelectorAll('video')];
function loadVideo(video){if(!video.getAttribute('src'))video.src=video.dataset.src;}
function start(video){loadVideo(video);video.play().catch(()=>{});}
// Gameplay clips: hover plays them with a mouse; a click on the clip or its button starts and stops them.
for(const clip of document.querySelectorAll('.clip')){
 const video=clip.querySelector('video'),button=clip.querySelector('.clip-play');if(!video)continue;
 const toggle=()=>video.paused?start(video):video.pause();
 clip.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!motion.matches)start(video)});
 clip.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')video.pause()});
 video.addEventListener('click',toggle);button.addEventListener('click',toggle);
 for(const type of ['play','pause'])video.addEventListener(type,()=>button.setAttribute('aria-pressed',!video.paused));
}
// Trailers: our play button until the first start, the browser's own controls after it.
for(const trailer of document.querySelectorAll('.trailer')){
 const video=trailer.querySelector('video'),button=trailer.querySelector('.trailer-play');
 video.controls=false;button.hidden=false;
 const begin=()=>{if(video.controls)return;video.controls=true;button.hidden=true;video.focus();start(video)};
 button.addEventListener('click',begin);video.addEventListener('click',begin);
}
for(const video of videos)video.addEventListener('play',()=>videos.forEach(other=>{if(other!==video)other.pause()}));
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(!e.isIntersecting)e.target.pause()}));videos.forEach(v=>observer.observe(v));}
motion.addEventListener('change',()=>{if(motion.matches)videos.forEach(v=>v.pause())});
document.addEventListener('visibilitychange',()=>{if(document.hidden)videos.forEach(v=>v.pause())});

// Screenshot viewer: a popup with prev/next and a "bigger" toggle; a click outside the window closes it.
// The <a href> stays as the no-JS fallback.
const shotLinks=()=>[...document.querySelectorAll('.dev-shot')].filter(a=>!a.lang||a.lang===root.lang);
if(document.querySelector('.dev-shot')&&window.HTMLDialogElement){
 const tl=(en,ru)=>`<span lang="en">${en}</span><span lang="ru">${ru}</span>`;
 const box=document.createElement('dialog');box.className='shot-box';
 box.innerHTML=`<div class="shot-frame"><img alt=""><button class="shot-nav shot-prev" type="button" data-label-en="Previous screenshot" data-label-ru="Предыдущий скриншот">‹</button><button class="shot-nav shot-next" type="button" data-label-en="Next screenshot" data-label-ru="Следующий скриншот">›</button></div><div class="shot-bar"><p class="shot-caption"></p><span class="shot-count"></span><button class="shot-btn shot-zoom" type="button" aria-pressed="false">${tl('Bigger','Крупнее')}</button><button class="shot-btn shot-close" type="button">${tl('Close','Закрыть')}</button></div>`;
 document.body.append(box);
 const img=box.querySelector('img'),cap=box.querySelector('.shot-caption'),count=box.querySelector('.shot-count'),zoom=box.querySelector('.shot-zoom');
 let list=[],index=0;
 const syncLabels=()=>box.querySelectorAll('[data-label-en]').forEach(el=>el.setAttribute('aria-label',el.dataset[root.lang==='ru'?'labelRu':'labelEn']));
 function show(i){index=(i+list.length)%list.length;const a=list[index],thumb=a.querySelector('img');
  img.src=a.href;img.alt=thumb.alt;cap.innerHTML=a.closest('figure')?.querySelector('figcaption')?.innerHTML||'';
  count.textContent=`${index+1} / ${list.length}`;box.classList.toggle('single',list.length<2);}
 function setZoom(on){box.classList.toggle('zoomed',on);zoom.setAttribute('aria-pressed',on);zoom.innerHTML=on?tl('Smaller','Мельче'):tl('Bigger','Крупнее');}
 document.addEventListener('click',e=>{const a=e.target.closest('.dev-shot');if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.button)return;
  e.preventDefault();list=shotLinks();syncLabels();setZoom(false);show(list.indexOf(a));box.showModal();});
 box.querySelector('.shot-prev').addEventListener('click',()=>show(index-1));
 box.querySelector('.shot-next').addEventListener('click',()=>show(index+1));
 box.querySelector('.shot-close').addEventListener('click',()=>box.close());
 zoom.addEventListener('click',()=>setZoom(!box.classList.contains('zoomed')));
 // The dialog itself has no padding, so a click whose target is the <dialog> landed on the backdrop.
 box.addEventListener('click',e=>{if(e.target===box)box.close()});
 box.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(index-1);else if(e.key==='ArrowRight')show(index+1)});
 let startX=null;
 img.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')startX=e.clientX});
 img.addEventListener('pointerup',e=>{if(startX===null)return;const dx=e.clientX-startX;startX=null;if(Math.abs(dx)>40)show(index+(dx<0?1:-1))});
 box.addEventListener('close',()=>{img.removeAttribute('src')});
}
