# Truth or Truth

Conversation-card game. React 19, Vite 6, Tailwind v4 (preflight only), `motion`, `react-router-dom` v6. Static, no backend.

## Commands

- `npm run dev`: dev server on http://localhost:5183
- `npm run lint`: typecheck (`tsc --noEmit`)
- `npm run build`: production build into `dist/`

There is no test runner. Verify UI changes by typechecking, building, and checking Polos at desktop and phone widths.

## Layout of the code

- `src/data/*.ts`: bilingual `[en, id]` pairs in play order, exported as index-aligned `{ en, id }` pools. Use one `*keyword*` per question. Write in everyday Gen Z Indonesian (slang like salting, spill, ilfeel, mabar, checkout, paylater) and draw on problems young Indonesians actually face (paylater and pinjol, judol, sandwich generation, job hunting, doomspending); keep Family readable for parents and Parting gentle. Author a clear opener, progression, and closer for each deck; avoid questions that invite the same answer.
- `src/game/`: `modes.ts` (mode list, pools, counts), `useDeck.ts` (ordered round, backtracking, Versus score), `roundStorage.ts` (per-mode saves), `useSample.ts` (random home sample, excluding `teman` and `parting`), `Marked.tsx`.
- `src/pages/`: thin routes. `Play.tsx` owns the deck, so changing language does not reset progress.
- `src/worlds/polos/`: the only live design, exporting `{ Frame, Home, Play }` plus its CSS.
- `src/pages/About|FAQ|Contact.tsx`: shared markup (`.doc-*` classes) styled by Polos.
- `src/i18n/translations.ts`: every UI string in `en` and `id`. `t(key, vars)` fills `{name}` placeholders.
- `src/config/site.ts`: maker name and the feedback URL.

## Conventions

- Polos classes use the `po-` prefix and its CSS variables are named in Indonesian.
- A new mode: add the data file, register it in `src/game/modes.ts`, and add `mode.<key>.*` and `ending.<key>.*` strings.
- Debate cards live in `src/data/debateCards.ts`. Polos shows the thesis, both arguments, and a discussion prompt. The entire card contributes to the save revision. Political cards debate a policy, never a person or party, and give each side its strongest honest argument. Revisit them when the news moves on.
- Starting over returns to the first authored card. Previous question in Versus also undoes the reopened question's vote.
- Progress has no explicit expiry. Saves stay in the browser and are tied to the deck version, so old positions and votes never attach to the wrong cards after an edit.
- The first card alone does not count as resumable progress; returning to it clears that mode's save.
- Copy must stay honest: see PRODUCT.md (no user counts, no science or AI claims).
- Design rules live in DESIGN.md.
