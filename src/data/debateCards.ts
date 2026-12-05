import { bilingualPool } from './bilingualPool';

interface DebateCard {
  thesis: string;
  for: string;
  against: string;
  prompt: string;
}

export const debateCards = bilingualPool<DebateCard>([
  [
    {
      thesis: 'The best hangouts are *spontaneous*.',
      for: 'A last-minute invite can turn an ordinary day into a good one.',
      against: 'Planning ahead makes it easier for busy friends to join.',
      prompt: 'Would you rather get an invite tonight or set a date for next week?',
    },
    {
      thesis: 'Nongkrong paling seru itu yang *spontan*.',
      for: 'Ajakan dadakan bisa bikin hari yang biasa aja jadi seru.',
      against: 'Kalau janjian dari jauh hari, teman yang sibuk juga bisa ikut.',
      prompt: 'Kalian lebih suka diajak malam ini atau janjian buat minggu depan?',
    },
  ],
  [
    {
      thesis: 'Friends should *split the bill* based on what they order.',
      for: 'People can order something cheap without paying for everyone else’s extras.',
      against: 'If everyone ordered roughly the same, splitting evenly saves time.',
      prompt: 'What if one person only ordered a drink?',
    },
    {
      thesis: 'Kalau makan bareng teman, *bayarnya* mending sesuai pesanan masing-masing.',
      for: 'Yang pesan murah nggak perlu ikut bayar tambahan pesanan orang lain.',
      against: 'Kalau pesanannya mirip-mirip, bagi rata lebih praktis.',
      prompt: 'Gimana kalau ada satu orang yang cuma pesan minum?',
    },
  ],
  [
    {
      thesis: 'Put your *phones* away when you hang out.',
      for: 'It’s easier to stay in the conversation when nobody is checking notifications.',
      against: 'Sharing a video or looking up an old photo can be part of the fun.',
      prompt: 'When does using a phone start to feel rude to you?',
    },
    {
      thesis: 'Pas nongkrong, *HP* sebaiknya disimpan dulu.',
      for: 'Obrolan lebih nyambung kalau nggak kepotong setiap ada notifikasi.',
      against: 'Kadang nunjukin video atau foto lama justru bikin obrolan makin seru.',
      prompt: 'Kapan main HP mulai terasa nggak sopan buat kalian?',
    },
  ],
  [
    {
      thesis: 'It’s better to give a *requested gift* than a surprise.',
      for: 'You know the person will use it or has been wanting it.',
      against: 'A surprise can show you remembered something they mentioned in passing.',
      prompt: 'What made the most memorable gift you got stick with you?',
    },
    {
      thesis: 'Lebih baik kasih *hadiah yang diminta* daripada bikin kejutan.',
      for: 'Kamu tahu barangnya bakal kepakai atau memang sudah lama dia pengin.',
      against: 'Kejutan bisa nunjukin kalau kamu ingat hal kecil yang pernah dia sebut.',
      prompt: 'Apa yang bikin hadiah paling berkesan buat kalian susah dilupain?',
    },
  ],
  [
    {
      thesis: 'A *close friend* should tell you when you’re in the wrong.',
      for: 'Hearing it from someone you trust gives you a chance to put things right.',
      against: 'Right after an argument, you might need someone to listen before you can take feedback.',
      prompt: 'If you’d just had a fight, would you want to hear it right away?',
    },
    {
      thesis: '*Teman dekat* harus berani bilang kalau kamu salah.',
      for: 'Kalau dengarnya dari orang yang kamu percaya, kamu punya kesempatan buat memperbaiki keadaan.',
      against: 'Habis ribut, kadang kamu perlu didengerin dulu supaya bisa menerima masukan.',
      prompt: 'Kalau baru habis ribut, kalian mau langsung ditegur atau dikasih waktu dulu?',
    },
  ],
  [
    {
      thesis: 'It’s better to state your *reason* when you turn down an invite.',
      for: 'A short explanation can reassure a friend that you still want to see them.',
      against: 'Sometimes the reason is private, and a kind no should be enough.',
      prompt: 'How would you want a friend to respond if they needed a night to themselves?',
    },
    {
      thesis: 'Kalau nolak ajakan, lebih baik bilang *alasannya*.',
      for: 'Alasan singkat bisa bikin teman ngerti kalau kamu masih pengin ketemu lain kali.',
      against: 'Kadang alasannya pribadi, dan nolak dengan sopan sudah cukup.',
      prompt: 'Kalau teman cuma pengin malam itu sendirian, kalian berharap dia bilang apa?',
    },
  ],
  [
    {
      thesis: 'Lending *money* to friends does more harm than good.',
      for: 'Having to chase repayment can strain the friendship.',
      against: 'A small loan from someone you trust can help in a genuine emergency.',
      prompt: 'What would you need to agree on before lending or borrowing?',
    },
    {
      thesis: 'Pinjam-meminjam *uang* sama teman lebih sering bikin masalah.',
      for: 'Kalau sampai harus nagih berkali-kali, hubungan bisa jadi canggung.',
      against: 'Pinjaman kecil dari teman yang dipercaya bisa bantu saat benar-benar kepepet.',
      prompt: 'Apa yang perlu disepakati dulu sebelum kalian mau minjam atau minjemin?',
    },
  ],
  [
    {
      thesis: 'It’s better to take a *stable job* than chase work you love.',
      for: 'A predictable income gives you room to plan and support people who depend on you.',
      against: 'If a job drains you every day, the stability can come at a personal cost.',
      prompt: 'What would make you willing to take the risk?',
    },
    {
      thesis: 'Lebih baik pilih *kerjaan stabil* daripada ngejar kerjaan yang kamu suka.',
      for: 'Penghasilan yang pasti bikin kamu lebih gampang bikin rencana dan bantu orang yang bergantung sama kamu.',
      against: 'Kalau tiap hari kerjaannya bikin kamu capek luar dalam, kestabilan itu ada harganya.',
      prompt: 'Dalam kondisi apa kalian berani ambil risiko?',
    },
  ],
  [
    {
      thesis: 'A good *apology* needs a plan to make things right.',
      for: 'A specific next step shows the other person what they can expect to change.',
      against: 'Sometimes you need to acknowledge the hurt before either person knows what would help.',
      prompt: 'What would you need to hear first after someone lets you down?',
    },
    {
      thesis: '*Minta maaf* baru berarti kalau ada rencana buat memperbaiki keadaan.',
      for: 'Langkah yang jelas bikin orang lain tahu perubahan apa yang bisa dia harapkan.',
      against: 'Kadang orang perlu dengar dulu kalau rasa sakitnya diakui, walau solusinya belum ketemu.',
      prompt: 'Kalau habis dikecewakan, apa yang pengin kalian dengar dulu?',
    },
  ],
  [
    {
      thesis: 'Friends with very different *values* can stay close.',
      for: 'Years of showing up for each other can matter more than agreeing on everything.',
      against: 'Some disagreements affect how safe or understood you feel around that person.',
      prompt: 'Which differences can you live with, and where would you draw the line?',
    },
    {
      thesis: 'Orang yang *prinsip hidupnya* beda jauh tetap bisa temenan dekat.',
      for: 'Bertahun-tahun saling ada buat satu sama lain bisa lebih berarti daripada selalu sepakat.',
      against: 'Ada perbedaan yang bikin kamu jadi nggak nyaman atau merasa nggak dimengerti.',
      prompt: 'Perbedaan apa yang masih bisa kalian terima, dan apa batasnya?',
    },
  ],
  [
    {
      thesis: 'It’s worth talking through a *disagreement* even if nobody changes their mind.',
      for: 'You can leave understanding where your friend is coming from.',
      against: 'When you’re going in circles, dropping the subject can give you both some breathing room.',
      prompt: 'Which topic from today can you now see from your friend’s point of view?',
    },
    {
      thesis: '*Beda pendapat* tetap layak dibahas walau nggak ada yang berubah pikiran.',
      for: 'Kalian bisa selesai ngobrol dengan lebih paham kenapa temanmu punya pendapat itu.',
      against: 'Kalau obrolannya sudah muter-muter, berhenti dulu bisa bikin kalian sama-sama lega.',
      prompt: 'Dari semua topik tadi, mana yang sekarang bisa kamu lihat dari sisi temanmu?',
    },
  ],
]);
