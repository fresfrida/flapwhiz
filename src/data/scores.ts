import type { ScoreInsert, ScoreRow } from '../../shared/types.ts'
import { supabase, supabaseUnavailableReason } from './supabase.ts'
import { ensureSignedIn } from './auth.ts'
import { fail, type DataResult } from './result.ts'

const SCORE_COLUMNS = 'id, user_id, nickname, avatar, topic, times_table, score, created_at'

/** Signs in if needed, then inserts one score row. ok only when the insert succeeded. */
export async function saveScore(insert: ScoreInsert): Promise<DataResult<ScoreRow>> {
  if (!supabase) return fail('not-configured', supabaseUnavailableReason ?? 'Scores are offline.')
  const auth = await ensureSignedIn()
  if (!auth.ok) return { ok: false, error: auth.error }
  const { data, error } = await supabase.from('scores').insert(insert).select(SCORE_COLUMNS).single<ScoreRow>()
  if (error) return fail(navigator.onLine ? 'rejected' : 'offline', error.message)
  return { ok: true, value: data }
}

/** Local midnight of the device showing the board, as an ISO timestamp. */
export function localMidnightIso(now = new Date()): string {
  return new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString()
}

/** Every score saved since local midnight (up to `limit`), newest rows included. */
export async function fetchTodayScores(limit: number): Promise<DataResult<ScoreRow[]>> {
  if (!supabase) return fail('not-configured', supabaseUnavailableReason ?? 'Scores are offline.')
  const { data, error } = await supabase
    .from('scores')
    .select(SCORE_COLUMNS)
    .gte('created_at', localMidnightIso())
    .order('created_at', { ascending: true })
    .limit(limit)
    .returns<ScoreRow[]>()
  if (error) return fail(navigator.onLine ? 'network' : 'offline', error.message)
  return { ok: true, value: data ?? [] }
}
