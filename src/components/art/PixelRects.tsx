import type { PixelRect } from './pixel'

interface Props { rects: PixelRect[]; fill: string }

export function PixelRects({ rects, fill }: Props) {
  return (
    <>
      {rects.map((r, i) => (
        <rect key={i} x={r.x} y={r.y} width={r.w} height={r.h} fill={fill} />
      ))}
    </>
  )
}
