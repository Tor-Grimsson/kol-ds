import { AccountMenu } from '@kolkrabbi/kol-component'

export const stage = 'hug'

const ITEMS = [
  { label: 'Profile', icon: 'user', onClick: () => {} },
  { label: 'Settings', icon: 'nav-settings', kbd: '⌘,', onClick: () => {} },
  { divider: true },
  { label: 'Sign out', tone: 'danger', onClick: () => {} },
]

/* the account's circle — the user glyph with no initial, the Avatar with one */
export const variants = ['default', 'compact', 'name']

export default function AccountMenuPreview({ variant = 'default' }) {
  /* compact (kolbox's AccountChip, W31.2 batch 4): the trigger only */
  if (variant === 'compact') return <AccountMenu compact initial="T" />
  /* showName: the name beside the circle, inside the one trigger */
  if (variant === 'name') return (
    <div className="flex w-60 flex-col gap-4">
      <div className="flex"><AccountMenu compact showName name="Tor" /></div>
      <div className="flex min-h-[200px] items-start"><AccountMenu showName initial="A" name="Alex" items={ITEMS} /></div>
    </div>
  )
  return (
    <div className="flex min-h-[200px] w-full items-start justify-center gap-6">
      <AccountMenu items={ITEMS} />
      <AccountMenu initial="A" name="Alex" items={ITEMS} />
    </div>
  )
}
