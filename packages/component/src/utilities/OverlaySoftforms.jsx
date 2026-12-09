import { useContext } from 'react'
import { CanvasZoomContext } from '../hooks/canvasZoom.js'

/* taxonomy-ok: canvas chrome beside SelectionOverlay — one inline svg of outline, frame and handles, no KOL part nested */
/**
 * OverlaySoftforms — form-edit chrome over a 2D Soft Forms layer, from kol-fxr's
 * `editor/compose/SoftformsHandleOverlay.jsx` (kol-ds-ui plan-2026-12-09-fxr-forks-home 3.14): a dashed accent outline
 * at half strength round the layer (the press surface: pick a form, drag to move it), and the selected form's frame, a
 * 1.5 px accent polygon, a stem from its top edge to an accent rotate knob, and four 10 px white corner squares. Lines
 * and squares divide by the canvas zoom (`CanvasZoomContext`). Draws only: the host hit-tests the forms, works out the
 * frame and writes the forms.
 *
 * @param {Object}   box  the layer, stage px: { x, y, w, h, rotation? (degrees) }
 * @param {Object}   [frame]  the selected form, layer px: { corners: [{x,y}] (four, from the top left round), rotate: {x,y} }
 * @param {boolean}  [dragging]  a drag is in flight (the grabbing cursor)
 * @param {Function} onPointerDown  (event)
 * @param {Function} onPointerMove  (event)
 * @param {Function} onPointerUp  (event)
 */
const HANDLE = 10 /* stage px at zoom 1 */

export default function OverlaySoftforms({ box, frame, dragging, onPointerDown, onPointerMove, onPointerUp }) {
  const zoom = useContext(CanvasZoomContext)
  const { w, h } = box
  const rot = box.rotation ?? 0
  const accent = 'var(--kol-accent-primary)'
  const stroke = 1 / zoom
  const hs = HANDLE / zoom
  return (
    <div
      style={{
        position: 'absolute',
        left: box.x, top: box.y, width: w, height: h,
        transform: rot ? `rotate(${rot}deg)` : undefined,
        pointerEvents: 'none',
        zIndex: 'var(--kol-z-overlay)',
      }}
    >
      <svg
        width={w} height={h} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none"
        style={{
          position: 'absolute', inset: 0,
          pointerEvents: 'auto',
          touchAction: 'none',
          cursor: dragging ? 'grabbing' : 'crosshair',
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
      >
        {/* mode outline */}
        <rect
          x={0} y={0} width={w} height={h} fill="none"
          stroke={accent} strokeOpacity="0.5" strokeWidth={stroke}
          strokeDasharray={`${4 / zoom} ${4 / zoom}`}
        />
        {frame && (
          <g>
            <polygon
              points={frame.corners.map((p) => `${p.x},${p.y}`).join(' ')}
              fill="none" stroke={accent} strokeWidth={stroke * 1.5}
            />
            <line
              x1={(frame.corners[0].x + frame.corners[1].x) / 2} y1={(frame.corners[0].y + frame.corners[1].y) / 2}
              x2={frame.rotate.x} y2={frame.rotate.y}
              stroke={accent} strokeOpacity="0.6" strokeWidth={stroke}
            />
            <circle cx={frame.rotate.x} cy={frame.rotate.y} r={hs * 0.6} fill={accent} />
            {frame.corners.map((p, i) => (
              <rect key={i} x={p.x - hs / 2} y={p.y - hs / 2} width={hs} height={hs} fill="white" stroke={accent} strokeWidth={stroke} />
            ))}
          </g>
        )}
      </svg>
    </div>
  )
}
