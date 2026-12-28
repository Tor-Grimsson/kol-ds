import { Button } from '@kolkrabbi/kol-component'
import { TerminalRail, toggleTerminal } from '@kolkrabbi/kol-terminal'
import '@kolkrabbi/kol-terminal/kol-terminal.css'

export default function Example() {
  return (
    <>
      <Button size="md" variant="primary" onClick={() => toggleTerminal(true)}>Open the terminal</Button>
      <TerminalRail storageKey="kol-showcase-cli" />
    </>
  )
}
