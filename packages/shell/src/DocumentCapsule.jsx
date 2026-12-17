import { useState } from 'react'
import { Button, MenuTrigger, usePopover, PopoverPanel } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { MenuFloatRows, MenuFloat } from '@kolkrabbi/kol-component'

/* taxonomy-ok: molecule — a float Button, a float MenuTrigger (the name), the More sheet's rows */

/**
 * DocumentCapsule — The open document's name and save state. The open document's capsule (float-everything W5 row 71, 2026-11-04): 48 tall, the way back (at full
 * ink, oq-96 — his frame 19:6067, plan-2026-11-05-float-editor W1.3), the
 * name (`kol-mono-14`) with a ▾ that opens its rows, and the save state (`kol-mono-12`, oq-64). The exploration's
 * `Document pill` (style-float--kol-ds-ui 9:9358). Off float since plan-2026-12-13-component-families 6.7: a bar on the
 * secondary surface with the line at radius 4, its menu card the same surface, type that follows the Style.
 *
 * @param {string}   name       the document
 * @param {string}   status     the save state, verbatim ("Saved")
 * @param {string}   statusIcon an icon before the status (`check` for a saved document) — a glyph is an Icon, never a text
 *                              character (plan-2026-11-06-buttons-page 1.4: the "✓" was a string)
 * @param {Function} onBack     the ← press; unset, no ←
 * @param {Array}    menuItems  `[{ label, icon?, onPress, sub? }]` — the ▾ menu's rows (MenuFloatRows float); unset with `onMenu`, the ▾ runs it
 * @param {Function} onMenu     `() => void` — the ▾ press when the consumer owns the menu
 * @param {'solid'|'glass-dark'|'glass-light'} surface  accepted and does nothing since 6.7 (the capsule is a bar)
 * @param {string}   className
 * @param {boolean}  breadcrumb  THE BREADCRUMB (kolbox's DocumentTitle, plan-2026-11-18-kolbox-system W31.2 batch 5; a plain
 *                              prop since plan-2026-11-29-one-set-fold W4 run 2): the top rail's document title (the file's
 *                              TopRail 36:9458), carried from apps/kolbox/src/ui/TopRail.jsx: the slash, then the `name` and
 *                              its 12 chevron, 12 apart. `onMenu(event)` the name's press (the host owns the menu, anchored
 *                              to the name; `ref` reaches the name's button); without it the name is not a button's press and
 *                              draws no chevron. `open` lights the name while its menu is up. No save state (W19.5: saving
 *                              raises a toast). Its look is the theme's (kol-theme `.kol-document-title--breadcrumb`)
 */
export default function DocumentCapsule({ name, status, statusIcon, onBack, menuItems, onMenu, surface = 'solid', breadcrumb = false, open: crumbOpen, ref, className = '' }) {
  if (breadcrumb) {
    return (
      <span className={`kol-document-title--breadcrumb flex min-w-0 items-center gap-3 ${className}`.trim()} data-document-title>
        <span className="kol-document-title-slash">/</span>
        <button
          ref={ref}
          type="button"
          aria-haspopup={onMenu ? 'menu' : undefined}
          aria-expanded={onMenu ? crumbOpen : undefined}
          disabled={!onMenu}
          onClick={onMenu}
          data-file-name
          className={`kol-document-title-name${crumbOpen ? ' is-open' : ''} inline-flex min-w-0 items-center gap-3 outline-none focus-visible:outline-solid focus-visible:outline-1`}
        >
          <span className="truncate">{name}</span>
          {onMenu && <IconLoader name="chevron-down" size={12} className={`kol-chevron shrink-0${crumbOpen ? '' : ' kol-document-title-chevron'}`} />}
        </button>
      </span>
    )
  }
  const [open, setOpen] = useState(false)
  const popover = usePopover({ open, onOpenChange: setOpen, placement: 'bottom-start', offset: 8 })
  const hasMenu = menuItems?.length > 0
  const card = 'flex flex-col gap-0.5 p-2 bg-surface-secondary border border-ui-line rounded-(--kol-radius-4)'
  return (
    <div className={`kol-document-capsule inline-flex items-center gap-3 h-12 pl-2 pr-4 bg-surface-secondary border border-ui-line rounded-(--kol-radius-4) ${className}`.trim()}>
      {onBack && <Button variant="ghost" size="xs" iconOnly="arrow-left" aria-label="Back" onClick={onBack} className="[--kol-tone-fg:var(--kol-oq-96)]" />}
      {hasMenu || onMenu ? (
        <span ref={hasMenu ? popover.refs.setReference : undefined} {...(hasMenu ? popover.getReferenceProps() : {})} className="inline-flex">
          <MenuTrigger open={hasMenu && open} iconRight="chevron-down" aria-haspopup="menu" aria-expanded={hasMenu ? open : undefined}
            onClick={hasMenu ? undefined : onMenu}
            style={{ '--kol-tone-bg': 'transparent' }}>
            {name}
          </MenuTrigger>
        </span>
      ) : (
        <span className="kol-mono-14 text-emphasis">{name}</span>
      )}
      {status && (
        <span className="kol-mono-12 text-oq-64 inline-flex items-center gap-1">
          {statusIcon && <IconLoader name={statusIcon} size={16} />}
          {status}
        </span>
      )}
      {hasMenu && (
        <PopoverPanel popover={popover} panel={false} focus={false} className={card} style={{ minWidth: 220, maxWidth: 'calc(100vw - 24px)' }}>
          <MenuFloat beside cardClass={card} onLeaf={() => setOpen(false)} title={name}>
            <MenuFloatRows actions={menuItems} onPick={() => setOpen(false)} />
          </MenuFloat>
        </PopoverPanel>
      )}
    </div>
  )
}
