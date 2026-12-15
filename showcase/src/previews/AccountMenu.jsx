import { AccountMenu } from '@kolkrabbi/kol-component'

export const stage = 'hug'

const ITEMS = [
  { label: 'Profile', icon: 'user', onClick: () => {} },
  { label: 'Settings', icon: 'nav-settings', kbd: '⌘,', onClick: () => {} },
  { divider: true },
  { label: 'Sign out', tone: 'danger', onClick: () => {} },
]

export const variants = ['default', 'compact', 'name']

export default function AccountMenuPreview({ variant = 'default' }) {
  if (variant === 'compact') return <AccountMenu compact initial="T" />
  if (variant === 'name') return <div className="flex"><AccountMenu compact showName name="Tor" /></div>
  return (
    <div className="flex min-h-[200px] w-full items-start justify-center gap-6">
      <AccountMenu items={ITEMS} />
    </div>
  )
}

export function examples({ variant = 'default' }) {
  if (variant === 'compact') return null
  if (variant === 'name') return <div className="flex min-h-[200px] items-start"><AccountMenu showName initial="A" name="Alex" items={ITEMS} /></div>
  return (
    <div className="flex min-h-[200px] w-full items-start justify-center gap-6">
      <AccountMenu initial="A" name="Alex" items={ITEMS} />
    </div>
  )
}
