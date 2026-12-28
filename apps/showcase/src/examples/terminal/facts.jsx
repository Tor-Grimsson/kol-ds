import { useState } from 'react'
import { Actions, Box, Facts } from '@kolkrabbi/kol-terminal'
import '@kolkrabbi/kol-terminal/kol-terminal.css'

export const title = 'Facts'
export const text = 'Facts lines up names and values, and `on` as the third word lights one. Actions gives `onRun` the command of the row you press.'

const ACTIONS = [
  { key: 'help', label: 'every command', run: 'help' },
  { key: 'keys', label: 'every key', run: 'keys' },
  { key: 'theme', label: 'the themes', run: 'theme' },
]

export default function Example() {
  const [ran, setRan] = useState('-')
  return (
    <div className="kol-terminal" data-variant="inline" data-open="true">
      <div className="kol-terminal-body grid gap-3 sm:grid-cols-2">
        <Box title="Status"><Facts rows={[['Theme', 'KOL'], ['Commands', '64'], ['Last run', ran, 'on']]} /></Box>
        <Box title="Quick actions"><Actions items={ACTIONS} onRun={setRan} /></Box>
      </div>
    </div>
  )
}
