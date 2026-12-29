import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Button, Toggle } from '@kolkrabbi/kol-component'
import { COLORS, shapeOf, strokeOf, touches } from './drawing.js'

const TOOLS = [['pen', 'Pen', 'pen-scribble', 3], ['highlighter', 'Highlighter', 'highlighter', 18], ['eraser', 'Eraser', 'eraser', 10]]
const WIDEST = 794

/**
 * DrawingPad: the place a drawing in a document is made. It fills its box: undo, redo and Done over the paper, then pen,
 * highlighter, eraser and the colours at the foot. A finger, a mouse and a pencil draw; once a pencil has, a finger rests.
 *
 * @param {Object}   [drawing]  `{ w, h, strokes }`, one to go on drawing
 * @param {string}   paper      the page's ground, a hex; it is not saved with the drawing
 * @param {string}   ink        the page's ink, a hex: the first colour, saved as `ink`, so it follows the page
 * @param {Function} onDone     `(drawing | null)`, null when nothing is drawn
 * @param {string}   [className]
 */
export default function DrawingPad({ drawing, paper, ink, onDone, className = '' }) {
  const box = useRef(null), live = useRef(null), stroke = useRef(null), pencil = useRef(false)
  const [room, setRoom] = useState(null)
  const [strokes, setStrokes] = useState(drawing?.strokes ?? [])
  const [past, setPast] = useState([])
  const [future, setFuture] = useState([])
  const [tool, setTool] = useState('pen')
  const [color, setColor] = useState('ink')
  const wide = useRef(drawing?.w ?? null)

  useLayoutEffect(() => {
    const read = () => setRoom({ w: box.current.clientWidth, h: box.current.clientHeight })
    read()
    const ro = new ResizeObserver(read)
    ro.observe(box.current)
    return () => ro.disconnect()
  }, [])

  if (room && !drawing && !strokes.length && !live.current) wide.current = Math.min(room.w, WIDEST)
  const w = wide.current ?? WIDEST
  const foot = Math.max(0, ...strokes.flatMap((s) => s.points.map((p) => p[1])))
  const scale = room ? Math.min(2, room.w / w, foot ? room.h / (foot + 16) : Infinity) : 1
  const h = room ? room.h / scale : 1

  const commit = (next, before = strokes) => { setPast((p) => [...p, before]); setFuture([]); setStrokes(next) }
  const undo = () => { if (!past.length) return; setFuture((f) => [strokes, ...f]); setStrokes(past.at(-1)); setPast(past.slice(0, -1)) }
  const redo = () => { if (!future.length) return; setPast((p) => [...p, strokes]); setStrokes(future[0]); setFuture(future.slice(1)) }
  const done = () => {
    if (!strokes.length) { onDone(null); return }
    const end = Math.max(...strokes.flatMap((s) => s.points.map((p) => p[1] + s.size / 2)))
    onDone({ w: Math.round(w), h: Math.max(48, Math.round(end + 16)), strokes })
  }

  const keys = useRef(null)
  keys.current = { undo, redo, done }
  useEffect(() => {
    const on = (e) => {
      const z = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z'
      if (!z && e.key !== 'Escape') return
      e.preventDefault(); e.stopPropagation()
      keys.current[z ? (e.shiftKey ? 'redo' : 'undo') : 'done']()
    }
    addEventListener('keydown', on, true)
    return () => removeEventListener('keydown', on, true)
  }, [])
  useEffect(() => {
    const el = box.current, still = (e) => e.preventDefault()
    el.addEventListener('touchmove', still, { passive: false })
    return () => el.removeEventListener('touchmove', still)
  }, [])

  const point = (e) => {
    const r = live.current.frame
    return [Math.max(0, Math.min(w, (e.clientX - r.left) / scale)), Math.max(0, Math.min(h, (e.clientY - r.top) / scale)), e.pointerType === 'pen' && e.pressure > 0 ? e.pressure : 0.5]
  }
  const paint = () => {
    const el = stroke.current, l = live.current
    if (!el) return
    const shape = l?.points?.length ? shapeOf({ tool: l.tool, color: l.color, size: l.size, points: l.points }, ink) : { d: '' }
    for (const [k, name] of [['d', 'd'], ['fill', 'fill'], ['stroke', 'stroke'], ['strokeWidth', 'stroke-width'], ['strokeOpacity', 'stroke-opacity']]) {
      if (shape[k] == null) el.removeAttribute(name); else el.setAttribute(name, shape[k])
    }
  }
  const erase = (points) => {
    const l = live.current
    const next = l.strokes.filter((s) => !points.some(([x, y]) => touches(s, x, y, l.size)))
    if (next.length !== l.strokes.length) { l.strokes = next; setStrokes(next) }
  }
  const down = (e) => {
    if (e.pointerType === 'pen') pencil.current = true
    if (e.button > 0 || (e.pointerType === 'touch' && pencil.current)) return
    if (live.current && !(e.pointerType === 'pen' && live.current.touch)) return
    e.preventDefault()
    e.currentTarget.setPointerCapture(e.pointerId)
    live.current = { id: e.pointerId, touch: e.pointerType === 'touch', frame: e.currentTarget.getBoundingClientRect(), tool, color, size: TOOLS.find(([k]) => k === tool)[3], points: [], strokes, before: strokes }
    const at = point(e)
    if (tool === 'eraser') erase([at]); else { live.current.points.push(at); paint() }
  }
  const move = (e) => {
    const l = live.current
    if (l?.id !== e.pointerId) return
    const all = e.nativeEvent.getCoalescedEvents?.() ?? []
    const points = (all.length ? all : [e.nativeEvent]).map(point)
    if (l.tool === 'eraser') erase(points); else { l.points.push(...points); paint() }
  }
  const up = (e) => {
    const l = live.current
    if (l?.id !== e.pointerId) return
    live.current = null
    if (l.tool === 'eraser') { if (l.strokes !== l.before) commit(l.strokes, l.before) } else if (e.type !== 'pointercancel') commit([...strokes, strokeOf(l.tool, l.color, l.size, l.points)])
    paint()
  }

  return (
    <div role="dialog" aria-label="Drawing" className={`flex flex-col bg-surface-secondary text-surface-on-primary ${className}`.trim()} data-drawing-pad>
      <div className="flex h-(--kol-phone-top) shrink-0 items-center gap-1 px-2">
        <Button variant="ghost" iconOnly="undo" aria-label="Undo" disabled={!past.length} onClick={undo} />
        <Button variant="ghost" iconOnly="redo" aria-label="Redo" disabled={!future.length} onClick={redo} />
        <span className="flex-1" />
        <Button variant="accent" onClick={done} className="mr-2">Done</Button>
      </div>
      <div ref={box} className="min-h-0 flex-1 overflow-hidden" style={{ background: paper }}>
        <svg width={w * scale} height={room?.h ?? 0} viewBox={`0 0 ${w} ${h}`} className="mx-auto block cursor-crosshair touch-none select-none [-webkit-touch-callout:none]"
          onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} data-drawing-paper>
          {strokes.map((s, i) => <path key={i} {...shapeOf(s, ink)} />)}
          <path ref={stroke} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div role="toolbar" aria-label="Drawing tools" className="flex shrink-0 items-center justify-center gap-1 px-2 py-2 pb-[max(8px,var(--kol-safe-bottom))]">
        {TOOLS.map(([k, label, icon]) => <Toggle key={k} icon={icon} label={label} pressed={tool === k} onChange={() => setTool(k)} />)}
        <span className="w-2" />
        {[['ink', 'Ink'], ...COLORS].map(([c, label]) => (
          <button key={label} type="button" aria-label={label} aria-pressed={color === c} onClick={() => { setColor(c); if (tool === 'eraser') setTool('pen') }} className="flex size-(--kol-ctl) items-center justify-center outline-none focus-visible:opacity-80">
            <span className={`size-4 rounded-full mobile:size-6 ${color === c ? 'outline-2 outline-offset-2 outline-accent-primary' : 'outline-1 outline-(--kol-oq-24)'}`} style={{ background: c === 'ink' ? ink : c }} />
          </button>
        ))}
      </div>
    </div>
  )
}
