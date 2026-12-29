import { useRef, useState } from 'react'
import { Menu, PhoneWindowRail } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { PhoneListRow } from './PhoneListRow.jsx'

const IN_BAR = 4

const keyOf = (i) => i.id ?? i.path ?? i.label
const rowsOf = (menu = []) => menu.flatMap((r) => (Array.isArray(r) ? r : r.rows ?? [r]))
const pagesOf = (i) => (i.menu ? rowsOf(i.menu) : [i])
const activePath = (items, path) => items
  .filter((i) => i.path != null && (i.path === '/' ? path === '/' : path === i.path || path.startsWith(`${i.path}/`)))
  .sort((a, b) => b.path.length - a.path.length)[0]?.path

/**
 * PhoneNav: An app's places on mobile, or a working screen's tools. As a round bar at the foot of the screen.
 *
 * It is as wide as what stands in it, centred, 21 above the foot, with every name under its icon. At most four places stand in the bar. With more, the first three stand there and More has the rest. A place with several pages has a `menu`, which opens over the bar as More does. Icons are lines, and the open place alone is solid, on the accent.
 *
 * With `tools` it is the bar of a working screen: up to five, never put behind More, each lit while it is on.
 *
 * @param {Array}       items           `{ path, label, icon }` for each place; `menu` is its pages, `[{ label, icon, path }]`, `size` is its icon's, `onPress` runs in place of going there, and `selected` lights it whatever the path is
 * @param {Array}       [tools]         in place of `items`: `{ icon, label, onClick, lit, disabled, menu }` for each; `menu` is groups of `{ label, icon, run }`
 * @param {boolean}     [labels=true]   names under the icons
 * @param {string}      [currentPath=/] the path that is open; the longest match is lit
 * @param {Function}    onNavigate      `(path)` on a press
 * @param {ElementType} [iconComponent] draws the icons in place of IconLoader
 * @param {'menu'|'list'} [more='menu']  how More shows the places past the bar: a small menu, or a full list that comes up from the foot
 * @param {string}      [ariaLabel=Tabs] the name of the bar
 */
export default function PhoneNav({ items = [], tools, labels = true, currentPath = '/', onNavigate, iconComponent: Glyph = IconLoader, more = 'menu', ariaLabel = tools ? 'Tools' : 'Tabs', ...bar }) {
  const [open, setOpen] = useState(null)
  const at = useRef({})
  const overflow = !tools && items.length > IN_BAR
  const inBar = tools ?? (overflow ? items.slice(0, IN_BAR - 1) : items)
  const rest = overflow ? items.slice(IN_BAR - 1) : []
  const routed = activePath(items.flatMap((i) => [i, ...(i.menu ? rowsOf(i.menu) : [])]), currentPath)
  const isLit = (i) => i.selected ?? (routed != null && (i.path === routed || pagesOf(i).some((r) => r.path === routed)))
  const go = (i) => { setOpen(null); if (i.onPress) i.onPress(); else if (i.run) i.run(); else if (i.path != null) onNavigate?.(i.path) }
  const pageRow = (i) => ({ label: i.label, icon: i.icon ? <Glyph name={i.icon} size={16} /> : undefined, highlighted: isLit(i), disabled: i.disabled, run: () => go(i) })
  const pages = (i) => ((i.menu ?? []).some((r) => Array.isArray(r) || r.rows) ? i.menu : [i.menu ?? []]).map((g) => (Array.isArray(g) ? g.map(pageRow) : { ...g, rows: g.rows.map(pageRow) }))
  const shown = open === '__more' ? { label: 'More', groups: [{ rows: rest.flatMap(pagesOf).map(pageRow) }] }
    : inBar.filter((i) => i.menu && keyOf(i) === open).map((i) => ({ label: i.label, groups: tools ? i.menu : pages(i) }))[0]
  const tab = ({ key, icon, size = 28, label, lit, menu, disabled, onClick }) => (
    <button key={key} ref={(el) => { at.current[key] = el }} type="button" aria-label={label} disabled={disabled} onClick={onClick} data-mobile-tab={label}
      aria-expanded={menu ? open === key : undefined} {...(tools ? { 'aria-pressed': lit || undefined } : { 'aria-current': lit ? 'page' : undefined })}
      className={`flex h-[52px] w-[84.5px] min-w-0 shrink flex-col items-center justify-center gap-[2px] rounded-full outline-none disabled:opacity-40 ${lit ? 'bg-(--kol-accent-primary) text-(--kol-accent-on-primary)' : `text-surface-on-primary ${menu ? '' : 'active:bg-(--kol-fg-08)'}`}`}>
      <span className="flex size-7 items-center justify-center" data-tab-icon><Glyph name={icon} variant={lit && !tools ? 'solid' : 'outline'} size={size} /></span>
      {labels && <span className="max-w-full truncate text-(length:--kol-phone-label) leading-(--kol-phone-label-lh) [font-weight:var(--kol-phone-weight)] whitespace-nowrap" data-tab-name>{label}</span>}
    </button>
  )
  const toggle = (key) => setOpen((o) => (o === key ? null : key))
  return (
    <>
      <nav aria-label={ariaLabel} data-density="phone" data-mobile-tab-bar data-tools={tools ? '' : undefined} {...bar}
        className="kol-phone-tabs kol-overlay-surface fixed inset-x-[21px] bottom-[21px] z-40 mx-auto flex h-[62px] w-fit max-w-[calc(100%-42px)] items-center overflow-hidden rounded-full bg-(--kol-oq-08) px-[5px] font-[family-name:var(--kol-font-family-sans)] text-surface-on-primary">
        {inBar.map((i) => {
          const key = keyOf(i)
          return tab({ key, icon: i.icon, size: i.size, label: i.label, menu: i.menu, disabled: i.disabled,
            lit: tools ? !!i.lit : isLit(i),
            onClick: i.menu ? () => toggle(key) : tools ? (e) => { setOpen(null); i.onClick?.(e) } : () => go(i) })
        })}
        {overflow && tab({ key: '__more', icon: 'more', label: 'More', menu: true, lit: rest.some(isLit), onClick: () => toggle('__more') })}
      </nav>
      {more === 'list' && open === '__more' ? (
        <PhoneWindowRail title="More" onClose={() => setOpen(null)} flush>
          {rest.flatMap(pagesOf).map((i) => <PhoneListRow key={keyOf(i)} icon={i.icon} label={i.label} lit={isLit(i)} onClick={() => go(i)} />)}
        </PhoneWindowRail>
      ) : shown && (
        <Menu key={open} aria-label={shown.label} anchor={at.current[open]} open placement="bottom" offset={13} size="lg" onClose={() => setOpen(null)} onSelect={(row) => row.run?.()} groups={shown.groups} />
      )}
    </>
  )
}
