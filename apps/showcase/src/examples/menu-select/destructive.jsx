import { MenuSelect } from '@kolkrabbi/kol-component'

export const title = 'Destructive'

const ITEMS = [{ label: 'Edit', icon: 'edit' }, { label: 'Share', icon: 'share' }, { divider: true }, { label: 'Delete', icon: 'trash', tone: 'danger' }]

export default function Example() {
  return <MenuSelect label="Actions" items={ITEMS} />
}
