import { useState } from 'react'
import { Rating } from '@kolkrabbi/kol-component'

export const title = 'Stars'
export const text = 'Press a star to set it, and press it again to clear it. The arrow keys move it by one, and 0 to 5 set it.'

export default function Example() {
  const [value, setValue] = useState(3)
  return <Rating value={value} onChange={setValue} />
}
