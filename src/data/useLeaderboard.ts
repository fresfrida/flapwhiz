import { useEffect, useState } from 'react'
import type { ScoreRow } from '../../shared/types.ts'
import { LEADERBOARD_FETCH_LIMIT, LEADERBOARD_REFRESH_MS, LEADERBOARD_SIZE } from '../config/game.ts'
import { bestPerPlayer, totalScore } from './board.ts'
import { fetchTodayScores } from './scores.ts'
import type { DataError } from './result.ts'

export interface LeaderboardState {
  /** Last good rows; null until the first successful load. */
  rows: ScoreRow[] | null
  /** Sum of every run's score today (the class goal); null until the first successful load. */
  classTotal: number | null
  /** Error from the latest poll, if it failed (rows keep the last good data). */
  error: DataError | null
}

function sameRows(a: ScoreRow[] | null, b: ScoreRow[]): boolean {
  if (!a || a.length !== b.length) return false
  return a.every((r, i) => r.id === b[i].id && r.score === b[i].score && r.nickname === b[i].nickname)
}

/** Polls today's board (best score per player) every LEADERBOARD_REFRESH_MS; state changes only when the data changes. */
export function useLeaderboard(): LeaderboardState {
  const [state, setState] = useState<LeaderboardState>({ rows: null, classTotal: null, error: null })

  useEffect(() => {
    let cancelled = false
    let timer = 0
    const poll = async () => {
      const fetched = await fetchTodayScores(LEADERBOARD_FETCH_LIMIT)
      if (cancelled) return
      const res = fetched.ok ? { ok: true as const, value: bestPerPlayer(fetched.value, LEADERBOARD_SIZE) } : fetched
      const total = fetched.ok ? totalScore(fetched.value) : null
      setState((prev) => {
        if (res.ok) {
          if (sameRows(prev.rows, res.value) && prev.classTotal === total && prev.error === null) return prev
          return { rows: res.value, classTotal: total, error: null }
        }
        if (prev.error?.kind === res.error.kind && prev.error.message === res.error.message) return prev
        return { rows: prev.rows, classTotal: prev.classTotal, error: res.error }
      })
      if (res.ok || res.error.kind !== 'not-configured') timer = window.setTimeout(poll, LEADERBOARD_REFRESH_MS)
    }
    void poll()
    return () => { cancelled = true; window.clearTimeout(timer) }
  }, [])

  return state
}
