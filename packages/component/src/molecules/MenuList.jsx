import Avatar from '../atoms/Avatar.jsx'
import Input from '../atoms/Input.jsx'
import { useRef, useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import Divider from '../atoms/Divider.jsx'
import { MenuRow } from './MenuItem.jsx'
import { Menu, flatGroups } from './Menu.jsx'
import { Tooltip } from '../utilities/Popover.jsx'

/**
 * MenuList: The rows of a menu. Without the list around them.
 *
 * Menu draws it inside its list; put it in a `MenuPanel` to show rows that do not float.
 *
 * @param {Array} [items=[]] the rows, as Menu's `items`; a row may also carry `href`, `shortcut`, `trailing` and `current`,
 *   and `type: 'checkbox' | 'radio'` with `checked` (true, false or 'mixed'), which keeps the menu open on a pick unless the row says `closeOnSelect`
 *   and `avatar` (a picture's address, initials or a node) in place of an icon. A row with `items` opens them as its next level
 * @param {boolean} [beside=true] a row's next level opens beside it, on hover or a press: a mouse click keeps it open, a second tap closes it; `false` opens it in place of the rows, under a row that goes back
 *   A row's `mark` is a small node right after its name, such as a Badge
 * @param {'end'|'start'|'checkbox'} [tickVariant=end] where a ticked row draws its tick: at the end, before the name, or as a checkbox at the end
 * @param {Object} [search] `{ placeholder, empty }`: a field above the rows that filters them by label
 * @param {Function} [onSelect] `(row)` on a pick, before the row's own `onClick`
 * @param {string} [dividerClassName=kol-menu-rule] the rule's class
 * @param {string} [headingClassName] the heading's class
 * @param {ReactNode} [children] above the rows, under the search
 */

const ROW = 'kol-menu-row kol-menu-row--kolbox kol-helper-12'
const GLYPH = 'var(--kol-menu-glyph, 16px)'

export const MenuLabel = ({ className = 'kol-menu-label kol-helper-12', children }) => <div className={className}>{children}</div>

const glyph = (icon, size) => (typeof icon === 'string' ? <IconLoader name={icon} size={size} /> : icon)
const checkOf = (it) => it.check ?? it.checked ?? (it.type === 'checkbox' || it.type === 'radio' ? false : undefined)
/** A typed row stays open on a pick unless it says `closeOnSelect`; an untyped row only stays when it says `closeOnSelect: false`. */
const stayOf = (it) => (it.closeOnSelect === true ? false : it.closeOnSelect === false ? true : it.type === 'checkbox' || it.type === 'radio' ? true : undefined)
const pictureOf = (avatar) => (typeof avatar === 'string' ? <Avatar {...(/[/.:]/.test(avatar) ? { src: avatar } : { initial: avatar })} alt="" size="xs" /> : avatar)
const levelKey = (it) => it.key ?? it.label
const focusPanel = (el) => el?.closest('[data-menu-panel]')?.focus({ preventScroll: true })

export function MenuList({ items = [], beside = true, tickVariant, search, onSelect, dividerClassName = 'kol-menu-rule', headingClassName, children }) {
  const [q, setQ] = useState('')
  const [flyout, setFlyout] = useState(null)
  const [rowEl, setRowEl] = useState(null)
  const pressedBy = useRef(null)
  const [trail, setTrail] = useState([])
  let level = items
  let parent = null
  for (const key of trail) {
    const next = level.find((it) => it.items?.length && levelKey(it) === key)
    if (!next) break
    parent = next
    level = flatGroups(next.items)
  }
  const go = (el, to) => { focusPanel(el); setQ(''); setTrail(to) }
  let rows = level
  if (search) {
    const s = q.toLowerCase()
    rows = rows.filter((it) => it.label == null || String(it.label).toLowerCase().includes(s))
    if (!rows.some((it) => it.label != null)) rows = [...rows, { key: 'empty', label: search.empty || 'Nothing matches', disabled: true }]
  }
  const lead = level.some((it) => !it.divider && !it.heading && checkOf(it) !== undefined)
  const shut = (el) => { if (flyout !== null) { setFlyout(null); focusPanel(el) } }
  return (
    <>
      {search && <div className="pb-1"><Input type="search" value={q} onChange={(e) => setQ(e.target?.value ?? e)} onClear={() => setQ('')} placeholder={search.placeholder || 'Search'} /></div>}
      {children}
      {parent && (
        <div data-menu-back="">
          <MenuRow stay rowClass={ROW} iconLeft={<span className="kol-menu-icon inline-flex"><IconLoader name="chevron-left" size={GLYPH} /></span>} onClick={(e) => go(e.currentTarget, trail.slice(0, -1))}>{parent.label}</MenuRow>
        </div>
      )}
      {rows.map((it, i) => {
        if (it.divider) return <Divider ink="oq" key={it.key ?? `d${i}`} className={dividerClassName} />
        if (it.heading) return <MenuLabel key={it.key ?? `h${i}`} className={headingClassName}>{it.heading}</MenuLabel>
        const key = it.key ?? `r${i}`
        const icon = it.icon ? <span className="kol-menu-icon inline-flex">{glyph(it.icon, GLYPH)}</span> : it.inset ? <span className="size-4" /> : null
        const cls = it.rowClass === null ? undefined : it.rowClass ?? `${ROW}${it.current ? ' kol-menu-row--current' : ''}${it.tone === 'danger' ? ' kol-menu-row--danger' : ''}`
        const common = {
          rowClass: cls, iconLeft: it.iconLeft ?? (it.avatar != null ? null : icon), prefix: it.prefix ?? (it.avatar != null ? pictureOf(it.avatar) : undefined), disabled: it.disabled, check: checkOf(it), lead, tickVariant, mark: it.mark, tag: it.tag,
          kind: it.type === 'radio' ? 'radio' : it.type === 'checkbox' ? 'checkbox' : undefined, stay: stayOf(it),
          chosen: it.highlighted, hover: it.hover, size: it.size, height: it.height, kbd: it.kbd, tone: it.tone,
        }
        const opens = it.items?.length && !it.disabled
        const open = opens && flyout === key
        const row = opens && !beside ? (
          <MenuRow {...common} flyout expanded={false} onClick={(e) => go(e.currentTarget, [...trail, levelKey(it)])}>{it.label}</MenuRow>
        ) : opens ? (
          <>
            <MenuRow {...common} flyout expanded={open} rowRef={open ? setRowEl : undefined}
              onPointerMove={(e) => { if (flyout !== key) { if (flyout !== null) focusPanel(e.currentTarget); setRowEl(e.currentTarget); setFlyout(key) } }}
              onPointerDown={(e) => { pressedBy.current = e.pointerType }}
              onClick={(e) => {
                const mouse = pressedBy.current === 'mouse'
                pressedBy.current = null
                setRowEl(e.currentTarget)
                setFlyout(open && !mouse ? null : key)
              }}>
              {it.label}
            </MenuRow>
            {open && rowEl && (
              <Menu nested anchor={rowEl} open placement="flyout" aria-label={typeof it.label === 'string' ? it.label : undefined}
                items={it.items} onSelect={onSelect} tickVariant={tickVariant} panelClassName="kol-menu-flyout"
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
