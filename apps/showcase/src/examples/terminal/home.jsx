import { useState } from 'react'
import { ToggleGroup } from '@kolkrabbi/kol-component'
import { HOME_LAYOUTS, TerminalHome, runInTerminal } from '@kolkrabbi/kol-terminal'
import '@kolkrabbi/kol-terminal/kol-terminal.css'

export const title = 'Home screen'
export const text = 'TerminalHome is what the window opens on. `layout` is one of `HOME_LAYOUTS`, and an action runs in the window.'
export const height = 480

export default function Example() {
  const [layout, setLayout] = useState('banner')
  return (
    <div className="flex w-full min-w-0 flex-col gap-4">
      <ToggleGroup size="md" ariaLabel="Layout" options={HOME_LAYOUTS.map((value) => ({ value, label: value }))} value={layout} onChange={setLayout} />
      <div className="kol-terminal" data-variant="inline" data-open="true">
        <div className="kol-terminal-body">
          <TerminalHome layout={layout} theme="kol" commands={64} typed={12} onRun={runInTerminal} />
        </div>
      </div>
    </div>
  )
}
