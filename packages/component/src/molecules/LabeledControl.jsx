import { Children, cloneElement, isValidElement, useId } from 'react'
import FieldError from '../atoms/FieldError.jsx'
import { Tooltip } from '../utilities/Popover.jsx'

/**
 * LabeledControl: A label and its control, as one. A label, a control and a description, as one.
 *
 * @param {ReactNode}               [label]                  the label
 * @param {ReactNode}               children                 the control
 * @param {ReactNode}               [description]            a line under the control, read out with it
 * @param {ReactNode}               [error]                  what is wrong, under the control; it marks the control invalid
 * @param {ReactNode}               [hint]                   a note after the label, such as a value or a unit; with `align` at `sm`, a tooltip on the control
 * @param {'sm'|'md'}               [size='sm']              `sm` for a tool's rail, `md` for a form
 * @param {string}                  [htmlFor]                the `id` of the control; set for you on one control at `md`, or with a `description` or an `error`
 * @param {boolean}                 [horizontal=false]       the label beside the control
 * @param {'end'|'fill'}            [align]                  a row of settings: the control at the right end, or filling the row
 * @param {number|'auto'}           [labelWidth]             the width of the label beside the control; `auto` gives the control its own width
 * @param {boolean}                 [controlFirst=false]     the control first, then the label
 * @param {boolean}                 [text=false]             the value is text, on the label's line
 * @param {boolean}                 [readout=false]          a value that is read, not set: the label, `children` as the value, then `hint` at the end, where it came from
 * @param {boolean}                 [sentence=false]         the label is a sentence: it wraps, `description` follows it on the same line, and the control stands at the end
 * @param {'settings'|'panel'}      [variant]                the label of a settings window, or of a hardware panel
 * @param {'top'|'bottom'|'left'|'right'} [labelPosition='bottom']  where a `panel` label sits
 * @param {number}                  [gap]                    the space inside a `panel`; unset, 4 from a boxed control to its word
 * @param {string}                  [labelClass]             your own text style for the label
 * @param {string}                  [className]              extra classes
 */
const SETTINGS_LABEL = 'text-[10px] leading-[12px] text-oq-64 font-(family-name:--kol-font-family-sans)'
const DISPLAY = /(^|\s)(hidden|block|inline-block|flex|inline-flex|grid|inline-grid|contents)(?=\s|$)/

export default function LabeledControl({
  label,
  hint,
  horizontal,
  inline,
  labelWidth,
  children,
  className = '',
  text = false,
  readout = false,
  sentence = false,
  variant,
  labelPosition = 'bottom',
  labelClass,
  gap = 'var(--kol-hw-word-gap-box)',
  controlFirst = false,
  description,
  error,
  align,
  size = 'sm',
  htmlFor: forProp,
  ...rest
}) {
  const id = useId()
  if (readout) {
    return (
      <div data-labeled-control="" {...rest} className={`kol-labeled-control--readout ${className}`.trim()}>
        <span className="kol-labeled-control-description">{label}</span>
        <span className="kol-labeled-control-description kol-labeled-control-value">{children}</span>
        <span className="kol-labeled-control-description">{hint}</span>
      </div>
    )
  }
  const md = size === 'md'
  const wrong = error != null && error !== false && error !== ''
  const only = Children.count(children) === 1 && isValidElement(children) ? children : null
  const tied = only && (md || sentence || description != null || wrong)
  const htmlFor = forProp ?? (tied ? only.props.id ?? `${id}-control` : undefined)
  if (tied) {
    children = cloneElement(only, {
      id: only.props.id ?? htmlFor,
      'aria-describedby': [only.props['aria-describedby'], description != null && `${id}-help`, wrong && `${id}-error`].filter(Boolean).join(' ') || undefined,
      ...(wrong && { 'aria-invalid': true }),
    })
  }
  const note = md ? 'kol-field-note' : 'kol-labeled-control-description'
  const help = (description != null || wrong) && (
    <>
      {description != null && <span id={`${id}-help`} className={note}>{description}</span>}
      {wrong && <FieldError id={`${id}-error`}>{error}</FieldError>}
    </>
  )
  if (sentence) {
    return (
      <div data-labeled-control="" {...rest} className={`flex min-h-6 min-w-0 items-center gap-3 py-1 ${className}`.trim()}>
        <span className="min-w-0 flex-1">
          <label htmlFor={htmlFor} className="kol-labeled-control-label kol-labeled-control-sentence">{label}</label>
          {description != null && <>{' '}<span id={`${id}-help`} className="kol-labeled-control-description">{description}</span></>}
          {wrong && <FieldError id={`${id}-error`}>{error}</FieldError>}
        </span>
        {children}
      </div>
    )
  }
  if (md && (controlFirst || align === 'end')) {
    const words = (
      <span className="flex min-w-0 flex-1 flex-col gap-1 [&>.kol-field-note]:pl-0!">
        <label htmlFor={htmlFor} className="kol-field-label w-fit select-none">{label}</label>
        {help}
      </span>
    )
    return (
      <div data-labeled-control="" {...rest} className={`kol-labeled-control--md flex min-w-0 gap-3 ${help ? 'items-start' : 'items-center'} ${className}`.trim()}>
        {controlFirst ? <>{children}{words}</> : <>{words}{children}</>}
      </div>
    )
  }
  if (align) {
    const across = horizontal ?? true
    const cell = `flex min-h-6 w-full items-center ${align === 'end' && across ? 'justify-end' : ''}`.trim()
    children = hint ? <Tooltip label={hint} triggerClassName={cell}>{children}</Tooltip> : <span className={cell}>{children}</span>
    hint = undefined
    horizontal = across
    labelWidth ??= 160
    className = `kol-settings-row ${className}`.trim()
  }
  if (controlFirst) {
    return (
      <div data-labeled-control="" {...rest} className={`flex items-center gap-2 pl-1 ${className}`.trim()}>
        {children}
        <span className="kol-labeled-control-help min-w-0 flex-1 truncate">{label}</span>
      </div>
    )
  }
  if (variant === 'panel') {
    const isRow = labelPosition === 'left' || labelPosition === 'right'
    const labelEl = label && (
      <span className={`${labelClass ?? 'kol-helper-8'} text-meta`} style={{ textTransform: 'uppercase', lineHeight: 1 }}>
        {label}
      </span>
    )
    return (
      <div style={{ display: 'inline-flex', flexDirection: isRow ? 'row' : 'column', alignItems: 'center', gap }}>
        {(labelPosition === 'top' || labelPosition === 'left') && labelEl}
        {children}
        {(labelPosition === 'bottom' || labelPosition === 'right') && labelEl}
      </div>
    )
  }
  const showLabel  = !!label
  const settings = variant === 'settings'
  const lw = labelWidth ?? (settings ? 'fit-content' : 'var(--kol-label-w, 48px)')
  const gapClass = settings ? (horizontal ?? inline ? 'gap-2' : 'gap-1.5') : null
  const mark = { 'data-labeled-control': '', ...rest }
  const labelType = labelClass ?? (settings ? SETTINGS_LABEL : size === 'md' ? 'kol-field-label' : 'kol-labeled-control-label')
  const display = DISPLAY.test(className) ? '' : 'flex'
  const ownGap = /(^|\s)gap-/.test(className)
  const Label = htmlFor ? 'label' : 'span'
  const labelInner = (
    <>
      {label}
      {hint !== undefined && (
        <span className="ml-2 normal-case tracking-normal text-subtle">{hint}</span>
      )}
    </>
  )

  if (horizontal ?? inline ?? false) {
    const labelAuto = lw === 'auto'
    const row = (
      <div {...mark} className={`${display} ${labelAuto ? `flex-col items-start gap-1 sm:flex-row ${text ? 'sm:items-baseline' : 'sm:items-center'} sm:gap-3` : `kol-labeled-control-row ${text ? 'items-baseline' : 'items-center'} ${ownGap ? '' : gapClass ?? ''}`}${className}`}>
        {showLabel && (
          <Label {...(htmlFor && { htmlFor })}
            className={`${labelType} whitespace-nowrap truncate${text ? ' leading-[max(16px,1.25em)]' : ''} ${labelAuto ? 'max-w-full min-w-0 sm:flex-1' : 'shrink-0'}`}
            style={labelAuto ? undefined : { width: lw }}
          >
            {labelInner}
          </Label>
        )}
        <div className={`${text ? 'flex ' : settings ? 'flex items-center ' : labelAuto ? '' : 'kol-labeled-control-cell '}${labelAuto ? 'min-w-0 max-w-full sm:overflow-hidden' : 'flex-1 min-w-0'}`}>{children}</div>
      </div>
    )
    return help ? <div className={`flex flex-col gap-1 ${size === 'md' ? 'kol-labeled-control--md' : ''}`}>{row}{help}</div> : row
  }

  return (
    <div {...mark} className={`${display} flex-col ${settings ? '' : `kol-labeled-control-stack ${size === 'md' ? 'kol-labeled-control--md' : ''}`} ${ownGap ? '' : gapClass ?? ''} ${className}`}>
      {showLabel && (
        <Label {...(htmlFor && { htmlFor })} className={labelType}>{labelInner}</Label>
      )}
      {settings ? children : <div className="kol-labeled-control-body">{children}</div>}
      {help}
    </div>
  )
}
