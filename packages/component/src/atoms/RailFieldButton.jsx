import { isValidElement } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import ButtonBase from './ButtonBase.jsx'

/**
 * RailFieldButton — A right rail row that opens its settings. A row in an editor's right rail that opens its settings, such as a fill or an effect.
 *
 * @param {ReactNode}            children          what the row is, such as the color's hex or the effect's name
 * @param {string|ReactNode}     [icon]            a swatch or an icon before it, by name or your own
 * @param {boolean}              [pressed]         its settings are open
 * @param {boolean}              [muted=false]     it is turned off
 * @param {boolean}              [disabled=false]  it has nothing to open
 * @param {'xs'|'sm'|'md'|'lg'}  [size='xs']       24, 28, 32 or 40 high
 * @param {Function}             [onClick]         called on a press
 * @param {string}               [className]       extra classes
 */
export default function RailFieldButton({ children, icon, pressed, muted = false, disabled = false, size = 'xs', className = '', ...rest }) {
  return (
    <ButtonBase hover={false} disabled={disabled} aria-pressed={pressed} {...rest}
      className={`kol-btn kol-btn-field kol-btn-${size}${muted ? ' kol-btn-muted' : ''}${pressed ? ' kol-btn-pressed' : ''} ${className}`.trim()}>
      <span className="flex min-w-0 items-center" style={{ gap: 'var(--kol-btn-gap, 8px)' }}>
        {icon && (isValidElement(icon) ? <span className="inline-flex shrink-0">{icon}</span> : <IconLoader name={icon} size={16} className="kol-btn-svg" />)}
        <span className="min-w-0 truncate">{children}</span>
      </span>
    </ButtonBase>
  )
}
