import { useCallback, useEffect, useState } from 'react'
import type { RunResult } from '../../shared/types.ts'
import { saveScore } from './scores.ts'

export type SaveStatus =
  | { state: 'saving' }
  | { state: 'saved' }
  | { state: 'offline' }
  | { state: 'not-configured' }
  | { state: 'error'; message: string }

/** Status per finished run, so going back to the same game-over screen never saves twice. */
const saves = new WeakMap<RunResult, SaveStatus>()

/** Saves a finished run once, automatically. 'saved' only when the insert returned ok. */
export function useSaveScore(result: RunResult, nickname: string) {
  const [status, setStatus] = useState<SaveStatus>(() => saves.get(result) ?? { state: 'saving' })

  const run = useCallback(async () => {
    const set = (s: SaveStatus) => { saves.set(result, s); setStatus(s) }
    set({ state: 'saving' })
    if (!navigator.onLine) { set({ state: 'offline' }); return }
    const res = await saveScore({
      nickname,
      avatar: result.settings.skin,
      topic: result.settings.topic,
      times_table: result.settings.table,
      score: result.score,
    })
    if (res.ok) set({ state: 'saved' })
    else if (res.error.kind === 'not-configured') set({ state: 'not-configured' })
    else if (res.error.kind === 'offline') set({ state: 'offline' })
    else set({ state: 'error', message: res.error.message })
  }, [result, nickname])

  useEffect(() => {
    if (saves.has(result)) return
    saves.set(result, { state: 'saving' })
    void run()
  }, [result, run])

  return { status, retry: run }
}
