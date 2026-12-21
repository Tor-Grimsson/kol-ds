import { MenuSelect } from '@kolkrabbi/kol-component'

export const title = 'Submenu'

const ITEMS = [
  { label: 'Team' },
  { label: 'Invite users', items: [{ label: 'Email' }, { label: 'Message' }, { label: 'More options', items: [{ label: 'Calendly' }, { label: 'Slack' }, { divider: true }, { label: 'Webhook' }] }, { divider: true }, { label: 'Advanced' }] },
  { label: 'New team', kbd: '⌘T' },
]

export default function Example() {
  return <MenuSelect label="Open" items={ITEMS} />
}
