import { useEffect, useRef } from 'react'
import { OverlayKineticElement } from '@kolkrabbi/kol-component'

/* Element-edit chrome over a kinetic layer (kol-fxr's, plan-2026-12-09-fxr-forks-home 3.14): the dashed layer outline
   and one element's frame, which the host places through `frameRef` (here once, in fxr every tick) */
export default function OverlayKineticElementPreview() {
  const frameRef = useRef(null)
  useEffect(() => { Object.assign(frameRef.current.style, { display: 'block', left: '120px', top: '70px', width: '160px', height: '60px' }) }, [])
  return (
    <div className="relative h-[320px] w-full overflow-hidden rounded border border-fg-16 bg-fg-04">
      <OverlayKineticElement box={{ x: 40, y: 40, w: 400, h: 240 }} frameRef={frameRef} onSurfaceDown={() => {}} onCornerDown={() => {}} />
    </div>
  )
}
