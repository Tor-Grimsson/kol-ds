import { useContext } from 'react'
import { CanvasZoomContext } from '../hooks/canvasZoom.js'

/* taxonomy-ok: canvas chrome beside SelectionOverlay — inline-styled outline, frame and corners, no KOL part nested */
/**
 * OverlayKineticElement — element-edit chrome over a kinetic type layer, from kol-fxr's
 * `editor/compose/KineticElementOverlay.jsx` (kol-ds-ui plan-2026-12-09-fxr-forks-home 3.14): a dashed accent outline
 * round the layer (the press surface: select an element, drag to move it), and the selected element's frame, a 1 px
 * accent line with four 10 px white corner squares that scale it. Lines and squares divide by the canvas zoom
 * (`CanvasZoomContext`), as SelectionOverlay's do. Draws only: the host hit-tests, drags and writes the frame's place
 * each tick straight into `frameRef` (left, top, width, height, display), since the element moves with the transport.
 *
 * @param {Object}   box  the layer, stage px: { x, y, w, h, rotation? (degrees) }
 * @param {Object}   frameRef  a ref the host writes the selected element's frame through; starts hidden
 * @param {boolean}  [moving]  a move is in flight (the grabbing cursor)
 * @param {Function} onSurfaceDown  (event) a press inside the outline
 * @param {Function} onCornerDown  (event) a press on a corner square
 */
const HANDLE = 10 /* stage px at zoom 1 */

const CORNERS = [
  { key: 'nw', hx: 0, hy: 0, cursor: 'nwse-resize' },
  { key: 'ne', hx: 1, hy: 0, cursor: 'nesw-resize' },
  { key: 'sw', hx: 0, hy: 1, cursor: 'nesw-resize' },
  { key: 'se', hx: 1, hy: 1, cursor: 'nwse-resize' },
]

export default function OverlayKineticElement({ box, frameRef, moving, onSurfaceDown, onCornerDown }) {
  const zoom = useContext(CanvasZoomContext)
  const rot = box.rotation ?? 0
  const accent = 'var(--kol-accent-primary)'
  const hs = HANDLE / zoom
  return (
    <div
      style={{
        position: 'absolute',
        left: box.x, top: box.y,
        width: box.w, height: box.h,
        transform: rot ? `rotate(${rot}deg)` : undefined,
        pointerEvents: 'none',
        zIndex: 'var(--kol-z-overlay)',
      }}
    >
      {/* mode outline + hit-test/move surface */}
      <div
        onMouseDown={onSurfaceDown}
        style={{
          position: 'absolute', inset: 0,
          outline: `${1 / zoom}px dashed ${accent}`,
          cursor: moving ? 'grabbing' : 'default',
          pointerEvents: 'auto',
        }}
      />
      {/* the selected element's frame (placed by the host) + corner scale handles */}
      <div
        ref={frameRef}
        style={{
          position: 'absolute',
          display: 'none',
          border: `${1 / zoom}px solid ${accent}`,
          pointerEvents: 'none',
        }}
      >
        {CORNERS.map(({ key, hx, hy, cursor }) => (
          <div
            key={key}
            onMouseDown={onCornerDown}
            style={{
              position: 'absolute',
              left: `calc(${hx * 100}% - ${hs / 2}px)`,
              top:  `calc(${hy * 100}% - ${hs / 2}px)`,
              width: hs, height: hs,
              background: 'white',
              border: `${1 / zoom}px solid ${accent}`,
              cursor,
              pointerEvents: 'auto',
            }}
          />
        ))}
      </div>
    </div>
  )
}
