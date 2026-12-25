import { useRef, useState } from 'react'
import { Menu } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'

const IN_BAR = 5

const activePath = (items, path) => items
  .filter((i) => (i.path === '/' ? path === '/' : path === i.path || path.startsWith(`${i.path}/`)))
  .sort((a, b) => b.path.length - a.path.length)[0]?.path

/**
 * PhoneNav — An app's places on a phone. As a bar at the foot of the screen.
 *
 * Up to five places stand in the bar, the icon over its name. With more, the first four stand there and More lists the rest.
 *
 * @param {Array}       items           `{ path, label, icon }` for each place; `size` is its icon's, `onPress` runs in place of going there, and `selected` lights it whatever the path is
 * @param {string}      [currentPath=/] the path that is open; the longest match is lit
 * @param {Function}    onNavigate      `(path)` on a press
 * @param {ElementType} [iconComponent] draws the icons in place of IconLoader
 * @param {string}      [ariaLabel=Tabs] the name of the bar
 */
export default function PhoneNav({ items = [], currentPath = '/', onNavigate, iconComponent: Glyph = IconLoader, ariaLabel = 'Tabs' }) {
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
      className={`flex h-[52px] max-w-[91px] min-w-0 flex-1 flex-col items-center justify-center gap-[2px] rounded-full outline-none ${lit ? 'bg-surface-primary' : ''}`}>
      <span className="flex size-7 items-center justify-center"><Glyph name={icon} size={size} /></span>
      <span className={`text-[10px] leading-[12px] font-medium whitespace-nowrap ${lit ? 'text-accent-primary' : 'text-surface-on-primary'}`}>{label}</span>
    </button>
  )
  return (
    <nav aria-label={ariaLabel} data-mobile-tab-bar
      className="kol-phone-tabs fixed inset-x-[21px] bottom-[21px] z-40 flex h-[62px] items-center justify-between overflow-hidden rounded-full border border-(--kol-fg-08) bg-(--kol-oq-16) px-[6px] font-[family-name:var(--kol-font-family-sans)] text-surface-on-primary">
      {inBar.map((i) => tab({ key: i.path ?? i.id ?? i.label, icon: i.icon, size: i.size, label: i.label, lit: isLit(i), onClick: () => go(i) }))}
      {overflow && tab({ key: '__more', icon: 'more', label: 'More', lit: open || rest.some(isLit), onClick: () => setOpen((o) => !o), refEl: moreRef })}
      {overflow && (
        <Menu aria-label="More" anchor={moreRef} open={open} placement="bottom-end" onClose={() => setOpen(false)} onSelect={(row) => row.run?.()}
          groups={[{ title: 'More', rows: rest.map((i) => ({ label: i.label, icon: i.icon ? <Glyph name={i.icon} size={16} /> : undefined, highlighted: isLit(i), run: () => go(i) })) }]} />
      )}
    </nav>
  )
}
