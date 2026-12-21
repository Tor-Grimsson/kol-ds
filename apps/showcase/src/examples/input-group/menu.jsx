import { useState } from 'react'
import { Button, Input, InputGroup, Menu } from '@kolkrabbi/kol-component'

export const title = 'With a menu'
export const text = 'A Button at the end opens a Menu, for a value that also has a mode. The mode can stand there as a word.'

const MODES = ['Fixed', 'Hug', 'Fill']

export default function Example() {
  const [width, setWidth] = useState('320')
  const [mode, setMode] = useState('Fixed')
  return (
    <InputGroup aria-label="Width" className="w-40">
      <Input size="md" prefix="W" aria-label="Width" value={width} onCommit={setWidth} className="min-w-0 flex-1" />
      <Menu size="md" align="end" aria-label="Width mode" items={MODES.map((label) => ({ label, checked: label === mode, onClick: () => setMode(label) }))}
        trigger={({ props }) => (mode === 'Fixed'
          ? <Button variant="primary" size="md" iconOnly="chevron-down" aria-label={mode} {...props} />
          : <Button size="md" {...props}>{mode}</Button>)} />
    </InputGroup>
  )
}
