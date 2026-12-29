import { useState } from 'react'
import { createPortal } from 'react-dom'
import { Button, EmptyState, fileAgo } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'
import HomeSections from './HomeSections.jsx'
import PhonePage, { PhoneRow } from './PhonePage.jsx'
import { PhoneCaption, PhoneListRow, PhoneSection, PhoneWindowRail } from './PhoneScreen.jsx'

/* taxonomy-ok: organism, a file browser's whole page on a phone */

const drawn = (icon, color) => (icon != null && typeof icon !== 'string' ? icon : <span className="flex text-oq-64" style={color ? { color } : undefined}><IconLoader name={icon ?? 'file'} size={24} /></span>)
const crumbOf = (topBar) => { const last = topBar?.props?.crumbs?.at?.(-1); return last?.label ?? last }

function FilterPress({ filters = [], sort }) {
  const [open, setOpen] = useState(false)
  if (!filters.length && !sort) return null
  const groups = [
    ...filters.map((f) => ({ title: f.label, rows: f.options.map((o) => ({ label: o.label, lit: o.value === f.value, run: () => f.onChange(o.value) })) })),
    ...(sort ? [{ title: 'Sort by', rows: sort.options.map((o) => ({ label: o.label, lit: o.value === sort.value, run: () => { if (o.value !== sort.value) sort.onChange(o.value) } })) }] : []),
    ...(sort?.orders?.length ? [{ title: 'Order', rows: sort.orders.map(([d, label]) => ({ label, lit: d === sort.dir, run: () => sort.onDir(d) })) }] : []),
  ]
  return (
    <>
      <Button variant="ghost" iconOnly="filter" aria-label="Filter and sort" aria-expanded={open} onClick={() => setOpen(true)} data-home-filter />
      {open && createPortal(
        <PhoneWindowRail title="Filter and sort" onClose={() => setOpen(false)} flush>
          {groups.map((g) => (
            <div key={g.title} role="group" aria-label={g.title}>
              <PhoneCaption>{g.title}</PhoneCaption>
              {g.rows.map((r) => <PhoneListRow key={r.label} label={r.label} lit={r.lit} onClick={() => { r.run(); setOpen(false) }} />)}
            </div>
          ))}
        </PhoneWindowRail>, document.body)}
    </>
  )
}

/**
 * HomeListPhone: CatalogHome's page on mobile. The large title, one list with the name over its date beside its glyph,
 * the filters and the order behind one press that opens a rail from the foot, and room for the places bar. CatalogHome draws it from the props it has.
 */
export default function HomeListPhone({ topBar, menu, lead, controls, filters, title, titleMenu, cards, cardProps = {}, list, scope, sections }) {
  const name = title ?? crumbOf(topBar)
  const actions = topBar?.props?.actions
  const { onOpen, onMenu, onSettings } = cardProps
  const act = onMenu ?? onSettings
  const sectioned = sections?.length > 0
  const rows = cards
    ? cards.length > 0
      ? (
        <div className="flex flex-col px-(--kol-phone-margin)" data-home-list>
          {cards.map((f) => (
            <div key={f.id} className="flex items-center" data-file-id={f.id}>
              <div className="min-w-0 flex-1">
                <PhoneRow title={f.name || '–'} sub={f.modified != null ? fileAgo(f.modified) : undefined} lead={drawn(f.icon ?? (f.folder ? 'folder' : undefined), f.iconColor)}
                  end={f.starred ? <span className="flex text-(--kol-status-starred)"><IconLoader name="star-solid" size={16} /></span> : null}
                  onClick={onOpen && (() => onOpen(f))} />
              </div>
              {act && <Button variant="ghost" iconOnly="more" aria-label="More actions" onClick={(e) => act(f, e)} className="-mr-3 shrink-0" />}
            </div>
          ))}
        </div>
      )
      : <EmptyState size="phone-sm" icon="folder" title="No files found" description={['Could not find any files associated', 'with this project.']} className="mx-auto mt-8 w-fit" />
    : typeof list === 'function' ? list(cardProps) : list
  return (
    <div className="fixed inset-0 bg-surface-secondary" data-home-phone>
      <PhonePage key={scope} title={sectioned ? 'Home' : name} bleed end={(
        <>
          {titleMenu}
          <FilterPress filters={controls?.filters} sort={controls?.sort} />
          {menu && <Button variant="ghost" iconOnly="hamburger" aria-label="Menu" aria-expanded={menu.open} onClick={menu.onOpen} />}
        </>
      )}>
        {(actions || lead || filters) && <div className="flex flex-wrap items-center gap-2 px-(--kol-phone-margin) pb-3">{actions}{lead}{filters}</div>}
        {sectioned && <HomeSections sections={sections} phone />}
        {sectioned ? <PhoneSection title={name}>{rows}</PhoneSection> : rows}
      </PhonePage>
    </div>
  )
}
