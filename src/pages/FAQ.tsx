import React from 'react';
import { Link } from 'react-router-dom';
import { Polos } from '../worlds/polos';
import { useLanguage } from '../i18n/LanguageContext';
import { useTitle } from '../components/useTitle';
import { TOTAL_QUESTIONS } from '../game/modes';
import { SITE } from '../config/site';
import type { TranslationKey } from '../i18n/translations';

const GROUPS: { title: TranslationKey; items: number[] }[] = [
  { title: 'faq.cat.basics', items: [1, 2] },
  { title: 'faq.cat.modes', items: [3, 4, 5] },
  { title: 'faq.cat.privacy', items: [6, 7, 8] },
];

export default function FAQ() {
  const { t } = useLanguage();
  useTitle(`${t('faq.pageTitle')} | ${SITE.name}`);
  const vars = { n: TOTAL_QUESTIONS };
  return (
    <Polos.Frame page="doc">
      <article className="doc doc-faq">
        <header className="doc-kepala">
          <h1 className="doc-judul">{t('faq.title')}</h1>
          <p className="doc-lead">{t('faq.lead')}</p>
        </header>
        <div className="doc-isi">
          {GROUPS.map(group => (
            <section key={group.title} className="doc-kelompok">
              <h2>{t(group.title)}</h2>
              {group.items.map(n => (
                <details key={n} className="doc-tanya" name="faq">
                  <summary>
                    <h3>{t(`faq.q${n}` as TranslationKey)}</h3>
                    <span className="doc-tanda" aria-hidden="true" />
                  </summary>
                  <p>{t(`faq.a${n}` as TranslationKey, vars)}</p>
                </details>
              ))}
            </section>
          ))}
        </div>
        <p className="doc-aksi">
          <span>{t('faq.more')}</span>
          <Link className="doc-tombol" to="/contact">{t('faq.moreLink')}</Link>
        </p>
      </article>
    </Polos.Frame>
  );
}
