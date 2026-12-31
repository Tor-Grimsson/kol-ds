import { useState } from 'react'
import { ColorLabel } from '@kolkrabbi/kol-component'

export const title = 'Color label'
export const text = 'The dot opens a menu of the five colors and None.'

export default function Example() {
  const [value, setValue] = useState('green')
  return <ColorLabel value={value} onChange={setValue} />
}
