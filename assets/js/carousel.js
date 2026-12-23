// Campaign carousel, with gentle slide-in, manual controls and accessible autoplay.
(()=>{
 const hero=$('.v4-hero'), slides=$$('[data-slide]',hero), dots=$$('[data-slide-to]',hero), pause=$('#slide-pause'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let current=0,timer=0,paused=reduced.matches,hovered=false,focused=false;
 function syncPause(){pause.textContent=paused?'▶':'Ⅱ';pause.setAttribute('aria-label',paused?'Bật tự chuyển banner':'Tạm dừng tự chuyển banner');pause.setAttribute('aria-pressed',String(paused));}
 function schedule(){clearTimeout(timer);if(!paused&&!hovered&&!focused&&!document.hidden)timer=setTimeout(()=>{go(current+1);},5000);}
 function go(n){n=(n+slides.length)%slides.length;if(n!==current){slides[current].hidden=true;slides[current].classList.remove('slide-enter');slides[n].hidden=false;slides[n].classList.remove('slide-enter');void slides[n].offsetWidth;slides[n].classList.add('slide-enter');current=n;dots.forEach((d,i)=>d.setAttribute('aria-pressed',String(i===current)));}schedule();}
 dots.forEach((d,i)=>d.addEventListener('click',()=>go(i)));$('#slide-prev').addEventListener('click',()=>go(current-1));$('#slide-next').addEventListener('click',()=>go(current+1));pause.addEventListener('click',()=>{paused=!paused;syncPause();schedule();});
 hero.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hovered=true;schedule();}});hero.addEventListener('pointerleave',()=>{hovered=false;schedule();});
 hero.addEventListener('focusin',()=>{focused=true;schedule();});hero.addEventListener('focusout',()=>setTimeout(()=>{focused=hero.contains(document.activeElement);schedule();},0));
 document.addEventListener('visibilitychange',schedule);reduced.addEventListener('change',e=>{if(e.matches)paused=true;syncPause();schedule();});syncPause();schedule();
})();
