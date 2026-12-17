import { useState } from 'react'
import { InputMode } from '@kolkrabbi/kol-component'

export const title = 'InputMode'
export const text = 'An Input with a menu at its end, for a value that also has a mode.'

export default function InputInputMode() {
  const [width, setWidth] = useState('320')
  const [mode, setMode] = useState('Fixed')
  return (
    <InputMode size="md" width={160} prefix="W" value={width} onCommit={setWidth} modes={['Fixed', 'Hug', 'Fill']} mode={mode} onModeChange={setMode} aria-label="Width" />
  )
}
