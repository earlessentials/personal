import {additionalChapters} from './additional.js';
import {fundamentalChapters} from './fundamental.js';
const chapter=(id,category,slug,keywords,en,idn)=>({id,number:id,category,slug,keywords,related:[],readingTime:{en:3,id:3},en:Object.fromEntries(['title','trigger','perspectiveTitle','perspective','counterTitle','counter','action','paradox','thought'].map((k,i)=>[k,en[i]])),idn:Object.fromEntries(['title','trigger','perspectiveTitle','perspective','counterTitle','counter','action','paradox','thought'].map((k,i)=>[k,idn[i]]))});
export const entries=[
chapter(1,0,'the-betrayal','selingkuh dikhianati affair cheating infidelity partner unfaithful kepercayaan',[
'The Betrayal','You discover that your partner has been cheating on you.',
"Someone else’s betrayal reveals the limitations of their integrity, rather than the limitations of your worth.",
'The humiliation you experience often comes from interpreting their decision as an evaluation of your desirability. Their choices belong to their character, circumstances, and capacity for commitment. Your dignity remains yours. You can acknowledge problems in a relationship without accepting responsibility for someone else’s deception. A shared history gives their judgment emotional force; it gives them no special authority to decide what you deserve.',
'Your desire to understand the betrayal can become another form of attachment to the person who betrayed you.',
'You may spend months investigating why it happened, believing that a sufficiently convincing explanation will restore your peace. Understanding someone and establishing whether they deserve continued access to your life are two separate decisions. An explanation can illuminate a choice without repairing its consequences. Ask what observable accountability would require, and whether their behavior offers it. Your recovery can begin while some questions remain unanswered.',
'Divide a page into three columns: what I know to be factually true; what I am interpreting about myself; what I need to feel emotionally and physically safe. Identify one trustworthy person who can help with the third column. Prioritize immediate safety and seek appropriate professional care, including sexual health screening where relevant. Allow yourself space before making long-term relationship decisions.',
'Can someone genuinely love you and still possess the capacity to betray you? If both are true, what should determine your decision to stay?',
'Their betrayal is an event in your biography. You retain authorship of the remaining chapters.'
],[
'Pengkhianatan','Kamu mengetahui bahwa pasanganmu selama ini berselingkuh.',
'Pengkhianatan seseorang mencerminkan keterbatasan integritasnya. Harga dirimu tetap utuh sebagai sesuatu yang melekat pada dirimu.',
'Rasa terhina sering muncul ketika keputusan seseorang kamu maknai sebagai penilaian terhadap kelayakanmu untuk dicintai. Pilihan mereka berkaitan dengan karakter, keadaan, dan kapasitas mereka menjalankan komitmen. Martabatmu tetap menjadi milikmu. Kamu dapat mengakui persoalan dalam hubungan sambil menempatkan tanggung jawab atas kebohongan pada orang yang melakukannya. Sejarah bersama membuat pendapatnya terasa penting; kewenangan untuk menentukan apa yang layak kamu terima tetap berada di tanganmu.',
'Keinginanmu memahami pengkhianatan dapat berkembang menjadi bentuk keterikatan baru terhadap orang yang mengkhianatimu.',
'Kamu bisa menghabiskan berbulan-bulan menyelidiki alasannya, dengan keyakinan bahwa penjelasan yang cukup meyakinkan akan mengembalikan kedamaianmu. Memahami seseorang dan menentukan sejauh mana ia layak memiliki akses terhadap hidupmu merupakan dua keputusan berbeda. Penjelasan dapat menerangi sebuah pilihan sementara akibatnya tetap membutuhkan pemulihan. Tanyakan bentuk pertanggungjawaban yang dapat diamati, lalu periksa apakah perilakunya memenuhi itu. Pemulihanmu dapat dimulai ketika sebagian pertanyaan masih terbuka.',
'Bagilah selembar kertas menjadi tiga kolom: fakta yang benar-benar kuketahui; interpretasi yang kubentuk tentang diriku; hal-hal yang kubutuhkan agar aman secara emosional dan fisik. Pilih satu orang tepercaya yang dapat membantu kolom ketiga. Prioritaskan keselamatan dan carilah bantuan profesional yang sesuai, termasuk pemeriksaan kesehatan seksual bila relevan. Beri dirimu ruang sebelum mengambil keputusan jangka panjang.',
'Bisakah seseorang sungguh-sungguh mencintaimu sekaligus memiliki kapasitas mengkhianatimu? Jika keduanya berjalan berdampingan, atas dasar apa kamu memutuskan bertahan?',
'Pengkhianatannya merupakan peristiwa dalam biografi hidupmu. Kamu tetap memegang hak kepengarangan atas bab-bab berikutnya.'
]),
chapter(2,0,'the-replacement','mantan move on replaced ex breakup putus pengganti',[
'The Replacement','Someone who once promised you a future enters a new relationship shortly after your separation.',
'The speed of their next beginning cannot measure the significance of your shared past.',
'You see a photograph and suddenly years of intimacy seem to have become disposable. That conclusion asks a new relationship to provide evidence about an old one. People enter relationships for reasons that remain largely inaccessible from the outside. What you shared can have mattered deeply and still have ended. Its significance lives in what you experienced, learned, and gave; it requires no public period of mourning to become real.',
'Comparison keeps you applying for a position you no longer want to occupy.',
'Watching their new partner can become an examination you repeatedly sit: more attractive, more compatible, easier to love? Each comparison quietly preserves your former partner as the examiner. Even winning would leave your worth dependent on their imagined preference. Consider what role this investigation gives them in your present. Your attention is still a form of participation, and you can decide where that participation belongs.',
'Run a seven-day attention experiment. Mute updates and ask friends to stop reporting on the new relationship. Whenever you reach for information, record what you hoped it would prove. Choose one activity that belongs entirely to your present life. At the end of the week, assess what changed in your attention, rather than whether you feel completely healed.',
'If a relationship mattered, who has the authority to determine how long its ending must remain visible?',
'You can leave their next chapter unread.'
],[
'Tergantikan','Seseorang yang pernah menjanjikan masa depan bersamamu menjalin hubungan baru segera setelah kalian berpisah.',
'Kecepatan awal barunya memiliki keterbatasan sebagai ukuran arti masa lalu kalian.',
'Sebuah foto muncul, lalu keintiman bertahun-tahun terasa begitu mudah dibuang. Kesimpulan itu meminta hubungan baru menjadi bukti tentang hubungan lama. Alasan seseorang memulai hubungan sering berada di luar jangkauanmu. Apa yang kalian jalani bisa pernah sangat berarti dan tetap berakhir. Artinya hidup dalam pengalaman, pembelajaran, dan kasih yang kamu berikan. Pengalaman tersebut memiliki kenyataan sendiri, bahkan ketika masa berkabungnya berlangsung jauh dari pandanganmu.',
'Perbandingan membuatmu terus melamar posisi yang mungkin sudah enggan kamu tempati.',
'Mengamati pasangan barunya dapat berubah menjadi ujian berulang: lebih menarik, lebih cocok, lebih mudah dicintai? Setiap perbandingan diam-diam mempertahankan mantanmu sebagai penilai. Bahkan kemenangan akan membuat harga dirimu bergantung pada selera yang kamu bayangkan ia miliki. Periksa peran yang diberikan penyelidikan ini kepadanya dalam hidupmu sekarang. Perhatianmu masih merupakan bentuk keterlibatan, dan kamu berhak menentukan ke mana keterlibatan itu diarahkan.',
'Lakukan eksperimen perhatian selama tujuh hari. Senyapkan pembaruannya dan minta teman berhenti menyampaikan kabar hubungan tersebut. Setiap kali ingin mencari tahu, catat apa yang kamu harapkan terbukti. Pilih satu kegiatan yang sepenuhnya milik hidupmu sekarang. Pada akhir pekan, periksa perubahan dalam perhatianmu tanpa menuntut dirimu sudah pulih sepenuhnya.',
'Jika sebuah hubungan pernah berarti, siapa yang berhak menentukan berapa lama dukacita atas akhirnya harus terlihat?',
'Kamu boleh membiarkan bab berikutnya dalam hidup mereka tetap tertutup.'
]),
chapter(3,0,'the-conditional-love','boundaries batasan conditional affection ditolak kontrol',[
'The Conditional Love','Someone who has always expressed affection begins withdrawing after you establish boundaries.',
'A boundary reveals the terms on which your closeness has been operating.',
'Affection may have felt unconditional while you rarely declined a request. Your first clear limit introduces information the relationship has never had to accommodate. Their disappointment deserves room; punishment and coercion require accountability. Notice whether they remain curious about your needs or treat your autonomy as an offense. The quality of a bond becomes clearer when both people have permission to be inconvenient.',
'Another person’s discomfort does not automatically reveal their final capacity for change.',
'You may read every awkward response as proof that the relationship was fraudulent. A new boundary can also disrupt a familiar pattern before a healthier one develops. The relevant evidence is what happens after the initial reaction: do they listen, adjust, and repair? Give time a defined purpose. Patience becomes useful when it observes movement; indefinite waiting can simply restore the arrangement you were trying to change.',
'Prepare a boundary statement: “I can offer X. I am unavailable for Y. If Y happens, I will do Z.” Choose a consequence you control, such as ending a call. Revisit the pattern after two weeks. If threats, coercion, or danger appear, prioritize safety and trusted support over testing whether the boundary will be respected.',
'How much room should love make for someone’s difficulty accepting a limit, and where does that room begin to erase the limit itself?',
'Closeness becomes honest when your yes has a credible alternative.'
],[
'Cinta Bersyarat','Seseorang yang selama ini menunjukkan kasih sayang mulai menjauh setelah kamu menetapkan batasan.',
'Sebuah batasan memperlihatkan syarat yang selama ini mengatur kedekatan kalian.',
'Kasih sayangnya mungkin terasa tanpa syarat ketika kamu hampir selalu memenuhi permintaan. Batas yang jelas membawa informasi baru yang belum pernah perlu ditampung hubungan ini. Kekecewaannya patut diberi ruang; hukuman dan pemaksaan tetap membutuhkan pertanggungjawaban. Perhatikan apakah ia ingin memahami kebutuhanmu atau menganggap kemandirianmu sebagai pelanggaran. Mutu sebuah ikatan terlihat lebih jelas ketika kedua orang memiliki ruang untuk sesekali merepotkan satu sama lain.',
'Ketidaknyamanan seseorang baru memberi sebagian informasi tentang kapasitasnya untuk berubah.',
'Kamu mungkin membaca setiap respons canggung sebagai bukti bahwa hubungan itu sejak awal palsu. Batas baru juga bisa mengguncang kebiasaan sebelum pola yang lebih sehat terbentuk. Bukti penting muncul sesudah reaksi pertama: apakah ia mendengarkan, menyesuaikan diri, dan memperbaiki keadaan? Berikan waktu tujuan yang jelas. Kesabaran berguna ketika mengamati pergerakan; penantian tanpa ujung bisa menghidupkan kembali pengaturan lama yang ingin kamu ubah.',
'Siapkan kalimat batasan: “Aku bisa memberikan X. Aku perlu membatasi Y. Jika Y terjadi, aku akan melakukan Z.” Pilih konsekuensi yang berada dalam kendalimu, misalnya mengakhiri telepon. Periksa polanya kembali setelah dua minggu. Jika muncul ancaman, paksaan, atau bahaya, utamakan keselamatan dan dukungan orang tepercaya.',
'Seberapa luas ruang yang dapat diberikan kepada kesulitan seseorang menerima batas, sebelum ruang itu mulai menghapus batas itu sendiri?',
'Kedekatan menjadi jujur ketika persetujuanmu memiliki pilihan lain yang sungguh mungkin.'
]),
chapter(4,0,'the-self-betrayal','people pleasing self abandonment kehilangan diri mengorbankan',[
'The Self-Betrayal','You realize you have spent years sacrificing your needs, values, and identity to keep someone in your life.',
'Your past compromises deserve understanding before they become evidence against you.',
'You may have learned to secure closeness by making yourself easy to keep. Each concession had a local logic: avoid a conflict, preserve a home, get through a difficult week. Looking backward makes the accumulated cost visible. Understanding that logic gives you a more accurate account of your agency and its constraints. It also allows responsibility to become useful: you can revise a strategy without treating your younger self as an enemy.',
'Reclaiming yourself may require grieving the identity of being indispensable.',
'You can resent always being needed while quietly relying on that role to feel secure. When you stop arranging everyone’s comfort, an unfamiliar emptiness may appear. That emptiness can make the old arrangement tempting even after you understand its cost. Freedom includes learning to belong without purchasing your place through constant usefulness. Allow your identity to include preferences that earn no gratitude and abilities that solve nobody else’s problems.',
'Create a small recovery inventory: one abandoned preference, one neglected friendship, and one value you have repeatedly compromised. Choose the safest item and act on it this week without asking for approval. Record any practical obstacles separately from guilt. Where control or abuse restricts your choices, make a supported safety plan before changing arrangements.',
'Who do you become when the role that earned your belonging can no longer govern your life?',
'You are allowed to meet yourself before deciding who you must become for someone else.'
],[
'Pengkhianatan terhadap Diri Sendiri','Kamu menyadari bahwa selama bertahun-tahun kebutuhan, nilai, dan identitasmu dikorbankan demi mempertahankan seseorang.',
'Kompromi masa lalumu layak dipahami sebelum dijadikan bukti untuk menghukum dirimu.',
'Kamu mungkin belajar menjaga kedekatan dengan menjadi orang yang mudah dipertahankan. Setiap pengorbanan memiliki alasan saat itu: menghindari pertengkaran, menjaga rumah tangga, melewati minggu yang sulit. Dari belakang, akumulasi biayanya baru terlihat. Memahami alasan tersebut membuat gambaran tentang kebebasanmu beserta keterbatasannya menjadi lebih akurat. Tanggung jawab pun memperoleh kegunaan: kamu dapat mengganti strategi sambil memperlakukan dirimu yang dahulu sebagai seseorang yang sedang berusaha bertahan.',
'Menemukan dirimu kembali bisa menuntut dukacita atas identitas sebagai orang yang selalu dibutuhkan.',
'Kamu bisa lelah karena selalu dibutuhkan sambil mengandalkan peran itu untuk merasa aman. Ketika berhenti mengatur kenyamanan semua orang, mungkin muncul kekosongan yang asing. Kekosongan tersebut dapat membuat pola lama terasa menggoda meski biayanya sudah kamu pahami. Kebebasan mencakup belajar memiliki tempat tanpa terus membelinya melalui kegunaan. Beri identitasmu ruang bagi kesukaan yang memperoleh sedikit terima kasih serta kemampuan yang sekadar membuatmu senang.',
'Buat inventaris pemulihan kecil: satu kesukaan yang ditinggalkan, satu persahabatan yang terabaikan, dan satu nilai yang sering dikompromikan. Pilih yang paling aman lalu lakukan sesuatu minggu ini tanpa meminta persetujuan. Catat hambatan praktis secara terpisah dari rasa bersalah. Jika kontrol atau kekerasan membatasi pilihanmu, susun rencana keselamatan bersama orang yang dapat mendukungmu.',
'Siapakah kamu ketika peran yang dahulu memberimu tempat mulai kehilangan hak untuk mengatur hidupmu?',
'Kamu boleh berkenalan dengan dirimu sebelum menentukan sosok yang harus kamu jadikan demi orang lain.'
]),
chapter(5,1,'the-family-debt','orang tua family obligation utang budi keluarga durhaka gratitude',[
'The Family Debt','Your family uses everything they sacrificed for you to justify controlling your life decisions.',
'Gratitude becomes distorted when its repayment has no possible completion.',
'Family care can create real obligations of attention, reciprocity, and support. An unlimited claim over your choices turns those obligations into a debt whose terms keep expanding. A sacrifice deserves recognition without granting ownership of the person it helped raise. You can take your family’s material needs seriously while examining who has authority over your career, relationships, or home. Gratitude needs a form you can actually and freely sustain.',
'Autonomy becomes more credible when you acknowledge the dependencies that make it possible.',
'You may declare complete independence while relying on family housing, money, or caregiving. That reliance gives practical negotiations a real place, even when it grants nobody ownership of your future. Freedom grows through accurate accounting of what others provide and what you can assume yourself. Separating a demand for control from a legitimate request for contribution helps you set boundaries that are both principled and workable.',
'Make two lists: concrete support your family currently needs, and personal decisions they want to control. Propose a sustainable contribution of time or money from the first list. Choose one decision from the second and explain your plan, including how you will handle its costs. Avoid turning the conversation into a trial of who sacrificed more.',
'What does a freely chosen obligation look like inside a relationship you never chose to enter?',
'You can honor the hands that raised you while choosing where your own feet go.'
],[
'Utang Budi Keluarga','Keluargamu menggunakan pengorbanan mereka sebagai alasan untuk mengendalikan keputusan hidupmu.',
'Rasa terima kasih berubah bentuk ketika pelunasannya mustahil memiliki akhir.',
'Perhatian keluarga dapat melahirkan kewajiban nyata untuk peduli, membantu, dan hadir. Tuntutan tanpa batas atas pilihanmu mengubah kewajiban itu menjadi utang yang syaratnya terus bertambah. Pengorbanan pantas diakui tanpa memberi kepemilikan atas orang yang dibesarkannya. Kamu dapat menanggapi kebutuhan keluarga dengan serius sambil memeriksa siapa yang berwenang atas karier, pasangan, dan tempat tinggalmu. Rasa terima kasih membutuhkan bentuk yang dapat kamu jalani secara sukarela dan berkelanjutan.',
'Kemandirian menjadi lebih kokoh ketika kamu mengakui ketergantungan yang masih menopangnya.',
'Kamu mungkin menyatakan sepenuhnya mandiri sambil mengandalkan tempat tinggal, dana, atau bantuan pengasuhan keluarga. Ketergantungan tersebut memberi tempat bagi perundingan praktis, sementara hak menentukan masa depan tetap perlu dihormati. Kebebasan tumbuh melalui penghitungan jujur atas bantuan yang diterima dan tanggung jawab yang dapat kamu ambil sendiri. Memisahkan tuntutan kendali dari permintaan kontribusi yang wajar membantu batasanmu menjadi berprinsip sekaligus dapat dijalankan.',
'Buat dua daftar: dukungan konkret yang saat ini dibutuhkan keluarga, dan keputusan pribadi yang ingin mereka atur. Ajukan kontribusi waktu atau uang yang sanggup kamu pertahankan untuk daftar pertama. Pilih satu keputusan dari daftar kedua, lalu jelaskan rencanamu beserta cara menanggung biayanya. Jaga percakapan tetap pada kebutuhan dan kesepakatan yang dapat dilaksanakan.',
'Bagaimana bentuk kewajiban yang dipilih dengan bebas di dalam hubungan yang sejak awal hadir tanpa pilihanmu?',
'Kamu dapat menghormati tangan yang membesarkanmu sambil memilih ke mana kakimu melangkah.'
]),
chapter(6,1,'the-parental-wound','parents childhood luka orangtua emotional unavailable masa kecil',[
'The Parental Wound','You begin accepting that your parents have limited capacity to give you the kind of love you have always needed.',
'You can grieve a possibility even when the person associated with it is still alive.',
'Part of your grief may concern a childhood that never happened: a reassuring conversation, protection, delight in who you were becoming. Because your parents remain present, the possibility can seem perpetually available if you find the right words. Naming what was missing gives this grief a shape. Their limitations may explain the absence; the needs you carried still deserve recognition and care in your present life.',
'Acceptance can become another assignment to perform perfectly for your parents.',
'You might believe that emotional maturity requires understanding their history so completely that anger disappears. This creates a new obligation to manage the relationship from both sides. Acceptance can be quieter and less generous: knowing what contact costs, expecting what experience supports, and choosing accordingly. You retain room for affection, anger, distance, or uncertainty. A realistic relationship does not require a verdict about whether they were entirely good or bad.',
'Before your next interaction, write what you hope to receive and what recent experience suggests is available. Move one unmet need to a different source: a trusted person, community, or appropriate counselor. Decide the duration and topic limits of the contact in advance. You may postpone contact when safety or stability requires it.',
'Can you understand the history that shaped your parents while still holding them responsible for what happened in yours?',
'Some grief is love finally giving up its impossible assignment.'
],[
'Luka dari Orang Tua','Kamu mulai menerima bahwa orang tuamu memiliki keterbatasan dalam memberikan kasih yang selama ini kamu butuhkan.',
'Kamu dapat berduka atas sebuah kemungkinan meski orang yang berkaitan dengannya masih hidup.',
'Sebagian dukacitamu mungkin tertuju pada masa kecil yang hanya pernah kamu harapkan: percakapan yang menenangkan, perlindungan, kegembiraan atas dirimu yang sedang tumbuh. Kehadiran orang tua membuat kemungkinan itu terasa selalu tersedia asal kamu menemukan kata yang tepat. Menamai apa yang dahulu absen memberi bentuk pada kehilangan ini. Keterbatasan mereka dapat menjelaskan kekosongan tersebut; kebutuhan yang kamu bawa tetap layak dikenali dan dirawat dalam hidupmu sekarang.',
'Penerimaan dapat berubah menjadi tugas baru untuk kembali tampil sempurna bagi orang tuamu.',
'Kamu mungkin mengira kedewasaan menuntut pemahaman yang begitu lengkap atas sejarah mereka hingga kemarahan lenyap. Keyakinan itu memberimu kewajiban baru untuk mengurus kedua sisi hubungan. Penerimaan bisa hadir lebih tenang: memahami biaya sebuah pertemuan, berharap sesuai bukti, lalu memilih bentuk kedekatan yang sanggup dijalani. Kasih, marah, jarak, dan keraguan dapat memperoleh ruang bersama. Hubungan yang realistis dapat tumbuh tanpa putusan menyeluruh tentang baik buruknya mereka.',
'Sebelum interaksi berikutnya, tulis apa yang kamu harapkan dan apa yang menurut pengalaman belakangan ini mungkin tersedia. Alihkan satu kebutuhan yang belum terpenuhi kepada sumber lain: orang tepercaya, komunitas, atau konselor yang sesuai. Tentukan durasi dan batas topik percakapan sebelumnya. Kamu boleh menunda kontak bila keselamatan atau kestabilanmu membutuhkannya.',
'Bisakah kamu memahami sejarah yang membentuk orang tuamu sambil tetap meminta mereka bertanggung jawab atas perannya dalam sejarahmu?',
'Sebagian dukacita adalah kasih yang akhirnya melepaskan tugas mustahilnya.'
]),
chapter(7,1,'the-abandoned-friendship','friendship teman sahabat menjauh ghosting lost friend',[
'The Abandoned Friendship','A close friend who once knew almost everything about your life gradually becomes a stranger.',
'A friendship can finish its familiar form without making its history fraudulent.',
'You may struggle because there is no clear event to mourn. Messages become occasional; your shared vocabulary loses its daily use. A friendship also carries a witness to earlier versions of you, so distance can feel like losing access to your own past. The intimacy you shared remains part of what formed you. Its value can survive a change in frequency, even when the change hurts and deserves acknowledgment.',
'Calling every distance inevitable can spare you the vulnerability of making an invitation.',
'Impermanence is an accurate description of life and sometimes a convenient explanation for avoiding effort. Your friend may be overwhelmed, uncertain of your interest, or waiting for you too. You cannot infer their intention from silence alone. One clear invitation gives the relationship a chance to disclose its present capacity. After that, reciprocity matters: carrying the entire friendship indefinitely can prevent you from seeing what it has become.',
'Send one specific, low-pressure invitation: “I miss our conversations. Would you like a half-hour call next Sunday?” If there is no response, allow space instead of escalating. After two weeks, decide what level of contact you can offer freely. Preserve one memory in writing without making it a demand for the friendship to return.',
'What obligations survive when the shared daily life that created a friendship has disappeared?',
'Some people remain part of your life in the grammar of the past.'
],[
'Persahabatan yang Memudar','Seorang sahabat yang dahulu hampir mengetahui seluruh hidupmu perlahan terasa seperti orang asing.',
'Persahabatan dapat kehilangan bentuk lamanya sambil mempertahankan kejujuran sejarahnya.',
'Kesedihanmu mungkin sulit dikenali karena tiada peristiwa tegas untuk ditangisi. Pesan menjadi jarang; bahasa bersama kehilangan pemakaian sehari-hari. Sahabat juga menyimpan kesaksian atas versi dirimu yang dahulu, sehingga jarak terasa seperti kehilangan jalan menuju masa lalumu sendiri. Keintiman yang pernah hadir tetap menjadi bagian dari pembentukan dirimu. Nilainya dapat bertahan ketika frekuensi berubah, meski perubahan itu menyakitkan dan patut diakui secara terbuka.',
'Menyebut setiap jarak sebagai keniscayaan dapat menghindarkanmu dari kerentanan sebuah ajakan.',
'Ketidakkekalan merupakan gambaran hidup yang akurat dan sesekali alasan nyaman untuk menghindari usaha. Sahabatmu mungkin kewalahan, meragukan minatmu, atau juga sedang menunggu. Niatnya sulit disimpulkan hanya dari keheningan. Satu ajakan yang jelas memberi hubungan kesempatan memperlihatkan kapasitasnya sekarang. Sesudah itu, timbal balik penting diperhatikan: menanggung seluruh persahabatan tanpa batas dapat menghalangimu melihat bentuk hubungan yang sebenarnya sedang tersedia di antara kalian.',
'Kirim satu ajakan spesifik yang ringan: “Aku kangen obrolan kita. Mau telepon setengah jam Minggu depan?” Jika belum ada respons, beri ruang. Setelah dua minggu, tentukan kadar kontak yang dapat kamu tawarkan dengan rela. Simpan satu kenangan secara tertulis tanpa menjadikannya tuntutan agar persahabatan kembali seperti dahulu.',
'Kewajiban apa yang tetap hidup ketika keseharian bersama yang melahirkan persahabatan sudah berakhir?',
'Sebagian orang tetap tinggal dalam hidupmu melalui tata bahasa masa lalu.'
]),
chapter(8,1,'the-forgotten-birthday','birthday ulang tahun lonely kesepian forgotten dilupakan',[
'The Forgotten Birthday','On your birthday, you realize how few people spontaneously remember your existence.',
'You wanted the relief of mattering without having to announce yourself.',
'The forgotten date hurts because it seems to answer a larger question: would anyone notice me if I stopped initiating? A birthday becomes a test of unprompted care. That longing deserves more respect than dismissing yourself as needy. Yet the test measures a particular behavior, shaped by memory, custom, and attention. It can reveal a gap in the way you are cared for without establishing the total measure of your significance.',
'A secret test of love can withhold the information another person needs to care well.',
'You may feel that asking people to remember would make the gesture worthless. This places spontaneity above responsiveness as the only authentic evidence of affection. Consider whether someone who listens to an explicit request and follows through has offered something meaningful too. Making a need legible allows you to assess willingness more fairly. You can still notice persistent indifference once your wishes have been clearly and safely expressed.',
'Choose two people whose care matters to you. Tell them what the day means and suggest a concrete ritual for next year. For today, invite one person to a small, specific celebration. Later, evaluate the broader relationship through actual patterns of presence, help, and interest, alongside remembered dates.',
'Would care lose its meaning if someone learned how to offer it from you?',
'Being remembered is one language of belonging; you are allowed to teach your dialect.'
],[
'Ulang Tahun yang Terlupakan','Pada hari ulang tahunmu, kamu menyadari betapa sedikit orang yang mengingatmu dengan sendirinya.',
'Kamu merindukan kelegaan karena dianggap berarti tanpa perlu mengumumkan kehadiranmu.',
'Tanggal yang terlupakan terasa menyakitkan karena seolah menjawab pertanyaan lebih besar: apakah seseorang akan mencariku jika aku berhenti memulai? Ulang tahun menjadi ujian kepedulian spontan. Kerinduan itu layak dihormati, termasuk oleh dirimu sendiri. Namun ujian ini mengukur satu perilaku yang dipengaruhi ingatan, kebiasaan, dan perhatian. Hasilnya bisa menunjukkan celah dalam cara kamu dirawat, sementara arti keberadaanmu memiliki ukuran yang jauh lebih luas.',
'Ujian kasih yang dirahasiakan dapat menyimpan informasi yang dibutuhkan orang lain untuk merawatmu.',
'Kamu mungkin merasa bahwa meminta seseorang mengingat akan mengurangi arti perhatiannya. Anggapan itu menempatkan spontanitas sebagai bukti kasih yang paling sah. Coba pertimbangkan nilai dari seseorang yang mendengar permintaanmu lalu sungguh menepatinya. Membuat kebutuhanmu terbaca memberi kesempatan menilai kesediaan mereka secara lebih adil. Kamu tetap boleh memperhatikan ketidakpedulian yang berulang setelah keinginanmu disampaikan dengan jelas dan dalam keadaan aman bagi dirimu.',
'Pilih dua orang yang kepeduliannya penting bagimu. Ceritakan arti hari itu dan usulkan satu ritual konkret untuk tahun depan. Hari ini, ajak satu orang merayakan sesuatu yang sederhana dan spesifik. Setelahnya, nilai hubungan melalui pola kehadiran, bantuan, dan ketertarikan yang nyata, bersama kebiasaan mengingat tanggal.',
'Apakah kepedulian kehilangan artinya jika seseorang belajar cara memberikannya langsung darimu?',
'Diingat adalah satu bahasa rasa memiliki; kamu boleh mengajarkan dialekmu.'
]),
chapter(9,2,'the-unreceived-apology','apology maaf resentment marah dendam justice keadilan',[
'The Unreceived Apology','Someone who caused you immense pain continues living happily while you are still dealing with the consequences.',
'Their apparent happiness cannot settle the moral account of what happened.',
'You may search their life for evidence that the world has understood your injury. If they suffer, perhaps the harm was real; if they prosper, perhaps your pain has been dismissed. This makes their circumstances a court with no reliable procedure. Their public life offers little access to accountability. The wrong can remain a wrong while your recovery proceeds through support, protection, and whatever legitimate avenues of redress are available.',
'Waiting for acknowledgment can give the person who harmed you authority over when your life resumes.',
'An apology could name reality and return responsibility to its proper place. Wanting one is understandable. The difficulty begins when every next step requires their cooperation. You can preserve a truthful account without requiring them to endorse it. Recovery need not imply reconciliation, forgiveness, or abandoning a justified claim. It can mean building a life in which their refusal occupies less of your daily decision-making.',
'Write the acknowledgment you wish to receive, including the specific act and its consequences. Mark which needs it would meet: validation, restitution, safety, or closure. Identify one independent route toward each available need. If formal reporting or compensation may matter, preserve relevant records and seek qualified advice before deciding how to proceed.',
'Can justice remain a commitment in your life without becoming the condition for every future moment of peace?',
'Your recovery is allowed to begin before their conscience arrives.'
],[
'Permintaan Maaf yang Tak Kunjung Datang','Orang yang sangat melukaimu tampak hidup bahagia sementara kamu masih menanggung akibat perbuatannya.',
'Kebahagiaan yang tampak dalam hidupnya memiliki keterbatasan sebagai putusan moral atas kejadian itu.',
'Kamu mungkin memeriksa hidupnya untuk mencari bukti bahwa dunia memahami lukamu. Jika ia menderita, barangkali kesalahan itu diakui; jika ia berhasil, kesedihanmu terasa dikesampingkan. Dengan begitu, keadaannya menjadi pengadilan tanpa tata cara yang dapat diandalkan. Kehidupan publiknya memberi sedikit akses pada pertanggungjawaban. Kesalahan tetap dapat disebut sebagai kesalahan sambil pemulihanmu bergerak melalui dukungan, perlindungan, serta jalur penyelesaian yang sah dan tersedia.',
'Menunggu pengakuan dapat memberi orang yang melukaimu wewenang menentukan kapan hidupmu boleh berjalan lagi.',
'Permintaan maaf dapat menamai kenyataan dan mengembalikan tanggung jawab ke tempatnya. Keinginan menerimanya sangat dapat dipahami. Kesulitan muncul ketika setiap langkah berikutnya membutuhkan kerja samanya. Kamu dapat mempertahankan catatan yang jujur tanpa meminta ia menyetujuinya. Pemulihan memiliki bentuk sendiri, termasuk jarak, perlindungan, dan tuntutan yang tetap sah. Hidup bisa dibangun agar penolakannya mengambil bagian yang lebih kecil dalam keputusanmu setiap hari.',
'Tulis pengakuan yang ingin kamu dengar, lengkap dengan perbuatan dan akibatnya. Tandai kebutuhan yang akan dipenuhi: validasi, ganti rugi, keselamatan, atau penutupan. Cari satu jalur mandiri bagi setiap kebutuhan yang mungkin dipenuhi. Jika pelaporan resmi atau kompensasi relevan, simpan catatan yang berkaitan dan mintalah nasihat profesional sebelum menentukan langkah.',
'Bisakah keadilan tetap menjadi komitmen hidupmu tanpa menjadi syarat bagi setiap kesempatan merasakan damai?',
'Pemulihanmu boleh dimulai sebelum hati nuraninya tiba.'
]),
chapter(10,2,'the-ungrateful-recipient','ungrateful gratitude kebaikan dimanfaatkan helped generosity',[
'The Ungrateful Recipient','Someone you helped through the most difficult period of their life eventually turns against you.',
'Your generosity retains its moral meaning even when its recipient behaves badly.',
'You may want to retrieve every hour, favor, and sacrifice, as though their later behavior has contaminated the original act. The help you gave still relieved a real difficulty at a real moment. Their conduct now belongs to their responsibility. You can judge it clearly and limit further access. The past generosity need not become foolish merely because its recipient proved capable of causing you pain.',
'Unspoken expectations can turn a gift into a contract only one person knows exists.',
'You may have hoped your help would purchase enduring loyalty or immunity from disagreement. That hope deserves examination alongside their actual misconduct. A recipient can owe basic respect without owing permanent allegiance. Distinguish betrayal from a refusal to remain indebted, and distinguish both from an ordinary conflict. This scrutiny preserves accountability while helping you give in ways that do not require hidden repayment to remain bearable.',
'List the concrete harm separately from the repayment you expected. For each future request, choose explicitly: gift, exchange, loan, or refusal. State any conditions before providing help. For the present conflict, set one boundary addressing the actual behavior, such as ending access to your money or declining abusive messages.',
'What does generosity become when the giver needs the recipient to remain grateful forever?',
'A gift can remain good after the relationship that carried it has changed.'
],[
'Kebaikan yang Dibalas Luka','Seseorang yang kamu bantu melewati masa tersulitnya akhirnya berbalik menyakitimu.',
'Kebaikanmu tetap memiliki makna moral ketika penerimanya memilih perilaku yang melukai.',
'Kamu mungkin ingin menarik kembali setiap waktu, bantuan, dan pengorbanan, seakan perilakunya kini mencemari tindakanmu dahulu. Bantuan itu tetap pernah meringankan kesulitan yang nyata pada saat yang nyata. Perilakunya sekarang merupakan tanggung jawabnya sendiri. Kamu dapat menilainya dengan jelas lalu membatasi akses berikutnya. Kemurahan hati masa lalu memiliki artinya sendiri, bahkan ketika penerimanya kemudian memperlihatkan kapasitas untuk menyebabkan luka yang sebelumnya sulit kamu bayangkan.',
'Harapan yang disimpan diam-diam dapat mengubah pemberian menjadi kontrak yang hanya diketahui satu pihak.',
'Kamu mungkin berharap bantuanmu menjamin kesetiaan selamanya atau melindungimu dari perbedaan pendapat. Harapan itu layak diperiksa bersama kesalahan yang benar-benar ia lakukan. Penerima bantuan tetap wajib menghormati orang lain, sementara kesetiaan abadi memiliki persoalan tersendiri. Bedakan pengkhianatan, keinginan bebas dari utang budi, dan konflik biasa. Pemeriksaan ini menjaga pertanggungjawaban sekaligus membantumu memberi dengan syarat yang lebih jujur dan sanggup kamu tanggung.',
'Pisahkan daftar kerugian konkret dari balasan yang kamu harapkan. Untuk permintaan berikutnya, tentukan secara jelas: pemberian, pertukaran, pinjaman, atau penolakan. Sampaikan syarat sebelum membantu. Dalam konflik sekarang, tetapkan satu batas yang menanggapi perilaku nyata, misalnya menghentikan akses pada uangmu atau membatasi pesan yang merendahkan.',
'Menjadi apakah kemurahan hati ketika pemberinya membutuhkan penerima untuk terus merasa berutang selamanya?',
'Sebuah pemberian dapat tetap baik setelah hubungan yang membawanya berubah.'
]),
chapter(11,2,'the-public-humiliation','humiliation malu dipermalukan public shame embarrassment dignity',[
'The Public Humiliation','Someone humiliates you in front of people whose opinions you deeply value.',
'An audience makes an insult louder without making it more authoritative.',
'The room seems to turn into a single judgment, and you may begin viewing yourself through the humiliator’s words. Yet everyone present brings a different interpretation; some may be noticing the cruelty more than the target. Your dignity does not depend on delivering a brilliant response under pressure. The person who chose to degrade you remains responsible for that act, even if you froze, laughed along, or left.',
'The wish to restore your reputation can tempt you to repeat the same public spectacle.',
'A devastating comeback promises to reverse the hierarchy and make everyone witness your recovery. It can also preserve the humiliator’s rules: someone must be diminished for someone else to stand upright. Ask which outcome you actually need—correction of a false statement, protection from repeated behavior, or support from a person who matters. Each may require a quieter and more precise response than winning the room.',
'Give yourself a pause before responding. Prepare one sentence: “That comment is degrading. I want us to address the issue respectfully.” If a factual correction is needed, make it briefly. Afterward, speak privately with one trusted witness and document the incident if it may be part of a workplace or other repeated pattern. Seek support if confronting the person could be unsafe.',
'What would defending your dignity look like if the audience never gave you the satisfaction of applause?',
'You can leave a room without leaving your dignity inside it.'
],[
'Dipermalukan di Depan Umum','Seseorang mempermalukanmu di hadapan orang-orang yang pendapatnya sangat kamu hargai.',
'Kehadiran penonton memperkeras hinaan tanpa menambah kewenangannya atas dirimu.',
'Ruangan terasa berubah menjadi satu putusan, lalu kamu mulai memandang dirimu melalui ucapan orang yang merendahkanmu. Padahal setiap orang membawa tafsir berbeda; sebagian mungkin lebih memperhatikan kekejaman perilakunya. Martabatmu memiliki keberadaan sendiri terlepas dari kecakapanmu menjawab di bawah tekanan. Orang yang memilih mempermalukan tetap bertanggung jawab atas tindakannya, termasuk ketika kamu membeku, ikut tertawa, atau pergi karena saat itu hanya itulah yang sanggup kamu lakukan.',
'Keinginan memulihkan nama baik dapat menggodamu mengulang pertunjukan penghinaan yang sama.',
'Balasan telak menjanjikan pembalikan posisi dan kesaksian publik atas pemulihanmu. Balasan itu juga bisa mempertahankan aturan pelaku: seseorang harus direndahkan agar orang lain berdiri tegak. Tanyakan hasil yang sungguh kamu perlukan—koreksi informasi, perlindungan dari pengulangan, atau dukungan orang yang penting bagimu. Masing-masing mungkin membutuhkan respons yang lebih tenang dan presisi daripada memenangkan perhatian seluruh ruangan dalam satu percakapan yang menegangkan.',
'Beri dirimu jeda. Siapkan satu kalimat: “Ucapan itu merendahkan. Aku ingin persoalan ini dibahas dengan hormat.” Jika fakta perlu diluruskan, sampaikan singkat. Setelahnya, bicaralah dengan satu saksi tepercaya dan catat kejadian bila mungkin menjadi pola di tempat kerja atau lingkungan lain. Cari dukungan jika menghadapi pelaku berisiko bagi keselamatanmu.',
'Bagaimana bentuk pembelaan atas martabatmu jika penonton sama sekali enggan memberikan tepuk tangan?',
'Kamu dapat meninggalkan sebuah ruangan sambil membawa martabatmu tetap utuh.'
]),
chapter(12,2,'the-misunderstood-self','gossip rumors fitnah disalahpahami reputation misunderstood narrative',[
'The Misunderstood Self','People construct an inaccurate narrative about your character from misleading information.',
'Being misrepresented can deprive you of a fair hearing before you ever speak.',
'Other people’s stories influence whose explanations are believed and whose actions are interpreted generously. Your distress may concern actual consequences as well as the wish to be liked. Take those consequences seriously. At the same time, a circulating account has limits as a description of you. Your task is to decide where a correction can protect something concrete and where repeated explanation merely supplies more material to an unwilling audience.',
'Complete control over your reputation would require complete control over everyone else’s interpretation.',
'The demand to be understood by every person can turn your life into a continuous appeal. Even accurate information encounters loyalties, assumptions, and limited attention. Choose an audience according to its responsibilities and influence. Someone deciding your employment has a different claim on your explanation from a distant acquaintance enjoying gossip. Selective clarification lets you defend your interests while keeping room to live beyond the controversy.',
'Draw three circles: people with decision-making power, people with mutual trust, and spectators. Prepare one factual correction with relevant evidence for the first circle. Speak personally to the second where helpful. Limit engagement with the third. If threats, defamation, or employment consequences arise, preserve records and seek appropriate professional guidance.',
'How much of your life should you spend correcting a story whose authors benefit from refusing the correction?',
'You can protect the truth without making every listener your jury.'
],[
'Diri yang Disalahpahami','Orang-orang membentuk cerita yang keliru tentang karaktermu dari informasi yang menyesatkan.',
'Disalahgambarkan dapat membuatmu kehilangan kesempatan didengar secara adil bahkan sebelum berbicara.',
'Cerita orang lain memengaruhi penjelasan siapa yang dipercaya dan tindakan siapa yang ditafsirkan dengan murah hati. Kegelisahanmu mungkin menyangkut akibat nyata sekaligus keinginan untuk disukai. Tanggapi akibat tersebut dengan serius. Pada saat yang sama, cerita yang beredar memiliki keterbatasan sebagai gambaran tentang dirimu. Tugasmu ialah menentukan di mana koreksi dapat melindungi sesuatu yang konkret dan di mana penjelasan berulang justru memperpanjang keterlibatan dengan pendengar yang enggan memahami.',
'Kendali penuh atas reputasi akan menuntut kendali penuh atas tafsir setiap orang.',
'Tuntutan untuk dipahami semua orang dapat mengubah hidupmu menjadi rangkaian banding tanpa akhir. Informasi akurat pun bertemu kesetiaan, prasangka, dan perhatian yang terbatas. Pilih pendengar berdasarkan tanggung jawab dan pengaruhnya. Orang yang memutuskan pekerjaanmu memiliki kepentingan berbeda dari kenalan jauh yang menikmati gosip. Klarifikasi selektif memungkinkan kamu membela kepentingan sambil mempertahankan ruang untuk hidup melampaui kontroversi yang sedang dibangun tentang karaktermu.',
'Gambar tiga lingkaran: pemegang keputusan, orang dengan kepercayaan timbal balik, dan penonton. Siapkan satu koreksi faktual beserta bukti relevan bagi lingkaran pertama. Bicaralah secara personal kepada lingkaran kedua bila membantu. Batasi keterlibatan dengan lingkaran ketiga. Jika muncul ancaman, pencemaran nama baik, atau dampak pekerjaan, simpan catatan dan cari arahan profesional yang tepat.',
'Berapa banyak hidupmu layak dihabiskan untuk membetulkan cerita yang pengarangnya memperoleh keuntungan dari menolak koreksi?',
'Kamu dapat menjaga kebenaran tanpa menjadikan setiap pendengar sebagai juri.'
]),
chapter(13,2,'the-moral-injury','integrity moral ethics integritas prinsip whistleblowing conscience',[
'The Moral Injury','A decision you made according to your principles costs you something valuable.',
'The cost of a principled decision can be real even when the decision remains right.',
'You may have expected integrity to bring a quieter conscience, then found yourself grieving a job, friendship, or opportunity. Pain does not automatically expose hypocrisy in your values. It may reveal how much the choice demanded. Ethical life sometimes includes losses that deserve to be mourned without being converted into evidence of failure. You can stand behind a decision and still wish the circumstances had offered a less costly path.',
'Conviction deserves review when other people are paying part of its price.',
'A principle can become a refuge from examining consequences. You may call yourself courageous while overlooking avoidable harm to dependents, colleagues, or people with less power. Revisiting the method of your decision need not surrender the value behind it. Ask whether you considered proportion, consultation, and alternative actions. Integrity becomes more substantial when it accepts scrutiny rather than using a morally admirable intention to close the conversation.',
'Write a decision audit: value protected; loss incurred; people affected; alternatives considered; avoidable harms still repairable. Ask a trusted person who can disagree with you to review it. Choose one repair that preserves the principle. Give the loss its own space instead of demanding that moral certainty make it painless.',
'When does fidelity to a principle become an unwillingness to be answerable for its consequences?',
'A clear conscience can still have something to grieve.'
],[
'Harga Sebuah Integritas','Keputusan yang kamu ambil sesuai prinsip membuatmu kehilangan sesuatu yang berharga.',
'Biaya sebuah keputusan berprinsip tetap nyata meski keputusan itu masih dapat dipertanggungjawabkan.',
'Kamu mungkin mengharapkan integritas menghadirkan hati yang tenang, lalu justru berduka atas pekerjaan, persahabatan, atau kesempatan. Rasa sakit dapat memperlihatkan besarnya tuntutan pilihan itu. Kehidupan etis kadang mencakup kehilangan yang layak ditangisi tanpa harus diubah menjadi bukti kegagalan. Kamu dapat tetap mendukung keputusanmu sambil berharap keadaan dahulu menyediakan jalan yang lebih ringan. Kesedihan memberi informasi tentang apa yang berharga dan ikut kamu korbankan.',
'Keyakinan layak diperiksa ketika sebagian harganya dibayar oleh orang lain.',
'Sebuah prinsip dapat menjadi tempat berlindung dari pemeriksaan akibat. Kamu mungkin menyebut dirimu berani sambil melewatkan kerugian yang sebenarnya dapat dicegah bagi keluarga, rekan, atau orang dengan kuasa lebih kecil. Meninjau cara mengambil keputusan tetap memungkinkanmu mempertahankan nilai dasarnya. Tanyakan apakah proporsi, konsultasi, dan pilihan lain sudah dipertimbangkan. Integritas memperoleh bobot ketika bersedia diperiksa serta memberi tempat bagi pengalaman orang yang ikut terdampak.',
'Tulis audit keputusan: nilai yang dijaga; kehilangan yang terjadi; orang yang terdampak; alternatif yang dipertimbangkan; kerugian yang masih dapat diperbaiki. Minta satu orang tepercaya yang mampu berbeda pendapat meninjaunya. Pilih satu perbaikan yang tetap menjaga prinsip. Beri ruang tersendiri bagi kehilangan tanpa menuntut keyakinan moral menghapus rasa sakitnya.',
'Kapan kesetiaan pada prinsip mulai berubah menjadi keengganan bertanggung jawab atas akibatnya?',
'Hati nurani yang jernih tetap dapat memiliki sesuatu untuk ditangisi.'
]),
chapter(14,3,'the-unfair-advantage','iri karier promosi unfair promotion jealous coworker privilege nepotism',[
'The Unfair Advantage','Someone you perceive as less competent receives an opportunity you have worked years to earn.',
'An opportunity reveals a selection system as well as a judgment about a person.',
'You may read the outcome as an official verdict on your ability. Selection can involve visibility, relationships, timing, institutional priorities, and unequal access alongside skill. Naming these conditions makes the event more intelligible without excusing favoritism. Your disappointment may contain both wounded pride and an accurate perception of unfairness. Separate them enough to investigate the process and choose where further effort has a reasonable chance of being recognized.',
'Your account of their incompetence may protect you from examining a skill the system actually rewards.',
'Perhaps they presented their work clearly, built trust, or understood an unstated requirement. These possibilities deserve examination even within an unequal system. Envy can direct attention toward a desired opportunity and toward the capacities needed to reach it. You need not endorse every rule to understand it. Decide which skills you can acquire with integrity and which conditions make another environment a better investment.',
'Request concrete feedback on the selection criteria. Sort what you learn into three columns: develop, make visible, and outside my control. Choose one action from the first two. Set a date to assess whether the institution offers a credible path. If discrimination or misconduct is suspected, document facts and consider appropriate support or reporting channels.',
'How far can you adapt to an unfair system before your adaptation begins to reproduce its unfairness?',
'Learn how the door opens before deciding whether this is your building.'
],[
'Keunggulan yang Terasa Curang','Seseorang yang menurutmu kurang kompeten memperoleh kesempatan yang sudah kamu perjuangkan bertahun-tahun.',
'Sebuah kesempatan memperlihatkan sistem seleksi sekaligus penilaian atas seseorang.',
'Kamu mungkin membaca hasil itu sebagai putusan resmi atas kemampuanmu. Seleksi dapat melibatkan keterlihatan, relasi, waktu, prioritas lembaga, serta akses yang timpang bersama keterampilan. Menamai kondisi ini membuat peristiwa lebih dapat dipahami sambil tetap memberi ruang mengkritik pilih kasih. Kekecewaanmu bisa memuat harga diri yang terluka dan pengamatan ketidakadilan yang tepat. Pisahkan keduanya secukupnya agar kamu dapat meneliti proses dan menentukan tempat usaha berikutnya.',
'Penilaianmu atas kekurangmampuannya mungkin melindungimu dari memeriksa keterampilan yang justru dihargai sistem.',
'Barangkali ia menyampaikan hasil dengan jelas, membangun kepercayaan, atau memahami syarat yang jarang disebutkan. Kemungkinan ini patut diperiksa bahkan di dalam sistem yang timpang. Iri dapat menunjukkan kesempatan yang kamu inginkan beserta kemampuan yang dibutuhkan untuk mencapainya. Memahami aturan memberimu informasi untuk memilih. Tentukan keterampilan yang dapat kamu bangun dengan integritas serta kondisi yang membuat lingkungan lain menjadi tempat investasi tenaga yang lebih masuk akal.',
'Mintalah umpan balik konkret tentang kriteria seleksi. Bagi hasilnya menjadi tiga kolom: dikembangkan, diperlihatkan, dan di luar kendaliku. Pilih satu tindakan dari dua kolom pertama. Tentukan tanggal untuk menilai apakah lembaga ini menawarkan jalur yang masuk akal. Jika ada dugaan diskriminasi atau pelanggaran, catat fakta dan pertimbangkan dukungan atau jalur pelaporan yang sesuai.',
'Sejauh mana kamu dapat menyesuaikan diri dengan sistem yang timpang sebelum penyesuaianmu ikut melanggengkan ketimpangannya?',
'Pelajari cara pintunya terbuka sebelum memutuskan apakah ini gedung yang ingin kamu masuki.'
]),
chapter(15,3,'the-invisible-effort','invisible labor effort capek kerja recognition unpaid burnout usaha',[
'The Invisible Effort','People benefit from your hard work while treating your contributions as something they are entitled to receive.',
'Work that prevents a problem can disappear precisely because it succeeds.',
'The organized household, smooth handover, or calm team meeting may hide the labor that made it possible. Others encounter the outcome as the normal state of the world. Your exhaustion can become harder to explain because the missing evidence is everything that never went wrong. Making the work visible gives people a chance to understand its cost. Recognition begins with an accurate description of what the arrangement requires from you.',
'Being indispensable can become a bargain you continue making at your own expense.',
'You may step in before anyone else has the chance to notice a task or learn it. That habit can offer competence, control, and protection from criticism. The surrounding entitlement remains their responsibility; your automatic rescue may help the arrangement persist. Ask where you can allow a safe inconvenience to become visible. Shared responsibility needs opportunities for other people to encounter both the task and its consequences.',
'For one week, log tasks, time, and who benefits. Choose one recurring task for explicit redistribution. State its full scope, agree on a new owner, and set a review date. Let that person handle it without silently redoing the work. Exclude anything where a lapse could jeopardize a child, dependent, or anyone’s safety.',
'What would you lose, as well as gain, if the system learned to function without your constant rescue?',
'The ease you create for others has a cost someone must be willing to see.'
],[
'Usaha yang Tak Terlihat','Orang menikmati hasil kerja kerasmu sambil menganggap kontribusimu sebagai sesuatu yang otomatis menjadi hak mereka.',
'Pekerjaan yang mencegah masalah dapat menghilang justru karena berhasil.',
'Rumah yang teratur, serah terima yang lancar, atau rapat yang tenang dapat menyembunyikan tenaga di belakangnya. Orang lain menemui hasilnya sebagai keadaan dunia yang sewajarnya. Kelelahanmu sulit dijelaskan karena bukti yang hilang berupa segala sesuatu yang berhasil dicegah. Memperlihatkan pekerjaan memberi orang kesempatan memahami biayanya. Pengakuan bermula dari gambaran akurat tentang apa yang diminta pengaturan ini darimu serta seberapa sering kamu harus mengerjakannya.',
'Menjadi orang yang selalu dibutuhkan dapat berubah menjadi kesepakatan yang terus kamu bayar sendiri.',
'Kamu mungkin turun tangan sebelum orang lain sempat mengenali tugas atau mempelajarinya. Kebiasaan itu bisa memberimu rasa mampu, kendali, dan perlindungan dari kritik. Sikap merasa berhak tetap menjadi tanggung jawab mereka; penyelamatan otomatis darimu mungkin ikut mempertahankan pengaturannya. Cari bagian yang memungkinkan ketidaknyamanan aman terlihat. Pembagian tanggung jawab membutuhkan kesempatan bagi orang lain menemui pekerjaan tersebut beserta akibat praktis yang menyertai pelaksanaannya.',
'Selama satu minggu, catat tugas, waktu, dan penerima manfaatnya. Pilih satu tugas berulang untuk dibagi ulang secara jelas. Jelaskan seluruh lingkupnya, sepakati penanggung jawab baru, dan tetapkan tanggal evaluasi. Biarkan ia mengerjakannya tanpa diam-diam kamu ulang. Kecualikan tugas yang kelalaiannya berisiko bagi anak, tanggungan, atau keselamatan siapa pun.',
'Apa yang akan kamu lepaskan, sekaligus peroleh, jika sistem belajar berjalan tanpa penyelamatanmu setiap saat?',
'Kemudahan yang kamu ciptakan bagi orang lain memiliki harga yang perlu dilihat seseorang.'
]),
chapter(16,3,'the-stolen-credit','credit idea stolen pengakuan dicuri ide boss karya',[
'The Stolen Credit','Someone receives recognition for an idea or piece of work that originated from you.',
'Attribution determines whose future opportunities grow from work already done.',
'The injury extends beyond praise. Credit can become influence, income, and the next invitation. Calling yourself petty for caring obscures those material stakes. Your contribution deserves an accurate public record, and the person claiming it remains responsible for that choice. Assess the power relationship before responding. A useful correction makes your authorship legible to the people who can affect what happens next, without requiring a dramatic confrontation.',
'Protecting your authorship may require changing how you make it observable.',
'Good work sometimes travels farther than the record of who produced it. You may have trusted that quality would carry its own signature. That trust is understandable; institutions often remember what is documented and repeatedly presented. Documentation cannot guarantee fairness, and responsibility for theft stays with the person taking credit. It can still strengthen your ability to establish a contribution and reduce dependence on a private promise of acknowledgment.',
'Preserve dated drafts, messages, and version history. Send a neutral clarification to the relevant audience: “Building on the proposal I developed on [date], here is the next step.” Request specific attribution privately if safe. If the pattern continues, bring the record to an appropriate manager or adviser. For future work, agree on credit and responsibilities before delivery.',
'When visibility is necessary for fair recognition, who bears responsibility for making invisible contributions visible?',
'Your work needs a trail that can speak when you are absent.'
],[
'Pengakuan yang Dicuri','Seseorang memperoleh pengakuan atas ide atau karya yang berasal darimu.',
'Atribusi menentukan masa depan siapa yang tumbuh dari pekerjaan yang sudah selesai.',
'Lukanya melampaui pujian. Pengakuan dapat berubah menjadi pengaruh, penghasilan, dan undangan berikutnya. Menyebut dirimu remeh karena peduli justru mengaburkan akibat material tersebut. Kontribusimu layak memiliki catatan publik yang akurat, dan orang yang mengambilnya tetap bertanggung jawab atas pilihannya. Periksa relasi kuasa sebelum merespons. Koreksi yang berguna membuat kepengaranganmu terbaca oleh orang yang memengaruhi langkah berikutnya dengan cara yang sesuai keadaan dan keselamatanmu.',
'Menjaga kepengarangan mungkin mengharuskanmu mengubah cara kontribusi diperlihatkan.',
'Karya yang baik kadang bergerak lebih jauh daripada catatan pembuatnya. Kamu mungkin percaya bahwa mutu akan membawa tanda tangannya sendiri. Kepercayaan itu dapat dimengerti; lembaga sering mengingat hal yang terdokumentasi dan berulang kali dipresentasikan. Dokumentasi memiliki keterbatasan dalam menjamin keadilan, sementara tanggung jawab pencurian tetap pada pelakunya. Meski begitu, dokumentasi menguatkan kemampuanmu membuktikan kontribusi serta mengurangi ketergantungan pada janji pengakuan yang hanya diucapkan secara pribadi.',
'Simpan draf bertanggal, pesan, dan riwayat versi. Kirim klarifikasi netral kepada pihak relevan: “Melanjutkan proposal yang saya susun pada [tanggal], berikut langkah berikutnya.” Mintalah atribusi spesifik secara pribadi bila aman. Jika berulang, bawa catatan kepada atasan atau penasihat yang sesuai. Untuk karya berikutnya, sepakati atribusi dan tanggung jawab sebelum penyerahan.',
'Ketika keterlihatan diperlukan untuk pengakuan yang adil, siapa yang menanggung tugas memperlihatkan kontribusi tersembunyi?',
'Karyamu membutuhkan jejak yang dapat berbicara saat kamu sedang jauh.'
]),
chapter(17,3,'the-financial-collapse','money debt uang bangkrut kehilangan tabungan financial loss collapse',[
'The Financial Collapse','Years of financial progress disappear within a relatively short period.',
'Losing money can also dismantle the future you thought the money had secured.',
'You may be grieving safety, status, options, and a story about your own competence. A balance sheet records amounts while leaving those meanings uncounted. Separating them helps you understand why an apparently practical problem feels so personal. The losses deserve a sober inventory, alongside recognition that your skills, relationships, and capacity to contribute require their own assessment. A financial event changes your circumstances without containing a complete account of your person.',
'The wish to erase the loss quickly can make the lost amount govern your next risk.',
'You may judge every option by whether it can restore the old balance fast enough. This lets the previous loss set the terms of a new decision. Recovery asks a different question: what can your present resources safely support? Urgency is understandable, especially when essentials are threatened. It also makes independent advice valuable. A plan earns credibility through feasible commitments and protected necessities, rather than its promise to make the past disappear.',
'Create a dated snapshot of available cash, essential expenses, debts, and deadlines. Prioritize immediate housing, food, and safety needs. Before a major new financial commitment, speak with a qualified adviser or appropriate local support service. Set a review time for the plan so constant checking does not become your entire day. Avoid decisions based solely on recouping the lost amount.',
'If you could recover your sense of worth before recovering your money, how might your next decision change?',
'The number has changed. Give the person carrying it room to recover.'
],[
'Keruntuhan Finansial','Kemajuan finansial bertahun-tahun menghilang dalam waktu yang relatif singkat.',
'Kehilangan uang juga dapat meruntuhkan masa depan yang kamu kira sudah diamankannya.',
'Kamu mungkin berduka atas rasa aman, status, pilihan, dan cerita tentang kemampuanmu sendiri. Neraca mencatat jumlah sambil melewatkan seluruh makna itu. Memisahkannya membantu menjelaskan mengapa persoalan yang tampak praktis terasa sangat pribadi. Kerugian layak diinventarisasi dengan jernih, sementara keterampilan, relasi, dan kemampuan berkontribusimu memerlukan penilaian tersendiri. Sebuah peristiwa finansial mengubah keadaan hidup tanpa mampu merangkum keseluruhan dirimu sebagai manusia yang masih memiliki berbagai kapasitas.',
'Keinginan segera menghapus kerugian dapat membuat jumlah yang hilang mengatur risiko berikutnya.',
'Kamu mungkin menilai setiap pilihan berdasarkan kecepatannya mengembalikan saldo lama. Dengan begitu, kehilangan sebelumnya menetapkan syarat keputusan baru. Pemulihan mengajukan pertanyaan berbeda: apa yang dapat ditopang sumber daya sekarang secara aman? Rasa mendesak dapat dipahami, terutama ketika kebutuhan dasar terancam. Keadaan itu sekaligus membuat pendapat independen berharga. Rencana memperoleh kepercayaan melalui komitmen yang layak dijalankan dan kebutuhan yang terlindungi, bukan melalui janji menghapus masa lalu.',
'Buat potret bertanggal tentang uang tersedia, pengeluaran pokok, utang, dan tenggat. Dahulukan tempat tinggal, makanan, dan keselamatan. Sebelum komitmen finansial besar yang baru, bicaralah dengan penasihat berkualifikasi atau layanan dukungan setempat yang sesuai. Tetapkan waktu meninjau rencana agar pemeriksaan terus-menerus memiliki batas. Hindari keputusan yang semata-mata didorong keinginan mengembalikan jumlah yang hilang.',
'Jika rasa berhargamu pulih sebelum uangmu kembali, bagaimana keputusan berikutnya mungkin berubah?',
'Angkanya berubah. Beri manusia yang membawanya ruang untuk pulih.'
]),
chapter(18,3,'the-rejected-potential','rejection rejected ditolak gagal application audition university potential',[
'The Rejected Potential','A person or institution you deeply admire rejects you after you have given your best effort.',
'A selection decision answers a narrower question than the one your identity is asking.',
'The decision may concern a particular role, limited places, present priorities, or the judgment of a few people. You hear something more comprehensive: this is the ceiling of what I can become. That interpretation grants the selector authority over possibilities they never examined. Your application can have weaknesses worth studying. Its rejection still leaves open the question of how your capacities might develop and where they might find a different use.',
'Admiration can make you surrender the right to evaluate the gatekeeper.',
'You may have spent so long hoping to be chosen that you stopped asking what entry would require of you. Prestige can conceal a poor fit between your values and the institution’s daily life. Rejection offers an unwelcome moment to examine that fit. Keep the useful feedback while inspecting the object of your ambition. An admired place can remain excellent and still be only one possible setting for your work.',
'Write the actual reasons given, then label every additional conclusion as your inference. Request actionable feedback if available. Design one small test of a relevant skill outside the institution: a project, portfolio piece, or conversation with a different practitioner. Identify two alternative routes toward the underlying work you wanted to do there.',
'How much of your desire belongs to the work itself, and how much belongs to being selected by someone you admire?',
'A closed application is an incomplete account of an unfolding person.'
],[
'Potensi yang Ditolak','Seseorang atau lembaga yang sangat kamu kagumi menolakmu setelah kamu memberikan usaha terbaik.',
'Keputusan seleksi menjawab pertanyaan yang lebih sempit daripada pertanyaan yang diajukan identitasmu.',
'Keputusan itu mungkin menyangkut peran tertentu, tempat terbatas, prioritas saat ini, atau penilaian beberapa orang. Kamu mendengar sesuatu yang lebih menyeluruh: inilah batas kemampuanmu berkembang. Tafsir itu memberi penyeleksi kewenangan atas kemungkinan yang bahkan belum diperiksanya. Lamaranmu dapat memiliki kelemahan yang layak dipelajari. Penolakannya tetap menyisakan pertanyaan terbuka tentang bagaimana kapasitasmu berkembang serta tempat lain yang mungkin membutuhkan kegunaannya dengan cara yang belum kamu bayangkan.',
'Kekaguman dapat membuatmu menyerahkan hak untuk menilai penjaga pintu.',
'Kamu mungkin begitu lama berharap dipilih hingga berhenti menanyakan tuntutan dari kehidupan di dalamnya. Prestise dapat menyembunyikan ketidakcocokan antara nilai pribadimu dan keseharian lembaga. Penolakan memberi jeda yang menyakitkan untuk memeriksa kecocokan tersebut. Simpan masukan yang berguna sambil meneliti kembali tujuan ambisimu. Tempat yang kamu kagumi dapat tetap unggul sekaligus menjadi satu dari berbagai lingkungan yang mungkin menampung pekerjaan dan pertumbuhanmu di masa depan.',
'Tulis alasan yang benar-benar diberikan, lalu tandai kesimpulan tambahan sebagai tafsirmu sendiri. Mintalah masukan yang dapat ditindaklanjuti bila tersedia. Rancang satu uji keterampilan di luar lembaga: proyek, bagian portofolio, atau percakapan dengan praktisi lain. Temukan dua jalur alternatif menuju pekerjaan mendasar yang ingin kamu lakukan di sana.',
'Seberapa besar keinginanmu tertuju pada pekerjaannya, dan seberapa besar tertuju pada pengalaman dipilih seseorang yang kamu kagumi?',
'Lamaran yang ditutup memberi gambaran terbatas tentang manusia yang terus berkembang.'
]),
chapter(19,4,'the-biological-clock','milestone marriage baby clock umur usia terlambat menikah children timeline',[
'The Biological Clock','People around you reach major life milestones while your own life seems to move considerably slower.',
'A shared calendar can disguise a borrowed definition of a good life.',
'Engagements, children, homes, and promotions appear as checkpoints in a race everyone supposedly entered. Their visibility can make your less public forms of growth seem absent. Ask which milestones you actually want and which mainly promise relief from being questioned. Your preferences may include conventional goals, and those goals deserve serious planning. The useful distinction concerns authorship: whose reasons are organizing your urgency, and what life would those reasons produce?',
'Personal timing still takes place inside a world of real constraints.',
'You may comfort yourself with unlimited possibility while postponing a decision whose options change with time. Some paths involve practical, relational, financial, or biological limits. Naming them can support agency without turning life into a competition. If fertility or health is part of the question, seek individualized clinical guidance rather than relying on a social timeline. Freedom includes making informed choices about trade-offs you would prefer not to face.',
'Choose one milestone that concerns you. Separate desire, social pressure, and factual constraints on a page. Identify the information you actually need and a qualified source for it. Set one decision date that allows time for inquiry. Choose a small present action, such as a conversation or appointment, without treating it as a commitment to the entire path.',
'How can you honor a genuine time limit without allowing other people’s schedules to become your identity?',
'Choose a life before you choose its deadline.'
],[
'Perlombaan dengan Waktu','Orang di sekitarmu mencapai tonggak besar kehidupan sementara hidupmu terasa bergerak jauh lebih lambat.',
'Kalender bersama dapat menyamarkan definisi hidup baik yang kamu pinjam dari orang lain.',
'Pertunangan, anak, rumah, dan promosi tampak sebagai pos dalam lomba yang seolah diikuti semua orang. Keterlihatannya membuat pertumbuhanmu yang lebih sunyi terasa absen. Tanyakan tonggak mana yang sungguh kamu inginkan dan mana yang terutama menjanjikan kelegaan dari pertanyaan orang. Keinginanmu boleh mencakup tujuan konvensional, dan tujuan itu layak direncanakan serius. Persoalan pentingnya ialah kepengarangan: alasan siapa yang mengatur desakanmu, dan kehidupan seperti apa yang dihasilkannya?',
'Waktu pribadi tetap berlangsung di dunia yang memiliki keterbatasan nyata.',
'Kamu mungkin menenangkan diri dengan kemungkinan tanpa batas sambil menunda keputusan yang pilihannya berubah seiring waktu. Beberapa jalan memiliki batas praktis, relasional, finansial, atau biologis. Menamainya dapat memperkuat kendali tanpa menjadikan hidup sebuah perlombaan. Jika kesuburan atau kesehatan termasuk persoalannya, cari arahan klinis yang disesuaikan dengan keadaanmu. Kebebasan juga mencakup keputusan terinformasi tentang pertukaran yang sebenarnya ingin kamu hindari karena terasa berat atau menyakitkan.',
'Pilih satu tonggak yang membuatmu gelisah. Pisahkan keinginan, tekanan sosial, dan batas faktual pada satu halaman. Tentukan informasi yang dibutuhkan beserta sumber berkualifikasinya. Tetapkan tanggal keputusan yang memberi waktu untuk mencari tahu. Pilih tindakan kecil sekarang, misalnya percakapan atau konsultasi, tanpa menganggapnya komitmen atas seluruh jalan tersebut.',
'Bagaimana kamu dapat menghormati batas waktu yang nyata sambil menjaga identitasmu tetap lebih luas daripada jadwal orang lain?',
'Pilih kehidupan yang ingin kamu jalani sebelum memilih tenggatnya.'
]),
chapter(20,4,'the-sunk-cost','sunk cost regret investasi waktu salah arah career change menyerah',[
'The Sunk Cost','You realize you have invested years of time, energy, and money in a direction that no longer serves your life.',
'The past investment cannot receive a refund from your future.',
'You may continue because leaving would seem to declare the previous years wasted. Yet another year can only add a new cost; it cannot retroactively guarantee the wisdom of the first decision. Your history may contain skills, relationships, and evidence that still matter. Evaluate the next step using the conditions you face now. What has already been spent belongs in the account of your life, rather than automatically on the invoice for its continuation.',
'The desire for a clean break can conceal obligations and possibilities worth preserving.',
'Once you recognize a sunk cost, departure may feel like the only intellectually honest response. Some past investments still produce future benefits, and some exits create real new costs for you or others. Distinguish irrecoverable expenditure from transferable value, current obligations, and genuine prospects. You can change direction gradually, renegotiate a role, or run a limited experiment. Sound judgment deserves more options than total persistence or total demolition.',
'Compare three options: continue unchanged, modify, and leave. For each, write only future costs, likely benefits, obligations, and reversible first steps. Keep past expenditure in a separate box. Ask what you would choose if entering the situation today with your current knowledge. Test the most promising alternative on a small scale before a major irreversible commitment.',
'What part of your history would remain meaningful if you stopped trying to justify the decision that began it?',
'Years already given need not become years still owed.'
],[
'Investasi pada Arah yang Keliru','Kamu menyadari bahwa bertahun-tahun waktu, tenaga, dan uang tertanam pada arah yang sudah menjauh dari kebutuhan hidupmu.',
'Investasi masa lalu memiliki keterbatasan untuk memperoleh pengembalian dari masa depanmu.',
'Kamu mungkin bertahan karena pergi terasa seperti menyatakan tahun-tahun sebelumnya sia-sia. Namun tahun berikutnya hanya menambah biaya baru; ia memiliki kemampuan terbatas untuk membenarkan keputusan pertama. Sejarahmu dapat menyimpan keterampilan, relasi, dan bukti yang masih berharga. Nilai langkah berikutnya berdasarkan keadaan sekarang. Apa yang sudah diberikan menjadi bagian dari catatan hidupmu, sementara tuntutan melanjutkan perlu memperoleh alasannya sendiri dari kemungkinan yang masih tersedia.',
'Keinginan memutus semuanya dapat menyembunyikan kewajiban dan kemungkinan yang masih layak dijaga.',
'Setelah mengenali biaya hangus, pergi mungkin terasa sebagai satu-satunya respons yang jujur secara intelektual. Sebagian investasi lama masih menghasilkan manfaat ke depan, dan sebagian jalan keluar menimbulkan biaya baru bagi dirimu atau orang lain. Bedakan pengeluaran yang sudah lewat dari nilai yang dapat dialihkan, kewajiban sekarang, dan prospek nyata. Kamu dapat berganti arah bertahap, merundingkan peran, atau menjalankan eksperimen terbatas sebelum menentukan bentuk perubahan yang lebih besar.',
'Bandingkan tiga pilihan: lanjut seperti sekarang, ubah, dan tinggalkan. Untuk masing-masing, tulis biaya ke depan, manfaat yang mungkin, kewajiban, dan langkah awal yang dapat dibatalkan. Tempatkan pengeluaran masa lalu dalam kotak terpisah. Tanyakan pilihanmu jika baru masuk hari ini dengan pengetahuan sekarang. Uji alternatif menjanjikan secara kecil sebelum komitmen besar yang sulit dibalik.',
'Bagian mana dari sejarahmu yang tetap bermakna jika kamu berhenti mencoba membenarkan keputusan yang mengawalinya?',
'Tahun-tahun yang sudah diberikan boleh berhenti menjadi tahun-tahun yang masih terutang.'
]),
chapter(21,4,'the-irreversible-mistake','mistake regret penyesalan kesalahan irreversible guilty bersalah',[
'The Irreversible Mistake','A single decision you made permanently alters the trajectory of your life.',
'Responsibility becomes useful when it identifies what can still be repaired.',
'You may replay the moment until every alternative feels more vivid than your actual life. The imagined version has the advantage of containing no subsequent complications. Your present contains consequences, obligations, and incomplete information. A truthful account must include what you knew then as well as what you know now. Where harm was yours to cause, acknowledgment matters. Endless self-prosecution can consume the attention that repair, restitution, and changed conduct require.',
'Calling yourself permanently ruined can become a way to avoid the uncertainty of beginning again.',
'A final sentence about your character offers a terrible kind of certainty. If you are beyond redemption, there is nothing left to attempt and no new failure to risk. Reconstruction asks more of you: specific apologies, sustained changes, and a future whose meaning remains undecided. Other people may retain anger or distance. You can respect their choices while refusing to make your worst decision the sole author of every remaining one.',
'Make a repair map with four areas: consequences I can change; harms I can acknowledge; support I need; facts I must learn to live with. Choose one concrete repair with a realistic date. Seek qualified guidance where legal, medical, or safety consequences are involved. Avoid contacting an affected person if doing so would violate their boundaries or create further harm.',
'What would taking full responsibility look like if punishing yourself were no longer accepted as a substitute for repair?',
'An irreversible past still leaves you responsible for an unfinished future.'
],[
'Kesalahan yang Mengubah Segalanya','Satu keputusanmu mengubah arah hidup secara permanen.',
'Tanggung jawab menjadi berguna ketika menunjukkan apa yang masih dapat diperbaiki.',
'Kamu mungkin memutar ulang kejadian sampai setiap alternatif terasa lebih hidup daripada hidupmu sekarang. Versi bayangan memiliki keuntungan karena kerumitan sesudahnya belum pernah terjadi. Masa kini membawa akibat, kewajiban, dan informasi yang terbatas. Catatan jujur perlu memuat pengetahuanmu dahulu bersama pengetahuan sekarang. Jika kamu menyebabkan kerugian, pengakuan penting diberikan. Pengadilan diri tanpa akhir dapat menghabiskan perhatian yang dibutuhkan perbaikan, pemulihan kerugian, serta perubahan perilaku yang sungguh dapat diamati.',
'Menyebut dirimu rusak selamanya dapat menghindarkanmu dari ketidakpastian memulai kembali.',
'Vonis terakhir tentang karakter memberi kepastian yang menyakitkan. Jika dirimu sudah dianggap habis, upaya baru kehilangan tempat dan risiko gagal kembali dapat dihindari. Membangun ulang meminta lebih banyak: permintaan maaf spesifik, perubahan berkelanjutan, dan masa depan yang maknanya masih terbuka. Orang lain boleh mempertahankan kemarahan atau jarak. Kamu dapat menghormati pilihan itu sambil tetap mengambil tanggung jawab atas keputusan-keputusan berikutnya yang belum kamu jalani.',
'Buat peta pemulihan empat bagian: akibat yang dapat kuubah; kerugian yang dapat kuakui; dukungan yang kubutuhkan; fakta yang perlu kuterima. Pilih satu perbaikan konkret dengan tanggal realistis. Cari arahan berkualifikasi jika ada konsekuensi hukum, medis, atau keselamatan. Hormati batas pihak terdampak; hubungi mereka hanya bila sesuai dan aman.',
'Bagaimana bentuk tanggung jawab penuh jika menghukum diri sendiri sudah kehilangan kedudukannya sebagai pengganti perbaikan?',
'Masa lalu yang menetap tetap menyisakan tanggung jawab atas masa depan yang belum selesai.'
]),
chapter(22,4,'the-empty-achievement','achievement empty hampa sukses pencapaian meaning purpose ambition',[
'The Empty Achievement','You finally achieve a goal you pursued for years and discover an unexpected sense of emptiness.',
'A goal can organize your days without knowing how you want to live them.',
'The pursuit gave you a sequence: prepare, improve, arrive. Completion removes that structure and exposes questions it kept postponed. Your disappointment may concern the promise attached to success—the belief that one achievement would settle belonging, worth, or meaning. The work can remain valuable while being too narrow to carry those demands. Give yourself time to discover which parts of the pursuit nourished you and which merely kept uncertainty occupied.',
'Expecting fulfillment to feel extraordinary can make ordinary satisfaction difficult to recognize.',
'You may compare your daily emotional life with the imagined climax you rehearsed for years. Quiet pride, relief, and a useful routine can appear inadequate beside that spectacle. Before declaring the achievement hollow, ask whether you have allowed it an ordinary place in your life. Meaning may emerge through what you do with the result, whom it serves, and the relationships it makes possible after the ceremony has ended.',
'For two weeks, postpone choosing a new prestige goal where feasible. Each evening, note one absorbing activity, one meaningful interaction, and one moment you felt useful or alive. Circle recurring conditions. Design a small weekly commitment around one of them. If emptiness persists or interferes with daily functioning, consider appropriate professional support.',
'If your next goal offered no increase in status, what would make it worth pursuing?',
'An achievement can finish its job before your life has found its next question.'
],[
'Kekosongan di Balik Pencapaian','Kamu akhirnya meraih tujuan yang dikejar bertahun-tahun lalu menemukan kehampaan yang mengejutkan.',
'Sebuah tujuan dapat mengatur harimu sambil menyisakan pertanyaan tentang cara kamu ingin menjalaninya.',
'Pengejaran memberimu urutan: bersiap, berkembang, tiba. Penyelesaian mengangkat struktur itu dan membuka pertanyaan yang selama ini tertunda. Kekecewaanmu mungkin berkaitan dengan janji yang dilekatkan pada sukses—keyakinan bahwa satu pencapaian akan menuntaskan rasa memiliki, harga diri, atau makna. Pekerjaan tersebut tetap dapat berharga sambil memiliki kapasitas terbatas menanggung seluruh tuntutan itu. Beri waktu untuk menemukan bagian pengejaran yang menghidupkanmu serta bagian yang sekadar menyibukkan ketidakpastian.',
'Harapan bahwa kepuasan harus terasa luar biasa dapat membuat ketenangan sehari-hari sulit dikenali.',
'Kamu mungkin membandingkan perasaan harian dengan puncak emosional yang dibayangkan selama bertahun-tahun. Kebanggaan tenang, kelegaan, dan rutinitas berguna tampak kurang memadai di samping pertunjukan itu. Sebelum menyimpulkan pencapaian tersebut kosong, periksa apakah kamu sudah memberinya tempat biasa dalam hidup. Makna dapat tumbuh dari penggunaan hasilnya, orang yang terbantu, dan hubungan yang dimungkinkan sesudah perayaan selesai serta perhatian orang mulai berpindah ke hal lain.',
'Selama dua minggu, tunda memilih tujuan prestise baru bila memungkinkan. Setiap malam, catat satu kegiatan yang menyerap perhatian, satu interaksi berarti, dan satu momen merasa berguna atau hidup. Lingkari kondisi yang berulang. Rancang komitmen mingguan kecil berdasarkan salah satunya. Jika kehampaan menetap atau mengganggu keseharian, pertimbangkan dukungan profesional yang sesuai.',
'Jika tujuan berikutnya menawarkan kenaikan status yang sangat kecil, apa yang tetap membuatnya layak dikejar?',
'Sebuah pencapaian dapat menyelesaikan tugasnya sebelum hidupmu menemukan pertanyaan berikutnya.'
]),
chapter(23,4,'the-unfair-comparison','envy iri comparison bandingkan jealous luck privilege keberuntungan',[
'The Unfair Comparison','Someone effortlessly receives something you have struggled extensively to obtain.',
'Envy can contain a protest against an unequal distribution of difficulty.',
'You may resent having to demonstrate exceptional effort for what another person receives as a starting condition. That perception can be accurate. Acknowledging unequal access protects you from interpreting every gap as a personal deficiency. Your frustration deserves language precise enough to identify the advantage involved. Effort matters, and it operates inside conditions you did not individually design. Recognizing those conditions can inform both collective commitments and more realistic expectations of yourself.',
'Another person’s advantage can become a distraction from discovering what you actually want.',
'The object of envy may grow more desirable because someone else has it with ease. You can become committed to a prize whose main appeal is correcting the comparison. Ask what the thing would provide in your own life, apart from equality with this person. Some desires will survive that question and deserve a plan. Others may reveal a need for fairness, recognition, or rest that the prize itself cannot reliably meet.',
'Name the exact advantage you envy. Finish two sentences: “Having this would allow me to…” and “If nobody knew I had it, I would still want…” Translate the underlying need into one achievable step. Where the inequality is structural, consider one proportionate collective action alongside your personal plan, such as supporting fairer access in your workplace.',
'Can you work toward a fairer world while declining to make every unequal outcome the measure of your day?',
'Another person’s ease deserves context; your desire deserves examination.'
],[
'Perbandingan yang Menyakitkan','Seseorang memperoleh dengan mudah sesuatu yang sudah kamu perjuangkan dengan susah payah.',
'Iri dapat memuat protes atas pembagian kesulitan yang timpang.',
'Kamu mungkin geram karena harus membuktikan usaha luar biasa demi sesuatu yang bagi orang lain sudah menjadi titik awal. Pengamatan itu bisa tepat. Mengakui ketimpangan akses menjagamu dari menafsirkan setiap jarak sebagai kekurangan pribadi. Kekesalanmu layak diberi bahasa yang cukup presisi untuk menyebut keuntungan yang dimaksud. Usaha memiliki arti dan berlangsung dalam keadaan yang dirancang lebih luas dari dirimu. Memahami keadaan tersebut membantu komitmen bersama serta harapan yang lebih realistis.',
'Keuntungan orang lain dapat mengalihkanmu dari memahami apa yang sungguh kamu inginkan.',
'Objek iri mungkin bertambah menarik karena orang lain mendapatkannya dengan mudah. Kamu bisa terikat pada hadiah yang daya tarik utamanya ialah meluruskan perbandingan. Tanyakan kegunaannya dalam hidupmu sendiri, di luar kesetaraan dengan orang tersebut. Sebagian keinginan akan bertahan dan layak dibuatkan rencana. Sebagian lain mengungkap kebutuhan akan keadilan, pengakuan, atau istirahat yang kapasitas pemenuhannya memerlukan jalan berbeda dari hadiah yang sedang kamu perhatikan.',
'Sebutkan keuntungan persis yang membuatmu iri. Lengkapi: “Memiliki ini akan memungkinkanku…” dan “Jika orang lain sama sekali belum tahu aku memilikinya, aku tetap ingin…” Ubah kebutuhan dasarnya menjadi satu langkah terjangkau. Jika ketimpangannya struktural, pertimbangkan tindakan kolektif yang proporsional bersama rencana pribadi, misalnya mendukung akses kesempatan yang lebih adil di tempat kerja.',
'Bisakah kamu mengupayakan dunia yang lebih adil sambil membiarkan harimu memiliki ukuran yang lebih luas daripada setiap hasil yang timpang?',
'Kemudahan orang lain layak diberi konteks; keinginanmu layak diperiksa.'
]),
chapter(24,4,'the-uncertain-future','anxiety uncertain cemas masa depan uncertainty takut control perubahan',[
'The Uncertain Future','Everything that previously gave you a sense of security suddenly becomes uncertain.',
'You may be grieving predictability as much as fearing a particular outcome.',
'A familiar job, relationship, or home can quietly become a promise that tomorrow will resemble today. When that promise breaks, every decision seems to require knowledge you cannot obtain. Separate what has actually changed from what has become imaginable. Both can feel urgent; they call for different responses. Concrete threats need plans and support. An unlimited catalogue of possible disasters needs boundaries on how much of your present it can occupy.',
'Certainty can become a prerequisite that prevents you from taking the actions that create information.',
'You may wait to feel sure before making a call, submitting an application, or trying a temporary arrangement. Yet some knowledge becomes available only through a bounded attempt. The aim is to choose a step whose cost you can tolerate and whose result will teach you something. This leaves room for caution, especially around irreversible risks. Adaptability grows through a sequence of informed revisions, rather than one perfectly secure forecast.',
'Use three horizons: the next 24 hours, the next month, and later. Put essential tasks in the first; reversible experiments and support requests in the second; unanswered questions in the third. Choose one small information-gathering action today. Set a specific time to review the longer questions so they receive attention without taking over every hour.',
'What kind of safety can you build when a guarantee about the future remains unavailable?',
'You can make a faithful next step without possessing the entire map.'
],[
'Masa Depan yang Tak Pasti','Segala sesuatu yang dahulu memberimu rasa aman tiba-tiba menjadi serba belum jelas.',
'Kamu mungkin sedang berduka atas kepastian sekaligus takut pada sebuah hasil tertentu.',
'Pekerjaan, hubungan, atau rumah yang akrab dapat diam-diam menjadi janji bahwa esok menyerupai hari ini. Ketika janji itu runtuh, setiap keputusan terasa membutuhkan pengetahuan yang sulit diperoleh. Pisahkan perubahan yang sudah nyata dari kemungkinan yang kini terbayangkan. Keduanya dapat terasa mendesak dan membutuhkan respons berbeda. Ancaman konkret memerlukan rencana serta dukungan. Daftar bencana yang terus bertambah membutuhkan batas atas bagian masa kini yang boleh diambilnya dari perhatianmu.',
'Kepastian dapat menjadi syarat yang justru menghalangimu melakukan tindakan pembuka informasi.',
'Kamu mungkin menunggu yakin sebelum menelepon, melamar, atau mencoba pengaturan sementara. Padahal sebagian pengetahuan baru tersedia melalui percobaan terbatas. Pilih langkah dengan biaya yang dapat ditanggung serta hasil yang memberimu pembelajaran. Kehati-hatian tetap memperoleh tempat, terutama pada risiko yang sulit dibalik. Keluwesan tumbuh melalui urutan penyesuaian berdasarkan informasi, dan setiap penyesuaian dapat membantu memperjelas pilihan yang beberapa waktu sebelumnya masih terlalu kabur untuk dinilai.',
'Gunakan tiga rentang: 24 jam berikutnya, satu bulan berikutnya, dan nanti. Letakkan tugas pokok pada rentang pertama; eksperimen yang dapat dibalik dan permintaan dukungan pada rentang kedua; pertanyaan terbuka pada rentang ketiga. Pilih satu tindakan pencari informasi hari ini. Tetapkan waktu khusus meninjau pertanyaan besar agar perhatianmu memiliki ritme yang dapat dijalani.',
'Rasa aman seperti apa yang dapat kamu bangun ketika jaminan tentang masa depan tetap belum tersedia?',
'Kamu dapat mengambil langkah yang dapat dipercaya sebelum memiliki seluruh petanya.'
]),
chapter(25,4,'the-unlived-life','meaning mortality survival hidup bertahan rutinitas existential unlived life',[
'The Unlived Life','You look back and realize most of your time has gone into surviving, fulfilling obligations, and repeating routines.',
'A life spent surviving contains effort that the language of wasted time can erase.',
'You may judge earlier years by the experiences they lacked while overlooking what it took to get through them. Work, caregiving, illness, and limited resources can consume the room in which choice might otherwise grow. Recognizing those constraints gives your history a fairer hearing. Your longing for a fuller life also deserves attention. It can express a present need for participation without requiring a contemptuous verdict on the person who carried you here.',
'The fantasy of a completely different life can postpone the life available within this one.',
'A dramatic escape promises to make everything feel real at once. Sometimes substantial change is necessary; sometimes the imagined reinvention becomes another condition you must meet before beginning. Examine the smallest unit of experience you keep postponing: a conversation, a walk, making something, learning a language. Ordinary moments acquire depth through attention and chosen involvement. You can test what feels alive before deciding which larger structures need to change.',
'Choose one hour in the coming week that can safely become yours. Plan a specific experience you have repeatedly postponed, within your actual means. Protect the hour with a practical arrangement, such as asking for help with a duty. Afterward, write what felt present and what obstacle remains. Use that evidence to plan the next small expansion.',
'If your life could never become impressive from the outside, what would make it feel inhabited from within?',
'The life you want to inhabit needs a place in the week you already have.'
],[
'Kehidupan yang Belum Sempat Dihidupi','Saat menoleh ke belakang, kamu menyadari sebagian besar waktu habis untuk bertahan, memenuhi kewajiban, dan mengulang rutinitas.',
'Hidup yang dihabiskan untuk bertahan menyimpan usaha yang dapat terhapus oleh sebutan waktu terbuang.',
'Kamu mungkin menilai tahun-tahun dahulu dari pengalaman yang absen sambil melewatkan tenaga untuk melaluinya. Kerja, pengasuhan, sakit, dan sumber daya terbatas dapat mengambil ruang tempat pilihan seharusnya tumbuh. Mengenali keterbatasan itu memberi sejarahmu kesempatan dinilai dengan lebih adil. Kerinduan akan hidup yang lebih penuh juga patut didengar. Ia dapat menyuarakan kebutuhan masa kini untuk terlibat tanpa menuntut putusan merendahkan atas orang yang sudah membawamu sampai di sini.',
'Bayangan hidup yang sepenuhnya berbeda dapat menunda kehidupan yang tersedia di dalam hidup sekarang.',
'Pelarian dramatis menjanjikan semuanya terasa nyata sekaligus. Kadang perubahan besar memang diperlukan; kadang pembaruan total yang dibayangkan menjadi syarat tambahan sebelum memulai. Periksa satuan pengalaman terkecil yang terus kamu tunda: percakapan, berjalan kaki, membuat sesuatu, belajar bahasa. Momen biasa memperoleh kedalaman lewat perhatian dan keterlibatan yang dipilih. Kamu dapat menguji apa yang terasa hidup sebelum menentukan struktur lebih besar yang perlu diubah agar pengalaman tersebut memperoleh tempat.',
'Pilih satu jam minggu depan yang aman untuk menjadi milikmu. Rencanakan pengalaman spesifik yang berulang kali tertunda, sesuai kemampuan nyata. Lindungi jam itu melalui pengaturan praktis, misalnya meminta bantuan menjalankan satu kewajiban. Sesudahnya, tulis apa yang membuatmu hadir serta hambatan yang masih tersisa. Gunakan bukti itu untuk merencanakan perluasan kecil berikutnya.',
'Jika hidupmu selamanya terlihat biasa dari luar, apa yang membuatnya terasa sungguh dihuni dari dalam?',
'Kehidupan yang ingin kamu huni membutuhkan tempat dalam minggu yang sudah kamu miliki.'
])];
entries.push(...additionalChapters(chapter),...fundamentalChapters(chapter));
entries.forEach(e=>{e.related=entries.filter(x=>x.category===e.category&&x.id!==e.id).slice(0,3).map(x=>x.id);for(const [lang,key] of [['en','en'],['id','idn']]){e.readingTime[lang]=Math.max(2,Math.ceil(Object.values(e[key]).join(' ').split(/\s+/).length/190));}});
export const categories={en:['Love, Attachment & Betrayal','Family, Friendship & Belonging','Injustice, Anger & Resentment','Money, Career & Ambition','Identity, Time & Existential Crisis','The Darker Side of Being Human','Complicated Love & Emotional Attachment','Family, Loyalty & Difficult Obligations','Power, Success & Social Reality','Mortality, Identity & Existential Uncertainty','Safety, Survival & Support'],id:['Cinta, Keterikatan & Pengkhianatan','Keluarga, Persahabatan & Rasa Memiliki','Ketidakadilan, Amarah & Kekesalan','Uang, Karier & Ambisi','Identitas, Waktu & Krisis Eksistensial','Sisi Gelap Menjadi Manusia','Cinta & Keterikatan yang Rumit','Keluarga, Kesetiaan & Kewajiban yang Sulit','Kuasa, Kesuksesan & Kenyataan Sosial','Kefanaan, Identitas & Ketidakpastian Eksistensial','Keselamatan, Bertahan & Dukungan']};

const relatedChapters={1:[33,34,28],2:[32,33,27],3:[34,35,30],4:[28,30,40],5:[36,38,39],6:[36,37,38],7:[32,40,49],8:[27,37,45],9:[26,28,43],10:[29,30,39],11:[26,41,12],12:[41,45,37],13:[29,43,21],14:[23,41,43],15:[30,39,42],16:[41,43,15],17:[38,42,44],18:[47,45,14],19:[46,47,50],20:[42,35,50],21:[28,43,50],22:[42,47,45],23:[27,26,39],24:[44,48,46],25:[47,50,42],26:[9,23,29],27:[23,8,31],28:[4,21,38],29:[13,43,10],30:[4,15,39],31:[35,3,34],32:[2,7,50],33:[1,2,34],34:[3,31,36],35:[31,20,40],36:[5,6,39],37:[6,40,48],38:[5,28,17],39:[5,15,27],40:[7,35,37],41:[12,11,45],42:[20,22,25],43:[13,29,44],44:[24,43,17],45:[8,41,22],46:[19,24,49],47:[18,22,25],48:[24,37,13],49:[7,46,25],50:[20,32,47]};
Object.assign(relatedChapters,{51:[54,55,24],52:[17,38,55],53:[34,3,36],54:[8,45,49],55:[15,30,36],15:[55,30,39],17:[52,38,44],24:[51,44,48],34:[53,3,31],36:[55,5,53],38:[52,5,28],45:[54,8,41]});
entries.forEach(e=>{e.related=relatedChapters[e.id]||e.related;e.care=e.category===10;});
