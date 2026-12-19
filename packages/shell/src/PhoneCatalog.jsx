import { useState } from 'react'
import Icon from '@kolkrabbi/kol-component/utilities/kolboxGlyph'

/**
 * PhoneCatalog — A two-level list for a phone: the sections, then one section's items. It stands in a PhoneRail's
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
      className={`flex h-12 w-full shrink-0 items-center gap-3 rounded-[12px] px-3 text-left text-(length:--kol-ui-text) leading-(--kol-ui-text-lh) outline-none active:bg-(--kol-fg-08) ${r.active ? 'bg-(--kol-fg-08) text-accent-primary' : 'text-surface-on-primary'}`}>
      {r.icon && <Icon name={r.icon} size={20} />}
      <span className="min-w-0 flex-1 truncate">{r.label}</span>
      {!back && !section && (r.sub?.length > 0 || r.page) && <Icon name="chevron-right" />}
    </button>
  )
  return (
    <div data-density="phone" className="flex flex-col gap-1 px-2" data-phone-catalog>
      <div className="sticky top-0 z-1 flex touch-none flex-col gap-1 bg-surface-secondary pt-1" data-catalog-head>
        <div className="flex h-(--kol-ctl) items-center justify-between pl-3">
          <span className="text-(length:--kol-ui-text) leading-(--kol-ui-text-lh) font-medium text-surface-on-primary">{section ? section.label : title}</span>
          {onClose && <button type="button" onClick={onClose} className="flex h-(--kol-ctl) items-center rounded-full px-3 text-(length:--kol-ui-text) leading-(--kol-ui-text-lh) text-surface-on-primary outline-none active:bg-(--kol-fg-08)">{closeLabel}</button>}
        </div>
        {section && row({ key: 'back', icon: 'arrow-left', label: backLabel }, () => setOpen(null), true)}
      </div>
      {list.map((r) => row(r, () => {
        if (!section && (r.sub?.length || r.page)) { setOpen(r.key); return }
        r.run?.()
        onPicked?.(r)
      }))}
      {section?.page && <div className="-mx-2">{section.page(() => onPicked?.(section))}</div>}
    </div>
  )
}
