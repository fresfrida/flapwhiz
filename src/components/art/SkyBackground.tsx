import { ellipseRows } from './pixel'
import { PixelRects } from './PixelRects'
import './art.css'

function PixelCloud() {
  const parts = [ellipseRows(40, 40, 32, 16, 8), ellipseRows(72, 32, 24, 24, 8), ellipseRows(104, 40, 32, 16, 8)]
  const shadow = [ellipseRows(40, 44, 32, 16, 8), ellipseRows(72, 36, 24, 24, 8), ellipseRows(104, 44, 32, 16, 8)]
  return (
    <svg viewBox="0 0 144 64" shapeRendering="crispEdges" width="100%" aria-hidden="true">
      {shadow.map((r, i) => <PixelRects key={`s${i}`} rects={r} fill="var(--art-cloud-shade)" />)}
      {parts.map((r, i) => <PixelRects key={i} rects={r} fill="var(--art-cloud)" />)}
    </svg>
  )
}

/** Full-bleed sky with three slowly drifting pixel clouds (paused under reduced motion). */
export function SkyBackground() {
  return (
    <div className="sky" aria-hidden="true">
      <div className="sky__cloud sky__cloud--1"><PixelCloud /></div>
      <div className="sky__cloud sky__cloud--2"><PixelCloud /></div>
      <div className="sky__cloud sky__cloud--3"><PixelCloud /></div>
    </div>
  )
}
