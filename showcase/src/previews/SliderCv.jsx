import { useState } from 'react'
import { SliderCv } from '@kolkrabbi/kol-hardware'

export const stage = 'md'

/* Two CV jacks beside their sliders, as a module's column stacks them. A touch hold opens the ParamSheet. */
export default function SliderCvPreview() {
  const [a, setA] = useState(40)
  const [b, setB] = useState(70)
  return (
    <div className="flex w-48 flex-col gap-1">
      <SliderCv port="int" value={a} onChange={setA} label="Int" />
      <SliderCv port="frq" value={b} onChange={setB} label="Frq" />
    </div>
  )
}
