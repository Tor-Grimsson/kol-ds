import { Avatar, MenuSelect } from '@kolkrabbi/kol-component'

export const title = 'Avatar'

const ITEMS = [{ label: 'Account', icon: 'user' }, { label: 'Billing', icon: 'credit-card' }, { label: 'Notifications', icon: 'bell' }, { divider: true }, { label: 'Sign out', icon: 'log-out' }]

export default function Example() {
  return <MenuSelect label="Account" avatar={<Avatar size="sm" initial="KK" />} items={ITEMS} />
}
