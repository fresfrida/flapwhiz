import { LOGO } from '../../config/skins.ts'
import { REPO_URL } from '../../config/landing.ts'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <img className="site-footer__logo pixel" src={LOGO.src} width={LOGO.width} height={LOGO.height} alt="PlayWhiz" />
        <p className="site-footer__line">PlayWhiz turns times tables into a game.</p>
        <nav className="site-footer__links" aria-label="Footer">
          <a href="/leaderboard">Leaderboard</a>
          <a href={REPO_URL} target="_blank" rel="noreferrer">GitHub</a>
        </nav>
      </div>
    </footer>
  )
}
