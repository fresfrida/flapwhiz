import { SFX_LEVEL_UP, SFX_UH_OH } from '../config/audio.ts'
import { withSfx } from './music.ts'

function tone(ctx: AudioContext, out: AudioNode, hz: number, at: number, dur: number, level: number, bendCents = 0) {
  const o = ctx.createOscillator()
  o.type = 'triangle'
  o.frequency.setValueAtTime(hz, at)
  if (bendCents) o.detune.linearRampToValueAtTime(bendCents, at + dur)
  const g = ctx.createGain()
  g.gain.setValueAtTime(0, at)
  g.gain.linearRampToValueAtTime(level, at + 0.01)
  g.gain.setValueAtTime(level, at + dur * 0.6)
  g.gain.linearRampToValueAtTime(0, at + dur)
  o.connect(g).connect(out)
  o.start(at)
  o.stop(at + dur + 0.02)
}

/** Soft two-note "uh-oh" on a wrong answer: kind, not punishing. */
export function playUhOh() {
  withSfx((ctx, out) => {
    let t = ctx.currentTime + 0.01
    SFX_UH_OH.notes.forEach((n, i) => {
      const last = i === SFX_UH_OH.notes.length - 1
      tone(ctx, out, n.hz, t, n.ms / 1000, SFX_UH_OH.level, last ? SFX_UH_OH.bendCents : 0)
      t += n.ms / 1000
    })
  })
}

/** Quick rising 3-note chime on level up. */
export function playLevelUp() {
  withSfx((ctx, out) => {
    const t = ctx.currentTime + 0.01
    const d = SFX_LEVEL_UP.noteMs / 1000
    SFX_LEVEL_UP.hz.forEach((hz, i) => tone(ctx, out, hz, t + i * d, d, SFX_LEVEL_UP.level))
  })
}
