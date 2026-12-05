import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../i18n/LanguageContext';
import { LangSwitch, NavLinks } from '../../components/Controls';
import { Marked } from '../../game/Marked';
import { TOTAL_QUESTIONS, useModes } from '../../game/modes';
import { debateCards } from '../../data/debateCards';
import { readLatestUnfinishedRound } from '../../game/roundStorage';
import { useSample } from '../../game/useSample';
import { SITE } from '../../config/site';
import { useEnding, type FrameProps, type PlayProps } from '../types';
import './polos.css';

const wordmark = new URL('./wordmark.svg', import.meta.url).href;

function Frame({ page, children }: FrameProps) {
  const { t } = useLanguage();
  return (
    <div className={`w w-polos is-${page}`}>
      <header className="po-atas">
        <p className="po-merek"><Link to="/">{SITE.name}</Link></p>
        <LangSwitch />
      </header>
      <main className="po-isi">{children}</main>
      <footer className="po-bawah">
        <span>{t('brand.by')} {SITE.maker}</span>
        <NavLinks />
      </footer>
    </div>
  );
}

function Home() {
  const { t } = useLanguage();
  const modes = useModes();
  const sample = useSample();
  const [savedRound, setSavedRound] = useState(readLatestUnfinishedRound);
  const savedMode = modes.find(m => m.key === savedRound?.mode);
  const shown = modes.find(m => m.key === sample.mode)!;

  useEffect(() => {
    const refresh = () => setSavedRound(readLatestUnfinishedRound());
    window.addEventListener('storage', refresh);
    return () => window.removeEventListener('storage', refresh);
  }, []);

  return (
    <div className="po-rumah">
      <div className="po-kiri">
        <h1 className="po-judul">
          <img src={wordmark} alt={SITE.name} width={425} height={215} />
        </h1>
        <p className="po-semboyan">{t('brand.slogan')} {t('brand.statsLong', { n: TOTAL_QUESTIONS, modes: modes.length })}</p>
        {savedRound && savedMode ? (
          <section className="po-contoh po-lanjut-rumah" aria-labelledby="po-lanjut-judul">
            <h2 id="po-lanjut-judul" className="po-q">{t('home.resumeTitle')}</h2>
            <p className="po-asal">
              <strong>{savedMode.label}</strong>
              <span>{t('play.progress', { n: savedRound.pos + 1, total: savedMode.count })}</span>
            </p>
            <div className="po-contoh-aksi">
              <Link className="po-tombol" to={`/play/${savedMode.key}`} state={{ resume: true }}>{t('play.resume')}</Link>
            </div>
          </section>
        ) : (
          <section className="po-contoh" aria-label={t('home.sample')}>
            <p key={sample.serial} className="po-q" aria-live="polite"><Marked text={sample.text} /></p>
            <p className="po-asal"><span>{t('home.sampleFrom', { mode: shown.label })}</span><span>{sample.number} / {sample.total}</span></p>
            <div className="po-contoh-aksi">
              <Link className="po-tombol" to={`/play/${shown.key}`}>{t('home.open', { mode: shown.label })}</Link>
              <button type="button" className="po-teks" onClick={sample.shuffle}>{t('home.another')}</button>
            </div>
          </section>
        )}
      </div>
      <ul className="po-daftar" aria-label={t('ui.modes')}>
        {modes.map(m => (
          <li key={m.key}>
            <Link className="po-baris" to={`/play/${m.key}`}>
              <span className="po-baris-nama">{m.label}</span>
              <span className="po-baris-jml">{m.count}</span>
              <span className="po-baris-ket">{m.desc}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Play({ mode, deck, question }: PlayProps) {
  const { t, language } = useLanguage();
  const end = useEnding(mode.key, deck);
  const versus = mode.key === 'versus';
  const parting = mode.key === 'parting';
  const debate = mode.key === 'debat' ? debateCards[language][deck.index] : null;
  const endingHeading = useRef<HTMLHeadingElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const wasAwaitingResume = useRef(deck.awaitingResume);

  useEffect(() => {
    if (deck.done) endingHeading.current?.focus();
    else if (wasAwaitingResume.current && !deck.awaitingResume) stage.current?.focus({ preventScroll: true });
    wasAwaitingResume.current = deck.awaitingResume;
  }, [deck.done, deck.awaitingResume]);

  const shown = deck.drawn;

  return (
    <div className="po-main">
      <div className="po-kepala">
        <h1>{mode.label}</h1>
        <p className="po-hitung" aria-label={t('play.progress', { n: shown, total: deck.total })}>
          <b>{shown}</b> / {deck.total}
        </p>
      </div>
      <div className="po-garis" aria-hidden="true">
        <i style={{ transform: `scaleX(${shown / deck.total})` }} />
      </div>

      <div ref={stage} tabIndex={-1} className="po-panggung" aria-live="polite">
        {deck.awaitingResume ? (
          <div>
            <h2 className="po-q besar">{t('play.resumeTitle')}</h2>
            <p className="po-catatan">{t('play.resumeDetail', { n: shown, total: deck.total })}</p>
          </div>
        ) : deck.done ? (
          <div key="done" className="po-muncul">
            <h2 ref={endingHeading} tabIndex={-1} className="po-q besar">{end.title}</h2>
            <p className="po-habis-kata">{end.detail}</p>
            <div className="po-kesan">
              <p>{t('ending.feedbackPrompt')}</p>
              <a className="po-teks" href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer">
                {t('ending.feedbackLink')}
                <ArrowUpRight size={16} aria-hidden="true" focusable="false" />
              </a>
            </div>
          </div>
        ) : debate ? (
          <div key={deck.drawn} className="po-muncul po-debat">
            <h2 className="po-q besar"><Marked text={debate.thesis} /></h2>
            <dl className="po-argumen">
              <div>
                <dt>{t('debate.for')}</dt>
                <dd>{debate.for}</dd>
              </div>
              <div>
                <dt>{t('debate.against')}</dt>
                <dd>{debate.against}</dd>
              </div>
            </dl>
            <p className="po-tanggapan">{debate.prompt}</p>
            {deck.drawn === 1 && <p className="po-catatan">{t('debate.turns')}</p>}
          </div>
        ) : (
          <div key={deck.drawn} className="po-muncul">
            <p className="po-q besar"><Marked text={question} /></p>
            {versus && <p className="po-catatan">{t(deck.negative ? 'versus.minus' : 'versus.plus')}</p>}
            {parting && deck.drawn === 1 && <p className="po-catatan">{t('parting.note')}</p>}
          </div>
        )}
        {deck.saveUnavailable && <p className="po-catatan">{t('play.saveUnavailable')}</p>}
      </div>

      <div className="po-aksi">
        {versus && !deck.awaitingResume && (
          <div className="po-suara" role="group" aria-label={t('versus.pick')}>
            <button type="button" className="po-pilih" disabled={deck.done} onClick={() => deck.vote('boy')}>
              <span>{t('versus.boy')}</span><b>{deck.score.boy}</b>
            </button>
            <button type="button" className="po-pilih" disabled={deck.done} onClick={() => deck.vote('girl')}>
              <span>{t('versus.girl')}</span><b>{deck.score.girl}</b>
            </button>
          </div>
        )}
        {deck.awaitingResume
          ? <button type="button" className="po-tombol besar" onClick={deck.resume}>{t('play.resume')}</button>
          : deck.done
          ? <button type="button" className="po-tombol besar" onClick={deck.reset}>{t('play.again')}</button>
          : !versus && (
            <button type="button" className="po-tombol besar" onClick={deck.next}>
              {t(debate ? (shown === deck.total ? 'debate.finish' : 'debate.next') : 'play.next')}
            </button>
          )}
        <div className="po-aksi-lain">
          {deck.awaitingResume ? (
            <button type="button" className="po-tombol-sekunder" onClick={deck.reset}>{t('play.startNew')}</button>
          ) : (
            <button
              type="button"
              className="po-tombol-sekunder"
              aria-label={t('play.previous')}
              disabled={!deck.canGoBack}
              onClick={deck.previous}
            >
              <ArrowLeft size={18} aria-hidden="true" focusable="false" />
              {t('play.previousShort')}
            </button>
          )}
          <Link className="po-teks" to="/">{t('play.back')}</Link>
        </div>
      </div>
    </div>
  );
}

export const Polos = { Frame, Home, Play };
