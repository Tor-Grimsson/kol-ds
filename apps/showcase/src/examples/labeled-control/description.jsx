import { useState } from 'react'
import { Input, LabeledControl } from '@kolkrabbi/kol-component'

export const title = 'Help'
export const text = 'A line under the control, read out with it.'

export default function Example() {
  const [v, setV] = useState('')
  return (
    <LabeledControl size="md" className="w-full max-w-xs" label="Username" description="Letters and numbers, 3 to 20 of them.">
      <Input size="md" width="100%" value={v} onChange={(e) => setV(e.target.value)} placeholder="nora" />
    </LabeledControl>
  )
}
