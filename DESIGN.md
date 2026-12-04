---
name: Truth or Truth
description: Conversation cards with no dares, set in Polos
colors:
  polos-ground: "#f1f2ef"
  polos-ink: "#111211"
  polos-muted: "#585b56"
  polos-rule: "#c4c7c0"
  polos-ground-dark: "#101110"
  polos-ink-dark: "#eceee9"
  polos-muted-dark: "#a3a79f"
  polos-rule-dark: "#383b36"
typography:
  polos-display:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "clamp(3.4rem, 8.6vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.88
    letterSpacing: "-0.04em"
  polos-question:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4.8vw, 4.3rem)"
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: "-0.035em"
  body:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "1.06rem"
    fontWeight: 500
    lineHeight: 1.55
    letterSpacing: "normal"
rounded:
  none: "0"
  polos: "12px"
spacing:
  polos-edge: "clamp(18px, 4.2vw, 64px)"
components:
  polos-button:
    backgroundColor: "{colors.polos-ink}"
    textColor: "{colors.polos-ground}"
    rounded: "{rounded.polos}"
    padding: "22px 28px"
---

# Design System: Truth or Truth

## Overview

**Creative North Star: "Type on paper, nothing else."**

Polos is the only design (`src/worlds/polos`). It has no hue and follows the system light or dark setting.

**Key Characteristics:**

- The home page shows the name at display scale, the mode list and question counts, and either one real sample question or the latest unfinished round.
- The key word of a question (marked `*like this*` in the data) is the single emphasis in each sentence.
- Counters keep fixed slots. Numbers change; their position does not.

## Colors

Use `polos-ground`, `polos-ink`, one muted grey and one rule colour, each with a dark counterpart.

## Typography

Use Schibsted Grotesk only, weights 500 to 800. Play questions range from 2rem to 4.3rem so they can be read at arm's length. Body copy stays at or under 65ch.

## Layout

The two-column home collapses under 900px. Play is one column with the question vertically centred. Previous question and Change mode sit beside or below the primary controls.

## Elevation & Depth

The interface is flat. Use rules, not shadows, to separate content.

## Shapes

Use a 12px radius on filled or bordered buttons. Avoid visible card containers around questions and modes.

## Components

- **Mode rows.** Invert on hover. Progress is a counter and a 2px rule that moves with the current question.
- **Play controls.** Next or the Versus vote buttons are primary. Previous is an outlined button with a left arrow and is unavailable on the first card. Secondary play controls have a 44px minimum height.
- **End of a round.** Use a title and short closing line suited to the mode; in Versus the result is the title. An optional Instagram feedback link sits under a thin rule, separate from the replay controls.
- **Resume.** On the home page, the most recent unfinished round replaces the sample with its mode, card number, and a direct Continue link. Opening a saved mode from the mode list instead offers Continue and Start a new round.
- **Language.** Plain buttons with `aria-pressed`; underline the selected language.

## Do's and Don'ts

### Do:

- Do let typography and rules carry the hierarchy.
- Do keep the game state in `src/pages/Play.tsx` so changing language keeps the round intact.
- Do check new copy in both Indonesian and English; Indonesian labels run longer.

### Don't:

- Don't bring back glass blur, gradient text, glow shadows or floating particles.
- Don't put a label above a heading. The heading carries itself.
- Don't add a card grid of modes. Modes are a list.
- Don't write claims the site cannot back up: no user counts, no "scientifically curated", no AI.
