import { useState } from 'react'
import { Button, usePopover, PopoverPanel, floatSurfaceClass, floatMotion } from '@kolkrabbi/kol-component'
import { MenuFloatRows, MenuFloat } from '@kolkrabbi/kol-component'

/* taxonomy-ok: molecule — a float Button that opens the More sheet's rows */

/**
 * RailTrigger — A corner button that opens the hidden rail. The rail's hidden state (float-everything W9 row 129, 2026-11-04): no rail space is reserved — one 44
 * float button at the page's corner, the breadcrumb beside it (`kol-app-hint`, oq-64), and a press opens the whole
 * nav as a float card over the page (the title with its ×, then the rail's rows as the float menu — a row with `sub`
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
  const popover = usePopover({ open, onOpenChange: setOpen, placement: 'bottom-start', offset: 8, dismiss: { outsidePress: (e) => !e.target?.closest?.('.kol-float-level') } })
  const card = `kol-more-sheet kol-more-sheet-float ${floatSurfaceClass(surface, true)}`
  const pick = (x) => { setOpen(false); if (x.restore) { onRestore?.(); return } if (x.onPress) { x.onPress(); return } if (x.path) onNavigate?.(x.path) }
  return (
    <div className={`kol-rail-trigger kol-float-chrome inline-flex items-center gap-4 ${className}`.trim()} style={floatMotion(motion).style}>
      <span ref={popover.refs.setReference} {...popover.getReferenceProps()} className="inline-flex">
        <Button size="md" iconOnly="hamburger" aria-label="Open navigation" aria-haspopup="menu" aria-expanded={open} className={floatSurfaceClass(surface)} />
      </span>
      {breadcrumb && <span className="kol-app-hint text-oq-64">{Array.isArray(breadcrumb) ? breadcrumb.join('  /  ') : breadcrumb}</span>}
      <PopoverPanel popover={popover} panel={false} focus={false} motion={motion} className={`${card} w-[280px]`} style={{ maxWidth: 'calc(100vw - 24px)' }}>
        <MenuFloat cardClass={card} onLeaf={pick} title={title}
          titleActions={<Button variant="ghost" size="xs" iconOnly="x" aria-label="Close" onClick={() => setOpen(false)} />}>
          <MenuFloatRows items={items.filter((i) => !i.heading)} active={currentPath} onPick={pick} iconComponent={iconComponent} itemsFirst
            actions={onRestore ? [{ label: 'Show navigation', icon: 'panel-left', restore: true }] : undefined} />
        </MenuFloat>
      </PopoverPanel>
    </div>
  )
}
