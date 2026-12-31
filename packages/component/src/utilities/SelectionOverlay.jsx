import { useContext, useLayoutEffect, useRef } from 'react'
import { CanvasZoomContext } from '../hooks/canvasZoom.js'
import { Tooltip } from '../utilities/Popover.jsx'
import OverlayMark, { OVERLAY_CHIP as CHIP } from './OverlayMark.jsx'

/* taxonomy-ok: presentational transform-chrome overlay. It nests no KOL
 * component (pure inline-styled squares + label), so by the letter of the
 * molecule test it reads as an atom, but the lobby spec places it as a
 * molecule: a reusable compound bounding-box/handles primitive that pairs with
 * the Canvas scale layer, not a base atom. Kept here per that spec. */

/**
 * SelectionOverlay: pure transform chrome for a selected box.
 *
 * Renders a dashed outline, 8 named resize handles, a rotate handle and a
 * `W × H` dimension label, all positioned in the **same 1080-virtual
 * coordinate space** the target lives in (pairs with Canvas's scale layer:
 * place it as a sibling of the box inside the same scale layer). Each handle
 * carries a `data-handle="NW|N|NE|E|SE|S|SW|W|ROT"` attribute so a parent's
 * pointer router can start the right drag mode. No interaction logic of its
 * own: the drag math lives in the consumer, which reads
 * `e.target.dataset.handle`.
 *
 * Ported from kol-fxr's editor with the `layer` model reduced to a flat `box`
 * (per lobby spec): renders nothing when there's no positional box.
 *
 * ZOOM COMPENSATION IS THE POINT (restored 2026-09-03,
 * `editor-set-is-behind-its-source`). The chrome renders in virtual px INSIDE
 * the canvas's zoomed transform, so every screen-constant dimension: handle
 * size, outline width, the rotate handle's offset, the label: divides by the
 * live zoom from `CanvasZoomContext`. The first port hardcoded `1px` / `10px`
 * / `marginTop: 6`, so at 3× the handles drew 30px and the label ballooned;
 * kol-fxr measured it and reverted the adoption. Outside a `PanZoomViewport`
 * the context is 1 and every division is a no-op, so a static canvas is
 * unaffected.
 *
 * The label also counter-SCALES rather than just re-sizing: `scale(1/zoom)`
 * keeps its padding, radius and letter-spacing screen-constant too, which a
 * font-size alone does not.
 *
 * THE LABEL DOES NOT ROTATE (SelectionOverlayLabelUpright, kol-fxr 2026-10-13,
 * user: *"the size here glued to the side is so small it can't be read"*). It
 * sits outside the rotated chrome, upright and centred under the rotated box's
 * BOUNDS, so at −90° it reads below the box instead of standing
 * on end against its side. 12px.
 *
 * @param {{x:number,y:number,w:number,h:number,rotation?:number}} box  virtual-coord position + size; null/x==null → renders nothing. `rotation` in degrees turns the chrome with the box about its centre
 * @param {boolean}  showHandles  render the 8 resize handles (default true)
 * @param {boolean}  showRotate   render the rotate handle (default: follows `showHandles`), independent because a path hides the resize handles, node-edit owning their geometry, and still rotates
 * @param {boolean}  showLabel    render the `W × H` dimension label (default true)
 * @param {number}   handleSize   handle square size in virtual px BEFORE zoom compensation (default 10)
 * @param {string}   accentColor  outline + handle + label color (default var(--kol-accent-primary)); a `snap` line's default is the canvas guide's colour, else magenta
 * @param {Function} labelFormatter (box) => string: dimension readout (default `${round(w)} × ${round(h)}`)
 * @param {string}   rotateTitle  tooltip on the rotate handle (default 'Rotate')
 * @param {'corners'|'area'|'distance'|'snap'} variant  the corner build (see CORNERS below); `area`, the box of a drag to select;
 *                                `distance`, lines from `box` to `to` with their length on a chip; `snap`, lines across the whole layer
 *                                at `box.x` and `box.y`, either left out; unset, the default build.
 * @param {boolean}  dashed       `area` only: a dashed edge and a stronger tint, for a box that will be made and not one that picks (default false)
 * @param {{x:number,y:number,w:number,h:number}} to  `distance` only: the other box. Apart on an axis, the one gap; overlapping, both edges
 * @param {'down'|'up'} diagonal  the corner build only: a dashed accent line across the box, `down` from its top left to its bottom right and `up` from its bottom left to its top right, shown while Shift keeps a shape being drawn square (his word 2026-12-31: "does this not just go into the selector"; fxr drew it itself before)
 * @param {number}   scale        screen px per virtual px (default: the zoom); a host whose stage is also fitted passes
 *                                fit × zoom so 1 screen px stays 1
 * @param {number|number[]} radius  the corner build only: the box's corner radius in virtual px, one number or four in
 *                                the order NW, NE, SE, SW; set, the four radius handles are drawn (see RADIUS); unset, none
 * @param {'NW'|'NE'|'SE'|'SW'|'all'} radiusActive  the corner build only: the corner whose radius is being dragged, or
 *                                `'all'`; set, the `Radius 10` chip and the rounded outline are drawn; unset, neither
 *
 * CORNERS (`variant="corners"`, was `variant="kolbox"`, plan-2026-11-19-kolbox-whats-left R2, his Figma reference "this is
 * how shape looks like in figma"; its plain name since plan-2026-11-29-one-set-fold W3, decided for his review): one solid 1 screen px accent line, four white 6 squares with a 1px accent edge at the corners only
 * (SelectionBox 28:9356's handle size), no name, and the size on an accent chip centred 8 px under the box (the design's
 * label: medium 10 / 14, 8 by 2 in, radius 4, the accent's own ink). The sides and the rotate are NOT drawn but still
 * answer the pointer: an 8 px band on each side (`data-handle` N, E, S, W, the resize cursors) and a 16 px zone just
 * outside each corner (`data-handle="ROT"`, the host's `--kol-cursor-rotate`). `showHandles` false draws the line
 * alone (hover, a multi-selection's member).
 *
 * PIXEL SNAP (the corner build, 2026-12-31, his Figma comparison: "do the shape containers corner boxes in editor snap
 * to pixel? I see them changing ratio on zoom?"). The chrome used to be sized in virtual px inside the zoomed layer
 * (`6 / scale` squares at a fraction of the box), so on screen its edges fell between device pixels and each square
 * drew a different size. Now the chrome's root is counter-scaled (`scale(1 / scale)`) and laid out in SCREEN px: the
 * line is 1 px, a square 6 px, and the root's width and height are the box's size on screen. A layout effect measures
 * the root's screen rect and corrects its offset and size by the sub-pixel remainder, so with no rotation the line and
 * every square land on whole device pixels at any zoom and pan. It runs after every render (before paint, so a dragged
 * box has no frame of lag) and again when an ancestor's `style` or `class` changes or an ancestor resizes (a pan that
 * does not re-render this part; a mutation observer answers before paint too). The size snaps on its own, apart from
 * the offset, so a pan never changes it. Where the box is already on whole pixels the correction is 0 and nothing is
 * written. A rotated box, its own `rotation` or a turned ancestor, is not snapped. The size chip is not snapped.
 *
 * RADIUS (the corner build, 2026-12-31, his Figma reference: "it also gives you corner control on screen, and if you
 * hold alt you get individual control"). With `radius` set and `showHandles` on, four round handles stand inside the
 * corners: a 10 screen px white disc with a 1 px accent edge (OverlayShapeHandles' dot), its centre in from the corner
 * along the diagonal by the corner's radius on screen, 12 px at the least (so it clears the square) and half the
 * shorter side at the most; hidden when the shorter side is under 34 screen px. Each carries
 * `data-handle="RAD-NW|RAD-NE|RAD-SE|RAD-SW"`. Chrome only: the host's pointer router starts the drag, works out the
 * radius (all four by default, one alone while Alt is held) and passes `radius` and `radiusActive` back. While
 * `radiusActive` is set the box's rounded outline is drawn over the line and a chip reads `Radius 10` (that corner's
 * value, rounded; NW's for `'all'`) 6 px right of the handle, upright on a rotated box, in the size chip's look.
 */
const HANDLE_DIRS = [
  { dir: 'NW', cursor: 'nwse-resize', x: 0,    y: 0    },
  { dir: 'N',  cursor: 'ns-resize',   x: 0.5,  y: 0    },
  { dir: 'NE', cursor: 'nesw-resize', x: 1,    y: 0    },
  { dir: 'E',  cursor: 'ew-resize',   x: 1,    y: 0.5  },
  { dir: 'SE', cursor: 'nwse-resize', x: 1,    y: 1    },
  { dir: 'S',  cursor: 'ns-resize',   x: 0.5,  y: 1    },
  { dir: 'SW', cursor: 'nesw-resize', x: 0,    y: 1    },
  { dir: 'W',  cursor: 'ew-resize',   x: 0,    y: 0.5  },
]

const ROTATE_OFFSET = 22

const spans = (a0, a1, b0, b1) => (b0 >= a1 ? [[a1, b0]] : b1 <= a0 ? [[b1, a0]] : [[Math.min(a0, b0), Math.max(a0, b0)], [Math.min(a1, b1), Math.max(a1, b1)]])
  .filter(([from, end]) => end - from > 0.5)
const across = (a0, a1, b0, b1) => {
  const from = Math.max(a0, b0), end = Math.min(a1, b1)
  return end > from ? (from + end) / 2 : (a0 + a1) / 2
}

function SelectionDistance({ a, b, px, color }) {
  const y = across(a.y, a.y + a.h, b.y, b.y + b.h), x = across(a.x, a.x + a.w, b.x, b.x + b.w)
  const lines = [
    ...spans(a.x, a.x + a.w, b.x, b.x + b.w).map(([from, end]) => ({ n: end - from, left: from, top: y - px / 2, width: end - from, height: px })),
    ...spans(a.y, a.y + a.h, b.y, b.y + b.h).map(([from, end]) => ({ n: end - from, left: x - px / 2, top: from, width: px, height: end - from })),
  ]
  return lines.map(({ n, ...line }, i) => (
    <div key={i} data-selection="distance" className="pointer-events-none absolute flex items-center justify-center" style={{ ...line, background: color, zIndex: 100 }}>
      <span className="shrink-0" style={{ ...CHIP, background: color, transform: `scale(${px})` }}>{Math.round(n)}</span>
    </div>
  ))
}

function SelectionSnap({ x, y, px, color }) {
  const line = { background: color, zIndex: 100 }
  return (
    <>
      {x != null && <div data-selection="snap" className="pointer-events-none absolute top-0 h-full" style={{ ...line, left: x - px / 2, width: px }} />}
      {y != null && <div data-selection="snap" className="pointer-events-none absolute left-0 w-full" style={{ ...line, top: y - px / 2, height: px }} />}
    </>
  )
}

export default function SelectionOverlay({
  box,
  to,
  showHandles = true,
  showRotate,
  showLabel = true,
  handleSize = 10,
  accentColor: color,
  labelFormatter = (b) => `${Math.round(b.w)} × ${Math.round(b.h)}`,
  rotateTitle = 'Rotate',
  variant,
  dashed = false,
  scale,
  radius,
  radiusActive,
  diagonal,
}) {
  const zoom = useContext(CanvasZoomContext)
  const accentColor = color ?? 'var(--kol-accent-primary)'
  const px = 1 / (scale || zoom || 1)

  if (variant === 'snap') return box ? <SelectionSnap x={box.x} y={box.y} px={px} color={color ?? 'var(--kol-canvas-guide, var(--kol-palette-magenta))'} /> : null
  if (!box || box.x == null) return null
  if (variant === 'distance') return to ? <SelectionDistance a={box} b={to} px={px} color={accentColor} /> : null
  if (variant === 'area') {
    return <div data-selection="area" className="pointer-events-none absolute" style={{ left: box.x, top: box.y, width: box.w, height: box.h, outline: `${px}px ${dashed ? 'dashed' : 'solid'} ${accentColor}`, background: `color-mix(in srgb, ${accentColor} ${dashed ? 12 : 8}%, transparent)`, zIndex: 100 }} />
  }
  if (variant === 'corners') return <SelectionCorners box={box} s={scale || zoom || 1} showHandles={showHandles} showRotate={showRotate} showLabel={showLabel} labelFormatter={labelFormatter} radius={radius} radiusActive={radiusActive} diagonal={diagonal} />

  const { x, y, w, h } = box
  const size = handleSize / zoom
  const hairline = 1 / zoom
  const rotate = showRotate ?? showHandles
  const rot = typeof box.rotation === 'number' ? box.rotation : 0
  const rad = (rot * Math.PI) / 180
  const halfBoundsH = (Math.abs(w * Math.sin(rad)) + Math.abs(h * Math.cos(rad))) / 2
  const labelText = showLabel ? labelFormatter(box) : ''
  const handleDy = -(h / 2) - ROTATE_OFFSET / zoom + size / 2
  const handleX = -handleDy * Math.sin(rad)
  const handleY = handleDy * Math.cos(rad)
  const labelHalfW = (labelText.length * 7.5 + 12) / 2 / zoom
  const clearsHandle = rotate && handleY > 0 && Math.abs(handleX) < labelHalfW + size / 2
  const labelBelow = Math.max(halfBoundsH, clearsHandle ? handleY + size / 2 : 0)

  return (
    <>
    <div
      style={{
        position: 'absolute',
        left: x, top: y,
        width: w, height: h,
        transform: rot ? `rotate(${rot}deg)` : undefined,
        pointerEvents: 'none',
        zIndex: 100,
      }}
    >
      <div
        style={{
          position: 'absolute', inset: 0,
          outline: `${hairline}px dashed ${accentColor}`,
          outlineOffset: 0,
        }}
      />
      {rotate && (
        <Tooltip label={rotateTitle} asChild>
        <OverlayMark
          as="div" x="50%" y={size / 2 - ROTATE_OFFSET / zoom} size={handleSize} px={hairline} edge={accentColor}
          data-handle="ROT"
          style={{ cursor: 'grab', pointerEvents: 'auto' }}
        />
        </Tooltip>
      )}
      {showHandles && HANDLE_DIRS.map(({ dir, cursor, x: hx, y: hy }) => (
        <OverlayMark
          key={dir} as="div" shape="square" x={`${hx * 100}%`} y={`${hy * 100}%`} size={handleSize} px={hairline} edge={accentColor}
          data-handle={dir}
          style={{ cursor, pointerEvents: 'auto' }}
        />
      ))}
    </div>
      {showLabel && (
        <span
          style={{
            position: 'absolute',
            left: x + w / 2,
            top: y + h / 2 + labelBelow + 6 / zoom,
            transform: `translateX(-50%) scale(${1 / zoom})`,
            transformOrigin: 'top center',
            fontFamily: 'var(--kol-type-text-font, var(--kol-font-family-mono))',
            fontSize: 12,
            letterSpacing: '0.04em',
            color: accentColor,
            background: 'rgba(0,0,0,0.6)',
            padding: '2px 6px',
            borderRadius: 2,
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
            zIndex: 100,
          }}
        >
          {labelText}
        </span>
      )}
    </>
  )
}

const CORNERS = [
  { dir: 'NW', cursor: 'nwse-resize', x: 0, y: 0 },
  { dir: 'NE', cursor: 'nesw-resize', x: 1, y: 0 },
  { dir: 'SE', cursor: 'nwse-resize', x: 1, y: 1 },
  { dir: 'SW', cursor: 'nesw-resize', x: 0, y: 1 },
]
const RADIUS_DOT = 10
const RADIUS_MIN = 12
function SelectionCorners({ box, s, showHandles = true, showRotate, showLabel = true, labelFormatter, radius, radiusActive, diagonal }) {
  const { x, y, w, h } = box
  const px = 1 / s
  const W = w * s, H = h * s
  const hs = 6, band = 8, rz = 16
  const rotate = showRotate ?? showHandles
  const rot = typeof box.rotation === 'number' ? box.rotation : 0
  const rad = (rot * Math.PI) / 180
  const halfBoundsH = (Math.abs(w * Math.sin(rad)) + Math.abs(h * Math.cos(rad))) / 2
  const accent = 'var(--kol-accent-primary)'
  const zone = { position: 'absolute', pointerEvents: 'auto' }

  const rootRef = useRef(null)
  const originRef = useRef(null)
  const fitRef = useRef(null)
  const place = (tx, ty, pw, ph) => rot
    ? `translate(${x + w / 2}px, ${y + h / 2}px) rotate(${rot}deg) scale(${px}) translate(${-pw / 2}px, ${-ph / 2}px)`
    : `translate(${tx}px, ${ty}px) scale(${px})`

  useLayoutEffect(() => {
    const el = rootRef.current
    if (!el) return
    let at = null
    const write = (n) => {
      at = n
      el.style.transform = place(n.tx, n.ty, n.W, n.H)
      el.style.width = `${n.W}px`
      el.style.height = `${n.H}px`
    }
    const natural = { tx: x, ty: y, W, H }
    const same = (a, b) => Math.abs(a.tx - b.tx) < 1e-6 && Math.abs(a.ty - b.ty) < 1e-6 && Math.abs(a.W - b.W) < 1e-6 && Math.abs(a.H - b.H) < 1e-6
    write(natural)
    const fit = () => {
      if (rot) return
      const r = el.getBoundingClientRect()
      const o = originRef.current.getBoundingClientRect()
      const sx = at.W >= 1 ? (r.width * s) / at.W : s
      const sy = at.H >= 1 ? (r.height * s) / at.H : s
      if (!(sx > 0) || !(sy > 0) || Math.abs(o.left - r.left) > 0.01 || Math.abs(o.top - r.top) > 0.01) {
        if (!same(at, natural)) write(natural)
        return
      }
      const dpr = window.devicePixelRatio || 1
      const q = (v) => Math.round(v * dpr) / dpr
      const left = r.left + sx * (x - at.tx)
      const top = r.top + sy * (y - at.ty)
      const next = {
        tx: x + (q(left) - left) / sx,
        ty: y + (q(top) - top) / sy,
        W: (w > 0 ? Math.max(q(w * sx), 1 / dpr) : 0) * (s / sx),
        H: (h > 0 ? Math.max(q(h * sy), 1 / dpr) : 0) * (s / sy),
      }
      if (!same(at, next)) write(next)
    }
    fitRef.current = fit
    fit()
  })

  useLayoutEffect(() => {
    const el = rootRef.current
    if (!el) return
    const run = () => fitRef.current?.()
    const mo = new MutationObserver(run)
    const ro = new ResizeObserver(run)
    for (let a = el.parentElement; a; a = a.parentElement) {
      mo.observe(a, { attributes: true, attributeFilter: ['style', 'class'] })
      ro.observe(a)
    }
    window.addEventListener('resize', run)
    return () => { mo.disconnect(); ro.disconnect(); window.removeEventListener('resize', run) }
  }, [])

  const radii = radius == null ? null : (Array.isArray(radius) ? radius : [radius, radius, radius, radius]).map((r) => Math.max(0, Number(r) || 0))
  const side = Math.min(W, H)
  const inset = (i) => Math.round(Math.min(Math.max(radii[i] * s, RADIUS_MIN), side / 2))
  const active = !radii || radiusActive == null ? -1 : radiusActive === 'all' ? 0 : CORNERS.findIndex((c) => c.dir === radiusActive)
  const showRadius = radii && showHandles && side >= 2 * RADIUS_MIN + RADIUS_DOT

  return (
    <>
      <div ref={rootRef} data-selection="corners" style={{ position: 'absolute', left: 0, top: 0, width: W, height: H, transformOrigin: '0 0', transform: place(x, y, W, H), pointerEvents: 'none', zIndex: 100 }}>
        <i ref={originRef} aria-hidden style={{ position: 'absolute', left: 0, top: 0, width: 0, height: 0 }} />
        <div data-selection-line style={{ position: 'absolute', inset: 0, boxShadow: `0 0 0 1px ${accent}` }} />
        {diagonal && (
          <svg data-selection-diagonal={diagonal} aria-hidden width={W} height={H} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
            <line x1={0} y1={diagonal === 'up' ? H : 0} x2={W} y2={diagonal === 'up' ? 0 : H} stroke={accent} strokeWidth={1} strokeDasharray="4 3" />
          </svg>
        )}
        {active >= 0 && (
          <div data-selection-radius-line style={{ position: 'absolute', inset: 0, borderRadius: radii.map((r) => `${Math.min(r * s, side / 2)}px`).join(' '), boxShadow: `0 0 0 1px ${accent}` }} />
        )}
        {rotate && CORNERS.map(({ dir, x: cx, y: cy }) => (
          <div key={`r${dir}`} data-handle="ROT" style={{ ...zone, left: cx ? '100%' : -rz, top: cy ? '100%' : -rz, width: rz, height: rz, cursor: 'var(--kol-cursor-rotate, grab)' }} />
        ))}
        {showHandles && (
          <>
            <div data-handle="N" style={{ ...zone, left: hs, right: hs, top: -band / 2, height: band, cursor: 'ns-resize' }} />
            <div data-handle="S" style={{ ...zone, left: hs, right: hs, bottom: -band / 2, height: band, cursor: 'ns-resize' }} />
            <div data-handle="W" style={{ ...zone, top: hs, bottom: hs, left: -band / 2, width: band, cursor: 'ew-resize' }} />
            <div data-handle="E" style={{ ...zone, top: hs, bottom: hs, right: -band / 2, width: band, cursor: 'ew-resize' }} />
            {CORNERS.map(({ dir, cursor, x: cx, y: cy }) => (
              <OverlayMark
                key={dir} as="div" shape="square" x={`${cx * 100}%`} y={`${cy * 100}%`} size={hs}
                data-handle={dir}
                data-selection-handle
                style={{ cursor, pointerEvents: 'auto' }}
              />
            ))}
          </>
        )}
        {showRadius && CORNERS.map(({ dir, x: cx, y: cy }, i) => (
          <OverlayMark
            key={`rad${dir}`} as="div" size={RADIUS_DOT}
            x={cx ? `calc(100% - ${inset(i)}px)` : inset(i)} y={cy ? `calc(100% - ${inset(i)}px)` : inset(i)}
            data-handle={`RAD-${dir}`}
            data-selection-radius-handle
            style={{ cursor: 'default', pointerEvents: 'auto' }}
          />
        ))}
        {active >= 0 && (
          <div
            style={{
              position: 'absolute', width: 0, height: 0, transform: rot ? `rotate(${-rot}deg)` : undefined,
              left: CORNERS[active].x ? `calc(100% - ${inset(active)}px)` : inset(active),
              top: CORNERS[active].y ? `calc(100% - ${inset(active)}px)` : inset(active),
            }}
          >
            <span data-selection-radius style={{ ...CHIP, position: 'absolute', left: RADIUS_DOT / 2 + 6, top: -9 }}>
              {`Radius ${Math.round(radii[active])}`}
            </span>
          </div>
        )}
      </div>
      {showLabel && (
        <div style={{ position: 'absolute', left: x + w / 2, top: y + h / 2 + halfBoundsH + 8 * px, width: 0, height: 0, zIndex: 100, pointerEvents: 'none' }}>
          <span data-selection-size style={{ ...CHIP, position: 'absolute', left: 0, top: 0, transform: `translateX(-50%) scale(${px})`, transformOrigin: 'top center' }}>
            {labelFormatter(box)}
          </span>
        </div>
      )}
    </>
  )
}
