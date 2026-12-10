import { LEADERBOARD_SIZE } from '../config/game.ts'
import { LEADERBOARD_BADGE, LOGO } from '../config/skins.ts'
import { useLeaderboard } from '../data/useLeaderboard.ts'
import { LeaderboardRow } from '../components/LeaderboardRow'
import './leaderboard.css'

const SKELETON = Array.from({ length: LEADERBOARD_SIZE }, (_, i) => i)

export function LeaderboardScreen() {
  const { rows, classTotal, error } = useLeaderboard()

  let body
  if (error?.kind === 'not-configured') {
    body = <p className="lb__message">Scores are offline</p>
  } else if (rows === null && error) {
    body = <p className="lb__message">Couldn't load scores. Trying again…</p>
  } else if (rows === null) {
    body = (
      <ol className="lb__list" aria-busy="true" aria-label="Loading scores">
        {SKELETON.map((i) => <li key={i} className="lb-row lb-row--skeleton" />)}
      </ol>
    )
  } else if (rows.length === 0) {
    body = <p className="lb__message">No scores yet. Be the first!</p>
  } else {
    body = (
      <ol className="lb__list">
        {rows.map((row, i) => <LeaderboardRow key={row.id} rank={i + 1} row={row} />)}
      </ol>
    )
  }

  return (
    <main className="lb">
      <header className="lb__header">
        <img className="lb__badge pixel" src={LEADERBOARD_BADGE.src} width={LEADERBOARD_BADGE.width} height={LEADERBOARD_BADGE.height} alt="" />
        <h1 className="lb__title">
          <img className="lb__logo pixel" src={LOGO.src} width={LOGO.width} height={LOGO.height} alt="PlayWhiz" />
          <span>Leaderboard</span>
        </h1>
        {rows !== null && error && error.kind !== 'not-configured' && (
          <span className="lb__reconnecting" role="status">Reconnecting…</span>
        )}
      </header>
      <p className="lb__rule">Today's best · one score per player</p>
      {classTotal !== null && rows !== null && rows.length > 0 && (
        <p className="lb__goal" aria-live="polite">Today our class got {classTotal} answers right!</p>
      )}
      {body}
    </main>
  )
}
