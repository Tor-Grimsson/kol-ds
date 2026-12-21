import { useState } from 'react'
import { Switch } from '@kolkrabbi/kol-component'

export default function Example() {
  const [on, setOn] = useState(false)
  return <Switch label="Autosave" checked={on} onChange={setOn} />
}
