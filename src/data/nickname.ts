import { NICKNAME_MAX } from '../config/game.ts'

const KEY = 'playwhiz.nickname'

/** Trimmed and cut to NICKNAME_MAX; '' means no valid name. */
export function cleanNickname(raw: string): string {
  return raw.trim().slice(0, NICKNAME_MAX)
}

/** Last used nickname from this device, or '' (storage may be blocked). */
export function loadNickname(): string {
  try {
    return localStorage.getItem(KEY) ?? ''
  } catch {
    return ''
  }
}

export function storeNickname(name: string): void {
  try {
    localStorage.setItem(KEY, name)
  } catch {
    // Storage blocked (private mode): the name still works for this visit.
  }
}
