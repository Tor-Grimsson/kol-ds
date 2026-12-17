import { useState } from 'react'
import { Field, FieldDescription, FieldLabel, PasswordInput } from '@kolkrabbi/kol-component'

export const title = 'PasswordInput'

export default function PasswordInputBasic() {
  const [pw, setPw] = useState('')
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>Password</FieldLabel>
      <PasswordInput size="md" width="100%" value={pw} onChange={(e) => setPw(e.target.value)} />
      <FieldDescription>At least 12 letters.</FieldDescription>
    </Field>
  )
}
