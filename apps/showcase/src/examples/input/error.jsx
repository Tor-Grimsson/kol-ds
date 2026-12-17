import { useState } from 'react'
import { Input } from '@kolkrabbi/kol-component'

export const title = 'Error'
export const text = 'Pass `error` a message and it shows under the field.'

export default function InputError() {
  const [value, setValue] = useState('nora@')

  return (
    <div className="w-full max-w-xs">
      <Input
        error="Enter an email address"
        placeholder="Email"
        aria-label="Email"
        size="md"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
    </div>
  )
}
