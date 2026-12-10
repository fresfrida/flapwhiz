import { useEffect, useRef, useState } from 'react'
import type { RunResult } from '../../shared/types.ts'
import { SKINS } from '../config/skins.ts'
import { useSaveScore } from '../data/useSaveScore.ts'
import { SaveStatusLine } from '../components/SaveStatusLine'
import { Burst } from '../components/art/Burst'
import { PracticeReport } from '../components/PracticeReport'
import { recordBest } from '../data/progress.ts'
import './gameover.css'

interface Props {
  result: RunResult
  nickname: string
  onPlayAgain: () => void
  onChangeGame: () => void
}

const COUNT_UP_MS = 400

/** Counts the number in `ref` up from 0 to `to`, writing text directly (no React re-render per frame). */
function useCountUp(ref: React.RefObject<HTMLElement | null>, to: number) {
  useEffect(() => {
    const el = ref.current
    if (!el || to <= 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let id = 0
    const t0 = performance.now()
    const frame = (t: number) => {
      const k = Math.min(1, (t - t0) / COUNT_UP_MS)
      el.textContent = String(Math.round(to * k))
      if (k < 1) id = requestAnimationFrame(frame)
    }
    el.textContent = '0'
    id = requestAnimationFrame(frame)
    return () => { cancelAnimationFrame(id); el.textContent = String(to) }
  }, [ref, to])
}

export function GameOverScreen({ result, nickname, onPlayAgain, onChangeGame }: Props) {
  const { status, retry } = useSaveScore(result, nickname)
  const { settings, score } = result
  const [best] = useState(() => recordBest(settings.topic, settings.table, score))
  const scoreRef = useRef<HTMLSpanElement | null>(null)
  useCountUp(scoreRef, score)
  const cheer = score > 0
    ? (settings.avatar === 'bird' ? 'Great flying!' : 'Great driving!')
    : 'Good try! Have another go.'
  const what = settings.topic === 'multiplication' ? `in the ${settings.table} times table` : `dividing by ${settings.table}`
  return (
    <main className="over">
      <div className="over__card">
        <h1 className="over__title">Game over!</h1>
        <img className="over__sprite pixel" src={SKINS[settings.skin].pickSprite} alt="" />
        <p className="over__cheer">{cheer}</p>
        <div className="over__score-wrap">
          {score > 0 && <div className="over__burst" aria-hidden="true"><Burst /></div>}
          <p className="over__score" aria-label={`Score ${score}`}><span ref={scoreRef}>{score}</span></p>
        </div>
        <p className="over__text">{score === 1 ? 'right answer' : 'right answers'} {what}</p>
        <PracticeReport stats={result.stats} topic={settings.topic} table={settings.table} best={best} />
        <SaveStatusLine status={status} onRetry={() => void retry()} />
      </div>
      <div className="over__actions">
        <button type="button" className="btn-primary" onClick={onPlayAgain}>Play again</button>
        <button type="button" className="btn-secondary" onClick={onChangeGame}>Change game</button>
        <a className="btn-secondary btn-link" href="/leaderboard">Leaderboard</a>
      </div>
    </main>
  )
}
