import { useState } from 'react'
import { ToggleGroup } from '@kolkrabbi/kol-component'

export const title = 'Track'
export const text = 'One bar with the choice lit inside it. Use it in the rail of a tool.'

const RANGES = ['Day', 'Week', 'Month'].map((label) => ({ value: label, label }))

export default function ToggleGroupTrack() {
  const [range, setRange] = useState('Day')
  return <ToggleGroup track size="md" className="w-full max-w-64" ariaLabel="Range" options={RANGES} value={range} onChange={setRange} />
}
