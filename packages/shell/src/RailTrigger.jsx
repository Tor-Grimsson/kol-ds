import { useState } from 'react'
import { Button, IconLoader, Menu, floatSurfaceClass, floatMotion } from '@kolkrabbi/kol-component'

/* taxonomy-ok: molecule — a Button that opens a Menu */

/**
 * RailTrigger — A corner button that opens the hidden rail. The rail's hidden state (float-everything W9 row 129, 2026-11-04): no rail space is reserved — one 44
 * float button at the page's corner, the breadcrumb beside it (`kol-app-hint`, oq-64), and a press opens the whole
 * nav as a Menu over the page (the title with its ×, then the rail's rows — a row with `sub`
 * opens its level in place). Escape and an outside press close it; a pick routes and closes. `AppShell railTrigger`
 * draws it while the rail is hidden. The exploration's `Hidden navigation · Closed` + `Temporary navigation overlay`
 * (style-float--kol-ds-ui 9:15047 · 9:15071).
 *
 * @param {Array}    items        `[{ path, label, icon?, sub? }]` — the nav, in rail order
 * @param {string}   currentPath  the current route, lit in the card
 * @param {Function} onNavigate   `(path) => void`
 * @param {string}   title        the card's head (the app's name)
 * @param {string|string[]} breadcrumb  the words beside the button, or crumbs joined by ` / `
 * @param {'solid'|'glass-dark'|'glass-light'} surface  what the button and the card are made of (default `solid`)
 * @param {Function} [onRestore]  a "Show navigation" row at the card's foot brings the rail back as it was (FloatRailOverlayShadowRestore,
 *                                2026-11-04 — FloatLayout passes its `lastShown`, the same path as Panels ⌄); unset, no row
 * @param {boolean|Object} [motion=true]  the card's enter and leave and the button's states: `true` the `--kol-float-*` tokens ·
 *                                `false` none · `{ duration, ease }` per app (FloatActionStatesAndMotion, 2026-11-04)
 * @param {string}   className
 * @param {ElementType} iconComponent  icon renderer seam for the items' `icon` names (default kol-icons `IconLoader`), AppHub's
 *                                seam and contract: it gets `{ name, size, className }`
 */
export default function RailTrigger({ items = [], currentPath = '/', onNavigate, title, breadcrumb, surface = 'solid', onRestore, motion = true, className = '', iconComponent }) {
  const [open, setOpen] = useState(false)
  const pick = (x) => { setOpen(false); if (x.onPress) { x.onPress(); return } if (x.path) onNavigate?.(x.path) }
  const Glyph = iconComponent ?? IconLoader
  const rows = (list) => list.filter((i) => !i.heading).map((i) => ({
    key: i.path ?? i.label,
    label: i.label,
    icon: i.icon && <Glyph name={i.icon} size={16} />,
    indicator: i.path != null && i.path === currentPath ? 'dot' : undefined,
    items: i.sub?.length ? rows(i.sub) : undefined,
    onClick: () => pick(i),
  }))
  return (
    <div className={`kol-rail-trigger kol-float-chrome inline-flex items-center gap-4 ${className}`.trim()} style={floatMotion(motion).style}>
      <Menu open={open} onOpenChange={setOpen} beside={false} motion={motion} offset={8} aria-label={title}
        panelClassName={surface === 'solid' ? '' : floatSurfaceClass(surface, true)} panelStyle={{ width: 280, maxWidth: 'calc(100vw - 24px)' }}
        items={[...rows(items), ...(onRestore ? [{ key: 'restore', label: 'Show navigation', icon: 'panel-left', onClick: onRestore }] : [])]}
        trigger={({ props }) => <Button size="md" iconOnly="hamburger" aria-label="Open navigation" aria-expanded={open} className={floatSurfaceClass(surface)} {...props} />}>
        <div className="flex w-full min-w-0 shrink-0 items-center justify-between gap-2 pl-2 pb-2">
          <span className="kol-app-panel text-emphasis min-w-0 flex-1 truncate">{title}</span>
          <Button variant="ghost" size="xs" iconOnly="x" aria-label="Close" onClick={() => setOpen(false)} />
        </div>
      </Menu>
      {breadcrumb && <span className="kol-app-hint text-oq-64">{Array.isArray(breadcrumb) ? breadcrumb.join('  /  ') : breadcrumb}</span>}
    </div>
  )
}
