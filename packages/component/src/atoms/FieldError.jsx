import { IconLoader } from '@kolkrabbi/kol-icons'

/**
 * FieldError — What is wrong with a field, under it. A Field ties it to its control, so it is read out with it.
 *
 * @param {ReactNode} children     the words
 * @param {string}    [id]         set by Field; yours when it stands alone
 * @param {string}    [className]  extra classes
 */
export default function FieldError({ children, id, className = '' }) {
  if (children == null || children === false || children === '') return null
  return (
    <span id={id} role="alert" className={`kol-field-description flex items-center gap-1.5 ${className}`.trim()}>
      <IconLoader name="info" size={14} className="shrink-0 text-oq-64" />{children}
    </span>
  )
}
