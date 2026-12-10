const HEART_ROWS = [
  '.XX.XX.',
  'XXXXXXX',
  'XXXXXXX',
  '.XXXXX.',
  '..XXX..',
  '...X...',
]

const CELLS: [number, number][] = HEART_ROWS.flatMap((row, y) =>
  [...row].flatMap((c, x) => (c === 'X' ? [[x, y] as [number, number]] : [])),
)

interface Props { full: boolean }

export function Heart({ full }: Props) {
  return (
    <svg viewBox="-1 -1 9 8" width="28" height="24" shapeRendering="crispEdges" aria-hidden="true">
      {CELLS.map(([x, y]) => <rect key={`o${x}-${y}`} x={x - 0.25} y={y - 0.25} width={1.5} height={1.5} fill="var(--art-outline)" />)}
      {CELLS.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={full ? 'var(--color-danger)' : 'var(--color-surface)'} />
      ))}
    </svg>
  )
}
