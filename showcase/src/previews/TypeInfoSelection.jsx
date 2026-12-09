import { useState } from 'react'
import { TypeInfoSelection } from '@kolkrabbi/kol-component'

/* The type lab's selection box (kol-fxr's, plan-2026-12-09-fxr-forks-home 3.10): the origin picker, X, Y, width and
   height round it, the points and those picked, the distance with two picked; the box lives here */
export default function TypeInfoSelectionPreview() {
  const [box, setBox] = useState({ x0: 68, y0: -1, x1: 371, y1: 684 })
  return <TypeInfoSelection box={box} points={7} picked={2} contours={2} distance={685} onBox={setBox} />
}
