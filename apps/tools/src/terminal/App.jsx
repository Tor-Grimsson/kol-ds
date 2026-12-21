import { TerminalRail, toggleTerminal } from '@kolkrabbi/kol-terminal'
import { Button } from '@kolkrabbi/kol-component'
import '@kolkrabbi/kol-terminal/kol-terminal.css'

const programs = {
  hello: (argv, io) => { io.out('hello'); return 0 },
}

export default function Terminal() {
  return (
    <div className="flex flex-col items-start gap-4">
      <Button variant="secondary" onClick={() => toggleTerminal()}>Open the terminal</Button>
      <TerminalRail programs={programs} welcome={['type hello']} />
    </div>
  )
}
