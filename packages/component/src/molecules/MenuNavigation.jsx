import { useEffect, useRef, useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import ButtonBase from '../atoms/ButtonBase.jsx'
import { PopoverPanel, usePopover } from '../utilities/Popover.jsx'
import { MenuTrigger } from './Menu.jsx'

const OPEN_DELAY = 120
const CLOSE_DELAY = 160

/**
 * MenuNavigation — A site's navigation menu: a row of links, some of which open a card of more links on hover or press.
 *
 * Pointing at a name opens its card, and moving along the row swaps the card at once. A press opens and closes it too.
 * The arrow keys walk the row and the links in a card, Enter or Down opens a card from the keyboard, Escape closes it.
 *
 * @param {Array}               items             the row: `{ label, href, onClick }` for a plain link, `{ label, links, columns }` for a card of links, or `{ label, content }` for your own card; a link is `{ title, description, icon, href, onClick }`
 * @param {'sm'|'md'}           [size='md']       the row's height
 * @param {ElementType}         [linkComponent]   a router's Link, given `to` in place of `href`
 * @param {string}              [aria-label='Main']  the name of the navigation
 * @param {string}              [className]       extra classes
 */
export default function MenuNavigation({ items = [], size = 'md', linkComponent, 'aria-label': ariaLabel = 'Main', className = '' }) {
  const [open, setOpen] = useState(null)
  const triggers = useRef([])
  const timer = useRef(null)
  const fromKeys = useRef(false)
  const panel = useRef(null)
  const popover = usePopover({
    open: open != null,
    onOpenChange: (o) => { if (!o) setOpen(null) },
    placement: 'bottom-start',
    click: false,
    role: 'dialog',
    referenceElement: open != null ? triggers.current[open] : null,
  })

  useEffect(() => () => clearTimeout(timer.current), [])
  useEffect(() => {
    if (open == null || !fromKeys.current) return
    fromKeys.current = false
    requestAnimationFrame(() => panel.current?.querySelector('a, button')?.focus())
  }, [open])

  const later = (fn, ms) => { clearTimeout(timer.current); timer.current = setTimeout(fn, ms) }
  const enter = (i) => {
    if (!hasCard(items[i])) { later(() => setOpen(null), CLOSE_DELAY); return }
    if (open != null) { clearTimeout(timer.current); setOpen(i) } else later(() => setOpen(i), OPEN_DELAY)
  }
  const leave = () => later(() => setOpen(null), CLOSE_DELAY)
  const stay = () => clearTimeout(timer.current)

  const rowKey = (i) => (e) => {
    const n = items.length
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault()
      triggers.current[(i + (e.key === 'ArrowRight' ? 1 : n - 1)) % n]?.focus()
    } else if ((e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') && hasCard(items[i])) {
      e.preventDefault()
      fromKeys.current = true
      setOpen(i)
    } else if (e.key === 'Escape' && open != null) {
      setOpen(null)
    }
  }
  const cardKey = (e) => {
    const links = [...(panel.current?.querySelectorAll('a, button') ?? [])]
    const at = links.indexOf(document.activeElement)
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      links[(at + (e.key === 'ArrowDown' ? 1 : links.length - 1)) % links.length]?.focus()
    } else if (e.key === 'Escape') {
      e.preventDefault()
      const i = open
      setOpen(null)
      triggers.current[i]?.focus()
    }
  }

  const item = open != null ? items[open] : null
  return (
    <nav aria-label={ariaLabel} className={`kol-menu-navigation ${className}`.trim()}>
      <ul className="m-0 flex list-none items-center gap-1 p-0">
        {items.map((it, i) => {
          const card = hasCard(it)
          return (
            <li key={it.label} onPointerEnter={() => enter(i)} onPointerLeave={leave}>
              <MenuTrigger
                ref={(el) => { triggers.current[i] = el }}
                size={size}
                chevron={card}
                open={open === i}
                href={card ? undefined : it.href}
                linkComponent={card ? undefined : linkComponent}
                aria-expanded={card ? open === i : undefined}
                onClick={card ? () => { clearTimeout(timer.current); setOpen(open === i ? null : i) } : it.onClick}
                onKeyDown={rowKey(i)}
              >
                {it.label}
              </MenuTrigger>
            </li>
          )
        })}
      </ul>
      {item && (
        <PopoverPanel popover={popover} focus={false} motion panelRef={(n) => { panel.current = n }}
          floatingProps={{ onPointerEnter: stay, onPointerLeave: leave, onKeyDown: cardKey }}
          className="p-1">
          {item.content ?? (
            <ul className={`m-0 grid list-none gap-1 p-0 ${item.columns === 2 ? 'grid-cols-2' : 'grid-cols-1'}`}>
              {item.links.map((l) => (
                <li key={l.title} className="flex">
                  <ButtonBase href={l.href} linkComponent={linkComponent} onClick={() => { l.onClick?.(); setOpen(null) }}
                    className="flex w-56 items-start gap-3 rounded-[var(--kol-radius-8)] p-3 text-left no-underline [--kol-press-hover-bg:var(--kol-state-hover)]">
                    {l.icon && <IconLoader name={l.icon} size={16} className="mt-0.5 shrink-0 text-oq-64" />}
                    <span className="flex min-w-0 flex-col gap-1">
                      <span className="kol-field-label text-emphasis">{l.title}</span>
                      {l.description != null && <span className="kol-field-description line-clamp-2">{l.description}</span>}
                    </span>
                  </ButtonBase>
                </li>
              ))}
            </ul>
          )}
        </PopoverPanel>
      )}
    </nav>
  )
}

const hasCard = (it) => !!(it?.links?.length || it?.content)
