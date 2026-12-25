/* taxonomy-ok: canvas chrome beside SelectionOverlay — inline-styled dots and their readout chips, no KOL part nested */
const DOT = 10

function LineDots({ dots, scale, layerId, onDotDown }) {
  const px = 1 / scale
  return (
    <>
      <svg aria-hidden style={{ position: 'absolute', left: 0, top: 0, width: 1, height: 1, overflow: 'visible', pointerEvents: 'none', zIndex: 101 }}>
        {dots.slice(1).map((p, i) => (
          <line key={i + 1} x1={dots[0].x} y1={dots[0].y} x2={p.x} y2={p.y} stroke="#fff" strokeWidth={px} style={{ filter: 'drop-shadow(0 0 1px rgba(0,0,0,0.6))' }} />
        ))}
      </svg>
      {dots.map((p, i) => (
        <div
          key={p.id ?? i}
          data-gradient-handle={p.id ?? i}
          data-layer-id={layerId}
          onMouseDown={(e) => onDotDown(p.id ?? i, e)}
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

/**
 * OverlayShapeHandles — The handles on a selected shape. the dots a selected shape carries on the canvas, from kol-fxr's `editor/compose/ShapeHandles.jsx`
 * (kol-ds-ui plan-2026-12-09-fxr-forks-home 3.14): a star's corner radius, count and ratio, a polygon's
 * corner radius and count, an ellipse's arc. A dot is a 10 screen px white disc on a 1 px accent ring; a held or
 * hovered dot shows its tag beside it on the selection's size chip (SelectionOverlay `corners`). Draws only: the host
 * works out where each dot sits on its geometry, in the same stage px as SelectionOverlay, and owns the drag.
 *
 * `lines` draws a gradient's direction: the first dot filled with the accent, a white line from it to each of the others.
 *
 * @param {Object[]} dots  { id (its index when left out), x, y (the dot's centre, stage px), tag (its readout, "Count 5"), tagged (show the tag) }
 * @param {number}   scale  screen px per stage px; every size divides by it
 * @param {boolean}  [lines]  a gradient's handles: the start first, then each end shown
 * @param {string}   [layerId]  `lines`: set on each dot as `data-layer-id`, so a press there counts as the layer's
 * @param {Function} onDotDown  (id, event) a press on a dot
 * @param {Function} [onHover]  (id | null) the pointer enters or leaves a dot
 */
export default function OverlayShapeHandles({ dots, scale, onDotDown, onHover, lines = false, layerId }) {
  if (lines) return <LineDots dots={dots} scale={scale} layerId={layerId} onDotDown={onDotDown} />
  const px = 1 / scale
  return dots.map((d) => (
    <div key={d.id}>
      <div
        data-shape-handle={d.id}
        onMouseDown={(e) => onDotDown(d.id, e)}
        onMouseEnter={() => onHover?.(d.id)}
        onMouseLeave={() => onHover?.(null)}
        style={{
          position: 'absolute', left: d.x - (DOT / 2) * px, top: d.y - (DOT / 2) * px, width: DOT * px, height: DOT * px,
          borderRadius: '50%', background: 'var(--kol-color-ab-white)', boxShadow: `inset 0 0 0 ${px}px var(--kol-accent-primary)`,
          cursor: 'default', zIndex: 101,
        }}
      />
      {d.tagged && (
        <span
          data-shape-tag={d.id}
          style={{
            position: 'absolute', left: d.x + (DOT / 2 + 6) * px, top: d.y - 9 * px, transform: `scale(${px})`, transformOrigin: 'top left',
            display: 'flex', alignItems: 'center', height: 18, padding: '2px 8px', boxSizing: 'border-box', borderRadius: 4,
            fontFamily: 'var(--kol-font-family-sans)', fontSize: 10, lineHeight: '14px', fontWeight: 500, whiteSpace: 'nowrap',
            background: 'var(--kol-accent-primary)', color: 'var(--kol-accent-on-primary)', pointerEvents: 'none', zIndex: 101,
          }}
        >
          {d.tag}
        </span>
      )}
    </div>
  ))
}
