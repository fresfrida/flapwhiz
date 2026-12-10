export type Avatar = 'bird' | 'car'
export type Skin = 'bird-pink' | 'bird-blue' | 'car-pink' | 'car-blue'
export type Topic = 'multiplication' | 'division'

export interface Question {
  text: string
  answer: number
  /** The multiplier n of the fact (table × n), so a missed fact can be asked again. */
  factor: number
  choices: [number, number, number, number]
}

export interface GameSettings {
  avatar: Avatar
  skin: Skin
  topic: Topic
  table: number
}

/** What happened in one run, for the practice report (kept on the device, never sent to the DB). */
export interface RunStats {
  /** Questions answered (right or wrong). */
  asked: number
  /** Right answers. */
  right: number
  /** Full facts the child missed, in order, e.g. "7 × 8 = 56" (may repeat). */
  missed: string[]
}

export interface RunResult {
  settings: GameSettings
  score: number
  stats: RunStats
}

/** public.scores row (see advisor/sql-01-scores-profiles.sql). */
export interface ScoreRow {
  id: number
  user_id: string
  nickname: string
  avatar: Skin
  topic: Topic
  times_table: number
  score: number
  created_at: string
}

/** Insert payload for public.scores; id, user_id and created_at come from DB defaults. */
export type ScoreInsert = Pick<ScoreRow, 'nickname' | 'avatar' | 'topic' | 'times_table' | 'score'>

/** public.profiles row. Only the server (service role) writes it. */
export interface ProfileRow {
  user_id: string
  extra_skins_unlocked: boolean
  stripe_session_id: string | null
  updated_at: string
}

/** POST /api/checkout response. */
export interface CheckoutResponse {
  url: string
}

/** POST /api/confirm-unlock request body. */
export interface ConfirmUnlockRequest {
  sessionId: string
}

/** POST /api/confirm-unlock response. */
export interface ConfirmUnlockResponse {
  unlocked: boolean
}

/** Error body for every /api/* failure. */
export interface ApiError {
  error: string
}
