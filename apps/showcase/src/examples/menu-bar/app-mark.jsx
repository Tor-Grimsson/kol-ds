import { Menu, MenuTrigger, VectorLoader } from '@kolkrabbi/kol-component'
import mark from '@kolkrabbi/kol-identity/svg/studio/studio.svg?url'

export const title = 'From the app\'s mark'
export const text = 'The same menus can open from the app\'s mark instead of a bar: each menu is a row that opens its own.'
export const height = 480

const ITEMS = [
  { label: 'Home' },
  { divider: true },
  { label: 'File', items: [{ label: 'New', kbd: '⌘N' }, { label: 'Open', kbd: '⌘O' }, { label: 'Export', items: [{ label: 'PNG' }, { label: 'SVG' }, { label: 'PDF' }] }, { divider: true }, { label: 'Print', kbd: '⌘P' }] },
  { label: 'Edit', items: [{ label: 'Undo', kbd: '⌘Z' }, { label: 'Redo', kbd: '⇧⌘Z' }, { divider: true }, { label: 'Paste', disabled: true }] },
  { label: 'View', items: [{ label: 'Rulers', checked: true }, { label: 'Zoom to fit', kbd: '⌘0' }] },
  { label: 'Help', items: [{ label: 'Keys', kbd: '⌘/' }] },
  { divider: true },
  { label: 'Settings…', kbd: '⌘,' },
]

export default function MenuBarAppMark() {
  return (
    <div className="flex h-96 w-full items-start self-stretch">
      <Menu items={ITEMS} minWidth={196} aria-label="Main menu"
        trigger={({ open, props }) => <MenuTrigger size="md" filled iconOnly="studio" iconComponent={<VectorLoader src={mark} size={16} />} aria-label="Main menu" open={open} {...props} />} />
    </div>
  )
}
