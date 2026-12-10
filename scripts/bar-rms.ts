/**
 * Renders 2 loops of the music offline and returns the RMS of every bar.
 * Run with the dev server up, in the browser console on any page:
 *   await (await import('/scripts/bar-rms.ts')).barRms()
 * Every bar must be > 0.01.
 */
import { MUSIC_EIGHTHS_PER_BAR, MUSIC_MASTER_GAIN } from '../src/config/audio.ts'
import { buildRig, EIGHTH_S, LOOP_EIGHTHS, scheduleEighth } from '../src/audio/arrangement.ts'

export async function barRms(loops = 2, sampleRate = 22050) {
  const start = 0.05
  const steps = LOOP_EIGHTHS * loops
  const ctx = new OfflineAudioContext(1, Math.ceil(sampleRate * (start + steps * EIGHTH_S + 1)), sampleRate)
  const master = ctx.createGain()
  master.gain.value = MUSIC_MASTER_GAIN
  master.connect(ctx.destination)
  const rig = buildRig(ctx, master)
  for (let s = 0; s < steps; s++) scheduleEighth(rig, s, start + s * EIGHTH_S)
  const data = (await ctx.startRendering()).getChannelData(0)
  const barLen = MUSIC_EIGHTHS_PER_BAR * EIGHTH_S * sampleRate
  const bars: number[] = []
  for (let b = 0; b < steps / MUSIC_EIGHTHS_PER_BAR; b++) {
    const from = Math.floor((start * sampleRate) + b * barLen)
    const to = Math.floor(from + barLen)
    let sum = 0
    for (let i = from; i < to; i++) sum += data[i] * data[i]
    bars.push(Number(Math.sqrt(sum / (to - from)).toFixed(4)))
  }
  const silent = bars.map((v, i) => (v > 0.01 ? -1 : i + 1)).filter((i) => i > 0)
  return { bars, silent, ok: silent.length === 0 }
}
