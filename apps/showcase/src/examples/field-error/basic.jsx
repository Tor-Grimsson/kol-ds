import { useState } from 'react'
import { Button, FieldError, Input, LabeledControl } from '@kolkrabbi/kol-component'

export default function Example() {
  const [name, setName] = useState('Loop')
  const [failed, setFailed] = useState('The clip could not be written. Try a smaller size.')
  return (
    <div className="flex w-full max-w-xs flex-col items-start gap-4">
      <LabeledControl size="md" label="File name" className="w-full">
        <Input size="md" width="100%" value={name} onChange={(e) => { setName(e.target.value); setFailed(null) }} />
      </LabeledControl>
      {failed && <FieldError>{failed}</FieldError>}
      <Button size="md" variant="primary" iconLeft="download" onClick={() => setFailed('The clip could not be written. Try a smaller size.')}>Export</Button>
    </div>
  )
}
