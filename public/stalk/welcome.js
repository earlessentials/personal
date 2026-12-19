(() => {
 'use strict';
 if (!/^\/stalk\/?$/.test(location.pathname)) return;
 const card=document.getElementById('welcome-toast');
 if (!card) return;
 const key='pearling.stalk.welcome.v1',soundKey='pearling.stalk.welcome.sound.v2';
 const cheers=card.querySelector('.welcome-cheers'),close=card.querySelector('.welcome-close'),sound=card.querySelector('.welcome-sound'),status=card.querySelector('.welcome-status');
 const media=matchMedia('(prefers-reduced-motion: reduce)');
 const local=['localhost','127.0.0.1','::1'].includes(location.hostname);
 let timers=new Set(),audio=null,finished=false,memorySeen=false,storageUnavailable=false,forceReduced=false;
 let soundOn=true;
 const welcomeStyle=document.querySelector('#welcome-style');let styleReady=!welcomeStyle;
 function read(k){try{if(storageUnavailable)throw Error();return localStorage.getItem(k);}catch{return k===key&&memorySeen?'seen':null;}}
 function write(k,v){try{if(storageUnavailable)throw Error();localStorage.setItem(k,v);}catch{/* Storage is optional; never block the page. */}}
 function markSeen(){memorySeen=true;write(key,'seen');}
 function later(fn,ms){const id=setTimeout(()=>{timers.delete(id);fn();},ms);timers.add(id);}
 function clear(){timers.forEach(clearTimeout);timers.clear();if(audio){audio.close().catch(()=>{});audio=null;}}
 function reduced(){return media.matches||forceReduced;}
 function dismiss(remember=true){
  const hadFocus=card.contains(document.activeElement);clear();card.hidden=true;card.dataset.state='closed';if(remember)markSeen();
  if(hadFocus){const replay=document.querySelector('#preview-tools button[data-qa="replay"]');if(local&&replay)replay.focus();else{const target=document.querySelector('.intro');if(target){target.tabIndex=-1;target.focus({preventScroll:true});target.addEventListener('blur',()=>target.removeAttribute('tabindex'),{once:true});}}}
 }
 function show(){if(!styleReady)return;clear();finished=false;card.hidden=false;card.dataset.state='waiting';card.dataset.reduced=String(reduced());cheers.disabled=false;status.textContent='';soundOn=read(soundKey)!=='off';sound.textContent=soundOn?'Sound on':'Sound off';sound.setAttribute('aria-pressed',String(soundOn));}
 function chime(delay=.44){
  if(!soundOn)return;
  try{const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;audio=new Audio();const context=audio;
   const play=()=>{if(audio!==context||!soundOn)return;
   const start=context.currentTime+delay;
   [[1640,.12,.75],[3287,.05,.42],[4380,.022,.26]].forEach(([hz,vol,duration])=>{const o=audio.createOscillator(),g=audio.createGain();o.type='sine';o.frequency.value=hz;g.gain.setValueAtTime(.0001,start);g.gain.exponentialRampToValueAtTime(vol,start+.004);g.gain.exponentialRampToValueAtTime(.0001,start+duration);o.connect(g);g.connect(audio.destination);o.start(start);o.stop(start+duration+.02);});
   later(()=>{if(audio){audio.close().catch(()=>{});audio=null;}},Math.ceil((delay+1)*1000));
   };
   context.resume().then(play).catch(()=>{});
  }catch{/* Audio starts only from the Cheers click and respects the sound toggle. */}
 }
 function finish(){if(document.activeElement===cheers)close.focus({preventScroll:true});card.dataset.state='finale';status.textContent="Go on. I won't tell.";later(()=>{if(card.contains(document.activeElement)){/* Keep focus on the available close control during the punchline. */close.focus({preventScroll:true});}card.dataset.state='leaving';later(()=>dismiss(false),reduced()?0:400);},1700);}
 cheers.addEventListener('click',()=>{if(finished)return;finished=true;markSeen();cheers.disabled=true;card.dataset.reduced=String(reduced());
  if(reduced()){chime(.02);finish();return;}card.dataset.state='raising';chime();later(finish,1000);
 });
 close.addEventListener('click',()=>dismiss());
 sound.addEventListener('click',()=>{soundOn=!soundOn;write(soundKey,soundOn?'on':'off');sound.textContent=soundOn?'Sound on':'Sound off';sound.setAttribute('aria-pressed',String(soundOn));if(!soundOn&&audio){audio.close().catch(()=>{});audio=null;}});
 document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!card.hidden&&!document.querySelector('dialog[open]'))dismiss();});
 document.querySelector('.booking-trigger')?.addEventListener('click',()=>{if(!card.hidden)dismiss();});
 media.addEventListener('change',()=>{card.dataset.reduced=String(reduced());if(!card.hidden&&card.dataset.state==='raising'){clear();finish();}});
 addEventListener('pagehide',()=>{clear();card.hidden=true;},{once:true});
 if(local)document.addEventListener('toast-preview',event=>{
  if(event.detail==='replay')show();
  if(event.detail==='finale'){show();finished=true;card.dataset.state='finale';status.textContent="Go on. I won't tell.";}
  if(event.detail==='reset'){try{localStorage.removeItem(key);}catch{}memorySeen=false;location.reload();}
  if(event.detail==='motion'){forceReduced=!forceReduced;show();}
  if(event.detail==='storage'){storageUnavailable=true;memorySeen=false;show();}
 });
 function enableStyle(){styleReady=true;if(welcomeStyle)welcomeStyle.media='all';show();}
 if(!welcomeStyle||welcomeStyle.sheet)enableStyle();else welcomeStyle.addEventListener('load',enableStyle,{once:true});
})();
