/**
 * Background music: an original, bouncy nursery-style loop for young players.
 * C major only (I, IV, V), 2-bar call-and-response motif, 8 bars. All numbers live here.
 */
export const MUSIC_TEMPO_BPM = 144
export const MUSIC_MASTER_GAIN = 0.08
export const MUSIC_FADE_MS = 300

/** Melody: soft triangle voice, C5–C6. */
export const MUSIC_MELODY_WAVE: OscillatorType = 'triangle'
export const MUSIC_MELODY_LEVEL = 0.45
/** Bass: short plucks on beats 1 and 3. */
export const MUSIC_BASS_WAVE: OscillatorType = 'triangle'
export const MUSIC_BASS_LEVEL = 0.5
/** Bass note length in eighth notes (short = plucky). */
export const MUSIC_BASS_NOTE_EIGHTHS = 1
/** A tiny high "ding" on the last eighth of every 4 bars. */
export const MUSIC_DING_WAVE: OscillatorType = 'sine'
export const MUSIC_DING_NOTE = 96
export const MUSIC_DING_LEVEL = 0.3
export const MUSIC_DING_EVERY_EIGHTHS = 32
export const MUSIC_DING_NOTE_EIGHTHS = 2

/** Melody: one MIDI note per eighth note, 0 = rest. 8 bars x 8 eighths. */
export const MUSIC_MELODY: readonly number[] = [
  72, 0, 76, 0, 79, 0, 76, 0, // C  call
  79, 79, 81, 0, 79, 0, 0, 0, // C
  77, 0, 81, 0, 84, 0, 81, 0, // F  response
  79, 79, 77, 0, 74, 0, 0, 0, // G  (ding)
  72, 0, 76, 0, 79, 0, 76, 0, // C  call again
  79, 79, 81, 0, 84, 0, 0, 0, // C  small lift to C6
  83, 0, 79, 0, 77, 0, 74, 0, // G
  76, 74, 72, 0, 72, 0, 0, 0, // C  home (ding)
]

/** Bass: one MIDI note per quarter note, 0 = rest (plucks on beats 1 and 3). 8 bars x 4. */
export const MUSIC_BASS: readonly number[] = [
  48, 0, 55, 0,
  48, 0, 55, 0,
  53, 0, 48, 0,
  55, 0, 50, 0,
  48, 0, 55, 0,
  48, 0, 55, 0,
  55, 0, 50, 0,
  48, 0, 55, 0,
]
