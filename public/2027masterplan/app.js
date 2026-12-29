const $=s=>document.querySelector(s), app=$('#app'),modal=$('#modal')
let lang=0,project=null,screen='home',heroPage=0,spread=false,collection=0,filter=-1,demoIndex=0,demoTexts={},draft={},viewer=null,comparePage=null,blank=false,libraryLimit=8
const t=(en,id)=>lang?id:en, tr=x=>x.split('|')[lang],esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const btn=(label,act,cls='',extra='')=>`<button type="button" class="${cls}" data-act="${act}" ${extra}>${label}</button>`
const svg={prev:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',open:'M3 10V4h6M15 4h6v6M3 14v6h6M15 20h6v-6',book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',single:'M5 3h14v18H5z',close:'M5 5l14 14M19 5L5 19',menu:'M2 6h20M2 12h20M2 18h20',zoom:'M10 6v8M6 10h8M16 16l6 6M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',save:'M4 12l5 5L20 6'}
const icon=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${svg[k]}"/></svg>`
const ib=(k,action,title,active=false)=>btn(icon(k),action,'icon '+(active?'on':''),'title="'+esc(title)+'" aria-label="'+esc(title)+'"')
const opt=(labels,idx,action,attrs='')=>`<select data-change="${action}" ${attrs}>${labels.map((v,i)=>`<option value="${i}" ${idx==i?'selected':''}>${esc(v)}</option>`).join('')}</select>`
const language=()=>`<span class="languages">${btn('EN','lang:0',!lang?'sel':'')} / ${btn('ID','lang:1',lang?'sel':'')}</span>`
const primary=()=>t('Build my 2027 Masterplan','Buat Masterplan 2027-ku'),newText=()=>t('Start a new Masterplan','Mulai Masterplan baru'),restoreText=()=>t('Restore a project backup','Pulihkan cadangan proyek')
function ctas(){return '<div class="actions">'+btn(primary(),'start','primary')+'</div>'}
const links=()=>btn(t("What's Inside","Isinya"),'anchor:inside')+btn(t('How It Works','Cara Kerja'),'anchor:how')+btn(t('The Idea & Science','Ide dan Riset'),'idea')+btn('FAQ','anchor:faq')
function header(home=false){
 return `<header><div class="head">${btn('Life, In Print.','home','brand')}${home?'<nav>'+links()+'</nav>':project&&['print','finish'].includes(screen)?'<div class="saved"></div>':''}<div class="row">${language()}${home?btn(primary(),'start','headerCTA')+ib('menu','menu',t('Menu','Menu')):project?btn(t('Workspace','Ruang kerja'),'desk','outline'):btn(t('Close','Tutup'),'home','outline')}</div></div></header>`
}
function footer(){return `<footer><div class="wrap"><div class="row between"><div>${btn('Life, In Print.','home','brand')}<p>${t('A project by Pearling','Proyek oleh Pearling')}</p></div><div><div>${t('Questions, feedback or a wildly specific thought?','Ada pertanyaan, masukan, atau ide unik?')}</div><a href="mailto:hi@pearlinglim.com">hi@pearlinglim.com</a></div>${language()}</div><hr><div class="row between"><span>© 2027 Pearling Lim. All Rights Reserved</span><div class="row">${btn(t('Printing guide','Panduan cetak'),'guide')}${btn(t('Privacy Policy','Kebijakan Privasi'),'privacy')}${btn(t('Terms of Use','Ketentuan Penggunaan'),'terms')}</div></div></div></footer>`}
function paper(n,a=0,kind='sample',w=520,extra=''){return `<canvas class="paper" data-paper="${kind}" data-n="${n}" data-a="${a}" data-w="${w}" role="img" aria-label="${esc(pages[n]?.title[lang]||t('Publication preview','Pratinjau publikasi'))}" ${extra}></canvas>`}
function paint(c){
 let {paper:k,n,a,w}=c.dataset;n=+n;a=+a
 let d=k==='mine'?personal(n):sample(n,a,k==='onboard'?draft.l:lang,k==='blank')
 if(k==='demo')d.rows.forEach((r,i)=>r.text=demoTexts[i]??r.text)
 if(k==='onboard')d.name=draft.name
 if(k==='board')return board(c,exampleBoard(),+w)
 return renderPaper(c,d,+w,k==='mine'?project.order.indexOf(n):n)
}
const observe=new IntersectionObserver(items=>items.forEach(({target,isIntersecting})=>{if(isIntersecting){observe.unobserve(target);paint(target)}}),{rootMargin:'400px'})
function mount(el,html){el.querySelectorAll('canvas').forEach(c=>observe.unobserve(c));el.innerHTML=html;el.querySelectorAll('[data-paper]').forEach(c=>observe.observe(c))}
function pop(html,cls=''){
 delete modal.dataset.dialog;modal.className=cls;mount(modal,`<div class="popbar">${language()}${ib('close','close',t('Close','Tutup'))}</div>${html}`);if(!modal.open)modal.showModal();modal.scrollTop=0
}
function closePop(){delete modal.dataset.dialog;let wasOpen=modal.open;if(document.fullscreenElement)document.exitFullscreen?.();modal.close();viewer=null;comparePage=null;mount(modal,'');if(wasOpen&&['desk','print'].includes(screen)&&project)queueMicrotask(()=>{if(!modal.open&&['desk','print'].includes(screen))go(screen,true)})}
let timer
function notify(s){$('#notice').textContent=s;clearTimeout(timer);timer=setTimeout(()=>$('#notice').textContent='',4800)}
const prev=()=>t('Previous page','Halaman sebelumnya'),next=()=>t('Next page','Halaman berikutnya'),expand=()=>t('Enlarge','Perbesar'),two=()=>t('Two pages','Dua halaman'),one=()=>t('Single page','Satu halaman')
function heroBook(){
 let n=heroPage
 return `<div class="showcase ${spread?'pair':''}">${btn(paper(n,0,'sample',1000)+(spread&&n<51?paper(n+1,0,'sample',900):''),'enlarge','magazine','aria-label="'+expand()+'"')}</div><div class="controls">${ib('prev','flip:-1',prev())}<span>${pad(n+1)}${spread&&n<51?' – '+pad(n+2):''} &nbsp;/&nbsp; 52</span>${ib('next','flip:1',next())}<i></i>${ib('single','single',one(),!spread)}${ib('book','spread',two(),spread)}<i></i>${ib('open','enlarge',expand())}</div>`
}
function thumb(n,a=0,act='compare:'+n,k='sample',label=pages[n]?.title[lang]){
 return btn(paper(n,a,k)+'<strong>'+esc(label)+'</strong>',act,'thumb')
}

function demoHTML(){let f=pages[5].fields;return opt(f.map(r=>r[lang]),demoIndex,'demo','aria-label="'+t('Category','Kategori')+'"')+'<textarea id="answer" aria-label="'+t('Try your answer','Coba jawabanmu')+'">'+esc(demoTexts[demoIndex]??f[demoIndex][lang+2])+'</textarea>'+btn(t('Restore Clara’s answers','Pulihkan jawaban Clara'),'resetDemo','link')}

function compare(n){
 comparePage=n;let p=pages[n]
 pop(`<div class="split"><div>${paper(n,0,blank?'blank':'sample',1200)}</div><div><small>${tr(areas[p.area])}</small><h3>${p.title[lang]}</h3><p>${p.prompt[lang]}</p><div class="tabs">${btn(t('Clara’s example','Contoh Clara'),'blank:0',blank?'':'active')}${btn(t('Blank template','Template kosong'),'blank:1',blank?'active':'')}</div><p>${p.fields.map(x=>x[lang]).join(' · ')}</p><p>${t('Photo spaces','Ruang foto')} · ${p.photos.length}</p>${btn(t('Open page','Buka halaman'),'example:'+n,'outline')}${btn(primary(),'start','primary')}</div></div>`,'wide')
}
function view(n=0,mine=false,a=0,mode='sample',double=false){
 const order=mine?project.order:mode==='gallery'?[0,5,6,28]:mode==='demo'?[5]:pages.map(p=>p.n)
 viewer={mine,a,mode,order,i:Math.max(0,order.indexOf(n)),double,zoom:1}
 drawView()
}
function drawView(){
 let v=viewer,{i,a,mine,mode,order,double,zoom,grid,scroll}=v
 let k=mine?'mine':mode==='demo'?'demo':mode==='gallery'&&screen==='onboard'?'onboard':'sample'
 let names=order.map(n=>mine?personal(n).title:pages[n].title[lang])
 let indices=grid||scroll?order:order.slice(i,i+(double?2:1))
 let html=`<div class="viewerHeader"><div><small>${mine?esc(project.name):t('Completed example · Clara Wistheria','Contoh lengkap · Clara Wistheria')}</small><h3>${themes[mine?project.a:a][0]}</h3></div>${mine?btn(t('Edit page','Edit halaman'),'edit:'+order[i],'outline'):mode==='gallery'?btn(t('Choose this aesthetic','Pilih estetika ini'),'selectStyle:'+a,'primary'):screen==='onboard'?'':btn(primary(),'start','primary')}</div>
 <div class="row viewerTools">${opt(names,i,'jump','aria-label="'+t('Page','Halaman')+'"')}${opt([t('Chapters','Bab'),...chapters.map((c,j)=>mine?project.chapters[j]||c[project.l]:c[lang])],0,'chapter','aria-label="'+t('Chapter','Bab')+'"')}${ib('prev','turn:-1',prev())}<span>${i+1} / ${order.length}</span>${ib('next','turn:1',next())}${ib('single','vOne',one(),!grid&&!scroll&&!double)}${ib('book','vTwo',two(),double&&!grid&&!scroll)}${ib('grid','vGrid',t('Thumbnails','Miniatur'),grid)}${btn(t('Scroll','Gulir'),'vScroll',scroll?'active':'')}${ib('zoom','zoom',expand())}${btn(t('Fit','Pas'),'fit')}${ib('open','full',t('Full screen','Layar penuh'))}</div>
 <div class="reader ${grid?'gridReader':scroll?'scrollReader':double?'twoReader':''}" style="--zoom:${zoom}">${indices.map((n,j)=>grid?thumb(n,a,'thumb:'+j,k,names[j]):paper(n,a,k,zoom>1?1750:1040)).join('')}</div>`
 pop(html,'viewer')
 if(scroll)modal.querySelectorAll('canvas')[i]?.scrollIntoView({block:'nearest'})
}
function turn(dir){let v=viewer;v.i=(v.i+dir*(v.double?2:1)+2*v.order.length)%v.order.length;v.grid=false;drawView()}
function go(page,keep=false){
 if((page==='idea')!==(location.hash==='#idea'))history.pushState(null,'',page==='idea'?'#idea':location.pathname+location.search)
 closePop();screen=page;document.documentElement.lang=lang?'id':'en'
 let html=page==='home'?homeHTML():header()+('<section class="wrap section studio">'+(page==='onboard'?onboarding():page==='desk'?desk():page==='edit'||page==='reveal'?editor():page==='print'?printHTML():page==='finish'?finishHTML():page==='idea'?idea():legal(page))+'</section>')+footer()
 mount(app,html);if(!keep)window.scrollTo(0,0)
 if(page==='edit'||page==='reveal')live()
 if(page==='print')refreshPrint()
 statusSaved()
}
function setLanguage(l){
 lang=l;document.documentElement.lang=l?'id':'en';try{localStorage.setItem('lip.language',l)}catch{}
 let v=viewer,p=comparePage,dialogAction=modal.dataset.dialog
 go(screen,true)
 if(v){viewer=v;drawView()}else if(p!==null)compare(p);else if(dialogAction)dispatch(dialogAction)
}
function dispatch(action){
 let [key,value]=action.split(':'),i=+value
 switch(key){
 case 'lang':return setLanguage(i)
 case 'home':return go('home')
 case 'privacy':case 'guide':case 'terms':return go(key)
 case 'close':if(viewer?.mode==='gallery'){let a=viewer.a;viewer=null;return collectionDetail(a)}return closePop()
 case 'menu':return $('nav').classList.toggle('visible')
 case 'anchor':if(screen!=='home')go('home');$('nav').classList.remove('visible');return document.getElementById(value).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 case 'flip':case 'spread':case 'single':
   if(key==='flip')heroPage=(heroPage+i*(spread?2:1)+52)%52;else spread=key==='spread'
   return mount($('#heroBook'),heroBook())
 case 'example':return view(i)
 case 'enlarge':return view(heroPage,false,0,'sample',spread)
 case 'inside':activeChapter=activeChapter===i?-1:i;return mount($('#inside'),inside())
 case 'browse':return browse(i)
 case 'try':return tryIt()
 case 'formats':return showFormats()
 case 'idea':return go('idea')
 case 'collectionPage':case 'nextGroup':case 'prevGroup':
  if(key==='collectionPage')collectionPage=i;else group=(group+(key==='nextGroup'?1:2))%3
  return mount($('#gallery'),gallery(screen==='onboard'))
 case 'selectStyle':if(screen==='onboard'){draft.a=i;closePop();return advance(1)}return start(i)
 case 'peek':case 'pick':case 'collection':return collectionDetail(i)
 case 'compare':blank=false;return compare(i)
 case 'blank':blank=!!i;return compare(comparePage)
 case 'resetDemo':demoTexts={};mount($('#demoFields'),demoHTML());return paint($('.demoPage canvas'))
 case 'demoZoom':return view(5,false,0,'demo')

 case 'aPreview':return view(i,false,screen==='onboard'?draft.a:collection,'gallery')
 case 'turn':return turn(i)
 case 'vOne':case 'vTwo':case 'vScroll':case 'vGrid':Object.assign(viewer,{double:key==='vTwo',scroll:key==='vScroll',grid:key==='vGrid',zoom:1});return drawView()
 case 'thumb':viewer.grid=false;viewer.i=i;return drawView()
 case 'zoom':case 'fit':viewer.zoom=key==='fit'||viewer.zoom>=2?1:viewer.zoom+.5;viewer.grid=false;return drawView()
 case 'full':if(document.fullscreenElement)return document.exitFullscreen();if(modal.requestFullscreen)return modal.requestFullscreen().catch(()=>modal.classList.toggle('max'));return modal.classList.toggle('max')
 default:return studioAction(key,i,value)
 }
}
document.addEventListener('click',e=>{let b=e.target.closest('[data-act]');if(b)dispatch(b.dataset.act)})
document.addEventListener('change',e=>{
 let el=e.target,i=+el.value,k=el.dataset.change
 if(k==='jump'||k==='chapter'){
  let index=k==='jump'?i:viewer.order.findIndex(n=>i===0||chapters[i-1][4].includes(n))
  if(index<0){el.value=0;return notify(t('No pages from this chapter in this selection.','Tidak ada halaman dari bab ini.'))}
  viewer.i=index;viewer.grid=false;drawView()
 }else if(k==='demo'){demoIndex=i;mount($('#demoFields'),demoHTML())}
 else if(k)studioChange(k,i,el)
})
document.addEventListener('input',e=>{let el=e.target;if(el.id==='answer'){demoTexts[demoIndex]=el.value;paint($('.demoPage canvas'))}else studioInput(el)})
document.addEventListener('keydown',e=>{if(viewer&&e.target.tagName!=='SELECT'&&['ArrowLeft','ArrowRight'].includes(e.key))turn(e.key==='ArrowLeft'?-1:1);if(e.key==='Escape')$('nav')?.classList.remove('visible')})
modal.oncancel=()=>closePop()
let touch
document.addEventListener('touchstart',e=>{touch=e.touches[0].clientX},{passive:true})
document.addEventListener('touchend',e=>{let dx=touch-e.changedTouches[0].clientX;if(Math.abs(dx)<65)return;if(viewer&&viewer.zoom===1&&e.target.closest('.reader'))turn(Math.sign(dx));else if(e.target.closest('.magazine'))dispatch('flip:'+Math.sign(dx))},{passive:true})
async function init(){try{lang=Number(localStorage.getItem('lip.language'))===1?1:0}catch{}go(location.hash==='#idea'?'idea':'home');await loadProject();if(project&&screen==='home')go('home',true)}


window.addEventListener('popstate',()=>go(location.hash==='#idea'?'idea':'home'))
