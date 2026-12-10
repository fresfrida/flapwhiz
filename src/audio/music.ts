import { MUSIC_FADE_MS, MUSIC_MASTER_GAIN } from '../config/audio.ts'
import { buildRig, EIGHTH_S, scheduleEighth, type Rig } from './arrangement.ts'
import { loadMusicOn, storeMusicOn } from '../data/musicPref.ts'

const LOOKAHEAD_S = 0.15
const TICK_MS = 25

let ctx: AudioContext | null = null
let master: GainNode | null = null
let rig: Rig | null = null
let timer = 0
let step = 0
let nextTime = 0
let suspendTimer = 0

let on = loadMusicOn()
const listeners = new Set<() => void>()
const emit = () => listeners.forEach((l) => l())

function schedule() {
  if (!ctx || !rig) return
  // If the timer was late (busy or throttled tab), skip ahead instead of firing a clump of past notes.
  if (nextTime < ctx.currentTime) nextTime = ctx.currentTime + 0.05
  while (nextTime < ctx.currentTime + LOOKAHEAD_S) {
    scheduleEighth(rig, step, nextTime)
    nextTime += EIGHTH_S
    step++
  }
}

function startScheduler() {
  if (!ctx || timer) return
  nextTime = ctx.currentTime + 0.05
  timer = window.setInterval(schedule, TICK_MS)
}

function stopScheduler() {
  window.clearInterval(timer)
  timer = 0
}

/** Starts the loop. Call synchronously inside a user tap (iOS only allows audio to start there). */
function play() {
  window.clearTimeout(suspendTimer)
  try {
    // iPhone: 'playback' lets music play even with the silent switch on (Safari 16.4+; feature-detected).
    const session = (navigator as Navigator & { audioSession?: { type: string } }).audioSession
    if (session && session.type !== 'playback') session.type = 'playback'
    if (!ctx) {
      ctx = new AudioContext()
      master = ctx.createGain()
      master.gain.value = 0
      master.connect(ctx.destination)
      rig = buildRig(ctx, master)
    }
    void ctx.resume().catch(() => {})
    const t = ctx.currentTime
    master!.gain.cancelScheduledValues(t)
    master!.gain.setValueAtTime(master!.gain.value, t)
    master!.gain.linearRampToValueAtTime(MUSIC_MASTER_GAIN, t + MUSIC_FADE_MS / 1000)
    startScheduler()
  } catch (e) {
    console.warn('Music could not start', e)
  }
}

/** Fades out, then stops scheduling and suspends the context. */
function silence() {
  if (!ctx || !master) return
  const t = ctx.currentTime
  master.gain.cancelScheduledValues(t)
  master.gain.setValueAtTime(master.gain.value, t)
  master.gain.linearRampToValueAtTime(0, t + MUSIC_FADE_MS / 1000)
  window.clearTimeout(suspendTimer)
  suspendTimer = window.setTimeout(() => {
    stopScheduler()
    void ctx?.suspend().catch(() => {})
  }, MUSIC_FADE_MS + 50)
}

/**
 * Runs a sound effect on the shared context, through the same master, only when sound is On
 * and the context is running. Never starts audio by itself (effects are not taps).
 */
export function withSfx(play: (ctx: AudioContext, out: AudioNode) => void) {
  if (!on || !ctx || !master || ctx.state !== 'running') return
  try {
    play(ctx, master)
  } catch (e) {
    console.warn('Sound effect failed', e)
  }
}

export function isMusicOn(): boolean {
  return on
}

export function subscribeMusic(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/** Toggle from a tap handler. */
export function setMusicOn(next: boolean) {
  on = next
  storeMusicOn(next)
  if (next) play()
  else silence()
  emit()
}

let wired = false

/**
 * Wires page-level behaviour once: pause while hidden, resume when visible (if On),
 * and, after a reload with music On, start on the first tap (browsers require a tap).
 */
export function initMusic() {
  if (wired) return
  wired = true
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) silence()
    else if (on && ctx) play()
  })
  const firstTap = () => {
    if (on && (!ctx || ctx.state !== 'running')) play()
  }
  window.addEventListener('pointerdown', firstTap, { capture: true })
  window.addEventListener('keydown', firstTap, { capture: true })
}
