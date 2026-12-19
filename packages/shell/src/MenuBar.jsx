import { useEffect, useRef, useState } from 'react'
import { Menu } from '@kolkrabbi/kol-component'

/* taxonomy-ok: organism — a row of kol-component `Menu`s */

const TRIGGER = 'kol-menu-btn inline-flex items-center h-[26px] px-3 rounded-[var(--kol-radius-4)] font-[family-name:var(--kol-font-family-sans)] text-[13px] leading-[26px] text-[color:var(--kol-fg-emphasis)] whitespace-nowrap focus-visible:outline-none focus-visible:bg-[var(--kol-fg-08)]'

function MenuBarRail({ menus = [], children }) {
  const [open, setOpen] = useState(null)
  const refs = useRef({})
  const current = menus.find((m) => m.label === open)
  return (
    <nav aria-label="Menu bar" className="kol-menubar--rail flex h-14 shrink-0 items-center border-b px-4">
      {menus.map(({ label }) => (
        <button key={label} ref={(el) => { refs.current[label] = el }} type="button" aria-haspopup="menu" aria-expanded={open === label}
          onMouseDown={(e) => e.preventDefault()} onClick={() => setOpen((o) => (o === label ? null : label))} onPointerEnter={() => { if (open && open !== label) setOpen(label) }}
          className={`kol-menubar-trigger${open === label ? ' is-open' : ''} inline-flex items-center px-2 outline-none focus-visible:outline-1`}>{label}</button>
      ))}
      {current && <Menu key={open} aria-label={open} anchor={refs.current[open]} open onClose={() => setOpen(null)} items={current.items} panelClassName="kol-menubar-menu" />}
      <div className="ml-auto flex items-center gap-1">{children}</div>
    </nav>
  )
}

/**
 * MenuBar — The row of menus at the top of an app.
 *
 * The app's name first, its menus beside it, the `end` menus at the far right. Once one menu is open, pointing at another
 * opens it; ArrowLeft and ArrowRight walk along the bar; Escape closes.
 *
 * @param {string|Object} [app] the app's name, or `{ label, items }` when the name opens a menu
 * @param {Array} [menus=[]] `[{ label, items, width }]`; `items` are Menu's rows, and `width` the list's least width
 * @param {Array} [end=[]] menus at the far right, such as Help
 * @param {'bar'|'rail'} [variant=bar] a 40 high bar, or a rail's top bar with `children` at its end; `capsule` is deprecated and draws the bar
 * @param {ReactNode} [children] the rail bar's buttons at its end
 * @param {string} [className] on the bar
 */
let warned = false

export default function MenuBar(props) {
  if (props.variant === 'rail') return <MenuBarRail {...props} />
  if (props.variant === 'capsule' && import.meta.env?.DEV && !warned) { warned = true; console.warn('MenuBar: `variant="capsule"` is deprecated and goes in the next release; it draws the bar') }
  return <MenuBarOn {...props} />
}

function MenuBarOn({ app, menus = [], end = [], className = '' }) {
  const appMenu = typeof app === 'string' ? { label: app } : app
  const all = [...(appMenu ? [{ ...appMenu, app: true }] : []), ...menus, ...end]
  const [open, setOpen] = useState(null)
  const triggers = useRef([])
  const live = all.map((m, i) => (m.items?.length ? i : null)).filter((i) => i != null)

  useEffect(() => {
    if (open == null) return undefined
    const onKey = (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
      const row = e.target.closest?.('[role="menu"]')?.querySelector(':scope [data-active]')
      if (e.key === 'ArrowRight' && (row?.getAttribute('aria-haspopup') || e.target.closest?.('[role="menu"] [aria-haspopup="menu"][role="menuitem"]'))) return
      if (e.key === 'ArrowLeft' && e.target.closest?.('[role="menu"] [role="menu"]')) return
      e.preventDefault()
      const at = live.indexOf(open)
      const next = live[(at + (e.key === 'ArrowRight' ? 1 : -1) + live.length) % live.length]
      setOpen(next)
      triggers.current[next]?.focus()
    }
    document.addEventListener('keydown', onKey, true)
    return () => document.removeEventListener('keydown', onKey, true)
  }, [open, live.join()]) // eslint-disable-line react-hooks/exhaustive-deps

  const item = (m, i) => {
    if (!m.items?.length) {
      return <span key={`${m.label}-${i}`} className={`${TRIGGER} hover:bg-transparent ${m.app ? 'font-bold' : 'font-medium'}`}>{m.label}</span>
    }
    return (
      <Menu key={`${m.label}-${i}`} offset={5}
        open={open === i}
        onOpenChange={(v) => setOpen((cur) => (v ? i : cur === i ? null : cur))}
        items={m.items} minWidth={m.width} panelClassName="kol-menubar-menu"
        trigger={({ open: isOpen, props }) => (
          <button {...props} ref={(el) => { triggers.current[i] = el }} type="button" aria-expanded={isOpen}
            onPointerEnter={() => { if (open != null && open !== i) setOpen(i) }}
            className={`${TRIGGER} ${m.app ? 'font-bold' : 'font-medium'}`}>
            {m.label}
          </button>
        )}
      />
    )
  }

  const startCount = (appMenu ? 1 : 0) + menus.length
  return (
    <div role="menubar" aria-label="Menu bar" className={`kol-menubar flex items-center gap-1 h-10 px-4 shrink-0 bg-[var(--kol-surface-secondary)] border-b border-[var(--kol-fg-02)] ${className}`.trim()}>
      {all.slice(0, startCount).map((m, i) => item(m, i))}
      {end.length > 0 && <span className="flex-1" aria-hidden="true" />}
      {all.slice(startCount).map((m, j) => item(m, startCount + j))}
    </div>
  )
}
