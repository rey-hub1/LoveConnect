/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import {
  Moon,
  ScrollText,
  Wine,
  Flower2,
  Waves,
  Square,
  Leaf,
  Zap,
  Ribbon,
  Circle,
  Sunset,
  Terminal,
  Ruler,
} from 'lucide-react';
import { useTheme, type ThemeName } from '../theme/ThemeContext';
import { THEME_CONCEPTS } from '../theme/scenes';

const THEMES: { key: ThemeName; icon: React.ReactNode }[] = [
  { key: 'noir', icon: <Moon size={12} /> },
  { key: 'paper', icon: <ScrollText size={12} /> },
  { key: 'velvet', icon: <Wine size={12} /> },
  { key: 'sakura', icon: <Flower2 size={12} /> },
  { key: 'ocean', icon: <Waves size={12} /> },
  { key: 'mono', icon: <Square size={12} /> },
  { key: 'matcha', icon: <Leaf size={12} /> },
  { key: 'brat', icon: <Zap size={12} /> },
  { key: 'coquette', icon: <Ribbon size={12} /> },
  { key: 'y2k', icon: <Circle size={12} /> },
  { key: 'sunset', icon: <Sunset size={12} /> },
  { key: 'terminal', icon: <Terminal size={12} /> },
  { key: 'blueprint', icon: <Ruler size={12} /> },
];

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  /* Icon-only pills; the active one expands to show its name. With 13 worlds
     a full label-per-theme row would wrap into a menu, so the picker reads as
     a strip of glyphs and the tooltip + aria-label carry the concept names. */
  return (
    <div
      className="inline-flex flex-wrap items-center justify-end rounded-full p-0.5 select-none"
      style={{ background: 'var(--color-surface-soft)', border: '1px solid var(--color-hairline)' }}
      role="group"
      aria-label="Theme switch"
    >
      {THEMES.map(({ key, icon }) => {
        const active = theme === key;
        return (
          <button
            key={key}
            type="button"
            onClick={() => setTheme(key)}
            title={`${THEME_CONCEPTS[key].name} · ${THEME_CONCEPTS[key].concept}`}
            aria-pressed={active}
            aria-label={THEME_CONCEPTS[key].name}
            className="relative flex items-center justify-center gap-1.5 px-2 py-1 rounded-full transition-colors duration-200"
            style={{ color: active ? 'var(--color-bg)' : 'var(--color-ink-faint)' }}
          >
            {active && (
              <motion.span
                layoutId="theme-active-pill"
                transition={{ type: 'spring', stiffness: 500, damping: 38 }}
                className="absolute inset-0 rounded-full"
                style={{ background: 'var(--accent-grad)' }}
                aria-hidden="true"
              />
            )}
            <span className="relative z-10 flex items-center gap-1.5">
              {icon}
              {active && (
                <span className="text-[10px] font-bold uppercase tracking-widest">{key}</span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
