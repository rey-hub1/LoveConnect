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
  // Pembuka: kebiasaan ringan di rumah
  vote("Who makes a decent meal out of whatever's *left in the fridge*?", "Siapa yang bisa bikin makanan enak dari *sisa isi kulkas*?"),
  vote("Who leaves an *empty bottle* in the fridge?", "Siapa yang suka balikin *botol kosong* ke kulkas?", true),
  vote("Who remembers to bring a *charger* for both of you?", "Siapa yang inget bawa *charger* buat berdua?"),
  vote("Who starts another episode and then *falls asleep*?", "Siapa yang minta lanjut satu episode lagi, terus malah *ketiduran*?", true),

  // Adu kompak pas jalan & main
  vote("Who can *haggle* without making it awkward?", "Siapa yang jago *nawar* tanpa bikin suasana canggung?"),
  vote("Who says '*I'm on my way*' while they're still at home?", "Siapa yang bilang '*udah otw*' padahal masih di rumah?", true),
  vote("Who can *wrap a present* neatly with whatever paper you have at home?", "Siapa yang bisa *bungkus kado* dengan rapi pakai kertas seadanya di rumah?"),
  vote("Who declares 'we'll fit' and then has to *repack the bag*?", "Siapa yang bilang 'muat kok', terus malah harus *bongkar tas* lagi?", true),
  vote("Who can explain the *rules* of a new game in under a minute?", "Siapa yang bisa jelasin *aturan* game baru dalam waktu kurang dari semenit?"),
  vote("Who forgets where they *parked* ten minutes ago?", "Siapa yang suka lupa tadi *parkir* di mana padahal baru sepuluh menit?", true),
  vote("Who insists they know the *lyrics* and then makes up half the chorus?", "Siapa yang ngaku hafal *lirik*, tapi pas reff separuhnya ngarang?", true),
  vote("Who gets the other person's *usual order* right without asking?", "Siapa yang hafal *pesanan langganan* pasangannya tanpa perlu nanya?"),
  vote("Who takes a *warm-up round* way too seriously?", "Siapa yang kelewat serius padahal baru *ronde pemanasan*?", true),

  // Penutup: perhatian & ketawa bareng
  vote("Who remembers to ask how that *big appointment* went?", "Siapa yang inget nanya gimana hasil *janji penting* pasangannya?"),
  vote("Who sees a *message*, replies in their head, and forgets to hit send?", "Siapa yang baca *chat*, balesnya di kepala, terus lupa bales beneran?", true),
  vote("Who can make the other person *laugh* without saying a word?", "Siapa yang bisa bikin pasangannya *ketawa* tanpa ngomong sepatah kata pun?"),
]);
