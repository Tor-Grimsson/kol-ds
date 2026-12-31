import { useContext } from 'react'
import { CanvasZoomContext } from '../hooks/canvasZoom.js'

/* taxonomy-ok: canvas chrome beside SelectionOverlay, svg areas over the host's layer, no KOL part nested */
const ACCENT = 'var(--kol-accent-primary)'
const tint = (n) => `color-mix(in srgb, ${ACCENT} ${n}%, transparent)`

/**
 * OverlayRegions: Areas on a canvas that answer a press. Each has a dashed accent outline; the one under the pointer is
 * tinted, and a picked one is tinted more. From kol-fxr's shape builder, 2026-12-31.
 *
 * Put it in the layer that holds the shapes: the areas are in that layer's pixels, and the outline is one screen pixel at
 * any zoom. It covers the whole layer, so a press between the areas does nothing and no press reaches what is under it.
 * It draws only: the host works out the areas, holds `over` and `picked`, and follows a drag from one area to the next.
 *
 * @param {Array<{ d: string }>} regions  the areas, each an SVG path; a ring inside a path is a hole
 * @param {number}   [over]     the index of the area under the pointer
 * @param {number[]} [picked]   the indexes of the picked areas
 * @param {Function} [onPress]  `(index, event) => void`, the mouse goes down on an area
 * @param {Function} [onEnter]  `(index, event) => void`, the pointer comes over an area
 * @param {Function} [onLeave]  `(index, event) => void`, the pointer leaves an area
 * @param {number}   [scale]    screen pixels per layer pixel; unset, the canvas's zoom
 */
export default function OverlayRegions({ regions = [], over, picked = [], onPress, onEnter, onLeave, scale }) {
  const zoom = useContext(CanvasZoomContext)
  const px = 1 / (scale || zoom || 1)
  const hold = (e) => { e.preventDefault(); e.stopPropagation() }
  return (
    <svg width="100%" height="100%" className="pointer-events-none absolute inset-0" style={{ zIndex: 120 }} data-overlay-regions={regions.length}>
      <rect width="100%" height="100%" fill="transparent" style={{ pointerEvents: 'all', cursor: 'crosshair' }} onMouseDown={hold} />
      {regions.map((r, i) => (
        <path key={i} d={r.d} fillRule="evenodd" fill={picked.includes(i) ? tint(40) : over === i ? tint(24) : 'transparent'}
          stroke={ACCENT} strokeWidth={px} strokeDasharray={`${4 * px} ${3 * px}`} style={{ pointerEvents: 'all', cursor: 'crosshair' }} data-region={i}
          onMouseDown={(e) => { hold(e); onPress?.(i, e) }} onMouseEnter={(e) => onEnter?.(i, e)} onMouseLeave={(e) => onLeave?.(i, e)} />
      ))}
    </svg>
  )
}
