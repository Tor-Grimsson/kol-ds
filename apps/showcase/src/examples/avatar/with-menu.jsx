import { AccountMenu } from '@kolkrabbi/kol-component'

export const title = 'With menu'
export const text = 'The account\'s picture and its chevron open its menu, with `AccountMenu`.'

const ITEMS = [
  { heading: 'Nóra' },
  { label: 'Account settings', icon: 'gear' },
  { divider: true },
  { label: 'Sign out', icon: 'log-out', tone: 'danger' },
]

export default function Example() {
  return <AccountMenu compact initial="N" name="Nóra" items={ITEMS} align="start" />
}
