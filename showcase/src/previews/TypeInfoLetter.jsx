import { useState } from 'react'
import { TypeInfoLetter } from '@kolkrabbi/kol-component'

/* The type lab's letter box (kol-fxr's, plan-2026-12-09-fxr-forks-home 3.10): L, W and R take a caret and commit on
   Enter; the numbers live here, as a host would hold them */
export default function TypeInfoLetterPreview() {
  const [m, setM] = useState({ lsb: 40, width: 443, rsb: 38 })
  const set = (k) => (v) => setM((o) => ({ ...o, [k]: v }))
  return <TypeInfoLetter name="h" unicode="0068" {...m} numbers={{ setLsb: set('lsb'), setWidth: set('width'), setRsb: set('rsb') }} />
}
