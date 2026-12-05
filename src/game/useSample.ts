import { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { MODE_KEYS, countOf, poolOf, type Mode } from './modes';

// Debate theses need their arguments alongside them.
const SAMPLE_MODES = MODE_KEYS.filter(mode => mode !== 'teman' && mode !== 'parting' && mode !== 'debat');

interface Pick { mode: Mode; index: number; serial: number; }

/** One real question shown on the home page, with a way to draw another. */
export function useSample() {
  const { language } = useLanguage();
  const [pick, setPick] = useState<Pick>({ mode: 'deep', index: 0, serial: 0 });

  const shuffle = () =>
    setPick(prev => {
      const choices = SAMPLE_MODES.filter(mode => mode !== prev.mode);
      const mode = choices[Math.floor(Math.random() * choices.length)];
      return { mode, index: Math.floor(Math.random() * countOf(mode)), serial: prev.serial + 1 };
    });

  return {
    mode: pick.mode,
    number: pick.index + 1,
    total: countOf(pick.mode),
    text: poolOf(pick.mode, language)[pick.index],
    serial: pick.serial,
    shuffle,
  };
}
