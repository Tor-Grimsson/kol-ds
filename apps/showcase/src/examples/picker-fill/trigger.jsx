import { useState } from 'react'
import { PickerFill } from '@kolkrabbi/kol-component'

export const title = 'Trigger'
export const text = 'Open the picker from your own words or drawing with `trigger`.'

export default function Example() {
  const [color, setColor] = useState('#F2C14E')
  return (
    <PickerFill label="Highlight" color={color} onChange={({ value }) => setColor(value)} placement="bottom-start"
      trigger={<span className="kol-field-label underline underline-offset-4">Edit color</span>} />
  )
}
