import { Fragment } from 'react'
import Button from '../atoms/Button.jsx'
import { warnOnce } from '../atoms/buttonOldNames.jsx'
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

const OLD_LAYOUT = { row: {}, stack: { direction: 'stack' }, wrap: { wrap: true }, grid: { columns: 2 }, joined: { variant: 'icons' } }
const OLD_LAYOUT_NOW = { row: 'direction="row"', stack: 'direction="stack"', wrap: 'wrap', grid: 'columns={2}', joined: 'variant="icons"' }

/**
 * ButtonGroup: Buttons that belong together.
 *
 * @param {'buttons'|'icons'}                  [variant='buttons']  Buttons with a gap between them, or icon buttons joined in one bar
 * @param {'row'|'stack'}                      [direction='row']    side by side, stacked on a phone, or one under the other
 * @param {boolean}                            [wrap=false]         a row that breaks onto the next line
 * @param {number}                             [columns]            this many equal columns; an icon button fills its column too
 * @param {'left'|'center'|'right'|'between'}  [align='center']     where the buttons sit in a row
 * @param {string}                             [title]              a heading over them
 * @param {ReactNode}                          [children]           the buttons
 * @param {Array}                              [options]            the buttons of `icons`: `{ icon, ariaLabel, onPress, pressed, disabled }` for each
 * @param {'xs'|'sm'|'md'|'lg'}                [size='xs']          the height of `icons`: 24, 28, 32 or 40
 * @param {boolean}                            [disabled=false]     none of the `icons` can be pressed
 * @param {string}                             [className]          extra classes; `w-full` shares the width between the `icons`
 */
export default function ButtonGroup({ layout, ...props }) {
  if (layout) {
    if (layout === 'joined' && props.variant !== 'icons') return <OldChoice {...props} />
    warnOnce(`ButtonGroup:${layout}`, `ButtonGroup: layout="${layout}" is now ${OLD_LAYOUT_NOW[layout]}`)
  }
  return <Group {...props} {...OLD_LAYOUT[layout]} />
}

function Group({ variant = 'buttons', direction = 'row', wrap = false, columns, align = 'center', title, options = [], size, tone, className = '', children, ...rest }) {
  if (variant === 'icons') return <Icons options={options} tone={tone} size={size} className={className} {...rest} />
  if (wrap || columns) {
    return (
      <div {...rest} style={columns ? { gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`, ...rest.style } : rest.style}
        className={`${columns ? 'grid [&>.kol-btn-icon]:w-full' : 'flex flex-wrap items-center'} w-full min-w-0 gap-2 ${className}`.trim()}>{children}</div>
    )
  }
  return (
    <div {...rest} className={`${CONTAINER[align] || CONTAINER.center} ${className}`.trim()}>
      {title && <h3 className="kol-sans-heading-05 text-emphasis mb-6">{title}</h3>}
      <div className={`flex flex-col gap-(--kol-btn-group-gap,8px) ${direction === 'stack' ? 'kol-btn-group--stack' : `sm:flex-row sm:items-center ${JUSTIFY[align] || JUSTIFY.center}`}`.trim()}>{children}</div>
    </div>
  )
}

const GROUP_H = { xs: 'var(--kol-ctl-24)', sm: 'var(--kol-ctl-28)', 28: 'var(--kol-ctl-28)', md: 'var(--kol-ctl-32)', lg: 'var(--kol-ctl-40)' }

function Icons({ options, tone, size, disabled, ariaLabel, className, ...rest }) {
  const sunken = tone === 'sunken'
  if (sunken) warnOnce('ButtonGroup:sunken', 'ButtonGroup: tone="sunken" is now ToggleGroup')
  return (
    <div {...(ariaLabel && { role: 'group', 'aria-label': ariaLabel })} {...rest} style={size ? { '--kol-btn-group-h': GROUP_H[size], ...rest.style } : rest.style}
      className={`kol-btn-group--icons${sunken ? ' kol-btn-group--icons-sunken' : ''} inline-flex shrink-0 ${className}`.trim()}>
      {options.map(({ icon, ariaLabel: name, pressed, onPress, disabled: off, dividerBefore }) => (
        <Fragment key={name}>
          {dividerBefore && <span aria-hidden="true" className="kol-btn-group-rule" />}
          {sunken
            ? <Button iconOnly={icon} aria-label={name} aria-pressed={!!pressed} onClick={onPress} className="aspect-square h-full! w-auto!" />
            : <Button iconOnly={icon} size={size} aria-label={name} aria-pressed={pressed} disabled={disabled || off} className={pressed ? 'kol-btn-pressed' : ''} onClick={onPress} />}
        </Fragment>))}
    </div>
  )
}

function OldChoice({ options = [], variant, value, onChange, size, vertical, ariaLabel, className = '' }) {
  warnOnce('ButtonGroup:choice', 'ButtonGroup: a layout="joined" with a value is now ToggleGroup')
  return <ToggleGroup vertical={vertical} options={options} value={value} onChange={onChange} size={size} ariaLabel={ariaLabel} className={variant === 'track' ? `w-full ${className}` : className} />
}
