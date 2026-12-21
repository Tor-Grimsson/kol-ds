/**
 * FieldError — What is wrong with a field, under it. A Field ties it to its control, so it is read out with it.
 *
 * @param {ReactNode}           children     the words
 * @param {string}              [id]         set by Field; yours when it stands alone
 * @param {'xs'|'sm'|'md'|'lg'} [size='md']  the size of its field; the text is larger at `lg`
 * @param {string}              [className]  extra classes
 */
export default function FieldError({ children, id, size = 'md', className = '' }) {
  if (children == null || children === false || children === '') return null
  return <span id={id} role="alert" className={`kol-field-note ${size === 'lg' ? 'kol-field-note--lg' : ''} ${className}`.replace(/\s+/g, ' ').trim()}>{children}</span>
}
