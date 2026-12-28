import { Button } from '@kolkrabbi/kol-component'
import { TerminalRail, toggleTerminal } from '@kolkrabbi/kol-terminal'
import '@kolkrabbi/kol-terminal/kol-terminal.css'

export const text = 'The command line, `TerminalRail` from kol-terminal: a window in the middle of the screen, and Escape stays with the shell. Option+L opens and closes it.'

export default function Terminal() {
  return (
    <div className="flex h-screen items-center justify-center">
      <Button size="md" variant="primary" onClick={() => toggleTerminal(true)}>Open the terminal</Button>
      <TerminalRail storageKey="kol-showcase-cli" />
    </div>
  )
}
