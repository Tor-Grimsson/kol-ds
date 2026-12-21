import { useState } from 'react'
import { Input, InputGroup } from '@kolkrabbi/kol-component'

export const title = 'Joined'
export const text = 'Two fields as one, such as a color and its opacity.'

export default function Example() {
  const [color, setColor] = useState('9437FF')
  const [opacity, setOpacity] = useState('80')
  return (
    <InputGroup aria-label="Fill">
      <Input size="md" aria-label="Color" value={color} onCommit={setColor} className="w-28" />
      <Input size="md" aria-label="Opacity" suffix="%" value={opacity} onCommit={setOpacity} className="w-18" />
    </InputGroup>
  )
}
