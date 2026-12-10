import { LANES } from '../config/game.ts'

/** Centre of a lane as a percentage of the play field width. */
export function laneCenterPercent(lane: number): number {
  return ((lane + 0.5) / LANES) * 100
}

export function clampLane(lane: number): number {
  return Math.max(0, Math.min(LANES - 1, lane))
}

export const LANE_INDEXES: readonly number[] = Array.from({ length: LANES }, (_, i) => i)
