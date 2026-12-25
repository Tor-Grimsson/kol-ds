import { MenuList, MenuPanel } from '@kolkrabbi/kol-component'

export const title = 'On a phone'
export const text = 'Inside `data-density="phone"` the rows are 44 high. With `beside={false}` a row opens its next level in place, under a row that goes back.'

const ITEMS = [
  { label: 'Rename', icon: 'edit' },
  { label: 'Duplicate', icon: 'copy' },
  { label: 'Move to', icon: 'folder', items: [{ label: 'Drafts', icon: 'folder', checked: true }, { label: 'Posters', icon: 'folder', checked: false }] },
  { divider: true },
  { label: 'Delete', icon: 'trash', tone: 'danger' },
]

export default function Example() {
  return <MenuPanel className="w-64" data-density="phone"><MenuList beside={false} items={ITEMS} /></MenuPanel>
}
