import React from 'react';
import { Polos } from '../worlds/polos';
import { useLanguage } from '../i18n/LanguageContext';
import { useTitle } from '../components/useTitle';

export default function Home() {
  const { t } = useLanguage();
  useTitle(t('home.title'));
  return (
    <Polos.Frame page="home">
      <Polos.Home />
    </Polos.Frame>
  );
}
