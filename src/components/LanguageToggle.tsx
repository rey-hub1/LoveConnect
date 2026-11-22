/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      className="inline-flex items-center rounded-full p-0.5 select-none"
      style={{ background: 'var(--color-surface-soft)', border: '1px solid var(--color-hairline)' }}
      role="group"
      aria-label="Language switch"
    >
      {(['id', 'en'] as const).map(lang => {
        const active = language === lang;
        return (
          <button
            key={lang}
            type="button"
            onClick={() => setLanguage(lang)}
            aria-pressed={active}
            className="relative px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest transition-colors duration-200"
            style={{ color: active ? 'var(--color-bg)' : 'var(--color-ink-faint)' }}
          >
            {active && (
              <motion.span
                layoutId="lang-active-pill"
                transition={{ type: 'spring', stiffness: 500, damping: 38 }}
                className="absolute inset-0 rounded-full"
                style={{ background: 'var(--accent-grad)' }}
                aria-hidden="true"
              />
            )}
            <span className="relative z-10">{lang}</span>
          </button>
        );
      })}
    </div>
  );
}
