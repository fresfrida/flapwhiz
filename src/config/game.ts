import type { Avatar, Skin } from '../../shared/types.ts'

export const LIVES = 3
export const TABLE_MIN = 2
export const TABLE_MAX = 12
export const MULTIPLIER_MIN = 1
export const MULTIPLIER_MAX = 12
export const CHOICES = 4
export const LANES = CHOICES

/** Time for the wall to fall from the top of the field to the avatar. */
export const WALL_FALL_MS = 4500
export const WALL_FALL_MIN_MS = 2200
/** Levels: one level per this many right answers; each level multiplies the fall time by this. */
export const LEVEL_UP_EVERY = 5
export const LEVEL_SPEED_FACTOR = 0.88
/** How long the level-up banner stays up. */
export const LEVEL_BANNER_MS = 1000
/** After a hole is tapped, the answer resolves within this time. */
export const TAP_RESOLVE_MS = 400
/** Pause after a right or wrong answer before the next wall appears. */
export const RESULT_PAUSE_MS = 650
/** After a wrong answer: long enough to read the correct fact card. */
export const WRONG_PAUSE_MS = 1600
export const POINTS_PER_CORRECT = 1
/** A missed fact is asked again this many questions later (at most RETRY_MAX times per fact per run). */
export const RETRY_AFTER_QUESTIONS = 3
export const RETRY_MAX = 2
/** Most missed facts shown as "Practise next" chips on the report. */
export const PRACTISE_NEXT_MAX = 6

export const FREE_SKINS: Record<Avatar, Skin> = { bird: 'bird-pink', car: 'car-pink' }
export const PAID_SKINS: Record<Avatar, Skin> = { bird: 'bird-blue', car: 'car-blue' }


/** Width of each grass verge beside the road, as a percent of the play field (car mode). */
export const ROAD_VERGE_PERCENT = 12
/** Side gap beside the lanes in bird mode, as a percent of the play field. */
export const SKY_INSET_PERCENT = 4
/** Height of one repeating road tile, px. */
export const ROAD_TILE_PX = 240
/** Road scroll speed, px per ms. */
export const ROAD_SPEED = 0.18

export const LEADERBOARD_SIZE = 10
/** Most of today's score rows read for the daily board (old scores are hidden, never deleted). */
export const LEADERBOARD_FETCH_LIMIT = 1000
export const LEADERBOARD_REFRESH_MS = 3000
export const NICKNAME_MAX = 20
