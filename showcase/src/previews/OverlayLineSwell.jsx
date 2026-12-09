import { useEffect, useRef, useState } from 'react'
import { OverlayLineSwell } from '@kolkrabbi/kol-component'

/* Line Swell's drag handles (kol-fxr's, plan-2026-12-09-fxr-forks-home 3.14): fixed to the screen, so the preview
   places them from its own box; the host maps the board and writes the controls */
export default function OverlayLineSwellPreview() {
  const ref = useRef(null)
  const [r, setR] = useState(null)
  useEffect(() => { const b = ref.current.getBoundingClientRect(); setR({ l: b.left, t: b.top }) }, [])
  const handles = r ? [{ id: 'solid', left: r.l + 200, top: r.t + 120 }, { id: 'solidTurn', left: r.l + 200, top: r.t + 220 }] : []
  return (
    <div ref={ref} className="relative h-[320px] w-full overflow-hidden rounded border border-fg-16 bg-fg-04">
      <OverlayLineSwell handles={handles} onPointerDown={() => {}} onPointerMove={() => {}} onPointerUp={() => {}} />
    </div>
  )
}
