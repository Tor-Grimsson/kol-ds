import { useState } from 'react'
import { RadioGroup } from '@kolkrabbi/kol-component'

export const title = 'Disabled'
export const text = 'Turn off one option with its own `disabled`, or the whole group.'

export default function RadioGroupDisabled() {
  const [v, setV] = useState('screen')
  return <RadioGroup aria-label="Colour" options={[{ value: 'screen', label: 'Screen' }, { value: 'print', label: 'Print', disabled: true }]} value={v} onChange={setV} />
}
