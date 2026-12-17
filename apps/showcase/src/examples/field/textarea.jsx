import { useState } from 'react'
import { Field, FieldDescription, FieldLabel, Textarea } from '@kolkrabbi/kol-component'

export const title = 'Textarea'
export const text = 'A label over it and a line under it.'

export default function FieldTextarea() {
  const [bio, setBio] = useState('')
  return (
    <Field className="w-full max-w-sm">
      <FieldLabel>About you</FieldLabel>
      <Textarea size="md" placeholder="I draw letters for a living." value={bio} onChange={(e) => setBio(e.target.value)} />
      <FieldDescription>A few lines for your profile page.</FieldDescription>
    </Field>
  )
}
