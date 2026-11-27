(()=>{
 'use strict';
 // Local presentation gate. This does not provide server-side authorization.
 const sessionKey='cartesian-access-v1',gate=document.getElementById('access-gate'),site=document.getElementById('site-content'),input=document.getElementById('access-passcode'),error=document.getElementById('access-error'),reveal=document.getElementById('toggle-passcode');
 function unlock(focus){gate.hidden=true;site.hidden=false;site.inert=false;input.value='';error.textContent='';if(focus){window.scrollTo({top:0,behavior:'instant'});document.getElementById('top').focus({preventScroll:true});}}
 function lock(){try{sessionStorage.removeItem(sessionKey);}catch{}site.inert=true;site.hidden=true;gate.hidden=false;input.value='';input.type='password';reveal.textContent='Show';reveal.setAttribute('aria-label','Show passcode');reveal.setAttribute('aria-pressed','false');error.textContent='';input.removeAttribute('aria-invalid');window.scrollTo({top:0,behavior:'instant'});input.focus();}
 document.getElementById('access-form').addEventListener('submit',e=>{e.preventDefault();if(input.value==='DESCARTES25'){try{sessionStorage.setItem(sessionKey,'unlocked');}catch{}unlock(true);}else{error.textContent='That passcode doesn’t match. Please try again.';input.setAttribute('aria-invalid','true');input.focus();input.select();}});
 input.addEventListener('input',()=>{error.textContent='';input.removeAttribute('aria-invalid');});
 reveal.addEventListener('click',()=>{const show=input.type==='password';input.type=show?'text':'password';reveal.textContent=show?'Hide':'Show';reveal.setAttribute('aria-label',show?'Hide passcode':'Show passcode');reveal.setAttribute('aria-pressed',String(show));input.focus();});
 document.getElementById('lock-site').addEventListener('click',lock);
 try{if(sessionStorage.getItem(sessionKey)==='unlocked')unlock(false);}catch{}
})();
