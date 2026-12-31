import { useState } from 'react'
import { Button, ColorInputRow, LabeledControlSection } from '@kolkrabbi/kol-component'

export const title = 'A paint that is not a colour'
export const text = 'A picture, a gradient or a pattern is the same row as a hex: `paint` hands its name and its small picture. The name is pressed to open it.'

const PICTURE = { backgroundImage: 'linear-gradient(135deg, #e07a3a 0 50%, #2c3e8f 50% 100%)' }

export default function Example() {
  const [lit, setLit] = useState(false)
  const [a, setA] = useState(20)
  const [hex, setHex] = useState('#ffffff')
  const [b, setB] = useState(10)
  const acts = (
    <>
      <Button iconOnly="eye-on" aria-label="Hide" />
      <Button iconOnly="minus" aria-label="Remove" />
    </>
  )
  return (
    <div className="w-60">
      <LabeledControlSection title="Fill">
        <ColorInputRow variant="joined" label="Fill" paint={{ name: 'Image', swatch: PICTURE, kind: 'Image' }} lit={lit} onSwatch={() => setLit((o) => !o)} opacity={a} onOpacity={setA} actions={acts} />
        <ColorInputRow variant="joined" label="Fill" value={hex} onChange={setHex} opacity={b} onOpacity={setB} actions={acts} />
      </LabeledControlSection>
    </div>
  )
}
