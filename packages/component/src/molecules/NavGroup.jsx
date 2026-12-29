import { Children, useState } from 'react'
import IconGlyph from '../utilities/IconGlyph.jsx'
import ButtonBase from '../atoms/ButtonBase.jsx'
import NavRow from './NavRow.jsx'

/**
 * NavGroup: A Rail's row with rows under it. The icon and the name at the left, the arrow at the row's right end, the rows under it one step in along a thin line.
 *
 * The rows under it start on this row's name. For a tree of more than two levels, use a Tree.
 *
 * @param {ReactNode}        label               the group's name
 * @param {string|ReactNode} [icon]              an icon by your icons' name, or your own
 * @param {'md'|'sm'|'xs'}   [size='sm']         NavRow's sizes; give the rows under it the same one
 * @param {ReactNode}        [count]             a number before the arrow
 * @param {boolean}          [selected=false]    the row is the place you are on
 * @param {boolean}          [open]              the rows under it are shown; without it the group keeps count itself
 * @param {boolean}          [defaultOpen=true]  shown at the start
 * @param {Function}         [onOpenChange]      `(open) => void`
 * @param {Function}         [onClick]           the row is pressed; then the arrow alone opens and closes the group
 * @param {ReactNode}        children            the rows under it: NavRow, or one more NavGroup
 * @param {string}           [className]         extra classes on the row
 */
const UNDER = { md: 'pl-[7px]', sm: 'pl-3', xs: 'pl-[7px]' }

export default function NavGroup({ label, icon, size = 'sm', count, selected = false, open, defaultOpen = true, onOpenChange, onClick, children, className = '' }) {
  const [own, setOwn] = useState(defaultOpen)
  const shown = open ?? own
  const toggle = () => { if (open === undefined) setOwn(!shown); onOpenChange?.(!shown) }
  const arrow = <IconGlyph name={shown ? 'chevron-down' : 'chevron-right'} className="kol-rail-chevron text-oq-64" />
  return (
    <div className="ml-[calc(var(--kol-rail-row-out,0px)*-1)] w-[calc(100%+var(--kol-rail-row-out,0px)+var(--kol-rail-row-out-end,0px))] min-w-0 shrink-0" data-nav-group>
      <div className="[--kol-rail-row-out:0px] [--kol-rail-row-out-end:0px]">
        <div className="relative">
          <NavRow icon={icon} label={label} size={size} count={count} selected={selected} className={className} aria-expanded={onClick ? undefined : shown} onClick={onClick ?? toggle}
            trailing={onClick ? <span aria-hidden="true" className="w-4 shrink-0" /> : arrow} />
          {onClick && (
            <ButtonBase hover={false} aria-label={shown ? 'Collapse' : 'Expand'} aria-expanded={shown} onClick={toggle} className="absolute inset-y-0 right-2 flex items-center">
              {arrow}
            </ButtonBase>
          )}
        </div>
        {shown && (
          <ul className={`m-0 ml-4 flex list-none flex-col border-l border-ui-line ${UNDER[size] ?? UNDER.sm}`}>
            {Children.toArray(children).map((row) => <li key={row.key} className="min-w-0">{row}</li>)}
          </ul>
        )}
      </div>
    </div>
  )
}
