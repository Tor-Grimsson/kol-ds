import { useState } from 'react'
import { Output } from '@kolkrabbi/kol-component'

export const title = 'Pressed and picked'
export const text = 'With `onClick` it is a button, and `selected` marks the picked one.'

const PICTURES = [['Harbour', 'tt-01'], ['Mole', 'tt-02'], ['Breakwater', 'tt-03']]

export default function Example() {
  const [picked, setPicked] = useState('Harbour')
  return (
    <div className="grid w-full max-w-md grid-cols-3 gap-2">
      {PICTURES.map(([name, file]) => <Output key={name} src={`/samples/photos/${file}.jpg`} fit="cover" caption={name} selected={picked === name} onClick={() => setPicked(name)} />)}
    </div>
  )
}
