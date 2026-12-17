import { useState } from 'react'
import { Calendar } from '@kolkrabbi/kol-component'

export const title = 'Disabled days'
export const text = 'Pass a function to `disabled` to lock single days, here the weekends.'
export const height = 384

const weekend = (d) => d.getDay() === 0 || d.getDay() === 6

export default function DatePickerDisabledDays() {
  const [date, setDate] = useState('2026-12-16')
  return <Calendar today="2026-12-16" defaultMonth="2026-12" disabled={weekend} value={date} onChange={setDate} />
}
