import { useRef, useState } from 'react'
import { Menu } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { PhoneListRow, PhoneWindowRail } from './PhoneScreen.jsx'

const IN_BAR = 5

const activePath = (items, path) => items
  .filter((i) => (i.path === '/' ? path === '/' : path === i.path || path.startsWith(`${i.path}/`)))
  .sort((a, b) => b.path.length - a.path.length)[0]?.path

/**
 * PhoneNav: An app's places on a phone. As a bar at the foot of the screen.
 *
 * It wears the tool rail's shape on a fill that stands off the page, with every place's name under its icon. Up to five places stand in the bar. With more, the first four stand there and More lists the rest.
 *
 * @param {Array}       items           `{ path, label, icon }` for each place; `size` is its icon's, `onPress` runs in place of going there, and `selected` lights it whatever the path is
 * @param {string}      [currentPath=/] the path that is open; the longest match is lit
 * @param {Function}    onNavigate      `(path)` on a press
 * @param {ElementType} [iconComponent] draws the icons in place of IconLoader
 * @param {'menu'|'list'} [more='menu']  how More shows the places past the bar: a small menu, or a full list that comes up from the foot
 * @param {string}      [ariaLabel=Tabs] the name of the bar
 */
export default function PhoneNav({ items = [], currentPath = '/', onNavigate, iconComponent: Glyph = IconLoader, more = 'menu', ariaLabel = 'Tabs' }) {
  const [open, setOpen] = useState(false)
  const moreRef = useRef(null)
  const overflow = items.length > IN_BAR
  const inBar = overflow ? items.slice(0, IN_BAR - 1) : items
  const rest = overflow ? items.slice(IN_BAR - 1) : []
  const routed = activePath(items.filter((i) => i.path != null), currentPath)
  const isLit = (i) => i.selected ?? (i.path != null && i.path === routed)
  const go = (i) => { setOpen(false); if (i.onPress) i.onPress(); else onNavigate?.(i.path) }
  const tab = ({ key, icon, size = 28, label, lit, onClick, refEl }) => (
    <button key={key} ref={refEl} type="button" aria-label={label} aria-current={lit ? 'page' : undefined} onClick={onClick} data-mobile-tab={label}
      className={`flex h-[52px] max-w-[91px] min-w-0 flex-1 flex-col items-center justify-center gap-[2px] rounded-(--kol-radius-4) outline-none ${lit ? 'bg-(--kol-accent-primary) text-(--kol-accent-on-primary)' : 'text-surface-on-primary'}`}>
      <span className="flex size-7 items-center justify-center" data-tab-icon><Glyph name={icon} variant={lit ? 'solid' : 'outline'} size={size} /></span>
      <span className="text-(length:--kol-phone-label) leading-(--kol-phone-label-lh) [font-weight:var(--kol-phone-weight)] whitespace-nowrap" data-tab-name>{label}</span>
    </button>
  )
  return (
    <nav aria-label={ariaLabel} data-mobile-tab-bar
      className="kol-phone-tabs kol-tool-rail--dock kol-overlay-surface fixed right-[calc(21px+var(--kol-phone-rail-w))] left-[21px] mx-auto max-w-[476px] bg-(--kol-oq-08) bottom-[max(21px,var(--kol-safe-bottom))] z-40 flex h-[62px] items-center justify-around overflow-hidden px-[5px] font-[family-name:var(--kol-font-family-sans)] text-surface-on-primary">
      {inBar.map((i) => tab({ key: i.path ?? i.id ?? i.label, icon: i.icon, size: i.size, label: i.label, lit: !open && isLit(i), onClick: () => go(i) }))}
      {overflow && tab({ key: '__more', icon: 'more', label: 'More', lit: open || rest.some(isLit), onClick: () => setOpen((o) => !o), refEl: moreRef })}
      {overflow && more === 'list' && open && (
        <PhoneWindowRail title="More" onClose={() => setOpen(false)} flush>
          {rest.map((i) => <PhoneListRow key={i.path ?? i.id ?? i.label} icon={i.icon} label={i.label} lit={isLit(i)} onClick={() => go(i)} />)}
        </PhoneWindowRail>
      )}
      {overflow && more === 'menu' && (
        <Menu aria-label="More" anchor={moreRef} open={open} placement="bottom-end" size="lg" onClose={() => setOpen(false)} onSelect={(row) => row.run?.()}
          groups={[{ rows: rest.map((i) => ({ label: i.label, icon: i.icon ? <Glyph name={i.icon} size={16} /> : undefined, highlighted: isLit(i), run: () => go(i) })) }]} />
      )}
    </nav>
  )
}
