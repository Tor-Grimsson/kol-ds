import { useEffect, useRef, useState } from 'react'
import { Menu } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'

/* taxonomy-ok: organism — a row of kol-component `Menu`s */

const CAPSULE_TRIGGER = 'kol-menu-btn inline-flex items-start gap-2 h-[26px] p-0 bg-transparent border-0 kol-app-label uppercase whitespace-nowrap text-fg-48 hover:text-(--kol-fg-80) aria-expanded:text-(--kol-fg-96) focus-visible:outline-none focus-visible:text-(--kol-fg-96) [&_svg]:mt-[3px]'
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
      {current && <Menu key={open} aria-label={open} anchor={refs.current[open]} open onClose={() => setOpen(null)} items={current.items} />}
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
 * @param {'bar'|'capsule'|'rail'} [variant=bar] a 40 high bar; the menus on a floating card in small caps; or a rail's top bar, with `children` at its end
 * @param {ReactNode} [children] the rail bar's buttons at its end
 * @param {string} [className] on the bar
 */
export default function MenuBar(props) {
  if (props.variant === 'rail') return <MenuBarRail {...props} />
  return <MenuBarOn {...props} />
}

function MenuBarOn({ app, menus = [], end = [], variant = 'bar', className = '' }) {
  const capsule = variant === 'capsule'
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
        items={m.items} minWidth={m.width}
        trigger={({ open: isOpen, props }) => (
          <button {...props} ref={(el) => { triggers.current[i] = el }} type="button" aria-expanded={isOpen}
            onPointerEnter={() => { if (open != null && open !== i) setOpen(i) }}
            className={capsule ? CAPSULE_TRIGGER : `${TRIGGER} ${m.app ? 'font-bold' : 'font-medium'}`}>
            {m.label}
            {capsule && <IconLoader name="chevron-down" size="var(--kol-app-chev-sm)" className="text-oq-48" />}
          </button>
        )}
      />
    )
  }

  const startCount = (appMenu ? 1 : 0) + menus.length
  if (capsule) {
    return (
      <div role="menubar" aria-label="Menu bar" className={`kol-menubar kol-menubar--capsule flex items-start gap-3 p-5 rounded-[var(--kol-app-window-r)] bg-[var(--kol-surface-secondary)] ${className}`.trim()}>
        {all.map((m, i) => item(m, i))}
      </div>
    )
  }
  return (
    <div role="menubar" aria-label="Menu bar" className={`kol-menubar flex items-center gap-1 h-10 px-4 shrink-0 bg-[var(--kol-surface-secondary)] border-b border-[var(--kol-fg-02)] ${className}`.trim()}>
      {all.slice(0, startCount).map((m, i) => item(m, i))}
      {end.length > 0 && <span className="flex-1" aria-hidden="true" />}
      {all.slice(startCount).map((m, j) => item(m, startCount + j))}
    </div>
  )
}
