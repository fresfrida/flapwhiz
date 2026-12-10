import { useEffect, useRef, useState, type CSSProperties } from 'react'
import type { GameSettings, RunResult } from '../../shared/types.ts'
import { ROAD_VERGE_PERCENT, SKY_INSET_PERCENT } from '../config/game.ts'
import { useGameLoop } from '../game/useGameLoop.ts'
import { AnswerWall } from '../components/art/AnswerWall'
import { Road } from '../components/art/Road'
import { SkyBackground } from '../components/art/SkyBackground'
import { Avatar } from '../components/Avatar'
import { Hearts } from '../components/Hearts'
import { MusicToggle } from '../components/MusicToggle'
import { playLevelUp, playUhOh } from '../audio/sfx.ts'
import { LevelUpBanner } from '../components/LevelUpBanner'
import { FactCard } from '../components/FactCard'
import { LEVEL_BANNER_MS, POINTS_PER_CORRECT } from '../config/game.ts'
import { levelFor } from '../game/levels.ts'
import './game.css'

interface Props {
  settings: GameSettings
  onGameOver: (result: RunResult) => void
  onQuit: () => void
}

export function GameScreen({ settings, onGameOver, onQuit }: Props) {
  const g = useGameLoop(settings, onGameOver)
  const isBird = settings.avatar === 'bird'
  const inset = isBird ? SKY_INSET_PERCENT : ROAD_VERGE_PERCENT
  const style = { '--lane-inset': `${inset}%` } as CSSProperties

  useEffect(() => {
    if (g.phase === 'wrong') playUhOh()
  }, [g.phase])

  // Level is derived from the score (changes once per question, never per frame).
  const level = levelFor(g.score / POINTS_PER_CORRECT)
  const shownLevel = useRef(level)
  const [bannerLevel, setBannerLevel] = useState<number | null>(null)
  useEffect(() => {
    if (level <= shownLevel.current) return
    shownLevel.current = level
    playLevelUp()
    const show = window.setTimeout(() => setBannerLevel(level), 0)
    const hide = window.setTimeout(() => setBannerLevel(null), LEVEL_BANNER_MS)
    return () => { window.clearTimeout(show); window.clearTimeout(hide) }
  }, [level])

  return (
    <div className={`game game--${settings.avatar}`} style={style}>
      <header className="game__bar">
        <div className="game__bar-left">
          <button type="button" className="game__quit" onClick={onQuit} aria-label="Quit game">✕</button>
          <MusicToggle />
        </div>
        <Hearts lives={g.lives} />
        <div className="game__bar-right">
          <div className="game__level" aria-label={`Level ${level}`}>Lv {level}</div>
          <div className="game__score" aria-label={`Score ${g.score}`}>★ {g.score}</div>
        </div>
      </header>

      <div className="game__question" aria-live="polite">{g.question.text}</div>

      <div className="game__field" ref={g.fieldRef}>
        {isBird ? <SkyBackground /> : <Road trackRef={g.sceneryRef} />}
        <div className="game__wall" ref={g.wallRef}>
          <AnswerWall
            variant={isBird ? 'cloud' : 'tunnel'}
            choices={g.question.choices}
            onPick={g.pickLane}
            disabled={g.phase !== 'falling'}
            revealLane={g.phase === 'wrong' ? g.correctLane : null}
          />
        </div>
        {bannerLevel !== null && <LevelUpBanner level={bannerLevel} />}
        {g.phase === 'wrong' && <FactCard question={g.question} />}
        <Avatar ref={g.avatarRef} skin={settings.skin} phase={g.phase} />
      </div>

      <div className="game__controls">
        <button type="button" className="game__steer" onClick={() => g.steer(-1)} aria-label="Move left">◀</button>
        <button type="button" className="game__steer" onClick={() => g.steer(1)} aria-label="Move right">▶</button>
      </div>
    </div>
  )
}
