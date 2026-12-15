import { useState } from 'react'
import { SliderCv } from '@kolkrabbi/kol-hardware'

export const stage = 'md'

export default function SliderCvPreview() {
  const [a, setA] = useState(40)
  return (
    <div className="flex w-48 flex-col gap-1">
      <SliderCv port="int" value={a} onChange={setA} label="Int" />
    </div>
  )
}

export function examples() {
  const [b, setB] = useState(70)
  return (
    <div className="flex w-48 flex-col gap-1">
      <SliderCv port="frq" value={b} onChange={setB} label="Frq" />
    </div>
  )
}
