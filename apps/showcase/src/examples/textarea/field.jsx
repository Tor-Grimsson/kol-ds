import { useState } from 'react'
import { LabeledControl, Textarea } from '@kolkrabbi/kol-component'

export const title = 'With a label'
export const text = 'A label over it and a line under it, with `Field`.'

export default function Example() {
  const [bio, setBio] = useState('')
  return (
    <LabeledControl size="md" className="w-full max-w-sm" label="About you" description="A few lines for your profile page.">
      <Textarea placeholder="I draw letters for a living." value={bio} onChange={(e) => setBio(e.target.value)} />
    </LabeledControl>
  )
}
