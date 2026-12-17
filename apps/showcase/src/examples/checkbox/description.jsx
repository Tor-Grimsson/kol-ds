import { useState } from 'react'
import { Checkbox } from '@kolkrabbi/kol-component'

export const title = 'Description'
export const text = 'Say what the choice means with `description`.'

export default function CheckboxDescription() {
  const [on, setOn] = useState(true)
  return (
    <Checkbox
      className="max-w-sm"
      label="Keep the originals"
      description="Every picture is saved twice, once as you uploaded it. This uses more space."
      checked={on}
      onChange={setOn}
    />
  )
}
