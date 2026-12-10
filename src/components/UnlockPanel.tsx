import type { UnlockPhase } from '../data/useUnlock.ts'

interface Props {
  unlocked: boolean
  phase: UnlockPhase
  onBuy: () => void
}

/** "Unlock extra avatars" button plus honest payment status. */
export function UnlockPanel({ unlocked, phase, onBuy }: Props) {
  let status = null
  switch (phase.state) {
    case 'starting': status = <p className="unlock__msg" role="status">Opening checkout…</p>; break
    case 'checking': status = <p className="unlock__msg" role="status">Checking your payment…</p>; break
    case 'just-unlocked': status = <p className="unlock__msg unlock__msg--ok" role="status">Unlocked! Try the blue bird and blue car.</p>; break
    case 'cancelled': status = <p className="unlock__msg" role="status">Payment cancelled.</p>; break
    case 'error':
      status = (
        <div className="unlock__msg unlock__msg--bad" role="alert">
          <span>{phase.message}</span>
          <button type="button" className="unlock__retry" onClick={phase.retry}>Try again</button>
        </div>
      )
      break
    default: break
  }

  if (unlocked) return status
  const busy = phase.state === 'starting' || phase.state === 'checking'
  return (
    <div className="unlock">
      <div className="unlock__row">
        <button type="button" className="unlock__btn" onClick={onBuy} disabled={busy}>Unlock extra avatars</button>
        <span className="unlock__tag">Test mode</span>
      </div>
      {status}
    </div>
  )
}
