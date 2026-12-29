let activeChapter=0,collectionPage=0,group=0
function inside(){
 const c=chapters[activeChapter],n=[5,9,17,22,11,29][activeChapter]??5
 return `<div class="previewSample">${btn(paper(n,0,'sample',880),'example:'+n,'','aria-label="'+expand()+'"')}<div>${t('Clara’s edition','Edisi Clara')} &nbsp; / &nbsp; ${pages[n].title[lang]}</div></div><div><div class="eyebrow">${t("What’s inside",'Isi Masterplan')}</div><h2>${t('Your year, <em>on paper.</em>','Setahun dalam <em>ceritamu.</em>')}</h2><p>${t('Part vision board, part annual planner, all yours. Across 52 pages, give your biggest ambitions a budget, a deadline and a very flattering photo.','Papan visi dan agenda tahunan dalam 52 halaman milikmu. Beri ambisi terbesarmu anggaran, tenggat, dan foto yang kelewat bagus.')}</p>
 ${chapters.map((x,i)=>`<div class="chapter">${btn('<span>'+['I','II','III','IV','V','VI'][i]+'</span>'+x[lang]+'<b>'+(i===activeChapter?'−':'+')+'</b>','inside:'+i,'','aria-expanded="'+(i===activeChapter)+'"')}${i===activeChapter?'<p>'+x[lang+2]+'</p><div class="row">'+btn(t('Browse chapter','Lihat bab'),'browse:'+i,'link')+(i===0?btn(t('Try a page','Coba satu halaman'),'try','link'):'')+'</div>':''}</div>`).join('')}</div>`
}
function browse(i){
 let c=chapters[i]
 pop('<h3>'+c[lang]+'</h3><p>'+c[lang+2]+'</p><div class="four">'+c[4].map(n=>thumb(n)).join('')+'</div>','wide')
 modal.dataset.dialog='browse:'+i
}
function tryIt(){
 pop(`<div class="split demo"><div><h3>${t('Your life, down to the details.','Hidupmu, sampai ke detailnya.')}</h3><p>${t('Borrow Clara’s page. Rewrite a detail or two and watch it change. This little experiment stays here.','Pinjam halaman Clara. Ubah satu atau dua detail dan lihat hasilnya. Eksperimen kecil ini hanya berlaku di sini.')}</p><div id="demoFields">${demoHTML()}</div>${ctas()}</div><div class="demoPage">${paper(5,0,'demo',1000)}</div></div>`,'wide')
 modal.dataset.dialog='try'
}
function homeHTML(){return `<div class="cherries">${header(true)}
<section class="hero wrap"><div class="copy"><div class="eyebrow">${t('The 2027 Edition','Edisi 2027')}</div>
<h1>${t('Build a life worth<br>being insufferably<br><em>proud of.</em>','Bangun kehidupan yang bikin kamu bangga sampai <em>susah berhenti</em> membicarakannya.')}</h1>
<p>${t("Define what you want from 2027, plan how you'll get there and turn your vision into a personalized publication you can keep.",'Tentukan kehidupan yang ingin kamu bangun di 2027, susun langkah untuk mewujudkannya, dan rangkum semuanya dalam sebuah publikasi personal yang bisa kamu simpan.')}</p>
${project?'<div class="actions">'+btn(t('Continue my Masterplan','Lanjutkan Masterplan-ku'),'desk','primary')+'</div><div class="row returning">'+btn(newText(),'start','link')+btn(restoreText(),'restore','link')+'</div>':ctas()}</div>
<div class="book" id="heroBook">${heroBook()}</div></section></div>
<section id="inside" class="section wrap split inside">${inside()}</section>
<section id="collections" class="nude"><div class="section wrap"><div class="row between collectionHeading"><div><span class="eyebrow">${t('The nine collections','Sembilan koleksi')}</span><h2>${t('Ambition looks good <em>in print.</em>','Ambisi tampak indah <em>di atas kertas.</em>')}</h2></div></div><div id="gallery">${gallery()}</div></div></section>
<section class="wrap section instructions" id="how"><div class="eyebrow">${t('How it works','Cara kerja')}</div><h2>${t('From idea to <em>first edition.</em>','Dari ide ke <em>edisi pertama.</em>')}</h2>
<div class="four">${steps.map(([name,desc],i)=>`<article><h3>${tr(name)}</h3><p>${tr(desc)}</p>${i===2?btn(t('Try a page','Coba satu halaman'),'try','link'):i===3?btn(t('See the formats','Lihat format'),'formats','link'):''}</article>`).join('')}</div></section>
<section class="wrap split section" id="faq"><h2>${t('Good questions.','Pertanyaan bagus.')}</h2><div>${faq.map(([q,r])=>'<details><summary>'+tr(q)+'</summary><p>'+tr(r)+'</p></details>').join('')}</div></section>
<section class="finale center"><div><h2>${t('Give yourself something <br>worth <em>bragging about.</em>','Beri dirimu sesuatu <br>yang layak <em>dibanggakan.</em>')}</h2>${ctas()}</div></section>${footer()}`}
function showFormats(){pop('<h3>'+t('The editions you can keep','Edisi yang bisa kamu simpan')+'</h3><div class="four">'+formats.slice(0,4).map((label,i)=>`<article><div class="stage output${i}">${i<2?btn(paper(i?1:0),'example:'+i,'','aria-label="'+expand()+'"'):paper(i,0,'board')}</div><h3>${tr(label)}</h3><p>${tr(formatNotes[i])}</p></article>`).join('')+'</div>','wide');modal.dataset.dialog='formats'}
function gallery(on=false,confirm=false){
 let a=on?draft.a:collection,l=on?draft.l:lang
 if(confirm)return '<h3>'+themes[a][0]+'</h3><p>'+themes[a][lang+1]+'</p><div class="four">'+[0,5,6,28].map(n=>thumb(n,a,'aPreview:'+n,on?'onboard':'sample',pages[n].title[l])).join('')+'</div>'
 let groupStart=group*3
 return `<div class="collectionTools row between"><div class="pageSelector">${[0,5,6,28].map(n=>btn(n?pages[n].title[l]:t('Cover','Sampul'),'collectionPage:'+n,collectionPage===n?'chosen':'')).join('')}</div><div class="row">${ib('prev','prevGroup',t('Previous collections','Koleksi sebelumnya'))}<span>${group+1} / 3</span>${ib('next','nextGroup',t('Next collections','Koleksi berikutnya'))}</div></div>
 <div class="shelf">${themes.slice(groupStart,groupStart+3).map(([name,en,id,,pink,paperColor],j)=>{
 let k=groupStart+j
 return `<article class="center">${btn('<div>'+paper(collectionPage,k,on?'onboard':'sample',750)+'</div><h3>'+name+'</h3><p>'+(lang?id:en)+'</p>',(on?'pick:':'collection:')+k,'collectionCard')}<div class="row">${btn(t('Preview','Pratinjau'),'peek:'+k,'link')}${btn(t('Choose','Pilih'),'selectStyle:'+k,'smallBtn')}</div></article>`
 }).join('')}</div>`
}
function collectionDetail(k){
 let on=screen==='onboard'
 if(on)draft.a=k;else collection=k
 pop('<div class="center">'+gallery(on,true)+btn(t('Choose this aesthetic','Pilih estetika ini'),'selectStyle:'+k,'primary')+'</div>','wide')
 modal.dataset.dialog='peek:'+k
}
function idea(){
 return `<article class="reading concept"><span class="eyebrow">${t('A project by Pearling','Proyek oleh Pearling')}</span><h2>${t('A vision board with <em>follow-through.</em>','Papan visi yang <em>punya rencana.</em>')}</h2>
 <p>${t('A photo of a sunlit apartment says a lot about your taste in windows. It says considerably less about how much you need to save by June. Life, In Print. gives both questions a page.','Foto apartemen yang bermandikan cahaya pagi bisa menjelaskan seleramu soal jendela. Tapi berapa yang harus kamu tabung sebelum Juni? Life, In Print. memberi ruang untuk keduanya.')}</p>
 <p>${t('The idea is simple. Make a magazine about the year you want, then give yourself the mildly inconvenient job of editing it. Pick the pictures. Write the numbers. Get painfully specific about what changes on a perfectly ordinary Tuesday.','Idenya sederhana. Buat majalah tentang tahun impianmu, lalu ambil tugas yang sedikit merepotkan sebagai editornya. Pilih foto. Tulis angkanya. Jabarkan apa yang bakal berubah di hari Selasa yang biasa-biasa saja.')}</p>
 <div class="split">${thumb(9,0,'example:9')}${thumb(10,0,'example:10')}</div>
 <h3>${t('The science behind the prompts','Riset di balik pertanyaannya')}</h3>
 <p>${t('Start with something you want. Name the snag most likely to get in the way. Decide in advance what you’ll do when it shows up. Researchers call this combination mental contrasting and implementation intentions.','Mulai dari hal yang kamu inginkan. Kenali hambatan yang paling mungkin muncul. Tentukan dari sekarang apa yang akan kamu lakukan saat itu terjadi. Peneliti menyebut kombinasi ini kontras mental dan niat implementasi.')}</p>
 <blockquote>${t('“If a client asks for a last-minute shoot on my book day, I’ll offer Thursday and keep Wednesday for my own work.”','“Kalau klien mendadak minta sesi foto di hari khusus bukuku, aku akan menawarkan Kamis dan tetap memakai Rabu untuk karyaku.”')}</blockquote>
 <p>${t('A review of 21 studies found a small to moderate benefit for reaching goals. The authors caution that publication bias may make that effect look bigger than it is.','Tinjauan atas 21 studi menemukan manfaat kecil hingga sedang untuk pencapaian tujuan. Peneliti mengingatkan bahwa bias publikasi bisa membuat efeknya tampak lebih besar.') } <a href="https://doi.org/10.3389/fpsyg.2021.565202" target="_blank" rel="noopener noreferrer">Wang, Wang & Gai (2021)</a></p>
 <h3>${t('The case for checking in','Kenapa perlu dicek lagi?')}</h3>
 <p>${t('Your January self has excellent intentions. Your April self has receipts. Once a month, open the checklist and write down what happened. A review of 138 experiments found that monitoring progress helped people reach goals, with stronger effects when progress was physically recorded.','Dirimu di Januari punya niat mulia. Dirimu di April punya bukti. Sebulan sekali, buka daftar dan catat hasilnya. Tinjauan atas 138 eksperimen menemukan bahwa memantau progres membantu pencapaian tujuan, terutama ketika progres dicatat secara fisik.') } <a href="https://pubmed.ncbi.nlm.nih.gov/26479070/" target="_blank" rel="noopener noreferrer">Harkin et al. (2016)</a></p>
 <p>${t('Those studies tested planning and tracking techniques. The magazine is Pearling’s way of making them a little more inviting to come back to.','Studi itu menguji teknik perencanaan dan pemantauan. Majalah ini adalah cara Pearling membuatmu lebih ingin membukanya lagi.')}</p>${ctas()}</article>`
}
