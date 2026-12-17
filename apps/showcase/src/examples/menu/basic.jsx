import { Menu, MenuTrigger } from '@kolkrabbi/kol-component'

const ITEMS = [
  { heading: 'File' },
  { label: 'New file', kbd: '⌘N' },
  { label: 'Duplicate', kbd: '⌘D' },
  { label: 'Share', items: [{ label: 'Copy link' }, { label: 'Send by email' }] },
  { divider: true },
  { label: 'Rename' },
  { label: 'Move to', disabled: true },
  { divider: true },
  { label: 'Delete', tone: 'danger', kbd: '⌘⌫' },
]

export default function MenuBasic() {
  return <Menu size="md" items={ITEMS} trigger={({ open, props }) => <MenuTrigger filled size="md" open={open} {...props}>Open</MenuTrigger>} />
}
