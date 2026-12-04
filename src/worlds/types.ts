import type React from 'react';
import type { Deck } from '../game/useDeck';
import type { ModeInfo, Mode } from '../game/modes';
import { useLanguage } from '../i18n/LanguageContext';

export interface FrameProps {
  page: 'home' | 'play' | 'doc';
  children: React.ReactNode;
}

export interface PlayProps {
  mode: ModeInfo;
  deck: Deck;
  question: string;
}

/** Closing words once a stack runs out. */
export function useEnding(mode: Mode, deck: Deck) {
  const { t } = useLanguage();
  const verdict =
    deck.score.boy > deck.score.girl ? 'versus.boyWins'
    : deck.score.girl > deck.score.boy ? 'versus.girlWins'
    : 'versus.tie';
  return {
    title: t(mode === 'versus' ? verdict : `ending.${mode}.title`),
    detail: t(`ending.${mode}.detail`),
  };
}
