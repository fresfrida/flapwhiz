import type { CSSProperties } from 'react'
import { LIVES, LANES, SKY_INSET_PERCENT } from '../../config/game.ts'
import { MOCKUP_BIRD_LANE, MOCKUP_CHOICES, MOCKUP_QUESTION, MOCKUP_SCORE } from '../../config/landing.ts'
import { SKINS } from '../../config/skins.ts'
import { AnswerWall } from '../art/AnswerWall'
import { Heart } from '../art/Heart'
import { SkyBackground } from '../art/SkyBackground'

const noop = () => {}

/** A CSS phone frame showing a still game scene built from the real art (no game loop). */
export function PhoneMockup() {
  const inset = SKY_INSET_PERCENT
  const birdLeft = `calc(${inset}% + ${(100 - 2 * inset) / LANES}% * ${MOCKUP_BIRD_LANE + 0.5})`
  const style = { '--lane-inset': `${inset}%` } as CSSProperties
  return (
    <div className="phone" aria-hidden="true">
      <div className="phone__screen" style={style}>
        <SkyBackground />
        <div className="phone__bar">
          <span className="phone__hearts">{Array.from({ length: LIVES }, (_, i) => <Heart key={i} full />)}</span>
          <span className="phone__score">★ {MOCKUP_SCORE}</span>
        </div>
        <div className="phone__question">{MOCKUP_QUESTION}</div>
        <div className="phone__wall">
          <AnswerWall variant="cloud" choices={MOCKUP_CHOICES} onPick={noop} disabled revealLane={null} />
        </div>
        <img className="phone__bird pixel" style={{ left: birdLeft }} src={SKINS['bird-pink'].playSprite} alt="" />
      </div>
      <div className="phone__notch" />
    </div>
  )
}
