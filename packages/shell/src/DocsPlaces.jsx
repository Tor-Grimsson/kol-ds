import { useState } from 'react'
import { Input, PhoneWindowRail } from '@kolkrabbi/kol-component'
import MobilePlaces from './MobilePlaces.jsx'

/* taxonomy-ok: organism, a docs site's pages on mobile, on KOL's PhoneWindowRail, Input and MobilePlaces */

/** The sections whose pages have the term in their title or line, or in their group's title. */
export const sectionsWith = (sections, term) => (!term ? sections : sections
  .map((s) => ({ ...s, groups: s.groups.map((g) => ({ ...g, pages: g.title.toLowerCase().includes(term) ? g.pages : g.pages.filter((p) => `${p.title} ${p.description ?? ''}`.toLowerCase().includes(term)) })).filter((g) => g.pages.length) }))
  .filter((s) => s.groups.length))

/**
 * DocsPlaces: A docs site's pages on mobile. DocsRail's sections as a list in a rail from the foot, under the same filter. A group opens
 * its pages in place, one with a single page goes there.
 *
 * @param {Array}     sections   DocsRail's
 * @param {string}    [current]  the open page's href
 * @param {Function}  onGo       `(href)`
 * @param {Function}  onClose
 * @param {ReactNode} [footer]   under the list
 */
export default function DocsPlaces({ sections = [], current, onGo, onClose, footer }) {
  const [q, setQ] = useState('')
  const [open, setOpen] = useState({})
  const term = q.trim().toLowerCase()
  const row = (g) => {
    if (g.pages.length === 1) return { id: g.slug, label: g.title, icon: g.icon, path: g.pages[0].href }
    const shown = !!term || (open[g.slug] ?? g.pages.some((p) => p.href === current))
    return { id: g.slug, label: g.title, icon: g.icon, count: g.pages.length, open: shown, keep: true, onClick: () => setOpen({ ...open, [g.slug]: !shown }), children: g.pages.map((p) => ({ label: p.title, path: p.href })) }
  }
  return (
    <PhoneWindowRail title="Docs" onClose={onClose} flush>
      <div className="px-(--kol-phone-margin) pb-2"><Input type="search" className="w-full" iconLeft="filter" aria-label="Filter" placeholder="Filter" value={q} onChange={(e) => setQ(e.target.value)} /></div>
      <MobilePlaces places={sectionsWith(sections, term).map((s) => ({ label: s.label, items: s.groups.map(row) }))} currentPath={current} onNavigate={onGo} onPicked={onClose} />
      {footer}
    </PhoneWindowRail>
  )
}
