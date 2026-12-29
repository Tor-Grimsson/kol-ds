import { TerminalHome, runInTerminal } from '@kolkrabbi/kol-terminal'
import '@kolkrabbi/kol-terminal/kol-terminal.css'

export const title = 'Home screen'
export const text = 'TerminalHome is what the window opens on. `layout` is one of `HOME_LAYOUTS`, and an action runs in the window.'
export const fill = true
export const height = 480

export default function Example({ layout = 'banner' }) {
  return (
    <div className="kol-terminal" data-variant="inline" data-open="true">
      <div className="kol-terminal-body">
        <TerminalHome layout={layout} theme="kol" commands={64} typed={12} onRun={runInTerminal} />
      </div>
    </div>
  )
}
