import { useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import IconGlyph from '../utilities/IconGlyph.jsx'
import ButtonBase from '../atoms/ButtonBase.jsx'

/**
 * NavRow: A row in a Rail that goes somewhere. A row in a Rail that takes you to a place, lit when you are there.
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
 * @param {ReactNode}        [children]        rows under this one; a press opens and folds them, and with `href` the name is the link
 * @param {boolean}          [heading=false]   a quiet label over a part of the rail, in place of a row
 * @param {boolean}          [fold=true]       with rows under it: a press folds them; `false` keeps them open
 * @param {boolean}          [open]            the rows under it are shown; without it the row keeps count itself
 * @param {boolean}          [defaultOpen=true]  shown at the start
 * @param {Function}         [onOpenChange]    `(open) => void`
 * @param {string}           [className]       extra classes
 */
const SIZE = { md: { row: 'kol-nav-row--md h-8 gap-2 pl-2', icon: 16 }, sm: { row: 'h-[var(--kol-rail-row-h)] gap-[11px] pl-[7px]', icon: 18 }, xs: { row: 'h-6 gap-2 pl-2', icon: 16 } }

function NavRowGroup({ size, icon, label, count, href, linkComponent: Link = 'a', onClick, heading, fold = true, open, defaultOpen = true, onOpenChange, children }) {
  const [own, setOwn] = useState(defaultOpen)
  const shown = !fold || (open ?? own)
  const toggle = () => { if (open === undefined) setOwn(!shown); onOpenChange?.(!shown) }
  const press = fold ? { role: 'button', tabIndex: 0, 'aria-expanded': shown, onClick: toggle,
    onKeyDown: (e) => { if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggle() } } } : {}
  const name = href
    ? <Link {...(Link === 'a' ? { href } : { to: href })} className="truncate" onClick={(e) => { e.stopPropagation(); onClick?.(e) }}>{label}</Link>
    : <span className="truncate">{label}</span>
  return (
    <div>
      {heading ? (
        <div className="shell-rail-label kol-ui-label" {...press}>
          <span className="flex min-w-0 items-center gap-2">{icon}{name}</span>
          <span className="flex shrink-0 items-center gap-2">{!shown && count != null && <span className="text-subtle">({count})</span>}</span>
        </div>
      ) : (
        <div className="shell-rail-group">
          <Row as="div" size={size} icon={icon} label={name} count={count} {...press} className={fold ? 'cursor-pointer' : ''}
            trailing={fold && <IconGlyph name="chevron-right" className={`kol-rail-chevron text-oq-64 kol-motion-turn ${shown ? 'rotate-90' : ''}`} />} />
        </div>
      )}
      {shown && children}
    </div>
  )
}

export default function NavRow(props) {
  return props.heading || props.children != null ? <NavRowGroup {...props} /> : <Row {...props} />
}

function Row({ as, size = 'sm', icon, iconColor, label, selected = false, lit = false, count, trailing, href, linkComponent: Link = 'a', onClick, disabled = false, className = '', ...rest }) {
  const v = SIZE[size] ?? SIZE.sm
  return (
    <ButtonBase as={as} href={href} linkComponent={Link} disabled={disabled} {...rest} hover={!selected && (!as || rest.role === 'button')} aria-current={selected ? 'page' : undefined} onClick={onClick}
      className={`kol-nav-row flex ${v.row} ml-[calc(var(--kol-rail-row-out,0px)*-1)] w-[calc(100%+var(--kol-rail-row-out,0px)+var(--kol-rail-row-out-end,0px))] min-w-0 shrink-0 items-center pr-2 text-left antialiased ${selected ? 'is-selected' : ''} ${lit && !selected ? 'is-lit' : ''} ${className}`.trim()}>
      {icon && typeof icon !== 'string' ? icon : icon && /^chevrons?-/.test(icon) ? <span className="flex shrink-0 items-center justify-center" style={{ width: v.icon, height: v.icon, color: iconColor }}><IconLoader name={icon} size={12} className="kol-chevron kol-rail-chevron" /></span>
        : icon && (iconColor ? <span className="flex" style={{ color: iconColor }}><IconLoader name={icon} size={v.icon} /></span> : <IconLoader name={icon} size={v.icon} />)}
      <span className="min-w-0 flex-1 truncate">{label}</span>
      {count != null && <span className="kol-nav-row-count shrink-0 tabular-nums">{count}</span>}
      {trailing}
    </ButtonBase>
  )
}
