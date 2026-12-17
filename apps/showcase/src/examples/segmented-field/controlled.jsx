import { useState } from 'react'
import { SegmentedField } from '@kolkrabbi/kol-component'

export const title = 'Controlled'
export const text = 'Hold the code with `value` and `onChange`.'

export default function SegmentedFieldControlled() {
  const [code, setCode] = useState('')
  return (
    <div className="flex flex-col items-center gap-3">
      <SegmentedField digits value={code} onChange={setCode} size="lg" aria-label="Sign-in code" />
      <p className="kol-field-description m-0">{code ? `You typed ${code}` : 'Type the code.'}</p>
    </div>
  )
}
