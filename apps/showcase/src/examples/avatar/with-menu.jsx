import { AccountMenu } from '@kolkrabbi/kol-component'

export const title = 'With menu'
export const text = 'The account\'s picture and its chevron open its menu, with `AccountMenu`.'

const ITEMS = [
  { heading: 'Nora' },
  { label: 'Account settings', icon: 'gear' },
  { divider: true },
  { label: 'Sign out', icon: 'log-out', tone: 'danger' },
]

export default function AvatarWithMenu() {
  return <AccountMenu compact initial="N" name="Nora" items={ITEMS} align="start" />
}
