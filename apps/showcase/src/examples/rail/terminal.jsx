import { Button } from '@kolkrabbi/kol-component'
import { TerminalRail, toggleTerminal } from '@kolkrabbi/kol-terminal'
import '@kolkrabbi/kol-terminal/kol-terminal.css'

export const title = 'Terminal'
export const text = 'The command line is its own rail, `TerminalRail` from kol-terminal: it pushes the page from md up, its grip drags the width, and Escape stays with the shell. Option+L opens and closes it.'

export default function Example() {
  return (
    <>
      <Button size="md" variant="primary" onClick={() => toggleTerminal(true)}>Open the terminal</Button>
      <TerminalRail storageKey="kol-showcase-cli" />
    </>
  )
}
