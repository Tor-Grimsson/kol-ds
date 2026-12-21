import { useState } from 'react'
import { Toggle } from '@kolkrabbi/kol-component'

export default function Example() {
  const [on, setOn] = useState(false)
  return <Toggle size="md" variant="primary" icon="bookmark" pressed={on} onChange={setOn}>Bookmark</Toggle>
}
