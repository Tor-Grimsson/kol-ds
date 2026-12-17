/**
 * LabeledControl — A label, a control and a description, as one.
 *
 * @param {ReactNode}               [label]                  the label
 * @param {ReactNode}               children                 the control
 * @param {ReactNode}               [description]            a line under the control
 * @param {ReactNode}               [hint]                   a note after the label, such as a value or a unit
 * @param {'sm'|'md'}               [size='sm']              `sm` for a tool's rail, `md` for a form
 * @param {string}                  [htmlFor]                the `id` of the control, so a press on the label reaches it
 * @param {boolean}                 [horizontal=false]       the label beside the control
 * @param {number|'auto'}           [labelWidth]             the width of the label beside the control; `auto` gives the control its own width
 * @param {boolean}                 [controlFirst=false]     the control first, then the label
 * @param {boolean}                 [text=false]             the value is text, on the label's line
 * @param {'settings'|'panel'}      [variant]                the label of a settings window, or of a hardware panel
 * @param {'top'|'bottom'|'left'|'right'} [labelPosition='bottom']  where a `panel` label sits
 * @param {number}                  [gap=0]                  the space inside a `panel`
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
  variant,
  labelPosition = 'bottom',
  labelClass,
  gap = 0,
  controlFirst = false,
  description,
  size = 'sm',
  htmlFor,
  ...rest
}) {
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
  const help = description != null && <span className={size === 'md' ? 'kol-field-description' : 'kol-labeled-control-description'}>{description}</span>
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
            className={`${labelType} whitespace-nowrap truncate${text ? ' leading-4' : ''} ${labelAuto ? 'max-w-full min-w-0 sm:flex-1' : 'shrink-0'}`}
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
