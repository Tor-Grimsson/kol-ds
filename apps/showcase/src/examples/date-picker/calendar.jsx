import { useState } from 'react'
import { Calendar } from '@kolkrabbi/kol-component'

export const title = 'The month on its own'
export const text = 'The month inside the picker, on its own. Arrow keys move between days, Page Up and Page Down between months, and Enter picks.'
export const height = 384

export default function DatePickerCalendar() {
  const [date, setDate] = useState('2026-12-16')
  return <Calendar today="2026-12-16" value={date} onChange={setDate} />
}
