import { useState } from 'react'
import { TypeInfoSelection } from '@kolkrabbi/kol-component'

export default function TypeInfoSelectionPreview() {
  const [box, setBox] = useState({ x0: 68, y0: -1, x1: 371, y1: 684 })
  return <TypeInfoSelection box={box} points={7} picked={2} contours={2} distance={685} onBox={setBox} />
}
