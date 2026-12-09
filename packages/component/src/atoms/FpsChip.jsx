import { forwardRef } from 'react'
import { useFps } from '../hooks/canvasViewport.js'

/* THE FRAMERATE CHIP, from kol-fxr's `src/monitor/components/FpsChip.jsx` (kol-ds-ui plan-2026-12-09-fxr-forks-home
 * 4.3), beside its `useFps`: the chip `F` toggles on Monitor's rack and stage, pinned bottom right of the nearest
 * transformed box. It counts only while shown. Its type is the value role; Canvas's own chip draws the same `FpsReadout` (plan-2026-12-09-fps-chip-role). */

/* the chip itself, shared with CanvasStudio's fps chip so the two cannot drift */
export const FpsReadout = forwardRef(function FpsReadout({ fps, ...props }, ref) {
  return <span ref={ref} {...props} className="rounded border border-ui-line bg-surface-secondary px-2 py-1 kol-ui-value text-emphasis tabular-nums">{fps} fps</span>
})

/**
 * FpsChip — The live framerate, in a chip at the bottom right.
 *
 * @param {boolean} show  shown and counting
 */
export default function FpsChip({ show }) {
  const fps = useFps(show)
  if (!show) return null
  return (
    <div className="fixed bottom-4 right-4 z-50 flex items-center gap-2">
      <FpsReadout fps={fps} />
    </div>
  )
}
