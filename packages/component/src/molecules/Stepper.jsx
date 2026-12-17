import { useRef } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import ButtonBase from '../atoms/ButtonBase.jsx'

const CHEVRON_SIZE = { xs: 8,            sm: 8,             md: 10,            lg: 12 }

/**
 * Stepper — A number with small arrows to step it up and down.
 *
 * @param {number|string}       [value]              the number, or one of `options`
 * @param {Function}            onChange             called with `{ target: { value } }`, as a field's event
 * @param {number}              [min]                the lowest it goes
 * @param {number}              [max]                the highest it goes
 * @param {number}              [step=1]             how far one press moves it
 * @param {Array}               [options]            a list to step through in place of numbers; it starts again at each end
 * @param {ReactNode}           [unit]               the unit after the number, such as % or °
 * @param {'stacked'|'inline'}  [layout='stacked']   arrows stacked at the end of a field, or left and right of the value with no field
 * @param {'xs'|'sm'|'md'|'lg'} [size='xs']          the height
 * @param {string}              [className]          extra classes
 */
export default function Stepper({
  value,
  onChange,
  min,
  max,
  step = 1,
  options,
  unit,
  layout = 'stacked',
  size = 'xs',
  className = '',
  style = {},
  ...props
}) {
  const field = useRef(null)
  const stepList = (dir) => {
    const i = options.indexOf(value)
    const n = i < 0 ? 0 : (i + dir + options.length) % options.length
    onChange?.({ target: { value: options[n] } })
  }
  const handleIncrement = () => {
    if (options) return stepList(1)
    const newValue = Number(value) + step
    if (max !== undefined && newValue > max) return
    onChange?.({ target: { value: newValue } })
  }

  const handleDecrement = () => {
    if (options) return stepList(-1)
    const newValue = Number(value) - step
    if (min !== undefined && newValue < min) return
    onChange?.({ target: { value: newValue } })
  }

  const handleInputChange = (e) => {
    const newValue = e.target.value
    if (newValue === '' || newValue === '-') { onChange?.(e); return }
    const numValue = Number(newValue)
    if (isNaN(numValue)) return
    if (min !== undefined && numValue < min) return
    if (max !== undefined && numValue > max) return
    onChange?.(e)
  }

  if (layout === 'inline') {
    const chev = CHEVRON_SIZE[size]
    return (
      <div className={`inline-flex items-center justify-center gap-0.5 select-none kol-control-${size} ${className}`.trim()} style={style}>
        <ButtonBase onClick={handleDecrement} className="inline-flex items-center justify-center px-0.5 text-oq-40 transition-colors [--kol-press-hover-fg:var(--kol-fg-emphasis)]" aria-label="Previous">
          <IconLoader name="chevron-left" size={chev} />
        </ButtonBase>
        <span className="min-w-[3ch] text-center text-body" {...props}>{value ?? ''}{unit != null && <span className="text-meta">{unit}</span>}</span>
        <ButtonBase onClick={handleIncrement} className="inline-flex items-center justify-center px-0.5 text-oq-40 transition-colors [--kol-press-hover-fg:var(--kol-fg-emphasis)]" aria-label="Next">
          <IconLoader name="chevron-right" size={chev} />
        </ButtonBase>
      </div>
    )
  }

  const shellCls = [
    'kol-control kol-input',
    `kol-control-${size}`,
    'relative',
    className,
  ].filter(Boolean).join(' ')

  const chevronWidth = CHEVRON_SIZE[size]
  const inputPaddingRight = chevronWidth + 4
  const keep = (e) => {
    if (e.target === field.current) return
    e.preventDefault()
    field.current?.focus()
  }
  const arrows = (e) => {
    if (!options) return
    if (e.key === 'ArrowUp') { e.preventDefault(); handleIncrement() }
    if (e.key === 'ArrowDown') { e.preventDefault(); handleDecrement() }
  }

  const input = (
    <input
      ref={field}
      type={options ? 'text' : 'number'}
      readOnly={options ? true : undefined}
      value={value ?? ''}
      onChange={options ? undefined : handleInputChange}
      min={options ? undefined : min}
      max={options ? undefined : max}
      step={options ? undefined : step}
      onKeyDown={arrows}
      className={`${unit != null ? 'shrink-0' : 'w-full'} min-w-0 bg-transparent border-none outline-none text-auto hide-number-spinners`}
      style={unit != null ? { width: `${Math.max(1, String(value ?? '').length)}ch` } : { paddingRight: `${inputPaddingRight}px` }}
      {...props}
    />
  )
  const unitMark = <span aria-hidden="true" className="min-w-0 flex-1 cursor-text text-meta" style={{ paddingRight: `${inputPaddingRight}px` }}>{unit}</span>

  return (
    <div className={shellCls} style={style} onMouseDown={keep}>
      {unit != null ? <span className="flex min-w-0 flex-1 items-center">{input}{unitMark}</span> : input}
      <div className="absolute top-1/2 -translate-y-1/2 right-2 flex flex-col shrink-0 leading-none">
        <ButtonBase
          onClick={handleIncrement}
          className="flex items-center justify-center text-oq-48 transition-colors [--kol-press-hover-fg:var(--kol-fg-emphasis)]"
          aria-label="Increment"
        >
          <IconLoader name="chevron-up" size={chevronWidth} />
        </ButtonBase>
        <ButtonBase
          onClick={handleDecrement}
          className="flex items-center justify-center text-oq-48 transition-colors [--kol-press-hover-fg:var(--kol-fg-emphasis)]"
          aria-label="Decrement"
        >
          <IconLoader name="chevron-down" size={chevronWidth} />
        </ButtonBase>
      </div>
    </div>
  )
}
