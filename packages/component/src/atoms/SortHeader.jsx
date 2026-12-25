import { IconLoader } from '@kolkrabbi/kol-icons'

/**
 * SortHeader — A field's name that sorts by it. With its arrow: quiet until it is the sort, then the direction.
 *
 * @param {ReactNode}    label           the field's name, shown in capitals
 * @param {boolean}      [active=false]  this field is the sort
 * @param {'asc'|'desc'} [dir='asc']     the direction, when it is the sort
 * @param {Function}     onClick         the name is pressed
 * @param {string}       [className]     extra classes
 */
export default function SortHeader({ label, active = false, dir = 'asc', onClick, className = '', ...props }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`kol-helper-12 flex items-center gap-2 select-none ${active ? 'text-oq-96' : 'text-oq-48 hover:text-oq-64'} ${className}`.replace(/\s+/g, ' ').trim()}
      style={{ letterSpacing: 1 }}
      {...props}
    >
      {typeof label === 'string' ? label.toUpperCase() : label}
      <IconLoader name={!active ? 'arrows-vertical' : dir === 'asc' ? 'arrow-up' : 'arrow-down'} size={16} />
    </button>
  )
}
