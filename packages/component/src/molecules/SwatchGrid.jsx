import Swatch from './Swatch.jsx'

/* taxonomy-ok: molecule — a listbox of swatches, the current one ringed */

/**
 * SwatchGrid — Swatches to pick one color from.
 *
 * As many as fit go on a row, 8 apart, and the rest go under them. The corners follow the size: 4 up to 24, 6 at 32.
 *
 * @param {string[]}  [colors]      any CSS colors
 * @param {string}    [value]       the one that is on
 * @param {Function}  [onChange]    `(color) => void`
 * @param {number}    [size=16]     the swatches' size in px: 16, 20, 24 or 32
 * @param {ReactNode} [children]    your own Swatches in a row, in place of `colors`
 * @param {string}    [className]   extra classes
 */
export default function SwatchGrid({ colors = [], value, onChange, size = 16, className = '', children, ...rest }) {
  if (children) return <div role="group" aria-label={rest['aria-label']} className={`flex flex-wrap gap-2 ${className}`.trim()}>{children}</div>
  return (
    <div role="listbox" aria-label="Swatches" className={`grid gap-2 ${className}`.trim()} style={{ gridTemplateColumns: `repeat(auto-fill, ${size}px)` }}>
      {colors.map((c, i) => (
        <Swatch
          key={`${i}-${c}`}
          role="option"
          hex={c}
          size={size}
          frame
          aria-label={c}
          aria-selected={c === value}
          selected={c === value}
          onClick={() => onChange?.(c)}
        />
      ))}
    </div>
  )
}
