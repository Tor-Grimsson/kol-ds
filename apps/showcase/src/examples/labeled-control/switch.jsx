import { useState } from 'react'
import { LabeledControl, Switch } from '@kolkrabbi/kol-component'

export const title = 'Switch'
export const text = 'In a row: the words first, the switch at the end.'

export default function Example() {
  const [on, setOn] = useState(false)
  return (
    <LabeledControl size="md" align="end" label="Two-step sign-in" className="w-full max-w-xs">
      <Switch checked={on} onChange={setOn} />
    </LabeledControl>
  )
}
