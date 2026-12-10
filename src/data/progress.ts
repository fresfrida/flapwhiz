import type { Topic } from '../../shared/types.ts'

const key = (topic: Topic, table: number) => `playwhiz.best.${topic}.${table}`

/**
 * Stores this run's score if it beats the saved best for this table and topic (this device only),
 * and returns the best after the update. Safe to call twice with the same score. Storage may be blocked.
 */
export function recordBest(topic: Topic, table: number, score: number): number {
  try {
    const prev = Number(localStorage.getItem(key(topic, table))) || 0
    const best = Math.max(prev, score)
    if (best !== prev) localStorage.setItem(key(topic, table), String(best))
    return best
  } catch {
    return score
  }
}
