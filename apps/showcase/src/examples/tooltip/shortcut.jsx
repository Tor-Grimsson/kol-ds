import { Button, Tooltip } from '@kolkrabbi/kol-component'

export const title = 'Shortcut'
export const text = '`shortcut` adds the key after the label.'

export default function TooltipShortcut() {
  return (
    <div className="flex gap-2">
      <Tooltip label="Copy" shortcut="⌘C" defaultOpen><Button size="md" variant="secondary" iconOnly="copy" aria-label="Copy" /></Tooltip>
      <Tooltip label="Delete" shortcut="⌫"><Button size="md" variant="secondary" iconOnly="trash" aria-label="Delete" /></Tooltip>
    </div>
  )
}
