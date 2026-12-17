import { useState } from 'react'
import { RadioGroup } from '@kolkrabbi/kol-component'

export default function RadioGroupBasic() {
  const [spacing, setSpacing] = useState('Normal')
  return <RadioGroup aria-label="Spacing" options={['Tight', 'Normal', 'Loose']} value={spacing} onChange={setSpacing} />
}
