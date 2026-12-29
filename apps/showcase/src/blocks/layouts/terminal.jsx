import { useEffect } from 'react'
import { Button } from '@kolkrabbi/kol-component'
import { adapter, groups } from '@kolkrabbi/kol-database/sample'
import { database } from '@kolkrabbi/kol-database-cli/program'
import { TerminalRail, TerminalWindow, toggleTerminal } from '@kolkrabbi/kol-terminal'
import '@kolkrabbi/kol-terminal/kol-terminal.css'

const program = database({ adapter, groups })

const RAILS = {
  floating: { variant: 'wide' },
  'slide-in': { variant: 'slide-in' },
  full: { variant: 'full' },
}

export default function Terminal({ variant = 'floating' }) {
  useEffect(() => { if (RAILS[variant]) toggleTerminal(true) }, [variant])
  if (variant === 'window') return <div className="h-dvh"><TerminalWindow program={program} fill /></div>
  return (
    <div className="flex h-screen items-center justify-center overflow-hidden">
      <Button size="md" variant="primary" onClick={() => toggleTerminal(true)}>Open the terminal</Button>
      <TerminalRail {...RAILS[variant]} storageKey="kol-showcase-cli" />
    </div>
  )
}
