import { IconLoader } from '@kolkrabbi/kol-icons'
import { KbdKeys } from '../atoms/Kbd.jsx'
import { Tooltip } from '../utilities/Popover.jsx'

/* taxonomy-ok: molecule — a 32 tile Button-like press with your icon, named by the Tooltip with its key */

/**
 * ToolRailSlot — One 32 square tile in the dock, named in a tooltip with its key.
 *
 * @param {string} icon  the icon's name
 * @param {number} [iconSize=22]  the icon's size
 * @param {string} label  its name, also the tooltip
 * @param {string|string[]} [kbd]  the key shown in the tooltip
 * @param {boolean} [active=false]  the tool in use, in the accent
 * @param {boolean} [lit=false]  a toggle that is on, in the field fill
 * @param {boolean} [filled=false]  the field fill at rest too, for a tile over a picture
 * @param {'tool'|'action'} [variant='tool']  `action` takes ButtonSplit's corners, to stand beside one
 * @param {'left'|'right'} [join]  the side that meets a neighbour square, so two tiles read as one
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
