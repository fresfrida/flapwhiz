import type { RunResult } from '../../shared/types.ts'
import { SKINS } from '../config/skins.ts'
import { useSaveScore } from '../data/useSaveScore.ts'
import { SaveStatusLine } from '../components/SaveStatusLine'
import './gameover.css'

interface Props {
  result: RunResult
  nickname: string
  onPlayAgain: () => void
  onChangeGame: () => void
}

export function GameOverScreen({ result, nickname, onPlayAgain, onChangeGame }: Props) {
  const { status, retry } = useSaveScore(result, nickname)
  const { settings, score } = result
  const what = settings.topic === 'multiplication' ? `in the ${settings.table} times table` : `dividing by ${settings.table}`
  return (
    <main className="over">
      <div className="over__card">
        <h1 className="over__title">Game over!</h1>
        <img className="over__sprite pixel" src={SKINS[settings.skin].pickSprite} alt="" />
        <p className="over__score" aria-label={`Score ${score}`}>{score}</p>
        <p className="over__text">{score === 1 ? 'right answer' : 'right answers'} {what}</p>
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
