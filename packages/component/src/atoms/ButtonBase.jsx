import { isValidElement } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'

/**
 * ButtonBase — What everything you press stands on: the press, the hover, the focus ring and the disabled state.
 *
 * Button, the rows and the tabs are drawn on it. It has no size, padding, alignment or color: the part sets those, and
 * gives its hover colors as `--kol-press-hover-bg` and `--kol-press-hover-fg`.
 *
 * @param {ReactNode}        children         what is pressed
 * @param {string|ReactNode} [icon]           an icon before it, by name or your own
 * @param {number|string}    [iconSize=16]    the size of a named icon
 * @param {string}           [href]           an address; it becomes a link
 * @param {ElementType}      [linkComponent]  a router's Link, given `to` in place of `href`
 * @param {string}           [as]             another element, when it holds its own link or is one of a list
 * @param {boolean}          [hover=true]     takes the hover colors; off for the one that is already lit
 * @param {boolean}          [disabled=false] cannot be pressed
 * @param {string}           [type='button']  the button type in a form
 * @param {string}           [className]      the part's own classes
 */
export default function ButtonBase({ as, href, linkComponent: Link = 'a', type = 'button', hover = true, disabled = false, icon, iconSize = 16, className = '', children, ...rest }) {
  const link = !as && href != null && !disabled
  const Tag = as ?? (link ? Link : 'button')
  const own = as ? { 'aria-disabled': disabled || undefined } : link ? (Link === 'a' ? { href } : { to: href }) : { type, disabled }
  return (
    <Tag {...own} {...rest} className={`kol-press${hover && !disabled ? ' kol-press--hover' : ''} ${className}`.trim()}>
      {isValidElement(icon) ? icon : icon && <IconLoader name={icon} size={iconSize} className="kol-press-icon shrink-0" />}
      {children}
    </Tag>
  )
}
