import type { SaveStatus } from '../data/useSaveScore.ts'

interface Props { status: SaveStatus; onRetry: () => void }

export function SaveStatusLine({ status, onRetry }: Props) {
  switch (status.state) {
    case 'saving':
      return <p className="save save--busy" role="status">Saving…</p>
    case 'saved':
      return <p className="save save--ok" role="status">Saved!</p>
    case 'offline':
      return (
        <div className="save save--warn" role="status">
          <p>You're offline, score not saved</p>
          <button type="button" className="save__retry" onClick={onRetry}>Try again</button>
        </div>
      )
    case 'not-configured':
      return <p className="save save--warn" role="status">Scores are offline, score not saved</p>
    case 'error':
      return (
        <div className="save save--bad" role="alert">
          <button type="button" className="save__retry" onClick={onRetry}>Couldn't save. Try again</button>
        </div>
      )
  }
}
