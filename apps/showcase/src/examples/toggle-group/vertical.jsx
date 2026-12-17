import { useState } from 'react'
import { ToggleGroup } from '@kolkrabbi/kol-component'

export const title = 'Vertical'

const RANGES = ['Day', 'Week', 'Month'].map((label) => ({ value: label, label }))

export default function ToggleGroupVertical() {
  const [range, setRange] = useState('Day')
  return <ToggleGroup size="md" vertical ariaLabel="Range" options={RANGES} value={range} onChange={setRange} />
}
