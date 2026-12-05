import { casualQuestions } from '../data/casualQuestions';
import { temanQuestions } from '../data/temanQuestions';
import { deepQuestions } from '../data/deepQuestions';
import { versusQuestions } from '../data/versusQuestions';
import { marriedQuestions } from '../data/marriedQuestions';
import { partingQuestions } from '../data/partingQuestions';
import { boysGangQuestions } from '../data/boysGangQuestions';
import { girlsGangQuestions } from '../data/girlsGangQuestions';
import { familyQuestions } from '../data/familyQuestions';
import { debateCards } from '../data/debateCards';
import { useLanguage, type Language } from '../i18n/LanguageContext';
import { translations, type TranslationKey } from '../i18n/translations';

export const MODE_KEYS = ['casual', 'teman', 'deep', 'versus', 'debat', 'married', 'parting', 'boysgang', 'girlsgang', 'family'] as const;
export type Mode = (typeof MODE_KEYS)[number];

type Pool = Record<Language, readonly string[]>;

const POOLS: Record<Mode, Pool> = {
  casual: casualQuestions,
  teman: temanQuestions,
  deep: deepQuestions,
  versus: {
    en: versusQuestions.en.map(q => q.text),
    id: versusQuestions.id.map(q => q.text),
  },
  debat: {
    en: debateCards.en.map(card => card.thesis),
    id: debateCards.id.map(card => card.thesis),
  },
  married: marriedQuestions,
  parting: partingQuestions,
  boysgang: boysGangQuestions,
  girlsgang: girlsGangQuestions,
  family: familyQuestions,
};

export const isMode = (value: string | undefined): value is Mode =>
  MODE_KEYS.includes(value as Mode);

export const poolOf = (mode: Mode, language: Language) => POOLS[mode][language];
export const countOf = (mode: Mode) => POOLS[mode].id.length;
export const isNegative = (index: number) => versusQuestions.en[index]?.isNegative ?? false;
export const TOTAL_QUESTIONS = MODE_KEYS.reduce((sum, mode) => sum + countOf(mode), 0);

export interface ModeInfo {
  key: Mode;
  label: string;
  /** The same label in the other language, for worlds that print both. */
  labelAlt: string;
  altLang: Language;
  tagline: string;
  desc: string;
  count: number;
}

export function useModes(): ModeInfo[] {
  const { t, language } = useLanguage();
  const altLang: Language = language === 'id' ? 'en' : 'id';
  return MODE_KEYS.map(key => ({
    key,
    label: t(`mode.${key}.label` as TranslationKey),
    labelAlt: translations[`mode.${key}.label` as TranslationKey][altLang],
    altLang,
    tagline: t(`mode.${key}.tagline` as TranslationKey),
    desc: t(`mode.${key}.desc` as TranslationKey),
    count: countOf(key),
  }));
}
