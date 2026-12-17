import { useState } from 'react'
import { Field, FieldDescription, FieldLabel, Input } from '@kolkrabbi/kol-component'

export default function InputBasic() {
  const [key, setKey] = useState('')
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>API Key</FieldLabel>
      <Input type="password" size="md" width="100%" placeholder="sk-..." value={key} onChange={(e) => setKey(e.target.value)} />
      <FieldDescription>Your API key is encrypted and stored securely.</FieldDescription>
    </Field>
  )
}
