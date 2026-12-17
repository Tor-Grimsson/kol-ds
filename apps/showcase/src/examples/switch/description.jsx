import { useState } from 'react'
import { Switch } from '@kolkrabbi/kol-component'

export const title = 'Description'
export const text = 'With a `description` the words come first and the switch sits at the end of the row.'

export default function SwitchDescription() {
  const [on, setOn] = useState(true)
  return (
    <Switch
      className="w-full max-w-sm"
      label="Sync across devices"
      description="Your layout follows you to every computer you sign in on."
      checked={on}
      onChange={setOn}
    />
  )
}
