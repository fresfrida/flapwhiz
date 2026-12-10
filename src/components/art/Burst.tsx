import './art.css'

const STAR = [
  '....X....',
  '....X....',
  '...XXX...',
  'XXXXXXXXX',
  '.XXXXXXX.',
  '..XXXXX..',
  '.XXX.XXX.',
  '.XX...XX.',
  'X.......X',
]

const CELLS: [number, number][] = STAR.flatMap((row, y) =>
  [...row].flatMap((c, x) => (c === 'X' ? [[x, y] as [number, number]] : [])),
)

/** Short gold star pop shown on a right answer. */
export function Burst() {
  return (
    <svg className="burst" viewBox="-1 -1 11 11" shapeRendering="crispEdges" aria-hidden="true">
      {CELLS.map(([x, y]) => <rect key={`o${x}-${y}`} x={x - 0.2} y={y - 0.2} width={1.4} height={1.4} fill="var(--art-outline)" />)}
      {CELLS.map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill="var(--color-board-gold)" />)}
    </svg>
  )
}
