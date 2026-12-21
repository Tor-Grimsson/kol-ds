import { MenuSelect } from '@kolkrabbi/kol-component'

const ITEMS = [{ heading: 'My account' }, { label: 'Profile' }, { label: 'Billing' }, { label: 'Settings' }, { divider: true }, { label: 'GitHub' }, { label: 'Support' }, { label: 'API' }]

export default function Example() {
  return <MenuSelect label="Open" items={ITEMS} />
}
