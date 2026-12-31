import { useContext } from 'react'
import { CanvasZoomContext } from '../hooks/canvasZoom.js'

/* taxonomy-ok: canvas chrome beside SelectionOverlay, one line, no KOL part nested */
/**
 * OverlayCaret: The text caret on a canvas. A line, one screen pixel wide at any zoom, for text the app draws
 * itself. It never answers the pointer. From kol-fxr's Type, 2026-12-31.
 *
 * `variant="type"` is the caret between two letters in a type editor (his picture, 2026-12-31): the line in the
 * construction guide colour with a filled triangle at each end, the top one pointing down and the bottom one up,
 * 12 by 6 on the screen at any zoom. Its mark colour is `--kol-overlay-caret-mark` (kol-theme kol-construction.css).
 *
 * @param {number} x        its left edge, in the layer
 * @param {number} y        its top, in the layer
 * @param {number} height   its height, in the layer
 * @param {number} [scale]  screen pixels per layer pixel; unset, the canvas's zoom
 * @param {'line'|'type'} [variant]  `line` the accent line; `type` the line with a triangle at each end
 */
export default function OverlayCaret({ x, y, height, scale, variant = 'line' }) {
  const zoom = useContext(CanvasZoomContext)
  const k = 1 / (scale || zoom || 1)
  if (variant !== 'type') return <span aria-hidden data-overlay-caret className="pointer-events-none absolute bg-accent-primary" style={{ left: x, top: y, width: k, height }} />
  const side = `${6 * k}px solid transparent`, mark = `${6 * k}px solid var(--kol-overlay-caret-mark, var(--ui-success))`
  const tip = { position: 'absolute', left: k / 2, width: 0, height: 0, borderLeft: side, borderRight: side, transform: 'translateX(-50%)' }
  return (
    <span aria-hidden data-overlay-caret="type" className="pointer-events-none absolute" style={{ left: x, top: y, width: k, height, background: 'var(--kol-construction-guide, currentColor)' }}>
      <span style={{ ...tip, top: 0, borderTop: mark }} />
      <span style={{ ...tip, bottom: 0, borderBottom: mark }} />
    </span>
  )
}
