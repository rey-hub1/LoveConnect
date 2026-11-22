/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useTheme } from './ThemeContext';
import type { ThemeName } from './ThemeContext';

/* ─────────────────────────────────────────────
   Theme concept engine — the 5 themes as 5
   distinct visual "worlds", not just palettes.

   Consumers (Layout / Home / Play):
   - <ThemeBackground />  full-screen fixed scene for the current theme
   - <TitleOrnament />    divider ornament under the page title
   - <CardDecor />        decor layer inside `relative overflow-hidden` cards
───────────────────────────────────────────── */

export interface ThemeConceptMeta { id: ThemeName; name: string; concept: string; }

export const THEME_CONCEPTS: Record<ThemeName, ThemeConceptMeta> = {
  noir:      { id: 'noir',      name: 'Midnight Lounge',    concept: 'Candlelit glass & gold dust' },
  paper:     { id: 'paper',     name: 'Letterpress Desk',   concept: 'Index cards & pushpins' },
  velvet:    { id: 'velvet',    name: 'Tarot Parlor',       concept: 'Art-deco mystique' },
  sakura:    { id: 'sakura',    name: 'Hanami Garden',      concept: 'Falling petals & washi' },
  ocean:     { id: 'ocean',     name: 'Bioluminescent Abyss', concept: 'Rising bubbles & light rays' },
  mono:      { id: 'mono',      name: 'Gallery White',      concept: 'Swiss grid & one blue dot' },
  matcha:    { id: 'matcha',    name: 'Matcha Café',        concept: 'Whisked green & cream' },
  brat:      { id: 'brat',      name: 'Brat Lime',          concept: 'Loud lime, flat & proud' },
  coquette:  { id: 'coquette',  name: 'Coquette Parlor',    concept: 'Pearls & soft blush' },
  y2k:       { id: 'y2k',       name: 'Y2K Chrome',         concept: 'Bubbles & iridescence' },
  sunset:    { id: 'sunset',    name: 'Dusk Drive',         concept: 'Horizon sun & stars' },
  terminal:  { id: 'terminal',  name: 'Phosphor Terminal',  concept: 'CRT glow & scanlines' },
  blueprint: { id: 'blueprint', name: 'Blueprint Desk',     concept: 'Draft grid & plus marks' },
};

/* Deterministic particle data — fixed const tuples, no Math.random at module
   scope (SSR/hydration-safe). All delays are negative so every scene is
   already "mid-performance" on first paint. */

interface DustMote { left: string; top: string; size: number; delay: number; duration: number; }

const NOIR_DUST: readonly DustMote[] = [
  { left: '8%',  top: '32%', size: 2, delay: -0.4, duration: 9 },
  { left: '15%', top: '70%', size: 3, delay: -1.2, duration: 11 },
  { left: '22%', top: '25%', size: 2, delay: -2.4, duration: 8 },
  { left: '31%', top: '55%', size: 3, delay: -3.1, duration: 12 },
  { left: '40%', top: '80%', size: 2, delay: -0.6, duration: 7 },
  { left: '49%', top: '44%', size: 3, delay: -4.5, duration: 13 },
  { left: '58%', top: '22%', size: 2, delay: -5.8, duration: 10 },
  { left: '66%', top: '62%', size: 3, delay: -2.0, duration: 8.5 },
  { left: '74%', top: '38%', size: 2, delay: -6.4, duration: 11.5 },
  { left: '82%', top: '85%', size: 3, delay: -7.2, duration: 9.5 },
  { left: '89%', top: '28%', size: 2, delay: -3.8, duration: 12.5 },
  { left: '95%', top: '58%', size: 2, delay: -7.9, duration: 7.6 },
];

interface Petal { left: string; size: number; opacity: number; delay: number; duration: number; }

const SAKURA_PETALS: readonly Petal[] = [
  { left: '4%',  size: 14, opacity: 0.75, delay: -2,  duration: 12 },
  { left: '12%', size: 10, opacity: 0.6,  delay: -9,  duration: 15 },
  { left: '21%', size: 16, opacity: 0.85, delay: -5,  duration: 11 },
  { left: '30%', size: 12, opacity: 0.65, delay: -12, duration: 16 },
  { left: '41%', size: 14, opacity: 0.8,  delay: -7,  duration: 13 },
  { left: '52%', size: 10, opacity: 0.55, delay: -13, duration: 17 },
  { left: '63%', size: 15, opacity: 0.7,  delay: -3,  duration: 12.5 },
  { left: '72%', size: 11, opacity: 0.6,  delay: -10, duration: 14.5 },
  { left: '84%', size: 16, opacity: 0.8,  delay: -6,  duration: 10.5 },
  { left: '93%', size: 13, opacity: 0.7,  delay: -14, duration: 15.5 },
];

interface Bubble { left: string; size: number; delay: number; duration: number; }

const OCEAN_BUBBLES: readonly Bubble[] = [
  { left: '6%',  size: 6,  delay: -2,    duration: 11 },
  { left: '13%', size: 10, delay: -9,    duration: 14 },
  { left: '22%', size: 4,  delay: -5,    duration: 9.5 },
  { left: '31%', size: 12, delay: -13,   duration: 15 },
  { left: '40%', size: 7,  delay: -7.5,  duration: 12.5 },
  { left: '48%', size: 14, delay: -1,    duration: 16 },
  { left: '57%', size: 5,  delay: -11,   duration: 10 },
  { left: '66%', size: 9,  delay: -4,    duration: 13.5 },
  { left: '74%', size: 6,  delay: -14.5, duration: 11.5 },
  { left: '82%', size: 11, delay: -8,    duration: 15.5 },
  { left: '90%', size: 4,  delay: -3,    duration: 9 },
  { left: '96%', size: 8,  delay: -12,   duration: 14.5 },
];

interface LightRay { left: string; width: number; rotate: number; delay: number; }

const OCEAN_RAYS: readonly LightRay[] = [
  { left: '15%', width: 140, rotate: 14,  delay: 0 },
  { left: '45%', width: 180, rotate: -10, delay: -3 },
  { left: '75%', width: 120, rotate: 18,  delay: -6 },
];

interface Star { left: string; top: string; size: number; delay: number; duration: number; }

/* Velvet starfield — fixed tuples so the parlor ceiling never reshuffles. */
const VELVET_STARS: readonly Star[] = [
  { left: '6%',  top: '12%', size: 2, delay: -0.4, duration: 2.8 },
  { left: '14%', top: '34%', size: 3, delay: -1.6, duration: 3.6 },
  { left: '22%', top: '8%',  size: 2, delay: -2.2, duration: 3.1 },
  { left: '30%', top: '26%', size: 2, delay: -0.9, duration: 4.0 },
  { left: '38%', top: '10%', size: 3, delay: -2.8, duration: 3.3 },
  { left: '47%', top: '30%', size: 2, delay: -1.2, duration: 2.6 },
  { left: '55%', top: '7%',  size: 2, delay: -3.1, duration: 3.8 },
  { left: '63%', top: '28%', size: 3, delay: -0.6, duration: 3.0 },
  { left: '71%', top: '12%', size: 2, delay: -2.0, duration: 4.2 },
  { left: '79%', top: '32%', size: 2, delay: -1.0, duration: 2.9 },
  { left: '87%', top: '9%',  size: 3, delay: -2.5, duration: 3.5 },
  { left: '93%', top: '26%', size: 2, delay: -1.8, duration: 3.2 },
];

interface Cloud { top: string; width: number; delay: number; duration: number; opacity: number; }

/* Sakura spring clouds — wide soft ellipses drifting sideways. */
const SAKURA_CLOUDS: readonly Cloud[] = [
  { top: '9%',  width: 340, delay: -6,  duration: 30, opacity: 0.5 },
  { top: '22%', width: 460, delay: -18, duration: 38, opacity: 0.35 },
  { top: '4%',  width: 260, delay: -12, duration: 26, opacity: 0.45 },
];

interface Jelly { left: string; top: string; size: number; delay: number; duration: number; }

/* Ocean jellyfish — two slow drifters, bell + tentacle strands. */
const OCEAN_JELLIES: readonly Jelly[] = [
  { left: '12%', top: '38%', size: 54, delay: -3, duration: 12 },
  { left: '78%', top: '55%', size: 38, delay: -8, duration: 14 },
];

/* ── Gen-Z minimalist worlds ──
   One shared ambient-floater pool serves mono, matcha, coquette and
   terminal; each world restyles it via its own --accent-rgb. Fixed
   tuples, negative delays, SSR-safe. */
const FLOATERS: readonly DustMote[] = [
  { left: '7%',  top: '28%', size: 3, delay: -0.5, duration: 9.5 },
  { left: '16%', top: '64%', size: 2, delay: -2.1, duration: 11 },
  { left: '26%', top: '22%', size: 2, delay: -3.4, duration: 8.5 },
  { left: '35%', top: '72%', size: 3, delay: -1.3, duration: 12 },
  { left: '44%', top: '40%', size: 2, delay: -5.2, duration: 10 },
  { left: '54%', top: '84%', size: 3, delay: -0.8, duration: 8 },
  { left: '63%', top: '18%', size: 2, delay: -6.1, duration: 11.5 },
  { left: '72%', top: '55%', size: 3, delay: -2.7, duration: 9 },
  { left: '81%', top: '30%', size: 2, delay: -4.4, duration: 12.5 },
  { left: '90%', top: '70%', size: 3, delay: -1.9, duration: 10.5 },
  { left: '95%', top: '36%', size: 2, delay: -7.3, duration: 8 },
  { left: '48%', top: '10%', size: 2, delay: -5.7, duration: 13 },
];

/* Y2K chrome bubbles rising like a soda glass. */
const Y2K_BUBBLES: readonly Bubble[] = [
  { left: '8%',  size: 10, delay: -3,  duration: 13 },
  { left: '19%', size: 6,  delay: -8,  duration: 11 },
  { left: '30%', size: 14, delay: -1,  duration: 15 },
  { left: '41%', size: 5,  delay: -10, duration: 10 },
  { left: '52%', size: 9,  delay: -5,  duration: 14 },
  { left: '64%', size: 12, delay: -12, duration: 12 },
  { left: '75%', size: 6,  delay: -2,  duration: 11.5 },
  { left: '86%', size: 11, delay: -9,  duration: 13.5 },
  { left: '94%', size: 5,  delay: -6,  duration: 10.5 },
];

/* Dusk Drive stars — upper sky only, above the horizon sun. */
const SUNSET_STARS: readonly Star[] = [
  { left: '6%',  top: '10%', size: 2, delay: -0.6, duration: 3.4 },
  { left: '15%', top: '26%', size: 2, delay: -2.2, duration: 4.1 },
  { left: '24%', top: '6%',  size: 3, delay: -1.1, duration: 3.0 },
  { left: '33%', top: '34%', size: 2, delay: -3.3, duration: 3.8 },
  { left: '42%', top: '14%', size: 2, delay: -0.4, duration: 4.4 },
  { left: '51%', top: '30%', size: 2, delay: -2.7, duration: 3.2 },
  { left: '60%', top: '8%',  size: 3, delay: -1.8, duration: 4.0 },
  { left: '69%', top: '24%', size: 2, delay: -3.9, duration: 3.5 },
  { left: '78%', top: '12%', size: 2, delay: -0.9, duration: 4.2 },
  { left: '87%', top: '32%', size: 2, delay: -2.4, duration: 3.1 },
  { left: '94%', top: '16%', size: 3, delay: -1.5, duration: 3.7 },
  { left: '28%', top: '42%', size: 2, delay: -4.6, duration: 4.3 },
];

/* Blueprint plus marks drifting over the drafting grid. */
interface PlusMark { left: string; top: string; size: number; delay: number; duration: number; }

const BLUEPRINT_PLUSES: readonly PlusMark[] = [
  { left: '10%', top: '20%', size: 14, delay: -1, duration: 12 },
  { left: '30%', top: '60%', size: 12, delay: -4, duration: 14 },
  { left: '52%', top: '28%', size: 14, delay: -2, duration: 11 },
  { left: '68%', top: '74%', size: 12, delay: -6, duration: 15 },
  { left: '84%', top: '38%', size: 14, delay: -3, duration: 13 },
  { left: '22%', top: '84%', size: 10, delay: -8, duration: 12 },
];

/* ─────────────────────────────────────────────
   ThemeBackground
───────────────────────────────────────────── */

export function ThemeBackground(): React.ReactNode {
  const { theme } = useTheme();

  if (theme === 'paper') {
    return (
      <>
        {/* Paper background: flat cream stock + subtle grain, no glow */}
        <div className="fixed inset-0 -z-30" style={{ background: 'var(--color-bg)' }} />
        <div className="fixed inset-0 -z-20 paper-texture" />
        {/* Legal-pad margin rules framing the content column, fading at the edges */}
        <div
          className="fixed top-0 bottom-0 -z-20 pointer-events-none hidden md:block"
          aria-hidden="true"
          style={{
            left: 'max(1.5rem, calc(50% - 34rem))',
            width: 1,
            background: 'linear-gradient(to bottom, transparent, rgba(163,58,50,0.4) 12%, rgba(163,58,50,0.4) 88%, transparent)',
          }}
        />
        <div
          className="fixed top-0 bottom-0 -z-20 pointer-events-none hidden md:block"
          aria-hidden="true"
          style={{
            right: 'max(1.5rem, calc(50% - 34rem))',
            width: 1,
            background: 'linear-gradient(to bottom, transparent, rgba(163,58,50,0.4) 12%, rgba(163,58,50,0.4) 88%, transparent)',
          }}
        />
        {/* Binder holes along the left edge */}
        <div className="fixed top-0 bottom-0 -z-20 pointer-events-none hidden md:block" aria-hidden="true">
          {['22%', '50%', '78%'].map(top => (
            <div
              key={top}
              style={{
                position: 'absolute',
                top,
                left: 'max(0.6rem, calc(50% - 37rem))',
                width: 14,
                height: 14,
                borderRadius: '50%',
                background: 'var(--color-bg-alt)',
                border: '1px solid var(--color-hairline)',
                boxShadow: 'inset 0 1px 2px rgba(36,31,22,0.25)',
              }}
            />
          ))}
        </div>
      </>
    );
  }

  if (theme === 'velvet') {
    return (
      <>
        <div className="fixed inset-0 -z-30" style={{ background: 'var(--color-bg)' }} />
        {/* Art-deco diamond lattice */}
        <div className="deco-lattice fixed inset-0 -z-20" style={{ opacity: 0.35 }} aria-hidden="true" />
        {/* Velvet starfield in the upper sky */}
        <div className="fixed inset-x-0 top-0 -z-20 pointer-events-none" aria-hidden="true" style={{ height: '38vh' }}>
          {VELVET_STARS.map((s, i) => (
            <div
              key={i}
              className="animate-twinkle absolute"
              style={{
                left: s.left,
                top: s.top,
                width: s.size,
                height: s.size,
                borderRadius: '50%',
                background: 'rgba(var(--accent-rgb),0.9)',
                boxShadow: '0 0 8px rgba(var(--accent-rgb),0.8)',
                animationDelay: `${s.delay}s`,
                animationDuration: `${s.duration}s`,
              }}
            />
          ))}
        </div>
        {/* Candle glow — wide gold wash from above */}
        <div
          className="fixed -z-20 animate-pulse-glow"
          style={{
            top: '-15%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '70vw',
            height: '45vw',
            maxWidth: '900px',
            maxHeight: '560px',
            borderRadius: '50%',
            background: 'radial-gradient(ellipse at center, rgba(var(--accent-rgb),0.08) 0%, transparent 70%)',
            filter: 'blur(40px)',
          }}
        />
        {/* Velvet rose side orb */}
        <div
          className="fixed -z-20 animate-pulse-glow"
          style={{
            bottom: '5%',
            right: '-15%',
            width: '45vw',
            height: '45vw',
            borderRadius: '50%',
            background: 'radial-gradient(ellipse, rgba(224,106,146,0.05) 0%, transparent 70%)',
            filter: 'blur(60px)',
            animationDelay: '2s',
          }}
        />
        {/* Crescent moon with a soft halo, upper-left */}
        <div
          className="fixed -z-20 pointer-events-none hidden sm:block"
          aria-hidden="true"
          style={{ top: '9%', left: '7%', width: 74, height: 74 }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '50%',
              background: 'radial-gradient(circle at 35% 35%, #f6e7ee, rgba(var(--accent-rgb),0.55) 70%, transparent 72%)',
              boxShadow: '0 0 44px rgba(var(--accent-rgb),0.35)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '50%',
              background: 'var(--color-bg)',
              transform: 'translate(26%, -12%)',
            }}
          />
        </div>
        {/* Zodiac band along the bottom, fading upward */}
        <svg
          className="fixed bottom-0 left-0 right-0 -z-20 pointer-events-none"
          aria-hidden="true"
          width="100%"
          height="90"
          viewBox="0 0 1200 90"
          preserveAspectRatio="xMidYMax slice"
          style={{
            opacity: 0.5,
            maskImage: 'linear-gradient(to top, black 30%, transparent)',
            WebkitMaskImage: 'linear-gradient(to top, black 30%, transparent)',
          }}
        >
          <g style={{ stroke: 'rgba(var(--accent-rgb),0.4)' }} strokeWidth={1.2} fill="none">
            <circle cx="150" cy="62" r="10" />
            <circle cx="330" cy="48" r="7" />
            <rect x="492" y="50" width="16" height="16" transform="rotate(45 500 58)" />
            <path d="M660,68 L676,44 L692,68 Z" />
            <circle cx="850" cy="58" r="9" />
            <path d="M1020,66 L1036,46 L1052,66" />
          </g>
          <g style={{ fill: 'rgba(var(--accent-rgb),0.5)' }}>
            <circle cx="150" cy="62" r="1.6" />
            <circle cx="330" cy="48" r="1.6" />
            <circle cx="500" cy="58" r="1.6" />
            <circle cx="676" cy="56" r="1.6" />
            <circle cx="850" cy="58" r="1.6" />
            <circle cx="1036" cy="56" r="1.6" />
          </g>
        </svg>
        {/* Vignette */}
        <div
          className="fixed inset-0 -z-10 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at center, transparent 45%, rgba(var(--vignette-rgb),0.55) 100%)',
          }}
        />
      </>
    );
  }

  if (theme === 'sakura') {
    return (
      <>
        <div className="fixed inset-0 -z-30" style={{ background: 'var(--color-bg)' }} />
        {/* Drifting spring clouds */}
        <div className="fixed inset-x-0 top-0 -z-20 pointer-events-none overflow-hidden" aria-hidden="true" style={{ height: '34vh' }}>
          {SAKURA_CLOUDS.map((c, i) => (
            <div
              key={i}
              className="animate-cloud-drift absolute"
              style={{
                top: c.top,
                left: `${8 + i * 30}%`,
                width: c.width,
                height: c.width / 3.4,
                borderRadius: '50%',
                background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.85), rgba(255,251,252,0) 70%)',
                opacity: c.opacity,
                filter: 'blur(6px)',
                animationDelay: `${c.delay}s`,
                animationDuration: `${c.duration}s`,
              }}
            />
          ))}
        </div>
        {/* Pale spring sun — kept below the header toggles so it never
            washes out the theme chips sitting in the top-right corner */}
        <div
          className="fixed -z-20"
          aria-hidden="true"
          style={{
            top: '17%',
            right: '10%',
            width: 180,
            height: 180,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(212,162,78,0.10), transparent 70%)',
          }}
        />
        {/* Falling petals */}
        <div className="fixed inset-0 -z-20 pointer-events-none" aria-hidden="true">
          {SAKURA_PETALS.map((p, i) => (
            <div
              key={i}
              className="animate-petal-fall absolute"
              style={{
                left: p.left,
                top: 0,
                width: p.size,
                height: p.size,
                background: 'linear-gradient(135deg, #f2b8c6, #e79ab0)',
                opacity: p.opacity,
                borderRadius: '80% 0 80% 0',
                animationDelay: `${p.delay}s`,
                animationDuration: `${p.duration}s`,
              }}
            />
          ))}
        </div>
        {/* Seigaiha wave band along the shore, fading upward */}
        <div
          className="seigaiha fixed bottom-0 left-0 right-0 -z-20"
          aria-hidden="true"
          style={{
            height: 150,
            opacity: 0.12,
            maskImage: 'linear-gradient(to top, black, transparent)',
            WebkitMaskImage: 'linear-gradient(to top, black, transparent)',
          }}
        />
      </>
    );
  }

  if (theme === 'ocean') {
    return (
      <>
        {/* Depth gradient — sunlit surface falling into the abyss */}
        <div
          className="fixed inset-0 -z-30"
          style={{ background: 'linear-gradient(to bottom, #0d3242 0%, #072230 30%, var(--color-bg) 70%)' }}
        />
        {/* Light rays from the surface */}
        {OCEAN_RAYS.map((ray, i) => (
          <div
            key={i}
            className="animate-ray-drift fixed -z-20"
            aria-hidden="true"
            style={{
              top: '-10%',
              left: ray.left,
              width: ray.width,
              height: '120%',
              transform: `rotate(${ray.rotate}deg)`,
              '--ray-rot': `${ray.rotate}deg`,
              background: 'linear-gradient(to bottom, rgba(69,184,200,0.10), transparent 65%)',
              filter: 'blur(22px)',
              animationDelay: `${ray.delay}s`,
            } as React.CSSProperties}
          />
        ))}
        {/* Rising bubbles */}
        <div className="fixed inset-0 -z-20 pointer-events-none" aria-hidden="true">
          {OCEAN_BUBBLES.map((b, i) => (
            <div
              key={i}
              className="animate-bubble-rise absolute"
              style={{
                left: b.left,
                bottom: -20,
                width: b.size,
                height: b.size,
                borderRadius: '50%',
                border: '1px solid rgba(255,255,255,0.22)',
                background: 'rgba(255,255,255,0.05)',
                animationDelay: `${b.delay}s`,
                animationDuration: `${b.duration}s`,
              }}
            />
          ))}
        </div>
        {/* Bioluminescent plankton — one 2px host dot cloned into 8 specks via box-shadow */}
        <div
          className="fixed -z-20 animate-pulse-glow pointer-events-none"
          aria-hidden="true"
          style={{
            top: '20%',
            left: '6%',
            width: 2,
            height: 2,
            borderRadius: '50%',
            background: 'rgba(69,184,200,0.5)',
            boxShadow: [
              '18vw 8vh 0 rgba(69,184,200,0.5)',
              '34vw 26vh 0 rgba(69,184,200,0.5)',
              '52vw -4vh 0 rgba(69,184,200,0.5)',
              '70vw 14vh 0 rgba(69,184,200,0.5)',
              '86vw 34vh 0 rgba(69,184,200,0.5)',
              '24vw 48vh 0 rgba(69,184,200,0.5)',
              '58vw 40vh 0 rgba(69,184,200,0.5)',
              '80vw 58vh 0 rgba(69,184,200,0.5)',
            ].join(', '),
          }}
        />
        {/* Drifting jellyfish — bell dome with trailing tentacle strands */}
        <div className="fixed inset-0 -z-20 pointer-events-none" aria-hidden="true">
          {OCEAN_JELLIES.map((j, i) => (
            <div
              key={i}
              className="animate-jelly-drift absolute"
              style={{
                left: j.left,
                top: j.top,
                width: j.size,
                height: j.size * 1.7,
                animationDelay: `${j.delay}s`,
                animationDuration: `${j.duration}s`,
              }}
            >
              <div
                style={{
                  width: j.size,
                  height: j.size * 0.62,
                  borderRadius: '50% 50% 46% 46%',
                  background: 'radial-gradient(ellipse at 40% 30%, rgba(255,255,255,0.28), rgba(69,184,200,0.14) 55%, rgba(69,184,200,0.05) 100%)',
                  border: '1px solid rgba(255,255,255,0.18)',
                }}
              />
              {[0, 1, 2, 3, 4].map(t => (
                <div
                  key={t}
                  style={{
                    position: 'absolute',
                    top: j.size * 0.58,
                    left: j.size * (0.2 + t * 0.15),
                    width: 1.5,
                    height: j.size * (0.7 + (t % 2) * 0.25),
                    background: 'linear-gradient(to bottom, rgba(255,255,255,0.3), transparent)',
                  }}
                />
              ))}
            </div>
          ))}
        </div>
        {/* Sonar ripple rings rising from the deep */}
        <div className="fixed inset-0 -z-20 pointer-events-none" aria-hidden="true">
          {[0, 1].map(i => (
            <div
              key={i}
              className="animate-sonar-ping absolute"
              style={{
                left: '50%',
                bottom: '6%',
                width: 320,
                height: 320,
                marginLeft: -160,
                borderRadius: '50%',
                border: '1px solid rgba(69,184,200,0.4)',
                animationDelay: `${i * 2.2}s`,
              }}
            />
          ))}
        </div>
        {/* Vignette */}
        <div
          className="fixed inset-0 -z-10 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at center, transparent 40%, rgba(var(--vignette-rgb),0.6) 100%)',
          }}
        />
      </>
    );
  }

  if (theme === 'mono') {
    return (
      <>
        {/* Gallery White: flat off-white stock, no glow. The whole scene is
            one Bauhaus composition — a hanging blue square, a hairline rule,
            and slow Klein-blue dust. */}
        <div className="fixed inset-0 -z-30" style={{ background: 'var(--color-bg)' }} />
        {/* One large flat blue circle, cropped by the corner */}
        <div
          className="fixed -z-20 pointer-events-none"
          aria-hidden="true"
          style={{ right: '-12vw', bottom: '-18vw', width: '46vw', height: '46vw', borderRadius: '50%', background: 'rgba(var(--accent-rgb),0.06)' }}
        />
        {/* The square + its hanging line — a tiny gallery-wall nod */}
        <div className="fixed -z-20 pointer-events-none hidden sm:block" aria-hidden="true">
          <div style={{ position: 'absolute', left: '6vw', top: '15vh', width: 10, height: 10, background: 'rgba(var(--accent-rgb),0.85)' }} />
          <div style={{ position: 'absolute', left: 0, right: 0, top: 'calc(15vh + 24px)', height: 1, background: 'rgba(var(--ink-rgb),0.08)' }} />
        </div>
        {/* Klein-blue dust, one in three squared off — Swiss */}
        <div className="fixed inset-0 -z-20 pointer-events-none" aria-hidden="true">
          {FLOATERS.map((d, i) => (
            <div
              key={i}
              className="animate-dust-float absolute"
              style={{
                left: d.left,
                top: d.top,
                width: d.size,
                height: d.size,
                borderRadius: i % 3 === 0 ? 0 : '50%',
                background: 'rgba(var(--accent-rgb),0.4)',
                animationDelay: `${d.delay}s`,
                animationDuration: `${d.duration}s`,
              }}
            />
          ))}
        </div>
        <div className="fixed inset-0 -z-20 pointer-events-none paper-texture" aria-hidden="true" style={{ opacity: 0.35 }} />
      </>
    );
  }

  if (theme === 'matcha') {
    return (
      <>
        {/* Matcha Café: cream stock with slow whisked-green washes */}
        <div className="fixed inset-0 -z-30" style={{ background: 'var(--color-bg)' }} />
        {[
          { top: '8%',  left: '-10%', w: '42vw', c: 'rgba(var(--accent-rgb),0.1)', delay: '0s' },
          { top: '48%', left: '62%',  w: '38vw', c: 'rgba(var(--accent-rgb),0.08)', delay: '1.5s' },
          { top: '70%', left: '-6%',  w: '30vw', c: 'rgba(var(--accent2-rgb),0.06)', delay: '3s' },
        ].map((b, i) => (
          <div
            key={i}
            className="fixed -z-20 animate-pulse-glow"
            aria-hidden="true"
            style={{
              top: b.top,
              left: b.left,
              width: b.w,
              height: b.w,
              borderRadius: '50%',
              background: `radial-gradient(ellipse, ${b.c} 0%, transparent 70%)`,
              filter: 'blur(30px)',
              animationDelay: b.delay,
            }}
          />
        ))}
        {/* Froth dots */}
        <div className="fixed inset-0 -z-20 pointer-events-none" aria-hidden="true">
          {FLOATERS.map((d, i) => (
            <div
              key={i}
              className="animate-dust-float absolute"
              style={{
                left: d.left,
                top: d.top,
                width: d.size,
                height: d.size,
                borderRadius: '50%',
                background: 'rgba(var(--accent-rgb),0.32)',
                animationDelay: `${d.delay}s`,
                animationDuration: `${d.duration}s`,
              }}
            />
          ))}
        </div>
        <div className="fixed inset-0 -z-20 pointer-events-none paper-texture" aria-hidden="true" style={{ opacity: 0.4 }} />
      </>
    );
  }

  if (theme === 'brat') {
    return (
      <>
        {/* Brat Lime: deliberately flat. The lime IS the design — two darker
            flat discs, grain, and zero motion. */}
        <div className="fixed inset-0 -z-30" style={{ background: 'var(--color-bg)' }} />
        <div
          className="fixed -z-20 pointer-events-none"
          aria-hidden="true"
          style={{ left: '-16vw', top: '-22vw', width: '52vw', height: '52vw', borderRadius: '50%', background: 'rgba(var(--ink-rgb),0.05)' }}
        />
        <div
          className="fixed -z-20 pointer-events-none"
          aria-hidden="true"
          style={{ right: '-14vw', bottom: '-26vw', width: '60vw', height: '60vw', borderRadius: '50%', background: 'rgba(var(--ink-rgb),0.07)' }}
        />
        <div className="fixed inset-0 -z-20 pointer-events-none paper-texture" aria-hidden="true" style={{ opacity: 0.5 }} />
      </>
    );
  }

  if (theme === 'coquette') {
    return (
      <>
        {/* Coquette Parlor: blush washes + drifting pearls on pale pink */}
        <div className="fixed inset-0 -z-30" style={{ background: 'var(--color-bg)' }} />
        {[
          { top: '6%',  left: '-12%', c: 'rgba(var(--accent-rgb),0.1)',  w: '44vw', delay: '0s' },
          { top: '52%', left: '66%',  c: 'rgba(var(--accent2-rgb),0.08)', w: '38vw', delay: '2s' },
        ].map((b, i) => (
          <div
            key={i}
            className="fixed -z-20 animate-pulse-glow"
            aria-hidden="true"
            style={{
              top: b.top,
              left: b.left,
              width: b.w,
              height: b.w,
              borderRadius: '50%',
              background: `radial-gradient(ellipse, ${b.c} 0%, transparent 70%)`,
              filter: 'blur(36px)',
              animationDelay: b.delay,
            }}
          />
        ))}
        {/* Pearls with a fixed highlight so they read as beads, not dots */}
        <div className="fixed inset-0 -z-20 pointer-events-none" aria-hidden="true">
          {FLOATERS.map((d, i) => (
            <div
              key={i}
              className="animate-dust-float absolute"
              style={{
                left: d.left,
                top: d.top,
                width: d.size + 1,
                height: d.size + 1,
                borderRadius: '50%',
                background: 'radial-gradient(circle at 35% 35%, #ffffff, rgba(255,255,255,0.55) 60%, rgba(var(--accent-rgb),0.25))',
                boxShadow: '0 1px 3px rgba(var(--ink-rgb),0.15)',
                animationDelay: `${d.delay}s`,
                animationDuration: `${d.duration}s`,
              }}
            />
          ))}
        </div>
        <div className="fixed inset-0 -z-20 pointer-events-none paper-texture" aria-hidden="true" style={{ opacity: 0.35 }} />
      </>
    );
  }

  if (theme === 'y2k') {
    return (
      <>
        {/* Y2K Chrome: silver stock, iridescent halo, rising chrome bubbles */}
        <div className="fixed inset-0 -z-30" style={{ background: 'var(--color-bg)' }} />
        {[
          { top: '4%',  left: '58%',  c: 'rgba(127,212,255,0.16)' },
          { top: '55%', left: '-10%', c: 'rgba(200,154,255,0.14)' },
          { top: '72%', left: '52%',  c: 'rgba(255,106,168,0.12)' },
        ].map((b, i) => (
          <div
            key={i}
            className="fixed -z-20 animate-pulse-glow"
            aria-hidden="true"
            style={{
              top: b.top,
              left: b.left,
              width: '40vw',
              height: '40vw',
              borderRadius: '50%',
              background: `radial-gradient(ellipse, ${b.c} 0%, transparent 70%)`,
              filter: 'blur(34px)',
              animationDelay: `${i * 1.4}s`,
            }}
          />
        ))}
        <div className="fixed inset-0 -z-20 pointer-events-none" aria-hidden="true">
          {Y2K_BUBBLES.map((b, i) => (
            <div
              key={i}
              className="animate-bubble-rise absolute"
              style={{
                left: b.left,
                bottom: -24,
                width: b.size,
                height: b.size,
                borderRadius: '50%',
                background: 'linear-gradient(145deg, rgba(255,255,255,0.9), rgba(255,255,255,0.15) 55%, rgba(var(--accent-rgb),0.25))',
                border: '1px solid rgba(255,255,255,0.6)',
                boxShadow: 'inset -1px -1px 2px rgba(var(--accent-rgb),0.2), 0 1px 2px rgba(var(--ink-rgb),0.08)',
                animationDelay: `${b.delay}s`,
                animationDuration: `${b.duration}s`,
              }}
            />
          ))}
        </div>
        <div className="fixed inset-0 -z-20 pointer-events-none paper-texture" aria-hidden="true" style={{ opacity: 0.3 }} />
      </>
    );
  }

  if (theme === 'sunset') {
    return (
      <>
        {/* Dusk Drive: violet sky falling into a rose horizon, retro
            scanline sun, quiet stars. */}
        <div
          className="fixed inset-0 -z-30"
          style={{ background: 'linear-gradient(to bottom, #12081c 0%, var(--color-bg) 34%, #3a1440 68%, #5c1f46 100%)' }}
        />
        {/* Stars, upper sky only */}
        <div className="fixed inset-x-0 top-0 -z-20 pointer-events-none" aria-hidden="true" style={{ height: '48vh' }}>
          {SUNSET_STARS.map((s, i) => (
            <div
              key={i}
              className="animate-twinkle absolute"
              style={{
                left: s.left,
                top: s.top,
                width: s.size,
                height: s.size,
                borderRadius: '50%',
                background: 'rgba(var(--ink-rgb),0.9)',
                animationDelay: `${s.delay}s`,
                animationDuration: `${s.duration}s`,
              }}
            />
          ))}
        </div>
        {/* The scanline sun, mostly sunk below the horizon — a low glow
            band, never tall enough to fight card legibility */}
        <div
          className="fixed -z-20 pointer-events-none"
          aria-hidden="true"
          style={{
            left: '50%',
            bottom: '-19vmin',
            transform: 'translateX(-50%)',
            width: '30vmin',
            height: '30vmin',
            borderRadius: '50%',
            background: 'linear-gradient(to bottom, #ffd166 0%, var(--color-brand-rose) 55%, #d14a7e 100%)',
            opacity: 0.85,
            WebkitMaskImage: 'repeating-linear-gradient(to bottom, black 0 6px, transparent 6px 10px)',
            maskImage: 'repeating-linear-gradient(to bottom, black 0 6px, transparent 6px 10px)',
            filter: 'drop-shadow(0 0 40px rgba(var(--accent2-rgb),0.35))',
          }}
        />
        {/* Vignette */}
        <div
          className="fixed inset-0 -z-10 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at center, transparent 42%, rgba(var(--vignette-rgb),0.55) 100%)',
          }}
        />
      </>
    );
  }

  if (theme === 'terminal') {
    return (
      <>
        {/* Phosphor Terminal: near-black green, center phosphor bloom,
            a blinking cursor block, CRT scanlines. */}
        <div className="fixed inset-0 -z-30" style={{ background: 'var(--color-bg)' }} />
        <div
          className="fixed -z-20 animate-pulse-glow"
          aria-hidden="true"
          style={{
            top: '12%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '56vw',
            height: '40vw',
            maxWidth: '760px',
            maxHeight: '520px',
            borderRadius: '50%',
            background: 'radial-gradient(ellipse at center, rgba(var(--accent-rgb),0.09) 0%, transparent 70%)',
            filter: 'blur(40px)',
          }}
        />
        {/* Cursor block, patiently blinking in the corner */}
        <div
          className="fixed -z-20 animate-twinkle"
          aria-hidden="true"
          style={{ right: '8%', bottom: '14%', width: 14, height: 22, background: 'rgba(var(--accent-rgb),0.55)' }}
        />
        {/* Phosphor motes */}
        <div className="fixed inset-0 -z-20 pointer-events-none" aria-hidden="true">
          {FLOATERS.map((d, i) => (
            <div
              key={i}
              className="animate-dust-float absolute"
              style={{
                left: d.left,
                top: d.top,
                width: d.size,
                height: d.size,
                borderRadius: '50%',
                background: 'rgba(var(--accent-rgb),0.4)',
                animationDelay: `${d.delay}s`,
                animationDuration: `${d.duration}s`,
              }}
            />
          ))}
        </div>
        <div className="scanlines fixed inset-0 -z-20 pointer-events-none" aria-hidden="true" style={{ opacity: 0.5 }} />
        {/* Vignette */}
        <div
          className="fixed inset-0 -z-10 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at center, transparent 46%, rgba(var(--vignette-rgb),0.6) 100%)',
          }}
        />
      </>
    );
  }

  if (theme === 'blueprint') {
    return (
      <>
        {/* Blueprint Desk: drafting grid under a lit-table glow, drifting
            plus marks. */}
        <div className="fixed inset-0 -z-30" style={{ background: 'var(--color-bg)' }} />
        <div className="blueprint-grid fixed inset-0 -z-20" aria-hidden="true" style={{ opacity: 0.55 }} />
        <div className="fixed inset-0 -z-20 pointer-events-none" aria-hidden="true">
          {BLUEPRINT_PLUSES.map((p, i) => (
            <div
              key={i}
              className="animate-dust-float absolute"
              style={{
                left: p.left,
                top: p.top,
                width: p.size,
                height: p.size,
                animationDelay: `${p.delay}s`,
                animationDuration: `${p.duration}s`,
              }}
            >
              <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: 1, background: 'rgba(var(--accent-rgb),0.5)' }} />
              <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: 1, background: 'rgba(var(--accent-rgb),0.5)' }} />
            </div>
          ))}
        </div>
        <div
          className="fixed -z-20 animate-pulse-glow"
          aria-hidden="true"
          style={{
            top: '10%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '52vw',
            height: '36vw',
            maxWidth: '720px',
            maxHeight: '480px',
            borderRadius: '50%',
            background: 'radial-gradient(ellipse at center, rgba(var(--accent-rgb),0.08) 0%, transparent 70%)',
            filter: 'blur(36px)',
          }}
        />
        {/* Vignette */}
        <div
          className="fixed inset-0 -z-10 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at center, transparent 45%, rgba(var(--vignette-rgb),0.5) 100%)',
          }}
        />
      </>
    );
  }

  // noir — "Midnight Lounge": Layout's candlelit glass + a gold-dust layer
  return (
    <>
      {/* Background layers */}
      <div className="fixed inset-0 -z-30" style={{ background: 'var(--color-bg)' }} />

      {/* Warm center orb */}
      <div
        className="fixed -z-20 animate-pulse-glow"
        style={{
          top: '5%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '60vw',
          height: '60vw',
          maxWidth: '800px',
          maxHeight: '800px',
          borderRadius: '50%',
          background: 'radial-gradient(ellipse at center, rgba(var(--accent-rgb),0.07) 0%, rgba(var(--accent2-rgb),0.04) 40%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />
      {/* Side accent orbs */}
      <div
        className="fixed -z-20 animate-pulse-glow"
        style={{
          top: '30%',
          left: '-15%',
          width: '40vw',
          height: '40vw',
          borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(var(--accent2-rgb),0.06) 0%, transparent 70%)',
          filter: 'blur(60px)',
          animationDelay: '1s',
        }}
      />
      <div
        className="fixed -z-20 animate-pulse-glow"
        style={{
          bottom: '10%',
          right: '-15%',
          width: '45vw',
          height: '45vw',
          borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(42,157,143,0.05) 0%, transparent 70%)',
          filter: 'blur(60px)',
          animationDelay: '2.5s',
        }}
      />
      {/* Gold dust motes drifting through the candlelight */}
      <div className="fixed inset-0 -z-20 pointer-events-none" aria-hidden="true">
        {NOIR_DUST.map((d, i) => (
          <div
            key={i}
            className="animate-dust-float absolute"
            style={{
              left: d.left,
              top: d.top,
              width: d.size,
              height: d.size,
              borderRadius: '50%',
              background: 'rgba(var(--accent-rgb),0.5)',
              animationDelay: `${d.delay}s`,
              animationDuration: `${d.duration}s`,
            }}
          />
        ))}
      </div>
      {/* Film grain + blind slats drifting over the lounge */}
      <div
        className="fixed inset-0 -z-20 pointer-events-none paper-texture"
        aria-hidden="true"
        style={{ opacity: 0.5 }}
      />
      <div
        className="fixed inset-0 -z-20 pointer-events-none animate-flame-flicker"
        aria-hidden="true"
        style={{
          backgroundImage: 'repeating-linear-gradient(to bottom, transparent 0, transparent 90px, rgba(var(--accent-rgb),0.045) 90px, rgba(var(--accent-rgb),0.045) 92px)',
        }}
      />
      {/* Vignette */}
      <div
        className="fixed inset-0 -z-10 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 40%, rgba(var(--vignette-rgb),0.6) 100%)',
        }}
      />
    </>
  );
}

/* ─────────────────────────────────────────────
   TitleOrnament
───────────────────────────────────────────── */

export function TitleOrnament(): React.ReactNode {
  const { theme } = useTheme();

  if (theme === 'paper') {
    return <div style={{ width: 160, height: 1, background: 'var(--color-hairline)' }} />;
  }

  if (theme === 'velvet') {
    // Art-deco sunburst: fanned lines, center diamond, terminal dots
    return (
      <svg width={240} height={26} viewBox="0 0 240 26" fill="none" aria-hidden="true" style={{ display: 'block' }}>
        <line x1="102" y1="13" x2="30" y2="13" style={{ stroke: 'rgba(var(--accent-rgb),0.8)' }} strokeWidth={1} />
        <line x1="102" y1="13" x2="38" y2="5" style={{ stroke: 'rgba(var(--accent-rgb),0.5)' }} strokeWidth={1} />
        <line x1="102" y1="13" x2="38" y2="21" style={{ stroke: 'rgba(var(--accent-rgb),0.3)' }} strokeWidth={1} />
        <line x1="138" y1="13" x2="210" y2="13" style={{ stroke: 'rgba(var(--accent-rgb),0.8)' }} strokeWidth={1} />
        <line x1="138" y1="13" x2="202" y2="5" style={{ stroke: 'rgba(var(--accent-rgb),0.5)' }} strokeWidth={1} />
        <line x1="138" y1="13" x2="202" y2="21" style={{ stroke: 'rgba(var(--accent-rgb),0.3)' }} strokeWidth={1} />
        <rect x="116" y="9" width="8" height="8" transform="rotate(45 120 13)" style={{ fill: 'rgba(var(--accent-rgb),0.9)' }} />
        <circle cx="18" cy="13" r="2" style={{ fill: 'rgba(var(--accent-rgb),0.5)' }} />
        <circle cx="222" cy="13" r="2" style={{ fill: 'rgba(var(--accent-rgb),0.5)' }} />
      </svg>
    );
  }

  if (theme === 'sakura') {
    // Brush-stroke underline flanked by two petals
    return (
      <div className="flex items-center justify-center" style={{ gap: 10 }} aria-hidden="true">
        <div
          style={{
            width: 8,
            height: 8,
            background: 'linear-gradient(135deg, #f2b8c6, #e79ab0)',
            borderRadius: '80% 0 80% 0',
            opacity: 0.6,
          }}
        />
        <svg width={230} height={12} viewBox="0 0 230 12" fill="none" style={{ display: 'block', transform: 'rotate(-1deg)' }}>
          <path d="M4,8 Q60,3 115,7 T226,6" style={{ stroke: 'rgba(var(--accent2-rgb),0.55)' }} strokeWidth={2.5} strokeLinecap="round" />
        </svg>
        <div
          style={{
            width: 8,
            height: 8,
            background: 'linear-gradient(135deg, #f2b8c6, #e79ab0)',
            borderRadius: '80% 0 80% 0',
            opacity: 0.6,
          }}
        />
      </div>
    );
  }

  if (theme === 'ocean') {
    // Repeating wave line with a bubble dot at each end
    return (
      <svg width={220} height={12} viewBox="0 0 220 12" fill="none" aria-hidden="true" style={{ display: 'block' }}>
        <path
          d="M0,7 Q9,1 18,7 T36,7 T54,7 T72,7 T90,7 T108,7 T126,7 T144,7 T162,7 T180,7 T198,7 T216,7"
          style={{ stroke: 'rgba(var(--accent-rgb),0.6)' }}
          strokeWidth={1.5}
        />
        <circle cx="2" cy="7" r="1.5" style={{ fill: 'rgba(var(--accent2-rgb),0.6)' }} />
        <circle cx="218" cy="7" r="1.5" style={{ fill: 'rgba(var(--accent2-rgb),0.6)' }} />
      </svg>
    );
  }

  if (theme === 'mono') {
    // Swiss: hairline, one blue square, hairline
    return (
      <div className="flex items-center" style={{ gap: 12 }} aria-hidden="true">
        <div style={{ width: 110, height: 1, background: 'var(--color-hairline)' }} />
        <div style={{ width: 7, height: 7, background: 'rgba(var(--accent-rgb),0.9)' }} />
        <div style={{ width: 110, height: 1, background: 'var(--color-hairline)' }} />
      </div>
    );
  }

  if (theme === 'matcha') {
    // Rounded whisked lines flanking a froth dot
    return (
      <div className="flex items-center" style={{ gap: 10 }} aria-hidden="true">
        <div style={{ width: 120, height: 3, borderRadius: 999, background: 'rgba(var(--accent-rgb),0.4)' }} />
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'rgba(var(--accent-rgb),0.75)' }} />
        <div style={{ width: 120, height: 3, borderRadius: 999, background: 'rgba(var(--accent-rgb),0.4)' }} />
      </div>
    );
  }

  if (theme === 'brat') {
    // One blunt ink bar. That's it. That's the ornament.
    return <div style={{ width: 64, height: 6, background: 'var(--color-ink)' }} aria-hidden="true" />;
  }

  if (theme === 'coquette') {
    // A strand of pearls
    return (
      <div className="flex items-center" style={{ gap: 8 }} aria-hidden="true">
        <div style={{ width: 100, height: 1, background: 'var(--color-hairline)' }} />
        {[7, 5, 7].map(s => (
          <div
            key={s}
            style={{
              width: s,
              height: s,
              borderRadius: '50%',
              background: 'radial-gradient(circle at 35% 35%, #ffffff, rgba(255,255,255,0.5) 60%, rgba(var(--accent-rgb),0.3))',
              boxShadow: '0 1px 2px rgba(var(--ink-rgb),0.15)',
            }}
          />
        ))}
        <div style={{ width: 100, height: 1, background: 'var(--color-hairline)' }} />
      </div>
    );
  }

  if (theme === 'y2k') {
    // Iridescent bar with a chrome bead at each end
    return (
      <div className="flex items-center" style={{ gap: 10 }} aria-hidden="true">
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'rgba(255,255,255,0.9)', border: '1px solid rgba(var(--accent-rgb),0.5)' }} />
        <div style={{ width: 150, height: 4, borderRadius: 999, background: 'var(--accent-grad)' }} />
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'rgba(255,255,255,0.9)', border: '1px solid rgba(var(--accent-rgb),0.5)' }} />
      </div>
    );
  }

  if (theme === 'sunset') {
    // Hairline horizon with a small gradient sun bead
    return (
      <div className="flex items-center" style={{ gap: 12 }} aria-hidden="true">
        <div style={{ width: 100, height: 1, background: 'linear-gradient(to right, transparent, rgba(var(--accent-rgb),0.5))' }} />
        <div style={{ width: 9, height: 9, borderRadius: '50%', background: 'var(--accent-grad)', boxShadow: '0 0 10px rgba(var(--accent2-rgb),0.6)' }} />
        <div style={{ width: 100, height: 1, background: 'linear-gradient(to left, transparent, rgba(var(--accent-rgb),0.5))' }} />
      </div>
    );
  }

  if (theme === 'terminal') {
    // Loading bar: three phosphor blocks, decreasing
    return (
      <div className="flex items-center" style={{ gap: 6 }} aria-hidden="true">
        {[0.9, 0.55, 0.25].map(o => (
          <div key={o} style={{ width: 10, height: 10, background: `rgba(var(--accent-rgb),${o})` }} />
        ))}
        <div style={{ width: 10, height: 10, border: '1px solid rgba(var(--accent-rgb),0.4)' }} />
      </div>
    );
  }

  if (theme === 'blueprint') {
    // Hairlines meeting at a plus mark, like a drawing datum
    return (
      <div className="flex items-center" style={{ gap: 0 }} aria-hidden="true">
        <div style={{ width: 100, height: 1, background: 'var(--color-hairline)' }} />
        <div style={{ position: 'relative', width: 14, height: 14, flexShrink: 0 }}>
          <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: 1, background: 'rgba(var(--accent2-rgb),0.8)' }} />
          <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: 1, background: 'rgba(var(--accent2-rgb),0.8)' }} />
        </div>
        <div style={{ width: 100, height: 1, background: 'var(--color-hairline)' }} />
      </div>
    );
  }

  // noir — Layout's gradient lines + three accent dots
  return (
    <>
      <div style={{ width: 60, height: 1, background: 'linear-gradient(to right, transparent, rgba(var(--accent-rgb),0.4))' }} />
      <div style={{ width: 4, height: 4, borderRadius: '50%', background: 'rgba(var(--accent-rgb),0.5)' }} />
      <div style={{ width: 4, height: 4, borderRadius: '50%', background: 'rgba(var(--accent2-rgb),0.5)' }} />
      <div style={{ width: 4, height: 4, borderRadius: '50%', background: 'rgba(var(--accent-rgb),0.5)' }} />
      <div style={{ width: 60, height: 1, background: 'linear-gradient(to left, transparent, rgba(var(--accent-rgb),0.4))' }} />
    </>
  );
}

/* ─────────────────────────────────────────────
   CardDecor
───────────────────────────────────────────── */

export function CardDecor({ accent, accentRgb, hovered }: { accent: string; accentRgb: string; hovered?: boolean }): React.ReactNode | null {
  const { theme } = useTheme();

  // Only velvet, sakura and ocean dress the cards. Every other world's cards
  // carry their own decor (pushpins, dog-ears, corner ornaments) or stay clean.
  if (theme !== 'velvet' && theme !== 'sakura' && theme !== 'ocean') return null;

  if (theme === 'velvet') {
    const flourish = 'rgba(var(--accent-rgb),0.7)';
    const stud = 'rgba(var(--accent-rgb),0.55)';
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ zIndex: 5 }}>
        {/* Inner art-deco frame */}
        <div style={{ position: 'absolute', inset: 5, border: '1px solid rgba(var(--accent-rgb),0.35)', borderRadius: 12 }} />
        {/* Corner L-flourishes (1px x 14px, offset 5px from the card edge) */}
        <div style={{ position: 'absolute', top: 5, left: 5, width: 14, height: 14, borderTop: `1px solid ${flourish}`, borderLeft: `1px solid ${flourish}` }} />
        <div style={{ position: 'absolute', top: 5, right: 5, width: 14, height: 14, borderTop: `1px solid ${flourish}`, borderRight: `1px solid ${flourish}` }} />
        <div style={{ position: 'absolute', bottom: 5, left: 5, width: 14, height: 14, borderBottom: `1px solid ${flourish}`, borderLeft: `1px solid ${flourish}` }} />
        <div style={{ position: 'absolute', bottom: 5, right: 5, width: 14, height: 14, borderBottom: `1px solid ${flourish}`, borderRight: `1px solid ${flourish}` }} />
        {/* Diamond studs centered on the frame edges' midpoints */}
        <div style={{ position: 'absolute', top: 5, left: '50%', width: 4, height: 4, background: stud, transform: 'translate(-50%, -50%) rotate(45deg)' }} />
        <div style={{ position: 'absolute', bottom: 5, left: '50%', width: 4, height: 4, background: stud, transform: 'translate(-50%, -50%) rotate(45deg)' }} />
        <div style={{ position: 'absolute', left: 5, top: '50%', width: 4, height: 4, background: stud, transform: 'translate(-50%, -50%) rotate(45deg)' }} />
        <div style={{ position: 'absolute', right: 5, top: '50%', width: 4, height: 4, background: stud, transform: 'translate(-50%, -50%) rotate(45deg)' }} />
      </div>
    );
  }

  if (theme === 'sakura') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ zIndex: 5 }}>
        {/* Washi fiber grain */}
        <div className="washi-fiber absolute inset-0" style={{ opacity: 0.5 }} />
        {/* Soft blush wash, bottom-left */}
        <div
          className="absolute inset-0"
          style={{ background: 'radial-gradient(circle at 0% 100%, rgba(var(--accent2-rgb),0.07), transparent 45%)' }}
        />
        {/* Hanko seal stamp, top-right */}
        <div
          style={{
            position: 'absolute',
            top: 10,
            right: 12,
            width: 22,
            height: 22,
            borderRadius: 5,
            border: '1.5px solid rgba(var(--accent2-rgb),0.65)',
            transform: 'rotate(-8deg)',
            opacity: 0.8,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div style={{ width: 6, height: 6, transform: 'rotate(45deg)', background: 'rgba(var(--accent2-rgb),0.65)' }} />
        </div>
      </div>
    );
  }

  if (theme === 'ocean') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ zIndex: 5 }}>
        {/* Surface highlight along the top edge */}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(180deg, rgba(var(--glass-rgb),0.10), transparent 18%)' }}
        />
        {/* Caustic glow, brightening on hover */}
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse at 85% 0%, rgba(${accentRgb},0.10), transparent 55%)`,
            opacity: hovered ? 1 : 0.7,
            transition: 'opacity 0.35s',
          }}
        />
        {/* Droplets beaded at opposite corners */}
        <div style={{ position: 'absolute', top: 8, left: 8, width: 3, height: 3, borderRadius: '50%', background: `rgba(${accentRgb},0.5)` }} />
        <div style={{ position: 'absolute', bottom: 8, right: 8, width: 3, height: 3, borderRadius: '50%', background: `rgba(${accentRgb},0.5)` }} />
      </div>
    );
  }

  return null;
}

/* ─────────────────────────────────────────────
   Versus colors per theme — boy/girl accents
   stay legible on both glass and paper stocks.
───────────────────────────────────────────── */

export const VERSUS_COLORS: Record<ThemeName, {
  boy: { color: string; colorRgb: string };
  girl: { color: string; colorRgb: string };
}> = {
  noir: {
    boy: { color: '#2a9d8f', colorRgb: '42,157,143' },
    girl: { color: '#e07a6e', colorRgb: '224,122,110' },
  },
  paper: {
    boy: { color: '#1f6b61', colorRgb: '31,107,97' },
    girl: { color: '#a1443a', colorRgb: '161,68,58' },
  },
  velvet: {
    boy: { color: '#4fa8a0', colorRgb: '79,168,160' },
    girl: { color: '#e06a92', colorRgb: '224,106,146' },
  },
  sakura: {
    boy: { color: '#2e7d72', colorRgb: '46,125,114' },
    girl: { color: '#b5485d', colorRgb: '181,72,93' },
  },
  ocean: {
    boy: { color: '#45c9a5', colorRgb: '69,201,165' },
    girl: { color: '#f0876a', colorRgb: '240,135,106' },
  },
  mono: {
    boy: { color: '#2244e0', colorRgb: '34,68,224' },
    girl: { color: '#ef476f', colorRgb: '239,71,111' },
  },
  matcha: {
    boy: { color: '#5c7a33', colorRgb: '92,122,51' },
    girl: { color: '#b65c38', colorRgb: '182,92,56' },
  },
  brat: {
    boy: { color: '#2f5c00', colorRgb: '47,92,0' },
    girl: { color: '#b0176a', colorRgb: '176,23,106' },
  },
  coquette: {
    boy: { color: '#667a99', colorRgb: '102,122,153' },
    girl: { color: '#c14a63', colorRgb: '193,74,99' },
  },
  y2k: {
    boy: { color: '#5a5ad8', colorRgb: '90,90,216' },
    girl: { color: '#ff6aa8', colorRgb: '255,106,168' },
  },
  sunset: {
    boy: { color: '#5cc8c0', colorRgb: '92,200,192' },
    girl: { color: '#ff8a5c', colorRgb: '255,138,92' },
  },
  terminal: {
    boy: { color: '#3fe07f', colorRgb: '63,224,127' },
    girl: { color: '#7fd4ff', colorRgb: '127,212,255' },
  },
  blueprint: {
    boy: { color: '#6fc8e8', colorRgb: '111,200,232' },
    girl: { color: '#ffd166', colorRgb: '255,209,102' },
  },
};

/* ─────────────────────────────────────────────
   ThemeLoader — per-theme loading motif used by
   the OracleCard while a question is being drawn.
───────────────────────────────────────────── */

export function ThemeLoader({ label }: { label: string }): React.ReactNode {
  const { theme } = useTheme();
  const dot: React.CSSProperties = {
    width: 8,
    height: 8,
    borderRadius: '50%',
    background: 'rgba(var(--accent-rgb),0.8)',
  };

  if (theme === 'paper') {
    return (
      <div className="flex flex-col items-center gap-4" role="status" aria-label={label}>
        <div className="flex items-end gap-1.5" aria-hidden="true">
          {[0, 1, 2, 3, 4].map(i => (
            <div
              key={i}
              className="animate-loader-dot"
              style={{
                width: 5,
                height: [14, 24, 32, 24, 14][i],
                borderRadius: 3,
                background: 'rgba(var(--accent-rgb),0.75)',
                animationDelay: `${i * 0.12}s`,
              }}
            />
          ))}
        </div>
        <span className="font-serif italic text-lg" style={{ color: 'var(--color-ink-faint)' }}>
          {label}
        </span>
      </div>
    );
  }

  if (theme === 'velvet') {
    return (
      <div className="flex flex-col items-center gap-4" role="status" aria-label={label}>
        <div
          className="animate-loader-ring"
          aria-hidden="true"
          style={{
            width: 44,
            height: 44,
            borderRadius: '50%',
            border: '2px solid rgba(var(--accent-rgb),0.18)',
            borderTopColor: 'rgba(var(--accent-rgb),0.9)',
            boxShadow: '0 0 18px rgba(var(--accent-rgb),0.25)',
          }}
        />
        <span className="font-serif italic text-lg" style={{ color: 'rgba(var(--ink-rgb),0.55)' }}>
          {label}
        </span>
      </div>
    );
  }

  if (theme === 'sakura') {
    return (
      <div className="flex flex-col items-center gap-4" role="status" aria-label={label}>
        <div className="flex items-center gap-3" aria-hidden="true">
          {[0, 1, 2].map(i => (
            <div
              key={i}
              className="animate-loader-dot"
              style={{
                width: 12,
                height: 12,
                borderRadius: '80% 0 80% 0',
                background: 'linear-gradient(135deg, #f2b8c6, #e79ab0)',
                animationDelay: `${i * 0.18}s`,
              }}
            />
          ))}
        </div>
        <span className="font-serif italic text-lg" style={{ color: 'var(--color-ink-faint)' }}>
          {label}
        </span>
      </div>
    );
  }

  if (theme === 'ocean') {
    return (
      <div className="flex flex-col items-center gap-4" role="status" aria-label={label}>
        <div className="relative" aria-hidden="true" style={{ width: 56, height: 56 }}>
          {[0, 1].map(i => (
            <div
              key={i}
              className="animate-sonar-ping absolute inset-0"
              style={{
                borderRadius: '50%',
                border: '2px solid rgba(var(--accent-rgb),0.6)',
                animationDelay: `${i * 1.4}s`,
                animationDuration: '2.8s',
              }}
            />
          ))}
          <div
            style={{
              position: 'absolute',
              inset: 20,
              borderRadius: '50%',
              background: 'rgba(var(--accent-rgb),0.7)',
              boxShadow: '0 0 16px rgba(var(--accent-rgb),0.6)',
            }}
          />
        </div>
        <span className="font-serif italic text-lg" style={{ color: 'rgba(var(--ink-rgb),0.55)' }}>
          {label}
        </span>
      </div>
    );
  }

  if (theme === 'mono') {
    return (
      <div className="flex flex-col items-center gap-4" role="status" aria-label={label}>
        <div className="flex items-center gap-2" aria-hidden="true">
          {[0, 1, 2].map(i => (
            <div
              key={i}
              className="animate-loader-dot"
              style={{ width: 8, height: 8, borderRadius: 1, background: 'rgba(var(--accent-rgb),0.85)', animationDelay: `${i * 0.14}s` }}
            />
          ))}
        </div>
        <span className="text-xs font-semibold uppercase tracking-[0.25em]" style={{ color: 'var(--color-ink-faint)' }}>
          {label}
        </span>
      </div>
    );
  }

  if (theme === 'matcha') {
    return (
      <div className="flex flex-col items-center gap-4" role="status" aria-label={label}>
        <div className="flex items-center gap-2.5" aria-hidden="true">
          {[0, 1, 2].map(i => (
            <div
              key={i}
              className="animate-loader-dot"
              style={{ width: 9, height: 9, borderRadius: '50%', background: 'rgba(var(--accent-rgb),0.8)', animationDelay: `${i * 0.16}s` }}
            />
          ))}
        </div>
        <span className="text-sm font-medium" style={{ color: 'var(--color-ink-faint)' }}>
          {label}
        </span>
      </div>
    );
  }

  if (theme === 'brat') {
    return (
      <div className="flex flex-col items-center gap-4" role="status" aria-label={label}>
        <div className="flex items-center gap-2" aria-hidden="true">
          {[0, 1, 2].map(i => (
            <div
              key={i}
              className="animate-loader-dot"
              style={{ width: 9, height: 9, background: 'var(--color-ink)', animationDelay: `${i * 0.14}s` }}
            />
          ))}
        </div>
        <span className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--color-ink-soft)' }}>
          {label}
        </span>
      </div>
    );
  }

  if (theme === 'coquette') {
    return (
      <div className="flex flex-col items-center gap-4" role="status" aria-label={label}>
        <div className="flex items-center gap-3" aria-hidden="true">
          {[10, 7, 10].map((s, i) => (
            <div
              key={s}
              className="animate-loader-dot"
              style={{
                width: s,
                height: s,
                borderRadius: '50%',
                background: 'radial-gradient(circle at 35% 35%, #ffffff, rgba(255,255,255,0.5) 60%, rgba(var(--accent-rgb),0.3))',
                boxShadow: '0 1px 3px rgba(var(--ink-rgb),0.2)',
                animationDelay: `${i * 0.18}s`,
              }}
            />
          ))}
        </div>
        <span className="font-serif italic text-lg" style={{ color: 'var(--color-ink-faint)' }}>
          {label}
        </span>
      </div>
    );
  }

  if (theme === 'y2k') {
    return (
      <div className="flex flex-col items-center gap-4" role="status" aria-label={label}>
        <div
          className="animate-loader-ring"
          aria-hidden="true"
          style={{
            width: 40,
            height: 40,
            borderRadius: '50%',
            border: '2px solid rgba(255,255,255,0.35)',
            borderTopColor: 'rgba(var(--accent-rgb),0.9)',
            boxShadow: '0 1px 4px rgba(var(--ink-rgb),0.12)',
          }}
        />
        <span className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: 'var(--color-ink-faint)' }}>
          {label}
        </span>
      </div>
    );
  }

  if (theme === 'sunset') {
    return (
      <div className="flex flex-col items-center gap-4" role="status" aria-label={label}>
        <div
          className="animate-pulse-glow"
          aria-hidden="true"
          style={{
            width: 22,
            height: 22,
            borderRadius: '50%',
            background: 'var(--accent-grad)',
            boxShadow: '0 0 18px rgba(var(--accent2-rgb),0.6)',
          }}
        />
        <span className="font-serif italic text-lg" style={{ color: 'rgba(var(--ink-rgb),0.55)' }}>
          {label}
        </span>
      </div>
    );
  }

  if (theme === 'terminal') {
    return (
      <div className="flex flex-col items-center gap-4" role="status" aria-label={label}>
        <div
          className="animate-loader-dot"
          aria-hidden="true"
          style={{ width: 13, height: 22, background: 'rgba(var(--accent-rgb),0.8)' }}
        />
        <span className="font-mono text-sm" style={{ color: 'rgba(var(--ink-rgb),0.55)' }}>
          {label}
        </span>
      </div>
    );
  }

  if (theme === 'blueprint') {
    return (
      <div className="flex flex-col items-center gap-4" role="status" aria-label={label}>
        <div className="animate-loader-ring relative" aria-hidden="true" style={{ width: 22, height: 22 }}>
          <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: 1.5, background: 'rgba(var(--accent2-rgb),0.8)' }} />
          <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: 1.5, background: 'rgba(var(--accent2-rgb),0.8)' }} />
        </div>
        <span className="font-mono text-sm" style={{ color: 'rgba(var(--ink-rgb),0.55)' }}>
          {label}
        </span>
      </div>
    );
  }

  // noir — trio of rising gold-dust dots
  return (
    <div className="flex flex-col items-center gap-4" role="status" aria-label={label}>
      <div className="flex items-center gap-2.5" aria-hidden="true">
        {[0, 1, 2].map(i => (
          <div key={i} className="animate-loader-dot" style={{ ...dot, animationDelay: `${i * 0.16}s` }} />
        ))}
      </div>
      <span className="font-serif italic text-lg" style={{ color: 'rgba(var(--ink-rgb),0.45)' }}>
        {label}
      </span>
    </div>
  );
}
