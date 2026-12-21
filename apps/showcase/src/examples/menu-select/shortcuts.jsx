import { MenuSelect } from '@kolkrabbi/kol-component'

export const title = 'Shortcuts'

const ITEMS = [{ heading: 'My account' }, { label: 'Profile', kbd: '⇧⌘P' }, { label: 'Billing', kbd: '⌘B' }, { label: 'Settings', kbd: '⌘S' }, { divider: true }, { label: 'Log out', kbd: '⇧⌘Q' }]

export default function Example() {
  return <MenuSelect label="Open" items={ITEMS} />
}
