import { Button, usePopover, PopoverPanel, floatMotion } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'

/* taxonomy-ok: molecule — a card of nav Buttons with counts */

/**
 * RailFlyout — A section's pages in a hover card. A section's children beside the rail (float-everything W9 row 130, 2026-11-04): the hover card a 72
 * rail opens for a row that holds pages — the section's glyph and name (`kol-mono-14`), then its rows as nav Buttons
 * at lg (a 16 glyph, the label in the Button's type, a count in `kol-mono-10` at the end), on a card of the secondary
 * surface at radius 4 with its line (redrawn on KOL's tokens 2026-12-13, plan-2026-12-13-component-families 6.1),
 * the current one marked by its dot, never a fill (W11.1, 2026-11-12). With `anchor` it hangs right of that element (the popover); without, it is the card alone.
 * The exploration's `Dashboard rail flyout` (style-float--kol-ds-ui 9:14981).
 *
 * @param {string}   icon · {string} title   the section
 * @param {Array}    items    `[{ path, label, icon?, count? }]`
 * @param {string}   active   the current path
 * @param {Function} onPick   `(item) => void`
 * @param {Element}  anchor   the rail row the card hangs off; `open` shows it, `onOpenChange` hears it close
 * @param {boolean}  open · {Function} onOpenChange
 * @param {number}   width    the card's width (default 302)
 * @param {'solid'|'glass-dark'|'glass-light'} surface  accepted and nothing since 2026-12-13 (6.1): the card is the secondary surface
 * @param {boolean|Object} [motion=true]  with `anchor`, the card's enter and leave (it is held while it leaves — keep it mounted
 *                                and set `open` false) and its rows' hover: `true` the motion tokens (kol-component `floatMotion`) · `false` none ·
 *                                `{ duration, ease }` per app (FloatActionStatesAndMotion, 2026-11-04)
 * @param {string}   className
 * @param {ElementType} iconComponent  icon renderer seam for the section's and the rows' `icon` names (default kol-icons
 *                                `IconLoader`), as AppHub's: it gets `{ name, size, className }`
 */
export default function RailFlyout({ icon, title, items = [], active, onPick, anchor, open = true, onOpenChange, width = 302, surface = 'solid', motion = true, className = '', iconComponent }) {
  const Glyph = iconComponent ?? IconLoader
  const popover = usePopover({ open: !!anchor && open, onOpenChange, placement: 'right-start', offset: 8, click: false, referenceElement: anchor ?? null, role: 'menu' })
  const card = (
    <div role="menu" aria-label={title} className={`kol-rail-flyout flex flex-col gap-0.5 p-2 bg-surface-secondary border border-ui-line rounded-(--kol-radius-4) ${anchor ? '' : className}`.trim()} style={{ width, ...(anchor ? null : floatMotion(motion).style) }}>
      <div className="flex items-center gap-3 px-2 pt-2 pb-3">
        {icon && <Glyph name={icon} size={18} className="text-oq-96" />}
        <span className="kol-mono-14 text-emphasis">{title}</span>
      </div>
      {items.map((i) => {
        const current = i.path != null && i.path === active
        return (
          <Button key={i.path ?? i.label} variant="ghost" size="md" iconLeft={i.icon} iconSize={16} iconComponent={iconComponent} aria-current={current ? 'page' : undefined} className="w-full justify-start [&>span]:flex-1" onClick={() => onPick?.(i)}>
            <span className="flex-1 text-left">{i.label}</span>
            {i.count != null && <span className="kol-mono-10 text-oq-64">{i.count}</span>}
            {current && <IconLoader name="ascii-dot" size={24} style={{ margin: -5 }} className="text-oq-88" />}
          </Button>
        )
      })}
    </div>
  )
  if (!anchor) return card
  return <PopoverPanel popover={popover} panel={false} focus={false} motion={motion} className={className}>{card}</PopoverPanel>
}
