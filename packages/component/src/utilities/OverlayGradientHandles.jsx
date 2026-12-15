/* taxonomy-ok: canvas chrome beside SelectionOverlay — inline-styled dots and an svg of lines, no KOL part nested */
/**
 * OverlayGradientHandles — A gradient's direction on the canvas. a gradient's direction on the canvas, from kol-fxr's `editor/compose/GradientHandles.jsx`
 * (kol-ds-ui plan-2026-12-09-fxr-forks-home 3.14): the start dot (filled with the accent), the first axis's end
 * and, but for a linear gradient, the second axis's end, each a 10 screen px dot on a 1 px accent ring, with a white
 * line from the start to each end. Draws only: the host maps the gradient's handles onto the layer, in the same stage
 * px as SelectionOverlay, and owns the drag.
 *
 * @param {Object[]} points  { x, y } stage px: the start first, then each end shown
 * @param {number}   scale  screen px per stage px; every size divides by it
 * @param {string}   [layerId]  set on each dot as `data-layer-id`, so a press there counts as the layer's
 * @param {Function} onDotDown  (index, event) a press on a dot
 */
const DOT = 10

export default function OverlayGradientHandles({ points, scale, layerId, onDotDown }) {
  const px = 1 / scale
  return (
    <>
      <svg aria-hidden style={{ position: 'absolute', left: 0, top: 0, width: 1, height: 1, overflow: 'visible', pointerEvents: 'none', zIndex: 101 }}>
        {points.slice(1).map((p, i) => (
          <line key={i + 1} x1={points[0].x} y1={points[0].y} x2={p.x} y2={p.y} stroke="#fff" strokeWidth={px} style={{ filter: 'drop-shadow(0 0 1px rgba(0,0,0,0.6))' }} />
        ))}
      </svg>
      {points.map((p, i) => (
        <div
          key={i}
          data-gradient-handle={i}
          data-layer-id={layerId}
          onMouseDown={(e) => onDotDown(i, e)}
          style={{
            position: 'absolute', left: p.x - (DOT / 2) * px, top: p.y - (DOT / 2) * px, width: DOT * px, height: DOT * px,
            borderRadius: '50%', background: i === 0 ? 'var(--kol-accent-primary)' : '#fff', boxShadow: `0 0 0 ${px}px var(--kol-accent-primary)`,
            cursor: 'default', zIndex: 102,
          }}
        />
      ))}
    </>
  )
}
