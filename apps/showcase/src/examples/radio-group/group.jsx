import { useState } from 'react'
import { FieldDescription, FieldLegend, FieldSet, RadioGroup } from '@kolkrabbi/kol-component'

export const title = 'Group'
export const text = 'Put a name over the choices with FieldSet.'

export default function RadioGroupGroup() {
  const [format, setFormat] = useState('png')
  return (
    <FieldSet>
      <FieldLegend>Format</FieldLegend>
      <FieldDescription>PNG keeps the clear parts clear.</FieldDescription>
      <RadioGroup aria-label="Format" options={[{ value: 'png', label: 'PNG' }, { value: 'jpg', label: 'JPG' }, { value: 'svg', label: 'SVG' }]} value={format} onChange={setFormat} />
    </FieldSet>
  )
}
