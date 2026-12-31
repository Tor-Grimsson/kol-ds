import { AccountMenu } from '@kolkrabbi/kol-component'

export const title = 'With menu, on mobile'
export const text = 'With `phone` the picture alone opens the menu, 40 across, at the end of a title. `groups` takes the same rows as HomeRail\'s `accountMenu`.'

const GROUPS = [
  [{ label: 'Nóra', icon: 'user', disabled: true }, { label: 'Account settings', icon: 'gear', run: () => {} }],
  [{ label: 'Sign out', icon: 'log-out', tone: 'danger', run: () => {} }],
]

export default function Example() {
  return <AccountMenu phone initial="N" name="Nóra" groups={GROUPS} align="start" />
}
