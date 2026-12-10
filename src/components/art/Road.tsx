import type { RefObject } from 'react'
import { ROAD_TILE_PX, ROAD_VERGE_PERCENT } from '../../config/game.ts'
import { SCENERY } from '../../config/skins.ts'
import './road.css'

const TILE_COUNT = 7
const V = (ROAD_VERGE_PERCENT / 100) * 400
const LANE_W = (400 - 2 * V) / 4

interface Props {
  /** The tall repeating element; the game loop moves it with translate3d. */
  trackRef: RefObject<HTMLDivElement | null>
}

function RoadTile({ index }: { index: number }) {
  const kind = index % 3
  return (
    <div className="road__tile" style={{ height: ROAD_TILE_PX }}>
      <svg className="road__svg" viewBox={`0 0 400 ${ROAD_TILE_PX}`} preserveAspectRatio="none" shapeRendering="crispEdges" aria-hidden="true">
        <rect x="0" y="0" width={V} height={ROAD_TILE_PX} fill="var(--art-grass)" />
        <rect x={400 - V} y="0" width={V} height={ROAD_TILE_PX} fill="var(--art-grass)" />
        <rect x={V} y="0" width={400 - 2 * V} height={ROAD_TILE_PX} fill="var(--art-road)" />
        <rect x={V} y="0" width="4" height={ROAD_TILE_PX} fill="var(--art-road-edge)" />
        <rect x={400 - V - 4} y="0" width="4" height={ROAD_TILE_PX} fill="var(--art-road-edge)" />
        {[1, 2, 3].map((k) => (
          <g key={k}>
            <rect x={V + k * LANE_W - 2} y="24" width="4" height="72" fill="var(--art-road-line)" />
            <rect x={V + k * LANE_W - 2} y="144" width="4" height="72" fill="var(--art-road-line)" />
          </g>
        ))}
      </svg>
      {kind === 0 && <>
        <img className="road__thing road__thing--left pixel" src={SCENERY.treeRound} alt="" />
        <img className="road__thing road__thing--right pixel" src={SCENERY.treePine} alt="" style={{ top: '50%' }} />
      </>}
      {kind === 1 && <>
        <img className="road__thing road__thing--left pixel" src={SCENERY.treePine} alt="" style={{ top: '40%' }} />
        <img className="road__thing road__thing--right road__thing--slim pixel" src={SCENERY.trafficLight} alt="" />
      </>}
      {kind === 2 && <img className="road__thing road__thing--right pixel" src={SCENERY.treeRound} alt="" style={{ top: '30%' }} />}
    </div>
  )
}

/** Grey 4-lane road with green verges and roadside scenery; scrolls via translate3d on trackRef. */
export function Road({ trackRef }: Props) {
  return (
    <div className="road" aria-hidden="true">
      <div className="road__track" ref={trackRef} style={{ top: -ROAD_TILE_PX }}>
        {Array.from({ length: TILE_COUNT }, (_, i) => <RoadTile key={i} index={i} />)}
      </div>
    </div>
  )
}
