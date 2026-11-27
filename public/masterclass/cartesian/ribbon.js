(()=>{
 const ribbon=document.getElementById('thinking-ribbon'),toggle=document.getElementById('ribbon-toggle');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');let paused=false,visible=true;
 function sync(){ribbon.classList.toggle('ribbon-paused',paused||!visible||document.hidden||reduced.matches);toggle.setAttribute('aria-pressed',String(paused));toggle.setAttribute('aria-label',paused?'Resume moving text':'Pause moving text');toggle.firstElementChild.textContent=paused?'▷':'Ⅱ';}
 toggle.addEventListener('click',()=>{paused=!paused;sync();});
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();}).observe(ribbon);
 document.addEventListener('visibilitychange',sync);reduced.addEventListener('change',sync);sync();
})();
