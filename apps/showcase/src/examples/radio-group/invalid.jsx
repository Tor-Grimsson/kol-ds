import { useState } from 'react'
import { RadioGroup } from '@kolkrabbi/kol-component'

export const title = 'Invalid'
export const text = 'Pass `invalid` when a pick has to be made and is not.'

export default function RadioGroupInvalid() {
  const [v, setV] = useState()
  return <RadioGroup aria-label="Licence" invalid={!v} options={['Desktop', 'Web', 'App']} value={v} onChange={setV} />
}
