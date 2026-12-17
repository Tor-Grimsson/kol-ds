import { useState } from 'react'
import { ShellHeader } from '@kolkrabbi/kol-framework'
import { Button } from '@kolkrabbi/kol-component'

export const meta = {
  title: 'Shell topbar',
  description: 'The shell header with tabs and search',
  category: 'navigation',
  featured: true,
  type: 'reference',
  status: 'active',
  updated: '2026-07-30',
  tags: ['domain/app-shell', 'domain/navigation', 'domain/search', 'pattern/blocks'],
}
export const stage = 'full'

const NAV = [
  { label: 'Overview', href: '#overview' },
  { label: 'Prints', href: '#prints' },
  { label: 'Editions', href: '#editions' },
  { label: 'Studio', href: '#studio' },
  { label: 'Journal', href: '#journal' },
]

export default function ShellTopbar() {
  const [active, setActive] = useState('#prints')
  const [query, setQuery] = useState('')

  return (
    <div className="flex h-full min-h-0 w-full flex-col bg-surface-primary">
      <ShellHeader
        brand={
          <a
            href="#home"
            onClick={(event) => event.preventDefault()}
            className="kol-sans-heading-03 text-emphasis no-underline"
          >
            Kolkrabbi
          </a>
        }
        nav={NAV}
        isActive={(href) => href === active}
        onNavigate={(event, item) => {
          event.preventDefault()
          setActive(item.href)
        }}
        search={{
          value: query,
          onChange: (event) => setQuery(event.target.value),
          onClear: () => setQuery(''),
          placeholder: 'Search the catalogue…',
          shortcutHint: '⌘K',
        }}
        actions={
          <>
            <Button variant="ghost" size="xs" iconOnly="bell" aria-label="Notifications" onClick={() => {}} />
            <Button variant="ghost" size="xs" iconOnly="user" aria-label="Account" onClick={() => {}} />
            <Button variant="accent" size="xs" onClick={() => {}}>Sign in</Button>
          </>
        }
      />

      <div className="flex-1 overflow-y-auto p-6">
        <div className="mx-auto grid max-w-[var(--kol-content-shell)] grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} className="aspect-[4/5] rounded border border-fg-08 bg-fg-02" />
          ))}
        </div>
      </div>
    </div>
  )
}
