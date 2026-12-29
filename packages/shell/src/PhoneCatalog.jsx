import { useState } from 'react'
import { Button } from '@kolkrabbi/kol-component'
import Icon from '@kolkrabbi/kol-component/utilities/kolboxGlyph'

/**
 * PhoneCatalog: A two-level list for a phone. The sections, then one section's items. It stands in a PhoneRail's
 * `catalog`, and opens on the section that holds the active item. Its head stays while the list scrolls, and a swipe
 * down on it closes the catalog from any scroll.
 *
 * @param {Array}    rows                 `[{ key, label, icon?, active?, run?, sub?, page? }]`, the sections with their items in `sub`; `page` is `(done) => node`, drawn in the list's place
 * @param {string}   [title]              the head at the first level
 * @param {Function} [onPicked]           `(row) => void`, after an item has run
 * @param {Function} [onClose]            set, Done is drawn
 * @param {string}   [backLabel='All']    the row back
 * @param {string}   [closeLabel='Done']
 */
export default function PhoneCatalog({ rows, title, onPicked, onClose, backLabel = 'All', closeLabel = 'Done' }) {
  const [open, setOpen] = useState(() => rows.find((r) => r.sub?.some((s) => s.active))?.key ?? null)
  const section = rows.find((r) => r.key === open) ?? null
  const list = section ? section.sub ?? [] : rows
  const row = (r, onClick, back = false) => (
    <button key={r.key} type="button" onClick={onClick} data-catalog-row={r.key}
      className={`flex min-h-(--kol-phone-row) w-full shrink-0 items-center gap-3 text-left text-(length:--kol-phone-text-1) leading-(--kol-phone-text-1-lh) outline-none active:opacity-70 ${r.active ? '[font-weight:var(--kol-phone-weight-strong)] text-accent-primary' : '[font-weight:var(--kol-phone-weight)] text-surface-on-primary'}`}>
      {r.icon && <Icon name={r.icon} size={20} />}
      <span className="min-w-0 flex-1 truncate">{r.label}</span>
      {!back && !section && (r.sub?.length > 0 || r.page) && <Icon name="chevron-right" size={12} className="kol-chevron kol-rail-chevron text-oq-64" />}
    </button>
  )
  return (
    <div data-density="phone" className="flex flex-col px-(--kol-phone-margin)" data-phone-catalog>
      <div className="sticky top-0 z-1 flex touch-none flex-col gap-1 bg-surface-secondary pt-1" data-catalog-head>
        <div className="flex h-(--kol-ctl) items-center justify-between">
          <span className="text-(length:--kol-phone-title) leading-(--kol-phone-title-lh) [font-weight:var(--kol-phone-weight-strong)] text-surface-on-primary">{section ? section.label : title}</span>
          {onClose && <Button variant="ghost" className="-mr-(--kol-btn-pad)" onClick={onClose}>{closeLabel}</Button>}
        </div>
        {section && row({ key: 'back', icon: 'arrow-left', label: backLabel }, () => setOpen(null), true)}
      </div>
      {list.map((r) => row(r, () => {
        if (!section && (r.sub?.length || r.page)) { setOpen(r.key); return }
        r.run?.()
        onPicked?.(r)
      }))}
      {section?.page && <div className="-mx-(--kol-phone-margin)">{section.page(() => onPicked?.(section))}</div>}
    </div>
  )
}
