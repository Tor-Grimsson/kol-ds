import { useState } from 'react'
import { Box, KeyBar, Tabs } from '@kolkrabbi/kol-terminal'
import '@kolkrabbi/kol-terminal/kol-terminal.css'

export const title = 'Tabs'
export const text = 'Tabs in a Box, and a KeyBar for the keys. `accent` lights the border of a Box.'

const VIEWS = [
  { id: 'help', label: 'Commands', keys: [['help', 'every command'], ['theme', 'the themes'], ['tetris', 'play Tetris']] },
  { id: 'keys', label: 'Keys', keys: [['Option+F', 'whole screen'], ['Tab', 'complete'], ['Ctrl+C', 'stop']] },
]

export default function Example() {
  const [active, setActive] = useState('help')
  const view = VIEWS.find((v) => v.id === active)
  return (
    <div className="kol-terminal" data-variant="inline" data-open="true">
      <div className="kol-terminal-body flex flex-col gap-3">
        <Box title="kolkrabbi"><Tabs items={VIEWS} active={active} onPick={setActive} /></Box>
        <Box title={view.label} accent><KeyBar keys={view.keys} /></Box>
      </div>
    </div>
  )
}
