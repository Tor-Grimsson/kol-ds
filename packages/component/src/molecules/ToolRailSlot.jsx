import { IconLoader } from '@kolkrabbi/kol-icons'
import { KbdKeys } from '../atoms/Kbd.jsx'
import { Tooltip } from '../utilities/Popover.jsx'

/* taxonomy-ok: molecule — a 32 tile Button-like press with your icon, named by the Tooltip with its key */

/**
 * ToolRailSlot — One square tool tile in the dock. The dock's tool slot, one look: a 32 square tile, armed (`active`) in the accent, lit (`lit`) in the field,
 * its key in the tooltip; chrome in kol-theme `.kol-tool-slot`. kol-shell's ToolRail draws it. In kol-component since
 * 2026-12-03 (ToolRailSlotToComponent, kol-fxr: by his ruling that moved Breadcrumb, a control belongs in kol-component);
 * kol-shell re-exports it.
 *
 * @param {string} icon  your icons' name, drawn at `iconSize`
 * @param {number} [iconSize=22]  the glyph's box (ToolRailSlotFilledAndGlyphSize, kol-fxr 2026-12-03: the phone landing's 18 and 12)
 * @param {string} label  its name and the tooltip
 * @param {string|string[]} [kbd]  the tooltip's key
 * @param {boolean} [active]  the armed tool
 * @param {boolean} [lit]  a lit toggle
 * @param {boolean} [filled]  the field fill at rest, one step stronger on hover, as `ButtonSplit filled` (over a picture);
 *   unset oq-08 and oq-16, kolbox the field and the strong field
 * @param {'tool'|'action'} [variant='tool']  the corners, as ButtonSplit iconOnly's two: `tool` radius 4 (the dock), `action`
 *   the split's 5 (`--kol-btn-split-radius`), so a slot stands beside `ButtonSplit variant="action"` as the same tile
 * @param {'left'|'right'} [join]  the side that meets a neighbour 1 apart, squared (two slots as one control)
 */
export default function ToolRailSlot({ icon, label, kbd, active = false, lit = false, filled = false, variant, join, iconSize = 22, className = '', ...rest }) {
  return (
    <Tooltip label={kbd ? <>{label}<KbdKeys size="sm" keys={kbd} className="ml-2" /></> : label}>
      <button
        type="button"
        aria-label={label}
        aria-pressed={active || lit}
        data-dock-cell
        className={`kol-tool-slot${variant === 'action' ? ' kol-tool-slot--action' : ''}${active ? ' is-active' : lit ? ' is-lit' : ''}${filled ? ' is-filled' : ''}${join ? ` is-join-${join}` : ''} inline-flex size-8 shrink-0 items-center justify-center outline-none focus-visible:outline-solid focus-visible:outline-1 ${active || lit ? '' : 'disabled:opacity-40'} ${className}`.trim()}
        {...rest}
      >
        <IconLoader name={icon} size={iconSize} className="kol-icon-hairline shrink-0" />
      </button>
    </Tooltip>
  )
}
