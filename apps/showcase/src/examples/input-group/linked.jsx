import { useState } from 'react'
import { Input, InputGroup, Toggle } from '@kolkrabbi/kol-component'

export const title = 'Linked'
export const text = 'A bridge between two fields while one follows the other.'

export default function Example() {
  const [box, setBox] = useState([612, 408])
  const [link, setLink] = useState(true)
  const width = (text) => { const w = parseInt(text, 10); if (w > 0) setBox(([was, h]) => [w, link ? Math.round((w * h) / was) : h]) }
  const height = (text) => { const h = parseInt(text, 10); if (h > 0) setBox(([w, was]) => [link ? Math.round((h * w) / was) : w, h]) }
  return (
    <div className="flex items-center gap-2">
      <InputGroup variant="linked" link={link} aria-label="Size">
        <Input size="md" prefix="W" aria-label="Width" value={box[0]} onCommit={width} className="w-24" />
        <Input size="md" prefix="H" aria-label="Height" value={box[1]} onCommit={height} className="w-24" />
      </InputGroup>
      <Toggle size="md" icon="aspect-ratio" label="Keep the ratio" pressed={link} onChange={setLink} />
    </div>
  )
}
