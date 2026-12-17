import { useState } from 'react'
import { RadioGroup } from '@kolkrabbi/kol-component'

export const title = 'Description'
export const text = 'Give an option a `description` to say what it does.'

const PLANS = [
  { value: 'files', label: 'Only files', description: 'Pictures and documents, not your settings.' },
  { value: 'all', label: 'Everything', description: 'Files, settings and the history of each file.' },
]

export default function RadioGroupDescription() {
  const [plan, setPlan] = useState('files')
  return <RadioGroup className="max-w-sm" aria-label="What to back up" options={PLANS} value={plan} onChange={setPlan} />
}
