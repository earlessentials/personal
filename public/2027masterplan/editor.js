let database,saveTimer,saveState='saved',revision=0,current=0,chapterFilter=-1,slot=0,replacing=null,guided=false,activePhoto=0,mobilePreview=false,pendingStyle=0,photoFilter='',imported
const saveLabel=()=>saveState==='saved'?t('Saved in this browser','Tersimpan di browser ini'):saveState==='busy'?t('Saving…','Menyimpan…'):t('Not saved · download a backup','Belum tersimpan · unduh cadangan')
function statusSaved(){document.querySelectorAll('.saved').forEach(el=>el.textContent=saveLabel())}
async function loadProject(){
 try{
 database=await new Promise((resolve,reject)=>{let r=indexedDB.open('life-in-print-2027',1);r.onupgradeneeded=()=>r.result.createObjectStore('editions');r.onsuccess=()=>resolve(r.result);r.onerror=reject})
 let saved=await new Promise((resolve,reject)=>{let r=database.transaction('editions').objectStore('editions').get('current');r.onsuccess=()=>resolve(r.result);r.onerror=reject})
 if(saved)project=saved
 }catch{saveState='error'}
}
function save(now=false){
 clearTimeout(saveTimer);let v=++revision;saveState='busy';statusSaved()
 function finish(ok){if(v!==revision)return;saveState=ok?'saved':'error';statusSaved()}
 function flush(){
  try{let tx=database.transaction('editions','readwrite');tx.oncomplete=()=>finish(true);tx.onabort=tx.onerror=()=>finish(false);tx.objectStore('editions').put(project,'current')}
  catch{finish(false)}
 }
 if(now)flush();else saveTimer=setTimeout(flush,120)
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&project&&saveState==='busy')save(true)})
window.addEventListener('pagehide',()=>{if(project&&saveState==='busy')save(true)})
const backupLabel=()=>t('Back up my current Masterplan','Cadangkan Masterplan saat ini')
function download(blob,filename){
 let link=document.createElement('a');link.href=URL.createObjectURL(blob);link.download=filename;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),90000)
}
function backup(){download(new Blob([JSON.stringify({version:1,collection:themes[project.a][0],language:lang,edition:project})],{type:'application/json'}),'Life-in-Print-2027.backup.json')}
function confirmReplace(restore=false){
 pop(`<h2>${restore?t('Restore your edition?','Pulihkan edisimu?'):t('A fresh edition starts here.','Edisi baru dimulai di sini.')}</h2><p>${restore?t('Restoring replaces the project in this browser.','Pemulihan menggantikan proyek di browser ini.'):t('A new Masterplan starts with empty pages, a new collection and no imported photos. This replaces your current edition when you finish setup.','Masterplan baru dimulai dengan halaman kosong, koleksi baru, dan tanpa foto lama. Edisi saat ini akan diganti setelah pengaturan selesai.')}</p><p>${t('Save a backup first to keep working on this edition later.','Cadangkan dulu agar kamu bisa melanjutkan edisi ini nanti.')}</p>${btn(backupLabel(),'backup','outline')}${btn(restore?restoreText():newText(),restore?'applyRestore':'fresh','primary')}${btn(t('Keep editing','Lanjutkan mengedit'),'desk','link')}`)
 modal.dataset.dialog=restore?'restoreConfirm':'newConfirm'
}
$('#restore').onchange=async e=>{
 let file=e.target.files[0];e.target.value='';if(!file)return
 try{
 let raw=JSON.parse(await file.text()),p=raw.edition
 if(raw.version!==1||!Number.isInteger(p.a)||themes[p.a][0]!==raw.collection||![0,1].includes(p.l)||typeof p.name!=='string'||!Array.isArray(p.order)||p.order[0]!==0||!Array.isArray(p.chapters)||!Array.isArray(p.pages)||p.pages.length<52||!p.order.includes(p.last)||new Set(p.order).size!==p.order.length||!Object.keys(p.images).every(id=>/^\d+$/.test(id))||!p.order.every(n=>Number.isInteger(n)&&p.pages[n])||!p.pages.every((d,n)=>d.n===n&&typeof d.title==='string'&&typeof d.sub==='string'&&Number.isInteger(d.layout)&&d.layout>=0&&d.layout<=7&&[.85,1,1.15,1.3].includes(d.size)&&Array.isArray(d.rows)&&Array.isArray(d.pics)&&d.rows.every(r=>typeof r.text==='string')&&d.pics.every(x=>!x.url&&x.stock===undefined&&(!x.id||Object.hasOwn(p.images,x.id))))||!Object.values(p.images).every(x=>/^data:image\/(jpeg|png);base64,[a-zA-Z0-9+/=]+$/.test(x.url)))throw Error()
 imported=raw;if(project)confirmReplace(true);else applyRestore()
 }catch{notify(t('Choose a valid Life, In Print. backup JSON file.','Pilih berkas JSON cadangan Life, In Print. yang valid.'))}
}
function applyRestore(){project=imported.edition;lang=imported.language===1?1:0;try{localStorage.setItem('lip.language',lang)}catch{}current=0;chapterFilter=-1;guided=false;printPrefs=null;save(true);go('desk')}
function start(a=0){closePop();pendingStyle=a;if(project)return confirmReplace();fresh()}
function fresh(){group=Math.floor(pendingStyle/3);collectionPage=0;draft={step:0,name:'',l:lang,a:pendingStyle,selection:[0]};go('onboard')}
const back=()=>btn(t('Back','Kembali'),'back','link'),cont=(act='continue')=>btn(t('Continue','Lanjut'),act,'primary')
function onboarding(){
 let d=draft,s=d.step
 if(!s)return `<form class="narrow first" id="nameForm"><span class="eyebrow">${t('The 2027 Edition','Edisi 2027')}</span><h2>${t('Every publication needs a name on the cover.','Setiap publikasi perlu nama di sampulnya.')}</h2><label>${t('What should we call you?','Siapa nama yang ingin kamu tampilkan di cover masterplan-mu?')}<input id="name" autocomplete="given-name" maxlength="65" required value="${esc(d.name)}" placeholder="${t('Your name','Namamu')}"></label><p>${t('This is the name that will appear on your masterplan. You can change it whenever you like.','Nama ini akan muncul di Masterplan-mu. Kamu bisa mengubahnya kapan saja.')}</p><button class="primary">${t('Continue','Lanjut')}</button><div>${btn(restoreText(),'restore','link')}</div></form>`
 let label='<span class="eyebrow">'+esc(d.name)+' &nbsp; / &nbsp; 2027</span>'
 if(s===1)return `<div class="narrow first">${label}<h2>${t('Which language would you like your masterplan to use?','Bahasa apa yang ingin kamu pakai di Masterplan?')}</h2><div class="row">${btn('English','pub:0',d.l?'outline':'primary')}${btn('Bahasa Indonesia','pub:1',d.l?'primary':'outline')}</div><p>${t('You can change this separately from the website language.','Kamu bisa mengubahnya secara terpisah dari bahasa situs.')}</p>${back()}</div>`
 if(s===2||s===3)return `<div class="center">${label}<h2>${s===2?t('Which aesthetic feels like your 2027?','Estetika mana yang paling cocok untuk 2027-mu?'):t('Make it your signature.','Jadikan ciri khasmu.')}</h2><p>${s===2?t('Compare sample pages before choosing. Your own pages will start empty.','Bandingkan contoh sebelum memilih. Halamanmu nanti kosong.'):t('You’ve chosen ','Kamu memilih ')+themes[d.a][0]+t('. This collection is locked to every page and download. A different aesthetic requires a new Masterplan from scratch.','. Semua halaman dan unduhan akan memakai koleksi ini. Untuk estetika lain, mulai Masterplan baru dari awal.')}</p><div id="gallery">${gallery(true,s===3)}</div><div class="row">${s===3?btn(t('Confirm my aesthetic','Konfirmasi estetikaku'),'continue','primary')+btn(t('Explore other aesthetics','Lihat estetika lain'),'back','outline'):back()}</div></div>`
 if(s===4)return '<div class="narrow first">'+label+'<h2>'+t('How would you like to begin?','Kamu mau mulai dari mana?')+'</h2>'+['The Complete Masterplan · 52|Masterplan Lengkap · 52','The Essentials · 9|Halaman Inti · 9','Choose My Own Pages|Pilih Halaman Sendiri','Start With a Blank Publication|Mulai dengan Publikasi Kosong'].map((x,i)=>btn(tr(x),'begin:'+i,'choice')).join('')+'</div>'
 return label+'<h2>'+t('Choose your pages.','Pilih halamanmu.')+'</h2>'+selectionHTML(true)+'<div class="row">'+cont('create')+back()+'</div>'
}
document.addEventListener('submit',e=>{if(e.target.id==='nameForm'){e.preventDefault();if(!draft.name.trim())return $('#name').focus();draft.name=draft.name.trim();advance(1)}})
function advance(dir){draft.step+=dir;go('onboard')}
function emptyPage(n){
 let p=pages[n]
 return {n,title:'',sub:'',rows:p.fields.map((f,j)=>({ref:j,text:''})),pics:p.photos.map(()=>({})),layout:0,size:1,check:n===4||n===8||n>28&&n%2===1}
}
function createProject(order){
 project={name:draft.name,a:draft.a,l:draft.l,order:[...order],pages:pages.map(p=>emptyPage(p.n)),images:{},chapters:[],last:order[1]||0,color:false}
 current=0;activePhoto=0;mobilePreview=false;guided=false;chapterFilter=-1;printPrefs=null;lastDownload=null;photoFilter='';imageCache.clear();save(true);go('reveal')
}
function personal(n){
 let {l,a,name,images,color}=project,d=project.pages[n],p=pages[n],ch=p?.chapter??d.chapter
 return {...d,a,l,name,color,chapter:project.chapters[ch]||chapters[ch]?.[l]||themes[a][0],title:d.title||p?.title[l]||trPub(customTypes[d.type]),rows:d.rows.map(r=>({...r,label:r.label??p?.fields[r.ref]?.[l]??''})),pics:d.pics.map(x=>({...x,url:images[x.id]?.url}))}
}
const trPub=x=>x?.split('|')[project.l]||'',done=n=>{let d=project.pages[n];return !n||d.finished||d.rows.some(r=>r.text.trim()||r.future?.trim()||r.done)||d.pics.some(p=>p.id)}
function selectionHTML(on){
 let list=on?draft.selection:project.order
 return '<div class="tiles">'+pages.slice(1).map(p=>`<label>${paper(p.n,on?draft.a:project.a,on?'blank':'mine',325)}<br><input type="checkbox" data-change="${on?'selectPage':'includePage'}:${p.n}" ${list.includes(p.n)?'checked':''}>${p.title[on?draft.l:project.l]}</label>`).join('')+'</div>'
}
const editText=()=>t('Continue editing','Lanjutkan mengedit'),previewText=()=>t('Preview my Masterplan','Pratinjau Masterplan'),studioText=()=>t('Print Studio','Studio Cetak'),deskText=()=>t('My Masterplan','Masterplan-ku')
function desk(){
 let p=project,order=p.order,list=order.filter(n=>chapterFilter<0||(pages[n]?.chapter??p.pages[n].chapter)===chapterFilter),count=order.filter(done).length
 return `<div class="overview">${thumb(0,p.a,'edit:0','mine',t('Edit cover','Edit sampul'))}<div><span class="eyebrow">${themes[p.a][0]}</span><h2>${esc(p.name)}${t('’s 2027 Masterplan',' · Masterplan 2027')}</h2><p>${count} / ${order.length} ${t('pages personalized','halaman terisi')} &nbsp; · &nbsp; ${Object.keys(p.images).length} ${t('photos','foto')} &nbsp; · &nbsp; ${new Set(order.filter(n=>n>=28&&n<52&&done(n)).map(n=>Math.floor((n-28)/2))).size} / 12 ${t('months started','bulan dimulai')}</p><div class="row">${btn(editText(),'edit:'+p.last,'primary')}${btn(previewText(),'preview','outline')}${btn(studioText(),'print','outline')}</div><div class="row">${btn(t('Guided creation','Mulai terpandu'),'guided','link')}${btn(t('Photo library','Koleksi foto'),'photos','link')}${btn(t('Backup project','Cadangkan proyek'),'backup','link')}${btn(t('Clara’s example','Contoh Clara'),'example:0','link')}</div><p class="saved"></p></div></div>
 <p>${t('Saved projects live in this browser only. Clearing data or using private mode can erase them. Download a backup regularly.','Proyek tersimpan hanya di browser ini. Menghapus data atau memakai mode privat bisa menghilangkannya. Unduh cadangan berkala.')}</p>
 <div class="row">${btn(t('Manage pages','Atur halaman'),'manage','outline')}${btn(t('Add custom page','Tambah halaman sendiri'),'custom','outline')}${btn(t('Publication settings','Pengaturan publikasi'),'settings','outline')}${btn(newText(),'start','link')}</div><hr>
 <div class="tabs">${[t('All pages','Semua halaman'),...chapters.map((c,i)=>p.chapters[i]||c[p.l])].map((x,i)=>btn(esc(x)+' '+(i?'('+order.filter(n=>(pages[n]?.chapter??p.pages[n].chapter)===i-1&&done(n)).length+'/'+order.filter(n=>(pages[n]?.chapter??p.pages[n].chapter)===i-1).length+')':''),'deskFilter:'+(i-1),chapterFilter===i-1?'active':'')).join('')}</div>
 <div class="tiles">${list.map(n=>`<article>${thumb(n,p.a,'edit:'+n,'mine',personal(n).title)}<small>${done(n)?t('Personalized','Terisi'):t('Unfinished','Belum selesai')}</small>${n?'<div class="row">'+btn(t('Earlier','Majukan'),'earlier:'+n,'link')+btn(t('Later','Mundurkan'),'later:'+n,'link')+btn(t('Remove','Hapus'),'remove:'+n,'link')+'</div>':''}</article>`).join('')}</div>${list.length?'':btn(t('Add pages','Tambah halaman'),'manage','primary')}`
}
function settings(){
 pop('<h3>'+t('Publication settings','Pengaturan publikasi')+'</h3><label>'+t('Publication language','Bahasa publikasi')+opt(['English','Bahasa Indonesia'],project.l,'language')+'</label>'+chapters.map((c,i)=>field(t('Chapter ','Bab ')+(i+1),'chapter:'+i,project.chapters[i],c[project.l])).join('')+(project.a===6?checkField(t('Keep original photo colours','Pertahankan warna foto asli'),'color',project.color):'')+btn(t('Done','Selesai'),'desk','primary'))
 modal.dataset.dialog='settings'
}
function manage(){
 pop('<h3>'+t('Include or restore pages','Sertakan atau pulihkan halaman')+'</h3><p>'+t('Removing a page keeps your edits. Select it again to restore it.','Perubahan tetap tersimpan saat halaman dikeluarkan. Pilih lagi untuk memulihkannya.')+'</p>'+btn(t('Done','Selesai'),'desk','primary')+selectionHTML(false)+project.pages.slice(52).map(d=>checkField(personal(d.n).title,'includePage:'+d.n,project.order.includes(d.n))).join('')+btn(t('Done','Selesai'),'desk','primary'),'wide')
 modal.dataset.dialog='manage'
}
const field=(title,k,v='',placeholder='',extra='')=>`<label>${esc(title)}<input data-field="${k}" value="${esc(v)}" placeholder="${esc(placeholder)}" ${extra}></label>`
const checkField=(label,k,value)=>`<label><input type="checkbox" data-change="${k}" ${value?'checked':''}>${esc(label)}</label>`
const layouts=['Signature|Khas','Two columns|Dua kolom','Photo strip|Deretan foto','Left column|Kolom kiri','Right column|Kolom kanan','Photo footer|Foto di bawah','Full photograph|Foto penuh','Moodboard|Papan inspirasi','Planning table|Tabel rencana']
function fieldHTML(d,r,j){
 let src=pages[current]?.fields[project.pages[current].rows[j].ref],ex=src?.[d.l+2]
 return `<div class="block">${current?field(current===9?(d.l?'Aspek hidup':'Life area'):current===12||current===4?(d.l?'Kategori':'Category'):t('Heading','Judul bagian'),'label:'+j,r.label):''}<label>${current===9?(d.l?'Posisiku sekarang':'Where I am now'):current===12?(d.l?'Materi dan praktik':'Subjects & practice'):current===4?(d.l?'Kegiatan':'Activities'):esc(r.label)||t('Writing','Tulisan')}<textarea data-field="text:${j}" placeholder="${esc(ex?(d.l?'Contoh · ':'Example · ')+ex:'')}">${esc(r.text)}</textarea></label>
 ${current===9?'<label>'+(d.l?'Yang kutuju':'Where I want to be')+'<textarea data-field="future:'+j+'" placeholder="'+esc(src?(d.l?'Contoh · ':'Example · ')+src[d.l+4]:'')+'">'+esc(r.future)+'</textarea></label>':''}
 ${d.check?checkField(t('Completed','Selesai'),'done:'+j,r.done)+field(t('Target date or month','Tanggal atau bulan target'),'date:'+j,r.date):''}
 ${current===6?btn(t('Goal details','Detail target'),'goal:'+j,'link'):''}
 ${current?'<div class="row">'+btn(t('Copy to page','Salin ke halaman'),'copy:'+j,'link')+btn(t('Move earlier','Majukan'),'raise:'+j,'link')+btn(t('Remove block','Hapus bagian'),'delRow:'+j,'link')+'</div>':''}</div>`
}
function editor(){
 let d=personal(current),p=project.pages[current],reveal=screen==='reveal',n=current
 let list=n?layouts:['Signature|Khas','Framed|Bingkai','Full bleed|Foto penuh','Vertical|Vertikal']
 return `<div class="row between"><span class="eyebrow">${themes[d.a][0]} &nbsp; / &nbsp; ${d.l?'ID':'EN'}</span><span class="saved"></span></div>
 <h2>${reveal?t('Your name looks good in print.','Namamu cocok di sampul.'):esc(d.title)}</h2>
 <div class="mobileSwitch tabs">${btn(t('Edit','Edit'),'showEdit',mobilePreview?'':'active')}${btn(t('Preview','Pratinjau'),'showPreview',mobilePreview?'active':'')}</div>
 <div class="split editLayout ${mobilePreview?'previewing':''}"><div class="leftEditor">
 ${reveal?'':'<div class="row">'+btn(deskText(),'desk','link')+btn(previewText(),'preview','link')+btn(studioText(),'print','link')+'</div>'}
 ${n?'<p>'+esc(pages[n]?.prompt[d.l]||'')+'</p>':field(t('Your name','Namamu'),'fullname',d.name,'','maxlength="65"')}
 ${field(t('Page title','Judul halaman'),'title',p.title,d.title,'maxlength="120"')}${field(t('Subtitle','Subjudul'),'sub',d.sub,'','maxlength="140"')}
 <label>${t('Layout','Tata letak')}${opt(list.map(tr),p.table?8:d.layout,'layout')}</label>
 ${n?'<label>'+t('Text size','Ukuran tulisan')+opt(['85%','100%','115%','130%'],[.85,1,1.15,1.3].indexOf(p.size),'size')+'</label>':''}
 ${!n?fieldHTML(d,d.rows[0],0):''}
 <details ${!n?'open':''}><summary>${t('Photographs','Foto')} · ${p.pics.filter(x=>x.id).length} / ${p.pics.length}</summary><div id="photoEditor">${photoHTML()}</div></details>
 ${n?`<details open><summary>${t('Writing','Tulisan')} · ${d.rows.length}</summary>${d.rows.map((r,i)=>fieldHTML(d,r,i)).join('')}<div class="row">${btn(t('Add section','Tambah bagian'),'addRow','outline')}${btn(t('Add continuation','Tambah lanjutan'),'continuation','outline')}${n===5&&d.rows.length>4?btn(t('Split into two pages','Pisah dua halaman'),'splitDream','outline'):''}</div></details>${checkField(t('Mark page complete','Tandai selesai'),'finished',p.finished)}`:''}
 <div class="row bottomTools">${reveal?btn(t('Start my Masterplan','Mulai Masterplan-ku'),'desk','primary'):btn(t('Save and return','Simpan dan kembali'),'desk','outline')+btn(guided?t('Next guided page','Lanjut panduan'):next(),'nextEdit','primary')}</div></div>
 <div class="previewCol">${paper(n,d.a,'mine',1050,'id="live"')}<div class="row">${ib('open','preview',expand())}${btn(t('Zoom & full screen','Perbesar dan layar penuh'),'preview','link')}${reveal?btn(t('Start my Masterplan','Mulai Masterplan-ku'),'desk','primary'):''}</div><div id="warnings" role="status"></div></div></div>`
}
function warningText(w){
 return [w.includes('layout')?t('Only the first photo appears in this layout.','Hanya foto pertama yang tampil di tata letak ini.'):'',w.includes('text')?t('Text may not fit. Shorten it, change layout or move writing to a continuation page.','Teks terlalu panjang. Ringkas, ubah tata letak, atau pindahkan ke halaman lanjutan.'):'',w.includes('quality')?t('Photo resolution may be low in print. Use a larger file or reduce zoom.','Resolusi foto mungkin rendah. Gunakan berkas lebih besar atau kurangi zoom.'):'',w.includes('photo')?t('A photo could not be read. Replace it.','Foto tidak terbaca. Ganti fotonya.'):''].filter(Boolean).join(' ')
}
async function live(){let c=$('#live');if(!c)return;let w=await paint(c);if(c.isConnected)$('#warnings').textContent=warningText(w)}
function edit(n){current=n;activePhoto=0;mobilePreview=false;project.last=n;save();go('edit')}
function redraw(keep=true){go(screen,keep)}
function newPage(type,title,chapter,position){
 let n=project.pages.length,layout=[1,6,7,1,1,1,1,1,1,1,7,2][type],count=[0,1,4,0,0,0,0,0,0,0,8,2][type]
 let d={n,title,chapter,type,sub:'',rows:Array.from({length:[1,0,1,1,3,6,3,1,3,1,2,6][type]},()=>({label:'',text:''})),layout,size:1,pics:Array.from({length:count},()=>({})),check:[5,11].includes(type)}
 project.pages.push(d);project.order.splice(position,0,n);return d
}
function custom(){
 pop('<h3>'+t('Add a custom page','Tambah halaman sendiri')+'</h3><label>'+t('Template','Template')+opt(customTypes.map(tr),0,'','id="type"')+'</label>'+field(t('Title','Judul'),'customTitle','','','id="customTitle" maxlength="90"')+'<label>'+t('Chapter','Bab')+opt(chapters.map((c,i)=>project.chapters[i]||c[project.l]),Math.max(0,chapterFilter),'','id="customChapter"')+'</label><label>'+t('Insert after','Sisipkan setelah')+opt(project.order.map(n=>personal(n).title),project.order.length-1,'','id="position"')+'</label>'+btn(t('Add page','Tambah halaman'),'addCustom','primary'))
 modal.dataset.dialog='custom'
}

function photoHTML(){
 let d=project.pages[current],pics=d.pics,i=Math.min(activePhoto,Math.max(0,pics.length-1)),p=pics[i]
 let range=(label,key,min,max,step,value)=>'<label>'+label+'<input type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+value+'" data-field="'+key+':'+i+'"></label>'
 return `<div class="row">${btn(t('Upload photos','Unggah foto'),'upload:'+i,'outline')}${btn(t('Photo library','Koleksi foto'),'photos:'+i,'link')}${current&&pics.length<12?btn(t('Add photo space','Tambah ruang foto'),'slot','link'):''}</div><p>JPG · JPEG · PNG · HEIC</p><div class="picSlots">${pics.map((p,j)=>btn(p.id?'<img alt="" src="'+project.images[p.id]?.url+'">':pad(j+1),'photoSlot:'+j,i===j?'selected':'','aria-label="'+t('Photo ','Foto ')+(j+1)+'"')).join('')}</div>
 ${p?.id?range(t('Crop · zoom','Potong · zoom'),'zoom',1,4,.05,p.zoom||1)+range(t('Horizontal position','Posisi horizontal'),'x',0,100,1,p.x??50)+range(t('Vertical position','Posisi vertikal'),'y',0,100,1,p.y??50)+(current?field(t('Caption','Keterangan'),'caption:'+i,p.caption,'','maxlength="100"'):'')+'<div class="row">'+(pics.length>1?btn(t('Move photo','Pindahkan foto'),'movePhoto:'+i,'link'):'')+btn(t('Remove from page','Lepas dari halaman'),'clearPhoto:'+i,'link')+'</div>':''}`
}
function updatePhoto(){if($('#photoEditor')){$('select[data-change=layout]').value=project.pages[current].table?8:project.pages[current].layout;mount($('#photoEditor'),photoHTML());live()}}
function photos(i){
 slot=i;let labels=[t('All','Semua'),...areas.map(tr)]
 pop(`<h3>${t('Photo library','Koleksi foto')}</h3><div class="row">${btn(t('Upload photos','Unggah foto'),'uploadLib','primary')}${opt(labels,+photoFilter,'photoFilter')}</div><p>${t('Photos stay in this project. Add a name and a category to find them again.','Foto hanya ada di proyek ini. Beri nama dan kategori agar mudah ditemukan.')}</p><div class="tiles">${Object.entries(project.images).filter(([id,x])=>!+photoFilter||x.category==photoFilter).map(([id,x])=>`<article><img class="libraryImg" src="${x.url}" alt="">${field(t('Name','Nama'),'imageName:'+id,x.name)}${opt([t('Unsorted','Tanpa kategori'),...areas.map(tr)],x.category,'category:'+id)}<div class="row">${Number.isInteger(i)?btn(t('Use photo','Gunakan'),'use:'+id,'smallBtn'):''}${btn(t('Replace','Ganti'),'replace:'+id,'link')}${project.pages.some(d=>d.pics.some(p=>p.id===id))?'':btn(t('Delete','Hapus'),'deletePhoto:'+id,'link')}</div></article>`).join('')}</div>`,'wide')
 modal.dataset.dialog='photos:'+(i??'')
}
function upload(i,id=null){slot=i;replacing=id;$('#upload').multiple=!id;$('#upload').click()}
async function decode(file){
 if(!/\.(jpe?g|png|heic)$/i.test(file.name)&&!/^image\/(jpeg|png|heic)$/.test(file.type))throw Error()
 let bitmap
 try{bitmap=await createImageBitmap(file)}catch{
 if(!window.HeicTo)await new Promise((resolve,reject)=>{let s=document.createElement('script');s.src='lib/heic-to.js';s.onload=resolve;s.onerror=reject;document.head.append(s)})
 bitmap=await createImageBitmap(await HeicTo({blob:file,type:'image/jpeg',quality:.98}))
 }
 let scale=Math.min(1,3200/Math.max(bitmap.width,bitmap.height)),c=document.createElement('canvas')
 c.width=bitmap.width*scale;c.height=bitmap.height*scale
 let ctx=c.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(bitmap,0,0,c.width,c.height);bitmap.close()
 return c.toDataURL('image/jpeg',.94)
}
function addPic(i,id){
 let d=project.pages[current]
 if(!d.pics.length)d.pics.push({})
 if(i>=d.pics.length||i<0)return
 d.pics[i]={id};activePhoto=i
 if(current&&d.layout===1){d.layout=2;d.table=false}
 if(current&&!d.layout&&!pages[current]?.photos.length)d.layout=2
}
$('#upload').onchange=async e=>{
 let files=Array.from(e.target.files),index=slot,lib=modal.open,p=project,n=current,errors=0
 e.target.value='';if(!files.length)return
 let oldSlot=lib&&modal.dataset.dialog?.startsWith('photos:')?modal.dataset.dialog.split(':')[1]:null
 let state=document.createElement('p');state.className='loading';(lib?modal:app).prepend(state)
 for(let [j,file] of files.entries()){
  state.textContent=t('Processing ','Memproses ')+(j+1)+' / '+files.length
  try{
   let url=await decode(file);if(project!==p)break
   let id=replacing||String(Date.now())+j
   p.images[id]={url,name:file.name,category:p.images[id]?.category||0}
   if(Number.isInteger(index)&&n===current)addPic(index+j,id)
   save()
  }catch{errors++}
 }
 state.remove();replacing=null
 if(p!==project)return
 if(lib)photos(oldSlot?+oldSlot:undefined)
 updatePhoto()
 if(errors){let msg=t('Unable to open ','Gagal membuka ')+errors+t(' image(s). Try an undamaged JPG, PNG or HEIC.',' foto. Coba berkas JPG, PNG, atau HEIC yang utuh.');if(modal.open){let x=document.createElement('p');x.textContent=msg;modal.prepend(x)}else notify(msg)}
 else if(!lib)notify(t('Added to your photo library.','Ditambahkan ke koleksi foto.'))
}
function studioInput(el){
 if(el.id==='name'){draft.name=el.value;return}
 if(el.dataset.print)return printInput(el)
 if(!project||!el.dataset.field)return
 let [k,v]=el.dataset.field.split(':'),i=+v,d=project.pages[current],val=el.value
 switch(k){
 case 'chapter':project.chapters[i]=val;break
 case 'fullname':project.name=val;break
 case 'title':case 'sub':d[k]=val;break
 case 'future':case 'text':case 'date':case 'label':d.rows[i][k]=val;break
 case 'zoom':case 'x':case 'y':case 'caption':d.pics[i][k]=k==='caption'?val:+val;break
 case 'imageName':project.images[v].name=val;break
 default:return
 }
 save();live()
}
function studioChange(key,i,el){
 let [k,v]=key.split(':'),j=+v,d=project?.pages[current]
 switch(k){
 case 'selectPage':case 'includePage':{
 let list=k==='selectPage'?draft.selection:project.order
 if(el.checked){list.push(j);if(k==='selectPage')list.sort((a,b)=>a-b)}
 else list.splice(list.indexOf(j),1)
 if(k==='selectPage')return
 if(!list.includes(project.last))project.last=list[1]||0
 printPrefs=null;break}
 case 'layout':if(i===1&&current&&d.pics.some(pic=>pic.id))notify(t('This text layout keeps your photos in the editor.','Foto tetap ada di editor pada tata letak teks.'));d.table=i===8;d.layout=d.table?1:i;if([2,3,4,5,6,7].includes(i)&&!d.pics.length)d.pics.push({});updatePhoto();break
 case 'size':d.size=[.85,1,1.15,1.3][i];break
 case 'done':d.rows[j].done=el.checked;break
 case 'finished':d.finished=el.checked;break
 case 'color':project.color=el.checked;break
 case 'language':project.l=i;save(true);settings();return
 case 'category':project.images[v].category=i;break
 case 'photoFilter':photoFilter=i;return photos(slot)
 default:return printChange(k,j,i,el)
 }
 save();live()
}
function addBlock(d,r){
 d.rows.push(r)
 if(d.n===5&&d.rows.length>8||[14,20,27].includes(d.n)&&d.rows.length>pages[d.n].fields.length){d.layout=d.pics.length?2:1}
}
function move(list,i,j){if(j>=0&&j<list.length)list.splice(j,0,list.splice(i,1)[0])}
function studioAction(k,i,v){
 let p=project,d=p?.pages[current],list=p?.order
 switch(k){
 case 'start':return start()
 case 'prefer':return start(collection)
 case 'fresh':return fresh()
 case 'newConfirm':return confirmReplace()
 case 'restoreConfirm':return confirmReplace(true)
 case 'continue':return advance(1)
 case 'back':return advance(-1)
 case 'pub':draft.l=i;return advance(1)
 
 case 'confirm':return advance(1)
 case 'begin':if(i===2)return advance(1);return createProject(i===0?pages.map(p=>p.n):i===1?essentials:[0])
 case 'create':return createProject(draft.selection)
 case 'restore':return $('#restore').click()
 case 'applyRestore':return applyRestore()
 case 'backup':return backup()
 case 'desk':if(saveState==='busy')save(true);guided=false;chapterFilter=-1;return go('desk')
 case 'deskFilter':chapterFilter=i;return redraw()
 case 'settings':return settings()
 case 'manage':return manage()
 case 'edit':guided=false;return edit(i)
 case 'preview':return view(screen==='desk'?0:current,true)
 case 'guided':guided=true;return edit(guide.find(n=>list.includes(n)&&!done(n))??list.find(n=>!done(n))??list[1]??0)
 case 'nextEdit':{
  let seq=guided?[...guide,...list.filter(n=>!guide.includes(n))].filter(n=>list.includes(n)&&n):list
  let next=seq[seq.indexOf(current)+1]
  if(next===undefined)return go('desk')
  return edit(next)}
 case 'earlier':case 'later':case 'remove':{
  let idx=list.indexOf(i)
  if(k==='remove'){list.splice(idx,1);if(p.last===i)p.last=list[1]||0}
  else if(k==='earlier'&&idx>1)move(list,idx,idx-1)
  else if(k==='later')move(list,idx,idx+1)
  printPrefs=null;break}
 case 'custom':return custom()
 case 'addCustom':return edit(newPage(+$('#type').value,$('#customTitle').value,+$('#customChapter').value,+$('#position').value+1).n)
 case 'showPreview':case 'showEdit':mobilePreview=k==='showPreview';return redraw()
 case 'slot':d.pics.push({});activePhoto=d.pics.length-1;d.layout=2;d.table=false;save();$('select[data-change=layout]').value=2;return updatePhoto()
 case 'upload':return upload(i)
 case 'uploadLib':return upload(undefined)
 case 'photos':return photos(v===''?undefined:i)
 case 'photoSlot':activePhoto=i;return updatePhoto()
 case 'replace':return upload(undefined,v)
 case 'deletePhoto':if(printPrefs)printPrefs.ids=printPrefs.ids.filter(x=>x!==v);delete p.images[v];save();return photos(slot)
 case 'use':addPic(slot,v);closePop();save();return updatePhoto()
 case 'clearPhoto':d.pics[i]={};save();return updatePhoto()
 case 'movePhoto':activePhoto=(i+1)%d.pics.length;move(d.pics,i,activePhoto);save();return updatePhoto()
 case 'addRow':addBlock(d,{text:'',label:''});break
 case 'delRow':d.rows.splice(i,1);if([14,20,27].includes(current))d.layout=1;break
 case 'raise':move(d.rows,i,i-1);break
 case 'copy':
   pop('<h3>'+t('Copy to another page','Salin ke halaman lain')+'</h3><p>'+esc(d.rows[i].text)+'</p>'+opt(pages.map(x=>x.title[p.l]).concat(p.pages.slice(52).map(x=>personal(x.n).title)),current===14?0:11,'','id="target"')+'<p>'+t('Missing pages will be added. On the cover, this replaces the annual word.','Halaman yang belum ada akan ditambahkan. Di sampul, teks menggantikan kata tahun ini.')+'</p>'+btn(t('Copy text','Salin teks'),'doCopy:'+i,'primary'));return
 case 'doCopy':{
   let n=+$('#target').value,r=personal(current).rows[i]
   if(!list.includes(n))list.push(n)
   if(n===0)p.pages[0].rows[0].text=r.text
   else addBlock(p.pages[n],{label:r.label,text:[r.text,r.future].filter(Boolean).join(' · ')})
   return edit(n)}
 case 'goal':{
   let keys=p.l?['Kategori','Alasan','Hasil','Titik awal','Tenggat','Langkah pertama','Progres']:['Category','Why it matters','Outcome','Starting point','Target date','First action','Progress']
   pop('<h3>'+esc(personal(current).rows[i].label)+'</h3><textarea id="goalText">'+esc(d.rows[i].text)+'</textarea>'+keys.map((s,j)=>field(s,'goalField','',s,'class="goalField"')).join('')+btn(t('Append details','Tambahkan detail'),'appendGoal:'+i,'primary'));return}
 case 'appendGoal':d.rows[i].text=[$('#goalText').value,...Array.from(modal.querySelectorAll('.goalField')).filter(x=>x.value).map(el=>el.placeholder+' · '+el.value)].join('\n');break
 case 'continuation':case 'splitDream':{
   let data=personal(current),page=newPage(0,data.title+' II',pages[current]?.chapter??d.chapter,list.indexOf(current)+1)
   if(k==='splitDream'){page.layout=3;page.pics=d.pics.splice(4);page.rows=data.rows.slice(4).map(({label,text})=>({label,text}));d.rows=d.rows.slice(0,4);d.layout=3}
   else if(d.rows.length>1){
    let cut=Math.ceil(d.rows.length/2);page.rows=data.rows.slice(cut).map(({label,text,date,done,future})=>({label,text:[text,future].filter(Boolean).join(' · '),date,done}));page.check=d.check;d.rows.splice(cut);d.layout=d.pics.length?2:1
   }else if(d.rows[0]?.text){let str=d.rows[0].text,cut=Math.ceil(str.length/2);page.rows[0].text=str.slice(cut);d.rows[0].text=str.slice(0,cut)}
   return edit(page.n)}
 default:return printAction(k,i,v)
 }
 save();redraw()
}

