import { useEffect, useRef, useState } from 'react'
import Button from '../atoms/Button.jsx'
import ToggleGroup from '../molecules/ToggleGroup.jsx'
import OverlayMark from '../utilities/OverlayMark.jsx'
import { pathD, nearestSegmentT, splitSegment } from '../hooks/pathMath.js'
import { springAt, springBounce } from '../hooks/spring.js'

const RADII = { xs: [3.5, 2.5], sm: [4.5, 3], md: [5.5, 3.5] }
const HIT = 6
const MODES = [
  { value: 'none', icon: 'corner-independent', ariaLabel: 'No mirroring' },
  { value: 'angle', icon: 'bezier-node', ariaLabel: 'Mirror angle' },
  { value: 'mirror', icon: 'bezier', ariaLabel: 'Mirror angle and length' },
]

const clamp01 = (v) => Math.min(1, Math.max(0, v))
const opposite = (part) => (part === 'hl' ? 'hr' : 'hl')

/**
 * Bezier: Shape a curve by dragging its points. Shape a curve by dragging its points and their handles, with a reset and the three mirroring choices.
 *
 * Drag a point or a handle; a press on a point picks it, and the mirroring choice is that point's. Double click the box
 * to add a point on the curve; Alt and click a point to take it away; Alt and drag a handle to break its mirroring for
 * that drag. Points are 0 to 1 across and down; a handle is where it reaches from its point, in the same units.
 * Reset puts back the points it was first given.
 * With `variant="spring"` it draws a spring instead: one number, the bounce, shapes the whole curve, and its one handle
 * goes up for more and down for less.
 *
 * @param {'spring'} [variant]  a spring: `value` is its bounce from 0 to 1, and `onChange` gets the new bounce
 * @param {Array|number} value  the points, `[{ x, y, hl, hr, mode }]`; `hl` and `hr` are the in and out handles, unset for a corner; `mode` is `none`, `angle` or `mirror`, unset for `none`
 * @param {(points: Array) => void} onChange  called with the new points on every drag, add, removal, mirroring change and reset
 * @param {boolean} [closed=false]  the last point joins the first
 * @param {number} [aspect]  the box's width over its height; unset, it fills the height it is given
 * @param {'xs'|'sm'|'md'} [size='sm']  the size of the points and handles
 * @param {number} [minPoints=2]  the fewest points left after a removal
 * @param {boolean} [controls=true]  the row over the box: the mirroring choices and Reset; `false` leaves the box alone, for points without handles or a frame with its own controls
 * @param {string} [ariaLabel='Path editor']  its name for a screen reader
 * @param {string} [className]  on the box
 */
export default function Bezier({ variant, ...props }) {
  return variant === 'spring' ? <BezierSpring {...props} /> : <BezierPoints {...props} />
}

const BOX = 'relative w-full overflow-hidden touch-none select-none rounded-[var(--kol-radius-4)] bg-[var(--kol-tone-bg,var(--kol-surface-secondary))]'

function useBox(ref) {
  const [box, setBox] = useState({ w: 0, h: 0 })
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setBox({ w: e.contentRect.width, h: e.contentRect.height }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [ref])
  return box
}

const EDGE = 0.1
const REST = 0.5
const HOLD = 0.25

function BezierSpring({ value = 0, onChange, aspect, size = 'sm', controls = true, ariaLabel = 'Spring', className = '' }) {
  const ref = useRef(null)
  const from = useRef(null)
  const first = useRef(value)
  const box = useBox(ref)
  const [rA] = RADII[size] ?? RADII.sm
  const bounce = clamp01(Number(value) || 0)
  const x = (t) => (EDGE + t * (1 - EDGE * 2)) * box.w
  const rise = (1 - EDGE - REST) * box.h
  const y = (v) => (1 - EDGE) * box.h - v * rise
  const steps = Math.max(48, Math.round(box.w))
  const d = Array.from({ length: steps + 1 }, (_, i) => `${i ? 'L' : 'M'}${x(i / steps).toFixed(2)} ${y(springAt(i / steps, bounce)).toFixed(2)}`).join('')
  const held = springAt(HOLD, bounce)
  const onDown = (e) => {
    e.preventDefault()
    from.current = { y: e.clientY, held }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onMove = (e) => {
    if (!from.current) return
    onChange?.(Math.round(springBounce(from.current.held + (from.current.y - e.clientY) / rise) * 100) / 100)
  }
  const onUp = () => { from.current = null }
  return (
    <div className={`kol-bezier flex w-full min-w-0 flex-col gap-2 ${aspect ? '' : 'h-full'}`.trim()}>
      {controls && <div className="flex items-center justify-end">
        <Button variant="ghost" iconOnly="refresh" aria-label="Reset" onClick={() => onChange?.(first.current)} />
      </div>}
      <div ref={ref} role="group" aria-label={ariaLabel} className={`${BOX} ${aspect ? '' : 'min-h-0 flex-1'} ${className}`.trim()} style={aspect ? { aspectRatio: String(aspect) } : undefined}>
        {box.w > 0 && (
          <svg className="absolute inset-0 overflow-visible" width={box.w} height={box.h} viewBox={`0 0 ${box.w} ${box.h}`}>
            <line x1={x(0)} y1={y(1)} x2={x(1)} y2={y(1)} stroke="var(--kol-oq-24)" strokeWidth="1" />
            <path d={d} fill="none" stroke="var(--kol-oq-80)" strokeWidth="1.5" strokeLinejoin="round" />
            <OverlayMark shape="diamond" x={x(HOLD)} y={y(held)} size={rA * 2} hit={HIT} className="cursor-ns-resize" data-node="bounce"
              onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} />
          </svg>
        )}
      </div>
    </div>
  )
}

function BezierPoints({
  value = [],
  onChange,
  closed = false,
  aspect,
  size = 'sm',
  minPoints = 2,
  controls = true,
  ariaLabel = 'Path editor',
  className = '',
}) {
  const ref = useRef(null)
  const drag = useRef(null)
  const first = useRef(value)
  const box = useBox(ref)
  const [sel, setSel] = useState(null)
  const [rA, rH] = RADII[size] ?? RADII.sm

  const pad = rA + 2
  const w = Math.max(1, box.w - pad * 2), h = Math.max(1, box.h - pad * 2)
  const pts = Array.isArray(value) ? value : []
  const picked = sel != null && sel < pts.length ? sel : null
  const abs = pts.map((p) => ({
    x: pad + p.x * w, y: pad + p.y * h,
    in: p.hl ? { x: pad + (p.x + p.hl.x) * w, y: pad + (p.y + p.hl.y) * h } : null,
    out: p.hr ? { x: pad + (p.x + p.hr.x) * w, y: pad + (p.y + p.hr.y) * h } : null,
  }))
  const fromAbs = (n) => {
    const p = { x: clamp01((n.x - pad) / w), y: clamp01((n.y - pad) / h) }
    if (n.in) p.hl = { x: (n.in.x - pad) / w - p.x, y: (n.in.y - pad) / h - p.y }
    if (n.out) p.hr = { x: (n.out.x - pad) / w - p.x, y: (n.out.y - pad) / h - p.y }
    return p
  }

  const follow = (p, part, d, mode) => {
    const o = p[opposite(part)]
    if (mode === 'mirror') return { x: -d.x, y: -d.y }
    const len = Math.hypot(d.x * w, d.y * h) || 1
    const keep = o ? Math.hypot(o.x * w, o.y * h) : len
    return { x: (-d.x * w / len) * keep / w, y: (-d.y * h / len) * keep / h }
  }
  const moveHandle = (p, part, d, mode) => (mode === 'angle' || mode === 'mirror'
    ? { ...p, [part]: d, [opposite(part)]: follow(p, part, d, mode) }
    : { ...p, [part]: d })

  const setMode = (mode) => {
    if (picked == null || !mode) return
    onChange?.(pts.map((p, k) => {
      if (k !== picked) return p
      if (mode === 'none' || (!p.hl && !p.hr)) return { ...p, mode }
      return p.hr ? moveHandle({ ...p, mode }, 'hr', p.hr, mode) : moveHandle({ ...p, mode }, 'hl', p.hl, mode)
    }))
  }

  const local = (e) => {
    const r = ref.current.getBoundingClientRect()
    return { x: (e.clientX - r.left - pad) / w, y: (e.clientY - r.top - pad) / h }
  }

  const onDown = (i, part) => (e) => {
    e.stopPropagation()
    if (part === 'anchor' && e.altKey) {
      if (pts.length > minPoints) { onChange?.(pts.filter((_, k) => k !== i)); setSel(null) }
      return
    }
    e.preventDefault()
    setSel(i)
    drag.current = { i, part, free: e.altKey }
    try { ref.current.setPointerCapture(e.pointerId) } catch {   }
  }

  const onMove = (e) => {
    const d = drag.current
    if (!d) return
    const { x, y } = local(e)
    onChange?.(pts.map((p, k) => {
      if (k !== d.i) return p
      if (d.part === 'anchor') return { ...p, x: clamp01(x), y: clamp01(y) }
      return moveHandle(p, d.part, { x: x - p.x, y: y - p.y }, d.free ? 'none' : p.mode ?? 'none')
    }))
  }

  const onUp = (e) => {
    drag.current = null
    try { ref.current.releasePointerCapture(e.pointerId) } catch {   }
  }

  const onDoubleClick = (e) => {
    if (e.target.closest('[data-node]')) return
    const { x, y } = local(e)
    const px = pad + x * w, py = pad + y * h
    if (abs.length < 2) {
      onChange?.([...pts, { x: clamp01(x), y: clamp01(y) }])
      return
    }
    const segs = abs.length - 1 + (closed ? 1 : 0)
    let best = { i: 0, t: 0.5, dist: Infinity }
    for (let i = 0; i < segs; i++) {
      const hit = nearestSegmentT(abs[i], abs[(i + 1) % abs.length], px, py)
      if (hit.dist < best.dist) best = { i, ...hit }
    }
    const j = (best.i + 1) % abs.length
    const sp = splitSegment(abs[best.i], abs[j], best.t)
    const next = pts.slice()
    next[best.i] = { ...pts[best.i], ...fromAbs(sp.a) }
    next[j] = { ...pts[j], ...fromAbs(sp.b) }
    next.splice(best.i + 1, 0, fromAbs(sp.mid))
    onChange?.(next)
  }

  return (
    <div className={`kol-bezier flex w-full min-w-0 flex-col gap-2 ${aspect ? '' : 'h-full'}`.trim()}>
      {controls && <div className="flex items-center justify-between gap-2">
        <ToggleGroup ariaLabel="Mirroring" disabled={picked == null} value={picked == null ? null : pts[picked].mode ?? 'none'} onChange={setMode} options={MODES} />
        <Button variant="ghost" iconOnly="refresh" aria-label="Reset" onClick={() => { setSel(null); onChange?.(first.current) }} />
      </div>}
      <div
        ref={ref}
        role="group"
        aria-label={ariaLabel}
        className={`${BOX} ${aspect ? '' : 'min-h-0 flex-1'} ${className}`.trim()}
        style={aspect ? { aspectRatio: String(aspect) } : undefined}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onDoubleClick={onDoubleClick}
      >
        {box.w > 0 && (
          <svg className="absolute inset-0 overflow-visible" width={box.w} height={box.h} viewBox={`0 0 ${box.w} ${box.h}`}>
            <path d={pathD(abs, closed)} fill="none" stroke="var(--kol-oq-80)" strokeWidth="1.5" />
            {abs.map((n, i) => (
              <g key={i} data-node="">
                {['in', 'out'].map((side) => n[side] && (
                  <g key={side}>
                    <line x1={n.x} y1={n.y} x2={n[side].x} y2={n[side].y} stroke="var(--kol-oq-24)" strokeWidth="1" />
                    <OverlayMark shape="diamond" x={n[side].x} y={n[side].y} size={rH * 2} hit={HIT} className="cursor-grab"
                      onPointerDown={onDown(i, side === 'in' ? 'hl' : 'hr')} />
                  </g>
                ))}
                <OverlayMark shape={n.in || n.out ? 'round' : 'square'} x={n.x} y={n.y} size={rA * 2} picked={i === picked} hit={HIT} className="cursor-grab" onPointerDown={onDown(i, 'anchor')} />
              </g>
            ))}
          </svg>
        )}
      </div>
    </div>
  )
}
