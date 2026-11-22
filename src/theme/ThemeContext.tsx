/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';

export type ThemeName =
  | 'noir' | 'paper' | 'velvet' | 'sakura' | 'ocean'
  | 'mono' | 'matcha' | 'brat' | 'coquette' | 'y2k'
  | 'sunset' | 'terminal' | 'blueprint';

const STORAGE_KEY = 'loveconnect-theme';

/** Light "flat stock" material themes; every other theme is dark glass+glow.
    mono/matcha/brat/coquette/y2k share paper's flat-stock material with
    their own palettes (gallery white, matcha cream, lime, blush, chrome). */
const LIGHT_THEMES: ThemeName[] = ['paper', 'sakura', 'mono', 'matcha', 'brat', 'coquette', 'y2k'];

/** Cycle order used by toggleTheme. */
const THEME_ORDER: ThemeName[] = [
  'noir', 'paper', 'velvet', 'sakura', 'ocean',
  'mono', 'matcha', 'brat', 'coquette', 'y2k', 'sunset', 'terminal', 'blueprint',
];

function detectInitialTheme(): ThemeName {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored && THEME_ORDER.includes(stored as ThemeName)) return stored as ThemeName;
  } catch {
    /* localStorage unavailable */
  }
  return 'noir';
}

interface ThemeContextValue {
  theme: ThemeName;
  setTheme: (theme: ThemeName) => void;
  toggleTheme: () => void;
  isPaper: boolean;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeName>(detectInitialTheme);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* localStorage unavailable */
    }
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  /* Route every theme change through the View Transitions API when the
     browser supports it so the background cross-fades between worlds.
     Falls back to a plain state swap otherwise, and skips the animation
     entirely when the user prefers reduced motion. */
  const applyTheme = (t: ThemeName) => {
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (doc.startViewTransition && !reduce) {
      doc.startViewTransition(() => setThemeState(t));
    } else {
      setThemeState(t);
    }
  };

  const setTheme = (t: ThemeName) => applyTheme(t);
  const toggleTheme = () =>
    applyTheme(THEME_ORDER[(THEME_ORDER.indexOf(theme) + 1) % THEME_ORDER.length]);

  const value = useMemo(
    () => ({ theme, setTheme, toggleTheme, isPaper: LIGHT_THEMES.includes(theme) }),
    [theme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within a ThemeProvider');
  return ctx;
}
