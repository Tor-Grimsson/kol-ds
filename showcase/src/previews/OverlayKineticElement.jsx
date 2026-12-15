import { useEffect, useRef } from 'react'
import { OverlayKineticElement } from '@kolkrabbi/kol-component'

export default function OverlayKineticElementPreview() {
  const frameRef = useRef(null)
  useEffect(() => { Object.assign(frameRef.current.style, { display: 'block', left: '120px', top: '70px', width: '160px', height: '60px' }) }, [])
  return (
    <div className="relative h-[320px] w-full overflow-hidden rounded border border-fg-16 bg-fg-04">
      <OverlayKineticElement box={{ x: 40, y: 40, w: 400, h: 240 }} frameRef={frameRef} onSurfaceDown={() => {}} onCornerDown={() => {}} />
    </div>
  )
}
