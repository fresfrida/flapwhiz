import { LEVEL_SPEED_FACTOR, LEVEL_UP_EVERY, WALL_FALL_MIN_MS, WALL_FALL_MS } from '../config/game.ts'

/** Level 1 at the start; one level up every LEVEL_UP_EVERY right answers. Wrong answers never lower it. */
export function levelFor(correctSoFar: number): number {
  return 1 + Math.floor(correctSoFar / LEVEL_UP_EVERY)
}

/** Fall time for a level: WALL_FALL_MS x 0.88^(level-1), never below WALL_FALL_MIN_MS. */
export function fallMsForLevel(level: number): number {
  return Math.max(WALL_FALL_MIN_MS, Math.round(WALL_FALL_MS * LEVEL_SPEED_FACTOR ** (level - 1)))
}

/** The one rule the game loop reads: fall time after this many right answers. */
export function wallFallMs(correctSoFar: number): number {
  return fallMsForLevel(levelFor(correctSoFar))
}
