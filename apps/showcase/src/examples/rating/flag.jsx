import { useState } from 'react'
import { RatingFlag } from '@kolkrabbi/kol-component'

export const title = 'Flag'
export const text = 'A press goes from no flag to picked, then rejected, then back. The value is `pick`, `reject` or `null`.'

export default function Example() {
  const [value, setValue] = useState('pick')
  return <RatingFlag value={value} onChange={setValue} />
}
