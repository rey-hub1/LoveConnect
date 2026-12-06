/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

type Entry = { en: string; id: string };

export const translations = {
  'ui.language': { en: 'Language', id: 'Bahasa' },
  'ui.modes': { en: 'Modes', id: 'Mode' },

  'brand.slogan': { en: 'Only truth. No dare.', id: 'Cuma truth. Nggak ada dare.' },
  'brand.kind': { en: 'Conversation cards', id: 'Kartu obrolan' },
  'brand.stats': { en: '{n} questions · {modes} modes', id: '{n} pertanyaan · {modes} mode' },
  'brand.statsLong': { en: '{n} questions in {modes} modes.', id: '{n} pertanyaan dalam {modes} mode.' },
  'brand.by': { en: 'Made by', id: 'Dibuat oleh' },

  'nav.about': { en: 'About', id: 'Tentang' },
  'nav.faq': { en: 'FAQ', id: 'FAQ' },
  'nav.contact': { en: 'Contact', id: 'Kontak' },

  'home.title': { en: 'Truth or Truth: conversation cards with no dares', id: 'Truth or Truth: kartu obrolan tanpa dare' },
  'home.menu': { en: 'On today:', id: 'Sedia:' },
  'home.howTitle': { en: 'How to play', id: 'Cara main' },
  'home.how': {
    en: 'Pick a stack. Read it out loud. Answer honestly. Then it is the next person’s turn.',
    id: 'Pilih tumpukan. Bacakan keras-keras. Jawab jujur. Lalu giliran berikutnya.',
  },
  'home.sample': { en: 'Sample', id: 'Contoh' },
  'home.resumeTitle': { en: 'Continue your conversation', id: 'Lanjutkan obrolanmu' },
  'home.sampleFrom': { en: 'A sample from {mode}', id: 'Contoh dari {mode}' },
  'home.sampleRandom': { en: 'random sample', id: 'contoh acak' },
  'home.another': { en: 'Another one', id: 'Yang lain' },
  'home.open': { en: 'Play {mode}', id: 'Main {mode}' },
  'home.showing': { en: 'On the pad now', id: 'Sedang dibuka' },

  'play.next': { en: 'Next', id: 'Lanjut' },
  'play.previous': { en: 'Previous question', id: 'Pertanyaan sebelumnya' },
  'play.previousShort': { en: 'Previous', id: 'Sebelumnya' },
  'play.back': { en: 'Change mode', id: 'Ganti mode' },
  'play.again': { en: 'Start over', id: 'Ulang dari awal' },
  'play.resumeTitle': { en: 'Pick up where you left off?', id: 'Mau lanjut main?' },
  'play.resumeDetail': { en: 'You left off at question {n} of {total}.', id: 'Terakhir kamu sampai di pertanyaan {n} dari {total}.' },
  'play.resume': { en: 'Continue', id: 'Lanjutkan' },
  'play.startNew': { en: 'Start a new round', id: 'Mulai baru' },
  'play.saveUnavailable': { en: 'Progress cannot be saved in this browser.', id: 'Progres tidak bisa disimpan di browser ini.' },
  'play.question': { en: 'Question', id: 'Pertanyaan' },
  'play.of': { en: 'of', id: 'dari' },
  'play.left': { en: 'left', id: 'sisa' },
  'play.progress': { en: 'Question {n} of {total}', id: 'Pertanyaan {n} dari {total}' },

  'parting.note': {
    en: 'Skip any question. If either of you wants to stop, you can leave it there.',
    id: 'Boleh lewati kartu mana pun. Kalau salah satu nggak mau lanjut, cukup sampai di sini.',
  },

  'versus.boy': { en: 'Boy', id: 'Cowok' },
  'versus.girl': { en: 'Girl', id: 'Cewek' },
  'versus.pick': { en: 'Who? Pick one.', id: 'Siapa? Pilih satu.' },
  'versus.plus': { en: 'Whoever you pick gains a point', id: 'Yang dipilih dapat 1 poin' },
  'versus.minus': { en: 'Whoever you pick loses a point', id: 'Yang dipilih kehilangan 1 poin' },
  'versus.score': { en: 'Score', id: 'Skor' },
  'versus.rule': {
    en: 'Pick who fits. Check the card to see whether they gain or lose a point.',
    id: 'Pilih siapa yang paling cocok. Cek di kartu apakah dia dapat atau kehilangan satu poin.',
  },
  'versus.boyWins': { en: 'Boy wins!', id: 'Cowok menang!' },
  'versus.girlWins': { en: 'Girl wins!', id: 'Cewek menang!' },
  'versus.tie': { en: "It's a tie!", id: 'Seri!' },

  'debate.for': { en: 'Why agree', id: 'Alasan setuju' },
  'debate.against': { en: 'Why disagree', id: 'Alasan nggak setuju' },
  'debate.turns': {
    en: 'Take turns sharing where you stand and why. Switch who goes first on each card.',
    id: 'Gantian bilang kalian condong ke mana dan kenapa. Tiap kartu, tukar siapa yang mulai.',
  },
  'debate.next': { en: 'Next topic', id: 'Topik berikutnya' },
  'debate.finish': { en: 'Finish', id: 'Selesai' },

  'ending.casual.title': { en: 'Up for another hour?', id: 'Masih pengin nambah sejam?' },
  'ending.casual.detail': {
    en: 'If you both liked one of the date ideas, pick a day to try it.',
    id: 'Kalau tadi ada ide jalan berdua yang kalian sama-sama suka, coba tentuin harinya.',
  },
  'ending.teman.title': { en: 'Your answers can be different.', id: 'Jawaban kalian boleh beda.' },
  'ending.teman.detail': {
    en: 'If you want different things, say so. You don’t have to agree on a label or make a promise tonight.',
    id: 'Kalau maunya beda, bilang apa adanya. Nggak harus kasih nama hubungan ini atau bikin janji malam ini.',
  },
  'ending.deep.title': { en: 'Anything you still want to ask?', id: 'Masih ada yang mau ditanyain?' },
  'ending.deep.detail': {
    en: 'If an answer caught you off guard, take a moment. You don’t have to respond right away.',
    id: 'Kalau ada jawaban yang bikin kaget, cerna dulu. Nggak harus langsung ditanggapi.',
  },
  'ending.versus.detail': {
    en: 'If you’d challenge any of the votes, now’s your chance to tell your side of the story.',
    id: 'Kalau ada vote yang pengin dibantah, sekarang waktunya cerita versi masing-masing.',
  },
  'ending.debat.title': { en: 'Did anything surprise you?', id: 'Ada pendapat temanmu yang bikin kaget?' },
  'ending.debat.detail': {
    en: 'Tell each other one thing you understand better after this conversation.',
    id: 'Coba bilang satu hal yang sekarang lebih kamu pahami dari cara temanmu mikir.',
  },
  'ending.married.title': { en: 'Try one thing this week.', id: 'Coba satu hal minggu ini.' },
  'ending.married.detail': {
    en: 'Pick something you can try together, even if it’s as small as taking turns with a chore.',
    id: 'Pilih yang bisa kalian coba berdua. Gantian pegang satu urusan rumah juga boleh.',
  },
  'ending.parting.title': { en: 'You can stop here.', id: 'Kalian boleh berhenti di sini.' },
  'ending.parting.detail': {
    en: 'Take some time if you need it. You don’t have to settle everything today.',
    id: 'Ambil waktu kalau perlu. Nggak semua hal harus selesai dibicarakan hari ini.',
  },
  'ending.boysgang.title': { en: 'No rush to head home.', id: 'Nongkrongnya belum bubar.' },
  'ending.boysgang.detail': {
    en: 'If there’s a compliment you held back, say it before everyone heads home.',
    id: 'Kalau tadi ada pujian yang masih lo tahan, bilang langsung sebelum pada pulang.',
  },
  'ending.girlsgang.title': { en: 'When are we getting together again?', id: 'Kapan kumpul lagi?' },
  'ending.girlsgang.detail': {
    en: 'If someone shared good news you want to celebrate, pick a day while everyone’s here.',
    id: 'Kalau tadi ada kabar yang pengin lo rayain bareng mereka, bikin janji selagi masih pada di sini.',
  },
  'ending.family.title': { en: 'Keep that story going.', id: 'Cerita tadi boleh diterusin.' },
  'ending.family.detail': {
    en: 'Did an old photo come up? Pull it out and ask whoever remembers who’s in it.',
    id: 'Kalau sempat bahas foto lama, coba cari albumnya dan tanya siapa aja yang ada di situ.',
  },
  'ending.feedbackPrompt': {
    en: 'Tell me which card stuck with you or what I could improve. No need to share your answers.',
    id: 'Boleh cerita kartu mana yang paling berkesan atau apa yang perlu aku benerin. Nggak perlu bagi jawaban kalian.',
  },
  'ending.feedbackLink': { en: 'Send feedback on Instagram', id: 'Kirim kesan di Instagram' },

  'mode.casual.label': { en: 'Fall in Love', id: 'Jatuh Cinta' },
  'mode.casual.tagline': { en: 'Getting to know you', id: 'Buat yang baru kenal' },
  'mode.casual.desc': {
    en: 'First impressions, green flags, the ick, and dates you might actually go on.',
    id: 'Kesan pertama, green flag, hal yang bikin ilfeel, sampai ide nge-date yang beneran bisa dijalanin.',
  },

  'mode.teman.label': { en: 'More Than Friends?', id: 'Teman' },
  'mode.teman.tagline': { en: 'Close, but undefined', id: 'Buat yang lagi HTS' },
  'mode.teman.desc': {
    en: 'For two people who are close but haven’t put a label on it. Talk about mixed signals, matching energy, boundaries, and what you each want.',
    id: 'Buat yang udah dekat tapi belum punya status. Bahas kode yang bikin nebak, balas energi, batas masing-masing, dan maunya apa.',
  },

  'mode.deep.label': { en: 'Deep Talk', id: 'Obrolan Dalam' },
  'mode.deep.tagline': { en: 'For close partners', id: 'Buat yang udah dekat' },
  'mode.deep.desc': {
    en: 'For couples who want to talk about trust, overthinking, privacy, and what they find hard to ask for.',
    id: 'Buat pasangan yang mau ngobrol soal kepercayaan, overthinking, privasi, dan hal yang susah diminta.',
  },

  'mode.versus.label': { en: 'Versus Mode', id: 'Mode Versus' },
  'mode.versus.tagline': { en: 'Who does that?', id: 'Siapa yang suka begitu?' },
  'mode.versus.desc': {
    en: 'Who checks out on paylater at midnight? Who says they’re on the way while still at home? Pick one and keep score.',
    id: 'Siapa yang checkout paylater tengah malam? Siapa yang ngaku udah otw padahal masih di rumah? Pilih dan adu skor.',
  },

  'mode.married.label': { en: 'Married Life', id: 'Kehidupan Menikah' },
  'mode.married.tagline': { en: 'Life under one roof', id: 'Hidup satu atap' },
  'mode.married.desc': {
    en: 'Talk through chores, money from paylater to supporting parents, family, and staying close when life gets busy.',
    id: 'Obrolin tugas rumah, duit dari paylater sampai kiriman buat ortu, keluarga besar, dan cara tetap dekat pas sama-sama sibuk.',
  },

  'mode.parting.label': { en: 'Before "Us" Becomes "You and Me"', id: 'Sebelum "Kita" Jadi "Aku dan Kamu" Lagi' },
  'mode.parting.tagline': { en: 'For couples thinking about parting', id: 'Buat pasangan yang lagi mikir mau pisah' },
  'mode.parting.desc': {
    en: 'For couples thinking about ending things. Talk about what’s still open and what you’d need if you part.',
    id: 'Buat pasangan yang lagi mikir mau pisah atau udah mau udahan. Bahas yang masih mengganjal dan batas setelahnya.',
  },

  'mode.boysgang.label': { en: 'Boys Gang', id: 'Boys Gang' },
  'mode.boysgang.tagline': { en: 'With the guys', id: 'Tongkrongan cowok' },
  'mode.boysgang.desc': {
    en: 'Hangout stories, gaming, job hunting, get-rich-quick traps, and the stuff you rarely bring up with the guys.',
    id: 'Cerita tongkrongan, mabar, cari kerja, godaan cepet kaya, sampai hal yang jarang lo bahas sama anak-anak.',
  },

  'mode.girlsgang.label': { en: 'Girls Gang', id: 'Girls Gang' },
  'mode.girlsgang.tagline': { en: 'With the girls', id: 'Tongkrongan cewek' },
  'mode.girlsgang.desc': {
    en: 'Group-chat stories, regretted checkouts, fandoms, and having each other’s backs through work, body talk, and dating.',
    id: 'Cerita dari grup, racun checkout, fangirling, dan saling dukung soal kerjaan, penampilan, dan dating.',
  },

  'mode.family.label': { en: 'Family Time', id: 'Waktu Keluarga' },
  'mode.family.tagline': { en: 'Around the family table', id: 'Pas keluarga kumpul' },
  'mode.family.desc': {
    en: 'Dig up old photos, guess each other’s slang, trade family stories, and ask who actually knows the recipe.',
    id: 'Buka foto lama, tebak-tebakan bahasa gaul, tukeran cerita lintas umur, dan cari tahu siapa yang hafal resep keluarga.',
  },

  'mode.debat.label': { en: 'Casual Debate', id: 'Debat Santai' },
  'mode.debat.tagline': { en: 'Trade takes with a friend', id: 'Tukeran pendapat sama teman' },
  'mode.debat.desc': {
    en: 'From stirred porridge to direct elections: read a thesis and both sides, then take turns sharing your take.',
    id: 'Dari bubur diaduk sampai pilkada lewat DPRD: baca tesis dan argumen dua sisi, lalu gantian kasih pendapat.',
  },

  'about.pageTitle': { en: 'About', id: 'Tentang' },
  'about.title': { en: 'About Truth or Truth', id: 'Tentang Truth or Truth' },
  'about.lead': {
    en: 'Truth or Truth is a deck of conversation questions. There are no dares, no forfeits and, outside Versus Mode, no winner. Pick a stack, read the question out loud, then listen to the answer.',
    id: 'Truth or Truth itu setumpuk kartu pertanyaan buat ngobrol. Nggak ada dare, nggak ada hukuman, dan di luar Mode Versus nggak ada yang menang. Pilih tumpukan, bacakan pertanyaannya, lalu dengarkan jawabannya.',
  },
  'about.s1Title': { en: 'What is in it', id: 'Isinya' },
  'about.s1': {
    en: '{n} questions in each language across {modes} modes, from first dates and undefined relationships to long relationships and parting ways. There are also stacks for friends and family. Within one round, no question comes up twice unless you go back.',
    id: '{n} pertanyaan per bahasa dalam {modes} mode: dari pertama kali jalan berdua dan HTS sampai hubungan lama dan obrolan sebelum berpisah. Ada juga tumpukan buat teman dan keluarga. Dalam satu putaran, kartu nggak muncul dua kali kecuali kamu mundur.',
  },
  'about.s2Title': { en: 'How to use it', id: 'Cara pakainya' },
  'about.s2': {
    en: 'One phone is enough. Pass it around, or let one person be the reader. If a question feels too heavy, skip it. Nobody is keeping track.',
    id: 'Satu HP cukup. Oper bergantian, atau tunjuk satu orang jadi pembaca. Kalau ada pertanyaan yang terasa terlalu berat, lewati saja. Nggak ada yang mencatat.',
  },
  'about.s3Title': { en: 'Privacy', id: 'Soal privasi' },
  'about.s3': {
    en: 'There is no account or answer box. The site does not record your conversation. Your browser only remembers your language choice.',
    id: 'Nggak ada akun atau kolom jawaban. Situs ini nggak merekam obrolan kalian. Browser cuma mengingat bahasa pilihanmu.',
  },
  'about.s4Title': { en: 'Who made it', id: 'Siapa yang bikin' },
  'about.s4': {
    en: 'Truth or Truth is made and looked after by {maker}.',
    id: 'Truth or Truth dibuat dan dirawat oleh {maker}.',
  },
  'about.cta': { en: 'Pick a stack', id: 'Pilih tumpukan' },

  'faq.pageTitle': { en: 'FAQ', id: 'FAQ' },
  'faq.title': { en: 'Frequently asked', id: 'Yang sering ditanyakan' },
  'faq.lead': {
    en: 'Short answers about the game, the modes, and what happens to your data.',
    id: 'Jawaban singkat soal permainannya, mode-modenya, dan nasib datamu.',
  },
  'faq.cat.basics': { en: 'The game', id: 'Permainannya' },
  'faq.cat.modes': { en: 'The modes', id: 'Mode-modenya' },
  'faq.cat.privacy': { en: 'Privacy and how it works', id: 'Privasi dan cara kerjanya' },
  'faq.q1': { en: 'What is Truth or Truth?', id: 'Apa itu Truth or Truth?' },
  'faq.a1': {
    en: 'Conversation cards for couples, friends, and family. Each mode has a set order, from the opening question to the last card. Starting over takes you back to the same first question.',
    id: 'Kartu obrolan buat pasangan, teman, dan keluarga. Tiap mode punya urutan tetap, dari pertanyaan pembuka sampai kartu terakhir. Kalau diulang, kamu kembali ke pertanyaan pertama yang sama.',
  },
  'faq.q2': { en: 'Do we have to answer every question?', id: 'Apakah kami harus jawab semua pertanyaan?' },
  'faq.a2': {
    en: 'No. The point is the conversation, not finishing the stack. Skip anything that feels like too much, or use Previous to go back.',
    id: 'Tidak. Tujuannya ngobrol, bukan menghabiskan tumpukan. Lewati yang terasa terlalu berat, atau pakai tombol Sebelumnya untuk mundur.',
  },
  'faq.q3': {
    en: 'What is the difference between Fall in Love and Deep Talk?',
    id: 'Apa bedanya Jatuh Cinta dan Obrolan Dalam?',
  },
  'faq.a3': {
    en: 'Fall in Love is for getting to know each other: first impressions, flirting, and date ideas. Deep Talk is for couples who already know each other and want to talk about trust, boundaries, and asking for support.',
    id: 'Jatuh Cinta buat kenalan: kesan pertama, flirting, dan ide buat jalan berdua. Obrolan Dalam buat pasangan yang udah saling kenal dan mau bahas kepercayaan, batas pribadi, dan cara minta dukungan.',
  },
  'faq.q4': { en: 'How does Versus Mode work?', id: 'Bagaimana cara kerja Mode Versus?' },
  'faq.a4': {
    en: 'Vote for Boy or Girl on each card. Check the card to see whether the vote adds or subtracts a point. Going back undoes the vote on the card you reopen, so you can vote again. Highest score wins.',
    id: 'Pilih Cowok atau Cewek di tiap kartu. Cek apakah pilihanmu menambah atau mengurangi satu poin. Kalau mundur, pilihan pada kartu yang dibuka lagi dibatalkan dan bisa dipilih ulang. Skor tertinggi menang.',
  },
  'faq.q5': { en: 'Is Married Life only for married people?', id: 'Apakah Kehidupan Menikah cuma buat yang sudah menikah?' },
  'faq.a5': {
    en: 'It’s written for married couples and people who share a home. If you’re planning a life together, you can try the questions about money, chores, and family, and skip the ones that don’t fit.',
    id: 'Deck ini ditulis buat pasangan yang udah menikah atau tinggal bareng. Kalau baru merencanakan, coba kartu soal uang, tugas rumah, dan keluarga. Lewati aja yang belum relevan.',
  },
  'faq.q6': { en: 'Where is my data stored?', id: 'Di mana data saya disimpan?' },
  'faq.a6': {
    en: 'Your language choice, progress in each mode and Versus votes stay in this browser. No account is needed, and what you say out loud is not recorded. If you clear the site data, your progress is lost.',
    id: 'Pilihan bahasa, progres tiap mode, dan vote Versus tersimpan di browser ini. Kamu tidak perlu akun, dan jawaban yang diucapkan tidak direkam. Kalau data situs dihapus, progresnya ikut hilang.',
  },
  'faq.q7': { en: 'Where do the questions come from?', id: 'Pertanyaannya dari mana?' },
  'faq.a7': {
    en: 'They are a fixed list that ships with the site: {n} per language. Nothing is generated while you play, so the next question appears straight away.',
    id: 'Dari daftar tetap yang ikut di dalam situsnya: {n} per bahasa. Tidak ada yang dibuat saat kamu main, jadi pertanyaan berikutnya langsung muncul.',
  },
  'faq.q8': { en: 'Can we switch language halfway through?', id: 'Bisa ganti bahasa di tengah permainan?' },
  'faq.a8': {
    en: 'Yes. The question on screen switches to the other language and your place in the stack is kept.',
    id: 'Bisa. Pertanyaan di layar ikut berganti bahasa dan posisimu di tumpukan tetap.',
  },
  'faq.more': { en: 'Something else on your mind?', id: 'Masih ada yang mengganjal?' },
  'faq.moreLink': { en: 'Tell the maker', id: 'Kabari pembuatnya' },

  'contact.pageTitle': { en: 'Contact', id: 'Kontak' },
  'contact.title': { en: 'Contact', id: 'Kontak' },
  'contact.lead': {
    en: 'Found a typo, a question that lands badly, or have one that belongs in a stack? Tell the maker.',
    id: 'Nemu salah ketik, pertanyaan yang kurang pas, atau punya pertanyaan yang pantas masuk tumpukan? Kabari pembuatnya.',
  },
  'contact.s1Title': { en: 'Where to write', id: 'Ke mana ngabarinnya' },
  'contact.s1': {
    en: 'Truth or Truth has no inbox or contact form yet. For now the channel that works is the project page on GitHub: open an issue there and it goes straight to the maker.',
    id: 'Truth or Truth belum punya kotak surat atau formulir kontak. Untuk sekarang, jalur yang benar-benar sampai adalah halaman proyeknya di GitHub: buka issue di sana dan pesannya langsung ke pembuatnya.',
  },
  'contact.s1Link': { en: 'Open an issue on GitHub', id: 'Buka issue di GitHub' },
  'contact.s2Title': { en: 'What helps', id: 'Biar gampang ditangani' },
  'contact.s2': {
    en: 'Say which mode and language you were in, and paste the question if your note is about one.',
    id: 'Sebutkan mode dan bahasa yang lagi kamu pakai, dan tempel pertanyaannya kalau pesanmu memang soal satu pertanyaan.',
  },
  'contact.s3Title': { en: 'Who reads it', id: 'Siapa yang baca' },
  'contact.s3': {
    en: '{maker}, who makes and looks after this site.',
    id: '{maker}, yang membuat dan merawat situs ini.',
  },
} satisfies Record<string, Entry>;

export type TranslationKey = keyof typeof translations;
