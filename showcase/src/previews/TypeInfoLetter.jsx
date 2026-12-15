import { useState } from 'react'
import { TypeInfoLetter } from '@kolkrabbi/kol-component'

export default function TypeInfoLetterPreview() {
  const [m, setM] = useState({ lsb: 40, width: 443, rsb: 38 })
  const set = (k) => (v) => setM((o) => ({ ...o, [k]: v }))
  return <TypeInfoLetter name="h" unicode="0068" {...m} numbers={{ setLsb: set('lsb'), setWidth: set('width'), setRsb: set('rsb') }} />
}
