import { useState } from 'react'
import { Button, FieldPair, Input, LabeledControlSection } from '@kolkrabbi/kol-component'

export const title = 'A text style in use'
export const text = 'The name of the style a text has, in a `readOnly` field: a sample of it in `slotLeft`, its size as the `suffix`, and a button beside it that lets the style go.'

export default function Example() {
  const [style, setStyle] = useState({ name: 'Heading', size: 32, weight: 600 })
  return (
    <div className="w-60" data-rail="right">
      <LabeledControlSection variant="editor" label="Typography">
        {style ? (
          <FieldPair size="xs" span
            first={<Input size="xs" readOnly aria-label="Text style" className="min-w-0 flex-1" value={style.name} suffix={style.size}
              slotLeft={<span aria-hidden="true" style={{ fontFamily: 'var(--kol-font-family-sans)', fontWeight: style.weight }}>Ag</span>} />}
            trailing={<Button iconOnly="link" aria-label="Detach style" onClick={() => setStyle(null)} />} />
        ) : <Button variant="primary" onClick={() => setStyle({ name: 'Heading', size: 32, weight: 600 })}>Apply Heading</Button>}
      </LabeledControlSection>
    </div>
  )
}
