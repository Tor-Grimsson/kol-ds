import { useState } from 'react'
import { FieldLegend, FieldSet, RadioGroup } from '@kolkrabbi/kol-component'

export const title = 'Group'
export const text = 'Put a name over the choices with FieldSet.'

export default function Example() {
  const [format, setFormat] = useState('png')
  return (
    <FieldSet>
      <FieldLegend>Format</FieldLegend>
      <p className="kol-field-note m-0">PNG keeps the clear parts clear.</p>
      <RadioGroup aria-label="Format" options={[{ value: 'png', label: 'PNG' }, { value: 'jpg', label: 'JPG' }, { value: 'svg', label: 'SVG' }]} value={format} onChange={setFormat} />
    </FieldSet>
  )
}
