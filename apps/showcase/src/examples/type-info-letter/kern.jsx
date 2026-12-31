import { useState } from 'react'
import { TypeInfoLetter } from '@kolkrabbi/kol-component'

export const title = 'Kern'
export const text = 'With the caret between two letters, the pair and its kern under the width.'

export default function Example() {
  const [kern, setKern] = useState(-20)
  return <TypeInfoLetter name="v" unicode="0076" lsb={12} width={480} rsb={12} pair="h v" kern={kern} onKern={setKern} />
}
