import { useState } from 'react'
import { TypeInfoSelection } from '@kolkrabbi/kol-component'

export default function Example() {
  const [box, setBox] = useState({ x0: 80, y0: 0, x1: 620, y1: 700 })
  return <TypeInfoSelection box={box} points={12} picked={4} contours={1} onBox={setBox} />
}
