import { useState } from 'react'
import { FieldLegend, FieldSet, Input, LabeledControl } from '@kolkrabbi/kol-component'

export const title = 'Set, beside'
export const text = 'A set under its legend, each label left of its control, for settings.'

export default function Example() {
  const [w, setW] = useState('1280')
  const [h, setH] = useState('720')
  return (
    <FieldSet className="w-full max-w-xs">
      <FieldLegend>Canvas</FieldLegend>
      <p className="kol-field-note m-0">The size new files open at.</p>
      <LabeledControl size="md" horizontal labelWidth={64} label="Width">
        <Input size="md" width="100%" value={w} onChange={(e) => setW(e.target.value)} unit="px" />
      </LabeledControl>
      <LabeledControl size="md" horizontal labelWidth={64} label="Height">
        <Input size="md" width="100%" value={h} onChange={(e) => setH(e.target.value)} unit="px" />
      </LabeledControl>
    </FieldSet>
  )
}
