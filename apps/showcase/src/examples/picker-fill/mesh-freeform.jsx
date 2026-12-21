import { useState } from 'react'
import { PickerFill, freeformFromStops, gradientAt } from '@kolkrabbi/kol-component'

export const title = 'Mesh and Freeform'
export const text = 'A press on the mesh adds a row and a column through that spot; Delete on an inner point takes them away. Freeform is loose points: press to add one, drag to move it, press it to change its color, drag its ring to spread it. The line tool joins the points it adds, and a line can be sharp on one side.'
export const height = 560

const STOPS = [{ pos: 0, color: '#9437FF' }, { pos: 0.46, color: '#FB4934' }, { pos: 1, color: '#FABD2F' }]
const KINDS = ['Linear', 'Radial', 'Angular', 'Diamond', 'Mesh', 'Freeform'].map((label) => ({ value: label.toLowerCase(), label }))

export default function Example() {
  const [shape, setShape] = useState('freeform')
  const [mesh, setMesh] = useState()
  const [freeform, setFreeform] = useState(() => freeformFromStops((pos) => gradientAt(STOPS, pos)))
  return (
    <div className="w-64">
      <PickerFill inline="panel" kind="Gradient"
        gradient={{ kind: shape, kinds: KINDS, onKind: setShape, stops: STOPS, mesh, onMesh: setMesh, freeform, onFreeform: setFreeform }} />
    </div>
  )
}
