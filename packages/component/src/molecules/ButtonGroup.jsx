import { Fragment } from 'react'
import Button from '../atoms/Button.jsx'
import ToggleGroup from './ToggleGroup.jsx'

const CONTAINER = {
  left: 'flex flex-col w-full',
  center: 'flex sm:inline-flex flex-col w-full sm:w-auto sm:mx-auto',
  right: 'flex flex-col w-full',
  between: 'flex flex-col w-full',
}

const JUSTIFY = {
  left: 'sm:justify-start',
  center: 'sm:justify-center',
  right: 'sm:justify-end',
  between: 'sm:justify-between',
}

/**
 * ButtonGroup — Buttons that belong together, in a row, a column or joined.
 *
 * @param {'row'|'stack'|'joined'|'wrap'|'grid'} [layout='row']     a row that stacks on a phone, a column, joined icon buttons, a row that wraps, or two equal columns
 * @param {'left'|'center'|'right'|'between'}    [align='center']   where the buttons sit in a row or a stack
 * @param {string}                               [title]            a heading over a row or a stack
 * @param {ReactNode}                            [children]         the buttons
 * @param {Array}                                [options]          the buttons of a `joined` group: `{ icon, ariaLabel, pressed, onPress }` for each
 * @param {'icons'}                              [variant]          `icons` with `joined`: the options as icon buttons side by side
 * @param {'sunken'}                             [tone]             draws a `joined` group as one bar
 * @param {'xs'|'sm'|'md'|'lg'}                  [size='xs']        the height of a `joined` group: 24, 28, 32 or 40
 * @param {string}                               [className]        extra classes
 */
export default function ButtonGroup({ layout = 'row', align = 'center', title, className = '', children, ...joined }) {
  if (layout === 'joined') return <Joined className={className} {...joined} />
  if (layout === 'wrap' || layout === 'grid') {
    return <div className={`${layout === 'grid' ? 'grid grid-cols-2' : 'flex flex-wrap items-center'} w-full min-w-0 gap-2 ${className}`.trim()} {...joined}>{children}</div>
  }
  return (
    <div className={[CONTAINER[align] || CONTAINER.center, className].filter(Boolean).join(' ')}>
      {title && <h3 className="kol-sans-heading-05 text-emphasis mb-6">{title}</h3>}
      <div
        className={[
          layout === 'stack' ? 'flex flex-col gap-2' : 'flex flex-col gap-2 sm:flex-row sm:gap-4 sm:items-center',
          layout === 'stack' ? '' : JUSTIFY[align] || JUSTIFY.center,
        ].filter(Boolean).join(' ')}
      >
        {children}
      </div>
    </div>
  )
}

const GROUP_H = { xs: 'var(--kol-ctl-24)', sm: 'var(--kol-ctl-28)', 28: 'var(--kol-ctl-28)', md: 'var(--kol-ctl-32)', lg: 'var(--kol-ctl-40)' }

function JoinedIcons({ options, tone, size, className }) {
  const sunken = tone === 'sunken'
  return (
    <div style={size ? { '--kol-btn-group-h': GROUP_H[size] } : undefined} className={`kol-btn-group--icons${sunken ? ' kol-btn-group--icons-sunken' : ' overflow-hidden'} inline-flex shrink-0 ${className}`}>
      {options.map(({ icon, ariaLabel, pressed, onPress, dividerBefore }) => (
        <Fragment key={ariaLabel}>
          {dividerBefore && <span aria-hidden="true" className="kol-btn-group-rule" />}
          {sunken
            ? <Button iconOnly={icon} aria-label={ariaLabel} aria-pressed={!!pressed} onClick={onPress} className="aspect-square h-full! w-auto!" />
            : <Button iconOnly={icon} size={size} aria-label={ariaLabel} pressed={pressed} onClick={onPress} />}
        </Fragment>))}
    </div>
  )
}

function Joined({ options = [], variant, tone, value, onChange, size, vertical, ariaLabel, className = '' }) {
  if (variant === 'icons') return <JoinedIcons options={options} tone={tone} size={size} className={className} />
  return <ToggleGroup track={!vertical} vertical={vertical} options={options} value={value} onChange={onChange} size={size} ariaLabel={ariaLabel} className={variant === 'track' ? `w-full ${className}` : className} />
}
