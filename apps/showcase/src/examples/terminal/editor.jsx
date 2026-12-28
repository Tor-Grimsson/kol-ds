import { useState } from 'react'
import { Button } from '@kolkrabbi/kol-component'
import { TerminalEditor } from '@kolkrabbi/kol-terminal'
import '@kolkrabbi/kol-terminal/kol-terminal.css'

export const title = 'Editor'
export const text = 'TerminalEditor opens a file over the terminal. `done` gets the text on save and `null` on leave.'
export const height = 384

export default function Example() {
  const [text, setText] = useState('# notes\n\nBuy strings.\nTune the piano.')
  const [open, setOpen] = useState(false)
  const done = (next) => {
    if (next !== null) setText(next)
    setOpen(false)
  }
  if (!open) return <Button size="md" onClick={() => setOpen(true)}>Edit notes.md</Button>
  return (
    <div className="h-72 w-full">
      <div className="kol-terminal" data-variant="inline" data-open="true">
        <TerminalEditor name="notes.md" text={text} done={done} />
      </div>
    </div>
  )
}
