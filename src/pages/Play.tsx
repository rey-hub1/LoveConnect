import React from 'react';
import { Navigate, useLocation, useParams } from 'react-router-dom';
import { Polos } from '../worlds/polos';
import { useLanguage } from '../i18n/LanguageContext';
import { useTitle } from '../components/useTitle';
import { useDeck } from '../game/useDeck';
import { isMode, poolOf, useModes, type Mode } from '../game/modes';
import { SITE } from '../config/site';

function Game({ mode }: { mode: Mode }) {
  const { language } = useLanguage();
  const { state } = useLocation();
  const deck = useDeck(mode, state?.resume === true);
  const info = useModes().find(m => m.key === mode)!;
  useTitle(`${info.label} | ${SITE.name}`);
  return (
    <Polos.Frame page="play">
      <Polos.Play mode={info} deck={deck} question={poolOf(mode, language)[deck.index]} />
    </Polos.Frame>
  );
}

export default function Play() {
  const { modeId } = useParams<{ modeId: string }>();
  if (!isMode(modeId)) return <Navigate to="/" replace />;
  return <Game key={modeId} mode={modeId} />;
}
