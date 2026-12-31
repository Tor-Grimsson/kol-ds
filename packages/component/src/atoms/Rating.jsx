import { IconLoader } from '@kolkrabbi/kol-icons'
import { SOLO } from '../hooks/glyphLadders.js'

/** What `quiet` puts on a mark with no value: hidden until the `group` round it is pointed at, focused or selected, and always shown where there is no hover. */
export const QUIET = 'opacity-0 hover:opacity-100 focus-within:opacity-100 group-hover:opacity-100 group-focus-within:opacity-100 group-data-selected:opacity-100 [@media(hover:none)]:opacity-100'

const HEIGHT = { xs: 'h-(--kol-size-xs)', sm: 'h-(--kol-size-sm)', md: 'h-(--kol-size-md)', lg: 'h-(--kol-size-lg)' }

/**
 * Rating: Stars from none to five. A press on a star sets it, a press on the star that is the value clears it.
 *
 * One slider for the keyboard: the arrows move it by one, a number key sets it, 0 clears it.
 *
 * @param {number}                [value=0]              the stars that are on, 0 for none
 * @param {Function}              [onChange]             `(value) => void`
 * @param {number}                [max=5]                how many stars there are, 9 at most for the number keys
 * @param {'xs'|'sm'|'md'|'lg'}   [size='xs']            24, 28, 32 or 40 high
 * @param {boolean}               [quiet=false]          with no star on, hidden until the `group` round it is pointed at, focused or selected; pass `false` to force it shown
 * @param {boolean}               [readOnly=false]       shows the value and takes no press
 * @param {boolean}               [disabled=false]       cannot be pressed, and drawn faint
 * @param {string}                [aria-label='Rating']  its name
 * @param {string}                [className]            extra classes
 */
export default function Rating({ value = 0, onChange, max = 5, size = 'xs', quiet = false, readOnly = false, disabled = false, 'aria-label': label = 'Rating', className = '', ...rest }) {
  const words = `${value} of ${max} stars`
  const live = !readOnly && !disabled
  const set = (n) => { const next = Math.min(max, Math.max(0, n)); if (next !== value) onChange?.(next) }
  const onKeyDown = (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return
    let next
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') next = value + 1
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') next = value - 1
    else if (/^\d$/.test(e.key) && Number(e.key) <= max) next = Number(e.key)
    else return
    e.preventDefault()
    e.stopPropagation()
    set(next)
  }
  const role = readOnly
    ? { role: 'img', 'aria-label': `${label}, ${words}` }
    : { role: 'slider', tabIndex: disabled ? undefined : 0, 'aria-disabled': disabled || undefined, 'aria-label': label, 'aria-valuemin': 0, 'aria-valuemax': max, 'aria-valuenow': value, 'aria-valuetext': words, onKeyDown: disabled ? undefined : onKeyDown }
  return (
    <span {...rest} {...role}
      className={`inline-flex shrink-0 items-center rounded-(--kol-radius-4) outline-none focus-visible:outline-1 focus-visible:outline-solid focus-visible:outline-accent-primary ${HEIGHT[size] ?? HEIGHT.xs} ${live ? 'cursor-pointer' : ''} ${quiet && !value ? QUIET : ''} ${className}`.replace(/\s+/g, ' ').trim()}>
      {Array.from({ length: max }, (_, i) => i + 1).map((n) => (
        <span key={n} onClick={live ? () => set(n === value ? 0 : n) : undefined}
          className={`flex h-full items-center ${disabled ? 'opacity-(--kol-opacity-disabled)' : ''} ${n <= value ? 'text-(--kol-status-starred)' : `text-oq-32 ${live ? 'hover:text-oq-64' : ''}`}`}>
          <IconLoader name={n <= value ? 'star-solid' : 'star'} size={SOLO[size] ?? SOLO.xs} />
        </span>
      ))}
    </span>
  )
}
