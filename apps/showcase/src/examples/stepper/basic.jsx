import { useState } from 'react'
import { Stepper } from '@kolkrabbi/kol-component'

export default function Example() {
  const [n, setN] = useState(4)
  return <Stepper size="md" value={n} onChange={(e) => setN(e.target.value)} min={0} max={10} aria-label="Columns" />
}
