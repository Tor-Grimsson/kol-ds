import { useState } from 'react'
import { Input, LabeledControl } from '@kolkrabbi/kol-component'

export default function Example() {
  const [key, setKey] = useState('')
  return (
    <LabeledControl size="md" className="w-full max-w-xs" label="API Key" description="Your API key is encrypted and stored securely.">
      <Input type="password" size="md" width="100%" placeholder="sk-..." value={key} onChange={(e) => setKey(e.target.value)} />
    </LabeledControl>
  )
}
