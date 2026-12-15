import { useState } from 'react'
import { KnobCv } from '@kolkrabbi/kol-hardware'

export const stage = 'md'

export default function KnobCvPreview() {
  const [a, setA] = useState(40)
  return (
    <div className="flex items-center gap-4">
      <KnobCv port="rate" value={a} onChange={setA} label="Rate" min={0} max={100} />
    </div>
  )
}

export function examples() {
  const [b, setB] = useState(0)
  return (
    <div className="flex items-center gap-4">
      <KnobCv port="amt" direction="vertical" value={b} onChange={setB} label="Amt" min={-100} max={100} bipolar />
    </div>
  )
}
