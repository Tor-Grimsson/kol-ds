import { useState } from 'react'
import { LabeledControl, Textarea } from '@kolkrabbi/kol-component'

export const title = 'Textarea'
export const text = 'A label over it and a line under it.'

export default function Example() {
  const [bio, setBio] = useState('')
  return (
    <LabeledControl size="md" className="w-full max-w-sm" label="About you" description="A few lines for your profile page.">
      <Textarea size="md" placeholder="I draw letters for a living." value={bio} onChange={(e) => setBio(e.target.value)} />
    </LabeledControl>
  )
}
