import { useState } from 'react'
import { FieldDescription, FieldLegend, FieldSet, RadioGroup } from '@kolkrabbi/kol-component'

export const title = 'Radio'
export const text = 'A set names the choices; the group under it holds them.'

const PLANS = [
  { value: 'month', label: 'Monthly' },
  { value: 'year', label: 'Yearly' },
  { value: 'once', label: 'Once, for good' },
]

export default function FieldRadio() {
  const [plan, setPlan] = useState('month')
  return (
    <FieldSet className="w-full max-w-xs">
      <FieldLegend>Plan</FieldLegend>
      <FieldDescription>A year costs ten months.</FieldDescription>
      <RadioGroup aria-label="Plan" options={PLANS} value={plan} onChange={setPlan} />
    </FieldSet>
  )
}
