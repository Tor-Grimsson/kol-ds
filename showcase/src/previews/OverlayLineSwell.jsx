import { useEffect, useRef, useState } from 'react'
import { OverlayLineSwell } from '@kolkrabbi/kol-component'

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
