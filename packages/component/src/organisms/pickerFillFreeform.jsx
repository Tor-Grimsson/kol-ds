import { useEffect, useRef, useState } from 'react'
import ToggleGroup from '../molecules/ToggleGroup.jsx'
import OverlayMark from '../utilities/OverlayMark.jsx'
import { SPREAD, colorAt, drawFreeform, freeformFlip, freeformMove, freeformRemove, freeformRotate, freeformSet, linePath } from '../hooks/freeform.js'

const TOOLS = [{ value: 'points', icon: 'pointer-node', ariaLabel: 'Points' }, { value: 'line', icon: 'bezier', ariaLabel: 'Line' }]
const SIDES = [{ value: '', label: 'Soft' }, { value: 'left', label: 'Left' }, { value: 'right', label: 'Right' }]
const ARROWS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }

/** A freeform gradient: press to add a color, drag to move it, press it to change it. The line tool joins the points it adds. */
export default function FreeformBody({ gradient: g, alpha, Bar, Window, beside, bare = false }) {
  const canvas = useRef(null), box = useRef(null), drag = useRef(null)
  const [tool, setTool] = useState('points')
  const [at, setAt] = useState(0)
  const [edit, setEdit] = useState(null)
  const [drawing, setDrawing] = useState(null)
  const { points, lines } = g.freeform
  const write = (next) => g.onFreeform?.(next)
  useEffect(() => drawFreeform(canvas.current, g.freeform))
  useEffect(() => {
    if (drawing == null) return
    const stop = (e) => { if (e.key === 'Escape' || e.key === 'Enter') setDrawing(null) }
    window.addEventListener('keydown', stop)
    return () => window.removeEventListener('keydown', stop)
  }, [drawing])
  const spot = (e) => { const r = box.current.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height] }
  const lineOf = (i) => lines.findIndex((l) => l.ids.includes(i))
  const focus = (i) => requestAnimationFrame(() => box.current?.querySelectorAll('button')[i]?.focus({ preventScroll: true }))

  const join = (from, to, all) => {
    const own = lines.findIndex((l) => l.ids.at(-1) === from)
    if (own >= 0) return { points: all, lines: lines.map((l, j) => (j === own ? { ...l, ids: [...l.ids, to] } : l)) }
    const start = lines.findIndex((l) => l.ids[0] === from)
    if (start >= 0) return { points: all, lines: lines.map((l, j) => (j === start ? { ...l, ids: [...l.ids].reverse().concat(to), sharp: l.sharp && (l.sharp === 'left' ? 'right' : 'left') } : l)) }
    return { points: all, lines: [...lines, { ids: [from, to], sharp: null }] }
  }
  const add = (e, into) => {
    if (e.button !== 0) return
    e.preventDefault()
    const [x, y] = spot(e), i = points.length
    const from = tool === 'line' ? drawing : null
    const ink = from != null ? { color: points[from].color, opacity: points[from].opacity } : colorAt(canvas.current, x, y)
    const all = [...points, { x, y, spread: SPREAD, ...ink }]
    setEdit(null); setAt(i); focus(i)
    if (into) write({ points: all, lines: lines.map((l, j) => (j === into.line ? { ...l, ids: l.ids.toSpliced(into.span + 1, 0, i) } : l)) })
    else write(from != null ? join(from, i, all) : { points: all, lines })
    if (tool === 'line' && !into) setDrawing(i)
    box.current.setPointerCapture(e.pointerId)
    drag.current = { i, x: e.clientX, y: e.clientY, moved: false, fresh: true }
  }
  const insert = (e, n) => {
    const [x, y] = spot(e), path = linePath(points, lines[n])
    const near = path.reduce((best, p) => { const d = Math.hypot(p[0] - x, p[1] - y); return d < best.d ? { d, span: p[2] } : best }, { d: Infinity, span: 0 })
    add(e, { line: n, span: Math.min(Math.floor(near.span), lines[n].ids.length - 2) })
  }
  const take = (i) => { if (points.length > 1) { setEdit(null); setDrawing(null); write(freeformRemove(g.freeform, i)); setAt(0); focus(0) } }
  const press = (i, el) => {
    if (tool !== 'line') return setEdit(edit?.i === i ? null : { i, anchor: beside(el) })
    if (drawing === i) return setDrawing(null)
    const n = lineOf(i), end = n < 0 || lines[n].ids[0] === i || lines[n].ids.at(-1) === i
    if (drawing != null) { if (n < 0) write(join(drawing, i, points)); return setDrawing(n < 0 ? i : null) }
    if (end) setDrawing(i)
  }
  const onMove = (e) => {
    const from = drag.current
    if (!from) return
    if (!from.moved && Math.hypot(e.clientX - from.x, e.clientY - from.y) < 3) return
    if (!from.moved) { from.moved = true; setEdit(null) }
    const [x, y] = spot(e)
    if (from.ring) write(freeformSet(g.freeform, from.i, { spread: Math.min(0.6, Math.max(0.04, Math.hypot(x - points[from.i].x, y - points[from.i].y))) }))
    else write(freeformMove(g.freeform, from.i, x, y))
  }
  const p = points[at], line = lineOf(at)
  return (
    <>
      {!bare && <Bar gradient={g} onFlip={() => write(freeformFlip(g.freeform))} onRotate={() => write(freeformRotate(g.freeform))} />}
      <div ref={box} role="group" aria-label="Freeform" className={`touch-none ${bare ? 'absolute inset-0' : 'relative aspect-square'}`} onPointerMove={onMove}
        onPointerUp={() => { if (drag.current?.fresh || drag.current?.ring) drag.current = null }} onPointerCancel={() => { drag.current = null }}>
        <canvas ref={canvas} className={`absolute inset-0 size-full cursor-crosshair ${bare ? '' : 'rounded-sm'}`} onPointerDown={(e) => add(e)} />
        <svg viewBox="0 0 1 1" className="pointer-events-none absolute inset-0 size-full overflow-visible" fill="none" aria-hidden="true">
          {lines.map((l, n) => {
            const d = `M${linePath(points, l).map(([x, y]) => `${x} ${y}`).join('L')}`
            return (
              <g key={n}>
                <path d={d} stroke="rgb(0 0 0 / 0.32)" strokeWidth={3} vectorEffect="non-scaling-stroke" />
                <path d={d} stroke="#FFFFFF" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
                <path d={d} stroke="transparent" strokeWidth={12} vectorEffect="non-scaling-stroke" className="cursor-copy" style={{ pointerEvents: 'stroke' }} onPointerDown={(e) => insert(e, n)} />
              </g>
            )
          })}
          {p && (
            <g>
              <circle cx={p.x} cy={p.y} r={p.spread ?? SPREAD} stroke="rgb(0 0 0 / 0.32)" strokeWidth={2} vectorEffect="non-scaling-stroke" />
              <circle cx={p.x} cy={p.y} r={p.spread ?? SPREAD} stroke="#FFFFFF" strokeWidth={1} strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />
              <circle cx={p.x} cy={p.y} r={p.spread ?? SPREAD} stroke="transparent" strokeWidth={10} vectorEffect="non-scaling-stroke" className="cursor-ew-resize" style={{ pointerEvents: 'stroke' }} data-spread
                onPointerDown={(e) => { if (e.button !== 0) return; e.preventDefault(); box.current.setPointerCapture(e.pointerId); drag.current = { i: at, ring: true, x: e.clientX, y: e.clientY, moved: false } }} />
            </g>
          )}
        </svg>
        {points.map((q, i) => (
          <OverlayMark key={i} as="button" type="button" aria-label={`Point ${i + 1}: ${q.color}`} aria-expanded={edit?.i === i} data-selected={i === at || undefined}
            x={`${q.x * 100}%`} y={`${q.y * 100}%`} size={14} hit={8} fill={q.color} picked={i === at} className="touch-none"
            onFocus={() => setAt(i)}
            onKeyDown={(e) => {
              if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); return take(i) }
              const d = ARROWS[e.key]
              if (!d) return
              e.preventDefault()
              const step = e.shiftKey ? 0.1 : 0.01
              write(freeformMove(g.freeform, i, q.x + d[0] * step, q.y + d[1] * step))
            }}
            onPointerDown={(e) => { if (e.button !== 0) return; e.currentTarget.setPointerCapture(e.pointerId); setAt(i); drag.current = { i, x: e.clientX, y: e.clientY, moved: false } }}
            onClick={(e) => { const { moved } = drag.current ?? {}; drag.current = null; if (!moved) press(i, e.currentTarget) }} />
        ))}
      </div>
      {!bare && <div className="flex items-center justify-between">
        <ToggleGroup variant="joined" options={TOOLS} value={tool} onChange={(v) => { setTool(v); setDrawing(null); setEdit(null) }} ariaLabel="Tool" />
        {line >= 0 && <ToggleGroup options={SIDES} value={lines[line].sharp ?? ''} ariaLabel="Sharp side"
          onChange={(v) => write({ points, lines: lines.map((l, j) => (j === line ? { ...l, sharp: v || null } : l)) })} />}
      </div>}
      {edit && points[edit.i] && (
        <Window key={edit.i} anchor={edit.anchor} open onClose={() => setEdit(null)} alpha={alpha} color={points[edit.i].color} opacity={Math.round((points[edit.i].opacity ?? 1) * 100)}
          onChange={({ value, opacity }) => write(freeformSet(g.freeform, edit.i, { color: value, opacity: opacity / 100 }))} />
      )}
    </>
  )
}
