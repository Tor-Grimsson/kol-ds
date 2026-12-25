import Button from '../atoms/Button.jsx'
import Input from '../atoms/Input.jsx'
import { warnOnce } from '../atoms/buttonOldNames.jsx'
import InputGroup from './InputGroup.jsx'

/**
 * Stepper — A number with a button each side. A number, or a list, with a button on each side to step through it.
 *
 * @param {number|string}       [value]              the number, or one of `options`
 * @param {Function}            onChange             called with `{ target: { value } }`, as a field's event
 * @param {number}              [min]                the lowest it goes
 * @param {number}              [max]                the highest it goes
 * @param {number}              [step=1]             how far one press moves it
 * @param {Array}               [options]            a list to step through in place of numbers; it starts again at each end
 * @param {ReactNode}           [unit]               the unit after the number, such as % or °
 * @param {'xs'|'sm'|'md'|'lg'} [size='xs']          the height
 * @param {Array}               [icons]              the two buttons' icons, chevrons when unset; `['minus', 'plus']` for an amount
 * @param {Array}               [labels]             the two buttons' names
 * @param {number}              [corner]             the corner in pixels
 * @param {boolean}             [disabled=false]     cannot be changed
 * @param {string}              [className]          extra classes
 */
export default function Stepper({ value, onChange, min, max, step = 1, options, unit, layout, size = 'xs', icons = ['chevron-left', 'chevron-right'], labels = ['Previous', 'Next'], corner, disabled = false, className = '', style, ...props }) {
  if (layout === 'stacked') warnOnce('Stepper:stacked', 'Stepper: layout="stacked" is now `<Input stepper>`')
  if (layout === 'inline') warnOnce('Stepper:inline', 'Stepper: layout="inline" is the only Stepper; leave layout out')
  const send = (n) => onChange?.({ target: { value: n } })
  const go = (dir) => {
    if (options) {
      const i = options.indexOf(value)
      return send(options[i < 0 ? 0 : (i + dir + options.length) % options.length])
    }
    const n = Number((Number(value) + dir * step).toFixed(6))
    const next = Math.max(min ?? n, Math.min(max ?? n, n))
    if (next !== Number(value)) send(next)
  }
  const arrows = (e) => {
    if (!options || (e.key !== 'ArrowUp' && e.key !== 'ArrowDown')) return
    e.preventDefault()
    go(e.key === 'ArrowUp' ? 1 : -1)
  }

  const end = (dir) => !options && (dir < 0 ? min !== undefined && Number(value) <= min : max !== undefined && Number(value) >= max)
  const button = (dir, i) => <Button variant="primary" size={size} className="shrink-0" iconOnly={icons[i]} iconSize={icons[i] === 'minus' || icons[i] === 'plus' ? 12 : undefined} aria-label={labels[i]} disabled={disabled || end(dir)} onClick={() => go(dir)} />
  const typed = (text) => { const n = parseFloat(text); if (Number.isFinite(n)) send(Math.max(min ?? n, Math.min(max ?? n, n))) }
  return (
    <InputGroup size={size} corner={corner} aria-label={props['aria-label']} className={`max-w-full ${/(^|\s)(w-|min-w-0|flex-1)/.test(className) ? '' : 'shrink-0'} ${className}`} style={style}>
      {button(-1, 0)}
      <Input size={size} hug disabled={disabled} value={`${value ?? ''}${typeof unit === 'string' ? unit : ''}`} className="flex-auto justify-center" inputClassName="text-center tabular-nums [text-transform:inherit]"
        {...(options ? { readOnly: true, onKeyDown: arrows } : { onCommit: typed, step })} {...props} />
      {button(1, 1)}
    </InputGroup>
  )
}

