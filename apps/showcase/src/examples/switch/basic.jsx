import { useState } from 'react'
import { Switch } from '@kolkrabbi/kol-component'

export default function SwitchBasic() {
  const [on, setOn] = useState(false)
  return <Switch label="Autosave" checked={on} onChange={setOn} />
}
