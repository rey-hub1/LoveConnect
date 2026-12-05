import { countOf, isNegative, MODE_KEYS, poolOf, type Mode } from './modes';
import { debateCards } from '../data/debateCards';

export type Side = 'boy' | 'girl';

export interface RoundProgress {
  pos: number;
  votes: Side[];
}

interface SavedRound extends RoundProgress {
  updatedAt: number;
}

const keyFor = (mode: Mode) => `loveconnect-round:${mode}`;
const VERSION = 1;

// Positions and votes are tied to the authored order and scoring rules.
const revisions = Object.fromEntries(MODE_KEYS.map(mode => {
  const en = poolOf(mode, 'en');
  const scoring = mode === 'versus' ? en.map((_, index) => isNegative(index)) : null;
  const contents = JSON.stringify(mode === 'debat' ? debateCards : [en, poolOf(mode, 'id'), scoring]);
  let hash = 2166136261;
  for (let i = 0; i < contents.length; i++) {
    hash = Math.imul(hash ^ contents.charCodeAt(i), 16777619);
  }
  return [mode, (hash >>> 0).toString(36)];
}));

export function readRound(mode: Mode): SavedRound | null {
  try {
    const raw = window.localStorage.getItem(keyFor(mode));
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!data || data.version !== VERSION || data.revision !== revisions[mode]) return null;

    const { pos, votes, updatedAt } = data;
    const total = countOf(mode);
    if (!Number.isInteger(pos) || pos <= 0 || pos > total) return null;
    if (!Array.isArray(votes) || votes.length !== (mode === 'versus' ? pos : 0)
      || !votes.every(side => side === 'boy' || side === 'girl')) return null;

    return { pos, votes, updatedAt: Number.isFinite(updatedAt) && updatedAt >= 0 ? updatedAt : 0 };
  } catch {
    return null;
  }
}

export function readLatestUnfinishedRound() {
  let latest: { mode: Mode; pos: number; updatedAt: number } | null = null;
  for (const mode of MODE_KEYS) {
    const saved = readRound(mode);
    if (!saved || saved.pos === countOf(mode)) continue;
    // Older saves have no timestamp; prefer the one furthest into its deck.
    if (!latest || saved.updatedAt > latest.updatedAt
      || (saved.updatedAt === latest.updatedAt && saved.pos > latest.pos)) {
      latest = { mode, pos: saved.pos, updatedAt: saved.updatedAt };
    }
  }
  return latest;
}

export function saveRound(mode: Mode, { pos, votes }: RoundProgress): boolean {
  try {
    if (pos === 0) {
      window.localStorage.removeItem(keyFor(mode));
      return true;
    }
    window.localStorage.setItem(keyFor(mode), JSON.stringify({
      version: VERSION,
      revision: revisions[mode],
      pos,
      votes,
      updatedAt: Date.now(),
    }));
    return true;
  } catch {
    return false;
  }
}
