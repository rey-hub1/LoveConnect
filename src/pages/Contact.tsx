import React from 'react';
import { Polos } from '../worlds/polos';
import { useLanguage } from '../i18n/LanguageContext';
import { useTitle } from '../components/useTitle';
import { SITE } from '../config/site';

export default function Contact() {
  const { t } = useLanguage();
  useTitle(`${t('contact.pageTitle')} | ${SITE.name}`);
  return (
    <Polos.Frame page="doc">
      <article className="doc doc-contact">
        <header className="doc-kepala">
          <h1 className="doc-judul">{t('contact.title')}</h1>
          <p className="doc-lead">{t('contact.lead')}</p>
        </header>
        <div className="doc-isi">
          <section className="doc-bagian">
            <h2>{t('contact.s1Title')}</h2>
            <p>{t('contact.s1')}</p>
            <p className="doc-aksi">
              <a className="doc-tombol" href={SITE.feedbackUrl} target="_blank" rel="noopener noreferrer">
                {t('contact.s1Link')}
              </a>
            </p>
          </section>
          <section className="doc-bagian">
            <h2>{t('contact.s2Title')}</h2>
            <p>{t('contact.s2')}</p>
          </section>
          <section className="doc-bagian">
            <h2>{t('contact.s3Title')}</h2>
            <p>{t('contact.s3', { maker: SITE.maker })}</p>
          </section>
        </div>
      </article>
    </Polos.Frame>
  );
}
