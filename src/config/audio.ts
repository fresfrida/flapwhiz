/** Background music settings: an original 8-bar chiptune loop (I–vi–IV–V in C), all numbers here. */
export const MUSIC_TEMPO_BPM = 120
export const MUSIC_MASTER_GAIN = 0.08
export const MUSIC_FADE_MS = 300
export const MUSIC_MELODY_WAVE: OscillatorType = 'square'
export const MUSIC_BASS_WAVE: OscillatorType = 'triangle'
export const MUSIC_MELODY_LEVEL = 0.25
export const MUSIC_BASS_LEVEL = 0.6

/** Melody: one MIDI note per eighth note, 0 = rest. 8 bars x 8 eighths. */
export const MUSIC_MELODY: readonly number[] = [
  72, 76, 79, 76, 74, 76, 72, 0,
  69, 72, 76, 72, 74, 72, 69, 0,
  65, 69, 72, 77, 76, 74, 72, 69,
  67, 71, 74, 79, 77, 74, 71, 0,
  76, 0, 76, 79, 81, 79, 76, 72,
  72, 0, 72, 76, 77, 76, 72, 69,
  69, 72, 77, 72, 74, 72, 69, 65,
  67, 71, 74, 71, 72, 0, 0, 0,
]

/** Bass: one MIDI note per quarter note. 8 bars x 4 quarters. */
export const MUSIC_BASS: readonly number[] = [
  48, 55, 48, 55,
  45, 52, 45, 52,
  41, 48, 41, 48,
  43, 50, 43, 50,
  48, 55, 48, 55,
  45, 52, 45, 52,
  41, 48, 41, 48,
  43, 50, 43, 50,
]
