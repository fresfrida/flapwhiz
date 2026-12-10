import type { Question, Topic } from '../../shared/types.ts'
import { CHOICES, MULTIPLIER_MAX, MULTIPLIER_MIN } from '../config/game.ts'

export type Rng = () => number

function randInt(min: number, max: number, rng: Rng): number {
  return min + Math.floor(rng() * (max - min + 1))
}

function shuffle<T>(items: T[], rng: Rng): T[] {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

/** Plausible wrong answers: near misses first, then neighbouring products, then anything positive. */
function wrongAnswers(answer: number, step: number, rng: Rng): number[] {
  const near = shuffle([answer + 1, answer - 1, answer + 2, answer - 2, answer + step, answer - step], rng)
  const neighbours = shuffle([answer + 2 * step, answer - 2 * step, answer + 10, answer - 10], rng)
  const picked: number[] = []
  for (const n of [...near, ...neighbours]) {
    if (picked.length === CHOICES - 1) break
    if (n > 0 && n !== answer && !picked.includes(n)) picked.push(n)
  }
  let filler = answer + 3
  while (picked.length < CHOICES - 1) {
    if (filler !== answer && !picked.includes(filler)) picked.push(filler)
    filler++
  }
  return picked
}

/**
 * Builds one question for a times table.
 * multiplication: "table × n = ?" (answer table·n)
 * division: "(table·n) ÷ table = ?" (answer n)
 * Pass the previous question's text to avoid an immediate repeat.
 */
export function makeQuestion(topic: Topic, table: number, rng: Rng = Math.random, previousText?: string): Question {
  for (let attempt = 0; attempt < 20; attempt++) {
    const q = questionFor(topic, table, randInt(MULTIPLIER_MIN, MULTIPLIER_MAX, rng), rng)
    if (q.text === previousText && attempt < 19) continue
    return q
  }
  throw new Error('unreachable')
}

/** The question for one fact (table × n), with freshly shuffled choices. */
export function questionFor(topic: Topic, table: number, n: number, rng: Rng = Math.random): Question {
  const isMult = topic === 'multiplication'
  const text = isMult ? `${table} × ${n} = ?` : `${table * n} ÷ ${table} = ?`
  const answer = isMult ? table * n : n
  const step = isMult ? table : 1
  const choices = shuffle([answer, ...wrongAnswers(answer, step, rng)], rng)
  return { text, answer, factor: n, choices: choices as Question['choices'] }
}
