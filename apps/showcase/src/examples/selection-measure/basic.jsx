import { useState } from 'react'
import { SelectionMeasure } from '@kolkrabbi/kol-shell'

export default function SelectionMeasureBasic() {
  const [w, setW] = useState(240)
  const grow = (e) => {
    const x0 = e.clientX
    const w0 = w
    const move = (m) => setW(Math.min(320, Math.max(80, w0 + m.clientX - x0)))
    const up = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up) }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
  }
  return (
    <div className="py-6">
      <SelectionMeasure width={Math.round(w * 3.14)} height={502} label="Orbit field">
        <div onPointerDown={grow} className="h-40 cursor-ew-resize touch-none rounded-(--kol-radius-8) bg-ui-field-strong" style={{ width: w }} />
      </SelectionMeasure>
    </div>
  )
}
