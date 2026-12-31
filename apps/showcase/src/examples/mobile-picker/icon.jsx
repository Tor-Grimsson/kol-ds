import { useState } from 'react'
import { MobilePicker } from '@kolkrabbi/kol-shell'

export const title = 'Icon'
export const text = 'With an icon the press is that icon alone.'

const YEARS = ['All time', '2026', '2025', '2024'].map((y) => ({ value: y, label: y }))

export default function Example() {
  const [year, setYear] = useState('All time')
  return <div data-density="phone"><MobilePicker icon="calendar" label="Period" options={YEARS} value={year} onPick={setYear} /></div>
}
