import { LOGO, SKINS } from '../config/skins.ts'
import { LIVES } from '../config/game.ts'
import { AnswerWall } from '../components/art/AnswerWall'
import { SkyBackground } from '../components/art/SkyBackground'
import { Heart } from '../components/art/Heart'
import { MusicToggle } from '../components/MusicToggle'
import './landing.css'

interface Props { onPlay: () => void }

const HERO_QUESTION = '3 × 6 = ?'
const HERO_CHOICES = [15, 18, 21, 16] as const
const noop = () => {}

/** First screen: what PlayWhiz is, how to play, one big Play button. */
export function LandingScreen({ onPlay }: Props) {
  return (
    <main className="landing">
      <header className="landing__header">
        <MusicToggle className="landing__music" />
        <h1 className="landing__title">
          <img className="landing__logo pixel" src={LOGO.src} width={LOGO.width} height={LOGO.height} alt="PlayWhiz" />
        </h1>
        <p className="landing__tagline">Fly or drive through the right answer!</p>
      </header>

      <div className="landing__hero" aria-hidden="true">
        <SkyBackground />
        <div className="landing__hero-q">{HERO_QUESTION}</div>
        <div className="landing__hero-wall">
          <AnswerWall variant="cloud" choices={HERO_CHOICES} onPick={noop} disabled revealLane={null} />
        </div>
        <div className="landing__hero-players">
          <img className="pixel landing__hero-bird" src={SKINS['bird-pink'].playSprite} alt="" />
          <img className="pixel landing__hero-car" src={SKINS['car-pink'].playSprite} alt="" />
        </div>
      </div>

      <section className="landing__how" aria-labelledby="how-title">
        <h2 id="how-title" className="landing__how-title">How to play</h2>
        <ol className="landing__steps">
          <li className="step">
            <span className="step__art">
              <img className="pixel step__sprite" src={SKINS['bird-pink'].pickSprite} alt="" />
              <img className="pixel step__sprite" src={SKINS['car-pink'].pickSprite} alt="" />
            </span>
            <span className="step__text">1. Pick a bird or a car</span>
          </li>
          <li className="step">
            <span className="step__art step__art--signs" aria-hidden="true">
              <span className="step__sign">×</span>
              <span className="step__sign">÷</span>
            </span>
            <span className="step__text">2. Choose × or ÷ and a times table</span>
          </li>
          <li className="step">
            <span className="step__art" aria-hidden="true">
              {Array.from({ length: LIVES }, (_, i) => <Heart key={i} full />)}
            </span>
            <span className="step__text">3. Tap the right answer, or steer with ◀ ▶. You have 3 lives!</span>
          </li>
        </ol>
      </section>

      <div className="landing__actions">
        <button type="button" className="btn-primary" onClick={onPlay}>Let's play!</button>
        <a className="landing__lb" href="/leaderboard">Leaderboard</a>
      </div>
    </main>
  )
}
