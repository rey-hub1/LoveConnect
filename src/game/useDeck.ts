import { useEffect, useRef, useState } from 'react';
import { countOf, isNegative, type Mode } from './modes';
import { readRound, saveRound, type RoundProgress, type Side } from './roundStorage';

interface Round extends RoundProgress {
  finishedAt: number | null;
  awaitingResume: boolean;
}

function startRound(): Round {
  return { pos: 0, votes: [], finishedAt: null, awaitingResume: false };
}

/** Walk the authored deck in order; rewinding in Versus undoes the reopened vote. */
export function useDeck(mode: Mode, resumeImmediately = false) {
  const total = countOf(mode);
  const [round, setRound] = useState<Round>(() => {
    const saved = readRound(mode);
    return saved
      ? { pos: saved.pos, votes: saved.votes, finishedAt: null, awaitingResume: !resumeImmediately && saved.pos < total }
      : startRound();
  });
  const [saveUnavailable, setSaveUnavailable] = useState(false);
  const previousRound = useRef(round);
  const { pos, votes, finishedAt, awaitingResume } = round;

  useEffect(() => {
    // Opening a mode is not a round action and must not overwrite a save.
    if (previousRound.current === round) return;
    previousRound.current = round;
    setSaveUnavailable(!saveRound(mode, round));
  }, [mode, round]);

  const versus = mode === 'versus';
  const done = pos === total;
  const drawn = Math.min(pos + 1, total);
  const index = drawn - 1;
  const negative = versus && isNegative(index);
  const score: Record<Side, number> = { boy: 0, girl: 0 };
  votes.forEach((side, i) => {
    score[side] += isNegative(i) ? -1 : 1;
  });

  const advance = (side?: Side) => {
    const now = performance.now();
    setRound(current => {
      if (current.awaitingResume || current.pos >= total) return current;
      const nextPos = current.pos + 1;
      return {
        ...current,
        pos: nextPos,
        votes: side ? [...current.votes, side] : current.votes,
        finishedAt: nextPos === total ? now : null,
      };
    });
  };

  const previous = () => setRound(current => {
    if (current.awaitingResume || current.pos === 0) return current;
    return { ...current, pos: current.pos - 1, votes: current.votes.slice(0, -1) };
  });

  const reset = () => {
    // "Play again" sits where "Next" was: a fast double tap on the last
    // question must not skip the ending.
    if (!awaitingResume && (!done || (finishedAt !== null && performance.now() - finishedAt < 500))) return;
    setRound(startRound());
  };

  return {
    index,
    /** 1-based number of the question on screen. */
    drawn,
    total,
    done,
    negative,
    score,
    awaitingResume,
    saveUnavailable,
    resume: () => setRound(current => current.awaitingResume ? { ...current, awaitingResume: false } : current),
    canGoBack: pos > 0,
    previous,
    next: () => { if (!versus) advance(); },
    vote: (side: Side) => { if (versus) advance(side); },
    reset,
  };
}

export type Deck = ReturnType<typeof useDeck>;
