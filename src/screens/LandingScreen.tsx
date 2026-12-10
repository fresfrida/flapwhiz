import { LEADERBOARD_BADGE, SKINS } from '../config/skins.ts'
import { FeatureCard } from '../components/landing/FeatureCard'
import { PhoneMockup } from '../components/landing/PhoneMockup'
import { SiteFooter } from '../components/landing/SiteFooter'
import { TopBar } from '../components/landing/TopBar'
import { SkyBackground } from '../components/art/SkyBackground'
import './landing.css'

interface Props { onPlay: () => void }

/** Landing page: top bar, split hero with a phone mockup, three feature cards, footer. */
export function LandingScreen({ onPlay }: Props) {
  return (
    <div className="landing">
      <TopBar onPlay={onPlay} />
      <main>
        <div className="band band--hero">
        <SkyBackground />
        <section className="hero">
          <div className="hero__text">
            <h1 className="hero__title">
              <span>Times tables,</span>
              <span className="hero__title-accent">flying high.</span>
            </h1>
            <p className="hero__sub">Kids fly a bird or drive a car through the hole with the right answer. Multiplication and division, tables 2 to 12.</p>
            <button type="button" className="btn-primary hero__cta" onClick={onPlay}>Let's play!</button>
            <p className="hero__reassure">Free to play. No sign-up needed.</p>
          </div>
          <figure className="hero__phone">
            <PhoneMockup />
            <figcaption className="hero__caption">Bird or car. Times or divide. Three lives.</figcaption>
          </figure>
        </section>
        </div>

        <div className="band band--cards">
        <ul className="features">
          <FeatureCard
            icon={<>
              <img className="pixel feature__sprite" src={SKINS['bird-pink'].pickSprite} alt="" />
              <img className="pixel feature__sprite" src={SKINS['car-pink'].pickSprite} alt="" />
            </>}
            title="Pick your player"
            text="A pink bird or a pink car. Unlock blue ones too."
          />
          <FeatureCard
            icon={<><span className="feature__sign">×</span><span className="feature__sign">÷</span></>}
            title="Practise any table"
            text="Multiplication or division, from 2 to 12."
          />
          <FeatureCard
            icon={<img className="pixel feature__badge" src={LEADERBOARD_BADGE.src} width={LEADERBOARD_BADGE.width} height={LEADERBOARD_BADGE.height} alt="" />}
            title="Race the class"
            text="Scores go up on the big-screen leaderboard."
          />
        </ul>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
