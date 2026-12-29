let printPrefs=null,printIndex=0,printing=false,lastDownload,proofVersion=0
const paperSizes=['A4','A5','US Letter'],paperPoints=[[595.28,841.89],[419.53,595.28],[612,792]],devices=[[1440,3200],[2048,2732],[3840,2160]]
const isBoard=()=>[2,3].includes(printPrefs.format)
function exampleBoard(){return {a:0,l:lang,name:'Clara Wistheria',word:lang?'EKSPANSI':'EXPANSION',notes:pages[1].fields[1][lang+2],pics:sample(1).pics,layout:0}}
async function board(canvas,data,width=800,ratio=canvas.dataset.n==='3'?1440/3200:70/99){
 const {a,l,name,word,notes,pics,layout}=data
 let warnings=[],src=pics.map(source),imgs=await Promise.all(src.map(s=>s?loadPic(s[0]):null))
 await fontReady
 canvas.width=width;canvas.height=Math.round(width/ratio)
 const ctx=canvas.getContext('2d'),[, , ,red,pink,paper,ink,font]=themes[a],w=1000,h=w/ratio
 ctx.scale(width/w,width/w)
 const fill=(x,y,W,H,color)=>{ctx.fillStyle=color;ctx.fillRect(x,y,W,H)}
 fill(0,0,w,h,layout?red:paper)
 let col=layout?paper:red,land=ratio>1
 const line=(text,x,y,ww,size,f,color)=>{ctx.fillStyle=color;ctx.textBaseline='middle';ctx.textAlign='center';ctx.font=size+'px '+f;if(ctx.measureText(text).width>ww*3)warnings.push('text');ctx.fillText(text,x,y,ww)}
 line('2 0 2 7    /    '+name.toUpperCase(),500,h*.054,906,Math.min(29,h*.032),'DM',col)
 let N=Math.max(1,imgs.length),cols=land?Math.min(N<=3?N:4,N):Math.min(N,ratio<.6||N===4?2:3),rows=Math.ceil(N/cols)
 let start=layout ? .1 : .285,area=.54,ww=928/cols,hh=h*area/rows
 for(let j=0;j<N;j++){
  let img=imgs[j],x=36+ww*(j%cols),y=h*start+Math.floor(j/cols)*hh,pw=ww-8,ph=hh-8
  if(!img){fill(x,y,pw,ph,pink);line('2027',x+pw/2,y+ph/2,pw*.85,ph*.45,font,ink);continue}
  let [,m,k]=src[j],sw=img.width/m,sh=img.height/m,z=Math.max(pw/sw,ph/sh)*1.07,cw=pw/z,ch=ph/z
  if(m===1&&cw<pw*1.5)warnings.push('quality')
  if(a===6&&!project?.color)ctx.filter='grayscale(1)'
  ctx.drawImage(img,k%m*sw+(sw-cw)/2,Math.floor(k/m)*sh+(sh-ch)/2,cw,ch,x,y,pw,ph);ctx.filter='none'
 }
 line(word||'2027',500,h*(layout?.737:.182),900,Math.min(h*.14,164),font,col)
 let lines=[],str='',size=Math.min(38,h*.043)
 for(;size>=15;size--){
  lines=[];str='';ctx.font=size+'px DM'
  for(let tok of notes.split(/\s+/)){
   if(str&&ctx.measureText(str+' '+tok).width>880){lines.push(str);str=''}
   str+=(str?' ':'')+tok
  }
  if(str)lines.push(str)
  if(lines.length*size*1.25<h*.143)break
 }
 if(size<15)warnings.push('text')
 lines.slice(0,Math.max(1,Math.floor(h*.147/(size*1.23)))).forEach((s,j)=>line(s,500,h*.846+(j+.5)*size*1.23,884,size,'DM',col))
 return warnings
}
function newPrint(){
 let rows=[14,0,1,6,2,27].flatMap(n=>project.order.includes(n)?personal(n).rows:[]).filter(r=>r.text)
 return {format:0,size:0,land:0,duplex:0,bind:false,numbers:true,cover:true,selection:[...project.order],device:0,layout:0,ids:Object.keys(project.images).slice(0,6),word:project.pages[14].rows[0]?.text||project.pages[0].rows[0]?.text||'2027',notes:rows.filter(r=>r.text!==project.pages[14].rows[0]?.text).slice(0,2).map(r=>r.text).join(' · ')}
}
function outputOrder(){let f=printPrefs;return isBoard()?[0]:f.selection.filter(n=>n!==0||f.cover)}
function dimensions(){
 let f=printPrefs
 if(f.format===3)return devices[f.device]
 let [w,h]=paperPoints[f.size];return f.land?[h,w]:[w,h]
}
function outputSize(){return printPrefs.format===3?dimensions().join(' × '):paperSizes[printPrefs.size]}
function printHTML(){
 if(!printPrefs)printPrefs=newPrint()
 let f=printPrefs,images=Object.keys(project.images),order=outputOrder(),boardMode=isBoard()
 printIndex=Math.max(0,Math.min(printIndex,order.length-1))
 let select=(label,options,index,key)=>'<label>'+label+opt(options,index,key)+'</label>'
 let choices=project.order.filter(n=>n!==0)
 let selected=order.map((n,i)=>'<div class="orderItem"><span>'+pad(i+1)+' &nbsp; '+esc(personal(n).title)+(done(n)?'':' · '+t('Unfinished','Belum selesai'))+'</span><div class="row">'+btn(t('Earlier','Majukan'),'upPrint:'+n,'link')+btn(t('Later','Mundurkan'),'downPrint:'+n,'link')+btn(t('Edit','Edit'),'edit:'+n,'link')+'</div></div>').join('')
 return `<span class="eyebrow">${studioText()}</span><h2>${t('Something you can actually hold.','Sesuatu yang bisa kamu pegang.')}</h2>
 <div class="split printLayout"><div><div class="tabs">${formats.map((x,i)=>btn(tr(x),'format:'+i,f.format===i?'active':'')).join('')}</div>
 ${f.format===3?select(t('Device','Perangkat'),[t('Phone','Ponsel'),'Tablet','Desktop'],f.device,'device'):select(t('Paper size','Ukuran kertas'),paperSizes,f.size,'paperSize')+select(t('Orientation','Orientasi'),[t('Portrait','Potret'),t('Landscape','Lanskap')],f.land,'orientation')}
 ${boardMode?`<p>${t('Choose up to 12 photos from your library.','Pilih hingga 12 foto dari koleksimu.')}</p><div class="picSlots">${images.map(id=>btn('<img src="'+project.images[id].url+'" alt="'+esc(project.images[id].name)+'">','boardPhoto:'+id,f.ids.includes(id)?'selected':'')).join('')}</div>${btn(t('Photo library','Koleksi foto'),'photos','link')}
 ${select(t('Layout','Tata letak'),[t('Heading above','Judul di atas'),t('Heading below','Judul di bawah')],f.layout,'boardLayout')}
 <label>${t('Annual word','Kata tahun ini')}<input data-print="word" value="${esc(f.word)}"></label>
 <label>${t('Goals, statement or quotation','Target, pernyataan, atau kutipan')}<textarea data-print="notes">${esc(f.notes)}</textarea></label>
 <details><summary>${t('Use my writing','Pakai tulisanku')}</summary>${project.order.flatMap(n=>personal(n).rows.map((r,j)=>r.text?btn(esc(r.text),'addNote:'+n+'-'+j,'choice'):'')).join('')}</details>`:
 `<div class="row">${checkField(t('Include cover','Sertakan sampul'),'cover',f.cover)}${checkField(t('Page numbers','Nomor halaman'),'numbers',f.numbers)}${checkField(t('Binding margins','Margin jilid'),'bind',f.bind)}</div>
 ${select(t('Printing sides','Sisi cetak'),[t('Single-sided','Satu sisi'),t('Double-sided','Bolak-balik')],f.duplex,'duplex')}
 <p>${t('Set the same sides in your printer dialog. Binding margins alternate on double-sided pages.','Samakan pengaturan sisi di printer. Margin jilid bergantian untuk cetak bolak-balik.')}</p>
 ${f.format===5?chapters.map((c,i)=>{let ns=choices.filter(n=>(pages[n]?.chapter??project.pages[n].chapter)===i);return ns.length?checkField(project.chapters[i]||c[project.l],'includeChapter:'+i,ns.every(n=>order.includes(n))):''}).join(''):''}
 <details ${[1,4].includes(f.format)?'open':''}><summary>${t('Select pages','Pilih halaman')}</summary>${choices.map(n=>checkField(personal(n).title,'printPage:'+n,f.selection.includes(n))).join('')}</details>
 <details><summary>${t('Review page order','Periksa urutan halaman')} · ${order.length}</summary>${selected}</details>
 <p>${order.filter(n=>!done(n)).length} ${t('unfinished pages included. You can print them as worksheets.','halaman belum terisi. Kamu bisa mencetaknya sebagai lembar kerja.')}</p>`}
 ${btn(deskText(),'desk','link')}</div>
 <div class="previewCol"><strong>${esc(project.name)} · ${themes[project.a][0]}</strong><p>${tr(formats[f.format])} · ${outputSize()} · ${order.length} ${t('page(s)','halaman')}</p>
 ${order.length?`<canvas id="proof"></canvas>${boardMode?'':'<div class="row">'+ib('prev','proof:-1',prev())+opt(order.map((n,i)=>(i+1)+' · '+personal(n).title),printIndex,'proofAt')+ib('next','proof:1',next())+'</div>'}<div id="warnings"></div><div class="row download">${f.format!==3?btn(t('Download my Masterplan','Unduh Masterplan-ku')+' · PDF','export:0','primary'):''}${boardMode?btn(t('Download PNG','Unduh PNG'),'export:1','outline'):''}</div><div id="exportStatus" role="status"></div>`:t('Select a page to preview.','Pilih halaman untuk melihat pratinjau.')}</div></div>`
}
function printChange(k,n,i,el){
 let f=printPrefs
 if(!f)return
 switch(k){
 case 'proofAt':printIndex=i;return refreshPrint()
 case 'device':f.device=i;break
 case 'paperSize':f.size=i;break
 case 'duplex':f.duplex=i;break
 case 'orientation':f.land=i;break
 case 'boardLayout':f.layout=i;break
 case 'cover':case 'numbers':case 'bind':f[k]=el.checked;break
 case 'printPage':case 'includeChapter':{
 let ids=k==='printPage'?[n]:project.order.filter(x=>(pages[x]?.chapter??project.pages[x].chapter)===n)
 f.selection=f.selection.filter(x=>!ids.includes(x));if(el.checked)f.selection.push(...ids)
 f.selection.sort((a,b)=>project.order.indexOf(a)-project.order.indexOf(b));break}
 }
 refreshSettings()
}
function refreshSettings(){let flags=Array.from(document.querySelectorAll('.printLayout details')).map(x=>x.open);redraw();document.querySelectorAll('.printLayout details').forEach((x,i)=>x.open=flags[i]??x.open)}
function printInput(el){printPrefs[el.dataset.print]=el.value;refreshPrint()}
function printAction(k,i,v){
 let f=printPrefs
 switch(k){
 case 'print':printIndex=0;printPrefs=newPrint();return go('print')
 case 'format':f.format=i;printIndex=0;f.cover=true;f.selection=project.order.filter(n=>i===1?essentials.includes(n):i===4?n===current:i===5?(pages[n]?.chapter===0||n===0):true);if(i===4){f.cover=current===0;if(current!==0)f.selection.unshift(0)}return redraw()
 case 'proof':printIndex=(printIndex+i+outputOrder().length)%outputOrder().length;return refreshSettings()
 case 'upPrint':case 'downPrint':{let j=f.selection.indexOf(i);move(f.selection,j,j+(k==='upPrint'?-1:1));return refreshSettings()}
 case 'boardPhoto':if(f.ids.includes(v))f.ids=f.ids.filter(id=>id!==v);else if(f.ids.length<12)f.ids.push(v);else return notify(t('Choose up to 12 photos.','Pilih maksimal 12 foto.'));return refreshSettings()
 case 'addNote':{let [n,j]=v.split('-');f.notes=(f.notes+' '+project.pages[n].rows[j].text).trim();return refreshSettings()}
 case 'export':return exportFile(!!i)
 case 'acceptExport':closePop();return exportFile(!!i,true)
 case 'again':return download(lastDownload.blob,lastDownload.name)
 }
}
async function proof(canvas,i,width){
 let f=printPrefs,[w,h]=dimensions(),order=outputOrder(),n=order[i]
 if(isBoard())return board(canvas,{...f,a:project.a,name:project.name,pics:f.ids.map(id=>project.images[id]).filter(Boolean)},width,w/h)
 let data=personal(n),temp=document.createElement('canvas')
 let margin=f.bind?Math.round(width*.065):0,left=f.duplex&&i%2?0:margin
 let height=Math.round(width*h/w),pw=Math.min(width-margin,height*70/99),ph=pw*99/70
 let warns=await renderPaper(temp,data,Math.round(pw),f.numbers?i+(order[0]===0?0:1):false)
 canvas.width=width;canvas.height=height
 let ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,width,height)
 ctx.drawImage(temp,left+(width-margin-pw)/2,(height-ph)/2,pw,ph);temp.width=1
 return warns
}
async function refreshPrint(){
 let el=$('#proof'),run=++proofVersion;if(!el)return
 let temp=document.createElement('canvas'),w=await proof(temp,printIndex,940)
 if(run!==proofVersion||!el.isConnected)return
 el.width=temp.width;el.height=temp.height;el.getContext('2d').drawImage(temp,0,0)
 $('#warnings').textContent=warningText(w)
}
function blobOf(c,type='image/jpeg'){return new Promise((resolve,reject)=>c.toBlob(blob=>blob?resolve(blob):reject(Error('Canvas')),type,.945))}
// Build a PDF with one colour-managed-by-browser JPEG per sheet. Keep compressed blobs only.
function pdfFile(images,w,h,duplex){
 let chunks=[],size=0,offsets=[0]
 function write(x){if(typeof x==='string')x=new TextEncoder().encode(x);chunks.push(x);size+=x.size??x.length}
 function obj(n,body,stream){offsets[n]=size;write(n+' 0 obj\n'+body);if(stream){write('\nstream\n');write(stream);write('\nendstream')}write('\nendobj\n')}
 write('%PDF-1.7\n%âãÏÓ\n')
 obj(1,'<< /Type /Catalog /Pages 2 0 R /ViewerPreferences << /PrintScaling /None /Duplex /'+(duplex?(w>h?'DuplexFlipShortEdge':'DuplexFlipLongEdge'):'Simplex')+' >> >>')
 obj(2,'<< /Type /Pages /Count '+images.length+' /Kids ['+images.map((_,i)=>(3+3*i)+' 0 R').join(' ')+'] >>')
 images.forEach(({blob,width,height},i)=>{
  let j=3+3*i,stream='q '+w+' 0 0 '+h+' 0 0 cm /Image Do Q'
  obj(j,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+w+' '+h+'] /Resources << /XObject << /Image '+(j+1)+' 0 R >> >> /Contents '+(j+2)+' 0 R >>')
  obj(j+1,'<< /Type /XObject /Subtype /Image /Width '+width+' /Height '+height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+blob.size+' >>',blob)
  obj(j+2,'<< /Length '+stream.length+' >>',stream)
 })
 let xref=size
 write('xref\n0 '+offsets.length+'\n0000000000 65535 f \n')
 offsets.slice(1).forEach(x=>write(String(x).padStart(10,'0')+' 00000 n \n'))
 write('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n')
 return new Blob(chunks,{type:'application/pdf'})
}
async function exportFile(png,accepted=false){
 if(printing)return
 printing=true;app.inert=true
 let el=$('#exportStatus'),f=printPrefs,order=outputOrder(),[w,h]=dimensions(),images=[],problems=[],run=++proofVersion
 try{
 let canvas=document.createElement('canvas')
 for(let i=0;i<order.length;i++){
  el.textContent=t('Preparing page ','Menyiapkan halaman ')+(i+1)+' / '+order.length
  let issues=await proof(canvas,i,f.format===3?w:Math.round(w*300/72))
  if(issues.length)problems.push({i,issues})
  let blob=await blobOf(canvas,png?'image/png':'image/jpeg')
  images.push({blob,width:canvas.width,height:canvas.height});canvas.width=1;canvas.height=1
  await new Promise(r=>setTimeout(r,0))
 }
 if(problems.length&&!accepted){
  el.textContent=''
  pop('<h3>'+t('Review your pages','Periksa halamanmu')+'</h3>'+problems.map(({i,issues})=>'<p>'+esc(isBoard()?tr(formats[f.format]):personal(order[i]).title)+' · '+warningText(issues)+'</p>').join('')+btn(t('Return to preview','Kembali ke pratinjau'),'close','outline')+(problems.some(p=>p.issues.includes('text')||p.issues.includes('photo'))?'':btn(t('Download anyway','Tetap unduh'),'acceptExport:'+(+png),'primary')))
  return
 }
 let blob=png?images[0].blob:pdfFile(images,w,h,f.duplex),name='Life-in-Print-2027-'+tr(formats[f.format]).replaceAll(' ','-')+(png?'.png':'.pdf')
 lastDownload={blob,name};download(blob,name);go('finish')
 }catch(error){console.error(error);el.textContent=t('Export failed. Try a smaller selection or clear some space on your device.','Ekspor gagal. Kurangi halaman atau kosongkan penyimpanan perangkat.')}
 finally{app.inert=false;printing=false}
}
function finishHTML(){return '<div class="narrow first"><span class="eyebrow">'+esc(project.name)+' / '+themes[project.a][0]+'</span><h2>'+t('Your 2027 is in print.','2027-mu sudah siap dicetak.')+'</h2><p>'+t('You gave your ambitions a place to live. Keep this somewhere you can return to throughout the year.','Kamu sudah memberi tempat untuk ambisimu. Simpan agar kamu bisa membukanya lagi sepanjang tahun.')+'</p><p>'+esc(lastDownload.name)+'</p><div class="row">'+btn(t('Download again','Unduh lagi'),'again','primary')+btn(t('View printing guide','Panduan cetak'),'guide','outline')+btn(t('Return to my Masterplan','Kembali ke Masterplan'),'desk','outline')+btn(newText(),'start','link')+'</div></div>'}

