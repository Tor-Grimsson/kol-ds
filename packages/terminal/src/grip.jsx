import { useEffect, useRef, useState } from 'react'
import { settleWidth, keyWidth } from './core/width.js'

const MIN = 320
const SNAP = 120
const read = (key) => { try { const v = parseFloat(localStorage.getItem(key)); return Number.isFinite(v) ? v : null } catch { return null } }
const keep = (key, v) => { try { localStorage.setItem(key, String(Math.round(v))) } catch { return } }

/**
 * The rail's dragged width for one view, kept in the browser, and written to `--kol-terminal-w` on the root while open
 * so the rail and the page's push follow it live.
 * @param {string}  key   the localStorage key for this view's width
 * @param {boolean} live  the rail is open in this view
 * @returns {[number|null, function]} the width, or null for the view's own; and its setter
 */
export function useRailWidth(key, live) {
  const [width, setWidth] = useState(() => read(key))
  useEffect(() => { setWidth(read(key)) }, [key])
  useEffect(() => {
    const root = document.documentElement
    if (live && width != null) root.style.setProperty('--kol-terminal-w', `${Math.round(width)}px`)
    else root.style.removeProperty('--kol-terminal-w')
    return () => root.style.removeProperty('--kol-terminal-w')
  }, [live, width])
  return [width, (v) => { setWidth(v); keep(key, v) }]
}

/**
 * The grip on the rail's inner edge: drag it, or focus it and use ArrowLeft and ArrowRight (Shift for 64 px); Enter
 * closes the rail. Let go more than 120 px under the smallest width and the rail closes. Hidden on a phone.
 * @param {function} getWidth  `() => number`, the rail's width now
 * @param {function} onWidth   `(px) => void` while dragging and keying
 * @param {function} onSettle  `(px) => void` when a drag or key lands on a width to keep
 * @param {function} onClose   closes the rail
 */
export function RailGrip({ getWidth, onWidth, onSettle, onClose }) {
  const start = useRef(null)
  const [dragging, setDragging] = useState(false)
  const max = () => Math.min(1600, window.innerWidth)
  const end = (e) => {
    if (!start.current) return
    e?.currentTarget?.releasePointerCapture?.(e.pointerId)
    const settled = settleWidth(start.current.reach, MIN, max(), SNAP)
    start.current = null
    setDragging(false)
    document.documentElement.removeAttribute('data-terminal-dragging')
    if (settled == null) onClose()
    else onSettle(settled)
  }
  const now = Math.round(getWidth())
  return (
    <div role="separator" tabIndex={0} aria-orientation="vertical" aria-label="Resize the command line"
      aria-valuenow={now} aria-valuemin={MIN} aria-valuemax={1600}
      className={`kol-terminal-grip ${dragging ? 'is-dragging' : ''}`.trim()}
      onPointerDown={(e) => {
        if (e.button > 0) return
        e.preventDefault()
        e.currentTarget.setPointerCapture(e.pointerId)
        start.current = { x: e.clientX, width: getWidth(), reach: getWidth() }
        setDragging(true)
        document.documentElement.setAttribute('data-terminal-dragging', '')
      }}
      onPointerMove={(e) => {
        if (!start.current) return
        start.current.reach = start.current.width - (e.clientX - start.current.x)
        onWidth(Math.max(MIN, Math.min(max(), start.current.reach)))
      }}
      onPointerUp={end}
      onPointerCancel={end}
      onKeyDown={(e) => {
        if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); onClose(); return }
        const next = keyWidth(e.key, e.shiftKey, getWidth(), MIN, max())
        if (next == null) return
        e.preventDefault()
        e.stopPropagation()
        onSettle(next)
      }}
    />
  )
}
