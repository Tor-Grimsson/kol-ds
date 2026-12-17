import { useState } from 'react'
import { Field, FieldDescription, FieldLabel, FieldLegend, FieldSet, Input } from '@kolkrabbi/kol-component'

export const title = 'Set, beside'
export const text = 'A set under its legend, each label left of its control, for settings.'

export default function FieldBeside() {
  const [w, setW] = useState('1280')
  const [h, setH] = useState('720')
  return (
    <FieldSet className="w-full max-w-xs">
      <FieldLegend>Canvas</FieldLegend>
      <FieldDescription>The size new files open at.</FieldDescription>
      <Field orientation="horizontal">
        <FieldLabel className="w-16 shrink-0">Width</FieldLabel>
        <Input size="md" width="100%" value={w} onChange={(e) => setW(e.target.value)} unit="px" />
      </Field>
      <Field orientation="horizontal">
        <FieldLabel className="w-16 shrink-0">Height</FieldLabel>
        <Input size="md" width="100%" value={h} onChange={(e) => setH(e.target.value)} unit="px" />
      </Field>
    </FieldSet>
  )
}
