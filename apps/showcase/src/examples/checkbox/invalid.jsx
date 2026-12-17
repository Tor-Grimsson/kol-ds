import { useState } from 'react'
import { Checkbox } from '@kolkrabbi/kol-component'

export const title = 'Invalid'
export const text = 'Pass `invalid` when a box has to be ticked and is not.'

export default function CheckboxInvalid() {
  const [on, setOn] = useState(false)
  return <Checkbox label="I have the rights to this font" invalid={!on} checked={on} onChange={setOn} />
}
