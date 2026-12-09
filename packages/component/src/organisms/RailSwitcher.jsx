import { forwardRef, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
/* taxonomy-ok: organism — nests Tooltip (utility) and IconLoader (atom) in a full-height Rail of its own. */
import { IconLoader } from '@kolkrabbi/kol-icons'
import { Tooltip } from '../utilities/Popover.jsx'
import { INSET } from '../hooks/glyphLadders.js'

/**
 * RailSwitcher — The narrow left rail that switches spaces. the narrow Rail at the far left that switches spaces (plan-2026-11-20-kolbox-everything-left W1.1). Top
 * to bottom: the mark (it opens the host's main menu), a divider, the spaces, and the foot rows at the bottom. Measured
 * on Figma's own navigation bar in Chrome 2026-11-20, and again by the rig 2026-11-23 (plan-2026-11-23-editor-measured-
 * against-figma W2, _tmp/2026-11-23-editor-diff): 48 wide plus its 1 edge line (49), the mark a 32 square at 8 in and 8
 * down (4 padding round its glyph); the divider 16 by 1 under it. Each space is a 48 by 40 row, the full width, 4 above
 * and below, the rows touching, the first at 56; its lit and hover wash a 32 tile centred in it (the kit's track radius).
 * The glyph is drawn at 18, the INSET ladder's md step (about 56% of the 32 tile, glyphLadders.js).
 * The host owns the list: a space is added by adding a row.
 *
 * One look: the panel, its edge line (`--kol-rail-line`, set by the theme; chrome in kol-theme `.kol-rail-switcher`), the
 *   docked rail's collapsed width (`--kol-rail-docked-w-collapsed`), the lit tile the selected fill and its ink
 *   (`--kol-ui-selected`, `--kol-ui-selected-ink`); every tooltip opens to the right of its button. `variant` is accepted and does nothing (it was `kolbox`, the one look; the ledger).
 * @param {ReactNode} [mark]       the mark, drawn in the 32 tile at the glyph's 18, INSET.md (the slot, 0.408.0: the host passes its
 *                                 own at its own size, e.g. kol-identity's `<IconIdentity name="fxr" size={18} />`); the system holds no app's mark
 * @param {string}   [markIcon]    the mark as a glyph name, read when `mark` is not passed; a name of your icons (an identity
 *                                 mark's name no longer resolves: the set left kol-icons in 0.81.0 for kol-identity)
 * @param {string}   [markLabel]   its tooltip and name (default "Main menu")
 * @param {boolean}  [markOpen]    the main menu is open (the tile stays lit)
 * @param {Function} [onMark]      a press on the mark
 * @param {Array}    items  the spaces [{ value, icon, label, shortcut? }] (`shortcut` shows in the row's tooltip)
 * @param {Array}    [foot] the rows at the foot [{ value?, icon, label, onClick? }]
 * @param {string}   [value]  the current space's value (lit)
 * @param {Function} [onSelect]  called with the pressed row (a space, or a foot row without its own onClick) and its
 *                               button, so a host can anchor a menu on it
 * The mark's element is the forwarded ref, so a host anchors its menu on it.
 */
const tile = 'inline-flex size-8 items-center justify-center rounded-track'
const rowCls = 'group flex h-10 w-12 shrink-0 items-center justify-center gap-0.5 py-1'
const focus = 'outline-none focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-offset-1 focus-visible:outline-(--kol-accent-primary)'

/* the lit tile: the one selected look (`--kol-ui-selected` and its ink; his rulings 2026-11-28 in kol-fxr and 2026-12-09,
 * selected is one look at every size). It was the field wash with the plain ink. */
const LIT = 'bg-(--kol-ui-selected) text-(--kol-ui-selected-ink)'

function Row({ row, lit, onSelect, tool = false }) {
  return (
    <Tooltip variant="kolbox" asChild placement="right" label={row.label} shortcut={row.shortcut}>
      <button type="button" aria-label={row.label} aria-current={!tool && lit ? 'page' : undefined} aria-pressed={tool ? lit : undefined}
        {...(tool ? { 'data-switcher-tool': row.value } : { 'data-space': row.value })}
        onClick={(e) => (row.onClick ? row.onClick() : onSelect?.(row, e.currentTarget))}
        className={`${rowCls} ${focus}`}>
        <span className={`${tile} ${lit ? LIT : 'text-(--kol-surface-on-primary) group-hover:bg-(--kol-ui-field)'}`}><IconLoader name={row.icon} size={INSET.md} /></span>
      </button>
    </Tooltip>
  )
}

const RailSwitcher = forwardRef(function RailSwitcher({ variant: _variant, mark, markIcon = 'wave', markLabel = 'Main menu', markOpen = false, onMark, items = [], foot = [], value, onSelect, className = '', ...rest }, ref) {
  return (
    <nav aria-label="Spaces" data-rail-switcher=""
      className={`kol-rail-switcher relative flex h-full w-(--kol-rail-docked-w-collapsed) shrink-0 flex-col items-start bg-(--kol-surface-secondary) pt-2 pb-1 after:absolute after:inset-y-0 after:right-0 after:w-px after:bg-(--kol-rail-line) ${className}`.trim()} {...rest}>
      <Tooltip variant="kolbox" asChild placement="right" label={markLabel}>
        <button ref={ref} type="button" aria-label={markLabel} aria-haspopup="menu" aria-expanded={markOpen} onClick={onMark} data-mark
          className={`${tile} ml-2 shrink-0 p-1 ${markOpen ? LIT : 'text-(--kol-surface-on-primary) hover:bg-(--kol-ui-field)'} ${focus}`}>
          {mark ?? <IconLoader name={markIcon} size={INSET.md} />}
        </button>
      </Tooltip>
      <span aria-hidden className="mx-4 mt-2 mb-[7px] h-px w-4 shrink-0 bg-(--kol-rail-line)" data-rail-switcher-divider />
      <div className="flex flex-col">{items.map((r) => <Row key={r.value} row={r} lit={r.value === value} onSelect={onSelect} />)}</div>
      {/* the open screen's own tools, drawn here by that screen through SwitcherTools */}
      <div className="flex flex-col" data-switcher-tools />
      {foot.length > 0 && <div className="mt-auto flex flex-col">{foot.map((r) => <Row key={r.value ?? r.label} row={r} lit={r.value != null && r.value === value} onSelect={onSelect} />)}</div>}
    </nav>
  )
})

/* SwitcherTools: a screen's own buttons in the switcher, under the spaces (kol-fxr's plan 91 8.2; RailSwitcherSlotsAndLit
 * 2026-12-09). The screen that owns them renders this anywhere in its tree; the rows are drawn in the switcher's slot, in
 * the switcher's own tile. items [{ value, icon, label, shortcut? }]; value the lit one, or null; onSelect(row, element).
 * Nothing is drawn while no switcher is on screen. */
export function SwitcherTools({ items = [], value = null, onSelect }) {
  const [slot, setSlot] = useState(null)
  useEffect(() => {
    const find = () => setSlot(document.querySelector('[data-switcher-tools]'))
    find()
    const seen = new MutationObserver(find)
    seen.observe(document.body, { childList: true, subtree: true })
    return () => seen.disconnect()
  }, [])
  if (!slot) return null
  return createPortal(items.map((r) => <Row key={r.value} tool row={r} lit={r.value === value} onSelect={onSelect} />), slot)
}

export default RailSwitcher
