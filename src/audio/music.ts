import {
  MUSIC_BASS, MUSIC_BASS_LEVEL, MUSIC_BASS_NOTE_EIGHTHS, MUSIC_BASS_WAVE, MUSIC_DING_EVERY_EIGHTHS,
  MUSIC_DING_LEVEL, MUSIC_DING_NOTE, MUSIC_DING_NOTE_EIGHTHS, MUSIC_DING_WAVE, MUSIC_FADE_MS,
  MUSIC_MASTER_GAIN, MUSIC_MELODY, MUSIC_MELODY_LEVEL, MUSIC_MELODY_WAVE, MUSIC_TEMPO_BPM,
} from '../config/audio.ts'
import { loadMusicOn, storeMusicOn } from '../data/musicPref.ts'

const LOOKAHEAD_S = 0.15
const TICK_MS = 25
const EIGHTH_S = 60 / MUSIC_TEMPO_BPM / 2

let ctx: AudioContext | null = null
let master: GainNode | null = null
let timer = 0
let step = 0
let nextTime = 0
let suspendTimer = 0

let on = loadMusicOn()
const listeners = new Set<() => void>()
const emit = () => listeners.forEach((l) => l())

function hz(midi: number): number {
  return 440 * 2 ** ((midi - 69) / 12)
}

function note(midi: number, at: number, dur: number, wave: OscillatorType, level: number) {
  if (!ctx || !master || midi <= 0) return
  const osc = ctx.createOscillator()
  const env = ctx.createGain()
  osc.type = wave
  osc.frequency.setValueAtTime(hz(midi), at)
  // Short attack and release so notes never click.
  env.gain.setValueAtTime(0, at)
  env.gain.linearRampToValueAtTime(level, at + 0.01)
  env.gain.setValueAtTime(level, at + dur * 0.7)
  env.gain.linearRampToValueAtTime(0, at + dur * 0.95)
  osc.connect(env).connect(master)
  osc.start(at)
  osc.stop(at + dur)
}

function schedule() {
  if (!ctx) return
  while (nextTime < ctx.currentTime + LOOKAHEAD_S) {
    const i = step % MUSIC_MELODY.length
    note(MUSIC_MELODY[i], nextTime, EIGHTH_S, MUSIC_MELODY_WAVE, MUSIC_MELODY_LEVEL)
    if (i % 2 === 0) note(MUSIC_BASS[i / 2], nextTime, EIGHTH_S * MUSIC_BASS_NOTE_EIGHTHS, MUSIC_BASS_WAVE, MUSIC_BASS_LEVEL)
    if (i % MUSIC_DING_EVERY_EIGHTHS === MUSIC_DING_EVERY_EIGHTHS - 1) {
      note(MUSIC_DING_NOTE, nextTime, EIGHTH_S * MUSIC_DING_NOTE_EIGHTHS, MUSIC_DING_WAVE, MUSIC_DING_LEVEL)
    }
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
