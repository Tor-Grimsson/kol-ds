import { useState } from 'react'
import { FieldDescription, FieldLegend, FieldSet, RadioGroup } from '@kolkrabbi/kol-component'

export const title = 'Choice cards'
export const text = 'Each option on its own card, under one name.'

const PLANS = [
  { value: 'month', label: 'Monthly', description: '12 € a month.' },
  { value: 'year', label: 'Yearly', description: '120 € a year, two months free.' },
]

export default function FieldChoice() {
  const [plan, setPlan] = useState('month')
  return (
    <FieldSet className="w-full max-w-xs">
      <FieldLegend>Billing</FieldLegend>
      <FieldDescription>You can change it at any time.</FieldDescription>
      <RadioGroup
        aria-label="Billing"
        options={PLANS}
        value={plan}
        onChange={setPlan}
        className="gap-2 [&>label]:w-full [&>label]:rounded-[12px] [&>label]:bg-(--kol-state-rest) [&>label]:p-3 [&>label.is-active]:bg-(--kol-state-on)"
      />
    </FieldSet>
  )
}
