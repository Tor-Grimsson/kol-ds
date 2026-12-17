import { IconLoader } from '@kolkrabbi/kol-icons'
import ButtonBase from '../atoms/ButtonBase.jsx'

/**
 * NavRow — A row in a Rail that takes you to a place, lit when you are there.
 *
 * @param {ReactNode}        label             the place's name
 * @param {string|ReactNode} [icon]            an icon by your icons' name, or your own
 * @param {'md'|'sm'|'xs'}   [size='sm']       32 high with the control's text and a 16 icon, 28 with an 18 icon, or 24 with a 16 icon for a long list
 * @param {boolean}          [selected=false]  the place you are on
 * @param {ReactNode}        [count]           a number at the right
 * @param {ReactNode}        [trailing]        something after the count
 * @param {string}           [iconColor]       the icon in a color of its own, such as a folder's
 * @param {boolean}          [lit=false]       files are dragged over it
 * @param {string}           [href]            the row is a link
 * @param {ElementType}      [linkComponent]   a router's Link, given `to` in place of `href`
 * @param {Function}         [onClick]         the row is pressed
 * @param {boolean}          [disabled=false]  cannot be pressed
 * @param {string}           [as]              the element, when the row holds its own link
 * @param {string}           [className]       extra classes
 */
const SIZE = { md: { row: 'kol-nav-row--md h-8 gap-2 pl-2', icon: 16 }, sm: { row: 'h-[var(--kol-rail-row-h)] gap-[11px] pl-[7px]', icon: 18 }, xs: { row: 'h-6 gap-2 pl-2', icon: 16 } }

export default function NavRow({ as, size = 'sm', icon, iconColor, label, selected = false, lit = false, count, trailing, href, linkComponent: Link = 'a', onClick, disabled = false, className = '', ...rest }) {
  const v = SIZE[size] ?? SIZE.sm
  return (
    <ButtonBase as={as} href={href} linkComponent={Link} disabled={disabled} {...rest} hover={!selected && (!as || rest.role === 'button')} aria-current={selected ? 'page' : undefined} onClick={onClick}
      className={`kol-nav-row flex ${v.row} w-full min-w-0 shrink-0 items-center pr-2 text-left antialiased ${selected ? 'is-selected' : ''} ${lit && !selected ? 'is-lit' : ''} ${className}`.trim()}>
      {icon && typeof icon !== 'string' ? icon : icon && /^chevrons?-/.test(icon) ? <span className="flex shrink-0 items-center justify-center" style={{ width: v.icon, height: v.icon, color: iconColor }}><IconLoader name={icon} size="var(--kol-app-chev-sm)" /></span>
        : icon && (iconColor ? <span className="flex" style={{ color: iconColor }}><IconLoader name={icon} size={v.icon} /></span> : <IconLoader name={icon} size={v.icon} />)}
      <span className="min-w-0 flex-1 truncate">{label}</span>
      {count != null && <span className="kol-nav-row-count shrink-0 tabular-nums">{count}</span>}
      {trailing}
    </ButtonBase>
  )
}
