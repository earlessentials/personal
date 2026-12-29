const fontReady=Promise.all(['DM','Pinyon','Bodoni','Anton','Caveat','Cormorant'].map(f=>document.fonts.load('32px '+f))).catch(()=>{})
const pad=n=>String(n).padStart(2,'0'), imageCache=new Map()
function loadPic(url){
 if(!imageCache.has(url)){
  const img=new Image()
  img.src=url
  imageCache.set(url,img.decode().then(()=>img).catch(()=>null))
  if(imageCache.size>18)imageCache.delete(imageCache.keys().next().value)
 }
 return imageCache.get(url)
}
function sample(n,a=0,l=lang,blank=false){
 const p=pages[n]
 return {n,a,l,name:blank?'':"Clara Wistheria",title:p.title[l],chapter:chapters[p.chapter]?.[l],sub:'',rows:p.fields.map(([x,y,u,v,goal,target])=>({label:l?y:x,future:blank?'':l?target:goal,text:blank?'':l?v:u})),pics:p.photos.map(i=>blank?{}:{stock:n?i:-a-1}),sample:true}
}
function source(pic){
 let k=pic.stock
 if(k===undefined)return pic.url?[pic.url,1,0]:null
 return k===-1?['photos/1.jpg',1,0]:k<0?['photos/'+(2+Math.floor((-k-2)/4))+'.jpg',2,(-k-2)%4]:['photos/'+(4+Math.floor(k/16))+'.jpg',4,k%16]
}
async function renderPaper(canvas,d,width=800,number=d.n){
 let job=canvas.job=Symbol(), {n,a,l,name,title,sub,rows,pics,layout=0}=d
 let sources=pics.map(source),imgs=await Promise.all(sources.map(s=>s?loadPic(s[0]):null))
 await fontReady
 if(canvas.job!==job)return []
 let warnings=[]
 let [theme,,,red,pink,paper,ink,head,script]=themes[a], dark=[14,20,27].includes(n)||n>=28&&!(n%2)&&n<52&&n%6===0, tone=dark?red:([0,3,7].includes(a)&&n%3===1?pink:paper),fg=dark?paper:ink,accent=dark?paper:red
 canvas.width=width;canvas.height=Math.round(width*99/70)
 let c=canvas.getContext('2d')
 c.scale(width/700,width/700)
 const box=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)}
 function line(t,x,y,w,size,f='DM',color=fg,align='left',weight=400){
  if(!t)return
  c.fillStyle=color;c.textAlign=align;c.textBaseline='middle';c.font=weight+' '+size+'px '+f
  if(c.measureText(t).width>w*size/12)warnings.push('text')
  c.fillText(t,x,y,w)
 }
 function picture(i,x,y,w,h,angle=0){
  let p=pics[i]||{},img=imgs[i],ox=x,oy=y
  c.save();c.translate(x+w/2,y+h/2);c.rotate((angle+(a===7?(i%2?2:-2):a===3?(i%2?-3:3):0))*Math.PI/180);x=-w/2;y=-h/2
  if([2,6,7,8].includes(a))box(x-5,y-5,w+10,h+(a===7?20:10),a===8?'#85765f':'#fff')
  c.beginPath()
  if(a===4&&h>w&&i%2===0)c.roundRect(x,y,w,h,[w/2,w/2,0,0])
  else c.rect(x,y,w,h)
  c.clip()
  if(img){
   let [,m,k]=sources[i],sw=img.width/m,sh=img.height/m,b=m>1?Math.min(sw,sh)*.025:0,s=Math.max(w/(sw-b*2),h/(sh-b*2))*(p.zoom||1),cw=w/s,ch=h/s
   if(!d.sample&&(cw<w*2||ch<h*2))warnings.push('quality')
   if(a===6&&!d.color)c.filter='grayscale(1)'
   if(a===5)c.filter='contrast(1.16) saturate(.8)'
   if(a===4)c.filter='sepia(.16) saturate(.8)'
   c.drawImage(img,k%m*sw+b+(sw-2*b-cw)*(p.x??50)/100,Math.floor(k/m)*sh+b+(sh-2*b-ch)*(p.y??50)/100,cw,ch,x,y,w,h)
   c.filter='none'
  }else{
   if(sources[i])warnings.push('photo')
   box(x,y,w,h,tone===pink?paper:pink)
   if(n!==0){c.globalAlpha=.55;line(p.caption?'':pad(i+1),0,0,w-10,19,script,ink,'center');c.globalAlpha=1}
  }
  if(p.caption){box(x,y+h-29,w,29,'#161111bb');line(p.caption,0,y+h-14,w-15,15,'DM','white','center')}
  c.restore()
  if(a===7&&w<600&&h>110){c.save();c.translate(ox+w/2,oy);c.rotate(-.07);box(-31,-8,62,17,'#c8b5dbbb');c.restore()}
 }
 function grid(x,y,w,h,count,cols,from=0,gap=9){
  let hh=(h-gap*(Math.ceil(count/cols)-1))/Math.ceil(count/cols),ww=(w-gap*(cols-1))/cols
  for(let i=0;i<count;i++)picture(i+from,x+(i%cols)*(ww+gap),y+Math.floor(i/cols)*(hh+gap),ww,hh)
 }
 function paragraph(t,x,y,w,h,size=21,color=fg,f='DM'){
  if(!t||!w)return
  let lines=[],s=Math.round(size*(d.size||1))
  for(;s>=12;s--){
   c.font=s+'px '+f; lines=[]
   for(let p of t.split('\n')){
    let str=''
    for(let token of p.split(/\s+/)){
     if(str&&c.measureText(str+' '+token).width>w){lines.push(str);str=''}
     while(c.measureText(token).width>w&&token.length>1){
      let j=1;while(j<token.length&&c.measureText(token.slice(0,j+1)).width<w)j++
      lines.push(token.slice(0,j));token=token.slice(j)
     }
     str+=(str?' ':'')+token
    }
    lines.push(str)
    if(lines.length>h/12+1)break
   }
   if(lines.length*s*1.22<=h)break
  }
  if(s<12){warnings.push('text');s=12;lines=lines.slice(0,Math.max(1,Math.floor(h/14.64)));lines[lines.length-1]='…'}
  lines.forEach((v,i)=>line(v,x,y+(i+.5)*s*1.22,w,s,f,color))
 }
 const check=d.check||[4,8].includes(n)||(n>=29&&n<52&&n%2)
 function blocks(x,y,w,h,cols=1,mode='normal',entries=rows){
  const cw=(w+21)/cols-21,rh=h/Math.ceil(entries.length/cols)
  entries.forEach((r,i)=>{
   let xx=x+(i%cols)*(cw+21),yy=y+Math.floor(i/cols)*rh,ww=cw
   if(rh<42){warnings.push('text');return}
   box(xx,yy,cw,1,accent+'88')
   if(check||mode==='num'){
    if(check){c.strokeStyle=fg;c.lineWidth=1.5;c.strokeRect(xx+1,yy+12,15,15);if(r.done)box(xx+4,yy+15,9,9,accent)}
    else line(pad(i+1),xx,yy+22,32,24,head,accent)
    let padX=check?26:41;xx+=padX;ww-=padX
   }
   let val=[r.text,r.future,r.date].filter(Boolean).join('   ·   ')
   if(mode==='table'&&ww>420){
    paragraph(r.label,xx,yy+9,ww*.38,rh-14,18,accent)
    paragraph(val,xx+ww*.41,yy+8,ww*.59,rh-11,22)
   }else{
    if(r.label&&n>=29&&n<52&&ww<330){paragraph(r.label,xx,yy+9,ww,37,15,accent)}
    else if(r.label)line(a===7?r.label:r.label.toUpperCase(),xx,yy+18,ww,a===7?22:15,a===7?head:'DM',accent,'left',700)
    let start=r.label?(n>=29&&n<52&&ww<330?48:34):8
    paragraph(val,xx,yy+start,ww,rh-start-5,mode==='feature'?29:20,fg,mode==='feature'?'Cormorant':'DM')
   }
  })
 }
 function comparisonTable(y,h,widths,labels,columns,items=rows){
  let x=41,w=618,header=52,rh=(h-header)/Math.max(items.length,1)
  box(x,y,w,header,accent)
  let start=x
  labels.forEach((label,i)=>{
   line(label,start+10,y+header/2,widths[i]-20,16,'DM',dark?red:paper,'left',700)
   start+=widths[i]
  })
  if(rh<45){warnings.push('text');return}
  items.forEach((r,i)=>{
   let pos=x,yy=y+header+i*rh
   if(i%2===0){c.save();c.globalAlpha=.075;box(x,yy,w,rh,accent);c.restore()}
   widths.forEach((ww,j)=>{
    let val=r[columns[j]]||''
    if(j===1&&r.date)val+=' · '+r.date
    if(!j&&check){c.strokeStyle=fg;c.lineWidth=1.25;c.strokeRect(pos+9,yy+13,12,12);if(r.done)box(pos+12,yy+16,6,6,accent)}
    let space=!j&&check?29:10
    paragraph(val,pos+space,yy+10,ww-space-10,rh-17,j?18:19,j?fg:accent,j?'DM':'Cormorant')
    box(pos,yy,1,rh,accent+'66');pos+=ww
   })
   box(pos-1,yy,1,rh,accent+'66');box(x,yy+rh-1,w,1,accent+'77')
  })
 }
 function heading(x,y,w,h,t=title){
  let f=head,size=Math.min(h*.8,a===6?100:90)
  if([0,3,5,8].includes(a))t=t.toUpperCase()
  if(a===5){box(x,y,w,4,accent);box(x,y+h-4,w,4,accent);for(let j=0;j<9;j++)box(x+w-55+6*j,y+6,j%3+1,9,fg)}
  if(a===1){box(x,y,w,h,red);line(t,x+12,y+h*.51,w-24,size,head,pink);return}
  if(a===3){box(x,y+6,w,h-12,'#f46b32');line(t,x+8,y+h*.51,w-16,size,head,ink);line(t,x+5,y+h*.49,w-16,size,head,'#fff9de');return}
  if(a===8){box(x,y+7,w,1,'#85765f');box(x,y+h-6,w,1,'#85765f')}
  if(a===2){line(t,x+w,y+h*.5,w,size,head,accent,'right');box(x,y+h-4,w,1,accent);return}
  line(t,a===6||a===4?x+w/2:x,y+h*.52,w,size,f,accent,a===6||a===4?'center':'left')
 }
 box(0,0,700,990,tone)
 if(a===7){for(let i=0;i<990;i+=23){box(0,i,700,1,'#80586c16');box(i,0,1,990,'#80586c16')}}
 if(a===3){
  for(let i=0;i<18;i++){box(i*40,0,20,19,'#f46b32');box(i*40+20,971,20,19,'#f46b32')}
  c.save();c.translate(600,100);for(let i=0;i<12;i++){c.rotate(Math.PI/6);box(-6,-76,12,152,'#f46b3288')}c.restore()
 }
 if(a===8){c.strokeStyle='#85765f';c.strokeRect(19,18,662,953);c.strokeRect(23,22,654,945)}
 if(a===4){c.strokeStyle='#b5bf8688';for(let i=0;i<5;i++){c.beginPath();c.ellipse(660,65,100+i*9,36+i*6,-.5,0,Math.PI*2);c.stroke()}}
 if(n===0){
  let word=rows[0]?.text||'',special=title===pages[0].title[l]
  if(a===0&&layout===0){
   if(imgs[0])picture(0,0,0,700,990);else box(0,0,700,990,pink)
   if(imgs[0]&&!d.sample){let grad=c.createLinearGradient(0,0,0,330);grad.addColorStop(0,pink);grad.addColorStop(1,'#f4a9c200');box(0,0,700,330,grad)}
   let cherry='#b00622'
   line('L I F E ,   I N   P R I N T .',31,28,270,15,'DM',cherry,'left',700)
   line(l?'EDISI PRIBADI   /   01':'PERSONAL EDITION   /   01',670,28,280,15,'DM',cherry,'right',700)
   box(31,45,638,1.5,cherry)
   if(special){
    line(l?'2027':'THE 2027',350,113,650,133,'Bodoni',cherry,'center')
    line('Masterplan',341,218,644,159,'Pinyon',cherry,'center')
   }else line(title,350,166,630,116,'Bodoni',cherry,'center')
   let gradient=c.createLinearGradient(0,675,0,990);gradient.addColorStop(0,'#45000a00');gradient.addColorStop(1,'#45000a8a');box(0,675,700,315,gradient)
   line(word.toUpperCase(),36,774,410,24,'DM',paper,'left',700)
   line(sub||theme,36,808,410,23,'Bodoni',paper)
   line(name,34,900,488,70,'Bodoni',paper)
   box(556,853,109,78,'#fff9ee');for(let i=0;i<94;i+=4)box(563+i,861,1+(i*37%5)*.51,47,'#150706')
   line('2 0 2 7   0 0 0 1',610,920,92,12,'DM','#111','center')
   box(34,946,631,1.3,paper);line('JAN    /    DEC     2027',36,964,240,13,'DM',paper);line('CHERRY ON TOP',665,964,260,13,'DM',paper,'right')
  }else{
   let shape=layout||[1,2,3,2,1,2,3,1,1][a]
   if(shape===2){
    picture(0,0,0,700,990)
    box(0,0,700,193,a===1?red:ink);box(0,811,700,179,ink)
    line(title.toUpperCase(),350,112,648,95,head,pink,'center')
    line('L I F E ,   I N   P R I N T .     /     2 0 2 7',350,28,580,16,'DM',paper,'center')
    line(word,35,852,320,22,script,paper);line(theme,660,852,280,18,'DM',paper,'right')
    line(name,350,911,610,65,head,pink,'center');line(sub,350,966,640,18,'DM',paper,'center')
   }else{
    if(a===4||a===8){box(28,29,644,932,red);fg=paper;accent=pink}
    if(shape===3){picture(0,183,105,450,603);c.save();c.translate(97,714);c.rotate(-Math.PI/2);line(title,0,0,620,86,head,accent);c.restore()}
    else{line(title,350,143,586,85,head,accent,'center');picture(0,97,221,506,482)}
    line(theme.toUpperCase(),350,63,575,16,'DM',fg,'center',600)
    line(word,350,760,550,37,script,fg,'center');line(name,350,838,576,69,head,accent,'center')
    line(sub||'Life, In Print.    /    2027',350,914,560,19,'DM',fg,'center')
   }
  }
  return warnings
 }
 line((d.chapter||theme).toUpperCase(),41,44,415,14,'DM',fg,'left',700)
 line('2 0 2 7   /   '+(n>=28&&n<52?pad(1+Math.floor((n-28)/2)):theme.toUpperCase()),659,44,215,14,'DM',fg,'right',600)
 box(41,61,618,1,fg)
 let top=72
 if(sub){line(sub,41,86,618,21,script,fg);top+=36}
 let offset=top-72
 c.save();c.translate(0,offset);c.scale(1,1-offset/938)
 let m=Math.floor((n-28)/2),count=pics.length
 const standard=(type,cols=2,mode='normal')=>{
  if(type===1){heading(40,72,618,125);blocks(41,229,618,695,cols,mode)}
  if(type===2){heading(41,75,615,111);grid(41,201,618,246,count,Math.min(4,count));blocks(41,478,618,451,cols,mode)}
  if(type===3){heading(41,75,618,110);grid(41,210,246,710,count,1);blocks(316,210,343,720,1,mode)}
  if(type===4){heading(41,75,618,110);blocks(41,210,352,718,1,mode);grid(420,210,239,710,count,1)}
  if(type===5){heading(41,74,618,105);blocks(41,198,618,480,cols,mode);grid(41,692,618,232,count,Math.min(4,count))}
 }
 if(!layout&&n===5&&rows.length>8)layout=2
 if(!layout&&n>=52)layout=count?2:1
 if(layout===6&&pics.filter(x=>x.id).length>1)warnings.push('layout')
 if(layout>0){
  if(layout===6){picture(0,0,0,700,990);if(rows.some(r=>r.text)||title){box(34,rows.some(r=>r.text)?525:798,632,rows.some(r=>r.text)?405:132,tone);heading(53,rows.some(r=>r.text)?540:803,584,105);if(rows.some(r=>r.text))blocks(53,665,587,240,2)}}
  else if(layout===7){heading(41,74,618,102);grid(41,205,618,520,Math.max(1,count),Math.ceil(Math.sqrt(count)));blocks(41,750,618,181,2)}
  else standard(layout,layout===1&&d.table?1:2,d.table?'table':'normal')
 }else if(n>=28&&n<52){
  if(n%2){
   let mode=m%3===0?'table':'num'
   let [x,y,w,h,hx,hy,hw,bx,by,bw,bh,columns]=[
    [41,210,618,215,41,78,618,41,459,618,468,1],
    [41,87,224,829,290,80,370,290,220,370,700,1],
    [41,650,618,270,41,78,618,41,210,618,413,2],
    [410,220,249,700,41,78,618,41,220,340,701,1],
    [41,88,618,286,41,393,618,41,535,618,380,2],
    [340,88,319,255,41,159,273,41,372,618,545,2],
    [41,227,194,690,41,77,618,263,227,396,688,1],
    [41,88,196,224,260,134,399,41,365,618,550,2],
    [41,760,618,156,41,78,618,41,208,618,525,2],
    [41,88,618,190,41,302,618,41,445,618,471,1],
    [450,88,209,829,41,78,386,41,234,386,685,1],
    [41,87,226,267,294,218,365,41,384,618,533,2]
   ][m]
   picture(0,x,y,w,h);heading(hx,hy,hw,114);blocks(bx,by,bw,bh,columns,mode)
  }
  else{
   let [x,y,w,h,hx,hy,hw,tx,ty,tw,bx,by,bw,bh]=[
    [41,224,618,451,41,76,490,548,76,110,41,704,618,218],
    [41,92,350,820,416,240,240,416,90,190,416,405,245,507],
    [41,80,618,487,41,580,445,506,580,150,41,741,618,180],
    [284,89,375,816,41,90,220,41,250,200,41,428,221,476],
    [41,82,618,390,200,488,455,41,488,130,41,657,618,268],
    [41,402,618,520,41,84,610,41,240,140,211,238,440,155],
    [41,236,334,680,41,78,613,410,238,180,404,430,253,491],
    [41,84,618,520,209,615,450,41,615,142,41,775,618,154],
    [41,82,270,836,336,82,318,336,728,260,337,270,321,432],
    [238,236,420,680,104,78,555,41,241,165,41,440,177,484],
    [41,438,618,482,197,79,460,41,79,135,41,255,618,170],
    [41,89,618,410,41,518,618,41,692,136,209,691,450,230]
   ][(m+[0,2,1,5,7,4,11,3,8][a])%12]
   picture(0,x,y,w,h);heading(hx,hy,hw,139);line(pad(m+1),tx,ty+77,tw,125,script,accent)
   blocks(bx,by,bw,bh,bw>390?2:1,'feature')
  }
 }else switch(n){
  case 1: heading(41,78,618,112);picture(0,41,211,367,313);picture(1,417,211,242,151);picture(2,417,371,242,153);grid(41,533,618,147,3,3,3);blocks(41,701,618,228,2);break
  case 2: picture(0,41,87,212,247);heading(278,88,378,160);picture(1,278,253,381,81);blocks(41,370,618,550,2,'feature');break
  case 3:heading(41,81,429,131);picture(0,492,88,167,124);blocks(41,242,618,684,1,'table');break
  case 4:
   heading(41,76,618,104)
   grid(41,201,618,144,3,3)
   comparisonTable(366,556,[200,418],l?['Kategori','Kegiatan']:['Category','Activities'],['label','text']);break
  case 5:{
   heading(41,76,618,106)
   rows.forEach((r,i)=>{
    if([1,5,8].includes(a)){
     let y=201+i*90,rev=a===5?i%2:0
     picture(i,rev?544:41,y,114,77)
     blocks(rev?41:173,y,485,88,1,'normal',[r])
    }else{
     let x=41+i%2*316,y=203+Math.floor(i/2)*181,rev=[2,4,6].includes(a)?(i+a)%2:0
     picture(i,x+(rev?207:0),y+3,92,149)
     blocks(x+(rev?0:106),y,193,176,1,'normal',[r])
    }
   });break
  }
  case 6:if(a===1||a===4){standard(5,2,'num');break}
   if(a===2||a===8){standard(4,1,'num');break}
   if(a===3||a===7){standard(3,1,'num');break}
   if(a===6||a===5){standard(2,2,'num');break}
   heading(41,78,618,107);picture(0,41,195,185,161);picture(1,237,195,422,161);blocks(41,386,618,540,2,'num');break
  case 7:heading(41,80,618,106);blocks(41,219,618,482,2);picture(0,41,717,618,202);break
  case 8:standard(1,1,'table');break
  case 9:
   heading(41,80,618,103)
   comparisonTable(209,710,[135,239,244],l?['Aspek hidup','Posisiku sekarang','Yang kutuju']:['Life area','Where I am now','Where I want to be'],['label','text','future']);break
  case 10:
   heading(41,80,618,114)
   if(rows.length===4){
    for(let i=0;i<4;i++){
     let y=218+i*176
     box(41,y,618,1,accent);line(pad(i+1),41,y+45,63,49,head,accent)
     line(rows[i].label,130,y+29,523,26,'Cormorant',accent)
     paragraph(rows[i].text,130,y+57,520,106,19)
    }
   }else blocks(41,216,618,694,1,'normal')
   break
  case 11:heading(41,80,618,112);picture(0,41,214,196,706);blocks(268,214,391,711,1,'num');break
  case 12:
   heading(41,80,618,108)
   grid(41,201,618,122,2,2)
   comparisonTable(342,578,[192,426],l?['Kategori','Materi dan praktik']:['Category','Subjects & practice'],['label','text']);break
  case 13:picture(0,41,87,380,371);grid(432,87,227,371,2,1,1);heading(41,463,618,96);grid(41,566,618,226,3,3,3);blocks(41,813,618,119,2);break
  case 14:line(title,350,119,604,44,script,fg,'center');heading(41,164,618,164,rows[0]?.text||'2027');picture(0,41,349,618,242);blocks(41,623,618,295,2,'feature',rows.slice(1));break
  case 15:standard(4);break
  case 16:grid(41,89,618,256,4,4);heading(41,358,618,121);blocks(41,500,618,420,2);break
  case 17:heading(41,80,618,118);picture(0,41,218,261,432);grid(41,659,261,252,3,2,1);blocks(330,219,329,707,1);break
  case 18:standard(5);break
  case 19:picture(0,41,88,208,222);heading(273,89,384,99);grid(273,201,386,109,3,3,1);blocks(41,343,618,584,2,'num');break
  case 20:case 27:heading(41,82,618,116);paragraph(rows[0]?.text,41,218,618,155,62,fg,head);if(n===27)grid(41,386,618,235,2,2);blocks(41,n===20?411:645,618,n===20?509:280,2,'normal',rows.slice(1));break
  case 21:standard(3);break
  case 22:heading(41,86,618,114);picture(0,41,210,136,107);line(rows[1]?.text||'2027',201,263,452,72,head,accent);blocks(41,339,618,588,1,'table');break
  case 23:standard(4,1,'num');break
  case 24:picture(0,41,85,618,261);heading(41,360,618,93);grid(41,473,185,446,3,1,1);blocks(252,473,407,446,2);break
  case 25:heading(41,78,618,125);blocks(41,229,618,438,2,'feature');grid(41,689,618,223,3,3);break
  case 26:picture(0,41,87,316,259);grid(367,87,292,259,2,1,1);heading(41,363,618,104);blocks(41,491,618,437,2,'num');break
  default:standard(1)
 }
 c.restore()
 box(41,938,618,1,fg)
 line(name,41,957,370,15,'DM',fg)
 if(number!==false)line(pad(number),659,957,150,16,'DM',fg,'right',700)
 return [...new Set(warnings)]
}
