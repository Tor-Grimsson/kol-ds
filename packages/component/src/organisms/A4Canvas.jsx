import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { A4 } from '../atoms/A4Page.jsx'
import { useCanvasViewport } from '../hooks/canvasViewport.js'
import useMobile from '../hooks/useMobile.js'

const ROOM = 24
const KEEP = 96
const DRAG = 4

/** a4Fit: the zoom that shows a sheet's whole width in `room` px with 24 at each side, never over 100%. */
export const a4Fit = (room, width = A4.width) => Math.min(1, Math.max(0.1, (room - ROOM * 2) / width))

const editingIn = (e) => e.composedPath().some((n) => n.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(n.tagName ?? ''))

function A4Flow({ children, className }) {
  const box = useRef(null)
  const [zoom, setZoom] = useState(() => (typeof innerWidth === 'number' ? (innerWidth - 32) / A4.width : 1))
  useLayoutEffect(() => {
    const ro = new ResizeObserver(([e]) => setZoom(Math.max(0.1, (e.contentRect.width - 32) / A4.width)))
    ro.observe(box.current)
    return () => ro.disconnect()
  }, [])
  return (
    <div ref={box} className={`w-full bg-(--kol-ui-canvas) ${className}`.trim()} data-a4-canvas>
      <div className="flex flex-col items-center gap-6" style={{ zoom, paddingBlock: 16 / zoom }} data-density="desk">{children}</div>
    </div>
  )
}

function A4Desk({ zoom, onZoom, children, className }) {
  const box = useRef(null)
  const layer = useRef(null)
  const moved = useRef(false)
  const [view, setView] = useState({ zoom: 1, x: 0, y: ROOM })
  const fit = () => {
    const w = box.current?.clientWidth ?? 0
    const z = a4Fit(w)
    return { zoom: z, x: (w - A4.width * z) / 2, y: ROOM }
  }
  const held = (v) => {
    const el = box.current, sheet = layer.current
    if (!el || !sheet) return v
    const hold = (at, size, room) => Math.min(room - KEEP, Math.max(KEEP - size * v.zoom, at))
    return { ...v, x: hold(v.x, sheet.offsetWidth, el.clientWidth), y: hold(v.y, sheet.offsetHeight, el.clientHeight) }
  }
  const put = (v) => { setView(v); onZoom?.(v.zoom) }
  const vp = useCanvasViewport({
    ref: box, view, onViewChange: (v) => { moved.current = true; put(held(v)) }, minZoom: 0.1, maxZoom: 4, rest: fit, fpsKey: null, wheel: 'editor',
  })
  useLayoutEffect(() => {
    const ro = new ResizeObserver(() => { if (!moved.current) put(fit()) })
    ro.observe(box.current)
    put(fit())
    return () => ro.disconnect()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (zoom != null && Math.abs(zoom - view.zoom) > 0.001) vp.zoomTo(zoom) }, [zoom]) // eslint-disable-line react-hooks/exhaustive-deps

  const grab = (e) => {
    if (e.pointerType === 'touch' || e.button !== 0 || e.metaKey || vp.spaceHeld || editingIn(e.nativeEvent)) return
    const from = { x: e.clientX, y: e.clientY }
    let last = from
    let on = false
    const move = (ev) => {
      if (!on && Math.hypot(ev.clientX - from.x, ev.clientY - from.y) < DRAG) return
      on = true
      const dx = ev.clientX - last.x, dy = ev.clientY - last.y
      last = { x: ev.clientX, y: ev.clientY }
      box.current?.setAttribute('data-moving', '')
      vp.setView((v) => ({ ...v, x: v.x + dx, y: v.y + dy }))
    }
    const quiet = (ev) => { ev.stopPropagation(); ev.preventDefault() }
    const up = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
      box.current?.removeAttribute('data-moving')
      if (!on) return
      window.addEventListener('click', quiet, true)
      setTimeout(() => window.removeEventListener('click', quiet, true))
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
  }

  return (
    <div ref={box} onPointerDown={grab} onDragStart={(e) => e.preventDefault()} data-a4-canvas
      className={`relative size-full touch-none overflow-hidden bg-(--kol-ui-canvas) select-none cursor-grab data-moving:cursor-grabbing print:h-auto print:overflow-visible print:bg-transparent ${className}`.trim()}>
      <div ref={layer} className="flex w-max origin-top-left flex-col items-center gap-6 print:block print:w-auto print:transform-none!"
        style={{ transform: vp.transform, pointerEvents: vp.deaf ? 'none' : undefined }}>
        {children}
      </div>
    </div>
  )
}

/* taxonomy-ok: organism, the canvas the A4 pages lie on, with its pan and zoom */
/**
 * A4Canvas: The ground that A4 pages lie on. You drag it, scroll it and zoom it.
 *
 * It opens with the sheet's whole width in view, 24 under its top edge, at 100% or less. A drag or a scroll moves the
 * pages, a pinch or Command and the wheel zooms at the pointer, and Command 0 puts them back. A drag in a text being
 * edited selects. On mobile the pages stand under one another on the screen's width and the page scrolls.
 *
 * @param {number}    [zoom]       the zoom, 1 for 100%, when you keep it; a ZoomBar beside the canvas sets it
 * @param {Function}  [onZoom]     `(zoom) => void`, on every change
 * @param {ReactNode} children     the pages: A4Page or A4Pages
 * @param {string}    [className]  extra classes
 */
export default function A4Canvas({ className = '', ...props }) {
  return useMobile() ? <A4Flow className={className}>{props.children}</A4Flow> : <A4Desk className={className} {...props} />
}
