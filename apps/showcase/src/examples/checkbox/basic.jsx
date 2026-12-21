import { useState } from 'react'
import { Checkbox } from '@kolkrabbi/kol-component'

export default function Example() {
  const [on, setOn] = useState(false)
  return <Checkbox label="Send me news" checked={on} onChange={setOn} />
}
