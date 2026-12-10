interface Props { on: boolean }

/** Pixel speaker icon: sound waves when on, an X when off. */
export function Speaker({ on }: Props) {
  return (
    <svg viewBox="0 0 16 16" width="24" height="24" shapeRendering="crispEdges" aria-hidden="true">
      <rect x="1" y="6" width="3" height="4" fill="currentColor" />
      <rect x="4" y="5" width="1" height="6" fill="currentColor" />
      <rect x="5" y="4" width="1" height="8" fill="currentColor" />
      <rect x="6" y="3" width="1" height="10" fill="currentColor" />
      <rect x="7" y="2" width="1" height="12" fill="currentColor" />
      {on ? (
        <>
          <rect x="9" y="6" width="1" height="4" fill="currentColor" />
          <rect x="11" y="4" width="1" height="8" fill="currentColor" />
          <rect x="10" y="5" width="1" height="1" fill="currentColor" />
          <rect x="10" y="10" width="1" height="1" fill="currentColor" />
          <rect x="13" y="3" width="1" height="10" fill="currentColor" />
          <rect x="12" y="2" width="1" height="1" fill="currentColor" />
          <rect x="12" y="13" width="1" height="1" fill="currentColor" />
        </>
      ) : (
        <>
          <rect x="10" y="5" width="1" height="1" fill="currentColor" />
          <rect x="11" y="6" width="1" height="1" fill="currentColor" />
          <rect x="12" y="7" width="2" height="2" fill="currentColor" />
          <rect x="14" y="9" width="1" height="1" fill="currentColor" />
          <rect x="15" y="10" width="1" height="1" fill="currentColor" />
          <rect x="14" y="6" width="1" height="1" fill="currentColor" />
          <rect x="15" y="5" width="1" height="1" fill="currentColor" />
          <rect x="11" y="9" width="1" height="1" fill="currentColor" />
          <rect x="10" y="10" width="1" height="1" fill="currentColor" />
        </>
      )}
    </svg>
  )
}
