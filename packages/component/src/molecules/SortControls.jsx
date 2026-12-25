import SortHeader from '../atoms/SortHeader.jsx'

/**
 * SortControls — A row of SortHeaders. Press one to sort by it, press it again to turn the direction.
 *
 * @param {Array}        options          `{ value, label }` for each field
 * @param {string}       sortBy           the field sorted by
 * @param {'asc'|'desc'} [sortDir='asc']  the direction
 * @param {Function}     onSort           `(field) => void`, once per press
 * @param {string}       [className]      extra classes
 */
export default function SortControls({ options = [], sortBy, sortDir = 'asc', onSort = () => {}, className = '' }) {
  return (
    <div className={`flex items-center gap-4 ${className}`.trim()}>
      {options.map((opt) => (
        <SortHeader
          key={opt.value}
          label={opt.label}
          active={sortBy === opt.value}
          dir={sortDir}
          onClick={() => onSort(opt.value)}
        />
      ))}
    </div>
  )
}
