import { forwardRef } from 'react'
import { useFps } from '../hooks/canvasViewport.js'
import { useFloating } from '../hooks/useFloating.js'

export const FpsReadout = forwardRef(function FpsReadout({ fps, ...props }, ref) {
  return <span ref={ref} {...props} className="rounded border border-ui-line bg-surface-secondary px-2 py-1 kol-ui-value text-emphasis tabular-nums">{fps} fps</span>
})

/**
 * FpsChip: The live framerate in a chip. It stands in a corner of the nearest positioned parent, and a drag moves it
 * inside that parent.
 *
 * @param {boolean} show  shown and counting
 * @param {'bottom-right'|'bottom-left'|'top-left'|'top-right'} [corner='bottom-right']  the corner it starts in
 * @param {string} [storageKey]  where its place is remembered in this browser; unset, nothing is saved
 */
const AT = { 'bottom-right': 'right-4 bottom-4', 'bottom-left': 'bottom-4 left-4', 'top-left': 'top-4 left-4', 'top-right': 'top-4 right-4' }

export default function FpsChip({ show, corner = 'bottom-right', storageKey }) {
  const fps = useFps(show)
  const { box, onDrag } = useFloating({ x: 0, y: 0, scale: 1 }, { corner, inside: true, storageKey })
  if (!show) return null
  return (
    <div data-fps-chip onPointerDown={onDrag} style={{ translate: `${box.x}px ${box.y}px` }}
      className={`absolute z-50 flex cursor-grab touch-none items-center gap-2 whitespace-nowrap select-none ${AT[corner] ?? AT['bottom-right']}`}>
      <FpsReadout fps={fps} />
    </div>
  )
}
