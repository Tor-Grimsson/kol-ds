import { MenuSelect } from '@kolkrabbi/kol-component'

export const title = 'Icons'

const ITEMS = [{ label: 'Profile', icon: 'user' }, { label: 'Billing', icon: 'credit-card' }, { label: 'Settings', icon: 'gear' }, { divider: true }, { label: 'Log out', icon: 'log-out', tone: 'danger' }]

export default function Example() {
  return <MenuSelect label="Open" items={ITEMS} />
}
