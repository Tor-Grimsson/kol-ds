import { forwardRef, useLayoutEffect, useRef } from 'react'

/* taxonomy-ok: canvas chrome beside SelectionOverlay, the one drawing of a handle and its tag, no KOL part nested */
const ACCENT = 'var(--kol-accent-primary)'
const WHITE = 'var(--kol-color-ab-white, #fff)'

/**
 * OverlayMark: One handle on a canvas. Round, square or diamond, and white with an accent edge.
 *
 * It draws one screen size at any zoom: `size` and `hit` are screen pixels, and `px` is one of them in the host's units.
 * With no `as` it is an SVG shape, for use inside an `<svg>`; with `as` it is that element, placed in a `relative` box.
 * Every other prop goes on the element: handlers, `data-*`, `aria-*`, `style`.
 *
 * @param {'round'|'square'|'diamond'} [shape='round']  its shape
 * @param {number|string} x  its centre across, in the host's units; with `as`, a CSS length too
 * @param {number|string} y  its centre down, the same way
 * @param {number} [size=10]  its width in screen pixels, corner to corner for a diamond
 * @param {number} [px=1]  one screen pixel in the host's units: 1 over the zoom
 * @param {boolean} [picked=false]  filled with the accent; with `fill`, an accent ring round it
 * @param {string} [fill]  a color of its own, as a gradient's point has; it stands in a white ring. Unset, white
 * @param {string} [edge]  the edge's color; unset, the accent, and white with `fill`. `none` draws no edge
 * @param {number} [hit=0]  screen pixels round it that answer the pointer too
 * @param {'button'|'div'} [as]  the element it is; unset, an SVG shape
 * @param {string} [label]  a name beside the SVG shape: 12 right of its centre and 10 over it, 11 high on the screen at
 *   any zoom, in the text colour of the place it is in. With `as`, put an `OverlayTag` beside it
 * @param {'right'|'left'} [labelSide]  the side the `label` stands on: `left` ends it 12 left of the centre, for a handle near a frame's right edge (Morfx's percents)
 */
const OverlayMark = forwardRef(function OverlayMark({ shape = 'round', x, y, size = 10, px = 1, picked = false, fill, edge, hit = 0, label, labelSide = 'right', as: Tag, className = '', style, ...rest }, ref) {
  const inside = fill ?? (picked ? ACCENT : WHITE)
  const line = edge ?? (fill ? WHITE : ACCENT)
  if (!Tag) {
    const r = (size / 2) * px
    const draw = { fill: inside, stroke: fill && picked ? ACCENT : line, strokeWidth: fill ? 2 : 1, vectorEffect: 'non-scaling-stroke' }
    const all = hit || label ? {} : { ref, className: className || undefined, style, ...rest }
    const mark = shape === 'square' ? <rect x={x - r} y={y - r} width={r * 2} height={r * 2} {...draw} {...all} />
      : shape === 'diamond' ? <polygon points={`${x},${y - r} ${x + r},${y} ${x},${y + r} ${x - r},${y}`} {...draw} {...all} />
      : <circle cx={x} cy={y} r={r} {...draw} {...all} />
    if (!hit && !label) return mark
    return (
      <g ref={ref} className={className || undefined} style={style} {...rest}>
        {hit > 0 && <circle cx={x} cy={y} r={r + hit * px} fill="transparent" />}
        {mark}
        {label && <text data-mark-label x={labelSide === 'left' ? x - 12 * px : x + 12 * px} y={y - 10 * px} textAnchor={labelSide === 'left' ? 'end' : undefined} fontSize={11 * px} fill="currentColor" style={{ fontFamily: 'var(--kol-font-family-sans)', pointerEvents: 'none', userSelect: 'none' }}>{label}</text>}
      </g>
    )
  }
  const side = size * px * (shape === 'diamond' ? Math.SQRT1_2 : 1)
  const ring = (wide, color) => `0 0 0 ${wide * px}px ${color}`
  const shadow = line === 'none' ? undefined
    : fill ? `${ring(2, line)}, ${picked ? ring(4, ACCENT) : ring(3, 'rgb(0 0 0 / 0.32)')}`
    : `inset ${ring(1, line)}`
  return (
    <Tag ref={ref} className={`kol-overlay-mark ${className}`.trim()} {...rest}
      style={{
        position: 'absolute', left: x, top: y, width: side, height: side, translate: '-50% -50%', padding: 0, border: 0,
        rotate: shape === 'diamond' ? '45deg' : undefined, borderRadius: shape === 'round' ? '50%' : 0,
        background: inside, boxShadow: shadow, '--kol-overlay-mark-hit': `${hit * px}px`, ...style,
      }} />
  )
})
export default OverlayMark

export const OVERLAY_CHIP = {
  display: 'flex', alignItems: 'center', height: 18, padding: '2px 8px', boxSizing: 'border-box', borderRadius: 4,
  fontFamily: 'var(--kol-font-family-sans)', fontSize: 10, lineHeight: '14px', fontWeight: 500, whiteSpace: 'nowrap',
  background: 'var(--kol-accent-primary)', color: 'var(--kol-accent-on-primary)',
}

/**
 * OverlayTag: A name in an accent chip beside a point on a canvas, upright and one size on the screen whatever turns or
 * scales the layer it is in. `x` and `y` are the point, in the layer; `gap` is how far right of it the chip starts.
 */
export function OverlayTag({ x, y, gap = 11, children, ...rest }) {
  const root = useRef(null)
  useLayoutEffect(() => {
    let turn = new DOMMatrix()
    for (let a = root.current.parentElement; a; a = a.parentElement) {
      const t = getComputedStyle(a).transform
      if (t && t !== 'none') turn = new DOMMatrix(t).multiply(turn)
    }
    const { a, b, c, d } = turn, by = a * d - b * c
    root.current.style.transform = by ? `matrix(${d / by}, ${-b / by}, ${-c / by}, ${a / by}, 0, 0)` : ''
  })
  return (
    <div ref={root} style={{ position: 'absolute', left: x, top: y, width: 0, height: 0, transformOrigin: '0 0', pointerEvents: 'none', zIndex: 102 }}>
      <span {...rest} style={{ ...OVERLAY_CHIP, position: 'absolute', left: gap, top: -9 }}>{children}</span>
    </div>
  )
}
