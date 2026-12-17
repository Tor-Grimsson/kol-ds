import { Children, cloneElement, createContext, isValidElement, useContext, useId } from 'react'
import FieldErrorBase from '../atoms/FieldError.jsx'

const FieldContext = (globalThis[Symbol.for('@kolkrabbi/kol-component/FieldContext')] ??= createContext(null))
const has = (children, type) => Children.toArray(children).some((c) => isValidElement(c) && (c.type === type || (c.type === FieldContent && has(c.props.children, type))))

/**
 * Field — One control with its label, its help and its error. It ties them together: the label points at the control,
 * the help and the error are read out with it, and an error marks it invalid. The control is the child that is not a
 * Field part.
 *
 * @param {'vertical'|'horizontal'} [orientation='vertical']  stacked, or in a row (label and control side by side, or a checkbox before its words)
 * @param {boolean}                 [invalid=false]           marks the control invalid; a FieldError inside does it too
 * @param {boolean}                 [disabled=false]          quiets the label and the help
 * @param {ReactNode}               children                  FieldLabel, the control, FieldDescription, FieldError, FieldContent
 * @param {string}                  [className]               extra classes
 */
export function Field({ orientation = 'vertical', invalid = false, disabled = false, children, className = '' }) {
  const id = useId()
  const descId = `${id}-help`
  const errId = `${id}-error`
  const hasDesc = has(children, FieldDescription)
  const hasErr = Children.toArray(children).some((c) => isValidElement(c) && (c.type === FieldError || c.type === FieldContent) && (c.type === FieldError ? c.props.children : has(c.props.children, FieldError)))
  const bad = invalid || hasErr
  const described = [hasDesc && descId, hasErr && errId].filter(Boolean).join(' ') || undefined
  const PARTS = [FieldLabel, FieldDescription, FieldError, FieldContent]
  const tie = (c) => {
    if (!isValidElement(c) || PARTS.includes(c.type)) return c
    return cloneElement(c, {
      id: c.props.id ?? `${id}-control`,
      'aria-describedby': [c.props['aria-describedby'], described].filter(Boolean).join(' ') || undefined,
      'aria-invalid': bad || c.props['aria-invalid'] || undefined,
      ...(disabled && { disabled: true }),
    })
  }
  const row = orientation === 'horizontal'
  return (
    <FieldContext.Provider value={{ controlId: `${id}-control`, descId, errId, disabled }}>
      <div role="group" data-orientation={orientation} data-invalid={bad || undefined} data-disabled={disabled || undefined}
        className={`kol-field flex min-w-0 ${row ? 'flex-row items-center gap-3 has-[[data-slot=field-content]]:items-start' : 'flex-col gap-2'} ${className}`.replace(/\s+/g, ' ').trim()}>
        {Children.map(children, tie)}
      </div>
    </FieldContext.Provider>
  )
}

/**
 * FieldLabel — The name of a field, pointing at its control.
 *
 * @param {ReactNode} children     the name
 * @param {string}    [htmlFor]    set by Field
 * @param {string}    [className]  extra classes
 */
export function FieldLabel({ children, htmlFor, className = '' }) {
  const field = useContext(FieldContext)
  return <label htmlFor={htmlFor ?? field?.controlId} className={`kol-field-label w-fit select-none ${field?.disabled ? 'opacity-[var(--kol-opacity-disabled)]' : ''} ${className}`.replace(/\s+/g, ' ').trim()}>{children}</label>
}

/**
 * FieldDescription — A line of help under a field, read out with its control.
 *
 * @param {ReactNode} children     the words
 * @param {string}    [className]  extra classes
 */
export function FieldDescription({ children, className = '' }) {
  const field = useContext(FieldContext)
  return <p id={field?.descId} className={`kol-field-description m-0 ${field?.disabled ? 'opacity-[var(--kol-opacity-disabled)]' : ''} ${className}`.replace(/\s+/g, ' ').trim()}>{children}</p>
}

/**
 * FieldError — What is wrong with the field, under it, read out with its control. Nothing is drawn without words.
 *
 * @param {ReactNode} children     the words
 * @param {string}    [className]  extra classes
 */
export function FieldError(props) {
  const field = useContext(FieldContext)
  return <FieldErrorBase id={field?.errId} {...props} />
}

/**
 * FieldContent — The label and its help as one column, beside a control in a horizontal Field.
 *
 * @param {ReactNode} children     FieldLabel, FieldDescription, FieldError
 * @param {string}    [className]  extra classes
 */
export function FieldContent({ children, className = '' }) {
  return <div data-slot="field-content" className={`flex min-w-0 flex-1 flex-col gap-1 ${className}`.trim()}>{children}</div>
}

/**
 * FieldGroup — Fields stacked with 16 between them; sets inside it stand 24 apart.
 *
 * @param {ReactNode} children     Fields, FieldSets, FieldSeparators
 * @param {string}    [className]  extra classes
 */
export function FieldGroup({ children, className = '' }) {
  return <div className={`kol-field-group flex flex-col gap-4 [&>fieldset+*:not([role=separator])]:mt-2 [&>*:not([role=separator])+fieldset]:mt-2 ${className}`.trim()}>{children}</div>
}

/**
 * FieldSet — Fields that belong together under one FieldLegend.
 *
 * @param {ReactNode} children     a FieldLegend, then Fields or a FieldGroup
 * @param {string}    [className]  extra classes
 */
export function FieldSet({ children, className = '' }) {
  return <fieldset className={`m-0 flex min-w-0 flex-col gap-4 border-0 p-0 ${className}`.trim()}>{children}</fieldset>
}

/**
 * FieldLegend — The name of a FieldSet.
 *
 * @param {ReactNode} children     the name
 * @param {string}    [className]  extra classes
 */
export function FieldLegend({ children, className = '' }) {
  return <legend className={`kol-field-label float-left select-none m-0 w-full p-0 [&+*]:clear-both ${className}`.trim()}>{children}</legend>
}

/**
 * FieldSeparator — A line between fields, with words on it if given.
 *
 * @param {ReactNode} [children]   words on the line
 * @param {string}    [className]  extra classes
 */
export function FieldSeparator({ children, className = '' }) {
  if (children == null) return <div role="separator" className={`h-px w-full bg-ui-line ${className}`.trim()} />
  return (
    <div role="separator" className={`flex items-center gap-2 text-sm text-meta ${className}`.trim()}>
      <span className="h-px flex-1 bg-ui-line" />{children}<span className="h-px flex-1 bg-ui-line" />
    </div>
  )
}

export default Field
