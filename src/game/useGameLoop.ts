import { useCallback, useEffect, useRef, useState } from 'react'
import type { GameSettings, Question, RunResult } from '../../shared/types.ts'
import {
  LIVES, POINTS_PER_CORRECT, RESULT_PAUSE_MS, ROAD_SPEED, ROAD_TILE_PX, TAP_RESOLVE_MS, WRONG_PAUSE_MS,
} from '../config/game.ts'
import { makeQuestion, questionFor } from './questions.ts'
import { newRetryQueue, recordMiss, takeDue } from './retry.ts'
import { newRunStats, recordAnswer } from './runStats.ts'
import { clampLane } from './lanes.ts'
import { wallFallMs } from './levels.ts'

export type Phase = 'falling' | 'right' | 'wrong' | 'over'

/** Fraction of the wall's height where the hole centres sit. */
const HOLE_CENTER = 0.56
/** Cap on one frame's step for smoothing and scrolling, so a slow frame never jumps. */
const MAX_STEP_MS = 100
/** Avatar steering smoothing, ms. */
const STEER_MS = 90
/** After a right answer the wall keeps moving so the avatar flies or drives through it. */
const PASS_THROUGH_MS = 500

interface RunState {
  lane: number
  x: number
  p: number
  startAt: number
  fallMs: number
  tapAt: number | null
  tapP: number
  phase: Phase
  phaseUntil: number
  score: number
  lives: number
  question: Question
  lastT: number
  scroll: number
  fieldH: number
  wallH: number
  avatarCenter: number
  /** Index of the current question in this run (0-based). */
  qIndex: number
}

export interface GameLoop {
  question: Question
  score: number
  lives: number
  phase: Phase
  correctLane: number
  fieldRef: React.RefObject<HTMLDivElement | null>
  wallRef: React.RefObject<HTMLDivElement | null>
  avatarRef: React.RefObject<HTMLDivElement | null>
  sceneryRef: React.RefObject<HTMLDivElement | null>
  steer: (delta: number) => void
  pickLane: (lane: number) => void
}

/**
 * Runs one game. Per-frame values (wall Y, avatar X, scroll) live in a ref and are written
 * straight to element transforms; React state changes only per question (question, score, lives, phase).
 */
export function useGameLoop(settings: GameSettings, onGameOver: (result: RunResult) => void): GameLoop {
  const [question, setQuestion] = useState(() => makeQuestion(settings.topic, settings.table))
  const [score, setScore] = useState(0)
  const [lives, setLives] = useState(LIVES)
  const [phase, setPhase] = useState<Phase>('falling')

  const fieldRef = useRef<HTMLDivElement | null>(null)
  const wallRef = useRef<HTMLDivElement | null>(null)
  const avatarRef = useRef<HTMLDivElement | null>(null)
  const sceneryRef = useRef<HTMLDivElement | null>(null)
  const onGameOverRef = useRef(onGameOver)
  useEffect(() => { onGameOverRef.current = onGameOver }, [onGameOver])

  const run = useRef<RunState>({
    lane: 1, x: 1, p: 0, startAt: -1, fallMs: wallFallMs(0), tapAt: null, tapP: 0,
    phase: 'falling', phaseUntil: 0, score: 0, lives: LIVES, question, lastT: -1,
    scroll: 0, fieldH: 0, wallH: 0, avatarCenter: 0, qIndex: 0,
  })
  const retry = useRef(newRetryQueue())
  const stats = useRef(newRunStats())

  const steer = useCallback((delta: number) => {
    const r = run.current
    if (r.phase !== 'falling') return
    r.lane = clampLane(r.lane + delta)
  }, [])

  const pickLane = useCallback((lane: number) => {
    const r = run.current
    if (r.phase !== 'falling') return
    r.lane = clampLane(lane)
    if (r.tapAt === null) {
      r.tapAt = performance.now()
      r.tapP = r.p
    }
  }, [])

  // Measure the field (only on resize, never per frame).
  useEffect(() => {
    const field = fieldRef.current
    if (!field) return
    const measure = () => {
      const r = run.current
      r.fieldH = field.clientHeight
      r.wallH = wallRef.current?.offsetHeight ?? 0
      const av = avatarRef.current
      r.avatarCenter = av ? av.offsetTop + av.offsetHeight / 2 : r.fieldH
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(field)
    return () => ro.disconnect()
  }, [])

  // Keyboard steering.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a') steer(-1)
      else if (e.key === 'ArrowRight' || e.key === 'd') steer(1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [steer])

  // The frame loop.
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frameId = 0

    const nextQuestion = (t: number) => {
      const r = run.current
      r.qIndex += 1
      const due = takeDue(retry.current, r.qIndex, r.question.factor)
      const q = due !== null
        ? questionFor(settings.topic, settings.table, due)
        : makeQuestion(settings.topic, settings.table, Math.random, r.question.text)
      r.question = q
      r.fallMs = wallFallMs(r.score / POINTS_PER_CORRECT)
      r.startAt = t
      r.tapAt = null
      r.p = 0
      r.phase = 'falling'
      setQuestion(q)
      setPhase('falling')
    }

    const resolve = (t: number) => {
      const r = run.current
      const correctLane = r.question.choices.indexOf(r.question.answer)
      recordAnswer(stats.current, r.question, r.lane === correctLane)
      if (r.lane === correctLane) {
        r.score += POINTS_PER_CORRECT
        r.phase = 'right'
        setScore(r.score)
        setPhase('right')
      } else {
        r.lives -= 1
        recordMiss(retry.current, r.question.factor, r.qIndex)
        r.phase = 'wrong'
        setLives(r.lives)
        setPhase('wrong')
      }
      r.phaseUntil = t + (r.phase === 'right' ? RESULT_PAUSE_MS : WRONG_PAUSE_MS)
    }

    const frame = (t: number) => {
      const r = run.current
      if (r.startAt < 0) { r.startAt = t; r.lastT = t }
      const dt = Math.min(MAX_STEP_MS, t - r.lastT)
      r.lastT = t

      if (r.phase === 'falling') {
        r.p = r.tapAt !== null
          ? r.tapP + (1 - r.tapP) * Math.min(1, (t - r.tapAt) / TAP_RESOLVE_MS)
          : (t - r.startAt) / r.fallMs
        if (r.p >= 1) { r.p = 1; resolve(t) }
      } else if (r.phase === 'right') {
        r.p += dt / PASS_THROUGH_MS
      }

      if ((r.phase === 'right' || r.phase === 'wrong') && t >= r.phaseUntil) {
        if (r.lives <= 0) {
          r.phase = 'over'
          setPhase('over')
          onGameOverRef.current({ settings, score: r.score, stats: { ...stats.current, missed: [...stats.current.missed] } })
          return
        }
        nextQuestion(t)
      }

      // Write transforms.
      r.x += (r.lane - r.x) * Math.min(1, dt / STEER_MS)
      const avatar = avatarRef.current
      if (avatar) avatar.style.transform = `translate3d(${r.x * 100}%, 0, 0)`

      const wall = wallRef.current
      if (wall) {
        const y0 = -r.wallH
        const y1 = r.avatarCenter - r.wallH * HOLE_CENTER
        wall.style.transform = `translate3d(0, ${y0 + r.p * (y1 - y0)}px, 0)`
      }

      const scenery = sceneryRef.current
      if (scenery && !reduceMotion && r.phase !== 'wrong') {
        r.scroll = (r.scroll + dt * ROAD_SPEED) % ROAD_TILE_PX
        scenery.style.transform = `translate3d(0, ${r.scroll}px, 0)`
      }

      frameId = requestAnimationFrame(frame)
    }

    // While the page is hidden, stop the clock so no play time is lost.
    let hiddenAt: number | null = null
    const onVisibility = () => {
      if (document.hidden) { hiddenAt = performance.now(); return }
      if (hiddenAt === null) return
      const gap = performance.now() - hiddenAt
      const r = run.current
      r.startAt += gap
      if (r.tapAt !== null) r.tapAt += gap
      r.phaseUntil += gap
      hiddenAt = null
    }
    document.addEventListener('visibilitychange', onVisibility)

    frameId = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(frameId)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [settings])

  return {
    question, score, lives, phase,
    correctLane: question.choices.indexOf(question.answer),
    fieldRef, wallRef, avatarRef, sceneryRef, steer, pickLane,
  }
}
