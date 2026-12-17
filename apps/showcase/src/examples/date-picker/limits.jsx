import { useState } from 'react'
import { Calendar } from '@kolkrabbi/kol-component'

export const title = 'Limits'
export const text = 'Days before `min` and after `max` cannot be picked, and the arrows stop at their months. DatePicker takes the same two.'
export const height = 384

export default function DatePickerLimits() {
  const [date, setDate] = useState('2026-12-16')
  return <Calendar today="2026-12-16" min="2026-12-07" max="2027-01-15" value={date} onChange={setDate} />
}
