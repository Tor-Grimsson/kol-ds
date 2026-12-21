import { useState } from 'react'
import { Stepper } from '@kolkrabbi/kol-component'

export const title = 'Plus and minus'

export default function Example() {
  const [n, setN] = useState(2)
  return <Stepper size="md" icons={['minus', 'plus']} labels={['Fewer copies', 'More copies']} aria-label="Copies" value={n} min={1} max={20} onChange={(e) => setN(e.target.value)} />
}
