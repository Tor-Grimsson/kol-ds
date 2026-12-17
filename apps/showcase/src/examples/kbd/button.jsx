import { Button } from '@kolkrabbi/kol-component'

export const title = 'In a button'
export const text = 'Give a Button `kbd` and its shortcut shows after the label.'

export default function KbdButton() {
  return (
    <div className="flex items-center gap-2">
      <Button size="md" variant="outline" kbd="⌘S">Save</Button>
      <Button size="md" variant="outline" kbd="Esc">Cancel</Button>
    </div>
  )
}
