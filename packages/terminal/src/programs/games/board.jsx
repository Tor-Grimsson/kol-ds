import { useEffect, useRef } from 'react'

const BEST = 'kol-cli-best'
export const bestOf = (game) => { try { return JSON.parse(localStorage.getItem(BEST) || '{}')[game] ?? 0 } catch { return 0 } }
export const keepBest = (game, score) => {
  try {
    const all = JSON.parse(localStorage.getItem(BEST) || '{}')
    if (score > (all[game] ?? 0)) { all[game] = score; localStorage.setItem(BEST, JSON.stringify(all)) }
  } catch {   }
}

export function Board({ text, children, onKey, label, onQuit, onPointer }) {
  const el = useRef(null)
  useEffect(() => { const t = setTimeout(() => el.current?.focus(), 50); return () => clearTimeout(t) }, [])
  const key = (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return
    if (e.key === 'Escape' || e.key === 'q') { e.preventDefault(); e.stopPropagation(); onQuit?.(); return }
    if (onKey(e) !== false) { e.preventDefault(); e.stopPropagation() }
  }
  return (
    <pre ref={el} tabIndex={0} role="application" aria-label={label} onKeyDown={key} {...onPointer}
      className="m-0 w-max touch-none select-none leading-[1.15] outline-none focus-visible:outline-dashed focus-visible:outline-1">{children ?? text}</pre>
  )
}

export function Pad({ keys, onKey }) {
  return (
    <div className="hidden flex-wrap gap-2 pointer-coarse:flex" aria-label="Game keys">
      {keys.map(([key, shown]) => (
        <button key={key} type="button" className="min-h-11 min-w-11 border border-[var(--kol-terminal-line)] px-2"
          onPointerDown={(e) => { e.preventDefault(); onKey({ key, preventDefault() {}, stopPropagation() {} }) }}>{shown}</button>
      ))}
    </div>
  )
}

export const cellAt = (e, cols, rows, padTop = 0, padLeft = 0, cw = 1) => {
  const r = e.currentTarget.getBoundingClientRect()
  const lines = rows + padTop + 2
  const x = Math.floor(((e.clientX - r.left) / r.width) * (cols * cw + padLeft * 2) - padLeft) / cw
  const y = Math.floor(((e.clientY - r.top) / r.height) * lines) - padTop
  return [Math.floor(x), y]
}
