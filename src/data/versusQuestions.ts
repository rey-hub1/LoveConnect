/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { bilingualPool } from './bilingualPool';

interface VersusQuestion {
  text: string;
  isNegative: boolean;
}

function vote(en: string, id: string, isNegative = false): [VersusQuestion, VersusQuestion] {
  return [{ text: en, isNegative }, { text: id, isNegative }];
}

export const versusQuestions = bilingualPool([
  // Pembuka: kebiasaan di rumah dan di HP
  vote("Who makes a decent meal out of whatever's *left in the fridge*?", "Siapa yang bisa bikin makanan enak dari *sisa isi kulkas*?"),
  vote("Who puts an *empty bottle* back in the fridge?", "Siapa yang suka balikin *botol kosong* ke kulkas?", true),
  vote("Who remembers to bring a *charger* for both of you?", "Siapa yang inget bawa *charger* buat berdua?"),
  vote("Who says 'one more episode' and then *falls asleep*?", "Siapa yang minta 'satu episode lagi', terus malah *ketiduran*?", true),
  vote("Who *doomscrolls* until 2 a.m. and then complains about being tired?", "Siapa yang *scroll* TikTok sampai jam 2 pagi, terus ngeluh ngantuk?", true),
  vote("Who fills a cart at midnight and *checks out* on paylater?", "Siapa yang tengah malem iseng buka olshop, ujungnya *checkout* pakai paylater?", true),
  vote("Who actually knows what's left of the *monthly budget*?", "Siapa yang beneran tahu sisa *budget bulanan* tinggal berapa?"),

  // Adu kompak pas jalan & main
  vote("Who can *haggle* without making it awkward?", "Siapa yang jago *nawar* tanpa bikin suasana canggung?"),
  vote("Who says '*I'm on my way*' while they're still at home?", "Siapa yang bilang '*udah otw*' padahal masih di rumah?", true),
  vote("Who takes the *photos* that actually make the other look good?", "Siapa yang paling niat *fotoin* pasangannya sampai hasilnya bagus?"),
  vote("Who declares 'it'll fit' and then has to *repack the bag*?", "Siapa yang bilang 'muat kok', terus malah harus *bongkar tas* lagi?", true),
  vote("Who can explain the *rules* of a new game in under a minute?", "Siapa yang bisa jelasin *aturan* game baru dalam waktu kurang dari semenit?"),
  vote("Who forgets where they *parked* ten minutes ago?", "Siapa yang suka lupa tadi *parkir* di mana padahal baru sepuluh menit?", true),
  vote("Who insists they know the *lyrics* and then makes up half the chorus?", "Siapa yang ngaku hafal *lirik*, tapi pas reff separuhnya ngarang?", true),
  vote("Who's better at winning a concert *ticket war*?", "Siapa yang paling jago *war tiket* konser?"),
  vote("Who gets the other person's *usual order* right without asking?", "Siapa yang hafal *pesanan langganan* pasangannya tanpa perlu nanya?"),
  vote("Who sends a five-minute *voice note* that could've been one sentence?", "Siapa yang kirim *voice note* lima menit padahal intinya cuma satu kalimat?", true),
  vote("Who says '*whatever you want*' and then rejects every option?", "Siapa yang bilang '*terserah*', tapi semua pilihan ditolak?", true),

  // Penutup: perhatian & ketawa bareng
  vote("Who remembers to ask how that *big appointment* went?", "Siapa yang inget nanya gimana hasil *janji penting* pasangannya?"),
  vote("Who sees a *message*, replies in their head, and forgets to hit send?", "Siapa yang baca *chat*, balesnya di kepala, terus lupa bales beneran?", true),
  vote("Who sends a funny *reel* every time the other crosses their mind?", "Siapa yang suka kirim *reels* lucu tiap kali kepikiran pasangannya?"),
  vote("Who can make the other person *laugh* without saying a word?", "Siapa yang bisa bikin pasangannya *ketawa* tanpa ngomong sepatah kata pun?"),
]);
