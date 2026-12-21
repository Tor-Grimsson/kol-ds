import { useState } from 'react'
import { ObjectControlGradient, freeformFromStops, gradientAt, meshFromStops } from '@kolkrabbi/kol-component'

export const title = 'Points on the object'
export const text = 'A mesh or a freeform gradient on the object is its points, the same as in the picker, and it draws itself under them.'
export const height = 320

const STOPS = [{ pos: 0, color: '#9437FF' }, { pos: 0.46, color: '#FB4934' }, { pos: 1, color: '#FABD2F' }]

export default function Example() {
  const [mesh, setMesh] = useState(() => meshFromStops(STOPS))
  const [freeform, setFreeform] = useState(() => freeformFromStops((pos) => gradientAt(STOPS, pos)))
  return (
    <div className="m-8 flex gap-8">
      <div className="relative" style={{ width: 240, height: 240 }}><ObjectControlGradient kind="mesh" mesh={mesh} onMesh={setMesh} /></div>
      <div className="relative" style={{ width: 240, height: 240 }}><ObjectControlGradient kind="freeform" freeform={freeform} onFreeform={setFreeform} /></div>
    </div>
  )
}
