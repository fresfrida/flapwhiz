/**
 * PlayWhiz theme (original): 132 bpm, 4/4, C major, 16 bars (A = 1-8, B = 9-16), loops.
 * Arrangement from the Advisor's brief 09. Grid: one value per eighth note.
 * MIDI number = play, 0 = rest, -1 = hold the previous note (tie).
 */
export const MUSIC_TEMPO_BPM = 132
export const MUSIC_MASTER_GAIN = 0.12
export const MUSIC_FADE_MS = 300
export const MUSIC_EIGHTHS_PER_BAR = 8
/** Section B (bars 9-16) starts at this eighth index and adds 8th-note hats. */
export const MUSIC_SECTION_B_START = 64

export const MUSIC_MELODY: readonly number[] = [
  // A1
  76, -1, 79, -1, 84, -1, 79, -1, 74, -1, 79, -1, 83, -1, -1, 0, 84, -1, 83, 81, 76, -1, 81, -1, 77, -1, 81, -1, 84, -1, -1, 0,
  // A2
  76, 76, 79, -1, 84, -1, 88, -1, 86, -1, 83, -1, 79, -1, 83, -1, 81, -1, 84, -1, 83, -1, 86, -1, 84, -1, -1, -1, 0, 0, 79, -1,
  // B1
  81, -1, 81, 79, 77, -1, 81, -1, 79, -1, 76, -1, 72, -1, -1, 0, 74, -1, 79, -1, 83, -1, 86, -1, 84, -1, -1, 83, 81, -1, -1, -1,
  // B2
  77, -1, 81, -1, 84, -1, 81, -1, 79, -1, 76, -1, 79, -1, 84, -1, 86, -1, 84, -1, 83, -1, 81, -1, 79, -1, -1, -1, 83, -1, 86, -1,
]

export type ChordName = 'C' | 'F' | 'G' | 'Am'

/** One chord per half bar (beats 1-2, beats 3-4). Bar 7 is F then G. */
export const MUSIC_CHORDS: readonly ChordName[] = [
  'C', 'C', 'G', 'G', 'Am', 'Am', 'F', 'F', 'C', 'C', 'G', 'G', 'F', 'G', 'C', 'C',
  'F', 'F', 'C', 'C', 'G', 'G', 'Am', 'Am', 'F', 'F', 'C', 'C', 'G', 'G', 'G', 'G',
]

/** Triads in octave 4 and bass roots. */
export const MUSIC_TRIADS: Record<ChordName, readonly number[]> = {
  C: [60, 64, 67], F: [60, 65, 69], G: [59, 62, 67], Am: [57, 60, 64],
}
export const MUSIC_BASS_ROOTS: Record<ChordName, number> = { C: 48, F: 53, G: 55, Am: 57 }
/** Bass offsets from the root per eighth of a bar; null = rest. */
export const MUSIC_BASS_PATTERN: readonly (number | null)[] = [0, null, 12, null, 7, null, 12, null]

/** Voice levels (before the master) and shapes. */
export const MUSIC_VOICES = {
  lead: { level: 0.35, attackS: 0.005, decayS: 0.12, sustain: 0.4, releaseS: 0.06, vibratoHz: 5, vibratoCents: 8, vibratoDelayS: 0.15, vibratoMinEighths: 3 },
  sparkle: { level: 0.1, attackS: 0.002, decayS: 0.25 },
  bass: { level: 0.3, lowpassHz: 900, decayS: 0.14 },
  chop: { level: 0.08, lowpassHz: 2500, lengthS: 0.06 },
  kick: { level: 0.6, fromHz: 140, toHz: 45, lengthS: 0.12 },
  clap: { level: 0.22, bandpassHz: 1800, q: 1.2, decayS: 0.09 },
  hat: { level: 0.07, highpassHz: 7000, lengthS: 0.03 },
  bell: { level: 0.18, hz: 2093, overtoneHz: 5650, overtoneRatio: 1 / 3, decayS: 0.6 },
} as const

/** Master chain. */
export const MUSIC_MASTER_LOWPASS_HZ = 7000
export const MUSIC_COMPRESSOR = { threshold: -18, ratio: 4, attack: 0.005, release: 0.12 } as const

/** Sound effects (played through the music master, only when sound is On). */
export const SFX_UH_OH = { level: 0.25, notes: [{ hz: 659.25, ms: 130 }, { hz: 523.25, ms: 220 }], bendCents: -60 } as const
export const SFX_LEVEL_UP = { level: 0.2, hz: [1046.5, 1318.5, 1568] as const, noteMs: 60 } as const
