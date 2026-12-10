import type { CSSProperties } from 'react'
import { LANE_INDEXES } from '../../game/lanes.ts'
import { LANES } from '../../config/game.ts'
import { ellipseRows } from './pixel'
import { PixelRects } from './PixelRects'
import './wall.css'

export type WallVariant = 'cloud' | 'tunnel'

interface Props {
  variant: WallVariant
  choices: readonly number[]
  onPick: (lane: number) => void
  disabled: boolean
  /** Lane to highlight as the right answer (shown after a wrong pick). */
  revealLane: number | null
}

const BAND_BUMPS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

function CloudBand() {
  return (
    <svg className="wall__band" viewBox="0 0 400 128" preserveAspectRatio="none" shapeRendering="crispEdges" aria-hidden="true">
      {BAND_BUMPS.map((i) => <PixelRects key={`o${i}`} rects={ellipseRows(i * 40, 30, 30, 28, 4)} fill="var(--art-cloud-shade)" />)}
      {BAND_BUMPS.map((i) => <PixelRects key={`b${i}`} rects={ellipseRows(i * 40 + 20, 98, 30, 28, 4)} fill="var(--art-cloud-shade)" />)}
      <rect x="0" y="28" width="400" height="72" fill="var(--art-cloud-shade)" />
      {BAND_BUMPS.map((i) => <PixelRects key={`t${i}`} rects={ellipseRows(i * 40, 32, 26, 24, 4)} fill="var(--art-cloud)" />)}
      {BAND_BUMPS.map((i) => <PixelRects key={`d${i}`} rects={ellipseRows(i * 40 + 20, 92, 26, 24, 4)} fill="var(--art-cloud)" />)}
      <rect x="0" y="32" width="400" height="62" fill="var(--art-cloud)" />
    </svg>
  )
}

function HillBand() {
  return (
    <svg className="wall__band" viewBox="0 0 400 128" preserveAspectRatio="none" shapeRendering="crispEdges" aria-hidden="true">
      {BAND_BUMPS.map((i) => <PixelRects key={`o${i}`} rects={ellipseRows(i * 40, 20, 26, 16, 4)} fill="var(--art-grass-dark)" />)}
      <rect x="0" y="16" width="400" height="112" fill="var(--art-grass-dark)" />
      {BAND_BUMPS.map((i) => <PixelRects key={`t${i}`} rects={ellipseRows(i * 40, 22, 24, 14, 4)} fill="var(--art-grass)" />)}
      <rect x="0" y="20" width="400" height="104" fill="var(--art-grass)" />
      <rect x="0" y="124" width="400" height="4" fill="var(--art-grass-dark)" />
    </svg>
  )
}

function CloudHole() {
  return (
    <svg className="slot__art" viewBox="0 0 80 96" shapeRendering="crispEdges" aria-hidden="true">
      <PixelRects rects={ellipseRows(40, 52, 36, 42, 4)} fill="var(--art-cloud-shade)" />
      <PixelRects rects={ellipseRows(40, 52, 34, 40, 4)} fill="var(--art-cloud)" />
      <PixelRects rects={ellipseRows(40, 54, 30, 36, 4)} fill="var(--art-hole-sky)" />
    </svg>
  )
}

const BRICK_ROWS = [40, 48, 56, 64, 72, 80, 88]

function Tunnel() {
  return (
    <svg className="slot__art" viewBox="0 0 80 96" shapeRendering="crispEdges" aria-hidden="true">
      <PixelRects rects={ellipseRows(40, 48, 38, 36, 4)} fill="var(--art-brick-dark)" />
      <rect x="2" y="48" width="76" height="48" fill="var(--art-brick-dark)" />
      <PixelRects rects={ellipseRows(40, 48, 34, 32, 4)} fill="var(--art-brick)" />
      <rect x="6" y="48" width="68" height="48" fill="var(--art-brick)" />
      {BRICK_ROWS.map((y) => <rect key={y} x="6" y={y} width="68" height="2" fill="var(--art-brick-dark)" />)}
      <PixelRects rects={ellipseRows(40, 56, 24, 28, 4)} fill="var(--art-tunnel)" />
      <rect x="16" y="56" width="48" height="40" fill="var(--art-tunnel)" />
    </svg>
  )
}

/** A wall of answer holes (cloud holes or brick tunnels), one per lane, each a real button. */
export function AnswerWall({ variant, choices, onPick, disabled, revealLane }: Props) {
  const style = { '--lanes': LANES } as CSSProperties
  return (
    <div className={`wall wall--${variant}`} style={style}>
      {variant === 'cloud' ? <CloudBand /> : <HillBand />}
      <div className="wall__lanes">
        {LANE_INDEXES.map((lane) => (
          <button
            key={lane}
            type="button"
            className={`slot${revealLane === lane ? ' slot--reveal' : ''}`}
            onClick={() => onPick(lane)}
            disabled={disabled}
            aria-label={`Answer ${choices[lane]}`}
          >
            {variant === 'cloud' ? <CloudHole /> : <Tunnel />}
            <span className="slot__number">{choices[lane]}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
