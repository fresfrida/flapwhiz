const KEY = 'playwhiz.music'

/** Saved music choice; default Off. Storage may be blocked. */
export function loadMusicOn(): boolean {
  try {
    return localStorage.getItem(KEY) === 'on'
  } catch {
    return false
  }
}

export function storeMusicOn(on: boolean): void {
  try {
    localStorage.setItem(KEY, on ? 'on' : 'off')
  } catch {
    // Storage blocked: the choice still works for this visit.
  }
}
