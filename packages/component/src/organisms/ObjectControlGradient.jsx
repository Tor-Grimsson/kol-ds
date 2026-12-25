import { useLayoutEffect, useRef, useState } from 'react'
import { gradientAt, gradientMove, gradientPoints, stopFill } from '../hooks/gradient.js'
import { freeformFromStops } from '../hooks/freeform.js'
import { GradientPoints } from './PickerFill.jsx'

/* taxonomy-ok: organism — a line, its handles and the stop flags laid over the host's object, or the points of a mesh or a freeform gradient with PickerFill's window */

const FLAG = 18
const clamp = (v) => Math.min(1, Math.max(0, v))
const ARROWS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }

/**
 * ObjectControlGradient — The handles of a gradient. Over the object it fills: where it starts, ends and how wide it is, with a flag for each stop.
 *
 * Put it in the object's own `relative` box, over a canvas drawn with `drawGradient`. Drag a handle to move the gradient,
 * drag a flag to move its stop, press the line to add one. Arrow keys move what is focused, Delete removes a stop.
 * A `mesh` or a `freeform` gradient is its points instead, as PickerFill shows them, and draws itself under them.
 * It holds no state: the host keeps the points and the stops.
 *
 * @param {'linear'|'radial'|'angular'|'diamond'|'mesh'|'freeform'} [kind='linear'] the gradient's type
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
 * @param {string}   [className]     extra classes
 */
export default function ObjectControlGradient({ kind = 'linear', mesh, onMesh, freeform, onFreeform, ...props }) {
  if (kind === 'mesh' || kind === 'freeform') {
    const stops = props.stops?.length ? props.stops : undefined
    return <GradientPoints gradient={{ kind, stops, mesh, onMesh, freeform: kind === 'freeform' ? freeform ?? freeformFromStops((pos) => gradientAt(stops ?? [{ pos: 0, color: '#FFFFFF' }, { pos: 1, color: '#000000' }], pos)) : undefined, onFreeform }} />
  }
  return <Handles kind={kind} {...props} />
}

function Handles({ kind, points: given, onPoints, stops = [], selected, onSelect, onMove, onAdd, onRemove, min = 2, onCommit, className = '' }) {
  const box = useRef(null)
  const [size, setSize] = useState(null)
  useLayoutEffect(() => {
    const el = box.current
    const read = () => setSize([el.offsetWidth, el.offsetHeight])
    read()
    const watch = new ResizeObserver(read)
    watch.observe(el)
    return () => watch.disconnect()
  }, [])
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
  const at = (e) => { const r = box.current.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height] }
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
    onMove?.(stops.map((s, j) => (j === i ? { ...s, pos: next } : s)))
  }
  const moveHandle = (which, to) => onPoints?.(gradientMove(points, which, to, w / h, kind))
  const add = (e) => { const pos = posAt(e), c = gradientAt(stops, pos); onAdd?.(pos, c.color, c.opacity) }
  const grab = (move) => ({
    onPointerDown: (e) => { if (e.button === 0) e.currentTarget.setPointerCapture(e.pointerId) },
    onPointerMove: (e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) move(e) },
    onPointerUp: () => onCommit?.(),
    onKeyUp: (e) => { if (ARROWS[e.key]) onCommit?.() },
  })
  const press = { className: 'kol-control-gradient-hit', onPointerDown: (e) => { if (e.button === 0) add(e) } }

  return (
    <div ref={box} role="group" aria-label="Gradient" className={`kol-control-gradient absolute inset-0 ${className}`.trim()}>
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
            <button key={which} type="button" aria-label={name} data-gradient-handle={which} className="kol-control-gradient-dot absolute touch-none"
              style={{ left: `${points[which][0] * 100}%`, top: `${points[which][1] * 100}%` }}
              {...grab((e) => moveHandle(which, at(e)))}
              onKeyDown={(e) => {
                const d = ARROWS[e.key]
                if (!d) return
                e.preventDefault()
                const step = e.shiftKey ? 0.1 : 0.01
                moveHandle(which, [points[which][0] + d[0] * step, points[which][1] + d[1] * step])
              }} />
          ))}
          {stops.map((s, i) => {
            const here = spot(s.pos)
            return (
              <span key={i} role="slider" tabIndex={0} aria-label={`Stop ${i + 1}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(s.pos * 100)}
                data-selected={i === selected || undefined} className="kol-control-gradient-flag absolute touch-none"
                style={{ left: here[0], top: here[1], transform: `translate(-50%, -50%) rotate(${turn(here)}rad) translateX(${FLAG}px)`, '--kol-gradient-flag': stopFill(s) }}
                {...grab((e) => moveStop(i, posAt(e)))}
                onFocus={() => onSelect?.(i)}
                onKeyDown={(e) => {
                  const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
                  if (d) { e.preventDefault(); moveStop(i, clamp(Math.round(s.pos * 100 + d * (e.shiftKey ? 10 : 1)) / 100)) }
                  else if ((e.key === 'Delete' || e.key === 'Backspace') && onRemove && stops.length > min) { e.preventDefault(); onRemove(i) }
                }} />
            )
          })}
        </>
      )}
    </div>
  )
}
