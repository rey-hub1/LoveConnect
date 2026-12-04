import React from 'react';
import { NavLink } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';

export function LangSwitch() {
  const { language, setLanguage, t } = useLanguage();
  return (
    <div className="sw sw-lang" role="group" aria-label={t('ui.language')}>
      {(['id', 'en'] as const).map(lang => (
        <button key={lang} type="button" aria-pressed={language === lang} onClick={() => setLanguage(lang)}>
          {lang.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export function NavLinks() {
  const { t } = useLanguage();
  return (
    <nav className="tautan" aria-label="Info">
      <NavLink to="/about">{t('nav.about')}</NavLink>
      <NavLink to="/faq">{t('nav.faq')}</NavLink>
      <NavLink to="/contact">{t('nav.contact')}</NavLink>
    </nav>
  );
}
