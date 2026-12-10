export interface PixelRect { x: number; y: number; w: number; h: number }

/** A filled ellipse drawn as horizontal pixel rows (one rect per row) on a `cell` grid. */
export function ellipseRows(cx: number, cy: number, rx: number, ry: number, cell: number): PixelRect[] {
  const rows: PixelRect[] = []
  for (let y = cy - ry; y < cy + ry; y += cell) {
    const dy = (y + cell / 2 - cy) / ry
    const half = Math.round((rx * Math.sqrt(Math.max(0, 1 - dy * dy))) / cell) * cell
    if (half > 0) rows.push({ x: cx - half, y, w: half * 2, h: cell })
  }
  return rows
}
