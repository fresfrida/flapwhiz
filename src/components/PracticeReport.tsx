import type { RunStats, Topic } from '../../shared/types.ts'
import { accuracyPercent, practiseNext } from '../game/runStats.ts'

interface Props {
  stats: RunStats
  topic: Topic
  table: number
  best: number
}

/** Short report for parents and tutors: accuracy, facts to practise next, best on this device. */
export function PracticeReport({ stats, topic, table, best }: Props) {
  const next = practiseNext(stats)
  const bestLabel = topic === 'multiplication' ? `Best on the ${table} times table` : `Best dividing by ${table}`
  return (
    <section className="report" aria-label="Practice report">
      <p className="report__line">Right: {stats.right} of {stats.asked} ({accuracyPercent(stats)}%)</p>
      {next.length > 0 && (
        <>
          <p className="report__label">Practise next:</p>
          <ul className="report__chips">
            {next.map((f) => <li key={f} className="report__chip">{f}</li>)}
          </ul>
        </>
      )}
      <p className="report__line">{bestLabel}: {best}</p>
    </section>
  )
}
