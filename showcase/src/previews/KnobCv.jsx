import { useState } from 'react'
import { KnobCv } from '@kolkrabbi/kol-hardware'

export const stage = 'md'

/* A CV jack beside its knob, then above it. A touch hold on the knob opens the ParamSheet. */
export default function KnobCvPreview() {
  const [a, setA] = useState(40)
  const [b, setB] = useState(0)
  return (
    <div className="flex items-center gap-4">
      <KnobCv port="rate" value={a} onChange={setA} label="Rate" min={0} max={100} />
      <KnobCv port="amt" direction="vertical" value={b} onChange={setB} label="Amt" min={-100} max={100} bipolar />
    </div>
  )
}
