import { Children, cloneElement, useEffect, useRef, useState } from 'react'
import Input from '../atoms/Input.jsx'
import InputGroup from './InputGroup.jsx'

/** How a number reads: your own words, or as many decimals as the step has. */
export const readNumber = (v, { step = 1, formatValue } = {}) => {
  if (formatValue) return String(formatValue(v))
  const decimals = Number.isFinite(step) && step < 1 ? String(step).split('.')[1]?.length ?? 2 : 0
  return decimals ? Number(v).toFixed(decimals) : String(Math.round(v))
}

/** The label's size and the field's width at each size, as on `/demo/button`. The type is the ramp's 12, 12, 14 and 16. */
const GROUP_TEXT = { xs: 'text-(length:--kol-ramp-size-l6)', sm: 'text-(length:--kol-ramp-size-l6)', md: 'text-(length:--kol-ramp-size-l5)', lg: 'text-(length:--kol-ramp-size-l4)' }
const FIELD_W = { xs: 'w-[43px] px-1! mobile:w-[68px]', sm: 'w-[47px]', md: 'w-[54px]', lg: 'w-[62px]' }
/** The same in `variant="joined"`, with room for a suffix in the second. */
const JOINED_W = { xs: 'w-12 mobile:w-[68px]', sm: 'w-14 mobile:w-[68px]', md: 'w-16 mobile:w-[68px]', lg: 'w-18' }
const JOINED_SUFFIX_W = { xs: 'w-14 mobile:w-20', sm: 'w-18 mobile:w-20', md: 'w-18 mobile:w-20', lg: 'w-22' }
/** A ghost field above a lying control hangs out by its own padding, so its number ends where the control does. */
const HANG = { xs: '[&_.kol-input]:-mr-(--kol-ctl-px-xs)', sm: '[&_.kol-input]:-mr-(--kol-ctl-px-sm)', md: '[&_.kol-input]:-mr-(--kol-ctl-px-md)', lg: '[&_.kol-input]:-mr-(--kol-ctl-px-lg)' }
/** A slider has two sizes. This is the one that goes with a field of each size. */
const SLIDER_FOR = { xs: 'sm', sm: 'sm', md: 'lg', lg: 'lg' }
/** A label on any side of a control that has no field. */
const SIDES = { above: 'flex-col', below: 'flex-col-reverse', left: 'flex-row', right: 'flex-row-reverse' }
const CENTER = '[&_.kol-input-value]:text-center!'

/** One field of a ControlGroup, also used by kol-hardware's ControlKnobGroup: Enter keeps what you typed, Escape puts the old value back, the arrow keys step it, ten at a time with Shift. */
export function ControlGroupField({ value, set, low, high, step, read, size, chars, preset, ghost, align = CENTER, width = FIELD_W[size] ?? FIELD_W.xs, suffix, disabled, className = '', 'aria-label': ariaLabel }) {
  const shown = read(value)
  const [draft, setDraft] = useState(shown)
  const [editing, setEditing] = useState(false)
  const skip = useRef(false)
  useEffect(() => { if (!editing) setDraft(shown) }, [shown, editing])
  const commit = () => {
    setEditing(false)
    if (skip.current) { skip.current = false; return }
    const n = parseFloat(String(draft).replace(',', '.'))
    if (!Number.isFinite(n) || !set) { setDraft(shown); return }
    const next = Math.max(low, Math.min(high, n))
    set(next)
    setDraft(read(next))
  }
  const onKeyDown = (e) => {
    if (e.key === 'Enter') e.currentTarget.blur()
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); setDraft(shown); setEditing(false); skip.current = true; e.currentTarget.blur() }
    if ((e.key === 'ArrowUp' || e.key === 'ArrowDown') && set && !disabled) {
      e.preventDefault()
      const decimals = String(step).split('.')[1]?.length ?? 0
      const by = (e.shiftKey ? 10 : 1) * (e.key === 'ArrowUp' ? step : -step)
      const next = Number(Math.min(high, Math.max(low, value + by)).toFixed(decimals))
      set(next)
      setDraft(read(next))
      const el = e.currentTarget
      requestAnimationFrame(() => { if (document.activeElement === el) el.select() })
    }
  }
  return (
    <Input type="text" inputMode="decimal" variant={ghost ? 'ghost' : 'primary'} size={size} preset={preset} chars={chars} suffix={suffix} value={draft} disabled={disabled} aria-label={ariaLabel}
      onFocus={(e) => { setEditing(true); e.target.select() }} onChange={(e) => setDraft(e.target.value)} onBlur={commit} onKeyDown={onKeyDown}
      className={`kol-control-group-field ${chars ? '' : width} flex-none [&_.kol-input-value]:tabular-nums ${align} ${className}`.trim()} />
  )
}

/**
 * ControlGroup: Puts a label and fields on any control. Puts a label and fields for its values on any control.
 *
 * The number is the group's, and it hands it to the control: a ControlSlider, a ControlSliderGroup, a ControlKnob, a
 * ControlKnobGroup, or any part that takes `value` and `onChange`. Two values give a field at each end. A ControlKnobGroup
 * with a `scale` has its fields on its marks instead: one at each end with `limits`, one by each point of a `range`, following
 * it, or the value in a tooltip while you turn it and for ten seconds after, and you can type in it.
 *
 * @param {ReactNode}               children                   the control
 * @param {string}                  [label]                    the words, "Size"; leave it out in a LabeledControl, which has its own
 * @param {'joined'}                [variant]                  a ControlSlider and one number as one field, a line between them, the track filled in the accent; a row only
 * @param {'row'|'stacked'}         [direction='row']          the label, the control and the fields in a row, or stacked
 * @param {'filled'|'ghost'|'cap'|'none'} [input='filled']     the field: filled, no fill until you type, the value on a fader's cap, or none
 * @param {'above'|'below'|'left'|'right'} [labelSide='above'] with `input="none"`: the label's side
 * @param {number|[number, number]} [value=0]                  the value; `[low, high]` gives a field at each end
 * @param {Function}                onChange                   `(next) => void`, from the control and from the fields
 * @param {number}                  [min=0]                    the lowest number
 * @param {number}                  [max=100]                  the highest number
 * @param {number}                  [step=1]                   how far it moves at a time; the arrow keys in a field too, ten with Shift
 * @param {number}                  [defaultValue]             where an Alt-click on the control puts it back
 * @param {'input'|'text'}          [readout='input']          a field to type in, or plain text
 * @param {Function}                [formatValue]              `(value) => text`, how the value reads
 * @param {ReactNode}               [suffix]                   with `joined`: small text after the number, such as %
 * @param {'xs'|'sm'|'md'|'lg'}     [size='xs']                the label and the fields; a ControlSlider takes `sm` for xs and sm, `lg` for md and lg
 * @param {number}                  [chars]                    the field's width in characters; unset, 43, 47, 54 or 62 by size
 * @param {'rail'}                  [preset]                   the field's spacing for a row in a rail
 * @param {boolean}                 [disabled=false]           cannot be changed
 * @param {string}                  [id]                       the control's id, so a label elsewhere reaches it
 * @param {string}                  [aria-label]               the name of the control and the field; unset, the label
 * @param {string}                  [className]                extra classes
 */
export default function ControlGroup({ children, label, variant, direction = 'row', input = 'filled', labelSide = 'above', value = 0, onChange, min = 0, max = 100, step = 1, defaultValue, readout = 'input', formatValue, suffix, size = 'xs', chars, preset, disabled = false, id, className = '', 'aria-label': ariaLabel = label, 'aria-describedby': describedBy, ...rest }) {
  const control = Children.only(children)
  const kind = control.type?.kolControl
  const own = control.props
  const read = (v) => readNumber(v, { step, formatValue })
  const several = Array.isArray(value)
  const stacked = direction === 'stacked'
  const ghost = input === 'ghost'
  const shared = { value, onChange, min, max, step, defaultValue, disabled, id, 'aria-label': ariaLabel, 'aria-describedby': describedBy }
  const root = { ...rest, 'data-control-group': '' }
  const at = (layout) => `kol-control-group ${layout} ${className}`.trim()

  if (kind === 'knob-group' && own.scale && input !== 'none' && input !== 'cap') return <div {...root} className={at('inline-flex')}>{cloneElement(control, { ...shared, group: { label, size, ghost, read }, ...own })}</div>

  const fader = kind === 'slider-group' || (kind === 'slider' && own.variant === 'fader')
  const simple = kind === 'slider' && !fader
  const vertical = own.direction === 'vertical'
  const joined = variant === 'joined' && simple && !vertical && !several && (input === 'filled' || input === 'ghost') && readout !== 'text'
  const name = label != null ? <span className={`${input === 'none' ? GROUP_TEXT.md : GROUP_TEXT[size] ?? GROUP_TEXT.xs} flex-none ${disabled ? 'opacity-50' : ''}`}>{label}</span> : null
  const field = (fieldName, v, set, low, high, more) => <ControlGroupField aria-label={fieldName} value={v} set={set} low={low} high={high} step={step} read={read} size={size} chars={chars} preset={preset} ghost={ghost} disabled={disabled} {...more} />
  const part = !kind && input === 'none' ? control : cloneElement(control, {
    ...shared,
    ...((kind === 'slider' || kind === 'slider-group') && { size: SLIDER_FOR[size] ?? 'sm' }),
    ...(fader && stacked && !vertical && { length: 256 }),
    ...(input === 'cap' && { valueOnCap: true }),
    ...own,
    ...(simple && { className: `${joined ? 'h-auto ' : ''}w-full ${own.className ?? ''}`.trim() }),
  })

  if (input === 'none' || input === 'cap') return <div {...root} className={at(`flex items-center gap-3 ${SIDES[labelSide] ?? SIDES.above}`)}>{name}{part}</div>
  if (readout === 'text') {
    const shown = several ? value.map(read).join(' to ') : read(value)
    const ends = [read(min), read(max)]
    const widest = several ? ends.flatMap((a) => ends.map((b) => `${a} to ${b}`)) : ends
    return (
      <div {...root} className={at(`${vertical ? 'inline-flex flex-col' : 'flex'} min-w-0 items-center`)}>
        {name}{part}
        <span className={`kol-slider-value inline-grid shrink-0 whitespace-nowrap ${vertical ? 'text-center' : ''} ${disabled ? 'opacity-50' : ''}`}>
          {widest.map((t, i) => <span key={i} aria-hidden="true" className="invisible [grid-area:1/1]">{t}</span>)}
          <span className="[grid-area:1/1]">{shown}</span>
        </span>
      </div>
    )
  }

  if (joined) {
    const widths = suffix == null ? JOINED_W : JOINED_SUFFIX_W
    return (
      <div {...root} className={at('flex w-full items-center gap-3')}>
        {name}
        <InputGroup size={size} aria-label={ariaLabel} className="min-w-0 flex-1">
          <span className="kol-control-group-track flex min-w-0 flex-1 items-center px-2 mobile:px-4">{part}</span>
          {field(ariaLabel, value, onChange, min, max, { ghost: false, align: '', suffix, width: widths[size] ?? widths.xs, preset: preset ?? (size === 'xs' ? 'rail' : undefined) })}
        </InputGroup>
      </div>
    )
  }

  const amount = !several && field(ariaLabel, value, onChange, min, max)
  const heading = <div className={`flex items-center justify-between ${ghost ? `${HANG[size] ?? HANG.xs} [&_.kol-input-value]:text-right!` : ''}`}>{name}{amount}</div>
  const row = 'flex w-full items-center gap-3'

  if (simple && !vertical) {
    const slider = <div className="flex min-w-0 flex-1">{part}</div>
    if (!several) return stacked ? <div {...root} className={at('flex w-full flex-col gap-1')}>{heading}{slider}</div> : <div {...root} className={at(row)}>{name}{slider}{amount}</div>
    const [low, high] = value
    const lows = field('Lowest', low, (v) => onChange?.([v, high]), min, high)
    const highs = field('Highest', high, (v) => onChange?.([low, v]), low, max)
    return stacked
      ? <div {...root} className={at('flex w-full flex-col gap-1')}>{name}<div className={row}>{lows}{slider}{highs}</div></div>
      : <div {...root} className={at(row)}>{name}{lows}{slider}{highs}</div>
  }
  if (kind === 'knob-group' && own.range) {
    const [low, high] = own.range
    const set = own.onRangeChange
    const lows = field('Lowest', low, (v) => set?.([v, high]), min, high)
    const highs = field('Highest', high, (v) => set?.([low, v]), low, max)
    return stacked
      ? <div {...root} className={at('flex flex-col items-center gap-1')}>{name}<div className="flex items-start">{lows}<div className="-mx-2 pt-2">{part}</div>{highs}</div>{amount}</div>
      : <div {...root} className={at('flex items-center gap-2')}>{name}{lows}<div className="-mx-1">{part}</div>{highs}</div>
  }
  if (fader && stacked && !vertical) return <div {...root} className={at('flex w-full flex-col gap-2')}>{heading}{part}</div>
  return <div {...root} className={at(stacked ? `flex flex-col items-center ${fader ? 'gap-4' : 'gap-2'}` : 'flex items-center gap-3')}>{name}{part}{amount}</div>
}
