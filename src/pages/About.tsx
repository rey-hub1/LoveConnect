import React from 'react';
import { Link } from 'react-router-dom';
import { Polos } from '../worlds/polos';
import { useLanguage } from '../i18n/LanguageContext';
import { useTitle } from '../components/useTitle';
import { MODE_KEYS, TOTAL_QUESTIONS } from '../game/modes';
import { SITE } from '../config/site';
import type { TranslationKey } from '../i18n/translations';

export default function About() {
  const { t } = useLanguage();
  useTitle(`${t('about.pageTitle')} | ${SITE.name}`);
  const vars = { n: TOTAL_QUESTIONS, modes: MODE_KEYS.length, maker: SITE.maker };
  return (
    <Polos.Frame page="doc">
      <article className="doc doc-about">
        <header className="doc-kepala">
          <h1 className="doc-judul">{t('about.title')}</h1>
          <p className="doc-lead">{t('about.lead')}</p>
        </header>
        <div className="doc-isi">
          {[1, 2, 3, 4].map(n => (
            <section key={n} className="doc-bagian">
              <h2>{t(`about.s${n}Title` as TranslationKey)}</h2>
              <p>{t(`about.s${n}` as TranslationKey, vars)}</p>
            </section>
          ))}
        </div>
        <p className="doc-aksi">
          <Link className="doc-tombol" to="/">{t('about.cta')}</Link>
        </p>
      </article>
    </Polos.Frame>
  );
}
