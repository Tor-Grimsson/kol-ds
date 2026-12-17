import { Menu, MenuTrigger } from '@kolkrabbi/kol-component'

export const title = 'Icons'

const ITEMS = [
  { label: 'Copy', icon: 'copy' },
  { label: 'Edit', icon: 'edit' },
  { label: 'Download', icon: 'download' },
  { divider: true },
  { label: 'Delete', icon: 'trash', tone: 'danger' },
]

export default function MenuIcons() {
  return <Menu size="md" items={ITEMS} trigger={({ open, props }) => <MenuTrigger size="md" iconOnly open={open} aria-label="More" {...props} />} />
}
