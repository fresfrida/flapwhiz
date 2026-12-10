import { RETRY_AFTER_QUESTIONS, RETRY_MAX } from '../config/game.ts'

/** Missed facts waiting to come back. Pure data; the game loop keeps one per run. */
export interface RetryQueue {
  /** factor -> question index at which it is due. */
  due: Map<number, number>
  /** factor -> how many retries it has been given this run. */
  given: Map<number, number>
}

export function newRetryQueue(): RetryQueue {
  return { due: new Map(), given: new Map() }
}

/** Record a miss at question `index`: the fact comes back RETRY_AFTER_QUESTIONS later, at most RETRY_MAX times. */
export function recordMiss(q: RetryQueue, factor: number, index: number): void {
  const given = q.given.get(factor) ?? 0
  if (given >= RETRY_MAX || q.due.has(factor)) return
  q.given.set(factor, given + 1)
  q.due.set(factor, index + RETRY_AFTER_QUESTIONS)
}

/**
 * The fact due at question `index` (earliest due first), or null. Never the same fact as the
 * previous question: a fact that would repeat is pushed back one question.
 */
export function takeDue(q: RetryQueue, index: number, previousFactor: number | null): number | null {
  let pick: number | null = null
  let pickDue = Infinity
  for (const [factor, at] of q.due) {
    if (at > index) continue
    if (factor === previousFactor) { q.due.set(factor, index + 1); continue }
    if (at < pickDue) { pick = factor; pickDue = at }
  }
  if (pick !== null) q.due.delete(pick)
  return pick
}
