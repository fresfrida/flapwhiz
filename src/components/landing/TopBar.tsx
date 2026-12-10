import { LOGO } from '../../config/skins.ts'
import { MusicToggle } from '../MusicToggle'

export function TopBar({ onPlay }: { onPlay: () => void }) {
  return (
    <header className="topbar">
      <div className="topbar__inner">
        <img className="topbar__logo pixel" src={LOGO.src} width={LOGO.width} height={LOGO.height} alt="PlayWhiz" />
        <div className="topbar__right">
          <MusicToggle />
          <button type="button" className="topbar__cta" onClick={onPlay}>Play now</button>
        </div>
      </div>
    </header>
  )
}
