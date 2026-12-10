import { memo } from 'react'
import type { ScoreRow } from '../../shared/types.ts'
import { SKINS } from '../config/skins.ts'

interface Props { rank: number; row: ScoreRow }

export const LeaderboardRow = memo(function LeaderboardRow({ rank, row }: Props) {
  const skin = SKINS[row.avatar]
  const sign = row.topic === 'multiplication' ? '×' : '÷'
  return (
    <li className={`lb-row${rank === 1 ? ' lb-row--first' : ''}`}>
      <span className="lb-row__rank">{rank}</span>
      <img className="lb-row__sprite pixel" src={skin?.pickSprite} alt={skin?.label ?? row.avatar} />
      <span className="lb-row__name">{row.nickname}</span>
      <span className="lb-row__topic" aria-label={`${row.topic === 'multiplication' ? 'times' : 'divide by'} ${row.times_table}`}>{sign} {row.times_table}</span>
      <span className="lb-row__score">{row.score}</span>
    </li>
  )
})
