import { useSyncExternalStore } from 'react'
import { isMusicOn, setMusicOn, subscribeMusic } from '../audio/music.ts'
import { Speaker } from './art/Speaker'
import './music-toggle.css'

/** Round 44px sound (music + effects) On/Off button. Starting sound happens inside this tap (iOS rule). */
export function MusicToggle({ className = '' }: { className?: string }) {
  const on = useSyncExternalStore(subscribeMusic, isMusicOn, () => false)
  return (
    <button
      type="button"
      className={`music-toggle${on ? ' music-toggle--on' : ''} ${className}`}
      aria-pressed={on}
      aria-label={on ? 'Sound on' : 'Sound off'}
      onClick={() => setMusicOn(!on)}
    >
      <Speaker on={on} />
    </button>
  )
}
