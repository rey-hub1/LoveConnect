import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { useTheme, type ThemeName } from '../theme/ThemeContext';
import { ThemeBackground, TitleOrnament } from '../theme/scenes';
import LanguageToggle from './LanguageToggle';
import ThemeToggle from './ThemeToggle';

const PROGRAMMER_NAME = "Reyno Nawfal Ghaisan";

interface LayoutProps {
  children: React.ReactNode;
}

/* Wide display faces (bold grotesques, monospace) run far wider than
   Cormorant at the default clamp, so each of them gets its own scale to
   keep the wordmark on one line from 320px up. */
const TITLE_SIZE: Partial<Record<ThemeName, string>> = {
  velvet: 'clamp(2.4rem, 7.5vw, 5.4rem)',
  mono: 'clamp(2.1rem, 7.4vw, 4.6rem)',
  matcha: 'clamp(2.3rem, 8vw, 5rem)',
  brat: 'clamp(2.1rem, 7.6vw, 4.8rem)',
  y2k: 'clamp(2.1rem, 7.4vw, 4.6rem)',
  terminal: 'clamp(1.45rem, 6.2vw, 3.7rem)',
  blueprint: 'clamp(1.4rem, 6vw, 3.6rem)',
};

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const { t } = useLanguage();
  const { theme, isPaper } = useTheme();
  // Italic/weight/tracking come from the per-theme title tokens so each
  // world gets its own wordmark voice without extra branching here.
  const titleFontSize = TITLE_SIZE[theme] ?? 'clamp(3rem, 10vw, 7rem)';

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden">
      <ThemeBackground />

      {/* Main */}
      <main className="flex-1 flex flex-col px-6 py-8 lg:px-16 lg:py-12 max-w-6xl mx-auto w-full">
        {/* Header */}
        <header className="text-center mb-10 md:mb-16 relative">
          <div className="flex justify-center md:justify-end items-center gap-2 mb-4 md:absolute md:top-0 md:right-0 md:mb-0">
            <LanguageToggle />
            <ThemeToggle />
          </div>
          <motion.div
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            className="md:mt-12"
          >
            <Link to="/" className="inline-block group">
              {isPaper ? (
                <div className="inline-flex flex-col items-center gap-2">
                  <div style={{ width: '100%', height: 1, background: 'var(--color-hairline)' }} />
                  <h1
                    className="leading-none"
                    style={{
                      fontSize: titleFontSize,
                      fontStyle: 'var(--title-style)',
                      fontWeight: 'var(--title-weight)',
                      letterSpacing: 'var(--title-tracking)',
                      fontFamily: 'var(--font-display)',
                      color: 'var(--color-ink)',
                    }}
                  >
                    Truth or Truth
                  </h1>
                  <div style={{ width: '100%', height: 1, background: 'var(--color-hairline)' }} />
                </div>
              ) : (
                <h1
                  className="leading-none"
                  style={{
                    fontSize: titleFontSize,
                    fontStyle: 'var(--title-style)',
                    fontWeight: 'var(--title-weight)',
                    letterSpacing: 'var(--title-tracking)',
                    fontFamily: 'var(--font-display)',
                    background: 'linear-gradient(135deg, var(--color-brand-gold) 0%, var(--color-brand-ivory) 45%, var(--color-brand-rose) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    filter: 'drop-shadow(0 2px 20px var(--title-glow))',
                  }}
                >
                  Truth or Truth
                </h1>
              )}
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ delay: 0.3, duration: 0.6, ease: 'easeOut' }}
            className="flex items-center justify-center gap-4 mt-4 mb-3"
          >
            <TitleOrnament />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="tracking-[0.25em] uppercase text-xs md:text-sm font-medium"
            style={{ color: isPaper ? 'var(--color-ink-soft)' : 'rgba(var(--ink-rgb),0.75)', letterSpacing: '0.25em' }}
          >
            {t('layout.tagline')}
          </motion.p>
        </header>

        <div className="flex-1">
          {children}
        </div>

        {/* Footer */}
        <footer
          className="mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-6"
          style={{ borderTop: isPaper ? '1px solid var(--color-hairline)' : '1px solid rgba(var(--accent-rgb),0.1)' }}
        >
          <div className="flex flex-col gap-1">
            <p
              className="text-xs tracking-widest uppercase font-medium"
              style={{ color: isPaper ? 'var(--color-ink-soft)' : 'rgba(var(--accent-rgb),0.7)' }}
            >
              {PROGRAMMER_NAME}
            </p>
            <p
              className="text-[10px] italic"
              style={{ color: isPaper ? 'var(--color-ink-faint)' : 'rgba(var(--ink-rgb),0.5)' }}
            >
              {t('layout.footerCraft')}
            </p>
          </div>

          <nav className="flex gap-8 text-[10px] uppercase tracking-[0.2em] font-medium" aria-label="Footer Navigation">
            {[
              { to: '/about', label: t('nav.about') },
              { to: '/faq', label: t('nav.faq') },
              { to: '/contact', label: t('nav.contact') },
            ].map(({ to, label }) => {
              const activeColor = isPaper ? 'var(--color-ink)' : 'rgba(var(--accent-rgb),0.9)';
              const inactiveColor = isPaper ? 'var(--color-ink-faint)' : 'rgba(var(--ink-rgb),0.3)';
              return (
                <Link
                  key={to}
                  to={to}
                  className="transition-colors duration-200"
                  style={{
                    color: location.pathname === to ? activeColor : inactiveColor,
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = activeColor)}
                  onMouseLeave={e => (e.currentTarget.style.color = location.pathname === to ? activeColor : inactiveColor)}
                >
                  {label}
                </Link>
              );
            })}
          </nav>
        </footer>
      </main>
    </div>
  );
}
