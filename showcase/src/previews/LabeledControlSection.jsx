import { useState } from 'react'
import { LabeledControlSection, LabeledControl, Slider, Input } from '@kolkrabbi/kol-component'

export const stage = 'sm'

export const variants = ['default', 'editor', 'inspector']

export default function ControlSectionPreview({ variant = 'default' }) {
  const [n, setN] = useState(8)
  const [hex, setHex] = useState('AD5038')
  return (
    <LabeledControlSection variant={variant} label="Layout">
      <LabeledControl label="Columns">
        <Slider min={1} max={32} value={n} onChange={setN} />
      </LabeledControl>
      <LabeledControl label="Colour">
        <Input prefix="#" value={hex} onChange={(e) => setHex(e.target.value)} chars={6} />
      </LabeledControl>
    </LabeledControlSection>
  )
}
