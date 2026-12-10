import type { ScoreRow } from '../../shared/types.ts'

/** Highest score first, earliest first on ties. */
function better(a: ScoreRow, b: ScoreRow): number {
  return b.score - a.score || a.created_at.localeCompare(b.created_at)
}

/** One row per player (their best run: highest score, earliest on ties), sorted, top `size`. No React. */
export function bestPerPlayer(rows: readonly ScoreRow[], size: number): ScoreRow[] {
  const best = new Map<string, ScoreRow>()
  for (const r of rows) {
    const cur = best.get(r.user_id)
    if (!cur || better(r, cur) < 0) best.set(r.user_id, r)
  }
  return [...best.values()].sort(better).slice(0, size)
}

/** Sum of every run's score (all runs, not only each player's best). */
export function totalScore(rows: readonly ScoreRow[]): number {
  return rows.reduce((n, r) => n + r.score, 0)
}
