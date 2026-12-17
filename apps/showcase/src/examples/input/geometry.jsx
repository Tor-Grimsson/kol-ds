import { useState } from 'react'
import { FieldPair } from '@kolkrabbi/kol-component'

export const title = 'Geometry'
export const text = 'Two fields side by side with FieldPair. A letter, a number or an icon at the start names the value, and a unit stands in the value; the arrow keys step it and keep the unit.'

export default function InputGeometry() {
  const [box, setBox] = useState({ X: '1744', Y: '26700', W: '713', H: '950' })
  const [opacity, setOpacity] = useState('100')
  const [angle, setAngle] = useState('0')
  const field = (k) => ({ prefix: k, value: box[k], onCommit: (v) => setBox({ ...box, [k]: v }), 'aria-label': k })
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <FieldPair size="md" fields={[field('X'), field('Y')]} />
      <FieldPair size="md" fields={[field('W'), field('H')]} />
      <FieldPair
        size="md"
        fields={[
          { iconLeft: 'opacity', value: opacity, unit: '%', onCommit: setOpacity, 'aria-label': 'Opacity' },
          { iconLeft: 'angle', value: angle, unit: '°', onCommit: setAngle, 'aria-label': 'Angle' },
        ]}
      />
    </div>
  )
}
