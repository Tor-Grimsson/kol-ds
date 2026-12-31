import { useContext, useLayoutEffect, useRef, useState } from 'react'
import { CanvasZoomContext } from '../hooks/canvasZoom.js'
import { gradientAt, gradientMove, gradientPoints, stopFill } from '../hooks/gradient.js'
import { freeformFromStops } from '../hooks/freeform.js'
import OverlayMark, { OverlayTag } from '../utilities/OverlayMark.jsx'
import { GradientPoints } from './PickerFill.jsx'

/* taxonomy-ok: organism, a line, its handles and the stop flags laid over the host's object, or the points of a mesh or a freeform gradient with PickerFill's window */

const FLAG = 18
const clamp = (v) => Math.min(1, Math.max(0, v))
const r4 = (v) => Math.round(v * 1e4) / 1e4
const percent = (v) => `${+(v * 100).toFixed(2)}%`
const place = ([x, y]) => `${percent(x)} ${percent(y)}`
const ARROWS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }

/**
 * ObjectControlGradient: The handles of a gradient. Over the object it fills: where it starts, ends and how wide it is, with a flag for each stop.
 *
 * Put it in the object's own `relative` box, over a canvas drawn with `drawGradient`. Drag a handle to move the gradient,
 * drag a flag to move its stop, press the line to add one. Arrow keys move what is focused, Delete removes a stop.
 * A held or hovered handle shows its name and its value beside it.
 * A `ring` is a centre, a circle round it and one handle on the circle for the radius and the angle. A `point` is a centre
 * alone. Both are for a fill that has no stops: a noise, a moire.
 * A `mesh` or a `freeform` gradient is its points instead, as PickerFill shows them, and draws itself under them.
 * It holds no state: the host keeps the points and the stops.
 *
 * @param {'linear'|'radial'|'angular'|'diamond'|'ring'|'point'|'mesh'|'freeform'} [kind='linear'] the gradient's type, or the handles alone
 * @param {Object}   [points]        `{ start, end, side }`, each `[x, y]` from 0 to 1 across the object; unset, the type's own
 * @param {Function} [onPoints]      `(points) => void`, while a handle moves
 * @param {Object[]} [stops]         `{ pos, color, opacity }` each, `pos` and `opacity` from 0 to 1
 * @param {number}   [selected]      the selected stop's index
 * @param {Function} [onSelect]      `(i) => void`, a stop focused or pressed
 * @param {Function} [onMove]        `(stops) => void`, while a stop moves
 * @param {Function} [onAdd]         `(pos, color, opacity) => void`, a press on the line
 * @param {Function} [onRemove]      `(i) => void`, Delete on a stop
 * @param {number}   [min=2]         stops that always stay
 * @param {Function} [onCommit]      `() => void`, a drag or a run of keys ended
 * @param {Object[]} [mesh]          with `mesh`: its points, from `meshFromStops`; unset, made from `stops`
 * @param {Function} [onMesh]        with `mesh`: `(points) => void`
 * @param {Object}   [freeform]      with `freeform`: `{ points, lines }`, from `freeformFromStops`; unset, made from `stops`
 * @param {Function} [onFreeform]    with `freeform`: `(freeform) => void`
 * @param {{x:number,y:number,radius:number,angle:number}} [ring]  with `ring`: `x` and `y` from 0 to 1 across the object, `radius` a part of
 *                                   its shorter side, `angle` in degrees from the right, clockwise, over -180 to 180; unset, the middle, 0.5 and 0
 * @param {Function} [onRing]        with `ring`: `(ring) => void`, while a handle moves
 * @param {{x:number,y:number}} [point]  with `point`: its place from 0 to 1 across the object; unset, the middle
 * @param {Function} [onPoint]       with `point`: `(point) => void`, while it moves
 * @param {number}   [scale]         screen pixels to one of the object's; the handles and lines keep their size on screen. Unset, the canvas's zoom
 * @param {string}   [className]     extra classes
 */
export default function ObjectControlGradient({ kind = 'linear', mesh, onMesh, freeform, onFreeform, ...props }) {
  if (kind === 'mesh' || kind === 'freeform') {
    const stops = props.stops?.length ? props.stops : undefined
    return <GradientPoints gradient={{ kind, stops, mesh, onMesh, freeform: kind === 'freeform' ? freeform ?? freeformFromStops((pos) => gradientAt(stops ?? [{ pos: 0, color: '#FFFFFF' }, { pos: 1, color: '#000000' }], pos)) : undefined, onFreeform }} />
  }
  if (kind === 'ring' || kind === 'point') return <Origin kind={kind} {...props} />
  return <Handles kind={kind} {...props} />
}

function useBox(scale) {
  const box = useRef(null)
  const zoom = useContext(CanvasZoomContext)
  const [size, setSize] = useState(null)
  useLayoutEffect(() => {
    const el = box.current
    const read = () => setSize([el.offsetWidth || 1, el.offsetHeight || 1])
    read()
    const watch = new ResizeObserver(read)
    watch.observe(el)
    return () => watch.disconnect()
  }, [])
  const at = (e) => { const r = box.current.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height] }
  return { box, size, at, px: 1 / (scale || zoom || 1) }
}

const grab = (move, onCommit) => ({
  onPointerDown: (e) => { if (e.button === 0) e.currentTarget.setPointerCapture(e.pointerId) },
  onPointerMove: (e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) move(e) },
  onPointerUp: () => onCommit?.(),
  onKeyUp: (e) => { if (ARROWS[e.key]) onCommit?.() },
})

function useTagged() {
  const [tagged, setTagged] = useState(false)
  return [tagged, { onPointerEnter: () => setTagged(true), onPointerLeave: () => setTagged(false), onBlur: () => setTagged(false) }, () => setTagged(true)]
}

function Handle({ id, name, tag, spot, at, px, onMove, onCommit }) {
  const [tagged, watch, show] = useTagged()
  const x = `${spot[0] * 100}%`, y = `${spot[1] * 100}%`
  return (
    <>
      <OverlayMark as="button" type="button" aria-label={name} data-gradient-handle={id} x={x} y={y} px={px} hit={6} className="pointer-events-auto touch-none"
        {...grab((e) => onMove(at(e)), onCommit)} {...watch}
        onKeyDown={(e) => {
          const d = ARROWS[e.key]
          if (!d) return
          e.preventDefault()
          show()
          const step = e.shiftKey ? 0.1 : 0.01
          onMove([spot[0] + d[0] * step, spot[1] + d[1] * step])
        }} />
      {tagged && <OverlayTag x={x} y={y}>{tag}</OverlayTag>}
    </>
  )
}

function Flag({ name, stop, here, turn, px, fill, selected, onSelect, onMove, onCommit, onStep, onRemove }) {
  const [tagged, watch, show] = useTagged()
  return (
    <>
      <span role="slider" tabIndex={0} aria-label={name} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(stop.pos * 100)}
        data-selected={selected || undefined} className="kol-control-gradient-flag absolute touch-none"
        style={{ left: here[0], top: here[1], transform: `translate(-50%, -50%) rotate(${turn}rad) translateX(${FLAG * px}px) scale(${px})`, '--kol-gradient-flag': fill }}
        {...grab(onMove, onCommit)} {...watch}
        onFocus={onSelect}
        onKeyDown={(e) => {
          const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
          if (d) { e.preventDefault(); show(); onStep(d * (e.shiftKey ? 10 : 1)) }
          else if ((e.key === 'Delete' || e.key === 'Backspace') && onRemove) { e.preventDefault(); onRemove() }
        }} />
      {tagged && <OverlayTag x={here[0] + Math.cos(turn) * FLAG * px} y={here[1] + Math.sin(turn) * FLAG * px} gap={FLAG}>{`${name} ${percent(stop.pos)}`}</OverlayTag>}
    </>
  )
}

function Origin({ kind, ring: givenRing, onRing, point: givenPoint, onPoint, onCommit, scale, className = '' }) {
  const { box, size, at, px } = useBox(scale)
  const isRing = kind === 'ring'
  const ring = { x: 0.5, y: 0.5, radius: 0.5, angle: 0, ...givenRing }
  const { x, y } = isRing ? ring : { x: 0.5, y: 0.5, ...givenPoint }
  const [w, h] = size ?? [1, 1]
  const short = Math.min(w, h), long = ring.radius * short, turn = (ring.angle * Math.PI) / 180
  const end = [x * w + Math.cos(turn) * long, y * h + Math.sin(turn) * long]
  const moveCentre = (to) => {
    const next = { x: r4(to[0]), y: r4(to[1]) }
    if (isRing) onRing?.({ ...ring, ...next })
    else onPoint?.(next)
  }
  const moveEnd = (to) => {
    const dx = (to[0] - x) * w, dy = (to[1] - y) * h
    onRing?.({ ...ring, radius: Math.max(0.01, r4(Math.hypot(dx, dy) / short)), angle: Math.round((Math.atan2(dy, dx) * 18000) / Math.PI) / 100 })
  }
  return (
    <div ref={box} role="group" aria-label={isRing ? 'Ring' : 'Point'} className={`kol-control-gradient absolute inset-0 ${className}`.trim()} style={{ '--kol-control-gradient-px': px }}>
      {size && (
        <>
          {isRing && (
            <svg className="absolute inset-0 size-full overflow-visible" aria-hidden="true">
              <circle cx={x * w} cy={y * h} r={long} className="kol-control-gradient-line" />
              <line x1={x * w} y1={y * h} x2={end[0]} y2={end[1]} className="kol-control-gradient-line" />
            </svg>
          )}
          <Handle id="origin" name="Origin" tag={`Origin ${place([x, y])}`} spot={[x, y]} at={at} px={px} onMove={moveCentre} onCommit={onCommit} />
          {isRing && (
            <Handle id="ring" name="Radius and angle" tag={`Radius ${percent(ring.radius)}, Angle ${ring.angle}°`} spot={[end[0] / w, end[1] / h]} at={at} px={px} onMove={moveEnd} onCommit={onCommit} />
          )}
        </>
      )}
    </div>
  )
}

function Handles({ kind, points: given, onPoints, stops = [], selected, onSelect, onMove, onAdd, onRemove, min = 2, onCommit, scale, className = '' }) {
  const { box, size, at, px: one } = useBox(scale)
  const points = given ?? gradientPoints(kind)
  const round = kind === 'angular'
  const [w, h] = size ?? [1, 1]
  const px = ([x, y]) => [x * w, y * h]
  const start = px(points.start), end = px(points.end), side = px(points.side)
  const u = [end[0] - start[0], end[1] - start[1]], v = [side[0] - start[0], side[1] - start[1]]
  const long = Math.hypot(...u) || 1

  const spot = (pos) => {
    const t = pos * 2 * Math.PI
    const [a, b] = round ? [Math.cos(t), Math.sin(t)] : [pos, 0]
    return [start[0] + u[0] * a + v[0] * b, start[1] + u[1] * a + v[1] * b]
  }
  const turn = ([x, y]) => (round ? Math.atan2(y - start[1], x - start[0]) : Math.atan2(-u[0], u[1]))
  const posAt = (e) => {
    const [x, y] = px(at(e)), p = [x - start[0], y - start[1]]
    if (!round) return clamp((p[0] * u[0] + p[1] * u[1]) / (long * long))
    const wide = Math.hypot(...v) || 1
    const t = Math.atan2((p[0] * v[0] + p[1] * v[1]) / (wide * wide), (p[0] * u[0] + p[1] * u[1]) / (long * long)) / (2 * Math.PI)
    return t < 0 ? t + 1 : t
  }
  const moveStop = (i, pos) => {
    const was = stops[i].pos
    const next = round && Math.abs(pos - was) > 0.5 ? Math.round(was) : pos
    onMove?.(stops.map((s, j) => (j === i ? { ...s, pos: r4(next) } : s)))
  }
  const moveHandle = (which, to) => onPoints?.(Object.fromEntries(Object.entries(gradientMove(points, which, to, w / h, kind)).map(([k, p]) => [k, p.map(r4)])))
  const add = (e) => { const pos = posAt(e), c = gradientAt(stops, pos); onAdd?.(pos, c.color, c.opacity) }
  const press = { className: 'kol-control-gradient-hit', onPointerDown: (e) => { if (e.button === 0) add(e) } }

  return (
    <div ref={box} role="group" aria-label="Gradient" className={`kol-control-gradient absolute inset-0 ${className}`.trim()} style={{ '--kol-control-gradient-px': one }}>
      {size && (
        <>
          <svg className="absolute inset-0 size-full overflow-visible" aria-hidden="true">
            {round && <circle r="1" transform={`matrix(${[...u, ...v, ...start].join(' ')})`} vectorEffect="non-scaling-stroke" className="kol-control-gradient-line" />}
            <line x1={start[0]} y1={start[1]} x2={end[0]} y2={end[1]} className="kol-control-gradient-line" />
            {round
              ? <circle r="1" transform={`matrix(${[...u, ...v, ...start].join(' ')})`} vectorEffect="non-scaling-stroke" {...press} />
              : <line x1={start[0]} y1={start[1]} x2={end[0]} y2={end[1]} {...press} />}
          </svg>
          {[['start', 'Start'], ['end', 'End'], ...(kind === 'linear' ? [] : [['side', 'Width']])].map(([which, name]) => (
            <Handle key={which} id={which} name={name} tag={`${name} ${place(points[which])}`} spot={points[which]} at={at} px={one}
              onMove={(to) => moveHandle(which, to)} onCommit={onCommit} />
          ))}
          {stops.map((s, i) => {
            const here = spot(s.pos)
            return (
              <Flag key={i} name={`Stop ${i + 1}`} stop={s} here={here} turn={turn(here)} px={one} fill={stopFill(s)} selected={i === selected}
                onSelect={() => onSelect?.(i)} onMove={(e) => moveStop(i, posAt(e))} onCommit={onCommit}
                onStep={(d) => moveStop(i, clamp(Math.round(s.pos * 100 + d) / 100))}
                onRemove={onRemove && stops.length > min ? () => onRemove(i) : undefined} />
            )
          })}
        </>
      )}
    </div>
  )
}
