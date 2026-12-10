import { ellipseRows } from './pixel'
import { PixelRects } from './PixelRects'
import './art.css'

/** Grey smoke puff shown on a wrong answer. */
export function Puff() {
  return (
    <svg className="puff" viewBox="0 0 96 64" shapeRendering="crispEdges" aria-hidden="true">
      <PixelRects rects={ellipseRows(28, 36, 24, 20, 4)} fill="var(--art-smoke)" />
      <PixelRects rects={ellipseRows(56, 28, 24, 24, 4)} fill="var(--art-smoke)" />
      <PixelRects rects={ellipseRows(72, 40, 20, 16, 4)} fill="var(--art-smoke)" />
      <PixelRects rects={ellipseRows(52, 28, 12, 10, 4)} fill="var(--art-cloud-shade)" />
    </svg>
  )
}
