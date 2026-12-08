import { useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import SearchInput from './SearchInput.jsx'
import { MenuRow, MenuDivider } from './MenuItem.jsx'
import { Menu } from './Menu.jsx'
import { Tooltip } from '../utilities/Popover.jsx'

/**
 * MenuList — The rows of every menu. THE rows of every menu (plan-2026-11-07-menu-system W1.1). `Menu`, `Dropdown` and `ContextMenu` (through
 * `Menu`) render it inside their PopoverPanel; nothing else maps rows. It is the list only — no panel, no trigger.
 *
 *   <MenuList search={{ placeholder: 'Find' }} items={[
 *     { heading: 'Graph interval' },                         // a MenuLabel
 *     { label: 'Days', current: true, indicator: 'dot', onClick },
 *     { divider: true },                                     // a MenuDivider
 *     { label: 'Browser', icon: 'layout', items: [...] },    // a flyout of the same rows
 *   ]} />
 *
 *   items     rows as data — the row keys `Menu` documents: `label` · `icon` · `trailing` (+ `trailingSize`) · `current`
 *             · `indicator` 'dot' | 'check' | 'chevron' · `checked` (or `check`) · `kbd` · `tag` · `inset`
 *             · `highlighted` · `disabled` + `tooltip` · `tone: 'danger'` · `href` · `onClick` · `items` (a flyout) · `key`.
 *             A row may also carry MenuRow's own `rowClass` · `hover` · `size` · `height` · `prefix` · `onPointerEnter` /
 *             `onPointerLeave` (Dropdown's rows do); `iconLeft` a glyph node in MenuRow's own lead slot; `rowClass: null` MenuRow's own
 *             row (a list that had mapped MenuRow itself keeps its look, plan-2026-12-06-media-kolbox 8.2).
 *   search    `{ placeholder, empty }` — a search field above the rows that filters them by label
 *   onSelect  `(row)` on a pick, before the row's own `onClick` (Menu passes its own; a flyout's pick is its parent's)
 *   children  sit above the rows (under the search)
 *   dividerClassName  the rule's class, whole (default `kol-menu-rule` — the panel's edge-to-edge rule)
 *   headingClassName  the heading's class, whole (default the MenuLabel's)
 *
 * VARIANTS, by row (plan-2026-12-06-media-kolbox 8.1): `plain` (label and key), `choice` (a row carries `checked`: the ✓
 * column holds on every row, an icon row's too, no trailing mark), `icon` (a row carries `icon`: the glyph column).
 *
 * ONE LIST (plan-2026-11-29-one-set-fold W3): kolbox's rows are these rows. A flyout is a child `Menu` beside the panel,
 * opened by the pointer moving on its row, a click, ArrowRight or Enter, closed by the pointer moving on another row,
 * ArrowLeft or Escape in it; where it stands is the theme's (`--kol-menu-flyout-*`).
 */

export const MenuLabel = ({ className = 'kol-menu-label kol-helper-12', children }) => <div className={className}>{children}</div>

const glyph = (icon, size) => (typeof icon === 'string' ? <IconLoader name={icon} size={size} /> : icon)
/* a row's trailing marks — real icons and Kbd only (W2): `indicator` 'dot' | 'check' | 'chevron', `kbd` a key cap,
 * `trailing` an icon name for an action (download). `checked` is the check (MenuRow's `check`). */
const checkOf = (it) => it.check ?? it.checked
const focusPanel = (el) => el?.closest('[data-menu-panel]')?.focus({ preventScroll: true })

export function MenuList({ items = [], search, onSelect, dividerClassName = 'kol-menu-rule', headingClassName, children }) {
  const [q, setQ] = useState('')
  const [flyout, setFlyout] = useState(null)
  const [rowEl, setRowEl] = useState(null)
  let rows = items
  if (search) {
    const s = q.toLowerCase()
    rows = rows.filter((it) => it.label == null || String(it.label).toLowerCase().includes(s))
    if (!rows.some((it) => it.label != null)) rows = [...rows, { key: 'empty', label: search.empty || 'Nothing matches', disabled: true }]
  }
  /* the check column is the list's: kept on every row once one row can be checked */
  const lead = items.some((it) => !it.divider && !it.heading && checkOf(it) !== undefined)
  /* a pointer on another row closes the open child and gives the keys back to this panel */
  const shut = (el) => { if (flyout !== null) { setFlyout(null); focusPanel(el) } }
  return (
    <>
      {search && <div className="pb-1"><SearchInput variant="outline" size="sm" value={q} onChange={(e) => setQ(e.target?.value ?? e)} onClear={() => setQ('')} placeholder={search.placeholder || 'Search'} /></div>}
      {children}
      {rows.map((it, i) => {
        if (it.divider) return <MenuDivider key={it.key ?? `d${i}`} className={dividerClassName} />
        if (it.heading) return <MenuLabel key={it.key ?? `h${i}`} className={headingClassName}>{it.heading}</MenuLabel>
        const key = it.key ?? `r${i}`
        const icon = it.icon ? <span className="kol-menu-icon inline-flex">{glyph(it.icon, 16)}</span> : it.inset ? <span className="size-4" /> : null
        /* `kol-menu-row--kolbox` rides along as a hook for kol-fxr's own rules (on the retirement ledger) */
        const cls = it.rowClass === null ? undefined : it.rowClass ?? `kol-menu-row kol-menu-row--kolbox kol-helper-12${it.current ? ' kol-menu-row--current' : ''}${it.tone === 'danger' ? ' kol-menu-row--danger' : ''}`
        const common = {
          rowClass: cls, iconLeft: it.iconLeft ?? icon, prefix: it.prefix, disabled: it.disabled, check: checkOf(it), lead, tag: it.tag,
          chosen: it.highlighted, hover: it.hover, size: it.size, height: it.height, kbd: it.kbd, tone: it.tone,
        }
        const opens = it.items?.length && !it.disabled
        const open = opens && flyout === key
        const row = opens ? (
          <>
            <MenuRow {...common} flyout expanded={open} rowRef={open ? setRowEl : undefined}
              onPointerMove={(e) => { if (flyout !== key) { if (flyout !== null) focusPanel(e.currentTarget); setRowEl(e.currentTarget); setFlyout(key) } }}
              onClick={(e) => { setRowEl(e.currentTarget); setFlyout(open ? null : key) }}>
              {it.label}
            </MenuRow>
            {open && rowEl && (
              <Menu nested anchor={rowEl} open placement="flyout" aria-label={typeof it.label === 'string' ? it.label : undefined}
                items={it.items} onSelect={onSelect} panelClassName="kol-menu-flyout"
                onClose={() => { setFlyout(null); focusPanel(rowEl) }} />
            )}
          </>
        ) : (
          <MenuRow {...common} href={it.href} indicator={it.indicator}
            onClick={onSelect ? (e) => { onSelect(it.row ?? it); it.onClick?.(e) } : it.onClick}
            onPointerEnter={it.onPointerEnter} onPointerLeave={it.onPointerLeave}
            onPointerMove={flyout !== null ? (e) => shut(e.currentTarget) : undefined}
            shortcut={it.shortcut ?? (it.trailing ? <span className="text-oq-88 inline-flex">{glyph(it.trailing, it.trailingSize ?? 14)}</span> : undefined)}>
            {it.label}
          </MenuRow>
        )
        return it.tooltip
          ? <Tooltip key={key} label={it.tooltip} placement="left" triggerClassName="block w-full">{row}</Tooltip>
          : <div key={key}>{row}</div>
      })}
    </>
  )
}

export default MenuList
