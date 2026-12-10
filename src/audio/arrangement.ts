import {
  MUSIC_BASS_PATTERN, MUSIC_BASS_ROOTS, MUSIC_CHORDS, MUSIC_COMPRESSOR, MUSIC_EIGHTHS_PER_BAR,
  MUSIC_MASTER_LOWPASS_HZ, MUSIC_MELODY, MUSIC_SECTION_B_START, MUSIC_TEMPO_BPM, MUSIC_TRIADS, MUSIC_VOICES as V,
} from '../config/audio.ts'

export const EIGHTH_S = 60 / MUSIC_TEMPO_BPM / 2
export const LOOP_EIGHTHS = MUSIC_MELODY.length

const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12)

/** Everything the voices need: a context, the bus input and a shared noise buffer. */
export interface Rig {
  ctx: BaseAudioContext
  bus: AudioNode
  noise: AudioBuffer
  /** Shared voice filters, created once (per-hit filters piled up on the bus). */
  bassLp: BiquadFilterNode
  chopLp: BiquadFilterNode
  clapBp: BiquadFilterNode
  hatHp: BiquadFilterNode
}

function makeFilter(ctx: BaseAudioContext, to: AudioNode, type: BiquadFilterType, freq: number, q?: number): BiquadFilterNode {
  const f = ctx.createBiquadFilter()
  f.type = type
  f.frequency.value = freq
  if (q !== undefined) f.Q.value = q
  f.connect(to)
  return f
}

/** Bus -> lowpass -> compressor -> out. Returns the rig whose bus the voices play into. */
export function buildRig(ctx: BaseAudioContext, out: AudioNode): Rig {
  const lp = ctx.createBiquadFilter()
  lp.type = 'lowpass'
  lp.frequency.value = MUSIC_MASTER_LOWPASS_HZ
  const comp = ctx.createDynamicsCompressor()
  comp.threshold.value = MUSIC_COMPRESSOR.threshold
  comp.ratio.value = MUSIC_COMPRESSOR.ratio
  comp.attack.value = MUSIC_COMPRESSOR.attack
  comp.release.value = MUSIC_COMPRESSOR.release
  lp.connect(comp).connect(out)
  const noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate)
  const d = noise.getChannelData(0)
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
  return {
    ctx,
    bus: lp,
    noise,
    bassLp: makeFilter(ctx, lp, 'lowpass', V.bass.lowpassHz),
    chopLp: makeFilter(ctx, lp, 'lowpass', V.chop.lowpassHz),
    clapBp: makeFilter(ctx, lp, 'bandpass', V.clap.bandpassHz, V.clap.q),
    hatHp: makeFilter(ctx, lp, 'highpass', V.hat.highpassHz),
  }
}

function env(ctx: BaseAudioContext, at: number): GainNode {
  const g = ctx.createGain()
  g.gain.setValueAtTime(0, at)
  return g
}

function lead(r: Rig, midi: number, at: number, eighths: number) {
  const { ctx } = r
  const dur = eighths * EIGHTH_S
  const o = ctx.createOscillator()
  o.type = 'triangle'
  o.frequency.setValueAtTime(hz(midi), at)
  const g = env(ctx, at)
  const L = V.lead.level
  g.gain.linearRampToValueAtTime(L, at + V.lead.attackS)
  g.gain.linearRampToValueAtTime(L * V.lead.sustain, at + V.lead.attackS + V.lead.decayS)
  const relStart = Math.max(at + V.lead.attackS + V.lead.decayS, at + dur - V.lead.releaseS)
  g.gain.setValueAtTime(L * V.lead.sustain, relStart)
  g.gain.linearRampToValueAtTime(0, relStart + V.lead.releaseS)
  if (eighths >= V.lead.vibratoMinEighths) {
    const lfo = ctx.createOscillator()
    lfo.frequency.value = V.lead.vibratoHz
    const depth = ctx.createGain()
    depth.gain.setValueAtTime(0, at)
    depth.gain.setValueAtTime(0, at + V.lead.vibratoDelayS)
    depth.gain.linearRampToValueAtTime(V.lead.vibratoCents, at + V.lead.vibratoDelayS + 0.05)
    lfo.connect(depth).connect(o.detune)
    lfo.start(at)
    lfo.stop(relStart + V.lead.releaseS + 0.01)
  }
  o.connect(g).connect(r.bus)
  o.start(at)
  o.stop(relStart + V.lead.releaseS + 0.01)
}

function sparkle(r: Rig, midi: number, at: number) {
  const o = r.ctx.createOscillator()
  o.type = 'sine'
  o.frequency.setValueAtTime(hz(midi + 12), at)
  const g = env(r.ctx, at)
  g.gain.linearRampToValueAtTime(V.sparkle.level, at + V.sparkle.attackS)
  g.gain.linearRampToValueAtTime(0, at + V.sparkle.attackS + V.sparkle.decayS)
  o.connect(g).connect(r.bus)
  o.start(at)
  o.stop(at + V.sparkle.attackS + V.sparkle.decayS + 0.01)
}

function bass(r: Rig, midi: number, at: number) {
  const o = r.ctx.createOscillator()
  o.type = 'square'
  o.frequency.setValueAtTime(hz(midi), at)
  const g = env(r.ctx, at)
  g.gain.linearRampToValueAtTime(V.bass.level, at + 0.003)
  g.gain.linearRampToValueAtTime(0, at + V.bass.decayS)
  o.connect(g).connect(r.bassLp)
  o.start(at)
  o.stop(at + V.bass.decayS + 0.01)
}

function chop(r: Rig, triad: readonly number[], at: number) {
  const g = env(r.ctx, at)
  g.gain.linearRampToValueAtTime(V.chop.level, at + 0.003)
  g.gain.linearRampToValueAtTime(0, at + V.chop.lengthS)
  g.connect(r.chopLp)
  for (const n of triad) {
    const o = r.ctx.createOscillator()
    o.type = 'square'
    o.frequency.setValueAtTime(hz(n), at)
    o.connect(g)
    o.start(at)
    o.stop(at + V.chop.lengthS + 0.01)
  }
}

function kick(r: Rig, at: number) {
  const o = r.ctx.createOscillator()
  o.type = 'sine'
  o.frequency.setValueAtTime(V.kick.fromHz, at)
  o.frequency.exponentialRampToValueAtTime(V.kick.toHz, at + V.kick.lengthS)
  const g = env(r.ctx, at)
  g.gain.linearRampToValueAtTime(V.kick.level, at + 0.002)
  g.gain.linearRampToValueAtTime(0, at + V.kick.lengthS)
  o.connect(g).connect(r.bus)
  o.start(at)
  o.stop(at + V.kick.lengthS + 0.01)
}

function noiseHit(r: Rig, at: number, filter: BiquadFilterNode, level: number, length: number) {
  const s = r.ctx.createBufferSource()
  s.buffer = r.noise
  const g = env(r.ctx, at)
  g.gain.linearRampToValueAtTime(level, at + 0.002)
  g.gain.linearRampToValueAtTime(0, at + length)
  s.connect(g).connect(filter)
  s.start(at, Math.random() * 0.5)
  s.stop(at + length + 0.01)
}

function bell(r: Rig, at: number) {
  for (const [f, k] of [[V.bell.hz, 1], [V.bell.overtoneHz, V.bell.overtoneRatio]] as const) {
    const o = r.ctx.createOscillator()
    o.type = 'sine'
    o.frequency.setValueAtTime(f, at)
    const g = env(r.ctx, at)
    g.gain.linearRampToValueAtTime(V.bell.level * k, at + 0.003)
    g.gain.linearRampToValueAtTime(0, at + V.bell.decayS)
    o.connect(g).connect(r.bus)
    o.start(at)
    o.stop(at + V.bell.decayS + 0.01)
  }
}

/** How many eighths a melody note lasts: itself plus the ties (-1) after it. */
function heldEighths(i: number): number {
  let n = 1
  while (i + n < LOOP_EIGHTHS && MUSIC_MELODY[i + n] === -1) n++
  return n
}

/** Schedules every voice for one eighth-note step of the loop at time `at`. */
export function scheduleEighth(r: Rig, step: number, at: number) {
  const i = step % LOOP_EIGHTHS
  const inBar = i % MUSIC_EIGHTHS_PER_BAR
  const chord = MUSIC_CHORDS[Math.floor(i / (MUSIC_EIGHTHS_PER_BAR / 2))]
  const m = MUSIC_MELODY[i]
  if (m > 0) {
    lead(r, m, at, heldEighths(i))
    sparkle(r, m, at)
  }
  const off = MUSIC_BASS_PATTERN[inBar]
  if (off !== null) bass(r, MUSIC_BASS_ROOTS[chord] + off, at)
  const offBeat = inBar % 2 === 1
  if (offBeat) chop(r, MUSIC_TRIADS[chord], at)
  if (inBar === 0 || inBar === 4) kick(r, at)
  if (inBar === 2 || inBar === 6) noiseHit(r, at, r.clapBp, V.clap.level, V.clap.decayS)
  if (offBeat || i >= MUSIC_SECTION_B_START) noiseHit(r, at, r.hatHp, V.hat.level, V.hat.lengthS)
  if (i === MUSIC_SECTION_B_START - 1 || i === LOOP_EIGHTHS - 1) bell(r, at)
}
