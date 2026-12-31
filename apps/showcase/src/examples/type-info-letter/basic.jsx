import { useState } from 'react'
import { TypeInfoLetter } from '@kolkrabbi/kol-component'

export default function Example() {
  const [m, setM] = useState({ lsb: 80, width: 700, rsb: 80 })
  return <TypeInfoLetter name="H" unicode="0048" {...m} numbers={{ setLsb: (lsb) => setM({ ...m, lsb }), setWidth: (width) => setM({ ...m, width }), setRsb: (rsb) => setM({ ...m, rsb }) }} />
}
