import { forwardRef } from 'react'
import { PopoverShell } from '../utilities/Popover.jsx'

/**
 * ModalShell: The window every dialog draws. A header, a body that scrolls and a row of buttons.
 *
 * @param {ReactNode}                    [title]      the heading; with it, or with `onClose`, `leading`, `actions` or `width`, the shell draws the whole window
 * @param {Function}                     [onClose]    shows the close button and is called by it
 * @param {ReactNode}                    [leading]    before the title, such as an icon or tabs
 * @param {ReactNode}                    [actions]    after the title, before the close
 * @param {boolean}                      [line=false] a line under the header
 * @param {ReactNode}                    [footer]     the row of buttons at the bottom
 * @param {string|number}                [width]      any CSS length
 * @param {'lift'|'bordered'|'settings'} [variant='lift']  without a title: the floating surface, the page surface behind a hairline, or the generator's settings window
 * @param {ReactNode|false}              [header]     without a title: drawn first; with one, `false` leaves the header out
 * @param {ReactNode}                    children     the body
 * @param {string}                       [className]  padding, gap and size
 */
const VARIANTS = {
  lift: { className: 'kol-overlay-panel rounded-[var(--kol-modal-r)]', style: {} },
  bordered: { className: 'border border-ui-line rounded-[var(--kol-modal-r)]', style: { background: 'var(--kol-surface-primary)', color: 'var(--kol-surface-on-primary)' } },
  settings: { className: 'rounded-[var(--kol-radius-20)] bg-surface-secondary text-scream font-(family-name:--kol-font-family-sans) shadow-[var(--kol-shadow-float)]', style: {} },
}

const ModalShell = forwardRef(function ModalShell(props, ref) {
  if (props.title != null || props.leading || props.actions || props.onClose || props.width != null) {
    const { variant, ...shell } = props // eslint-disable-line no-unused-vars
    return <PopoverShell ref={ref} {...shell} />
  }
  const { variant = 'lift', header, footer, className = '', style, children, ...rest } = props
  const look = VARIANTS[variant] ?? VARIANTS.lift
  return (
    <div ref={ref} {...rest} className={`kol-modal flex flex-col ${look.className} ${className}`.trim()} style={{ ...look.style, ...style }}>
      {header}
      {children}
      {footer}
    </div>
  )
})

export default ModalShell
