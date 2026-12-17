import { useState } from 'react'
import { DatePicker } from '@kolkrabbi/kol-component'

export const height = 384

export default function DatePickerBasic() {
  const [date, setDate] = useState(null)
  return (
    <div className="flex h-[320px] w-full items-start justify-center">
      <DatePicker size="md" align="start" date={date} onDate={setDate} />
    </div>
  )
}
