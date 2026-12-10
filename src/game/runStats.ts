import type { Question, RunStats } from '../../shared/types.ts'
import { PRACTISE_NEXT_MAX } from '../config/game.ts'

export function newRunStats(): RunStats {
  return { asked: 0, right: 0, missed: [] }
}

/** The full fact for a question, e.g. "7 × 8 = 56" or "56 ÷ 7 = 8". */
export function factText(q: Question): string {
  return q.text.replace(/\?\s*$/, String(q.answer))
}

/** Records one answered question (mutates and returns the same stats). */
export function recordAnswer(stats: RunStats, q: Question, correct: boolean): RunStats {
  stats.asked += 1
  if (correct) stats.right += 1
  else stats.missed.push(factText(q))
  return stats
}

/** Whole-number percentage right; 0 when nothing was asked. */
export function accuracyPercent(stats: RunStats): number {
  return stats.asked === 0 ? 0 : Math.round((stats.right / stats.asked) * 100)
}

/** Missed facts, deduped in first-missed order, at most PRACTISE_NEXT_MAX. */
export function practiseNext(stats: RunStats): string[] {
  return [...new Set(stats.missed)].slice(0, PRACTISE_NEXT_MAX)
}
