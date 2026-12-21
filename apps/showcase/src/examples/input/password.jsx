import { useState } from 'react'
import { Input, LabeledControl } from '@kolkrabbi/kol-component'

export const title = 'Password'

export default function Example() {
  const [pw, setPw] = useState('')
  return (
    <LabeledControl size="md" className="w-full max-w-xs" label="Password" description="At least 12 letters.">
      <Input type="password" size="md" width="100%" value={pw} onChange={(e) => setPw(e.target.value)} />
    </LabeledControl>
  )
}
