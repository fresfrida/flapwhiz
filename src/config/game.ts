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
export const WALL_FALL_MIN_MS = 2500
export const WALL_FALL_STEP_MS = 150
/** After a hole is tapped, the answer resolves within this time. */
export const TAP_RESOLVE_MS = 400
/** Pause after a right or wrong answer before the next wall appears. */
export const RESULT_PAUSE_MS = 650
export const POINTS_PER_CORRECT = 1

export const FREE_SKINS: Record<Avatar, Skin> = { bird: 'bird-pink', car: 'car-pink' }
export const PAID_SKINS: Record<Avatar, Skin> = { bird: 'bird-blue', car: 'car-blue' }

export function wallFallMs(correctSoFar: number): number {
  return Math.max(WALL_FALL_MIN_MS, WALL_FALL_MS - WALL_FALL_STEP_MS * correctSoFar)
}
