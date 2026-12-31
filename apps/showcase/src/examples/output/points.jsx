import { useState } from 'react'
import { Output } from '@kolkrabbi/kol-component'
import { Dots, dotStart } from '../../samples/windows.jsx'

export const title = 'Points'
export const text = 'Marks on the picture, dragged by hand. One with a radius has a ring that resizes it.'

export default function Example() {
  const [points, setPoints] = useState(dotStart.lights)
  return (
    <Output className="w-56" points={points} onPoints={setPoints} caption="Lights">
      <Dots {...dotStart} lights={points} />
    </Output>
  )
}
