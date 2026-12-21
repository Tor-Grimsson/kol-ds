import { useState } from 'react'
import { Button, Input, InputGroup } from '@kolkrabbi/kol-component'

export const title = 'With a button'
export const text = 'A Button of the same size joins the field.'

export default function Example() {
  const [email, setEmail] = useState('')
  return (
    <InputGroup aria-label="Invite">
      <Input size="md" type="email" aria-label="Email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-48" />
      <Button variant="primary" size="md" onClick={() => setEmail('')}>Invite</Button>
    </InputGroup>
  )
}
