import { useState } from 'react'
import { Input, InputGroup } from '@kolkrabbi/kol-component'

export const title = 'Geometry'
export const text = 'Two fields side by side in an InputGroup. A letter, a number or an icon at the start names the value, and a unit stands in the value; the arrow keys step it and keep the unit.'

export default function Example() {
  const [box, setBox] = useState({ X: '1744', Y: '26700', W: '713', H: '950' })
  const [opacity, setOpacity] = useState('100')
  const [angle, setAngle] = useState('0')
  const field = (k) => <Input size="md" className="min-w-0 flex-1" prefix={k} value={box[k]} onCommit={(v) => setBox({ ...box, [k]: v })} aria-label={k} />
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <InputGroup variant="linked" link={false}>{field('X')}{field('Y')}</InputGroup>
      <InputGroup variant="linked" link={false}>{field('W')}{field('H')}</InputGroup>
      <InputGroup variant="linked" link={false}>
        <Input size="md" className="min-w-0 flex-1" iconLeft="opacity" value={opacity} unit="%" onCommit={setOpacity} aria-label="Opacity" />
        <Input size="md" className="min-w-0 flex-1" iconLeft="angle" value={angle} unit="°" onCommit={setAngle} aria-label="Angle" />
      </InputGroup>
    </div>
  )
}
