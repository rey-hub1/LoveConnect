import { bilingualPool } from './bilingualPool';

interface DebateCard {
  thesis: string;
  for: string;
  against: string;
  prompt: string;
}

export const debateCards = bilingualPool<DebateCard>([
  // Pembuka: debat receh yang semua orang punya jawabannya
  [
    {
      thesis: 'Chicken porridge tastes better *stirred*.',
      for: 'Every spoonful gets the same mix of broth, chicken, and crackers.',
      against: 'Left alone, the crackers stay crunchy and it still looks like food.',
      prompt: 'Can you tell anything about a person from how they eat their porridge?',
    },
    {
      thesis: 'Bubur ayam paling enak dimakan *diaduk*.',
      for: 'Tiap suapan rasanya rata: kuah, ayam, sama kerupuknya nyatu semua.',
      against: 'Kalau nggak diaduk, kerupuknya tetap kriuk dan tampilannya masih kayak makanan.',
      prompt: 'Menurut kalian, cara orang makan bubur bisa nunjukin sifatnya nggak?',
    },
  ],

  // Pemanasan: hot take soal gebetan dan teman
  [
    {
      thesis: 'Whoever asks for the *first date* should pay.',
      for: 'The person who invites also picks the place, so the bill is part of the offer.',
      against: 'Splitting from day one keeps you on equal footing, and nobody feels they owe anything.',
      prompt: 'Does the rule still hold when the woman is the one who asks?',
    },
    {
      thesis: 'Yang ngajak *kencan pertama*, dia yang bayar.',
      for: 'Yang ngajak juga yang milih tempat, jadi bayarnya termasuk bagian dari ajakan.',
      against: 'Patungan dari awal bikin dua-duanya setara, dan nggak ada yang ngerasa utang budi.',
      prompt: 'Kalau yang ngajak cewek, aturannya masih berlaku?',
    },
  ],
  [
    {
      thesis: '*Ghosting* can be kinder than an outright rejection.',
      for: 'After a date or two, a long rejection can sting more than silence, and some people argue back.',
      against: 'Silence leaves the other person guessing, when one short message would let them move on.',
      prompt: 'After how many dates do you owe someone an explanation?',
    },
    {
      thesis: '*Ghosting* kadang lebih baik daripada nolak terang-terangan.',
      for: 'Baru jalan sekali-dua kali, ditolak panjang lebar bisa lebih nyakitin, apalagi kalau orangnya malah ngajak debat.',
      against: 'Didiemin bikin orang nebak-nebak terus, padahal satu chat singkat udah cukup buat dia move on.',
      prompt: 'Setelah berapa kali ketemu, kamu wajib kasih penjelasan?',
    },
  ],
  [
    {
      thesis: 'If you lend a friend money, treat it as *gone*.',
      for: 'If you never expect it back, you won’t resent them every time they buy something nice.',
      against: 'Quietly writing it off lets the borrower off the hook, and it can become a habit.',
      prompt: 'Have you ever had to chase a friend for money? How did it end?',
    },
    {
      thesis: 'Kalau minjemin uang ke teman, anggap aja *hilang*.',
      for: 'Kalau dari awal nggak berharap balik, kamu nggak bakal dongkol tiap lihat dia jajan.',
      against: 'Kalau diikhlasin terus, yang minjem jadi kebiasaan dan nggak belajar tanggung jawab.',
      prompt: 'Pernah nagih utang ke teman? Ujungnya gimana?',
    },
  ],

  // Mulai nyerempet: hidup, kerja, dan aturan
  [
    {
      thesis: 'If you get a chance to work *abroad*, take it.',
      for: 'Higher pay, savings in a stronger currency, and experience you can bring back home.',
      against: 'You leave family and friends behind, and a country that needs people to stay and help fix it.',
      prompt: 'What would make you stay, or come back?',
    },
    {
      thesis: 'Kalau ada kesempatan kerja di *luar negeri*, mending kabur aja dulu.',
      for: 'Gaji lebih gede, tabungan dalam mata uang yang lebih kuat, dan pengalaman yang bisa dibawa pulang.',
      against: 'Kamu ninggalin keluarga, teman, dan negara yang butuh orang buat bertahan dan ikut benerin.',
      prompt: 'Apa yang bisa bikin kamu bertahan, atau balik lagi?',
    },
  ],
  [
    {
      thesis: '*Paylater* does young people more harm than good.',
      for: 'One tap turns a want into debt, and late fees pile up faster than most people expect.',
      against: 'Used carefully, it can cover a real emergency or spread the cost of something you need without interest.',
      prompt: 'What’s the last thing you bought on paylater, and would you buy it again?',
    },
    {
      thesis: '*Paylater* lebih banyak bikin anak muda susah daripada terbantu.',
      for: 'Sekali klik, barang yang cuma pengin langsung jadi utang, dan dendanya numpuk lebih cepat dari perkiraan.',
      against: 'Kalau dipakai hati-hati, bisa nolong pas darurat atau nyicil barang yang memang dibutuhin tanpa bunga.',
      prompt: 'Barang terakhir yang kalian beli pakai paylater apa, dan bakal beli lagi nggak?',
    },
  ],
  [
    {
      thesis: 'Kids under 16 shouldn’t be allowed on *social media*.',
      for: 'Endless feeds, strangers, and online gambling ads hit hardest at that age.',
      against: 'A ban is easy to dodge and pushes kids onto hidden accounts. Teaching them might protect them better.',
      prompt: 'How old were you when you made your first account, and what do you wish someone had told you?',
    },
    {
      thesis: 'Anak di bawah 16 tahun harusnya dilarang punya akun *medsos*.',
      for: 'Di umur segitu, konten tanpa ujung, orang asing, sampai iklan judol paling gampang nyantol.',
      against: 'Larangan gampang diakali dan bikin anak main diam-diam. Diajarin cara pakainya bisa lebih melindungi.',
      prompt: 'Umur berapa kamu bikin akun pertama, dan apa yang kamu harap dikasih tahu waktu itu?',
    },
  ],

  // Politik yang lagi rame: kebijakan, bukan tokoh
  [
    {
      thesis: 'The *free school meals* budget would do more good in schools and teachers’ pay.',
      for: 'Repeated food-poisoning cases and messy kitchens raise doubts about where the money goes, while many teachers are still underpaid.',
      against: 'Hungry kids struggle to learn, and for some families it’s the best meal of the day. Fix the kitchens, not the program.',
      prompt: 'If you ran the program for a year, what’s the first thing you’d change?',
    },
    {
      thesis: 'Anggaran *MBG* mending dialihin buat sekolah dan gaji guru.',
      for: 'Kasus keracunan yang berulang dan dapur yang berantakan bikin ragu uangnya tepat sasaran, padahal banyak guru honorer masih digaji kecil.',
      against: 'Anak lapar susah belajar, dan buat sebagian keluarga itu makan paling layak seharian. Yang dibenerin dapurnya, bukan programnya.',
      prompt: 'Kalau kalian yang pegang programnya setahun, apa yang pertama kalian ubah?',
    },
  ],
  [
    {
      thesis: 'Sanitary *pads* should be VAT-free, like rice and eggs.',
      for: 'Periods aren’t a choice, and some women go without pads on the first days because they can’t afford them.',
      against: 'Every exemption shrinks the tax base. Direct help for poor households could do more for the same cost.',
      prompt: 'What else do you think should count as a basic need?',
    },
    {
      thesis: '*Pembalut* harusnya bebas PPN, sama kayak beras dan telur.',
      for: 'Haid bukan pilihan, dan ada perempuan yang terpaksa nggak pakai pembalut di hari-hari awal karena nggak punya uang.',
      against: 'Tiap pengecualian bikin penerimaan pajak bolong. Bantuan langsung ke keluarga miskin bisa lebih tepat sasaran dengan biaya yang sama.',
      prompt: 'Barang apa lagi yang menurut kalian harusnya masuk kebutuhan pokok?',
    },
  ],
  [
    {
      thesis: 'Lawmakers’ *pay* should depend on how well they do the job.',
      for: 'Most workers get docked for skipping work. People paid with taxes shouldn’t be the exception.',
      against: 'Good lawmaking is hard to measure, and attendance targets could hand party bosses another way to lean on members.',
      prompt: 'If you graded them, what would you measure?',
    },
    {
      thesis: '*Gaji anggota DPR* harusnya tergantung kinerja.',
      for: 'Pekerja biasa dipotong gaji kalau bolos. Yang digaji pakai pajak rakyat harusnya nggak dikecualikan.',
      against: 'Kualitas bikin undang-undang susah diukur, dan target absen bisa jadi alat ketua partai buat menekan anggotanya.',
      prompt: 'Kalau kalian yang ngasih rapor, apa yang bakal kalian nilai?',
    },
  ],
  [
    {
      thesis: 'Regional heads should be *chosen by local councils*, not by direct election.',
      for: 'Direct elections cost tens of trillions of rupiah, and candidates who spend big may try to earn it back once in office.',
      against: 'Picking your own leader is a right won in Reformasi, and deals among a few councillors are harder to watch than a public vote.',
      prompt: 'In the last regional election, did you vote for the program or for a face you recognized?',
    },
    {
      thesis: 'Kepala daerah mending *dipilih DPRD* aja, nggak usah pilkada langsung.',
      for: 'Pilkada langsung makan anggaran puluhan triliun, dan calon yang keluar modal besar bisa tergoda balik modal setelah menjabat.',
      against: 'Milih pemimpin sendiri itu hak hasil Reformasi, dan transaksi di antara segelintir anggota dewan lebih susah diawasi daripada suara rakyat.',
      prompt: 'Di pilkada terakhir, kalian milih karena programnya atau karena kenal mukanya?',
    },
  ],
  [
    {
      thesis: 'The state should be able to *seize* wealth nobody can explain, even before a conviction.',
      for: 'Corrupt officials move money long before a trial ends. Waiting for a verdict gives them time to hide it.',
      against: 'Without a verdict, the power to seize can be used to squeeze critics or rivals, and anyone could become a target.',
      prompt: 'Which worries you more: a corrupt official getting away, or an innocent person losing everything?',
    },
    {
      thesis: 'Negara boleh *menyita* harta yang nggak jelas asal-usulnya, walau pemiliknya belum divonis.',
      for: 'Koruptor bisa mindahin uangnya jauh sebelum sidang selesai. Nunggu vonis sama aja ngasih waktu buat ngumpetin.',
      against: 'Tanpa vonis, wewenang menyita bisa dipakai buat menekan pengkritik atau lawan, dan siapa pun bisa kena.',
      prompt: 'Mana yang lebih bikin kalian khawatir: koruptor lolos, atau orang nggak bersalah kehilangan hartanya?',
    },
  ],
  [
    {
      thesis: 'Street *protests* are still the surest way to get heard.',
      for: 'Some bills only got taken seriously after the streets filled up.',
      against: 'When things turn violent, the demands get buried. Petitions, hearings, and the ballot leave a record that lasts longer.',
      prompt: 'Is there an issue that would get you out on the street? Why that one?',
    },
    {
      thesis: '*Demo* masih jadi cara paling ampuh biar suara rakyat didengar.',
      for: 'Ada undang-undang yang baru dibahas serius setelah jalanan penuh massa.',
      against: 'Kalau ricuh, tuntutannya malah tenggelam. Petisi, audiensi, dan pemilu meninggalkan jejak yang lebih awet.',
      prompt: 'Isu apa yang bisa bikin kalian ikut turun ke jalan, dan kenapa itu?',
    },
  ],

  // Penutup: tetap temenan setelah debat
  [
    {
      thesis: 'Friends who vote differently can still *talk politics*.',
      for: 'You already trust each other, so you may hear the other side more fairly from a friend than from your feed.',
      against: 'Some topics touch how safe a person feels, and keeping the friendship can mean knowing when to stop.',
      prompt: 'Which take from tonight made you think twice?',
    },
    {
      thesis: 'Teman yang beda *pilihan politik* tetap bisa ngobrolin politik bareng.',
      for: 'Kalian udah saling percaya, jadi sisi lain bisa lebih adil didengar dari teman daripada dari timeline.',
      against: 'Ada topik yang menyangkut rasa aman seseorang, dan menjaga pertemanan kadang berarti tahu kapan berhenti.',
      prompt: 'Dari semua topik tadi, pendapat siapa yang bikin kamu mikir ulang?',
    },
  ],
]);
